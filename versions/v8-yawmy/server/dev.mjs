// تشغيل يومي وغرفة التحكم على الجهاز: node server/dev.mjs
// البوابة والداتابيز حقيقيين، وSupabase بديل في الذاكرة. كل البيانات وهمية وبتتمسح لما تقفله. مش للنشر
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { randomUUID, randomBytes } from 'node:crypto';
import { database } from './tests/lib.mjs'; import { fakeSupabase } from './tests/fake-supabase.mjs'; import { handle } from './gateway.js';

const ROOT = path.resolve(import.meta.dirname, '..'), PORT = +process.env.PORT || 8788;
// حساب تجربة للجهاز ده بس (الدومين .test مش حقيقي)
export const OWNER = { email: 'owner@yawmy.test', password: process.env.YAWMY_DEV_PASS || randomBytes(12).toString('base64url'), name: 'صاحب الموقع' };
const PAGES = new Set(['index.html', 'admin.html', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']);
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', webmanifest: 'application/manifest+json', png: 'image/png', webp: 'image/webp' };

export async function start(port = PORT, sample = true) {
  const pg = await database(), sb = fakeSupabase(pg), ENV = { SUPABASE_URL: 'https://dev.supabase.test', SUPABASE_KEY: 'public-key', SUPABASE_SECRET: sb.secret, VISIT_SALT: randomBytes(16).toString('hex') };
  const add = async (u, ago = 0, seen = 0) => {
    const id = randomUUID(); sb.users.set(u.email, { id, email: u.email, pass: u.password || randomUUID(), name: u.name, ok: true });
    await pg.query(`insert into auth.users (id, email, raw_user_meta_data, created_at, last_sign_in_at) values ($1, $2, $3, now() - $4 * interval '1 day', now() - $5 * interval '1 day')`, [id, u.email, JSON.stringify({ name: u.name }), ago, seen]);
    return id;
  };
  const owner = await add(OWNER, 60);
  await pg.query(`insert into app.admins (user_id, role) values ($1, 'owner')`, [owner]);
  if (sample) await seed(pg, add);

  const srv = http.createServer(async (q, r) => {
    try {
      const url = new URL(q.url, `http://${q.headers.host}`);
      if (url.pathname.startsWith('/api/')) {
        const parts = []; for await (const x of q) parts.push(x); const b = Buffer.concat(parts);
        const headers = { ...q.headers, 'cf-connecting-ip': q.socket.remoteAddress };
        const res = await handle(new Request(url, { method: q.method, headers, body: b.length ? b : undefined }), ENV, sb.fetch);
        r.writeHead(res.status, [...res.headers]); return r.end(Buffer.from(await res.arrayBuffer()));
      }
      let name = url.pathname.slice(1) || 'index.html'; if (name === 'admin') name = 'admin.html';
      if (!PAGES.has(name) && !/^covers\/\d+\.webp$/.test(name)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'content-type': TYPES[name.split('.').pop()], 'cache-control': 'no-store', ...(name === 'admin.html' && { 'x-frame-options': 'DENY' }) });
      fs.createReadStream(path.join(ROOT, name)).pipe(r);
    } catch (e) { console.log(e.message); r.writeHead(500); r.end(); }
  });
  await new Promise(ok => srv.listen(port, '127.0.0.1', ok));
  return { url: `http://localhost:${srv.address().port}/`, pg, sb, stop: async () => { await new Promise(ok => { srv.close(ok); srv.closeAllConnections(); }); await pg.close(); } };
}

// أرقام وهمية عشان الرسومات يبان شكلها
async function seed(pg, add) {
  let n = 7; const rnd = m => (n = n * 48271 % 2147483647) % m;
  for (const [i, name] of ['منى', 'أحمد', 'سلمى', 'يوسف', 'نور', 'كريم', 'هبة', 'عمر', 'ملك', 'حسن', 'رنا', 'طارق'].entries()) await add({ email: `user${i + 1}@example.test`, name }, i * 2 + rnd(3), rnd(9));
  for (const [i, x] of (await pg.query(`select id from auth.users where email like 'user%' order by email`)).rows.entries()) {
    if (i % 4 === 3) continue;
    await pg.query('insert into app.profiles (user_id, data_bytes) values ($1, $2)', [x.id, 4000 + rnd(900000)]);
    await pg.query(`insert into app.devices (user_id, device_id, name, last_seen_at) values ($1, $2, 'موبايل', now() - $3 * interval '1 day')`, [x.id, randomUUID(), rnd(12)]);
  }
  for (let day = 29; day >= 0; day--) for (let i = 3 + rnd(9) + (29 - day) / 3 | 0; i > 0; i--) {
    const v = randomUUID(), back = rnd(5) === 0 ? rnd(day + 1) : day;
    await pg.query(`insert into app.visitors (visitor, first_day, last_day, net, mobile, member) values ($1, app.today() - $2::int, app.today() - $3::int, $4, $5, $6)`, [v, day, back, 'n' + rnd(150), rnd(3) > 0, rnd(6) === 0]);
    await pg.query('insert into app.visit_days (day, visitor) values (app.today() - $1::int, $2) on conflict do nothing', [day, v]);
    if (back !== day) await pg.query('insert into app.visit_days (day, visitor) values (app.today() - $1::int, $2) on conflict do nothing', [back, v]);
  }
  for (let h = 167; h >= 0; h--) for (const [op, base, ms] of [['site', 14, 100], ['pull', 9, 200], ['push', 6, 300], ['login', 2, 500], ['media_up', 1, 1200]]) {
    const n = base + rnd(base * 2 + 1);
    await pg.query(`insert into app.metrics (hour, op, ms, n, errors) values (date_trunc('hour', now()) - $1 * interval '1 hour', $2, $3, $4, $5)`, [h, op, ms, n, rnd(40) === 0 ? 1 : 0]);
  }
  await pg.query(`insert into app.client_errors (day, msg, place, mobile, n) values (app.today(), 'TypeError: Cannot read properties of undefined (reading …)', 'index.html:2140:18', true, 3), (app.today(), 'QuotaExceededError: The quota has been exceeded.', 'promise', true, 1)`);
  for (const t of ['زرار الإضافة على الموبايل محتاج يكبر شوية', 'عايز أضيف أكتر من حصّالة'])
    await pg.query(`insert into app.feedback (visitor, net, body) values ($1, 'seed', $2)`, [randomUUID(), t]);
  await pg.query(`insert into app.polls (question, options) values ('نضيف إيه الأول؟', '["تنبيهات على الموبايل","مشاركة مع العيلة","رياضة"]')`);
  for (let i = 0; i < 23; i++) await pg.query(`insert into app.poll_votes (poll_id, visitor, net, choice) values (1, $1, 'seed', $2)`, [randomUUID(), rnd(3)]);
}

if (import.meta.filename === path.resolve(process.argv[1] || '')) {
  const s = await start();
  console.log(`يومي: ${s.url}\nغرفة التحكم: ${s.url}admin\nالحساب: ${OWNER.email}\nالباسورد: ${OWNER.password}\n(بيانات وهمية، وCtrl+C يقفل)`);
}
