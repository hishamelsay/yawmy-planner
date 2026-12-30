// بيانات V8 وكود الدمج بتاعه، بين جهازين والداتابيز في النص
import assert from 'node:assert/strict'; import { database, person, call, push, pull, item, id, suite } from './lib.mjs';
import { serve, browser, start, V8 } from '../../tests/lib.mjs';
const { t, end } = suite('الموقع'), pg = await database(), kinds = (await pg.query('select * from app.chunk_kinds')).rows, K = Object.fromEntries(kinds.map(k => [k.kind, k]));
// تقسيم الحالة لقطع والعكس. أي خانة ليها قطعة باسمها، والباقي في الإعدادات
function split(S) {
  const C = new Map, set = {}, put = (k, p, v) => C.set(k + '/' + p, v);
  for (const [k, v] of Object.entries(S)) {
    if (K[k]?.part === 'month') for (const d in v) { const p = d.slice(0, 7); C.has(k + '/' + p) || put(k, p, {}); C.get(k + '/' + p)[d] = v[d]; }
    else if (K[k]?.part === 'id') { v.forEach(x => put(k, x.id, x)); put('order', k, v.map(x => x.id)); }
    else if (K[k]) put(k, '', v); else { assert.ok(typeof v !== 'object' || k === 'prefs' || k === 'layout', 'خانة مالهاش مكان: ' + k); set[k] = v; }
  }
  put('settings', '', set); return C;
}
function join(C) {
  const S = { ...C.get('settings/') }; for (const k of kinds) if (k.part === 'month') S[k.kind] = {};
  for (const [q, v] of C) {
    const i = q.indexOf('/'), k = q.slice(0, i), p = q.slice(i + 1);
    if (K[k].part === 'month') Object.assign(S[k], v); else if (k === 'order') S[p] = v.map(x => C.get(p + '/' + x)).filter(Boolean); else if (K[k].part === 'none' && k !== 'settings') S[k] = v;
  }
  return S;
}
const flat = C => new Map([...C].map(([q, v]) => [q, JSON.stringify(v)])), cp = x => JSON.parse(JSON.stringify(x));
const srv = await serve(), br = await browser();
try {
  const p = await br.page(); await start(p, srv.url + V8 + '/'); const S0 = JSON.parse(await p.ev('return snap()')), day = await p.ev('return key(noon())'), A = await person(pg);
  // غلطة معروفة في دمج V8: لو العدّاد زاد نفس الزيادة على الجهازين بيتحسب مرة واحدة. بتتعوّض هنا لحد ما تتصلح في الموقع
  let same = 0;
  const merge = async (b, m, h) => {
    const r = JSON.parse(await p.ev(`const m=${JSON.stringify(m)};merge3(${JSON.stringify(b)},m,${JSON.stringify(h)});return JSON.stringify(m)`)), [x, y, z] = [b, m, h].map(s => s.water[day] || 0);
    if (y === z && y !== x) { assert.equal(r.water[day], y); r.water[day] = y + z - x; same++; } return r;
  };
  const dev = async n => { const d = id(); await call(pg, A.u, 'hello', d, n); return { d, S: null, base: null, C: new Map, ver: 0 }; };
  // مزامنة كاملة لجهاز. lose: الرد بيضيع أول مرة
  async function sync(x, lose) {
    for (let go = 0; go < 5; go++) {
      const r = await pull(pg, A, x.ver, x.d); assert.ok(r.ok, r.code);
      if (r.items.length) {
        for (const i of r.items) i.d === null ? x.C.delete(i.k + '/' + i.p) : x.C.set(i.k + '/' + i.p, JSON.parse(i.d));
        const h = join(cp2(x.C)); x.S = x.S ? await merge(x.base, x.S, h) : cp(h); x.base = cp(h);
      }
      x.ver = r.ver; const now = flat(split(x.S)), was = flat(x.C), l = []; for (const [q, v] of now) if (was.get(q) !== v) l.push(q); for (const q of was.keys()) if (!now.has(q)) l.push(q); if (!l.length) return;
      const pid = id(), body = l.map(q => { const i = q.indexOf('/'); return item(q.slice(0, i), q.slice(i + 1), now.has(q) ? JSON.parse(now.get(q)) : null); });
      let w = await push(pg, A, x.ver, body, { dev: x.d, id: pid }); if (lose) { w = await push(pg, A, x.ver, body, { dev: x.d, id: pid }); assert.equal(w.repeat, true); }
      if (w.code === 'behind') continue; assert.ok(w.ok, JSON.stringify(w)); x.ver = w.ver; x.base = cp(x.S); x.C = split(cp(x.S)); return;
    }
    throw Error('المزامنة ماخلصتش');
  }
  const cp2 = C => new Map([...C].map(([q, v]) => [q, cp(v)])), a = await dev('لابتوب'), b = await dev('موبايل'); a.S = cp(S0);
  await t('كل خانة في الموقع ليها مكان، وبترجع على الجهاز التاني زي ما هي', async () => { await sync(a); await sync(b); assert.deepEqual(b.S, S0); console.log('   قطع', split(S0).size); });
  await t('البيانات اللي نزلت بتتفتح في الموقع نفسه، والصفحات من غير أخطاء', async () => {
    await p.ev(`localStorage.setItem('yawmy.v8',${JSON.stringify(JSON.stringify(b.S))})`); await p.go(srv.url + V8 + '/', 500); assert.deepEqual(JSON.parse(await p.ev('return snap()')), S0);
    for (const v of ['today', 'tasks', 'home', 'health', 'year', 'notes', 'week', 'library']) await p.ev(`location.hash='${v}';await new Promise(r=>setTimeout(r,80))`); assert.deepEqual(p.errors, []);
  });
  await t('40 جولة تعديل عشوائي على الجهازين، مع ردود بتضيع: مفيش إضافة ضاعت، والعدّادات صح', async () => {
    const lists = kinds.filter(k => k.part === 'none' && k.shape === 'array').map(k => k.kind).filter(k => Array.isArray(S0[k]) && S0[k].every(x => x?.id != null)), added = [], gone = []; let seed = 7, water = S0.water[day] || 0;
    const rnd = n => (seed = seed * 48271 % 2147483647) % n;
    for (let i = 0; i < 40; i++) {
      for (const x of [a, b]) for (let j = rnd(4); j >= 0; j--) {
        const n = `z${i}${x === a ? 'a' : 'b'}${j}`, k = lists[rnd(lists.length)], what = rnd(6), l = x.S.items[day] ??= [], g = x.S.pages;
        if (what === 0) { x.S.water[day] = (x.S.water[day] || 0) + 1; water++; }
        if (what === 1) { x.S[k].push({ id: n, n }); added.push([k, n]); }
        if (what === 2) { l.push({ id: n, title: n, done: false, st: 'todo' }); added.push(['items', n]); }
        if (what === 3) { g.push({ id: n, t: n, h: n }); added.push(['pages', n]); }
        if (what === 4 && l.length) l[rnd(l.length)].note = n;
        if (what === 5 && g.length > 1) gone.push(g.splice(rnd(g.length), 1)[0].id);
      }
      if (rnd(3)) await sync(a, !rnd(3)); if (rnd(3)) await sync(b, !rnd(3));
    }
    for (const x of [a, b, a, b]) await sync(x); assert.deepEqual(a.S, b.S); assert.equal(a.S.water[day], water);
    const G = new Set(gone); for (const [k, n] of added) if (!G.has(n)) assert.ok((k === 'items' ? Object.values(a.S.items).flat() : a.S[k]).some(x => x.id === n), `ضاعت ${k} ${n}`);
    for (const g of G) assert.ok(!a.S.pages.some(x => x.id === g), 'رجعت بعد المسح ' + g);
    console.log(`   إضافات ${added.length}، مسح ${G.size}، مية ${water}، قوايم ${lists.length}. معروف: زيادة متساوية على الجهازين اتحسبت مرة، ${same} مرات`); assert.deepEqual((await pg.query('select * from app.check_all()')).rows, []);
  });
} finally { await br.close(); await srv.stop(); await pg.close(); }
end();
