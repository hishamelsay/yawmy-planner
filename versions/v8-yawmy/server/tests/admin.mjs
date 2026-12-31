// غرفة التحكم: مين يقدر يعمل إيه، وعدّ الزوار، والأبواب العامة. قصاد Supabase تجريبي والداتابيز الحقيقية
import assert from 'node:assert/strict'; import { database, as, person, suite, id } from './lib.mjs';
import { fakeSupabase } from './fake-supabase.mjs'; import { handle } from '../gateway.js';
const { t, end } = suite('الإدارة'), pg = await database(), sb = fakeSupabase(pg), ORIGIN = 'https://yawmy.test';
const ENV = { SUPABASE_URL: 'https://p.supabase.test', SUPABASE_KEY: 'public-key', SUPABASE_SECRET: sb.secret };
function browser(ip = '203.0.113.9') {
  const jar = {}; const B = async (fn, body = {}) => {
    const r = await handle(new Request(ORIGIN + '/api/' + fn, { method: 'POST', headers: { origin: ORIGIN, 'content-type': 'application/json', 'cf-connecting-ip': ip, 'user-agent': 'Mozilla', cookie: Object.entries(jar).map(x => x.join('=')).join('; ') }, body: JSON.stringify(body) }), ENV, sb.fetch);
    for (const c of r.headers.getSetCookie()) { const [n, v] = c.split(';')[0].split('='); if (v) jar[n] = v; else delete jar[n]; }
    B.status = r.status; return r.json();
  };
  B.jar = jar; return B;
}
const PASS = 'الشاي بالنعناع كل صبح', NEW = 'القمر طالع فوق البيوت';
async function account(email) { const B = browser(); assert.equal((await B('signup', { email, name: 'سارة', password: PASS })).ok, true); assert.equal((await B('confirm', { email, code: sb.mail.at(-1).code })).ok, true); return B; }
const one = async (q, a) => (await pg.query(q, a)).rows[0];
const uid = async e => (await one('select id from auth.users where email = $1', [e])).id;

const owner = await account('owner@x.com'), user = await account('user@x.com');
await pg.query(`insert into app.admins (user_id, role) values ($1, 'owner')`, [await uid('owner@x.com')]);
const WRITES = [['adm_user_block', { p_id: id(), p_on: true }], ['adm_save', { p_config: {}, p_seen: new Date().toISOString() }], ['adm_limits', { p_data: 5, p_media: 5, p_devices: 5 }], ['adm_poll_new', { p_question: 'سؤال؟', p_options: ['أ', 'ب'] }], ['adm_poll_close', { p_id: 1 }], ['adm_feedback_set', { p_id: 1, p_done: true }]];
const READS = ['adm_me', 'adm_stats', 'adm_users', 'adm_admins', 'adm_settings', 'adm_log', 'adm_feedback', 'adm_polls', 'adm_health'];

await t('المستخدم العادي ومن غير دخول: ولا باب في غرفة التحكم بيفتح', async () => {
  for (const [f, a] of [...READS.map(f => [f, {}]), ...WRITES, ['adm_exported', { p_what: 'x' }]]) { assert.equal((await user(f, a)).code, 'admin', f); assert.equal((await browser()(f, a)).code, 'auth', f); }
  assert.equal((await user('adm_add', { email: 'z@x.com', name: 'ز', role: 'viewer', password: PASS, next: NEW })).code, 'admin');
  for (const f of ['adm_remove_admin', 'adm_user_delete']) assert.equal((await user(f, { p_id: id(), p_on: true, password: PASS })).code, 'admin', f);
  assert.equal(sb.users.has('z@x.com'), false);
});
await t('حتى من غير البوابة: كل باب adm بيتأكد من الدور، وgate للمفتاح السري بس', async () => {
  const u = (await person(pg)).u, f = (await pg.query(`select proname n, pronargs - pronargdefaults a from pg_proc where pronamespace = 'adm'::regnamespace`)).rows;
  for (const x of f) { const q = `select adm.${x.n}(${Array(x.a).fill('null').join(',')}) r`; assert.equal((await as(pg, u, q))[0].r.code, 'admin', x.n); await assert.rejects(as(pg, null, q, [], 'anon'), /permission denied/); }
  for (const q of [`select gate.site(null,'',false,false,false)`, `select gate.vote(null,'',1,0)`, `select gate.feedback(null,null,'','x')`]) for (const role of ['anon', 'authenticated']) await assert.rejects(as(pg, u, q, [], role), /permission denied/);
  for (const q of ['select app.role()', 'select app.can(1)', `select app.log('a','b')`, 'select * from app.admins', 'select * from app.visitors']) await assert.rejects(as(pg, u, q), /permission denied/);
});
await t('صاحب الموقع يضيف أدمن بإيميل وباسورد: يدخل، ويشوف، ومايعدّلش', async () => {
  const A = { email: 'helper@x.com', name: 'كريم', role: 'viewer', password: PASS, next: NEW };
  assert.equal((await owner('adm_add', { ...A, password: 'غلط غلط غلط غلط' })).code, 'bad_login'); assert.equal((await owner('adm_add', { ...A, next: 'قصير' })).code, 'short');
  assert.deepEqual(await owner('adm_add', A), { ok: true, created: true });
  const h = browser(); assert.equal((await h('login', { email: A.email, password: NEW })).ok, true); assert.equal((await h('adm_me')).role, 'viewer'); assert.equal((await h('adm_stats')).ok, true);
  for (const [f, a] of WRITES) assert.equal((await h(f, a)).code, 'admin', f);
  assert.equal((await h('adm_add', { ...A, email: 'more@x.com', password: NEW })).code, 'admin');
});
await t('مدير يعدّل الموقع بس، ومايلمسش المستخدمين ولا الأدمنز', async () => {
  assert.deepEqual(await owner('adm_add', { email: 'user@x.com', role: 'manager', password: PASS }), { ok: true, created: false });
  const s = await user('adm_settings'); assert.equal((await user('adm_save', { p_config: { signups: true }, p_seen: s.updated })).ok, true);
  assert.equal((await user('adm_user_block', { p_id: id(), p_on: true })).code, 'admin'); assert.equal((await user('adm_limits', { p_data: 5, p_media: 5, p_devices: 5 })).code, 'admin');
  assert.equal((await user('adm_remove_admin', { p_id: await uid('helper@x.com'), password: PASS })).code, 'admin');
  assert.equal((await user('adm_save', { p_config: { signups: false }, p_seen: s.updated })).code, 'stale');
  assert.equal((await owner('adm_remove_admin', { p_id: await uid('owner@x.com'), password: PASS })).code, 'owner');
  assert.equal((await owner('adm_remove_admin', { p_id: await uid('user@x.com'), password: PASS })).ok, true); assert.equal((await user('adm_me')).code, 'admin');
});
await t('إيميل لسه ماتأكدش مابيبقاش أدمن', async () => {
  await browser()('signup', { email: 'squat@x.com', name: 'حد', password: PASS });
  assert.equal((await owner('adm_add', { email: 'squat@x.com', role: 'manager', password: PASS })).code, 'unconfirmed');
});
await t('إيقاف حساب: يقف فورًا ومايعرفش يدخل، ولما يتفك يرجع', async () => {
  const v = await account('v@x.com'), P = await uid('v@x.com'); assert.equal((await v('hello', { p_device: id(), p_name: 'موبايل' })).ok, true);
  assert.equal((await owner('adm_user_block', { p_id: P, p_on: true })).ok, true);
  assert.equal((await v('hello', { p_device: id(), p_name: 'موبايل' })).code, 'auth'); assert.equal((await browser()('login', { email: 'v@x.com', password: PASS })).code, 'blocked');
  assert.equal((await owner('adm_users', { p_q: 'v@x' })).items[0].blocked, true);
  await owner('adm_user_block', { p_id: P, p_on: false }); assert.equal((await browser()('login', { email: 'v@x.com', password: PASS })).ok, true);
  assert.equal((await owner('adm_user_block', { p_id: await uid('owner@x.com'), p_on: true })).code, 'user');
});
await t('مسح حساب من الإدارة: بالباسورد، بمهلة، ومايلغيهوش المستخدم', async () => {
  const P = await uid('v@x.com'); assert.equal((await owner('adm_user_delete', { p_id: P, p_on: true, password: 'غلط' })).code, 'bad_login');
  assert.equal((await owner('adm_user_delete', { p_id: P, p_on: true, password: PASS })).ok, true);
  const r = (await owner('adm_users', { p_q: 'v@x' })).items[0]; assert.ok(r.blocked && Date.parse(r.deleteAt) > Date.now() + 6 * 864e5);
  assert.equal((await owner('adm_user_delete', { p_id: P, p_on: false, password: PASS })).ok, true); assert.equal((await owner('adm_users', { p_q: 'v@x' })).items[0].deleteAt, null);
});
await t('البحث بيدوّر على الحرف زي ما هو', async () => { assert.equal((await owner('adm_users', { p_q: '%' })).total, 0); assert.equal((await owner('adm_users', { p_q: 'سارة' })).total >= 1, true); });
await t('الزوار: نفس الجهاز مرة واحدة، وجهاز جديد يتحسب، والـ IP مابيتخزنش', async () => {
  const a = id(), b = id(), c = id(), B = browser('198.51.100.7');
  for (let i = 0; i < 3; i++) assert.equal((await B('site', { v: a, count: true })).ok, true);
  await B('site', { v: b, count: true, m: true }); await browser('198.51.100.8')('site', { v: c, count: true }); await B('site', { v: id(), count: false });
  const s = (await owner('adm_stats')).visitors; assert.deepEqual([s.total, s.guests, s.nets, s.mobile], [3, 3, 2, 1]);
  assert.ok(!JSON.stringify((await pg.query('select * from app.visitors')).rows).includes('198.51'));
  await user('site', { v: a, count: true }); assert.equal((await owner('adm_stats')).visitors.members, 1);
  await owner('adm_me', { p_visitor: c }); assert.equal((await owner('adm_stats')).visitors.total, 2);
  const d = (await owner('adm_stats')).days; assert.equal(d.length, 30); assert.equal(d.at(-1).visits, 2);
});
await t('الإعدادات بتوصل للموقع، وقفل التسجيل بيتنفذ على السيرفر', async () => {
  const s = await owner('adm_settings'), cfg = { signups: false, banner: { on: true, text: '<img src=x>' }, locks: { rama: { mode: 'locked' } } };
  assert.equal((await owner('adm_save', { p_config: cfg, p_seen: s.updated })).ok, true);
  assert.deepEqual((await browser()('site', {})).config, cfg);
  assert.equal((await browser()('signup', { email: 'new@x.com', name: 'ن', password: PASS })).code, 'closed'); assert.equal(sb.users.has('new@x.com'), false);
});
await t('الشكاوى: بتوصل بإيميل صاحبها، والرد يرجع لجهازه بس، وليها حد', async () => {
  const v = id(); assert.equal((await user('feedback', { v, text: 'الزرار مش شغال' })).ok, true);
  const f = (await owner('adm_feedback')).items[0]; assert.equal(f.email, 'user@x.com'); assert.equal((await owner('adm_feedback_set', { p_id: f.id, p_reply: 'اتصلّح', p_done: true })).ok, true);
  assert.equal((await user('site', { v })).replies[0].reply, 'اتصلّح'); assert.equal((await browser()('site', { v: id() })).replies.length, 0);
  const g = id(), B = browser('192.0.2.1'); for (let i = 0; i < 5; i++) assert.equal((await B('feedback', { v: g, text: 'x' })).ok, true); assert.equal((await B('feedback', { v: g, text: 'x' })).code, 'slow');
  assert.equal((await B('feedback', { v: id(), text: '  ' })).code, 'text');
});
await t('التصويت: صوت لكل جهاز، وسؤال واحد مفتوح', async () => {
  assert.equal((await owner('adm_poll_new', { p_question: 'عايزين إيه؟', p_options: ['أ'] })).code, 'poll');
  await owner('adm_poll_new', { p_question: 'الأول؟', p_options: ['أ', 'ب'] }); await owner('adm_poll_new', { p_question: 'عايزين إيه؟', p_options: ['رياضة', 'سفر'] });
  const v = id(), p = (await browser()('site', { v })).poll; assert.equal(p.question, 'عايزين إيه؟'); assert.equal(p.voted, false);
  for (const choice of [1, 0]) assert.equal((await browser()('vote', { v, poll: p.id, choice })).ok, true);
  assert.equal((await browser()('vote', { v: id(), poll: p.id, choice: 5 })).code, 'poll');
  assert.equal((await browser()('site', { v })).poll.voted, true);
  const l = (await owner('adm_polls')).items; assert.deepEqual(l[0].votes, [0, 1]); assert.equal(l.filter(x => x.open).length, 1);
  await owner('adm_poll_close', { p_id: p.id }); assert.equal((await browser()('site', { v })).poll, null);
});
await t('الحدود بيكتبها صاحب الموقع، وسجل الأدمنز بيقول مين عمل إيه', async () => {
  assert.equal((await owner('adm_limits', { p_data: 2e6, p_media: null, p_devices: 0 })).code, 'limit');
  assert.equal((await owner('adm_limits', { p_data: 2e6, p_media: 3e6, p_devices: 4 })).ok, true); assert.deepEqual((await owner('adm_settings')).limits, { data: 2e6, media: 3e6, devices: 4, history: 30 });
  const l = (await owner('adm_log')).items; assert.equal(l[0].action, 'limits'); assert.equal(l[0].who, 'owner@x.com');
  for (const a of ['admin_add', 'admin_remove', 'block', 'unblock', 'delete', 'undelete', 'settings', 'feedback', 'poll_new', 'poll_close']) assert.ok(l.some(x => x.action === a), a);
});
await t('صحة الموقع: كل طلب بيتعد، وغلطة المتصفح بتتنضّف من أي كلام للشخص قبل ما تتخزن', async () => {
  const B = browser(); await B('site', {});
  assert.equal((await B('error', { msg: 'SyntaxError: Unexpected token "سر خاص" at user@x.com 123456', at: 'index.html:10:2', m: true })).ok, true);
  await B('error', { msg: 'SyntaxError: Unexpected token "كلام تاني" at other@x.com 987654', at: 'index.html:10:2', m: true });
  const h = await owner('adm_health', { p_hours: 24 });
  assert.equal(h.series.length, 24); assert.ok(h.total.n >= 3 && h.p95 > 0); assert.ok(h.ops.some(o => o.op === 'site'));
  assert.equal(h.client.length, 1); assert.equal(h.client[0].n, 2); assert.equal(h.clientTotal, 2);
  assert.ok(!/سر|user@|123456/.test(h.client[0].msg), h.client[0].msg);
  assert.equal((await owner('adm_health', { p_hours: 168 })).series.length, 28);
});
await pg.close(); end();
