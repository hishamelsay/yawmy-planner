// السرعة وخطة التنفيذ ببيانات 1,000 مستخدم. الأرقام من Postgres جوه Node على الجهاز، من غير وقت النت
import assert from 'node:assert/strict'; import { database, as, call, person, push, pull, item, items, id, suite } from './lib.mjs';
const { t, end } = suite('سرعة'), pg = await database(), A = await person(pg), U = 1000, N = 475;
await pg.exec(`set session_replication_role = replica;
 insert into auth.users select gen_random_uuid(), 'x' from generate_series(1, ${U}); insert into app.profiles (user_id, ver) select id, ${N} from auth.users on conflict do nothing;
 insert into app.chunks (user_id, kind, part, data, hash, bytes, ver) select p.user_id, 'books', 'b' || g, '{"id":"b"}', 'x', 10, g from app.profiles p, generate_series(1, ${N}) g where p.ver = ${N};
 set session_replication_role = origin; analyze;`);
const med = (a, q) => [...a].sort((x, y) => x - y)[Math.floor(a.length * q)], run = async (n, f) => { const a = []; for (let i = 0; i < n; i++) { const s = performance.now(); await f(i); a.push(performance.now() - s); } return a; }, say = (n, a) => console.log(`   ${n}: الوسط ${med(a, .5).toFixed(1)} ms، 95% أقل من ${med(a, .95).toFixed(1)} ms`);
let v = 0; const month = i => ({ '2026-12-01': Array.from({ length: 60 }, (_, j) => ({ id: 'i' + j, title: 'مهمة تجربة رقم ' + j + ' ' + i, done: false, st: 'todo', scope: 'me' })) });

await t(`حفظ تعديل واحد وسط ${U * N} قطعة`, async () => { const a = await run(100, async i => { const r = await push(pg, A, v, [item('items', '2026-12', month(i))]); assert.ok(r.ok); v = r.ver; }); say('حفظ', a); assert.ok(med(a, .95) < 200); });
await t('سؤال «فيه جديد؟» ومفيش', async () => { const a = await run(100, () => call(pg, A.u, 'pull', A.dev, A.epoch, v, null)); say('سؤال', a); assert.ok(med(a, .95) < 200); });
await t('أول رفع وأول تنزيل لسنة (600 KB في 475 قطعة)', async () => {
  const B = await person(pg), l = items(...Array.from({ length: N }, (_, i) => item('pages', 'p' + i, { id: 'p' + i, h: 'س'.repeat(620) }))); console.log('   الحجم KB', Math.round(Buffer.byteLength(l) / 1024));
  say('رفع', await run(1, async () => assert.ok((await push(pg, B, 0, l)).ok))); const a = await run(5, async () => assert.equal((await pull(pg, B)).items.length, N)); say('تنزيل', a);
});
await t('كل طلب بيستخدم فهرسه، مش بيلف على الجدول', async () => {
  const u = (await pg.query(`select user_id from app.profiles where ver = ${N} limit 1`)).rows[0].user_id;
  for (const [n, q, ix] of [['هات الجديد', `select * from app.chunks where user_id = '${u}' and ver >= 470 and (ver, kind, part) > (470, '', '') order by ver, kind, part limit 500`, 'chunks_pull_idx'], ['قطعة', `select * from app.chunks where user_id = '${u}' and kind = 'books' and part = 'b5'`, 'chunks_pkey'], ['تنضيف التاريخ', `delete from app.chunk_history where day < '2020-01-01'`, 'chunk_history_day_idx']]) {
    if (n === 'تنضيف التاريخ') await pg.exec(`set session_replication_role = replica; insert into app.chunk_history select user_id, 'books', 'h' || g, '2026-12-01', null, 1 from app.profiles, generate_series(1, 30) g; set session_replication_role = origin; analyze app.chunk_history`);
    const x = (await pg.query('explain analyze ' + q)).rows.map(r => r['QUERY PLAN']).join('\n'); assert.match(x, new RegExp(ix), n + '\n' + x); assert.doesNotMatch(x, /Seq Scan/); console.log(`   ${n}: ${x.match(/Execution Time: .*/)[0]}`);
  }
});
await pg.close(); end();