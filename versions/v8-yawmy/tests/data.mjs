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
  assert.deepEqual(await p.ev(`return [${HAS},JSON.parse(localStorage.getItem(K+'.bad').split('\\n')[0]).k,$('#sh').open]`), [true, 'g', true]);
});
t('بيانات تالفة من غير نسخة: التالف محفوظ بالحرف', async () => {
  await p.ev(`localStorage.clear();localStorage.setItem(K,'{"items":{"بياناتي')`); await p.go(U, 1500);
  assert.equal(await p.ev(`return localStorage.getItem(K+'.bad').split('\\n').slice(1).join('\\n')`), '{"items":{"بياناتي');
});
t('خانة ناقصة: الموقع بيفتح والباقي زي ما هو', async () => {
  for (const k of ['meds', 'habits', 'items', 'bills', 'rama', 'prefs', 'boards']) {
    await p.ev(`localStorage.clear();S=mig(seed());S.prefs.done=1;S.name='سارة';save()`); await p.ev(`const o=JSON.parse(localStorage.getItem(K));delete o['${k}'];localStorage.setItem(K,JSON.stringify(o));localStorage.removeItem(K+'.gd')`);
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
  const r = await p.ev(`let f=0;try{for(;;f++)localStorage.setItem('x'+f,'x'.repeat(20000))}catch{}try{for(let s=5000;s>1;s=s>>1)for(;;)localStorage.setItem('y'+f++,'x'.repeat(s))}catch{}localStorage.removeItem(K+'.gd');try{for(;;)localStorage.setItem('z'+f++,'x'.repeat(1000))}catch{}items(key(noon())).push({id:'big',title:'ب'.repeat(9000)});save();const no=/مش سامح/.test($('#toast').textContent),kept=!localStorage.getItem(K).includes('"big"');for(const k of Object.keys(localStorage))if(/^[xyz]\\d/.test(k))localStorage.removeItem(k);save();return [no,kept,localStorage.getItem(K).includes('"big"')]`);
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
// اللي كان بيضيّع بيانات في v7
t('تابين: التعديل مايضيعش لو في نافذة مفتوحة', async () => {
  const q = await br.page(); await q.go(U); await q.ev(`itemSheet('');return 1`); await p.ev(MINE); await wait(300);
  await q.ev(`$('#shF').elements.title.value='من التاب التاني';$('#shOk').click();return 1`); await wait(300); const r = await p.ev(`const o=JSON.parse(localStorage.getItem(K));return JSON.stringify(o.items).includes('بيانات حقيقية')`); await q.close(); assert.equal(r, true);
});
t('الرجوع مايمسحش اللي اتكتب بعده', async () => {
  assert.equal(await p.ev(`const s=snap();S.shop.push({id:'u1',t:'أ'});put(s,'اتضافت');S.notes[key(noon())]='بعدها';save();$('#toast button').click();return S.notes[key(noon())]`), 'بعدها');
});
t('السلة مش معتمدة على كلام الرسالة', async () => {
  assert.equal(await p.ev(`const s=snap();S.shop=S.shop.slice(1);put(s,'راحت');return trL().length`), 1);
});
const two = f => async () => { const q = await br.page(); await q.go(U); try { await f(q); assert.deepEqual(q.errors, []); } finally { await q.close(); } };
const saved = `JSON.parse(localStorage.getItem(K))`;
t('تابين: نافذة مفتوحة بتتقفل من غير حفظ، والتاب بيتحدّث', two(async q => {
  await q.ev(`itemSheet('');return 1`); await p.ev(MINE); await wait(300); assert.equal(await q.ev(`return ${HAS}`), false); await q.ev(`$('#shX').click()`); await wait(200); assert.equal(await q.ev(`return ${HAS}`), true);
}));
t('تابين: عدّلت مهمة والتاني نقلها لبكرة، تفضل واحدة بالتعديلين', two(async q => {
  await p.ev(MINE); await wait(200); await q.ev(`itemSheet('mine1');$('#shF').elements.title.value='اسم جديد';return 1`); await p.ev(`moveTo(loc('mine1'),key(add(noon(),1)));save();return 1`); await wait(200); await q.ev(`$('#shOk').click();return 1`); await wait(300);
  for (const x of [p, q]) assert.deepEqual(await x.ev(`return Object.entries(${saved}.items).flatMap(([k,l])=>l.filter(x=>x.id==='mine1').map(x=>[k,x.title]))`), [['2026-12-31', 'اسم جديد']]);
}));
t('تابين: كل واحد مسح وضاف، والمسح مايرجعش', two(async q => {
  await q.ev(`sheet({h:'x',f:[],ok(){}});return 1`); const [x, y] = await p.ev(`return S.shop.slice(0,2).map(x=>x.id)`);
  await p.ev(`S.shop=S.shop.filter(x=>x.id!=='${x}');S.water[key(noon())]=(S.water[key(noon())]||0)+1;save();return 1`); await wait(200); await q.ev(`S.shop=S.shop.filter(x=>x.id!=='${y}');S.shop.push({id:'q1',t:'من التاني'});S.water[key(noon())]=(S.water[key(noon())]||0)+2;save();$('#sh').close();return 1`); await wait(300);
  for (const w of [p, q]) assert.deepEqual(await w.ev(`return [S.shop.some(x=>x.id==='${x}'||x.id==='${y}'),S.shop.some(x=>x.id==='q1'),S.water[key(noon())]]`), [false, true, 6]);
}));
t('تابين: «ابدأ على نضافة» في واحد مايرجّعش القديم من التاني', two(async q => {
  await p.ev(MINE); await wait(200); await q.ev(`own();freshS();put(snap(),'x',0,1);return 1`); await wait(300); await p.ev(`S.shop.push({id:'n1',t:'بعدها'});save();return 1`); await wait(200);
  for (const w of [p, q]) assert.deepEqual(await w.ev(`return [${HAS},S.shop.map(x=>x.id)]`), [false, ['n1']]);
}));
t('رجّعها: كل حركة بترجع زي ما كانت بالظبط', async () => {
  const r = await p.ev(`const same=(x,y)=>eq(x,y),T=key(noon()),out=[];const A={'مسح مهمة'(){const x=items()[0];itemSheet(x.id);$('#shD').click()},'مادة'(){subjSheet(S.subj[0]);$('#shF').elements.t.value='أ\\nب';$('#shOk').click()},'مسح مادة'(){subjSheet(S.subj[0]);$('#shD').click()},'مثال الشغل'(){jobEg()},'نضافة'(){$('#fresh').click();$('#shOk').click()},'تجريبية'(){$('#reset').click();$('#shOk').click()},'المتأخر'(){location.hash='tasks';vTasks();$('#tkLate .btn').click()},'سريع'(){quickAdd('بكرة قهوة 20 جنيه')}};
for(const n in A){save();const a=JSON.parse(snap());A[n]();const mid=JSON.parse(snap());$('#toast button').click();out.push([n,!same(a,mid),same(a,JSON.parse(snap()))])}return out`);
  for (const [n, changed, back] of r) assert.deepEqual([n, changed, back], [n, true, true]);
});
t('السلة: القايمة لما تفضى أو نسخة ترجع مابتترميش فيها حاجة', async () => {
  assert.equal(await p.ev(`$('#fresh').click();$('#shOk').click();return trL().length`), 0);
});
t('ملف الشغلانة: الخطوات بتفضل معاه لو اسمه اتغير', two(async q => {
  await p.ev(`jobEg();return 1`); await wait(200); const n = await p.ev(`return jobT(S.jobs[0]).length`);
  await q.ev(`addFrom(Object.assign(document.createElement('input'),{value:'خطوة من التاني'}),{scope:'work',prj:S.jobs[0].n,jid:S.jobs[0].id},noon());return 1`); await wait(200); await p.ev(`jobSheet(S.jobs[0]);$('#shF').elements.n.value='اسم تاني';$('#shOk').click();return 1`); await wait(200);
  for (const w of [p, q]) assert.deepEqual(await w.ev(`jobSync();return [jobT(S.jobs[0]).length,S.jobs.length,jobT(S.jobs[0]).every(o=>o.x.prj==='اسم تاني')]`), [n + 1, 3, true]);
}));
t('الدرس: لو اسمه اتغير، علامته ومهمته بيفضلوا', async () => {
  const r = await p.ev(`const x=S.subj[0],n=x.topics.length;items(key(noon())).push({id:'tp',title:'مذاكرة',scope:'me',tp:{s:x.id,t:x.topics[2].t}});S=mig(JSON.parse(snap()));save();const y=S.subj[0];subjSheet(y);const F=$('#shF').elements;F.t.value=F.t.value.replace(y.topics[0].t,'اسم أول').replace(y.topics[2].t,'اسم تالت');$('#shOk').click();mark(loc('tp').x);const z=S.subj[0];return [z.topics.length===n,z.topics[0].t,z.topics[0].d,z.topics[2].t,z.topics[2].d,new Set(z.topics.map(t=>t.id)).size===n]`);
  assert.deepEqual(r, [true, 'اسم أول', 1, 'اسم تالت', 1, true]);
});
t('الأكلة: لو اسمها اتغير، المنيو بيفضل عليها', async () => {
  assert.deepEqual(await p.ev(`S.foods.unshift({id:'fo',n:'مكرونتي',g:['مكرونة'],m:'g',s:false});(S.plan['2026-12-31']??={}).g='مكرونتي';foodSheet(S.foods[0]);$('#shF').elements.n.value='مكرونة ماما';$('#shOk').click();return [S.plan['2026-12-31'].g,dishOf('g','2026-12-31').n]`), ['مكرونة ماما', 'مكرونة ماما']);
});
t('الأرقام الثابتة: ١٠٠ ألف من غير تكرار، وبتنفع على شبكة البيت', async () => {
  assert.deepEqual(await p.ev(`const s=new Set;for(let i=0;i<1e5;i++)s.add(uid());return [s.size,[...s].every(x=>/^[a-z0-9]{20}$/.test(x)),/randomUUID/.test(uid)]`), [100000, true, false]);
});
run(async () => { srv = await serve(); br = await browser(); p = await br.page(); U = srv.url + V8 + '/'; }, async () => { await br?.close(); await srv?.stop(); });
