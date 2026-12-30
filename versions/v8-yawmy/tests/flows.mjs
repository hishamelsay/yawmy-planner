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
