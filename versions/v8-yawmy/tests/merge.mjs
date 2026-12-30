// دالة الدمج لوحدها، من غير متصفح: أمثلة محددة، وبعدها آلاف الحالات العشوائية
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { suite, HERE } from './lib.mjs';
const { test, run } = suite('merge');
const { merge3, merge0, eq } = new Function(fs.readFileSync(path.join(HERE, '../src/data/sync.js'), 'utf8') + ';return{merge3,merge0,eq}')();
const c = o => JSON.parse(JSON.stringify(o)), M = (b, m, t, u) => merge3(c(b), c(m), c(t), u), r = (id, o = {}) => ({ id, ...o });

test('إضافة عند الاتنين: الاتنين يفضلوا بالترتيب', () => assert.deepEqual(M({ shop: [r(1)] }, { shop: [r(1), r(2)] }, { shop: [r(1), r(3)] }), { shop: [r(1), r(2), r(3)] }));
test('خانتين مختلفتين في نفس السجل', () => assert.deepEqual(M({ a: [r(1, { t: 'أ' })] }, { a: [r(1, { t: 'ب' })] }, { a: [r(1, { t: 'أ', d: 1 })] }), { a: [r(1, { t: 'ب', d: 1 })] }));
test('مسح عند واحد وتعديل عند التاني: التعديل يفضل', () => { const b = { a: [r(1), r(2)] }; assert.deepEqual(M(b, { a: [r(2)] }, { a: [r(1, { t: 1 }), r(2)] }), { a: [r(1, { t: 1 }), r(2)] }); assert.deepEqual(M(b, { a: [r(1, { t: 1 }), r(2)] }, { a: [r(2)] }), { a: [r(1, { t: 1 }), r(2)] }); });
test('مسح بس: بيتمسح', () => assert.deepEqual(M({ a: [r(1), r(2)] }, { a: [r(2)] }, { a: [r(1), r(2)], n: 1 }), { a: [r(2)], n: 1 }));
test('مهمة اتنقلت عند واحد واتعدّلت عند التاني: سجل واحد', () => assert.deepEqual(M({ items: { x: [r(1)] } }, { items: { x: [r(1, { t: 'جديد' })] } }, { items: { x: [], y: [r(1)] } }).items.y, [r(1, { t: 'جديد' })]));
test('العدادات بتتجمع', () => assert.deepEqual(M({ water: { d: 2 }, pot: { has: 100 } }, { water: { d: 3 }, pot: { has: 150 } }, { water: { d: 4 }, pot: { has: 120 } }), { water: { d: 5 }, pot: { has: 170 } }));
test('قايمة كلام', () => assert.deepEqual(M({ off: ['a', 'b'] }, { off: ['b', 'c'] }, { off: ['a', 'b', 'd'] }), { off: ['b', 'd', 'c'] }));
test('رجوع إضافة، واللي اتضاف بعدها يفضل', () => assert.deepEqual(M({ items: { d: [r(1)] } }, { items: { d: [r(1), r(2)] } }, { items: {} }, []), { items: { d: [r(2)] } }));
test('رجوع حاجة اتعدّلت بعد ما اتضافت: بتروح للسلة', () => { const u = []; assert.deepEqual(M({ a: [r(1)] }, { a: [r(1, { t: 'كلام' })] }, { a: [] }, u), { a: [] }); assert.equal(u[0].x.t, 'كلام'); assert.deepEqual(u[0].p, ['a']); });
test('نفس الزيادة على الجهازين بتتحسب مرتين، والرجوع لأ', () => {
  assert.deepEqual(M({ water: { d: 3 } }, { water: { d: 4 } }, { water: { d: 4 } }), { water: { d: 5 } }); assert.deepEqual(M({ water: {} }, { water: { d: 1 } }, { water: { d: 1 } }), { water: { d: 2 } });
  assert.deepEqual(M({ study: { d: { s: 25 } } }, { study: { d: { s: 50 } } }, { study: { d: { s: 50 } } }), { study: { d: { s: 75 } } }); assert.deepEqual(M({ envMv: { m: { e: 0 } } }, { envMv: { m: { e: -50 } } }, { envMv: { m: { e: -50 } } }), { envMv: { m: { e: -100 } } });
  assert.deepEqual(M({ pots: [r(1, { has: 0 })] }, { pots: [r(1, { has: 50, seen: 50, log: { d: 50 } })] }, { pots: [r(1, { has: 50, seen: 50, log: { d: 50 } })] }), { pots: [r(1, { has: 100, seen: 100, log: { d: 100 } })] });
  assert.deepEqual(M({ water: { d: 5 } }, { water: { d: 4 } }, { water: { d: 4 } }, []), { water: { d: 4 } });
});
test('نفس الملاحظة على الجهازين: كل الكلام يفضل', () => {
  const N = (b, m, t) => M({ notes: { d: b } }, { notes: { d: m } }, { notes: { d: t } }).notes.d, H = (b, m, t) => M({ pages: [r(1, { h: b })] }, { pages: [r(1, { h: m })] }, { pages: [r(1, { h: t })] }).pages[0].h;
  assert.equal(N('أ\nب\nج', 'أ١\nب\nج', 'أ\nب\nج١'), 'أ١\nب\nج١'); assert.equal(N('أ\nب', 'أ\nب\nموبايل', 'أ\nب\nلابتوب'), 'أ\nب\nموبايل\nلابتوب'); assert.equal(N('أ\nب', 'أ\nس\nب', 'أ\nص\nب'), 'أ\nس\nص\nب');
  assert.equal(N('أ\nب', 'أ\nب٢', 'أ\nجديد\nب'), 'أ\nجديد\nب٢'); assert.equal(N('أ\nب\nج', 'أ\nج', 'أ\nب\nج\nد'), 'أ\nج\nد'); assert.equal(N('أ', 'أ كمان', 'أ كمان شوية'), 'أ كمان شوية'); assert.equal(N(undefined, 'واحد', 'اتنين'), 'واحد\nاتنين');
  assert.equal(H('<p>أ</p><p>ب</p>', '<p>أ١</p><p>ب</p>', '<p>أ</p><p>ب١</p>'), '<p>أ١</p><p>ب١</p>'); assert.equal(H('<p>أ</p>', '<p>أ م</p>', '<p>أ ل</p>'), '<p>أ م</p><p>أ ل</p>');
});
test('من غير أصل: مفيش مسح، والعدّاد مايتضاعفش', () => assert.deepEqual(merge0({ water: { d: 4 }, shop: [r(1), r(2)], pot: { has: 9, seen: 9 } }, { water: { d: 3, e: 2 }, shop: [r(3), r(1)], pot: { has: 9, seen: 9 } }), { water: { d: 4, e: 2 }, shop: merge0({ a: [r(1), r(2)] }, { a: [r(3), r(1)] }).a, pot: { has: 9, seen: 9 } }));
test('السجل بيفضل هو نفسه في الذاكرة', () => { const m = { a: [r(1), r(2)] }, x = m.a[1]; merge3({ a: [r(1), r(2)] }, m, { a: [r(3), r(1), r(2, { d: 1 })] }); assert.equal(m.a[2], x); assert.equal(x.d, 1); });

let seed = 7; const R = n => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) % n; let nid = 100;
const base = () => ({ items: { d1: [1, 2, 3].map(i => r(i, { t: 'م' + i })), d2: [r(4, { t: 'م4', subs: [{ t: 's', d: 0 }] })] }, later: [r(5)], spend: { d1: [r(6, { a: 5 })] }, water: { d1: 2 }, notes: { d1: 'ك' }, prefs: { off: ['a', 'b'] }, pot: { has: 100, seen: 100, log: { d1: 50 } }, habits: [r(7, { days: { d1: 1 } })], subj: [r(8, { topics: [r('8-0', { t: 'x' }), r('8-1', { t: 'y' })] })] });
const ops = [
  s => (s.items['d' + (1 + R(4))] ??= []).push(r(nid++, { t: 'جديد' })),
  s => { const k = Object.keys(s.items)[R(Object.keys(s.items).length)]; s.items[k].splice(R(4), 1); },
  s => { const l = Object.values(s.items).flat(); if (l.length) l[R(l.length)].t = 'ع' + R(99); },
  s => { const k = Object.keys(s.items)[R(Object.keys(s.items).length)], x = s.items[k].pop(); if (x) (R(2) ? (s.items['d' + (1 + R(4))] ??= []) : s.later).push(x); },
  s => s.items.d1?.reverse(), s => { s.water.d1 = (s.water.d1 || 0) + 1; }, s => { s.notes['d' + R(3)] = 'ن' + R(99); }, s => { delete s.notes.d1; },
  s => s.prefs.off.push('z' + R(9)), s => { s.pot.has += 10; s.pot.seen += 10; s.pot.log.d2 = (s.pot.log.d2 || 0) + 10; }, s => { s.habits[0].days['d' + R(5)] = 1; }, s => { s.subj[0]?.topics.push(r(nid++, { t: 'د' })); }, s => { s.subj = []; }, s => { s.fridge = ['بيض']; }];
// العدّادات لوحدها: نفس الزيادة على الجهازين لازم تتحسب مرتين، فمابتساويش نسخة الواحد
const noCnt = s => { delete s.water; delete s.pot; };
const go = (s, n) => { for (let i = 0; i < n; i++) ops[R(ops.length)](s); return s; }, ids = s => [...Object.values(s.items).flat(), ...s.later].map(x => x.id).sort();
const same = (a, b, m) => { if (!eq(a, b)) assert.deepEqual(a, b, m); };
test('٢٠ ألف حالة: رجوع على طول = الحالة القديمة بالظبط', () => { for (let i = 0; i < 20000; i++) { const b = go(base(), R(4)), a = go(c(b), 1 + R(4)); same(M(a, a, b, []), b, 'حالة ' + i); } });
test('٢٠ ألف حالة: تاب واحد بس اتغير = نسخته بالظبط', () => { for (let i = 0; i < 20000; i++) { const b = go(base(), R(4)), t = go(c(b), R(5)); same(M(b, b, t), t); same(M(b, t, b), t); const o = M(b, t, t); noCnt(o); const T = c(t); noCnt(T); same(o, T); } });
test('٢٠ ألف حالة: الاتنين اتغيروا، مفيش تكرار ومفيش إضافة تضيع', () => {
  for (let i = 0; i < 20000; i++) {
    const b = base(), m = go(c(b), 1 + R(4)), t = go(c(b), 1 + R(4)), o = M(b, m, t), I = ids(o); assert.equal(new Set(I).size, I.length, 'تكرار ' + JSON.stringify([m, t, o]));
    const had = new Set(ids(b)); for (const s of [m, t]) for (const x of ids(s)) if (!had.has(x)) assert.ok(I.includes(x), 'ضاعت ' + x);
    for (const x of had) if (ids(m).includes(x) && ids(t).includes(x)) assert.ok(I.includes(x), 'قديمة ضاعت ' + x);
    same(M(o, o, o), o);
  }
});
run();
