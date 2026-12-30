// الحاجات اللي المستخدم بيعملها كل يوم، بالضغط على الزراير نفسها
import assert from 'node:assert/strict';
import { serve, browser, suite, start, wait, V8 } from './lib.mjs';
const { test, run } = suite('flows'); let srv, br, p, U;
const H = `const T=key(noon()),w=ms=>new Promise(r=>setTimeout(r,ms)),goto=async h=>{location.hash=h;await w(250)},vis=e=>e&&e.offsetParent!==null,
fill=o=>{const F=$('#shF').elements;for(const k in o){const f=F[k];if(f.type==='checkbox')f.checked=o[k];else f.value=o[k]}},ok=()=>$('#shOk').click(),undo=()=>$('#toast button').click(),find=t=>Object.entries(S.items).flatMap(([k,l])=>l.map(x=>({k,x}))).filter(o=>o.x.title===t);`;
const ev = s => p.ev(H + s), t = (n, f) => test(n, async () => { await start(p, U); p.errors.length = 0; await f(); assert.deepEqual(p.errors, []); });

t('مهمة: إضافة، تعديل، علامة، مسح، رجوع، وبتفضل بعد إعادة الفتح', async () => {
  await ev(`await goto('tasks');$('#tkNew').click();$('#tnF').elements.title.value='أكلم السباك';$('#tnF').requestSubmit();await w(100)`);
  assert.equal(await ev(`return find('أكلم السباك').length`), 1);
  await p.go(U); assert.equal(await ev(`return find('أكلم السباك').length`), 1);
  await ev(`await goto('today');const id=find('أكلم السباك')[0].x.id;$('#tasks .chk[data-id="'+id+'"]').click()`);
  assert.equal(await ev(`return !!find('أكلم السباك')[0].x.done`), true);
  await ev(`const id=find('أكلم السباك')[0].x.id;itemSheet(id);fill({title:'أكلم النجار'});ok()`);
  assert.equal(await ev(`return find('أكلم النجار').length`), 1);
  await ev(`itemSheet(find('أكلم النجار')[0].x.id);$('#shD').click()`); assert.equal(await ev(`return find('أكلم النجار').length`), 0);
  await ev(`undo()`); assert.equal(await ev(`return find('أكلم النجار').length`), 1);
});
t('مهمة متكررة: نسخة جديدة لما تخلص، وبتتشال لو رجعت في كلامك', async () => {
  const n = await ev(`items(T).push({id:'rp',title:'جيم',scope:'me',rep:'week'});save();render();const a=find('جيم').length;$('#tasks .chk[data-id="rp"]').click();const b=find('جيم').map(o=>o.k).sort();$('#tasks .chk[data-id="rp"]').click();return [a,b,find('جيم').length]`);
  assert.deepEqual(n, [1, ['2026-12-30', '2027-01-06'], 1]);
});
t('كل صفحة بتفتح بآخر بيانات، حتى لو اتغيرت وإنت في صفحة تانية', async () => {
  const bad = await ev(`const DF={metro,tasks,goal,wkChart,occ,habits,water,mood,batt,sleep,meds,money,gam,pot,bills,shop,cook,note,potUi,cMonth,cPages,cPeople,cStudy},IN=c=>c.dataset.in.split(' ').includes(V),
    see=()=>[...document.querySelectorAll('[data-in]')].filter(IN).map(c=>[c.id||c.className,c.innerHTML+[...c.querySelectorAll('input,textarea')].map(i=>i.value)]),bad=[];
  for(const v of ['today','health','home','notes']){await goto('week');S.items[T].push({id:'z'+v,title:'مهمة '+v,scope:'me'},{id:'y'+v,title:'محطة '+v,scope:'me',time:'18:00'});S.spend[T].push({id:'s'+v,c:'أكل',a:7});S.water[T]=(S.water[T]||0)+1;S.batt[T]=(S.batt[T]||50)-9;S.bills.push({id:'b'+v,n:'فاتورة '+v,a:9,d:28,paid:{}});S.shop.push({id:'h'+v,t:'طلب '+v});S.pot.has+=5;S.notes[key(add(noon(),-1))]='كلام '+v;S.pages.push({...S.pages[0],id:'p'+v,t:'ملاحظة '+v});S.debts.push({id:'d'+v,who:v,dir:'me',a:50,d:T,paid:[]});save();
    await goto(v);await w(400);const a=see();for(const f of Object.values(DF))f();arrange();DRAW.forEach(f=>f());await w(100);const b=see();a.forEach(([n,h],i)=>{if(h!==b[i][1])bad.push(v+': '+n)})}return bad`);
  assert.deepEqual(bad, []);
});
t('التواريخ والأرقام بنفس الشكل بعد تخزين أداة التنسيق', async () => {
  assert.deepEqual(await ev(`const O=[{weekday:'long'},{day:'numeric',month:'long'},{weekday:'long',day:'numeric',month:'long'},{month:'long',year:'numeric'}],bad=[];for(const x of [0,-0,7,-3,1234567,0.5,'12',NaN,1e9,3.14159]){if(ar(x)!==Number(x).toLocaleString('ar-EG',{useGrouping:false}))bad.push('ar '+x);if(money3(x)!==Number(x).toLocaleString('ar-EG'))bad.push('money3 '+x)}
    for(let i=-400;i<400;i+=13){const d=add(noon(),i);for(const o of O)if(fmt(d,o)!==new Intl.DateTimeFormat('ar-EG',o).format(d))bad.push(key(d));for(const c of ['coptic','islamic-umalqura'])if(cal(d,c)!==new Intl.DateTimeFormat('ar-EG-u-ca-'+c,{day:'numeric',month:'long'}).format(d))bad.push(c+key(d))}return bad`), []);
});
t('دفتر الناس: اتنين بنفس الاسم، كل واحد ليه حسابه', async () => {
  const r = await ev(`await goto('people');const K=()=>S.debts.filter(x=>x.who==='كريم'),old=JSON.stringify([S.debts,S.duty,S.noqta,S.ppl]),pw=v=>{const i=[...$('#shF').elements.pw].find(i=>i.value===v);i.click()},name=n=>{const e=$('#shF').elements.who;e.value=n;e.dispatchEvent(new Event('input',{bubbles:true}))},card=t=>[...$('#ppS').querySelectorAll('[data-w]')].find(b=>b.querySelector('b').textContent===t),err=()=>$('#shE').textContent;
    $('#dA').click();const h0=$('.whq').hidden;name('كريم');const h1=$('.whq').hidden,def=$('#shF').elements.pw.value;pw('+');fill({a:'700'});ok();const e1=err();$('#shF').elements.ptg.value='الشغل';ok();await w(50);
    const nw=K()[1],lbl=pN(nw),sums=ppSame('كريم').map(ppM);
    $('#dA').click();name('كريم');fill({a:'50'});ok();const e2=err();$('#shX').click();
    card('كريم (الشغل)').click();$('#ppT').value='شاي';$('#ppT').dispatchEvent(new Event('input',{bubbles:true}));$('#ppD [data-a=call]').click();const callK=S.duty.filter(x=>x.who==='كريم'&&x.k==='call').map(pk);$('#ppD [data-a=x]').click();
    card('كريم').click();const nt=$('#ppT').value;$('#ppG').value='الشغل';$('#ppG').dispatchEvent(new Event('change',{bubbles:true}));const dupTag=$('#ppG').value;$('#ppD [data-a=x]').click();
    return{h0,h1,def,e1,e2,lbl,sums,callK,key:nw.pid,nt,dupTag,msg:debtMsg(nw)[0][1].includes('الشغل')}`);
  assert.deepEqual([r.h0, r.h1, r.def, r.lbl, r.sums], [true, false, 'كريم', 'كريم (الشغل)', [300, 700]]); assert.match(r.e1, /وصف/); assert.match(r.e2, /أكتر من كريم/);
  assert.deepEqual([r.callK, r.nt, r.dupTag, r.msg], [[r.key], '', '', false]);
  await p.go(U); assert.deepEqual(await ev(`return ppSame('كريم').map(p=>[pLb(p.n,p.k),ppM(p),S.ppl?.[p.k]?.nt||''])`), [['كريم', 300, ''], ['كريم (الشغل)', 700, 'شاي']]);
});
t('دفتر الناس: نقل القديم لصاحبه، والرجوع، والقديم مابيتغيرش لوحده', async () => {
  const r = await ev(`await goto('people');const J=()=>JSON.stringify([S.debts,S.duty,S.noqta,S.ppl]),a=J(),none=[...S.debts,...S.duty,...S.noqta].some(x=>x.pid),card=t=>[...$('#ppS').querySelectorAll('[data-w]')].find(b=>b.querySelector('b').textContent===t),mv=()=>{card('كريم').click();$('#ppD [data-a=mv]').click()};
    mv();fill({tg:'الجيم'});ok();const e=$('#shE').textContent;$('#shB [type=checkbox]').click();ok();await w(50);const one=ppSame('كريم').map(p=>[pLb(p.n,p.k),p.de.length,p.du.length]),n=S.debts.length;undo();await w(50);const back=J()===a;
    mv();fill({tg:'الجيم'});$('#shB [type=checkbox]').click();ok();await w(50);mv();const to=$('#shF').elements.to.value!=='+',hid=$('#shF').elements.tg.closest('label').hidden;$('#shB [type=checkbox]').click();ok();await w(50);const all=ppSame('كريم').map(p=>[pLb(p.n,p.k),p.de.length,p.du.length]);
    debtSheet(S.debts.find(x=>x.who==='كريم'));const pre=$('#shF').elements.pw?.value===ppSame('كريم')[0].k;fill({a:'999'});ok();const keep=ppSame('كريم').length;return{none,e,one,n,back,to,hid,all,pre,keep}`);
  assert.equal(r.none, false); assert.match(r.e, /علّم/); assert.deepEqual(r.one.map(String).sort(), ['كريم (الجيم),1,0', 'كريم,0,1'].sort()); assert.equal(r.back, true); assert.deepEqual([r.to, r.hid], [true, true]);
  assert.deepEqual(r.all, [['كريم (الجيم)', 1, 1]]); assert.deepEqual([r.pre, r.keep], [true, 1]);
});
t('دفتر الناس: فضفض والبحث بيعرفوا الشخص، والدمج مابيخلطش', async () => {
  const r = await ev(`const one=fRow('سلفت كريم 200','debt');const b=JSON.parse(snap()),t=JSON.parse(snap()),me=JSON.parse(snap());me.ppl={a1:{n:'كريم',tg:'الشغل'}};me.debts.push({id:'m1',who:'كريم',pid:'a1',a:10,dir:'me',paid:[]});t.ppl={b1:{n:'كريم',tg:'الجيم'}};t.debts.push({id:'t1',who:'كريم',pid:'b1',a:20,dir:'me',paid:[]});merge3(b,me,t);
    S.ppl=me.ppl;S.debts=me.debts;const L=ppSame('كريم').map(p=>[pLb(p.n,p.k),ppM(p)]).sort();const two=fRow('سلفت كريم 200','debt');two.go();S.debts=S.debts.filter(x=>x.pid);S.duty=[];S.debts.splice(0,9,S.debts[0]);S.ppl={a1:me.ppl.a1};const solo=fRow('سلفت كريم 200','debt');solo.go();save();
    $('#bSearch').click();$('#fq').value='الشغل';$('#fq').dispatchEvent(new Event('input'));return{one:one.sub,L,two:two.sub,solo:solo.x,pid:S.debts.at(-1).pid,fr:$('#fr').textContent.includes('كريم (الشغل)')}`);
  assert.equal(r.one, 'في الناس والواجب'); assert.deepEqual(r.L, [['كريم', 300], ['كريم (الجيم)', 20], ['كريم (الشغل)', 10]].sort()); assert.match(r.two, /أكتر من كريم/);
  assert.match(r.solo, /كريم \(الشغل\)/); assert.equal(r.pid, 'a1'); assert.equal(r.fr, true);
});
// مهام على ٤ شهور: خلصانة، و٣٥ فات معادها
const OLD = `for(const[k,n]of[['2026-12-10',2],['2026-11-20',3],['2026-11-05',1],['2025-10-02',1]])for(let i=0;i<n;i++)items(k).push({id:k+i,title:'قديمة '+k+' '+i,scope:i%2?'work':'me',done:true,st:'done',dn:k});for(let i=0;i<35;i++)items(key(add(noon(),-40-i))).push({id:'lt'+i,title:'فايتة '+i,scope:'me'});S.later.push({id:'bb',title:'أصلّح العجلة',scope:'me'});save();`;
t('«الكل»: فات معادها والنهاردة والجاي، وبعدهم شهور مقفولة بتترسم لما تتفتح', async () => {
  const r = await ev(OLD + `await goto('tasks');$('#tkNums [data-v=all]').click();const L=$('#tkList'),H=()=>[...L.querySelectorAll(':scope>h3')].map(h=>h.textContent),a=H(),rows=()=>L.querySelectorAll('.it').length,n=rows(),inM=()=>L.querySelectorAll('.it[data-k^="2026-11"].fin1').length,c=inM();
    L.querySelector('[data-mo="2026-11"]').click();const o=inM(),f=document.activeElement.dataset.mo;await goto('home');await goto('tasks');const back=inM();const m=L.querySelectorAll('.it.fin1[data-k^="2026-11"] .chk')[0];const id=m.closest('.it').dataset.id;m.click();await w(500);const un=[loc(id).x.done,inM()];
    const lt=()=>[...L.children].findIndex(e=>e.matches('h3:not(.late)')),l1=lt();L.querySelector('[data-more]').click();return{a,c,o,f,back,un,l1,l2:lt(),more:!!L.querySelector('[data-more]')}`);
  assert.equal(r.a[0], 'فات معادها'); assert.equal(r.a[1], 'النهاردة'); assert.deepEqual(r.a.slice(-3), ['ديسمبر ٢٠٢٦خلصت ٣ مهام', 'نوفمبر ٢٠٢٦خلصت ٤ مهام', 'أكتوبر ٢٠٢٥خلصت مهمة واحدة']);
  assert.deepEqual([r.c, r.o, r.f, r.back], [0, 4, '2026-11', 4]); assert.deepEqual(r.un, [false, 3]); assert.equal(r.l1, 32); assert.equal(r.l2, 38); assert.equal(r.more, false);
});
t('البحث في المهام: كل المهام، والأحدث الأول، وبيرجّع القايمة زي ما كانت', async () => {
  const r = await ev(OLD + `items(T).push({id:'nt',title:'مشوار',scope:'me',note:'رقم المكتب ٥٥٠'},{id:'sb',title:'أوضة',scope:'work',subs:[{t:'أدهن الحيطة',d:0}]});save();await goto('tasks');const before=$('#tkList').innerHTML,L=$('#tkList'),q=v=>{$('#tkQ').value=v;$('#tkQ').dispatchEvent(new Event('input'));return[...L.querySelectorAll('.it')].map(e=>e.dataset.id||e.dataset.lt)};
    $('#tkQb').click();const foc=document.activeElement.id,a=q('قديمه'),b=q('550'),c=q('الحيطه'),d=q('اصلح'),e=q('فايتة').length;L.querySelector('[data-more]').click();const e2=L.querySelectorAll('.it').length,x=q('<b>مفيش'),em=L.textContent;q('قديمة 2026-11-05');L.querySelector('.chk').click();await w(500);const un=loc('2026-11-050').x.done,still=L.querySelectorAll('.it').length;L.querySelector('.chk').click();await w(500);
    $('#tkQ').dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',cancelable:true}));return{foc,a,b,c,d,e,e2,x,em,un,still,same:L.innerHTML===before,hid:$('#tkQB').hidden,seg:$('#tkS').hidden}`);
  assert.equal(r.foc, 'tkQ'); assert.deepEqual(r.a.map(x => x.slice(0, 10)), ['2026-12-10', '2026-12-10', '2026-11-20', '2026-11-20', '2026-11-20', '2026-11-05', '2025-10-02']);
  assert.deepEqual([r.b, r.c, r.d], [['nt'], ['sb'], ['bb']]); assert.deepEqual([r.e, r.e2, r.x], [30, 35, []]); assert.match(r.em, /مفيش مهمة/); assert.deepEqual([r.un, r.still, r.same, r.hid, r.seg], [false, 1, true, true, false]);
});
t('بحث الموقع بيفتح شهر المهمة القديمة وينزل عليها', async () => {
  const go = s => ev(`$('#bSearch').click();$('#fq').value='${s}';$('#fq').dispatchEvent(new Event('input'));$('#fr button').click();await w(500);const e=$('#tkList .it.sel'),b=e?.getBoundingClientRect();return[V,e?.dataset.id,!!b&&b.top>=0&&b.bottom<=innerHeight]`);
  await ev(OLD + `return 1`); assert.deepEqual(await go('قديمة 2025-10-02'), ['tasks', '2025-10-020', true]); assert.deepEqual(await go('فايتة 34'), ['tasks', 'lt34', true]);
});
t('المهام المتأخرة بتتنقل للنهاردة', async () => {
  assert.equal(await ev(`return !$('#old').hidden&&find('تجديد رخصة العربية')[0].k<T`), true);
});
t('الإضافة السريعة بتفهم اليوم والساعة والمصروف', async () => {
  const q = s => ev(`$('#q').value=${JSON.stringify(s)};$('#quick').requestSubmit();await w(80);document.querySelectorAll('dialog[open]').forEach(d=>d.close());return 1`);
  await q('اجتماع بكرة الساعة 5'); await q('قهوة 35 جنيه');
  assert.deepEqual(await ev(`const o=find('اجتماع')[0];return [o?.k,o?.x.time,S.spend[T].some(x=>x.a===35)]`), ['2026-12-31', '17:00', true]);
});
t('فضفض بيوزّع الكلام على كروته', async () => {
  const r = await ev(`const a=S.spend[T].length;fadOpen('شربت 2 كوباية مية\\nصرفت 50 جنيه مواصلات\\nعايز أروح البنك بكرة');await w(200);$('#fdF').requestSubmit();await w(150);return [S.spend[T].length-a,Object.values(S.items).flat().some(x=>x.title==='مشوار البنك'&&!x.time),$('#fad').open]`);
  assert.deepEqual(r, [1, true, false]);
});
t('مصروف: إضافة ومسح ورجوع', async () => {
  assert.deepEqual(await ev(`await goto('home');const n=S.spend[T].length;$('#spent button').click();const a=S.spend[T].length;undo();return [a-n,S.spend[T].length-n]`), [-1, 0]);
});
t('المية والمزاج والعادات بيتسجلوا', async () => {
  assert.equal(await ev(`await goto('today');const b=S.water[T]||0;[...document.querySelectorAll('section.water button')].filter(vis).at(-1).click();await w(900);return S.water[T]!==b`), true);
  assert.equal(await ev(`const b=S.mood[T];[...document.querySelectorAll('section.moodc button')].filter(vis).find(x=>x.getAttribute('aria-pressed')==='false').click();return S.mood[T]!==b`), true);
});
t('فاتورة الشهر بتتعلّم مدفوعة وبتفضل', async () => {
  assert.equal(await ev(`await goto('home');const c=()=>S.bills.filter(b=>b.paid[ymOf(noon())]).length,a=c();[...document.querySelectorAll('#bills button')].find(b=>b.getAttribute('aria-pressed')==='false').click();return c()-a`), 1);
});
t('قبض فلوس شغل بيدخل في دخل الشهر، ومايزيدش عن الباقي', async () => {
  const r = await ev(`const j={id:'jb',n:'لوجو',amt:900,at:T,c:0};S.jobs.push(j);save();const a=mData(ymOf(noon())).inc;jobPay(S.jobs.find(x=>x.id==='jb'));fill({a:'5000'});ok();const er=$('#shE').textContent!=='';fill({a:'400'});ok();return [er,mData(ymOf(noon())).inc-a,jobRem(S.jobs.find(x=>x.id==='jb'))]`);
  assert.deepEqual(r, [true, 400, 500]);
});
t('الدوا بيتعلّم وبيتسجل ليومه', async () => {
  assert.equal(await ev(`await goto('meds');const n=()=>(S.medsLog[T]||[]).length,a=n();[...document.querySelectorAll('#v-meds [data-t]')].find(b=>b.getAttribute('aria-pressed')==='false').click();await w(60);return n()-a`), 1);
});
t('المؤقّت بيكمّل بعد إعادة الفتح، والوقت بيتحسب مرة واحدة', async () => {
  await ev(`await goto('timer');start();await w(300);return 1`);
  await p.go(U + '#timer'); assert.equal(await ev(`return !!T_run()`.replace('T_run()', `JSON.parse(localStorage.getItem(K+'.t')).end`)), true);
  const r = await ev(`const o=JSON.parse(localStorage.getItem(K+'.t'));o.end=Date.now()-1000;localStorage.setItem(K+'.t',JSON.stringify(o));return S.focus[T]||0`);
  await p.go(U + '#timer', 1500); const a = await ev(`return S.focus[T]||0`); await p.go(U + '#timer', 1200); const b = await ev(`return S.focus[T]||0`);
  assert.ok(a > r, `التركيز ماتحسبش: ${r} ثم ${a}`); assert.equal(b, a);
});
t('ملاحظة بصورة بتفضل بعد إعادة الفتح', async () => {
  await ev(`const c=document.createElement('canvas');c.width=c.height=20;const b=await new Promise(r=>c.toBlob(r));const m=await ksPut(b);S.pages.push({id:'pg',t:'صفحتي',x:'كلام',h:'<p>كلام</p>'+ksFig(m,'img','صورة'),d:T});save()`);
  await p.go(U + '#notes'); assert.deepEqual(await ev(`const g=S.pages.find(x=>x.id==='pg'),m=g.h.match(/data-m="([^"]+)"/)[1];return [(await ksGet(m)).size>0,ksCl(g.h).includes(m),$('main').textContent.includes('صفحتي')]`), [true, true, true]);
});
t('لوحة الأحلام بتتصدّر صورة', async () => {
  const r = await ev(`await goto('board');S.boards[0].it.push({id:'z1',k:'note',t:'حلم',x:200,y:200,w:160,h:120,r:0,c:'y'});save();vBoard();const c=await lwShot(600,'image/png');return [c.b.type==='image/png'&&c.b.size>1000,c.w]`);
  assert.equal(r[0], true); assert.ok(r[1] > 100);
});
t('شاشة الترحيب بتفتح لأول مرة وبتخلص', async () => {
  await ev(`localStorage.clear()`); await p.go(U, 1500); assert.equal(await ev(`return $('#wz').open`), true);
  await ev(`for(let i=0;i<8&&$('#wz').open;i++){[...$('#wz').querySelectorAll('.btn.go')].filter(vis).at(-1).click();await w(200)}`);
  assert.deepEqual(await ev(`return [$('#wz').open,!!S.prefs.done]`), [false, true]);
});
t('قفل كارت من الترتيب بيخفيه ومابيمسحش بياناته', async () => {
  const r = await ev(`const n=S.habits.length;S.prefs.off.push('habits');save();render();location.hash='today';await w(200);return [vis($('#cHabits')),S.habits.length===n]`); assert.deepEqual(r, [false, true]);
});
t('كل الصفحات والزراير من غير أخطاء', async () => {
  const n = await ev(`let n=0;for(const v of [...new Set([...Object.keys(PNAME),'me'])]){await goto(v);if($('main').innerText.length<100)throw Error('صفحة فاضية: '+v);for(const b of [...document.querySelectorAll('main button')].filter(vis).slice(0,45)){if(/نسخ|احتياط|نزّل|تنزيل|واتس|PDF|صورة|طباع|المايك|سجّل صوت/.test(b.textContent+(b.ariaLabel||'')))continue;if(!b.isConnected)continue;b.click();n++;document.querySelectorAll('dialog[open]').forEach(d=>d.close());if(location.hash!=='#'+v)await goto(v)}}return n`);
  assert.ok(n > 200, 'اتداس ' + n);
});
run(async () => { srv = await serve(); br = await browser(); p = await br.page(); await p.cdp('Browser.setDownloadBehavior', { behavior: 'deny' }).catch(() => { }); U = srv.url + V8 + '/'; }, async () => { await br?.close(); await srv?.stop(); });
