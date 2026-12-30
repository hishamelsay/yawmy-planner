// بيانات كل أكونت لوحدها على نفس الجهاز، والأمثلة، والمهمة المتكررة، والكتابة وقت التحديث
import assert from 'node:assert/strict';
import { serve, browser, start, suite, wait, V8 } from './lib.mjs';
const { test, run } = suite('accounts'); let srv, br, p, url;
const fresh = async () => { await start(p, url); }, who = async id => { await p.ev(`setTimeout(()=>whoGo('${id}'));return 1`); await wait(1500); assert.equal(await p.ev('return ACC'), id); };
const keys = () => p.ev('return Object.keys(localStorage).sort()'), raw = k => p.ev(`return localStorage.getItem(${JSON.stringify(k)})`);

test('أكونت جديد على الجهاز: فاضي، من غير أمثلة ومن غير بيانات اللي قبله', async () => {
  await fresh(); await p.ev(`S.notes['2026-12-30']='سر الجهاز';save()`); const local = await raw('yawmy.v8'); await who('a1');
  const s = await p.ev('return{n:Object.values(S.items).flat().length,notes:S.notes,b:S.bills.length,demo:isDemo(S),spend:Object.values(S.spend).flat().length,subj:S.subj.length,debts:S.debts.length,y:store.json("sync")}');
  assert.deepEqual(s, { n: 0, notes: {}, b: 0, demo: false, spend: 0, subj: 0, debts: 0, y: { new: 1 } }); assert.equal(await raw('yawmy.v8'), local);
});
test('أكونتين والجهاز: كل واحد بياناته بترجعله، ومفيش كلمة بتعدّي للتاني', async () => {
  await fresh(); await p.ev(`S.notes.x='LOCAL';save()`);
  for (const a of ['a1', 'b2']) { await who(a); await p.ev(`S.notes['2026-12-30']='SECRET-${a}';save();store.set('trash','[]');tmSave()`); }
  await who('a1'); assert.equal(await p.ev(`return S.notes['2026-12-30']`), 'SECRET-a1');
  for (const k of await keys()) { const v = await raw(k); if (k.includes('@a1')) assert.doesNotMatch(v, /LOCAL|SECRET-b2/, k); else if (k.includes('@b2')) assert.doesNotMatch(v, /LOCAL|SECRET-a1/, k); else assert.doesNotMatch(v, /SECRET/, k); }
  await who(''); assert.equal(await p.ev('return S.notes.x'), 'LOCAL');
});
test('الصور كمان: كل أكونت ليه مخزن لوحده', async () => {
  await fresh(); await p.ev(`await ksPut(new Blob(['L']),'pic1')`); await who('a1'); assert.equal(await p.ev(`return !!(await ksGet('pic1'))`), false);
  await p.ev(`await ksPut(new Blob(['A']),'pic1')`); await who(''); assert.equal(await p.ev(`return (await ksGet('pic1')).text()`), 'L');
});
test('القفل بتاع أكونت مايقفلش التاني', async () => { await fresh(); await who('a1'); await p.ev(`store.set('lock','{"x":1}')`); await who('b2'); assert.equal(await p.ev(`return store.get('lock')`), null); });
test('ينقل اللي على الجهاز لأكونت واحد بس، بالصور، والأصل مكانه. والأمثلة مابتتنقلش', async () => {
  await fresh(); assert.equal(await p.ev(`return whoTake('t1')`), 'demo'); await p.ev(`freshS();S.notes['2026-12-30']='كلامي';S.prefs.ph='pic2';save();await ksPut(new Blob(['P']),'pic2')`);
  assert.equal(await p.ev(`return whoTake('t1')`), ''); assert.equal(await p.ev(`return whoTake('t2')`), 'took'); assert.equal(await p.ev(`return S.notes['2026-12-30']`), 'كلامي');
  await who('t1'); assert.equal(await p.ev(`return S.notes['2026-12-30']`), 'كلامي'); assert.equal(await p.ev(`return (await ksGet('pic2')).text()`), 'P');
});
test('تاب تاني مفتوح على أكونت قديم بيفتح الجديد لوحده', async () => {
  await fresh(); await who('a1'); const q = await br.page(); await q.go(url); assert.equal(await q.ev('return ACC'), 'a1'); await who('b2'); await wait(1500); assert.equal(await q.ev('return ACC'), 'b2'); await q.close();
});
test('حد كتب نفس أسماء الأمثلة: بياناته بتاعته', async () => {
  await fresh(); assert.equal(await p.ev('return isDemo(S)'), true); await p.ev(`freshS();S.gams.push({id:'g',name:'جمعية الشغل',amt:1,start:'2026-12',n:2,turn:1,day:1,log:{}});items(key(noon())).push({id:'x',title:'مكالمة مع سارة'});save()`); await p.go(url); assert.equal(await p.ev('return isDemo(S)'), false);
  await fresh(); await p.ev(`delete S.demo;localStorage.setItem(K,JSON.stringify(S))`); await p.go(url); assert.equal(await p.ev('return isDemo(S)'), true, 'أمثلة قديمة من غير علامة');
});
test('مهمة متكررة اتعلّمت على جهازين: الجاية مرة واحدة، والرجوع بيشيلها', async () => {
  await fresh(); const r = await p.ev(`freshS();const k=key(noon());S.items[k]=[{id:'q1',title:'رياضة',rep:'day',done:false,st:'todo'}];const b=snap(),one=()=>{S=JSON.parse(b);mark(S.items[k][0],k);return snap()},m=JSON.parse(one()),t=JSON.parse(one());merge3(JSON.parse(b),m,t);
    S=m;const all=()=>Object.values(S.items).flat().map(x=>x.id+(x.done?'+':''));const A=all();const x=loc('q1-r2');mark(x.x,x.k);const B=all();mark(x.x,x.k);const C=all();mark(x.x,x.k);return[A,B,C,all()]`);
  assert.deepEqual(r, [['q1+', 'q1-r2'], ['q1+', 'q1-r2+', 'q1-r3'], ['q1+', 'q1-r2'], ['q1+', 'q1-r2+', 'q1-r3']]);
});
test('كلام وصل من جهاز تاني وإنت بتكتب: بيظهر، واللي تكتبه بعده مايمسحوش', async () => {
  await fresh(); await p.ev(`location.hash='notes'`); await wait(500);
  const r = await p.ev(`const k=key(day),e=$('#note');e.focus();e.value='أول';e.oninput({target:e});const t=JSON.parse(store.get('main'));t.notes[k]='أول\\nمن التاني';store.set('main',JSON.stringify(t));e.value='أول وأنا';e.oninput({target:e});await new Promise(r=>setTimeout(r,60));const seen=e.value;e.value+='\\nآخر';e.oninput({target:e});return[seen,JSON.parse(store.get('main')).notes[k]]`);
  assert.equal(r[0], 'أول وأنا\nمن التاني'); assert.equal(r[1], 'أول وأنا\nمن التاني\nآخر');
});
run(async () => { srv = await serve(); br = await browser(); url = srv.url + V8 + '/'; p = await br.page(); }, async () => { await br?.close(); await srv?.stop(); });
