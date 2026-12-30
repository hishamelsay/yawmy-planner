/* ═════════ القفل: ٤ أرقام أو بصمة، على الجهاز ده ═════════
   بيمنع اللي قاعد قدام الجهاز، ومش تشفير للبيانات. الرقم نفسه ما بيتحفظش، بصمته بس، وبرّه النسخة الاحتياطية
   المحفوظ: s ملح، h بصمة الرقم، r بصمة كود الطوارئ، f غلطات ورا بعض، u استنى لحد، a دقايق، g اسأل قبل الحاجات المهمة، b بصمة الجهاز، l السجل */
document.body.insertAdjacentHTML('beforeend',`<dialog id="qfD" aria-labelledby="qfT"><div class="qfb"><div class="qfa" id="qfA" aria-hidden="true"></div><h2 id="qfT"></h2><p class="qfm" id="qfM" role="status"></p>
  <div id="qfN"><div class="qfo" id="qfO" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="qfk" id="qfK">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-n="${n}">${ar(n)}</button>`).join('')}<span><button type="button" data-n="b" id="qfF" aria-label="افتح بالبصمة"><svg aria-hidden="true"><path d="M12 11v3a8 8 0 0 1-1.500 5M8 17a9 9 0 0 0 .8-4v-2a3.200 3.200 0 0 1 6.400 0v2a14 14 0 0 1-1 6M5 14v-3a7 7 0 0 1 11.500-5.300M19 9.500V13a16 16 0 0 1-.6 4"/></svg></button></span><button type="button" data-n="0">${ar(0)}</button><button type="button" data-n="x" aria-label="امسح رقم"><svg aria-hidden="true"><path d="M21 5H9l-7 7 7 7h12ZM17 9l-6 6M11 9l6 6"/></svg></button></div></div>
  <form class="qfr" id="qfR" hidden><input id="qfC" inputmode="numeric" autocomplete="off" maxlength="9" aria-label="كود الطوارئ" placeholder="0000 0000"><button class="btn go">افتح</button></form>
  <button type="button" class="qfl" id="qfL"></button></div></dialog>`);
const LKO=K+'.ok',LKX=K+'.lx',lkS=o=>localStorage.setItem(K+'.lk',JSON.stringify(o));
function lkG(){try{const o=JSON.parse(localStorage.getItem(K+'.lk'));return o?.h&&o.s?o:null}catch{return null}}
const lkP=p=>{const o=lkG();if(o)lkS(Object.assign(o,p))}, lkLog=(o,k)=>o.l=[[Date.now(),k],...(o.l||[])].slice(0,20);
const lk64=b=>btoa(String.fromCharCode(...new Uint8Array(b))), lk8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt()), lkD=s=>s.replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/\D/g,'');
async function lkH(p,s){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return lk64(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:lk8(s),iterations:150000},k,256))}
let Q=null;
/* m: in يفتح | new رقم جديد | again تأكيد | ask اسأل عن الرقم وبعدها نفّذ go */
function lkShow(m,go){Q={m,go,v:'',one:'',busy:0,rec:0};const p=S.prefs.ph,n=(S.name||'').trim()[0];$('#qfA').innerHTML=n?esc(n):'<svg><use href="#i-plock"/></svg>';if(p)ksSrc(p).then(u=>{if(u)$('#qfA').innerHTML=`<img src="${u}" alt="">`}).catch(()=>{});lkDraw();if(!$('#qfD').open)$('#qfD').showModal();$('#qfK button').focus({preventScroll:true})}
function lkDraw(msg='',er){const m=Q.m,T={in:S.name?`مين؟ ${S.name}؟`:'مين على الباب؟',new:'اختار ٤ أرقام',again:'اكتبهم تاني',ask:'رقمك الأول'}[m];$('#qfT').textContent=Q.rec?'كود الطوارئ':T;$('#qfM').textContent=msg||(m==='in'&&!Q.rec?'اكتب الرقم السري':'');$('#qfM').classList.toggle('er',!!er);
  $('#qfN').hidden=!!Q.rec;$('#qfR').hidden=!Q.rec;$('#qfF').hidden=!((m==='in'||m==='ask')&&lkG()?.b);$('#qfL').textContent=m==='in'?(Q.rec?'ارجع للرقم':'نسيت الرقم'):'الغي';[...$('#qfO').children].forEach((i,n)=>i.classList.toggle('on',n<Q.v.length))}
const lkNo=t=>{Q.v='';lkDraw(t,1);const o=$('#qfO');o.classList.remove('no');void o.offsetWidth;o.classList.add('no')};
const lkWait=()=>{const o=lkG(),s=Math.ceil(((o?.u||0)-Date.now())/1000);return s>0?`استنى ${ar(s)} ثانية وجرّب تاني`:''};
function lkMiss(){const o=lkG();if(!o)return;o.f=(o.f||0)+1;if(o.f%5===0)o.u=Date.now()+30000*Math.min(20,o.f/5);lkLog(o,'no');lkS(o)}
/* الرقم أو البصمة طلعوا صح */
function lkYes(how){const m=Q.m,go=Q.go,o=lkG(),bad=o?.f||0;if(o){o.f=0;o.u=0;if(m==='in')lkLog(o,how);lkS(o)}Q=null;$('#qfD').close();if(m==='ask')return go();
  sessionStorage.setItem(LKO,'1');lkAt=Date.now();document.documentElement.classList.remove('lkd');try{const r=localStorage.getItem(K);if(r)S=mig(JSON.parse(r))}catch{}render();if(bad)toast(bad===1?'حد كتب رقم غلط قبل ما تدخل':`اتكتب رقم غلط ${ar(bad)} مرات قبل ما تدخل`)}
async function lkKey(n){if(!Q||Q.busy||Q.rec)return;if(n==='b')return lkBio();if(n==='x'){Q.v=Q.v.slice(0,-1);return lkDraw()}if(Q.v.length>3)return;const chk=Q.m==='in'||Q.m==='ask',w=chk&&lkWait();if(w)return lkNo(w);Q.v+=n;lkDraw();if(Q.v.length<4)return;
  Q.busy=1;await new Promise(r=>setTimeout(r,140));if(!Q)return;const v=Q.v,m=Q.m;
  try{if(m==='new'){Q.one=v;Q.v='';Q.m='again';lkDraw()}
    else if(m==='again'){if(v!==Q.one){Q.m='new';Q.one='';lkNo('الرقمين مش زي بعض، ابدأ من الأول')}else{$('#qfD').close();Q=null;await lkMake(v)}}
    else{const o=lkG(),ok=!o||await lkH(v,o.s)===o.h;if(!Q)return;if(ok)lkYes('pin');else{lkMiss();lkNo(lkWait()||'الرقم غلط')}}
  }finally{if(Q)Q.busy=0}}
/* القفل ما بيشتغلش غير لما يقول إنه كتب كود الطوارئ عنده. من غير رقم: كود جديد بس */
async function lkMake(v){const old=lkG(),s=v?lk64(crypto.getRandomValues(new Uint8Array(16))):old.s,c=[...crypto.getRandomValues(new Uint32Array(8))].map(n=>n%10).join(''),r=await lkH(c,s),h=v?await lkH(v,s):old.h;
  sheet({i:'i-plock',h:'اكتب الكود ده عندك',note:'لو نسيت الرقم السري، ده الطريق الوحيد اللي يفتحلك.',btn:v&&!old?'كتبته، شغّل القفل':'كتبته',f:[{k:'c',l:'بعد ما تكتبه، اكتب آخر ٤ أرقام منه',max:4}],ok(x){if(lkD(x.c)!==c.slice(4))return'مش هما آخر ٤ أرقام، بص على الكود تاني';lkS({a:5,...(lkG()||{}),s,h,r,f:0});sessionStorage.setItem(LKO,'1');lkAt=Date.now();pfDraw();toast(!old?'القفل اشتغل':v?'الرقم اتغيّر':'الكود القديم مابقاش شغال')}});
  $('#shB').insertAdjacentHTML('afterbegin',`<div class="qfc"><b class="num">${c.slice(0,4)} ${c.slice(4)}</b><button type="button" class="btn quiet" id="qfCp">انسخه</button></div>`);$('#qfCp').onclick=()=>navigator.clipboard?.writeText(c).then(()=>$('#qfCp').textContent='اتنسخ',()=>{})}
$('#qfK').onclick=e=>{const b=e.target.closest('button');if(b)lkKey(b.dataset.n)};
$('#qfD').addEventListener('keydown',e=>{if(e.key==='Escape'&&Q?.m==='in')return e.preventDefault();if(Q?.rec||e.ctrlKey||e.metaKey)return;const d=lkD(e.key);if(e.key.length===1&&d){e.preventDefault();lkKey(d)}else if(e.key==='Backspace'){e.preventDefault();lkKey('x')}});
$('#qfD').addEventListener('cancel',e=>{if(Q?.m==='in')e.preventDefault()});$('#qfD').addEventListener('close',()=>{if($('#qfD').open)return;if(Q?.m==='in')$('#qfD').showModal();else Q=null});
$('#qfL').onclick=()=>{if(Q.m==='in'){Q.rec=!Q.rec;Q.v='';$('#qfC').value='';lkDraw();if(Q.rec)$('#qfC').focus()}else $('#qfD').close()};
$('#qfR').onsubmit=async e=>{e.preventDefault();if(Q.busy)return;const w=lkWait();if(w)return lkDraw(w,1);const o=lkG(),c=lkD($('#qfC').value);Q.busy=1;const ok=!o||await lkH(c,o.s)===o.r;Q.busy=0;if(!ok){lkMiss();return lkDraw(lkWait()||'الكود ده مش مظبوط',1)}localStorage.removeItem(K+'.lk');lkYes('rec');toast('فتحنالك، والقفل اتشال. اعمل رقم جديد من حسابك')};

/* بصمة الجهاز أو الوش: الجهاز نفسه اللي بيتأكد، ومفيش بصمة بتوصل ليومي */
let lkBOk=false;window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.().then(v=>{lkBOk=v;if(V==='me')pfDraw()}).catch(()=>{});
async function lkBio(){if(!Q||Q.busy)return;const o=lkG(),me=Q;if(!o?.b)return;Q.busy=1;try{await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:lk8(o.b)}],userVerification:'required',timeout:60000}});if(Q===me)lkYes('bio')}catch{if(Q===me)lkDraw('البصمة ماتأكدتش، اكتب الرقم',1)}finally{if(Q)Q.busy=0}}
async function lkBioOn(){try{const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'يومي'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'yawmy',displayName:S.name||'يومي'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});lkP({b:lk64(c.rawId)});toast('البصمة بقت تفتح يومي')}catch{toast('البصمة ماتسجلتش، جرّب تاني')}pfDraw()}

/* ── الأمان في الإعدادات ── */
const lkNew=()=>crypto.subtle?lkShow('new'):toast('القفل محتاج يومي يتفتح من لينك آمن'), lkNeed=()=>{pfDraw();toast('اعمل رقم سري الأول');lkNew()};
const lkWhen=t=>`${trD(t)}، ${new Date(t).toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'})}`;
function lkUi(){const o=lkG(),t=(q,x)=>$(q).textContent=x;$('#pfLs').hidden=!!o;$('#pfLc').parentNode.hidden=!o;document.querySelectorAll('[data-lk]').forEach(x=>x.hidden=!o);
  t('#pfLt',o?'شغال على الجهاز ده':'٤ أرقام قبل ما يومي يفتح');$('#pfLb').checked=!!o?.b;$('#pfLb').closest('.pfl').hidden=!lkBOk&&!o?.b;t('#pfLbt',o?.b?'والرقم السري احتياطي':'');$('#pfLa').value=String(o?.a??5);$('#pfLg').checked=!!o?.g;const n=(o?.l||[]).find(x=>x[1]==='no');t('#pfLlt',n?`آخر رقم غلط ${lkWhen(n[0])}`:'مفيش محاولات غلط')}
$('#pfLs').onclick=lkNew;$('#pfLc').onclick=()=>lkShow('ask',()=>lkShow('new'));$('#pfLx').onclick=()=>lkShow('ask',()=>{localStorage.removeItem(K+'.lk');pfDraw();toast('القفل اتشال')});$('#pfLr').onclick=()=>lkShow('ask',()=>lkMake());
$('#pfLb').onchange=e=>{if(!lkG())return lkNeed();const on=e.target.checked;pfDraw();lkShow('ask',on?lkBioOn:()=>{lkP({b:0});pfDraw();toast('البصمة اتقفلت')})};
$('#pfLa').onchange=e=>{if(!lkG())return lkNeed();const v=+e.target.value;pfDraw();lkShow('ask',()=>{lkP({a:v});pfDraw();toast('اتظبط')})};
$('#pfLg').onchange=e=>{if(!lkG())return lkNeed();const v=e.target.checked;if(v){lkP({g:1});return pfDraw()}pfDraw();lkShow('ask',()=>{lkP({g:0});pfDraw()})};
$('#pfLl').onclick=()=>{sheet({i:'i-plock',h:'محاولات الدخول',btn:'تمام',f:[],ok(){}});const L=lkG()?.l||[];$('#shB').innerHTML=`<ul class="pflog">${L.map(([t,k])=>`<li class="${k==='no'?'no':''}">${{pin:'دخول بالرقم',bio:'دخول بالبصمة',no:'رقم غلط'}[k]||''}<small>${lkWhen(t)}</small></li>`).join('')||'<li>لسه مفيش</li>'}</ul>`};
const lkNow=()=>{sessionStorage.removeItem(LKO);if(Q?.m!=='in')lkShow('in')};
$('#pfLn').onclick=()=>{localStorage.setItem(LKX,Date.now());lkNow()};
/* الرقم قبل ما حاجة تتنسخ أو تتمسح */
let lkPass=null;document.addEventListener('click',e=>{const b=e.target.closest?.('#bkOut,#bkIn,#fresh,#reset,#pfTx');if(!b||!lkG()?.g)return;if(lkPass===b){lkPass=null;return}e.preventDefault();e.stopImmediatePropagation();lkShow('ask',()=>{lkPass=b;b.click()})},true);

/* بيقفل لوحده: لو سبته ساكت، أو أول ما تسيب الصفحة، أو لو اتقفل من تاب تاني */
let lkAt=Date.now();const lkIdle=()=>{const o=lkG();if(o&&(o.a??5)>0&&Date.now()-lkAt>(o.a??5)*6e4)lkNow()};
for(const k of['pointerdown','keydown','wheel','touchmove'])addEventListener(k,()=>{if(Q?.m!=='in'){lkIdle();if(!Q)lkAt=Date.now()}},{passive:true,capture:true});
setInterval(lkIdle,10000);
const pvOn=v=>document.documentElement.classList.toggle('pvb',v&&!!S.prefs.pv);
document.addEventListener('visibilitychange',()=>{pvOn(document.hidden);if(document.hidden){if(lkG()?.a===0)lkNow()}else lkIdle()});addEventListener('blur',()=>pvOn(true));addEventListener('focus',()=>pvOn(false));
addEventListener('storage',e=>{if(e.key===LKX&&lkG())lkNow()});
if(lkG()&&!sessionStorage.getItem(LKO))lkShow('in');else document.documentElement.classList.remove('lkd');

/* ═════════ النسخة الاحتياطية بباسورد: مشفّرة بجد (AES-GCM) ═════════ */
const bkK=async(p,s,u)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:310000},await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,[u]);
const bkAsk=o=>new Promise(r=>{let v=null;sheet({i:'i-plock',...o,ok(x){const e=o.chk?.(x);if(e)return e;v=x.p}});$('#sh').addEventListener('close',()=>r(v),{once:true})});
async function bkLock(J){if(!crypto.subtle){toast('الباسورد محتاج يومي يتفتح من لينك آمن');return}
  const p=await bkAsk({h:'باسورد للنسخة',note:'لو نسيته النسخة مش هتفتح، ومفيش طريق تاني.',btn:'نزّل النسخة',f:[{k:'p',l:'الباسورد',t:'password'},{k:'p2',l:'اكتبه تاني',t:'password'}],chk:x=>x.p.length<8?'٨ حروف على الأقل':x.p!==x.p2?'الاتنين مش زي بعض':''});if(!p)return;
  const s=crypto.getRandomValues(new Uint8Array(16)),i=crypto.getRandomValues(new Uint8Array(12)),d=await crypto.subtle.encrypt({name:'AES-GCM',iv:i},await bkK(p,s,'encrypt'),new TextEncoder().encode(J));
  return JSON.stringify({yawmy:'enc',s:lk64(s),i:lk64(i),d:(await ksB64(new Blob([d]))).split(',')[1]})}
async function bkOpen(o){for(let er='';;er='الباسورد غلط، جرّب تاني'){const p=await bkAsk({h:'النسخة دي بباسورد',note:er,btn:'افتحها',f:[{k:'p',l:'الباسورد',t:'password',req:'اكتب الباسورد'}]});if(!p)return null;try{return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:lk8(o.i)},await bkK(p,lk8(o.s),'decrypt'),lk8(o.d))))}catch{}}}
