// أمان البيانات: التلف، النسخة الاحتياطية، النقل من القديم، المساحة، والتابين
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { serve, browser, suite, start, wait, V8, HERE } from './lib.mjs';
const { test, run } = suite('data'); let srv, br, p, U;
const MINE = `items(key(noon())).push({id:'mine1',title:'بيانات حقيقية',scope:'me'});save();`, HAS = `JSON.stringify(S.items).includes('بيانات حقيقية')`;
const imp = o => `document.querySelectorAll('dialog[open]').forEach(d=>d.close());const o=${o};const dt=new DataTransfer();dt.items.add(new File([JSON.stringify(o)],'b.json'));$('#bkF').files=dt.files;$('#bkF').dispatchEvent(new Event('change'));await new Promise(r=>setTimeout(r,400));const asked=$('#sh').open;if(asked)$('#shOk').click();await new Promise(r=>setTimeout(r,500));`;
const t = (n, f, o) => test(n, async () => { await start(p, U); p.errors.length = 0; await f(); assert.deepEqual(p.errors, []); }, o);

t('بيانات تالفة: بترجع آخر نسخة سليمة والتالف محفوظ', async () => {
  await p.ev(MINE); await p.go(U); await p.ev(`localStorage.setItem(K,localStorage.getItem(K).slice(0,-20))`); await p.go(U, 1500);
  assert.deepEqual(await p.ev(`return [${HAS},JSON.parse(localStorage.getItem(KB).split('\\n')[0]).k,$('#sh').open]`), [true, 'g', true]);
});
t('بيانات تالفة من غير نسخة: التالف محفوظ بالحرف', async () => {
  await p.ev(`localStorage.clear();localStorage.setItem(K,'{"items":{"بياناتي')`); await p.go(U, 1500);
  assert.equal(await p.ev(`return localStorage.getItem(KB).split('\\n').slice(1).join('\\n')`), '{"items":{"بياناتي');
});
t('خانة ناقصة: الموقع بيفتح والباقي زي ما هو', async () => {
  for (const k of ['meds', 'habits', 'items', 'bills', 'rama', 'prefs', 'boards']) {
    await p.ev(`localStorage.clear();S=mig(seed());S.prefs.done=1;S.name='سارة';save()`); await p.ev(`const o=JSON.parse(localStorage.getItem(K));delete o['${k}'];localStorage.setItem(K,JSON.stringify(o));localStorage.removeItem(KG)`);
    await p.go(U, 400); assert.deepEqual(await p.ev(`return [S.name,$('main').innerText.length>500]`), ['سارة', true], k);
  }
});
t('نسخة احتياطية بصورة: بترجع زي ما هي', async () => {
  const r = await p.ev(MINE + `S.prefs.ph=await ksPut(new Blob(['abc'],{type:'image/png'}));save();render();save();const j=JSON.parse(await ksOut()),A=JSON.parse(snap());await ksTx(1,s=>s.delete(S.prefs.ph));S.shop=[];save();` + imp('j') + `const same=(x,y)=>x===y||(x&&y&&typeof x==='object'&&typeof y==='object'&&[...new Set([...Object.keys(x),...Object.keys(y)])].every(k=>same(x[k],y[k])));return [same(A,JSON.parse(snap())),await(await ksGet(S.prefs.ph)).text()]`);
  assert.deepEqual(r, [true, 'abc']);
});
t('نسخة بباسورد: بتتقفل وبتتفتح', async () => {
  const r = await p.ev(MINE + `const ans=async()=>{for(let i=0;i<40&&!$('#sh').open;i++)await new Promise(r=>setTimeout(r,50));const F=$('#shF');[...F.querySelectorAll('input[type=password]')].forEach(i=>i.value='test-pass-1');$('#shOk').click()};const A=bkLock(await ksOut());await ans();const L=JSON.parse(await A);const B=bkOpen(L);await new Promise(r=>setTimeout(r,100));await ans();const o=await B;return [L.yawmy,!JSON.stringify(L).includes('بيانات حقيقية'),JSON.stringify(o.items).includes('بيانات حقيقية')]`);
  assert.deepEqual(r, ['enc', true, true]);
});
t('نسخة ملغومة: مفيش كود بيشتغل', async () => {
  const r = await p.ev(`window.pw=0;const X='x"><img src=q onerror="window.pw++" class="pw" data-y="';const d=JSON.parse(snap());let n=0;const go=q=>{for(const k in q){if(q[k]&&typeof q[k]==='object')go(q[k]);else if(k==='id')q[k]=X+n++}};go(d);d.pages=[{id:'p',t:'ص',h:'<p onclick=1>x<img src=q onerror="window.pw++"></p>',d:'2026-12-30'}];` + imp('d') + `let im=0;for(const v of [...new Set([...Object.keys(PNAME),'me'])]){location.hash=v;await new Promise(r=>setTimeout(r,120));im+=document.querySelectorAll('img.pw').length}return [asked,window.pw,im]`);
  assert.deepEqual(r, [true, 0, 0]);
});
t('ملف مش بتاعنا بيترفض والبيانات زي ما هي', async () => {
  assert.deepEqual(await p.ev(MINE + imp('{a:1}') + `return [asked,${HAS}]`), [false, true]);
});
t('كود مدسوس في الصفحة المتصفح بيرفضه', async () => {
  assert.equal(await p.ev(`window.z=0;const d=document.createElement('div');d.innerHTML='<img src=q onerror="window.z=1">';document.body.append(d);await new Promise(r=>setTimeout(r,400));d.remove();return window.z`), 0);
});
t('المساحة خلصت: الحفظ بيقول، وبيرجع يشتغل', async () => {
  const r = await p.ev(`let f=0;try{for(;;f++)localStorage.setItem('x'+f,'x'.repeat(20000))}catch{}try{for(let s=5000;s>1;s=s>>1)for(;;)localStorage.setItem('y'+f++,'x'.repeat(s))}catch{}localStorage.removeItem(KG);try{for(;;)localStorage.setItem('z'+f++,'x'.repeat(1000))}catch{}items(key(noon())).push({id:'big',title:'ب'.repeat(9000)});save();const no=/مش سامح/.test($('#toast').textContent),kept=!localStorage.getItem(K).includes('"big"');for(const k of Object.keys(localStorage))if(/^[xyz]\\d/.test(k))localStorage.removeItem(k);save();return [no,kept,localStorage.getItem(K).includes('"big"')]`);
  assert.deepEqual(r, [true, true, true]);
});
for (const v of ['v3', 'v4', 'v5', 'v6', 'v7']) t('النقل من ' + v, async () => {
  const st = JSON.parse(fs.readFileSync(HERE + '/fixtures/old-states.json', 'utf8'))[v], n = Object.values(st.items).flat().map(x => x.title).sort();
  await p.ev(`(()=>{localStorage.clear();localStorage.setItem('yawmy.${v}',${JSON.stringify(JSON.stringify(st))})})()`); await p.go(U);
  assert.deepEqual(await p.ev(`return Object.values(S.items).flat().map(x=>x.title).sort()`), n);
  assert.equal(await p.ev(`return JSON.stringify(JSON.parse(localStorage.getItem('yawmy.${v}')))`), JSON.stringify(st), 'القديم اتغير');
  assert.equal(await p.ev(`const a=JSON.stringify(S);return JSON.stringify(mig(JSON.parse(a)))===a`), true, 'النقل مرتين لازم يدّي نفس النتيجة');
});
t('السلة: اللي اتمسح بيرجع مكانه', async () => {
  assert.deepEqual(await p.ev(`const id=S.shop[0].id,n=S.shop.length,s=snap();S.shop=S.shop.slice(1);put(s,'اتمسح');const a=trL().length;trBack(id);return [a,S.shop.length===n,trL().length]`), [1, true, 0]);
});
t('تابين: التعديل بيوصل للتاني', async () => {
  const q = await br.page(); await q.go(U); await p.ev(MINE); await wait(300); assert.equal(await q.ev(`return ${HAS}`), true); await q.close();
});
// مشاكل معروفة من المراجعة، هتتصلّح في الخطوة ٢. أول ما تتصلّح الاختبار هينبّه عشان نشيل todo
t('تابين: التعديل مايضيعش لو في نافذة مفتوحة', async () => {
  const q = await br.page(); await q.go(U); await q.ev(`itemSheet('');return 1`); await p.ev(MINE); await wait(300);
  await q.ev(`$('#shF').elements.title.value='من التاب التاني';$('#shOk').click();return 1`); await wait(300); const r = await p.ev(`const o=JSON.parse(localStorage.getItem(K));return JSON.stringify(o.items).includes('بيانات حقيقية')`); await q.close(); assert.equal(r, true);
}, { todo: 'R-04' });
t('الرجوع مايمسحش اللي اتكتب بعده', async () => {
  assert.equal(await p.ev(`const s=snap();S.shop.push({id:'u1',t:'أ'});put(s,'اتضافت');S.notes[key(noon())]='بعدها';save();$('#toast button').click();return S.notes[key(noon())]`), 'بعدها');
}, { todo: 'R-09' });
t('السلة مش معتمدة على كلام الرسالة', async () => {
  assert.equal(await p.ev(`const s=snap();S.shop=S.shop.slice(1);put(s,'راحت');return trL().length`), 1);
}, { todo: 'R-08' });
run(async () => { srv = await serve(); br = await browser(); p = await br.page(); U = srv.url + V8 + '/'; }, async () => { await br?.close(); await srv?.stop(); });
