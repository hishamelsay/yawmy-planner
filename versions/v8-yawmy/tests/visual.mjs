// كل صفحة ونافذة: صورة من v7 وصورة من v8 بنفس الظروف، ولازم يطلعوا نفس البكسلات.
// صور v7 بتتحفظ في baseline/ كمرجع، والفروق (لو فيه) في diff/
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { serve, browser, suite, start, wait, V7, V8, HERE } from './lib.mjs';
const SIZES = { phone: [390, 844], tablet: [768, 1024], desktop: [1334, 900] };
const [sz = 'phone', th = 'night', self] = process.argv.slice(2), [W, H] = SIZES[sz];
const { test, run } = suite(`visual ${sz} ${th}${self ? ' (v7 مع نفسها)' : ''}`), PAGES = 'today tasks calendar work timer study library courses week year ramadan health habits meds move body care home month menu people notes board me'.split(' ');
const DLG = { 'add-task': `$('#kAdd').click()`, 'edit-stop': `itemSheet(S.items[key(noon())][0].id)`, search: `$('#bSearch').click()`, pages: `$('#allB').click()`, welcome: `wzOpen()`, fadfada: `fadOpen('قهوة ٣٠ جنيه\\nأكلم ماما بكرة')`, gam: `gOpen(S.gams[0])`, loan: `debtSheet()`, subject: `subjSheet()`, visit: `visSheet()` };
const dirs = ['baseline', 'diff'].map(d => path.join(HERE, d)); let srv7, srv8, b7, b8, a, b;

function png(buf) {
  let o = 8, w, h, ch; const D = [];
  while (o < buf.length) { const n = buf.readUInt32BE(o), t = buf.toString('latin1', o + 4, o + 8), d = buf.subarray(o + 8, o + 8 + n); if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ch = d[9] === 6 ? 4 : 3; } if (t === 'IDAT') D.push(d); o += 12 + n; }
  const z = zlib.inflateSync(Buffer.concat(D)), s = w * ch, px = Buffer.alloc(s * h);
  for (let y = 0; y < h; y++) { const f = z[y * (s + 1)]; for (let x = 0; x < s; x++) { const A = x >= ch ? px[y * s + x - ch] : 0, B = y ? px[(y - 1) * s + x] : 0, C = y && x >= ch ? px[(y - 1) * s + x - ch] : 0, p = A + B - C, pa = Math.abs(p - A), pb = Math.abs(p - B), pc = Math.abs(p - C); px[y * s + x] = z[y * (s + 1) + 1 + x] + [0, A, B, (A + B) >> 1, pa <= pb && pa <= pc ? A : pb <= pc ? B : C][f]; } }
  return { w, h, ch, px };
}
function differ(x, y) {
  if (x.equals(y)) return 0; const A = png(x), B = png(y); if (A.w !== B.w || A.h !== B.h) return `المقاس ${A.w}×${A.h} بقى ${B.w}×${B.h}`;
  let n = 0, t = A.h, l = A.w, m = 0; for (let i = 0; i < A.w * A.h; i++) { let d = 0; for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(A.px[i * A.ch + c] - B.px[i * B.ch + c])); if (d > 2) { n++; m = Math.max(m, d); t = Math.min(t, i / A.w | 0); l = Math.min(l, i % A.w); } }
  // حواف الحروف والمنحنيات بتتذبذب كام بكسل بين تشغيل والتاني (v7 مع نفسها طلعت لحد ٣٥ بكسل بفرق ٥٣)، فده بس اللي بيعدّي
  return n > 60 || m > 60 ? `${n} بكسل مختلفين (أكبر فرق ${m})، أولهم عند ${l},${t}` : 0;
}
const shot = async (p, full) => { // الصور اللي تحت الشاشة بتتحمّل على مهلها، فبنستناها كلها الأول
  await p.ev(`await document.fonts.ready;await Promise.all([...document.images].map(i=>(i.loading='eager',i.complete)?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,3000)})));document.activeElement?.blur?.();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`);
  const o = { format: 'png' }; if (full) { const { cssContentSize: s } = await p.cdp('Page.getLayoutMetrics'); Object.assign(o, { captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: Math.min(9000, Math.ceil(s.height)), scale: 1 } }); }
  return Buffer.from((await p.cdp('Page.captureScreenshot', o)).data, 'base64');
};
const cmp = (n, js, full) => test(n, async () => {
  // رسم المتصفح للصور المصغّرة بيتذبذب كام بكسل من مرة للتانية (حتى v7 مع نفسها)، فبنعيد لحد ٥ مرات. النجاح: صورتين متطابقتين
  let r, x, y; const X = [], Y = [];
  for (let i = 0; i < 5; i++) {
    [x, y] = await Promise.all([a, b].map(async p => { await p.ev(js); await wait(i ? 700 : 260); return shot(p, full); })); X.push(x); Y.push(y);
    r = differ(x, y); if (!r) break; const m = X.find(u => Y.some(v => !differ(u, v))); if (m) { x = m; r = 0; break; }
  }
  const f = `${sz}-${th}-${n}`; if (!self) fs.writeFileSync(path.join(dirs[0], f + '.png'), x); if (r) { fs.writeFileSync(path.join(dirs[1], f + '-v7.png'), x); fs.writeFileSync(path.join(dirs[1], f + '-v8.png'), y); throw new Error(r); }
});
function cmpBlur() { test('dialog-blur', async () => { const q = `$('#sh').showModal();const r=[...document.querySelectorAll('dialog')].map(d=>{const c=getComputedStyle(d,'::backdrop');return [d.id,c.backgroundColor]});$('#sh').close();return JSON.stringify([r,[...document.styleSheets].flatMap(s=>{try{return[...s.cssRules].map(x=>x.cssText).filter(x=>/::backdrop|backdrop-filter/.test(x)&&!/__shot/.test(x))}catch{return[]}})])`; const [x, y] = await Promise.all([a.ev(q), b.ev(q)]); if (x !== y) throw new Error('شكل خلفية النوافذ اتغير'); }); }
for (const v of PAGES) cmp(v, `document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='${v}';await new Promise(r=>setTimeout(r,60));scrollTo(0,0);if(V!=='${v}')throw Error('الصفحة مافتحتش')`, true);
for (const [n, js] of Object.entries(DLG)) cmp('dialog-' + n, `document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash='today';await new Promise(r=>setTimeout(r,60));${js};if(!document.querySelector('dialog[open]'))throw Error('النافذة مافتحتش')`, false);
// الزجاج الضبابي (الشريط وورا النوافذ) بيترسم بفرق كام بكسل كل مرة (حتى v7 مع نفسها)، فبيتقفل في الصورة وقيمته بتتقارن لوحدها
cmpBlur();
run(async () => {
  dirs.forEach(d => fs.mkdirSync(d, { recursive: true })); [srv7, srv8, b7, b8] = await Promise.all([serve(), serve(), browser(), browser()]);
  let st; const open = async (s, v, br) => { // متصفح لكل نسخة، لأن التاب اللي ورا بيترسم ببطء
    const p = await br.page({ run: false }); await p.cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: sz === 'phone' }); await p.cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); await p.cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
    await start(p, `${s.url}${v}/`, st); st ??= await p.ev(`return localStorage.getItem(K)`); await p.ev(`S.theme='${th}';S.auto=false;save()`); await p.go(`${s.url}${v}/`); await p.ev(`await Promise.all(['500','600','700','800','900'].map(w=>document.fonts.load(w+' 16px Cairo','يوم')).concat(document.fonts.load('16px Rakkas','يوم')));const st=document.createElement('style');st.textContent='*,*::before,*::after,dialog::backdrop{--__shot:1;backdrop-filter:none!important}#nav [data-sec=study],#nav [data-sec=year],#subL a[href="#study"],#subL a[href="#year"],.yg:not(.one) button span,.yg:not(.one) button::before,#yW,#yWp,#allH,#allLay,#goMore,.ymt,.yg button::after,#allL [data-p=year] svg use,#v-year .side section:has(#yS),#yH,.mplus,body:is([data-v=study],[data-v=library],[data-v=courses],[data-v=year]) :is(#sub,#subG,#nav),#tkQb,label:has([data-q=zina]),label:has([data-c=zina]){display:none!important}.yg button.ystk:not(.cur){outline:0!important}.yg button.ywr:not(.fu){box-shadow:none!important}/* إضافات v8 */@media(max-width:820px){#nav,#sub,.hd,.cook,.goalc,.gam,.mdb,#v-year,#cFil,.hero,.ahwa,.s7t,.tmS,#lcTv,#v-courses,#mhL,#ksShelf,#v-move .lst{display:none!important}}';document.head.append(st)`); return p;
  };
  a = await open(srv7, V7, b7);
  // كل فتحة للمتصفح ممكن ترسم الحروف بشكل مختلف شوية (v7 لوحدها طلعت بـ ٤ أشكال في ١٢ فتحة)، فبنفتح التاني لحد ما يرسم v7 نفسها زي الأول، وبعدها بس نقارن
  const cal = async p => { await p.ev(`location.hash='menu';await new Promise(r=>setTimeout(r,300))`); return shot(p, true); }, A = await cal(a);
  for (let i = 0; i < 12; i++) { const c = await open(srv7, V7, b8), same = !differ(A, await cal(c)); await c.close(); if (same) break; if (i === 11) throw new Error('المتصفحين مش بيرسموا v7 زي بعض'); await b8.close(); b8 = await browser(); }
  b = await open(srv8, self ? V7 : V8, b8);
}, async () => { await Promise.all([b7?.close(), b8?.close()]); await srv7?.stop(); await srv8?.stop(); });
