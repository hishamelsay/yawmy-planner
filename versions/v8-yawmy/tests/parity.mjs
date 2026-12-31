// نفس المدخلات على v7 و v8 لازم تطلع نفس النتيجة: الحسابات، فهم الكلام، ومحتوى كل صفحة
import assert from 'node:assert/strict';
import { serve, browser, suite, start, V7, V8 } from './lib.mjs';
const { test, run } = suite('parity'); let s7, s8, b7, b8, a, b;
const both = async (fn, ...x) => { const r = await Promise.all([a.ev(fn, ...x), b.ev(fn, ...x)]); assert.deepEqual(r[1], r[0]); return r[0]; };
const SAY = ['اجتماع بكرة الساعة 5', 'قهوة 35 جنيه', 'جيم كل يوم الساعة 7 الصبح', 'دكتور يوم الخميس بعد العصر', 'رياضة كل سبت واتنين', 'صرفت ٥٠ جنيه مواصلات', 'بعد بكرة أسافر إسكندرية', 'تسليم التقرير يوم 15', 'أكلم ماما بليل', 'ادفع النت أول الشهر', 'نص ساعة قراية', 'لبن وعيش وجبنة', 'الساعة تسعة ونص ميعاد البنك', 'كل شهر إيجار', 'شربت 3 كوبايات مية', 'نمت 7 ساعات', 'ذاكرت محاسبة ساعة ونص', 'كريم سلفني 200 جنيه', 'امتحان إنجليزي الأسبوع الجاي', 'قبضت المرتب 9000', '', '   ', 'a <b>x</b> 5', '٣١/١٢ حفلة'];

test('الإضافة السريعة', async () => { const r = await both(L => L.map(x => { try { return parse(x); } catch (e) { return 'خطأ ' + e.message; } }), SAY); assert.equal(r.filter(x => typeof x === 'string').length, 0, JSON.stringify(r)); });
test('فضفض: التقسيم والفهم', async () => { await both(L => [...L.filter(x => x.trim()), L.join('\n'), L.slice(0, 9).join(' وبعدين ')].map(x => fSplit(x).map(o => { const r = fRow(o); return [r.k, r.x, r.bad || '']; })), SAY); });
test('المواقيت لكل المحافظات والإجازات ٣ سنين', async () => { const n = await both(() => { const out = {}, g = S.gov; for (const v of Object.keys(GOV)) { S.gov = v; out[v] = [0, 90, 118, 180, 270, 300].map(i => prayers(add(noon(), i))); } S.gov = g; out.h = [...Array(1100)].map((_, i) => holiday(add(noon(), i))); return out; }); assert.ok(Object.keys(n).length > 20); });
test('التكرار عند آخر الشهر والسنة الكبيسة', async () => { await both(() => ['2026-01-31', '2028-02-29', '2026-12-31', '2027-04-24', '2027-10-29'].flatMap(k => ['day', 'work', 'week', 'month', 'days'].map(rep => { const x = { rep, rd: [1, 4], dom: 31 }; return [k, rep, repNext(k, x)]; }))); });
test('الفلوس والأظرف والديون', async () => { await both(() => { const m = ymOf(noon()), M = [-1, 0, 1, 2].map(i => mStep(m, i)); return JSON.parse(JSON.stringify([M.map(x => mData(x)), M.map(x => envData(x)), hmSafe(), hmDue(), S.debts.map(x => [dRem(x), dDays(x)])])); }); });
test('المذاكرة ورمضان والختمة', async () => { await both(() => JSON.parse(JSON.stringify([rvAll().map(o => [o.t.t, o.k]), stPick(), [-1, 0, 1].map(i => ramaInfo(i)), klCalc()], (k, v) => k === 'id' ? undefined : v))); });
test('التقويم والتنبيهات والجرد', async () => { await both(() => JSON.parse(JSON.stringify([[...Array(75)].map((_, i) => evA(add(noon(), i - 15))), ntAll(), jD(), [...Array(30)].map((_, i) => dayPct(key(add(noon(), -i))))]))); });
// الكروت اللي مش بتظهر في الصفحة المفتوحة v8 مابيرسمهاش، فمابتتقارنش غير في صفحاتها. إنها بتتحدّث أول ما صفحتها تتفتح: flows.mjs
for (const th of ['night', 'day']) test('محتوى كل صفحة: ' + th, async () => {
  const pages = await a.ev(`S.theme='${th}';paint();return [...new Set([...Object.keys(PNAME),'me'])]`); await b.ev(`S.theme='${th}';paint()`); assert.equal(pages.length, 24);
  for (const v of pages) {
    const g = `const I=new Map,wk=(o,p)=>{for(const k in o){const v=o[k];if(v&&typeof v==='object'){if(typeof v.id==='string')I.set(v.id,'@'+p+'/'+k);wk(v,p+'/'+k)}}};location.hash='${v}';await new Promise(r=>setTimeout(r,250));wk(S,'');const B=document.body.cloneNode(true);B.querySelectorAll('[data-in]').forEach(c=>{if(!c.dataset.in.split(' ').includes('${v}'))c.replaceWith('كارت صفحة تانية')});B.querySelectorAll('svg.zina,svg.lmb,#siteBar,#siteLock,#nav,#sub,#subG').forEach(e=>e.remove());B.querySelectorAll('[data-q=zina]').forEach(e=>e.closest('label').remove());B.querySelectorAll('#tkQb,#tkQB').forEach(e=>e.remove());return B.innerHTML.replace(/\\n(\\s*\\n)+/g,'\\n').replace(/<script>[\\s\\S]*?<\\/script>/g,'').replace(/blob:[^"')]+/g,'blob').replace(/[\\w-]{8,}/g,x=>I.get(x)||x)`; // رقم كل سجل بيتبدل بمكانه، لأن شكل الأرقام اتغير في v8
    const [x, y] = await Promise.all([a.ev(g), b.ev(g)]); if (x !== y) { let i = 0; while (x[i] === y[i]) i++; assert.fail(`${v}: v7 «${x.slice(i - 60, i + 80)}» و v8 «${y.slice(i - 60, i + 80)}»`); }
  }
});
run(async () => { [s7, s8, b7, b8] = await Promise.all([serve(), serve(), browser(), browser()]); [a, b] = await Promise.all([b7.page({ run: false }), b8.page({ run: false })]); for (const p of [a, b]) await p.cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); await start(a, s7.url + V7 + '/'); await start(b, s8.url + V8 + '/', await a.ev(`return localStorage.getItem(K)`)); },
  async () => { await Promise.all([b7?.close(), b8?.close()]); await s7?.stop(); await s8?.stop(); });
