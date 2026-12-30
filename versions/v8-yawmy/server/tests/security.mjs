// محاولات وصول لبيانات حد تاني
import assert from 'node:assert/strict'; import { database, as, call, person, push, pull, item, id, suite } from './lib.mjs';
const { t, end } = suite('أمان'), pg = await database(), A = await person(pg), B = await person(pg);
await push(pg, A, 0, [item('bills', '', [{ id: 'a', n: 'سر أ' }])]); await push(pg, B, 0, [item('bills', '', [{ id: 'b', n: 'سر ب' }])]);
await pg.exec('update app.limits set media_bytes = 1000000'); await call(pg, A.u, 'media_add', 'pic', 'image/webp', 10);
const no = (p, re = /permission denied/) => assert.rejects(p, re), TABLES = ['profiles', 'devices', 'chunks', 'chunk_history', 'media', 'consents', 'security_events'], ALL = [...TABLES, 'limits', 'chunk_kinds', 'file_deletions'];

await t('المستخدم مايوصلش لأي جدول مباشرة: قراية وكتابة وتعديل ومسح', async () => {
  for (const x of ALL) for (const q of [`select * from app.${x}`, `insert into app.${x} default values`, `delete from app.${x}`]) await no(as(pg, A.u, q));
  for (const x of ['chunks set ver = 9', 'profiles set ver = 9', 'limits set chunks = 9']) await no(as(pg, A.u, 'update app.' + x));
});
await t('من غير دخول: ولا باب بيفتح', async () => {
  const f = (await pg.query(`select proname n, pronargs - pronargdefaults a from pg_proc where pronamespace = 'api'::regnamespace`)).rows; assert.ok(f.length >= 12);
  for (const x of f) await no(as(pg, null, `select api.${x.n}(${Array(x.a).fill('null').join(',')})`, [], 'anon'));
  for (const x of f) assert.equal((await as(pg, null, `select api.${x.n}(${Array(x.a).fill('null').join(',')}) r`))[0].r.code, 'auth', x.n);
});
await t('الدوال الداخلية والصيانة مقفولة على المستخدم', async () => { for (const x of ['clean()', 'check_all()', `why_bad('a','b','c','d')`]) await no(as(pg, A.u, `select app.${x}`)); });
await t('الصيانة: للمفتاح السري بس', async () => { for (const [u, role] of [[A.u, 'authenticated'], [null, 'anon']]) for (const x of ['due()', 'files()', "done('{}')"]) await no(as(pg, u, `select maint.${x}`, [], role)); });
await t('كل واحد بيشوف بياناته بس', async () => {
  const a = await pull(pg, A), b = await pull(pg, B); assert.match(a.items[0].d, /سر أ/); assert.match(b.items[0].d, /سر ب/); assert.equal(a.items.length, 1); assert.equal(b.items.length, 1);
});
await t('جهاز حد تاني مرفوض في كل باب', async () => {
  assert.equal((await call(pg, B.u, 'pull', A.dev, A.epoch, 0, null)).code, 'hello');
  assert.equal((await push(pg, B, 1, [item('bills', '', [])], { dev: A.dev })).code, 'hello');
  assert.equal((await call(pg, B.u, 'revoke_device', A.dev)).code, 'device'); assert.equal((await call(pg, B.u, 'restore_day', A.dev, new Date().toISOString().slice(0, 10))).code, 'hello');
  assert.equal((await call(pg, B.u, 'media_ready', 'pic')).code, 'media'); assert.ok(!(await call(pg, B.u, 'devices')).items.some(d => d.id === A.dev));
});
await t('حتى لو باب فيه غلطة: القاعدة نفسها بترفض صف مش بتاعك', async () => {
  const q = async (s, a = []) => pg.transaction(async x => { await x.query(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: B.u })]); await x.exec('set local role yawmy_api'); return x.query(s, a); });
  for (const x of TABLES) assert.equal((await q(`select count(*)::int n from app.${x} where user_id = $1`, [A.u])).rows[0].n, 0, x);
  assert.equal((await q('update app.chunks set ver = 99 where user_id = $1', [A.u])).affectedRows, 0);
  await no(q(`insert into app.chunks (user_id, kind, data, ver) values ($1, 'shop', '[]', 1)`, [A.u]), /row-level security/);
  await no(q('update app.chunks set user_id = $1', [A.u])); await no(q('delete from app.chunks')); await no(q('update app.chunk_history set data = null')); await no(q('update app.consents set doc_ver = 2'));
});
await t('مفيش جدول من غير حماية، ومفيش باب من غير مسار بحث ثابت', async () => {
  assert.equal((await pg.query(`select count(*)::int n from pg_class where relnamespace = 'app'::regnamespace and relkind = 'r' and not relrowsecurity`)).rows[0].n, 0);
  assert.equal((await pg.query(`select count(*)::int n from pg_proc where pronamespace in ('api'::regnamespace, 'app'::regnamespace) and not coalesce(proconfig::text like '%search_path=%', false)`)).rows[0].n, 0);
  assert.equal((await pg.query(`select count(*)::int n from pg_proc p join pg_roles r on r.oid = proowner where pronamespace = 'api'::regnamespace and (rolname <> 'yawmy_api' or rolbypassrls or rolsuper)`)).rows[0].n, 0);
});
await t('كلام فيه أوامر SQL بيتحفظ كلام', async () => {
  const s = `'); drop table app.chunks; -- <script>`; assert.ok((await push(pg, B, 1, [item('shop', '', [{ id: 'x', t: s }])])).ok);
  assert.equal(JSON.parse((await pull(pg, B, 1)).items[0].d)[0].t, s);
});
await t('أسماء ومحتوى غريب مرفوض: نوع، شهر، يوم، رقم، شكل، بصمة، JSON، حجم، تكرار', async () => {
  const v = (await pull(pg, A)).ver, w = async l => { const r = await push(pg, A, v, l); return r.info?.why || r.code; };
  assert.equal(await w([item('hack', '', [])]), 'kind'); assert.equal(await w([item('items', '2026-13', {})]), 'part'); assert.equal(await w([item('bills', 'x', [])]), 'part');
  assert.equal(await w([item('items', '2026-12', { '2026-11-01': [] })]), 'day'); assert.equal(await w([item('pages', 'n1', { id: 'n2' })]), 'id'); assert.equal(await w([item('bills', '', {})]), 'shape');
  assert.equal(await w([{ ...item('bills', '', []), h: 'x' }]), 'hash'); assert.equal(await w([{ k: 'bills', p: '', d: '[1', h: (await import('./lib.mjs')).sha('[1') }]), 'json');
  assert.equal(await w([item('water', '2026-12', { '2026-12-01': 'x'.repeat(17000) })]), 'size'); assert.equal(await w([item('bills', '', []), item('bills', '', [1])]), 'twice'); assert.equal(await w([item('order', 'bills', [])]), 'part');
  assert.equal(await w([]), 'count'); assert.equal((await pull(pg, A)).ver, v);
});
await t('الحد الأقصى للمساحة والأجهزة بيتطبق', async () => {
  const C = await person(pg); await pg.exec('update app.limits set data_bytes = 100, devices = 1');
  assert.equal((await push(pg, C, 0, [item('shop', '', [{ id: 'a', t: 'x'.repeat(200) }])])).code, 'full'); assert.equal((await call(pg, C.u, 'hello', id(), 'تاني')).code, 'devices');
  await pg.exec('update app.limits set data_bytes = 10485760, devices = 20');
});
await t('من غير موافقة مفيش حفظ', async () => {
  const u = id(), dev = id(); await pg.query('insert into auth.users values ($1, $2)', [u, 'x']); const h = await call(pg, u, 'hello', dev, 'م'), x = { u, dev, epoch: h.epoch };
  assert.equal((await push(pg, x, 0, [item('shop', '', [])])).code, 'terms'); await call(pg, u, 'agree', 'terms', 1); assert.equal((await push(pg, x, 0, [item('shop', '', [])])).code, 'terms');
});
await t('جهاز اتشال: لا قراية ولا كتابة ولا رجوع', async () => {
  const d = id(); await call(pg, A.u, 'hello', d, 'موبايل'); await call(pg, A.u, 'revoke_device', d);
  assert.equal((await pull(pg, A, 0, d)).code, 'revoked'); assert.equal((await push(pg, A, 1, [item('shop', '', [])], { dev: d })).code, 'revoked'); assert.equal((await call(pg, A.u, 'hello', d, 'موبايل')).code, 'revoked');
});
await t('ملفات خطرة أو كبيرة أو زيادة عن المساحة مرفوضة، والرفع مقفول من غير حد', async () => {
  for (const [i, m, b, c] of [['h', 'text/html', 5, 'media'], ['s', 'image/svg+xml', 5, 'media'], ['../x', 'image/webp', 5, 'media'], ['b', 'image/webp', 0, 'media'], ['f', 'image/webp', 2e6, 'full']]) assert.equal((await call(pg, A.u, 'media_add', i, m, b)).code, c, i);
  await pg.exec('update app.limits set media_bytes = null'); assert.equal((await call(pg, A.u, 'media_add', 'z', 'image/webp', 5)).code, 'media_closed');
});
await pg.close(); end();
