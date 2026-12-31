// البوابة: الأكونت، الجلسة، الحماية، وأبواب البيانات. قصاد Supabase تجريبي والداتابيز الحقيقية
import assert from 'node:assert/strict'; import { database, suite, id, item } from './lib.mjs';
import { fakeSupabase } from './fake-supabase.mjs'; import { handle, weakPassword } from '../gateway.js';
const { t, end } = suite('البوابة'), pg = await database(), sb = fakeSupabase(pg), ORIGIN = 'https://yawmy.test';
const ENV = { SUPABASE_URL: 'https://p.supabase.test', SUPABASE_KEY: 'public-key' };
// متصفح صغير: بيشيل الـ Cookie ويبعتها
function browser(env = ENV) {
  const jar = {}; const B = async (fn, body = {}, o = {}) => {
    const h = { origin: ORIGIN, 'content-type': 'application/json', cookie: Object.entries(jar).map(x => x.join('=')).join('; '), 'cf-connecting-ip': '203.0.113.9', ...o.headers };
    const r = await handle(new Request(ORIGIN + '/api/' + fn, { method: o.method || 'POST', headers: h, body: o.method === 'GET' ? undefined : o.raw ?? JSON.stringify(body) }), env, sb.fetch);
    B.set = r.headers.getSetCookie(); for (const c of B.set) { const [n, v] = c.split(';')[0].split('='); if (v) jar[n] = v; else delete jar[n]; }
    B.status = r.status; return r.json();
  };
  B.jar = jar; return B;
}
const PASS = 'الشاي بالنعناع كل صبح', mail = () => sb.mail.at(-1).code;
async function account(email, env) {
  const B = browser(env); assert.equal((await B('signup', { email, name: 'سارة', password: PASS })).ok, true); assert.equal((await B('confirm', { email, code: mail() })).ok, true); return B;
}
async function ready(B) {
  const dev = id(), h = await B('hello', { p_device: dev, p_name: 'كمبيوتر' }); assert.equal(h.ok, true);
  for (const k of ['terms', 'sensitive']) assert.equal((await B('agree', { p_kind: k, p_ver: h.terms })).ok, true);
  return { dev, epoch: h.epoch };
}

await t('الباسورد: طويل ومش متوقع، ومن غير شرط رموز', () => {
  for (const p of [PASS, 'correct horse battery', 'بحب القهوة من غير سكر']) assert.equal(weakPassword(p, 'sara@x.com', 'سارة'), '', p);
  assert.equal(weakPassword('Aa1!Aa1!'), 'short'); assert.equal(weakPassword('ص'.repeat(37) + 'abc'), 'long');
  for (const p of ['aaaaaaaaaaaaaaaa', 'abcabcabcabcabcabc', '1234567891234567', 'passwordpassword1', 'yawmy yawmy yawmy 1234', 'sara-sara-123456', 'qwertyuiop123456']) assert.equal(weakPassword(p, 'sara@x.com'), 'common', p);
});
await t('إنشاء حساب: كود على الإيميل، وبعدها داخل. والمفاتيح في Cookie مقفولة', async () => {
  const B = browser(), r = await B('signup', { email: ' A@Example.com ', name: 'أحمد', password: PASS }); assert.deepEqual(r, { ok: true, confirm: true }); assert.equal(B.set.length, 0);
  assert.equal((await B('login', { email: 'a@example.com', password: PASS })).code, 'unconfirmed');
  assert.equal((await B('confirm', { email: 'a@example.com', code: '000000' })).code, 'code');
  const c = mail().replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]); const ok = await B('confirm', { email: 'a@example.com', code: c }); assert.equal(ok.user.name, 'أحمد'); assert.equal(ok.user.email, 'a@example.com');
  assert.equal(B.set.length, 2); for (const s of B.set) assert.match(s, /^__Host-yw_[ar]t=[^;]+; Path=\/; HttpOnly; Secure; SameSite=Strict; Max-Age=\d+$/);
  assert.ok(!JSON.stringify(ok).includes('token')); assert.equal((await B('me')).user.name, 'أحمد');
});
await t('بيانات ناقصة أو ضعيفة مابتوصلش لـ Supabase', async () => {
  const B = browser(), n = sb.log.length;
  assert.equal((await B('signup', { email: 'x', name: 'أ', password: PASS })).code, 'email'); assert.equal((await B('signup', { email: 'x@y.com', name: '', password: PASS })).code, 'name');
  assert.equal((await B('signup', { email: 'x@y.com', name: 'أ', password: 'قصير' })).code, 'short'); assert.equal((await B('confirm', { email: 'x@y.com', code: 'abc' })).code, 'code'); assert.equal((await B('login', { email: 'x@y.com' })).code, 'bad_login');
  assert.equal(sb.log.length, n);
});
await t('محدش يعرف مين عنده حساب: نفس الرد للإيميل المتسجل والجديد', async () => {
  const B = browser(); assert.deepEqual(await B('signup', { email: 'a@example.com', name: 'حد', password: PASS }), { ok: true, confirm: true });
  for (const fn of ['forgot', 'resend']) assert.deepEqual(await B(fn, { email: 'nobody@example.com' }), { ok: true });
  assert.equal((await B('login', { email: 'nobody@example.com', password: PASS })).code, (await B('login', { email: 'a@example.com', password: 'غلط غلط غلط غلط' })).code);
});
await t('طلب من موقع تاني أو بشكل غلط بيترفض', async () => {
  const B = await account('csrf@example.com'), n = sb.log.length;
  assert.equal((await B('me', {}, { headers: { origin: 'https://evil.test' } })).code, 'origin'); assert.equal(B.status, 403);
  assert.equal((await B('me', {}, { headers: { origin: '' } })).code, 'origin');
  assert.equal((await B('logout', {}, { headers: { 'content-type': 'text/plain' } })).code, 'origin');
  assert.equal((await B('me', {}, { method: 'GET' })).code, 'method'); assert.equal((await B('nothing')).code, 'none');
  for (const fn of ['__proto__', 'constructor', 'toString', 'check_all', 'clean']) assert.equal((await B(fn)).code, 'none', fn);
  assert.equal((await B('me', {}, { raw: '{' })).code, 'bad'); assert.equal((await B('login', {}, { raw: 'x'.repeat(5000) })).code, 'big'); assert.equal(sb.log.length, n);
});
await t('أبواب البيانات: من غير دخول لأ، وبعد الدخول بترفع وتنزل', async () => {
  assert.equal((await browser()('hello', { p_device: id(), p_name: 'x' })).code, 'auth');
  const B = await account('data@example.com'), d = await ready(B), it = item('water', '2026-12', { '2026-12-30': 3 });
  const p = await B('push', { p_device: d.dev, p_push: id(), p_epoch: d.epoch, p_base: 0, p_schema: 8, p_items: [it] }); assert.deepEqual([p.ok, p.ver], [true, 1], sb.dbError);
  const r = await B('pull', { p_device: d.dev, p_epoch: d.epoch, p_since: 0 }); assert.equal(r.items[0].d, it.d);
  assert.equal((await B('devices')).items.length, 1); assert.equal((await B('hello', [d.dev, 'كمبيوتر'])).ver, 1); // بالترتيب زي كود المزامنة
  assert.equal((await B('pull', [d.dev, d.epoch, 0, null])).items.length, 1);
  const C = await account('other@example.com'), e = await ready(C); assert.deepEqual((await C('pull', { p_device: e.dev, p_epoch: e.epoch, p_since: 0 })).items, []);
});
await t('مفتاح الدخول خلص: بيتجدد لوحده. ولو اتلغى، لازم يدخل تاني', async () => {
  sb.life = 30; const B = await account('old@example.com'); sb.life = 3600; const before = B.jar['__Host-yw_rt'];
  assert.equal((await B('me')).ok, true); assert.notEqual(B.jar['__Host-yw_rt'], before); assert.equal(B.set.length, 2);
  const stale = { ...B.jar }; assert.equal((await B('me')).ok, true); assert.equal(B.set.length, 0);
  delete B.jar['__Host-yw_at']; assert.equal((await B('me')).ok, true); B.jar['__Host-yw_rt'] = stale['__Host-yw_rt']; delete B.jar['__Host-yw_at'];
  assert.equal((await B('me')).code, 'auth'); assert.deepEqual(B.jar, {});
});
await t('النت وقع أو Supabase واقع: مايخرّجش المستخدم', async () => {
  const B = await account('net@example.com'); delete B.jar['__Host-yw_at']; const rt = B.jar['__Host-yw_rt']; sb.down = true;
  assert.equal((await B('me')).code, 'server'); assert.equal(B.status, 502); assert.equal(B.jar['__Host-yw_rt'], rt); sb.down = false; assert.equal((await B('me')).ok, true);
});
await t('خروج من الجهاز ده بس، وخروج من كل الأجهزة', async () => {
  const B = await account('out@example.com'), C = browser(), D = browser(); for (const x of [C, D]) await x('login', { email: 'out@example.com', password: PASS });
  await B('logout'); assert.deepEqual(B.jar, {}); assert.equal((await C('me')).ok, true);
  await C('logout_all'); assert.equal((await D('me')).code, 'auth');
});
await t('نسيت الباسورد: كود وباسورد جديد، واللي كان داخل بالقديم يخرج', async () => {
  const B = await account('forgot@example.com'), C = browser(); await C('forgot', { email: 'forgot@example.com' }); const c = mail();
  assert.equal((await C('reset', { email: 'forgot@example.com', code: c, password: 'قصير' })).code, 'short');
  assert.equal((await C('reset', { email: 'forgot@example.com', code: c, password: PASS + ' جديد' })).ok, true); assert.equal((await C('me')).ok, true); assert.equal((await B('me')).code, 'auth');
  assert.equal((await B('login', { email: 'forgot@example.com', password: PASS })).code, 'bad_login');
});
await t('تغيير الباسورد ومسح الحساب محتاجين الباسورد من تاني', async () => {
  const B = await account('sure@example.com'); await ready(B);
  assert.equal((await B('ask_delete', { password: 'مش هو ده خالص أبدا' })).code, 'bad_login'); assert.equal((await B('ask_delete', {})).code, 'bad_login');
  const r = await B('ask_delete', { password: PASS }); assert.equal(r.ok, true, sb.dbError); assert.equal((await B('cancel_delete')).ok, true);
  assert.equal((await B('password', { password: PASS, next: 'قصير' })).code, 'short'); assert.equal((await B('password', { password: 'غلط', next: PASS + ' ٢' })).code, 'bad_login');
  assert.equal((await B('password', { password: PASS, next: PASS + ' ٢' })).ok, true); assert.equal((await browser()('login', { email: 'sure@example.com', password: PASS + ' ٢' })).ok, true);
});
await t('المفتاح السري (لو موجود) للدخول بس ومعاه IP المستخدم، ومابيوصلش للبيانات أبدًا', async () => {
  sb.log.length = 0; const B = await account('ip@example.com', { ...ENV, SUPABASE_SECRET: 'secret-key' }); await ready(B); await B('me'); await B('logout');
  const auth = sb.log.filter(x => /signup|verify/.test(x.path)), gates = sb.log.filter(x => x.headers['content-profile'] === 'gate'), count = gates.filter(x => x.path === '/rest/v1/rpc/metric'), open = gates.filter(x => !count.includes(x)), rest = sb.log.filter(x => /rest|user|logout/.test(x.path) && !gates.includes(x));
    assert.deepEqual([...new Set(open.map(x => x.path))], ['/rest/v1/rpc/site']); // المفتاح السري في الداتابيز لإعدادات الموقع العامة بس
  assert.ok(auth.length >= 2 && rest.length >= 4);
  for (const x of auth) { assert.equal(x.headers.apikey, 'secret-key'); assert.equal(x.headers['sb-forwarded-for'], '203.0.113.9'); }
  for (const x of rest) { assert.equal(x.headers.apikey, 'public-key'); assert.equal(x.headers['sb-forwarded-for'], undefined); }
});
await t('من غير إعدادات بيقول كده، والردود مابتتخزنش', async () => {
  assert.equal((await browser({})('me')).code, 'setup');
  const r = await handle(new Request(ORIGIN + '/api/me', { method: 'POST', headers: { origin: ORIGIN, 'content-type': 'application/json' }, body: '{}' }), ENV, sb.fetch); assert.equal(r.headers.get('cache-control'), 'no-store');
});
await t('الصور: محتاجة المفتاح السري وحد متحدد، وكل واحد بيشوف ملفاته بس', async () => {
  const env = { ...ENV, SUPABASE_SECRET: sb.secret }, B = await account('pic@example.com', env), C = await account('pic2@example.com', env); await ready(B); await ready(C);
  const upload = async (X, mid, bytes, type = 'image/webp', head = {}) => X('media_up', {}, { raw: bytes, headers: { 'content-type': type, 'x-media-id': mid, ...head } });
  const get = async (X, mid) => { const r = await handle(new Request(ORIGIN + '/api/media_get', { method: 'POST', headers: { origin: ORIGIN, 'content-type': 'application/json', cookie: Object.entries(X.jar).map(x => x.join('=')).join('; ') }, body: JSON.stringify({ id: mid }) }), env, sb.fetch); return { type: r.headers.get('content-type'), at: r.headers.get('content-disposition'), sniff: r.headers.get('x-content-type-options'), text: await r.text() }; };
  assert.equal((await upload(B, 'a1', 'pic1')).code, 'media_closed'); // الحد لسه ماتحددش
  await pg.query('update app.limits set media_bytes = 40');
  assert.deepEqual(await upload(B, 'a1', 'pic1'), { ok: true }, sb.dbError); assert.deepEqual(await upload(B, 'a1', 'pic1'), { ok: true }); assert.equal(sb.files.size, 1);
  assert.equal((await upload(B, 'a1', 'another one')).code, 'media_reused'); assert.equal((await upload(B, 'big', 'x'.repeat(60))).code, 'full');
  const g = await get(B, 'a1'); assert.deepEqual([g.text, g.type, g.at, g.sniff], ['pic1', 'image/webp', 'attachment', 'nosniff']);
  assert.match((await get(C, 'a1')).text, /"code":"media"/); assert.match((await get(browser(env), 'a1')).text, /"code":"auth"/);
  assert.equal((await upload(B, 'h1', 'text', 'text/html')).ok, true); assert.equal((await get(B, 'h1')).type, 'application/octet-stream');
  for (const bad of ['a.b', 'a/b', '']) assert.ok(['media', 'origin'].includes((await upload(B, bad, 'x')).code), bad);
  assert.equal((await upload(B, 'a9', 'x', 'image/webp', { origin: 'https://evil.test' })).code, 'origin');
  assert.equal((await browser()('media_up', {}, { raw: 'x', headers: { 'x-media-id': 'z' } })).code, 'media_closed'); // من غير مفتاح سري
  assert.equal((await B('media_add', { p_id: 'q', p_mime: 'image/webp', p_bytes: 1 })).code, 'none');
  assert.equal((await B('media_used', { p_ids: ['a1'] })).ok, true);
});
await t('المهمة اليومية: بمفتاحها بس، وبتمسح الحساب اللي مهلته خلصت وملفاته، وغيره لأ', async () => {
  const env = { ...ENV, SUPABASE_SECRET: sb.secret, MAINTAIN_KEY: 'm'.repeat(40) }, B = await account('gone@example.com', env), C = await account('stays@example.com', env); await ready(B); await ready(C);
  await pg.query('update app.limits set media_bytes = 1000');
  for (const [X, mid] of [[B, 'g1'], [C, 'k1']]) assert.equal((await X('media_up', {}, { raw: 'file', headers: { 'content-type': 'image/webp', 'x-media-id': mid } })).ok, true, sb.dbError);
  const run = async (key, e = env) => (await handle(new Request(ORIGIN + '/api/maintain', { method: 'POST', headers: key ? { 'x-maintain-key': key } : {} }), e, sb.fetch)).json();
  for (const [k, e] of [[''], ['x'.repeat(40)], ['m'.repeat(39)], ['short', { ...env, MAINTAIN_KEY: 'short' }]]) assert.equal((await run(k, e)).code, 'none', k);
  assert.equal((await B('ask_delete', { password: PASS, days: 0 })).ok, true, sb.dbError); const before = sb.files.size;
  const r = await run(env.MAINTAIN_KEY); assert.equal(r.ok, true, sb.dbError); assert.equal(r.users, 1); assert.ok(r.files >= 1); assert.equal(sb.files.size, before - 1);
  assert.equal((await B('me')).code, 'auth'); assert.equal((await C('me')).ok, true); assert.equal((await pg.query('select count(*)::int n from app.file_deletions')).rows[0].n, 0);
  for (const fn of ['maintain', 'due', 'files', 'done', 'maintain_due']) if (fn !== 'maintain') assert.equal((await C(fn)).code, 'none', fn);
  for (const fn of ['due']) assert.equal((await C(fn)).code, 'none', fn);
  const me = (await C('me')).user.id; await assert.rejects(pg.transaction(async q => { await q.exec('set local role authenticated'); await q.query('select maint.due()'); }), /permission denied/);
});
await pg.close(); end();
