/* ═════════ الأكونت: إنشاء ودخول وإعدادات ═════════
   بيظهر بس لو الموقع وراه بوابة (/api). من غيرها يومي زي ما هو بالظبط، ومفيش زرار ولا طلب بيتكرر */
const AC_ERR={bad_login:'الإيميل أو الباسورد مش مظبوط',unconfirmed:'لسه ماأكدتش الإيميل، اكتب الكود اللي وصلك',short:`الباسورد لازم ${ar(15)} حرف على الأقل، جملة سهلة تفتكرها كويسة`,long:'الباسورد أطول من اللازم',common:'الباسورد ده سهل يتخمّن، جرّب جملة من دماغك',
  same:'ده نفس الباسورد القديم',code:'الكود غلط أو خلص وقته',email:'الإيميل مش مكتوب صح',name:'اكتب اسمك',slow:'محاولات كتير، استنى شوية',closed:'التسجيل مقفول دلوقتي',blocked:'الحساب ده موقوف. كلّم صاحب يومي',captcha:'أكّد إنك مش روبوت',auth:'ادخل تاني',origin:'افتح يومي من عنوانه الأصلي',server:'مفيش اتصال دلوقتي، جرّب كمان شوية'};
const AC_ST={off:'',run:'بيتزامن',ok:'كله متزامن',part:'في حاجة ماترفعتش',wait:'مفيش نت، هيتزامن لما يرجع',auth:'ادخل تاني عشان يتزامن',revoked:'الجهاز ده اتشال من الأكونت',demo:'اللي قدامك أمثلة، ومابتترفعش',terms:'محتاج موافقتك',deleting:'الحساب مستني يتمسح',old_app:'حدّث الصفحة',space:'المساحة على الجهاز مليانة',full:'المساحة على السيرفر خلصت',busy:'بيتزامن',devices:'وصلت لأقصى عدد أجهزة'};
const MD_ST={media_closed:'الكلام متزامن، والصور لسه على الجهاز بس',full:'مساحة الصور على السيرفر خلصت',server:'الكلام متزامن، وفي صور لسه ماوصلتش'};
let acOn=!!ACC, acMe=null;
try{acMe=ACC?store.json('me'):null}catch{}
/* بيرجّع رد البوابة، أو {ok:false,code:'server'} لو مفيش اتصال */
const acApi=async(fn,body={})=>{try{const r=await fetch('/api/'+fn,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});return await r.json()}catch{return{ok:false,code:'server'}}};
const acErr=r=>AC_ERR[r.code]||AC_ERR.server;
const acSheet=o=>sheet({i:'i-user',...o});
const acPass=(k,l,ac)=>({k,l,t:'password',max:72,ac,req:'اكتب الباسورد'});
const acMail=v=>({k:'email',l:'الإيميل',t:'email',max:120,v,ac:'username',req:'اكتب الإيميل'});
const acShow={k:'show',l:'اظهر الباسورد',t:'check'};
const acEye=()=>{const F=$('#shF'),c=F.elements.show;if(c)c.onchange=()=>F.querySelectorAll('[autocomplete$="password"]').forEach(i=>i.type=c.checked?'text':'password')};

function acSignup(v={}){acSheet({h:'اعمل حساب',btn:'اعمل الحساب',on:acEye,f:[{k:'name',l:'الاسم',v:v.name??S.name,max:60,ac:'name',req:'اكتب اسمك'},acMail(v.email),
  {...acPass('password','الباسورد','new-password'),p:'جملة من ١٥ حرف أو أكتر'},acShow,{k:'terms',l:'موافق إن بياناتي تتحفظ على السيرفر',t:'check',req:'لازم توافق عشان تعمل حساب'},{k:'sense',l:'ومنها بيانات الصحة والفلوس',t:'check',req:'لازم توافق عشان تعمل حساب'}],
  async ok(v){const r=await acApi('signup',{name:v.name,email:v.email,password:v.password});if(!r.ok)return acErr(r);agreed.set();acConfirm(v.email)}})}
function acConfirm(email){acSheet({h:'اكتب الكود',note:`بعتنا كود على ${email}`,btn:'أكّد',f:[{k:'code',l:'الكود',max:12,ac:'one-time-code',req:'اكتب الكود'}],del:async()=>{const r=await acApi('resend',{email});toast(r.ok?'بعتنا كود جديد':acErr(r));acConfirm(email)},delTxt:'ابعت كود تاني',
  async ok(v){const r=await acApi('confirm',{email,code:v.code});if(!r.ok)return acErr(r);acEnter(r.user)}})}
function acLogin(email=acMe?.email||''){acSheet({h:'دخول',btn:'ادخل',on:acEye,f:[acMail(email),acPass('password','الباسورد','current-password'),acShow],del:()=>acForgot($('#shF').elements.email.value.trim()),delTxt:'نسيت الباسورد؟',
  async ok(v){const r=await acApi('login',{email:v.email,password:v.password});if(r.code==='unconfirmed'){await acApi('resend',{email:v.email});return void acConfirm(v.email)}if(!r.ok)return acErr(r);acEnter(r.user)}})}
function acForgot(email){acSheet({h:'نسيت الباسورد',btn:'ابعت الكود',f:[acMail(email)],async ok(v){const r=await acApi('forgot',{email:v.email});if(!r.ok)return acErr(r);acReset(v.email)}})}
function acReset(email){acSheet({h:'باسورد جديد',note:`لو ليك حساب، وصلك كود على ${email}`,btn:'غيّره وادخل',on:acEye,f:[{k:'code',l:'الكود',max:12,ac:'one-time-code',req:'اكتب الكود'},{...acPass('password','الباسورد الجديد','new-password'),p:'جملة من ١٥ حرف أو أكتر'},acShow],
  async ok(v){const r=await acApi('reset',{email,code:v.code,password:v.password});if(!r.ok)return acErr(r);acEnter(r.user)}})}

/* دخل: نفتح أماكن الأكونت ده على الجهاز. ولو على الجهاز كلام من غير أكونت، نسأل ينقله */
function acEnter(u){
  if(ACC===u.id){whoNote(u.id,u);acMe=u;$('#sh').close();cloudOn();cloudGo();acDraw();return}
  const go=()=>{whoNote(u.id,u);whoGo(u.id)};
  if(!ACC&&!isDemo(S)&&!store.old(K+'.took')&&!store.old(K+'@'+u.id))return acSheet({h:'تنقل اللي على الجهاز لحسابك؟',note:'مهامك وملاحظاتك وفلوسك اللي هنا. الأصل بيفضل على الجهاز.',btn:'انقلهم',del:go,delTxt:'ابدأ حساب فاضي',ok(){const e=whoTake(u.id);if(e)return e==='space'?AC_ST.space:'ماعرفناش ننقلهم';go()}});
  go()}

/* خارج ولا داخل: الأكونت ده هو المفتوح، والبيانات بتفضل على الجهاز */
function acOut(all){acSheet({h:all?'خروج من كل الأجهزة':'خروج',note:'بياناتك بتفضل محفوظة على الجهاز لحد ما تدخل تاني.',btn:'اخرج',f:[],async ok(){const r=await acApi(all?'logout_all':'logout');if(!r.ok&&r.code!=='auth')return acErr(r);whoGo('')}})}
function acPassword(){acSheet({h:'غيّر الباسورد',btn:'غيّره',on:acEye,f:[acPass('password','الباسورد الحالي','current-password'),{...acPass('next','الجديد','new-password'),p:'جملة من ١٥ حرف أو أكتر'},acShow],
  async ok(v){const r=await acApi('password',{password:v.password,next:v.next});if(!r.ok)return acErr(r);toast('الباسورد اتغير، والأجهزة التانية خرجت')}})}
function acDelete(){acSheet({h:'امسح الحساب',note:`بيتمسح بعد ${ar(7)} أيام هو وكل اللي على السيرفر، وتقدر ترجع قبلها. نزّل نسخة احتياطية الأول.`,btn:'امسح حسابي',on:acEye,f:[acPass('password','الباسورد','current-password'),acShow],
  async ok(v){const r=await acApi('ask_delete',{password:v.password});if(!r.ok)return acErr(r);toast('الحساب هيتمسح بعد ٧ أيام');cloudGo()}})}
const acKeep=async()=>{const r=await acApi('cancel_delete');toast(r.ok?'رجّعنا الحساب':acErr(r));cloudGo()};
async function acDevices(){const r=await acApi('devices');if(!r.ok)return toast(acErr(r));const mine=syLoad().dev,L=r.items.filter(x=>!x.revoked);
  acSheet({h:'أجهزتي',btn:'تمام',f:L.length>1?[{k:'d',l:'شيل جهاز',t:'sel',v:'',o:[['','من غير'],...L.filter(x=>x.id!==mine).map(x=>[x.id,`${x.name}، آخر مرة ${new Date(x.seen).toLocaleDateString('ar-EG',{day:'numeric',month:'long'})}`])]}]:[],
    note:L.length>1?'':'مفيش أجهزة تانية.',async ok(v){if(!v.d)return;const x=await acApi('revoke_device',{p_device:v.d});if(!x.ok)return acErr(x);toast('الجهاز اتشال')}})}
/* الموافقة: لو ماتسجلتش (دخول من غير ما يعدّي على التسجيل) بنسأل */
async function acAgree(){for(const k of ['terms','sensitive']){const r=await acApi('agree',{p_kind:k,p_ver:cloud.terms});if(!r.ok)return acErr(r)}agreed.drop();cloudGo()}
let acAsked=false, acWz=false;
let acTold='';
function acStatus(st){
  if(['auth','revoked','full','old_app','space','devices'].includes(st)&&st!==acTold){acTold=st;toast(AC_ST[st])}
  if(st==='ok')acTold='';
 if(st==='terms'){if(agreed.get())acAgree();else if(!acAsked){acAsked=true;acSheet({h:'موافقتك',btn:'أوافق',f:[{k:'a',l:'موافق إن بياناتي، ومنها الصحة والفلوس، تتحفظ على السيرفر',t:'check',req:'من غير الموافقة مفيش مزامنة'}],ok(){acAgree()}})}}
  /* أكونت جديد وفاضي: أسئلة أول مرة بعد أول مزامنة، مش وبياناته لسه بتنزل */
  if(st==='ok'&&!S.name&&acMe?.name){S.name=acMe.name.slice(0,24);save();render()}
  if(st==='ok'&&!S.prefs.done&&!acWz&&!document.querySelector('dialog[open]')){acWz=true;wzOpen()}
  if(st==='ok'||st==='part')mdSync().then(()=>acDraw());
  acDraw()}

/* قسم في الإعدادات. بيتضاف من هنا، عشان من غير بوابة الصفحة ماتتغيرش */
function acBuild(){if($('#pf-acc'))return;const G=$('#pfG');
  G.insertAdjacentHTML('afterbegin',`<button class="pfr" data-g="acc" aria-controls="pf-acc" style="--c:var(--teal)"><span><svg aria-hidden="true"><use href="#i-user"/></svg></span><span><b>حسابي</b><small id="pfAs"></small></span><svg aria-hidden="true"><use href="#i-pdn"/></svg></button><div class="pfp" id="pf-acc" hidden></div>`);
  $('#pf-acc').onclick=e=>{const a=e.target.closest('[data-ac]')?.dataset.ac;a&&{up:()=>acSignup(),in:()=>acLogin(),sync:()=>{cloud.fail=0;cloudGo()},pass:acPassword,dev:acDevices,out:()=>acOut(),all:()=>acOut(true),del:acDelete,keep:acKeep}[a]()}}
function acDraw(){if(!acOn)return;acBuild();const row=(t,b,small='')=>`<div class="pfl"><span>${t}${small&&`<small>${small}</small>`}</span><span class="pfbs">${b.map(([a,n])=>`<button class="btn quiet" data-ac="${a}">${n}</button>`).join('')}</span></div>`;
  const st=cloud.st,on=ACC&&acMe;$('#pfAs').textContent=on?AC_ST[st]||acMe.email:'من غير حساب';
  $('#pf-acc').innerHTML='<h3>حسابي</h3>'+(!ACC?row('حساب على يومي',[['up','اعمل حساب'],['in','دخول']],'بياناتك على كل أجهزتك'):
    row(esc(acMe?.name||''),st==='auth'?[['in','ادخل']]:[['out','خروج']],esc(acMe?.email||''))+row('المزامنة',st==='deleting'?[['keep','رجّع الحساب']]:[['sync','زامن دلوقتي']],(st==='ok'&&MD_ST[cloud.media])||AC_ST[st]||'')+
    row('أجهزتي',[['dev','اعرضها'],['all','خروج من الكل']])+row('الباسورد',[['pass','غيّره']])+row('امسح الحساب',[['del','امسح']]))+(siteAdmin&&ACC?'<div class="pfl"><span>غرفة التحكم<small>صفحة الإدارة</small></span><span class="pfbs"><a class="btn quiet" href="admin.html">افتحها</a></span></div>':'')}
DRAW.push(()=>{if(V==='me')acDraw()});
$('#sh').addEventListener('close',()=>$('#shB').querySelectorAll('[autocomplete$="password"]').forEach(i=>i.value=''));

/* أول ما يومي يفتح: لو فيه أكونت مفتوح نشغّل المزامنة. ولو مفيش، نسأل مرة هل فيه بوابة أصلًا */
function accBoot(){cloud.on=acStatus;if(ACC){$('footer p').textContent='كل حاجة بتضيفها بتتحفظ لوحدها على الجهاز ده، وبتتزامن مع حسابك.';cloudOn();return}
  if(!/^https?:/.test(location.protocol))return;
  fetch('/api/me',{method:'POST',headers:{'content-type':'application/json'},body:'{}'}).then(r=>r.json()).then(r=>{if(r.ok||r.code==='auth'){acOn=true;if(V==='me')pfDraw(),acDraw()}}).catch(()=>{})}
