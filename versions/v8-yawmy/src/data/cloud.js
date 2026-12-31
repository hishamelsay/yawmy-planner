/* ═════════ المزامنة مع السيرفر ═════════
   نايمة لحد ما حد ينده cloudOn (features/account). من غير أكونت مابتشتغلش.
   البيانات بتتقسم قطع (شهر، أو سجل، أو نوع كامل)، واللي اتغير بس هو اللي بيتبعت. الدمج كله هنا على الجهاز.
   sync المحفوظة: dev رقم الجهاز، epoch عمر السيرفر، ver آخر نسخة، C القطع زي ما السيرفر شايفها وهي الأصل في الدمج، pend دفعة لسه مانعرفش وصلت ولا لأ،
   new أكونت لسه ماخدش أول تنزيل، next حفظ وقف في نصه (بيكمل في load.js) */
const SYV=8, SYK={month:'items spend water mood batt sleep medsLog focus notes move study plan words'.split(' '),id:'pages boards books habits'.split(' '),
  one:'later bills income debts noqta gams pot pots env envMv meds care body visits mvP subj kash jobs duty hand shop foods ppl dates rama goal miles lets weekNote tlog'.split(' ')};
const SYO=new Set(['order','settings',...SYK.one]);
/* حروف مكسورة قاعدة البيانات بترفضها */
const syTx=v=>{const s=JSON.stringify(v);return/\\u(d[89a-f]|0000)/i.test(s)?JSON.stringify(v,(k,x)=>typeof x==='string'?x.replace(/[\ud800-\udfff]/gu,'\ufffd').replace(/\0/g,''):x):s};
/* البيانات كلها لقطع: {'items/2026-12': نص}. odd: حاجة رقمها مش مظبوط فمابتترفعش */
function sySplit(s,odd=[]){const C={},set={};for(const k in s){const v=s[k];if(v==null)continue;
    if(SYK.month.includes(k)){const M={};for(const d in v)if(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d))(M[d.slice(0,7)]??={})[d]=v[d];else odd.push(k+'/'+d);for(const m in M)C[`${k}/${m}`]=syTx(M[m])}
    else if(SYK.id.includes(k)){const O=[];for(const x of v){const i=String(x.id);if(!/^[\w-]{1,64}$/.test(i)||C[`${k}/${i}`]){odd.push(k+'/'+i);continue}C[`${k}/${i}`]=syTx(x);O.push(x.id)}C['order/'+k]=syTx(O)}
    else if(SYO.has(k))C[k+'/']=syTx(v);else set[k]=v}
  C['settings/']=syTx(set);return C}
function syJoin(C){const s=JSON.parse(C['settings/']),by={};for(const k of SYK.month)s[k]={};for(const k of SYK.id){s[k]=[];by[k]=new Map}
  for(const q in C){const i=q.indexOf('/'),k=q.slice(0,i),v=JSON.parse(C[q]);if(SYK.month.includes(k))Object.assign(s[k],v);else if(by[k])by[k].set(q.slice(i+1),v);else if(SYK.one.includes(k))s[k]=v}
  if(!Object.keys(s.words).length)delete s.words;
  /* سجل مش في الترتيب بينزل في الآخر، مابيضيعش */
  for(const k of SYK.id){for(const i of JSON.parse(C['order/'+k]||'[]')){const x=by[k].get(String(i));if(x){s[k].push(x);by[k].delete(String(i))}}s[k].push(...by[k].values())}
  return s}
/* القطع اللي السيرفر محتاجها. ترتيب الخانات لوحده مش تعديل */
function syDiff(C,now){const has=k=>Object.hasOwn(C,k),L=Object.keys(now).filter(k=>!has(k)||C[k]!==now[k]&&!eq(JSON.parse(C[k]),JSON.parse(now[k])));for(const k in C)if(!Object.hasOwn(now,k))L.push(k);
  return L.sort((a,b)=>a.startsWith('order/')-b.startsWith('order/'))}
const syHash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function syLoad(){let s;try{s=store.json('sync')}catch{}return{...(s?.C?s:{dev:s?.dev||crypto.randomUUID(),epoch:'',ver:0,C:{},pend:null}),...(s?.new&&{new:1})}}
const syPut=s=>{try{store.set('sync',JSON.stringify(s))}catch{throw Error('space')}};
/* يدخّل اللي نزل في بيانات الجهاز. mode: 'new' أول تنزيل، 'nb' مفيش أصل نرجعله، '' العادي.
   الحفظ بيتسجل في sync الأول، فلو المتصفح اتقفل في النص بيكمل من غير ما حاجة تتحسب مرتين. لو رمى غلطة يبقى مفيش حاجة اتغيرت */
function syTake(y,R,ver,mode){if(noSv)throw Error('space');catchUp();
  const C=mode?{}:{...y.C};for(const x of R)if(x.d===null)delete C[`${x.k}/${x.p}`];else C[`${x.k}/${x.p}`]=x.d;
  const z={...y,C,ver};delete z.new;if(!R.length){syPut(z);return Object.assign(y,z),delete y.new}
  if(!C['settings/'])throw Error('data');
  const rd=c=>{const s=syJoin(c);heal(s);return mig(s)},was=snap(),M=JSON.parse(was),t=rd(C);
  mode==='nb'?merge0(M,t):merge3(mode?blankS():rd(y.C),M,t);lnk(M);jStamp(M);const j=JSON.stringify(M);
  syPut({...z,next:j});try{store.set('main',j)}catch{syPut(y);throw Error('space')}
  Object.assign(y,z);delete y.new;try{syPut(y)}catch{}
  merge3(JSON.parse(was),S,M);BASE=BJ=j;PND=1;setTimeout(pullUI)}
/* مزامنة كاملة: هات الجديد، ادمج، ابعت اللي ناقص. بترجّع 'ok' أو سبب الوقوف */
async function syRun(call){const y=syLoad(),bad=new Set,odd=[];let hi=null,all=false;
  for(let n=0;n<40;n++){
    if(!hi){hi=await call('hello',[y.dev,/Mobi|Android/i.test(navigator.userAgent)?'موبايل':'كمبيوتر']);if(!hi.ok)return hi.code;cloud.terms=hi.terms;if(hi.deleteAt)return'deleting';if(!hi.agreed)return'terms';
      if(y.epoch!==hi.epoch){all=!!y.epoch;if(all)store.drop('up');y.epoch=hi.epoch;y.pend=null}}
    if(y.pend){const p=y.pend,r=await call('push',[y.dev,p.id,y.epoch,p.base,SYV,p.items]);
      if(r.ok){for(const x of p.items)if(x.d===null)delete y.C[`${x.k}/${x.p}`];else y.C[`${x.k}/${x.p}`]=x.d;y.ver=r.ver}
      y.pend=null;syPut(y);
      if(!r.ok){if(r.code==='chunk')bad.add(`${r.info.k}/${r.info.p||''}`);else if(r.code==='ahead')all=true;else if(r.code==='epoch'){hi=null;continue}else if(r.code!=='behind')return r.code}}
    const mode=y.new?'new':all||!y.ver?'nb':'',R=[];let r,next=null,since=mode?0:y.ver;
    do{r=await call('pull',[y.dev,y.epoch,since,next]);if(!r.ok)break;if(r.schema>SYV)return'old_app';
      for(const x of r.items){if(x.d!==null&&await syHash(x.d)!==x.h)throw Error('hash');R.push(x)}next=r.next}while(r.more);
    if(!r.ok){if(r.code==='ahead'){all=true;continue}if(r.code==='epoch'){hi=null;continue}return r.code}
    if(isDemo(S))return'demo';
    syTake(y,R,r.ver,mode);all=false;
    /* من هنا لحد تسجيل الدفعة مفيش انتظار غير البصمة، والمحتوى متاخد قبلها */
    const now=sySplit(S,odd),L=syDiff(y.C,now).filter(k=>!bad.has(k));if(!L.length)return bad.size||odd.length?'part':'ok';
    const I=[];let z=0;for(const q of L){const d=now[q]??null,i=q.indexOf('/');if(I.length>=900||I.length&&z+(d?.length||0)>3e6)break;z+=d?.length||0;I.push(d===null?{k:q.slice(0,i),p:q.slice(i+1),d}:{k:q.slice(0,i),p:q.slice(i+1),d,h:await syHash(d)})}
    y.pend={id:crypto.randomUUID(),base:y.ver,items:I};try{syPut(y)}catch(e){y.pend=null;throw e}}
  return'busy'}
/* st: off مقفولة، run شغالة، ok تمام، part في حاجة ماترفعتش، wait مفيش نت وهيجرّب تاني، غير كده سبب وقوفها */
const cloud={call:null,st:'off',tm:0,fail:0,again:false,terms:0,on:null};
const cloudNet=async(f,a)=>{const r=await fetch('/api/'+f,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(a),signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('net '+r.status);return r.json()};
async function cloudGo(){if(!cloud.call||!ACC)return cloud.st;if(cloud.st==='run'){cloud.again=true;return'run'}clearTimeout(cloud.tm);const old=cloud.st;cloud.st='run';cloud.again=false;let st,later=0;
  /* تاب واحد بس اللي بيزامن. التاني بيسلّم اللي عنده عن طريق التخزين */
  try{st=await navigator.locks.request(KA+'.sync',{ifAvailable:true},l=>l?syRun(cloud.call):'tab');cloud.fail=0;if(st==='tab'||st==='busy'||cloud.again)later=3000}
  catch(e){st=['space','hash','data'].includes(e.message)?e.message:'wait';later=Math.min(3e5,5000*2**cloud.fail++)*(.75+Math.random()/2)}
  cloud.st=st==='tab'?old:st;if(later)cloud.tm=setTimeout(cloudGo,later);cloud.on?.(cloud.st);return st}
function cloudPing(){if(!cloud.call||cloud.st==='run')return void(cloud.again=true);if(cloud.fail)return;clearTimeout(cloud.tm);cloud.tm=setTimeout(cloudGo,2500)}
function cloudOn(call=cloudNet){if(!ACC||!crypto.subtle||!navigator.locks)return false;const first=!cloud.call;cloud.call=call;
  if(first){addEventListener('online',()=>{cloud.fail=0;cloudGo()});document.addEventListener('visibilitychange',()=>{if(!document.hidden){cloud.fail=0;cloudGo()}});setInterval(()=>{if(!document.hidden&&!cloud.fail)cloudGo()},60000)}
  cloudGo();return true}
