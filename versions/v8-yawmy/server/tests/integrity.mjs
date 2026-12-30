// البيانات بترجع زي ما اتبعتت، ومفيش حاجة تضيع
import assert from 'node:assert/strict'; import { database, call, person, push, pull, item, items, sha, id, suite } from './lib.mjs';
const { t, end } = suite('سلامة'), pg = await database(), today = new Date().toISOString().slice(0, 10), day = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const get = (r, k, p = '') => { const x = r.items.find(i => i.k === k && i.p === p); return x && (x.d === null ? null : JSON.parse(x.d)); }, clean = async () => assert.deepEqual((await pg.query('select * from app.check_all()')).rows, []);
const back = async (u, n) => { await pg.query('update app.chunk_history set day = day - $2::int where user_id = $1', [u, n]); };

await t('اللي بيترفع بيرجع حرف بحرف: عربي وإيموجي وترتيب الخانات والأرقام', async () => {
  const A = await person(pg), v = { id: 'n1', t: 'ملاحظة 📌 "علامات" \\ وسطر\nجديد', z: 1, a: 0.1 + 0.2, b: null, h: '<b>أهلًا</b>\u200f\u2028', big: 9007199254740991 };
  const it = item('pages', 'n1', v); await push(pg, A, 0, [it]); const r = await pull(pg, A); assert.equal(r.items[0].d, it.d); assert.equal(r.items[0].h, it.h); assert.equal(sha(r.items[0].d), r.items[0].h);
});
await t('جهاز ورا التاني: بيترفض وياخد الجديد الأول، ومفيش تعديل بيتكتب فوقه', async () => {
  const A = await person(pg), m = id(); await call(pg, A.u, 'hello', m, 'موبايل'); await push(pg, A, 0, [item('shop', '', [{ id: 'a' }])]);
  const r = await push(pg, A, 0, [item('shop', '', [{ id: 'b' }])], { dev: m }); assert.equal(r.code, 'behind'); assert.equal(r.info.ver, 1); assert.deepEqual(get(await pull(pg, A, 0, m), 'shop'), [{ id: 'a' }]);
});
await t('الرد ضاع: نفس الدفعة تاني بترد بنفس الرد، حتى لو جهاز تاني كتب بعدها', async () => {
  const A = await person(pg), m = id(), p = id(), l = [item('water', '2026-12', { '2026-12-01': 5 })]; await call(pg, A.u, 'hello', m, 'م');
  assert.equal((await push(pg, A, 0, l, { id: p })).ver, 1); assert.equal((await push(pg, A, 1, [item('shop', '', [])], { dev: m })).ver, 2);
  const r = await push(pg, A, 0, l, { id: p }); assert.equal(r.ver, 1); assert.equal(r.repeat, true); assert.equal((await pull(pg, A)).ver, 2);
  assert.equal((await push(pg, A, 0, [item('shop', '', [1])], { id: p })).code, 'push_reused');
});
await t('الدفعة كلها أو ولا حاجة: قطعة بايظة بترجّع الكل', async () => {
  const A = await person(pg); assert.equal((await push(pg, A, 0, [item('shop', '', [{ id: 'a' }]), item('bills', '', {})])).code, 'chunk'); const r = await pull(pg, A); assert.equal(r.ver, 0); assert.equal(r.items.length, 0);
  await assert.rejects(pg.transaction(async x => { await x.query(`select set_config('request.jwt.claims', $1, true)`, [JSON.stringify({ sub: A.u })]); await x.exec('set local role authenticated');
    await x.query('select api.push($1,$2,$3,0,8,$4)', [A.dev, id(), A.epoch, items(item('shop', '', [{ id: 'a' }]))]); throw Error('قطع'); }), /قطع/);
  assert.equal((await pull(pg, A)).ver, 0); await clean();
});
await t('التنزيل على دفعات مايفوّتش ومايكررش (2,300 قطعة، وقطع كبيرة)', async () => {
  const A = await person(pg); let v = 0; for (let b = 0; b < 3; b++) v = (await push(pg, A, v, Array.from({ length: b < 2 ? 1000 : 300 }, (_, i) => item('books', `b${b}-${i}`, { id: `b${b}-${i}` })))).ver;
  for (let i = 0; i < 6; i++) v = (await push(pg, A, v, [item('pages', 'p' + i, { id: 'p' + i, h: 'س'.repeat(400000) })])).ver;
  const r = await pull(pg, A); assert.equal(r.items.length, 2306); assert.equal(new Set(r.items.map(x => x.k + x.p)).size, 2306); assert.equal(r.pages, 6); assert.equal((await pull(pg, A, v)).items.length, 0); assert.equal((await pull(pg, A, v - 1)).items.length, 1); await clean();
});
await t('التاريخ فيه شكل القطعة قبل أول تعديل في اليوم، وتاني تعديل مايغيّروش', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('shop', '', ['أ'])]); await back(A.u, 3); await push(pg, A, 1, [item('shop', '', ['ب'])]); await push(pg, A, 2, [item('shop', '', ['ج'])]);
  assert.deepEqual((await pg.query('select data::text d, ver::int v from app.chunk_history where user_id = $1 order by day', [A.u])).rows, [{ d: null, v: 0 }, { d: '[\u0022أ\u0022]', v: 1 }]);
});
await t('المسح بيوصل لباقي الأجهزة، ونفس المحتوى مايزوّدش نسخة', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('pages', 'x', { id: 'x' })]); assert.equal((await push(pg, A, 1, [item('pages', 'x', { id: 'x' })])).ver, 1);
  await push(pg, A, 1, [item('pages', 'x', null)]); const r = await pull(pg, A, 1); assert.equal(r.items[0].d, null); await clean();
});
await t('الرجوع ليوم قديم: الممسوح يرجع، والجديد يتشال، والرجوع نفسه يتعكس', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('shop', '', ['قديم']), item('pages', 'x', { id: 'x', t: 'مهمة' }), item('jobs', '', ['ثابت'])]); await back(A.u, 5);
  await push(pg, A, 1, [item('shop', '', ['غلط']), item('pages', 'x', null), item('bills', '', ['جديد'])]); await back(A.u, 1); // دلوقتي: الأول من 6 أيام، والغلط من يوم
  const r = await call(pg, A.u, 'restore_day', A.dev, day(1)); assert.equal(r.changed, 3); const g = await pull(pg, A);
  assert.deepEqual(get(g, 'shop'), ['قديم']); assert.equal(get(g, 'pages', 'x').t, 'مهمة'); assert.equal(get(g, 'bills'), null); assert.deepEqual(get(g, 'jobs'), ['ثابت']); await clean();
  await call(pg, A.u, 'restore_day', A.dev, today); assert.deepEqual(get(await pull(pg, A), 'shop'), ['غلط']); assert.equal((await call(pg, A.u, 'restore_day', A.dev, day(40))).code, 'day'); await clean();
});
await t('السيرفر رجع من نسخة قديمة: الجهاز بيعرف ومايكتبش على العمياني', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('shop', '', [1])]); assert.equal((await pull(pg, A, 9)).code, 'ahead'); assert.equal((await push(pg, A, 9, [item('shop', '', [2])])).code, 'ahead');
  await pg.query('update app.profiles set epoch = gen_random_uuid() where user_id = $1', [A.u]); assert.equal((await pull(pg, A, 1)).code, 'epoch'); assert.equal((await push(pg, A, 1, [item('shop', '', [2])])).code, 'epoch');
});
await t('موقع قديم مايكتبش فوق شكل بيانات أحدث', async () => { const A = await person(pg); await push(pg, A, 0, [item('shop', '', [1])], { schema: 9 }); assert.equal((await push(pg, A, 1, [item('shop', '', [2])], { schema: 8 })).code, 'old_app'); });
await t('القاعدة بترفض رقم نسخة يرجع لورا، حتى من المدير', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('shop', '', [1])]);
  await assert.rejects(pg.query('update app.profiles set ver = 0 where user_id = $1', [A.u]), /profile_ver_back/); await assert.rejects(pg.query(`update app.chunks set data = '[]' where user_id = $1`, [A.u]), /chunk_ver_back/);
});
await t('الفحص اليومي بيمسك التلف', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('shop', '', [1])]); await pg.exec('set session_replication_role = replica'); await pg.query(`update app.chunks set data = '[2]' where user_id = $1`, [A.u]); await pg.exec('set session_replication_role = origin');
  assert.ok((await pg.query('select problem from app.check_all() where user_id = $1', [A.u])).rows.some(r => r.problem === 'hash shop/')); await pg.query('delete from auth.users where id = $1', [A.u]); await clean();
});
await t('مسح الحساب: مهلة، وتراجع، وبعدها مايفضلش صف، والملفات تدخل طابور المسح', async () => {
  const A = await person(pg); await push(pg, A, 0, [item('shop', '', [1])]); await pg.exec('update app.limits set media_bytes = 1000000'); await call(pg, A.u, 'media_add', 'pic', 'image/webp', 10);
  assert.ok((await call(pg, A.u, 'ask_delete', 7)).ok); assert.equal((await push(pg, A, 1, [item('shop', '', [2])])).code, 'deleting'); assert.ok((await call(pg, A.u, 'cancel_delete')).ok); assert.ok((await push(pg, A, 1, [item('shop', '', [2])])).ok);
  await pg.query('delete from auth.users where id = $1', [A.u]); for (const x of ['profiles', 'devices', 'chunks', 'chunk_history', 'media', 'consents', 'security_events']) assert.equal((await pg.query(`select count(*)::int n from app.${x} where user_id = $1`, [A.u])).rows[0].n, 0, x);
  assert.equal((await pg.query('select count(*)::int n from app.file_deletions where path = $1', [A.u + '/pic'])).rows[0].n, 1);
});
await t('التنضيف: بيمسح القديم بس، وملف رجع يُستخدم مايتمسحش', async () => {
  const A = await person(pg); for (const m of ['old', 'back', 'used']) { await call(pg, A.u, 'media_add', m, 'image/webp', 10); await call(pg, A.u, 'media_ready', m); }
  await call(pg, A.u, 'media_used', ['used']); await pg.query(`update app.media set unused_at = unused_at - interval '31 days' where user_id = $1`, [A.u]); await call(pg, A.u, 'media_used', ['used', 'back']);
  await push(pg, A, 0, [item('shop', '', [1])]); await back(A.u, 31); await push(pg, A, 1, [item('shop', '', [2])]); await pg.query('select app.clean()');
  assert.deepEqual((await pg.query('select media_id m from app.media where user_id = $1 order by 1', [A.u])).rows.map(r => r.m), ['back', 'used']); assert.equal((await pg.query('select count(*)::int n from app.chunk_history where user_id = $1', [A.u])).rows[0].n, 1);
  await call(pg, A.u, 'media_add', 'old', 'image/webp', 10); assert.equal((await pg.query('select count(*)::int n from app.file_deletions where path = $1', [A.u + '/old'])).rows[0].n, 0, 'ملف اترفع تاني وهو في طابور المسح');
});
await pg.close(); end();
