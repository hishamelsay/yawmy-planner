const $=s=>document.querySelector(s), esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ar=n=>Number(n).toLocaleString('ar-EG',{useGrouping:false}), MQ=matchMedia('(prefers-reduced-motion:reduce)'), calm={get matches(){return MQ.matches||!!window.__still}};
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x}, noon=()=>{const d=new Date();d.setHours(12,0,0,0);return d};
const fmt=(d,o)=>new Intl.DateTimeFormat('ar-EG',o).format(d), cal=(d,c)=>new Intl.DateTimeFormat('ar-EG-u-ca-'+c,{day:'numeric',month:'long'}).format(d);
const mins=t=>{const[h,m]=t.split(':');return h*60+ +m};
const clock=t=>{let[h,m]=t.split(':').map(Number);return `${ar(h%12||12)}:${m<10?ar(0):''}${ar(m)} ${h<12?'ص':'م'}`};
const satOf=d=>add(d,-((d.getDay()+1)%7)), CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.500l4 4 8-9"/></svg>';


/* ── البيانات ── */
const K='yawmy.v8',K7='yawmy.v7'; let S, day=noon(), V='today';
const uid=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(b=>b.toString(36).padStart(2,'0')).join(''), dk=k=>new Date(k+'T12:00'), ymOf=d=>key(d).slice(0,7);
/* المواقيت بتتحسب من عاصمة المحافظة */
const GOVG=[['القاهرة الكبرى',{'القاهرة':[30.0444,31.2357],'الجيزة':[30.0131,31.2089],'القليوبية':[30.466,31.1848]}],['الدلتا وبحري',{'الإسكندرية':[31.2001,29.9187],'الشرقية':[30.5877,31.502],'الدقهلية':[31.0409,31.3785],'الغربية':[30.7865,31.0004],'المنوفية':[30.5526,31.009],'البحيرة':[31.0341,30.4682],'كفر الشيخ':[31.1107,30.9388],'دمياط':[31.4165,31.8133]}],['القناة وسينا',{'بورسعيد':[31.2653,32.3019],'الإسماعيلية':[30.5965,32.2715],'السويس':[29.9668,32.5498],'شمال سيناء':[31.1313,33.7984],'جنوب سيناء':[28.2417,33.6222]}],['الصعيد',{'الفيوم':[29.3084,30.8428],'بني سويف':[29.0661,31.0994],'المنيا':[28.1099,30.7503],'أسيوط':[27.1809,31.1837],'سوهاج':[26.5591,31.6957],'قنا':[26.1551,32.716],'الأقصر':[25.6872,32.6396],'أسوان':[24.0889,32.8998]}],['الحدود والبحر',{'مطروح':[31.3543,27.2373],'البحر الأحمر':[27.2579,33.8116],'الوادي الجديد':[25.4514,30.5466]}]], GOV=Object.assign({},...GOVG.map(g=>g[1])), GOVA={'المنصورة':'الدقهلية','طنطا':'الغربية'},
  govO=v=>GOVG.map(([g,l])=>`<optgroup label="${g}">${Object.keys(l).map(n=>`<option ${n===v?'selected':''}>${n}</option>`).join('')}</optgroup>`).join('');
function seed(){const t=noon(),k=key(t),w=satOf(t),I=(title,o={})=>({id:uid(),title,scope:'me',...o}),
  h=(name,m,on)=>{const days={};on.forEach(i=>{const x=add(w,i);if(x<=t)days[key(x)]=1});return{id:uid(),name,m,days}},D=n=>key(add(t,n)),m0=new Date(t.getFullYear(),t.getMonth()-3,1,12);
  return{theme:'night',zina:true,pray:true,name:'',gov:'القاهرة',budget:300,auto:true,
    items:{[k]:[I('مراجعة عرض العميل',{time:'09:30',scope:'work',done:true,st:'done'}),I('اجتماع الفريق',{time:'11:00',scope:'work',done:true,st:'done'}),I('مكالمة مع سارة',{time:'15:00',scope:'work'}),I('مشوار البنك',{time:'16:30'}),I('عشا عند العيلة',{time:'20:00'}),
      I('رد على إيميلات الصبح',{scope:'work',done:true,st:'done'}),I('تجميع أرقام الشهر',{scope:'work',pri:1,st:'doing',subs:[{t:'المبيعات',d:1},{t:'المصاريف',d:0}]}),I('دفع فاتورة الكهربا'),I('شراء هدية عيد ميلاد كريم')],
      [D(-1)]:[I('تجديد رخصة العربية',{pri:1}),I('غسيل السجاد',{done:true})],[D(1)]:[I('تسليم التقرير الشهري',{scope:'work',time:'12:00',pri:1}),I('تمرين',{time:'19:00',rep:'week'})],[D(2)]:[I('سهرة راس السنة مع الصحاب',{time:'21:00'})],[D(5)]:[I('ميعاد دكتور الأسنان',{time:'17:30'})]},
    habits:[h('مشي ٢٠ دقيقة',0,[0,1,3]),h('عشر صفحات قراية',1,[0,1,2,3]),h('مكالمة مع الأهل',2,[1,2]),h('نوم بدري',3,[0,2])],
    spend:{[k]:[{id:uid(),c:'مواصلات',a:45},{id:uid(),c:'قهوة',a:60}]},water:{[k]:3},mood:{[k]:1},batt:{[k]:60},sleep:{[k]:{b:'23:30',w:'06:45'}},meds:['فيتامين د','أوميجا ٣','زنك'],medsLog:{[k]:[0]},
    focus:{[D(-3)]:50,[D(-2)]:75,[D(-1)]:25,[k]:25},notes:{[k]:'أسأل ماما على مقادير المحشي\nأدوّر على سباك للمطبخ',[D(-1)]:'فكرة: نطلع الفيوم آخر الأسبوع'},
    gams:[{id:uid(),name:'جمعية الشغل',amt:1000,start:ymOf(m0),n:10,turn:6,day:30,rem:3,on:true,log:Object.fromEntries([0,1,2].map(i=>{const d=new Date(m0.getFullYear(),m0.getMonth()+i,28,12);return[ymOf(d),{a:1000,d:key(d)}]}))}],
    pot:{name:'مصيف العيلة',goal:15000,has:6000},goal:{name:'أفتح مشروعي',steps:[{t:'أختار الفكرة',d:1},{t:'أحسب التكلفة',d:1},{t:'أعمل عيّنة',d:1},{t:'أول ١٠ زباين',d:0},{t:'أفتح الصفحة',d:0}]},
    bills:[{id:uid(),n:'الكهربا',a:420,d:30,paid:{}},{id:uid(),n:'النت',a:380,d:25,paid:{[ymOf(t)]:1}},{id:uid(),n:'الغاز',a:95,d:31,paid:{}},{id:uid(),n:'المية',a:120,d:20,paid:{[ymOf(t)]:1}}],
    shop:[{id:uid(),t:'عيش بلدي'},{id:uid(),t:'جبنة قديمة',d:1},{id:uid(),t:'طماطم ٢ كيلو'}],dish:0}}
/* يكمّل أي بيانات ناقصة، ويقرا بيانات v3 زي ما هي */
function mig(s){if(!GOV[s.gov])s.gov=GOVA[s.gov]||'القاهرة';if(s.meds.some(m=>typeof m==='string')){const ids=s.meds.map(uid);s.meds=s.meds.map((n,i)=>({id:ids[i],n,q:'',t:''}));for(const k in s.medsLog)s.medsLog[k]=s.medsLog[k].map(i=>ids[i]).filter(Boolean)}
  s.sleepGoal??=8;s.foods??=[];s.plan??={};s.dates??=[];delete s.dish;return mig8(mig7(mig6(mig5(s))))}
function mig8(s){s.move??={};s.mvP??={};s.mvGoal??=150;s.care??={steps:[],log:{},rep:[]};s.body??={w:[],bp:[],su:[]};s.visits??=[];const ok=(a,f)=>(Array.isArray(a)?a:[]).filter(x=>x&&x.id!=null&&f.every(k=>/^\d{4}-\d\d-\d\d$/.test(x[k])));s.miles=ok(s.miles,['d']);s.lets=ok(s.lets,['at','to']);return lnk(s)}
/* الربط برقم ثابت بدل الاسم: درس المادة (tp.i) وملف الشغلانة (jid). لو الاسم ينفع لأكتر من واحد بيفضل بالاسم زي ما كان */
function lnk(s){for(const x of s.subj||[]){const U=new Set((x.topics||[]).map(t=>t.id));(x.topics||[]).forEach((t,i)=>{if(t.id==null){let n=`${x.id}-${i}`;while(U.has(n))n+='x';U.add(t.id=n)}})}
  const J=s.jobs||[],one=l=>l.length===1?l[0].id:undefined;for(const l of [...Object.values(s.items||{}),s.later||[]])for(const x of l){
    if(x.tp&&!x.tp.i){const i=one((s.subj?.find(q=>q.id===x.tp.s)?.topics||[]).filter(t=>t.t===x.tp.t));if(i)x.tp.i=i}
    if(x.jid){const j=J.find(j=>j.id===x.jid);if(j)x.prj=j.n;else delete x.jid}
    if(x.prj&&!x.jid){const i=one(J.filter(j=>j.n===x.prj));if(i)x.jid=i}}
  return s}
/* v7: الظروف */
function mig7(s){s.jobs??=[];s.kash??=[{id:'k0',n:'كشكولي',c:0}];if(!s.kash.length)s.kash=[{id:'k0',n:'كشكولي',c:0}];s.boards??=[];if(!s.env&&isDemo(s)){const E=(n,a,w,c)=>({id:uid(),n,a,w,c}),B=s.bills.reduce((a,b)=>a+b.a,0);s.env=[E('أكل وشرب',2600,['أكل','اكل','لحمة','فراخ','خضار','قهوة','شاي','غدا','عشا','عيش'],0),E('البيت والفواتير',Math.ceil((B+300)/100)*100,['الفواتير','البيت','ايجار','نت'],3),E('المواصلات',250,['مواصلات','بنزين','اوبر','تاكسي'],1),E('الجمعية',s.gams.filter(g=>g.on).reduce((a,g)=>a+g.amt,0)||1000,['الجمعية'],5),E('خروج ودلع',900,['خروجة','لبس','هدية','سينما'],2),E('للزمن',600,['دوا','دكتور','تصليح'],4)]}
  /* مذاكرتي: كتب، وتواريخ لأمثلة الدروس عشان المراجعات تبان */
  if(!s.books){s.books=[];if(isDemo(s)){const D=n=>key(add(noon(),n)),X={'قيود اليومية':[-4,1,-3],'ميزان المراجعة':[-1,0],'Unit 1':[-7,2,-4]};s.subj.forEach(x=>x.topics.forEach(t=>{const q=X[t.t];if(q&&t.d&&!t.at){t.at=D(q[0]);t.r=q[1];if(q[2])t.lr=D(q[2])}}));
    s.books=[{id:uid(),n:'الأيام، طه حسين',u:'p',tot:220,at:64,c:4,end:'',log:{[D(-4)]:20,[D(-2)]:14,[D(-1)]:12}},{id:uid(),n:'كورس إكسل للمحاسبين',u:'v',tot:24,at:9,c:2,end:D(14),log:{[D(-3)]:2,[D(-1)]:1}}]}}
  /* مذاكرتي: التسليمات والأسئلة والدرجات والمحاضرات */
  if(!s.hand){s.hand=[];const x=isDemo(s)&&s.subj?.find(x=>x.n==='محاسبة مالية'),y=x&&s.subj.find(x=>x.n==='إنجليزي');if(x){s.hand=[{id:uid(),n:'شيت التسويات',s:x.id,d:key(add(noon(),3))}];x.gr??={got:31,of:40,fin:60,want:85};x.lec??=[{id:uid(),k:'محاضرة',d:0,t:'10:00',p:'مدرج ٣'},{id:uid(),k:'سيكشن',d:3,t:'12:00',p:''}];if(y)y.lec??=[{id:uid(),k:'محاضرة',d:2,t:'09:00',p:''}]}}
  if(!s.qs2){s.qs2=1;for(const x of s.subj||[])if(x.qs)x.qs=x.qs.filter(q=>!['ليه بنعمل قيد عكسي أول السنة؟','إيه الفرق بين الأصل والمصروف؟'].includes(q.q))}
  s.later??=[];s.env??=[];s.envMv??={};s.v=7;if(!s.jl){s.jl=1;jStamp(s,1)}return s}
/* حاجات بتتعلّم من غير يوم (طلبات، فواتير، هدف، حصّالة، ختمة): بنكتب يومها هنا عند كل حفظ عشان الجرد يسمّعها.
   old: اللي كان متعلّم من قبل كده، يومه مش معروف فمابنخمّنش */
function jStamp(s,old){const t=key(noon()),v=old?'':t,a=(o,on)=>{if(on)o.dn??=v;else delete o.dn},diff=(o,p,l)=>{o.seen??=o[p]||0;const n=(o[p]||0)-o.seen;if(n){(o[l]??={})[t]=(o[l][t]||0)+n;if(!o[l][t])delete o[l][t]}o.seen=o[p]||0};
  s.shop?.forEach(x=>a(x,x.d));s.goal?.steps?.forEach(x=>a(x,x.d));s.hand?.forEach(x=>a(x,x.ok));s.gams?.forEach(g=>a(g,g.got));
  s.bills?.forEach(b=>{b.on??={};for(const m in b.paid)if(b.paid[m])b.on[m]??=v;for(const m in b.on)if(!b.paid[m])delete b.on[m]});if(s.pot)diff(s.pot,'has','log');if(s.rama)diff(s.rama,'juz','jl')}
/* v6: التفضيلات، ورق الملاحظات، وسجل التركيز */
function mig6(s){if(!(s.v>=6)&&isDemo(s)&&!s.pages)s.pages=[{id:uid(),t:'أفكار لمشروعي',x:'اسم سهل يتحفظ\nأسأل ٣ صحاب عن السعر\nأصوّر العيّنات',pin:1,d:key(noon())}];
  s.pages??=[];s.tlog??=[];s.waterGoal??=8;s.prefs??={};const p=s.prefs;p.off??=[];p.who??='';p.size??='full';p.cal??=[];s.v=6;return s}
/* ── أمان البيانات ──
   KG: آخر نسخة سليمة (الوقت، سطر، البيانات). KB: اللي اتلف زي ما هو (وصف، سطر، البيانات)، ومابيتمسحش غير لما صاحبه يقول */
const KG=K+'.gd',KB=K+'.bad';let KGt=0,BAD=null,noSv=false;
/* يكمّل الخانات اللي ناقصة أو نوعها غلط من غير ما يلمس السليم، ويرجّع true لو لقى حاجة بايظة */
function heal(s){let bad=false;const ty=v=>Array.isArray(v)?'a':v&&typeof v==='object'?'o':'',cp=d=>JSON.parse(JSON.stringify(d)),
    fx=(o,D,must)=>{for(const k in D){if(ty(o[k])===ty(D[k])||(o[k]==null&&!must))continue;o[k]=cp(D[k]);bad=true}};
  fx(s,{items:{},habits:[],spend:{},water:{},mood:{},batt:{},sleep:{},meds:[],medsLog:{},focus:{},notes:{},gams:[],bills:[],shop:[],pot:{name:'هدفي',goal:1000,has:0},goal:{name:'هدفي الجديد',steps:[]}},true);
  fx(s,{income:[],subj:[],study:{},rama:{on:'auto',adj:0,fast:{},juz:0,inv:[]},debts:[],noqta:[],duty:[],weekNote:{}},s.v>=5);
  fx(s,{pages:[],tlog:[],prefs:{}},s.v>=6);fx(s,{jobs:[],kash:[],boards:[],books:[],hand:[],later:[],env:[],envMv:{},foods:[],plan:{},dates:[]},s.v>=7);
  fx(s,{move:{},mvP:{},care:{steps:[],log:{},rep:[]},body:{w:[],bp:[],su:[]},visits:[],miles:[],lets:[],pots:[]});
  fx(s.goal,{steps:[]},true);if(s.rama)fx(s.rama,{fast:{},inv:[]},true);if(s.care)fx(s.care,{steps:[],log:{},rep:[]},true);if(s.body)fx(s.body,{w:[],bp:[],su:[]},true);
  const only=(o,k,str)=>{const n=o[k].filter(x=>ty(x)==='o'||(str&&typeof x==='string'));if(n.length!==o[k].length){o[k]=n;bad=true}};
  for(const k of ['habits','meds','gams','bills','shop','income','subj','debts','noqta','duty','pages','jobs','kash','boards','books','hand','later','env','dates','visits','miles','lets','pots','foods'])if(s[k])only(s,k,k==='meds');
  for(const m of ['items','spend','move'])for(const k in s[m]||{})if(ty(s[m][k])!=='a'){if(s[m][k]!=null)bad=true;delete s[m][k]}else only(s[m],k);
  for(const [k,D] of [['habits',{days:{}}],['bills',{paid:{}}],['gams',{log:{}}],['subj',{topics:[]}],['debts',{paid:[]}],['boards',{it:[]}],['books',{log:{}}]])(s[k]||[]).forEach(x=>fx(x,D,true));
  return bad}
function kpBad(r,k,ga){KGt=Date.now();BAD={at:Date.now(),k,ga,r};const v=JSON.stringify({at:BAD.at,k,ga})+'\n'+r;try{localStorage.setItem(KB,v);return}catch{}
  /* المساحة مش مكفية الاتنين: التالف بيتنقل مكان الأصلي، ولو مانفعش الحفظ بيقف عشان مايتكتبش فوقه */
  try{localStorage.removeItem(K);localStorage.setItem(KB,v)}catch{noSv=true;try{localStorage.setItem(K,r)}catch{}}}
/* القفل والسلة بيتنقلوا مع البيانات، والصور بتتنسخ أول ما قاعدة الصور تتفتح (notes.js) */
function cp7(o){try{localStorage.setItem(K,JSON.stringify(o));for(const x of ['.lk','.tr']){const v=localStorage.getItem(K7+x);if(v)localStorage.setItem(K+x,v)}localStorage.setItem(K+'.mc','1')}catch{}}
function ldS(){const rd=r=>{const o=JSON.parse(r);if(!o||typeof o!=='object'||Array.isArray(o))throw 0;const b=heal(o);return[mig(o),b]},get=k=>{try{return localStorage.getItem(k)}catch{return null}},raw=get(K);
  const g=raw?get(KG):null,i=g?g.indexOf('\n'):-1;
  /* خانة ناقصة أو بايظة بتتاخد من النسخة السليمة لو فيها */
  if(raw)try{let[o,b]=rd(raw);if(b){if(i>0)try{const D=JSON.parse(raw),G=JSON.parse(g.slice(i+1)),ty=v=>Array.isArray(v)?'a':v&&typeof v==='object'?'o':'';for(const k in G)if(ty(G[k])&&ty(D[k])!==ty(G[k]))D[k]=G[k];o=rd(JSON.stringify(D))[0]}catch{}kpBad(raw,'p')}return o}catch{}
  if(i>0)try{const[o]=rd(g.slice(i+1));kpBad(raw,'g',+g.slice(0,i));return o}catch{}
  /* أول مرة: بياخد نسخة من v7 من غير ما يلمسها. gd: آخر نسخة سليمة عندها لو الأساسية تالفة */
  for(const k of [K7,K7+'.gd','yawmy.v6','yawmy.v5','yawmy.v4','yawmy.v3']){let r=get(k);if(r&&k===K7+'.gd')r=r.slice(r.indexOf('\n')+1);if(r)try{const[o]=rd(r);if(raw)kpBad(raw,'o');else if(k.startsWith(K7))cp7(o);return o}catch{}}
  const o=mig(seed());if(raw){kpBad(raw,'n');o.prefs.done=1}return o}
S=ldS();
const kpGood=j=>{if(j.length>15e5)return;KGt=Date.now();try{localStorage.setItem(KG,KGt+'\n'+j)}catch{}};
/* ── أكتر من تاب ──
   BASE: آخر حاجة التاب ده قراها أو كتبها. لو المحفوظ غيرها يبقى تاب تاني كتب، فبندمج الاتنين قبل ما نحفظ. BJ: نفسها بعد التجهيز، وهي الأصل في الدمج */
let BASE=null,BJ='',PND=0;const own=()=>{BASE=localStorage.getItem(K)};
function pull(r){try{const t=JSON.parse(r);if(heal(t))return false;const j=JSON.stringify(mig(t));merge3(JSON.parse(BJ),S,t);BASE=r;BJ=j;lnk(S);return true}catch{return false}}
/* النافذة المفتوحة مابتتلمسش: الرسم بيستنى لما تتقفل */
function pullUI(){if(!PND||document.querySelector('dialog[open]'))return;PND=0;const r=localStorage.getItem(K);if(r&&r!==BASE)pull(r);render()}
const save=()=>{jStamp(S);const cur=localStorage.getItem(K);if(cur&&cur!==BASE&&pull(cur)){PND=1;setTimeout(pullUI)}const j=JSON.stringify(S),no=()=>toast('المتصفح مش سامح بالحفظ، نزّل نسخة احتياطية من تحت');if(noSv)return no();try{localStorage.setItem(K,j)}catch{try{localStorage.removeItem(KG);localStorage.setItem(K,j)}catch{return no()}}BASE=BJ=j;if(Date.now()-KGt>36e5)kpGood(j)};
if(BAD&&!noSv)try{localStorage.setItem(K,JSON.stringify(S))}catch{}
own();BJ=JSON.stringify(S);
const money3=n=>S.prefs?.hm?'•••':Number(n).toLocaleString('ar-EG');
const items=(k=key(day))=>S.items[k]??=[];
const loc=id=>{for(const k in S.items){const x=S.items[k].find(i=>i.id===id);if(x)return{k,x}}};
/* الإجازات والمواسم */
const hc={};function holiday(d){const k=key(d);if(k in hc)return hc[k];const md=k.slice(5),F={'01-07':'عيد الميلاد المجيد','01-25':'٢٥ يناير','04-25':'عيد تحرير سيناء','05-01':'عيد العمال','06-30':'٣٠ يونيو','07-23':'ثورة يوليو','10-06':'نصر أكتوبر'};
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}).formatToParts(d).map(x=>[x.type,x.value]));
  const H={'1/1':'راس السنة الهجرية','3/12':'المولد النبوي','9/1':'أول رمضان','10/1':'عيد الفطر','12/9':'وقفة عرفات','12/10':'عيد الأضحى'};
  const y=d.getFullYear(),A=y%4,B=y%7,C=y%19,e=(19*C+15)%30,g=(2*A+4*B-e+34)%7,mo=Math.floor((e+g+114)/31),da=(e+g+114)%31+1,sham=key(add(new Date(y,mo-1,da,12),14));
  return hc[k]=H[p.month+'/'+p.day]||(k===sham?'شم النسيم':F[md])||''}

/* ── مواقيت القاهرة (طريقة الهيئة المصرية ١٩٫٥/١٧٫٥) ── */
function prayers(d){const R=Math.PI/180,[lat,lng]=GOV[S.gov]||GOV['القاهرة'],s=x=>Math.sin(x*R),c=x=>Math.cos(x*R);
  const u=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12);
  const tz=(+new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'numeric',hourCycle:'h23'}).format(u))-12;
  const D=(u-Date.UTC(2000,0,1,12))/864e5,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*s(g)+.02*s(2*g),e=23.439-.00000036*D;
  let ra=Math.atan2(c(e)*s(L),c(L))/R/15;const dec=Math.asin(s(e)*s(L))/R;let eq=((q/15-ra)%24+24)%24;if(eq>12)eq-=24;
  const n=12+tz-lng/15-eq,T=a=>Math.acos((-s(a)-s(dec)*s(lat))/(c(dec)*c(lat)))/R/15,asr=-Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*R)))/R;
  return[['الفجر',n-T(19.5)],['الضهر',n],['العصر',n+T(asr)],['المغرب',n+T(.833)],['العشا',n+T(17.5)]].map(([a,x])=>{const m=Math.round(x*60);return[a,`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`]})}
const SAY=['اللي يعوزه البيت يحرم على الجامع','القرش الأبيض ينفع في اليوم الأسود','امشي سنة ولا تعدّي قنا','اللي أوله شرط آخره نور','العجلة من الشيطان','كل تأخيرة وفيها خيرة','على قد لحافك مد رجليك','الشاطرة تغزل برجل حمار','إن كبر ابنك خاويه','اسأل مجرّب ولا تسأل طبيب','الصبر مفتاح الفرج','ابن الوز عوّام','اللي اتلسع من الشوربة ينفخ في الزبادي','الجار قبل الدار'];
const nowM=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()}, isToday=()=>key(day)===key(noon());


/* ── النتيجة ── */
function leaf(el,d){const p=prayers(d),live=key(d)===key(noon()),nx=live?p.findIndex(x=>mins(x[1])>nowM()):-1;
  el.classList.toggle('fri',d.getDay()===5);
  el.innerHTML=`<div class="m"><span>${fmt(d,{month:'long'})}</span><span>${live?'النهاردة':''}</span><span>${ar(d.getFullYear())}</span></div><div class="dname">${fmt(d,{weekday:'long'})}</div><div class="big">${ar(d.getDate())}</div><div class="alt"><span>${cal(d,'islamic-umalqura')}</span><span>${cal(d,'coptic')}</span></div><div class="pray num">${p.map((x,i)=>`<span class="${i===nx?'next':''}">${x[0]}<b>${clock(x[1]).slice(0,-2)}</b></span>`).join('')}</div><q>${SAY[Math.floor(d/864e5)%SAY.length]}</q>`}
function setDay(d){day=d;render()}
/* الشهر أو الأسبوع الجديد بيدخل من ناحيته: الجاي من الشمال */
function slideX(el,n){if(!calm.matches)el.animate([{transform:`translateX(${n>0?-32:32}px)`,opacity:0},{transform:'none',opacity:1}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'})}
const top_=$('#top');
function tear(dir=-1,stamp=''){const g=top_.cloneNode(true);g.removeAttribute('id');g.removeAttribute('aria-live');g.classList.remove('drag');g.classList.add('ghost','torn');const from=getComputedStyle(top_).transform;
  top_.parentNode.append(g);top_.style.transition='none';top_.style.transform='';top_.classList.remove('torn','drag');setDay(add(day,1));top_.offsetWidth;top_.style.transition='';
  const btn=from==='none',hold=stamp?750:0;if(stamp)seal(g,stamp);setTimeout(()=>{swing(dir);startle()},hold);
  const a=calm.matches?g.animate({opacity:[1,0]},{duration:200,delay:hold}):g.animate([{transform:btn?'translate(0,0) rotate(0)':from},...(btn?[{transform:`translate(${dir*10}px,14px) rotate(${dir*4}deg)`,offset:.2}]:[]),{transform:`translate(${dir*Math.max(innerWidth,700)}px,${innerHeight*.55}px) rotate(${dir*34}deg)`}],{duration:btn?900:750,delay:hold,easing:'cubic-bezier(.32,.72,0,1)'});
  a.onfinish=()=>g.remove();setTimeout(()=>g.remove(),1050+hold)}
function drag(el,{start,move,end}){let p;
  el.addEventListener('pointerdown',e=>{if(e.button||p)return;const m=new DOMMatrix(getComputedStyle(el).transform);p={id:e.pointerId,x:e.clientX,y:e.clientY,bx:m.e,by:m.f,on:false,lt:0,vx:0}});
  el.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!p.on){if(Math.hypot(dx,dy)<8)return;p.on=true;el.setPointerCapture(p.id);el.classList.add('drag');start?.()}
    const n=performance.now();if(e.movementX)p.vx=(e.clientX-(p.lx??p.x))/Math.max(n-(p.lt||n-16),8);p.lt=n;p.lx=e.clientX;p.dx=p.bx+dx;p.dy=p.by+dy;move(p.dx,p.dy)});
  const up=e=>{if(!p||e.pointerId!==p.id)return;const q=p;p=null;if(!q.on)return;el.classList.remove('drag');const c=e.type==='pointercancel';
    const eat=x=>{x.stopPropagation();x.preventDefault()};el.addEventListener('click',eat,true);setTimeout(()=>el.removeEventListener('click',eat,true),50);
    end(q.dx,q.dy,c||performance.now()-q.lt>50?0:q.vx,c)};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
drag(top_,{start:()=>top_.classList.add('torn'),move:(x,y)=>top_.style.transform=`translate(${x}px,${Math.max(y,-12)}px) rotate(${x/18}deg)`,
  end:(x,y,v,c)=>{const back=v&&Math.sign(v)!==Math.sign(x)&&Math.abs(v)>.2,far=Math.hypot(x,Math.max(y,0))>130;
    if(!c&&!back&&(far||Math.abs(v)>.5))tear(Math.sign(x)||-1);else{top_.style.transform='';top_.classList.remove('torn')}}});
$('#tear').onclick=()=>tear();
$('#prev').onclick=()=>{setDay(add(day,-1));if(!calm.matches)top_.animate([{transform:'translateY(36px) rotate(3deg)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:'cubic-bezier(.23,1,.32,1)'})};


$('#week').onclick=e=>{const b=e.target.closest('button');if(b)setDay(add(satOf(day),+b.dataset.k))};

function train(){const el=$('.train');if(!el)return;el.hidden=!isToday();el.style.display=isToday()?'':'none';const l=items().filter(x=>x.time).map(x=>mins(x.time)).sort((a,b)=>a-b),n=l.length,m=nowM();
  const sm=innerWidth<=820;let p=m<=l[0]?(sm?-.02:.2):n-(sm?-.02:.2);for(let i=0;i<n-1;i++)if(m>l[i]&&m<=l[i+1])p=i+.5+(m-l[i])/(l[i+1]-l[i]);el.style.setProperty('--p',p/n*100+'%')}
function sums(){hero();const l=items(),a=l.filter(x=>x.time),b=l.filter(x=>!x.time),d=x=>x.filter(i=>i.done).length;
  const nx=isToday()&&a.filter(x=>!x.done&&mins(x.time)>=nowM()).sort((p,q)=>mins(p.time)-mins(q.time))[0];
  $('#metroSum').textContent=nx?`المحطة الجاية: ${nx.title}، ${clock(nx.time)}`:a.length?`${ar(d(a))} من ${ar(a.length)} خلصوا`:'';
  $('#taskSum').textContent=b.length?(d(b)===b.length?'خلّصت كله، الله ينوّر':`${ar(d(b))} من ${ar(b.length)} خلصوا`):''}

function later(id){const s=JSON.stringify(S),l=items(),i=l.findIndex(x=>x.id===id);if(i<0)return;const[x]=l.splice(i,1);x.mv=(x.mv||0)+1;items(key(add(day,1))).push(x);save();render();toast('اتنقلت لليوم اللي بعده',s)}

/* ── بلاط العادات ── */
const M=['<rect width="40" height="40" fill="#F5B01C"/><path d="M20 0L40 20 20 40 0 20z" fill="#0E5344"/><path d="M20 9L31 20 20 31 9 20z" fill="#FDFEFA"/><circle cx="20" cy="20" r="4.500" fill="#C41F2B"/>',
 '<rect width="40" height="40" fill="#FDFEFA"/><path d="M0 0h14A14 14 0 0 1 0 14zM40 0v14A14 14 0 0 1 26 0zM40 40H26A14 14 0 0 1 40 26zM0 40V26A14 14 0 0 1 14 40z" fill="#C41F2B"/><path d="M12 12h16v16H12z" fill="#17233F"/><path d="M12 12h16v16H12z" fill="#17233F" transform="rotate(45 20 20)"/><circle cx="20" cy="20" r="5" fill="#F5B01C"/>',
 '<rect width="40" height="40" fill="#2F7FA8"/><path d="M0 0Q20 2 20 20 2 20 0 0zM40 0Q38 20 20 20 20 2 40 0zM40 40Q20 38 20 20 38 20 40 40zM0 40Q2 20 20 20 20 38 0 40z" fill="#FDFEFA"/><circle cx="20" cy="20" r="4" fill="#F5B01C"/>',
 '<rect width="40" height="40" fill="#17233F"/><path d="M0 0L20 8 40 0 32 20 40 40 20 32 0 40 8 20z" fill="#8FCBC0"/><path d="M20 12L28 20 20 28 12 20z" fill="#C41F2B"/>'];
function habits(){const w=satOf(day),t=key(noon());
  $('#hb').innerHTML='<span class="corner"></span>'+[...Array(7)].map((_,i)=>{const d=add(w,i);return`<span class="d ${key(d)===key(day)?'cur':''}">${fmt(d,{weekday:'long'}).replace('ال','')}</span>`}).join('')+
  S.habits.map((h,j)=>`<button class="n" data-e="${j}" title="عدّل العادة">${esc(h.name)}<small></small></button>`+[...Array(7)].map((_,i)=>{const d=add(w,i),k=key(d);return`<button class="tile ${hbOn(h,k)?'':'off'}" data-h="${j}" data-k="${k}" ${k>t?'disabled':''} aria-pressed="${!!h.days[k]}" aria-label="${esc(h.name)}، ${fmt(d,{weekday:'long'})}"><svg viewBox="0 0 40 40" aria-hidden="true">${M[h.m]}</svg></button>`}).join('')).join('');habSum()}
function habSum(){hero();const w=satOf(day),ks=[...Array(7)].map((_,i)=>key(add(w,i)));let all=0;
  document.querySelectorAll('#hb .n small').forEach((s,j)=>{const c=ks.filter(k=>S.habits[j].days[k]).length;all+=c;const g=ks.filter(k=>hbOn(S.habits[j],k)||S.habits[j].days[k]).length;s.textContent=c===g?'الأسبوع كامل':`${ar(c)} من ${ar(g)}`});
  $('#habSum').textContent=`ركّبت ${ar(all)} بلاطة من ${ar(ks.reduce((a,k)=>a+hbN(k),0))} الأسبوع ده`}
$('#hb').onclick=e=>{const b=e.target.closest('.tile');if(!b)return;const h=S.habits[b.dataset.h].days,k=b.dataset.k;h[k]?delete h[k]:h[k]=1;b.setAttribute('aria-pressed',!!h[k]);save();habSum()};

/* ── المصروف ── */
function money(){const l=S.spend[key(day)]??=[],s=l.reduce((a,x)=>a+x.a,0),A=isToday()?hmSafe():0,B=A?A.cap:S.budget,r=Math.round((B-s)*100)/100;
  $('#h5').textContent=isToday()?'مصروف النهاردة':'مصروف اليوم';$('#budget').textContent=A&&A.mon?`نصيب النهاردة ${money3(B)} جنيه`:`الميزانية ${money3(B)} جنيه`;$('#money').classList.toggle('over',r<0);
  $('#left').innerHTML=`${money3(Math.abs(r))} <small>${r<0?A&&A.mon?'جنيه زيادة عن نصيب النهاردة':'جنيه زيادة عن الميزانية':'جنيه فاضلين'}</small>`;$('#bar').style.transform=`scaleX(${B>0?Math.min(1,s/B):+(s>0)})`;
  $('#spent').innerHTML=l.slice(-4).reverse().map(x=>`<li>${esc(x.c)}<b class="num">${S.prefs.hm?'•••':ar(x.a)} جنيه</b><button data-id="${x.id}" aria-label="امسح ${esc(x.c)}">×</button></li>`).join('')}
const latin=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function spend(c,a,k=key(day)){(S.spend[k]??=[]).push({id:uid(),c,a});save();money()}
$('.pay').onclick=e=>{const c=e.target.dataset.cat;if(!c)return;const a=num($('#amt').value);if(!(a>0)){$('#amt').focus();return toast('اكتب المبلغ الأول، وبعدها اختار اتصرف في إيه')}spend(c,a);$('#amt').value=''};
$('#spent').onclick=e=>{const id=e.target.dataset.id;if(!id)return;const s=JSON.stringify(S),k=key(day);S.spend[k]=S.spend[k].filter(x=>x.id!==id);save();money();toast('اتمسح من المصروف',s)};

/* ── تقفيل اليوم ── */
$('#close').onclick=()=>{const l=items(),r=l.filter(x=>!x.done),sp=(S.spend[key(day)]||[]).reduce((a,x)=>a+x.a,0);
  $('#dsum').textContent=`خلّصت ${ar(l.length-r.length)} من ${ar(l.length)}، وصرفت ${S.prefs.hm?'•••':ar(sp)} جنيه، وركّزت ${ar(S.focus[key(day)]||0)} دقيقة.`+(r.length?' علّم على اللي يتنقل لبكرة:':' مفيش حاجة متعلقة، نام مرتاح.');
  $('#dlist').innerHTML=r.map(x=>`<div class="lo"><input type="checkbox" id="l${x.id}" value="${x.id}" checked><label for="l${x.id}">${esc(x.title)}</label></div>`).join('');$('#dlg').returnValue='';$('#dlg').showModal()};
$('#dlg').onclose=()=>{if($('#dlg').returnValue!=='ok')return;const s=JSON.stringify(S),d=day,mv=new Set([...document.querySelectorAll('#dlist input:checked')].map(i=>i.value)),k=key(day),out=items().filter(x=>mv.has(x.id));
  S.items[k]=items().filter(x=>!mv.has(x.id));items(key(add(day,1))).push(...out);save();tear(-1,out.length?'بكرة أحلى':'عاش يا بطل');toast('اليوم اتقفل',s,d)};

let tt;/* snap: الحالة قبل الحركة. «رجّعها» بتعكس الحركة دي بس، واللي اتكتب بعدها بيفضل. keep: الحاجات اللي راحت ماتدخلش السلة */
function toast(msg,snap,back,keep){if(snap&&!keep)trAdd(snap);const now=snap?JSON.stringify(S):'';const t=$('#toast'),b=t.querySelector('button');t.firstElementChild.textContent=msg;b.hidden=!snap;b.onclick=()=>{const X=[];merge3(JSON.parse(now),S,JSON.parse(snap),X);if(X.length)trIn(X);save();if(back)day=back;render();t.classList.remove('show')};t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),5000)}

/* ═════════ الصفحة الرئيسية ═════════ */
const press=(b,v)=>b.setAttribute('aria-pressed',!!v), seg=(id,l,cur)=>$(id).innerHTML=l.map(([v,t])=>`<button data-v="${v}" aria-pressed="${v===cur}">${t}</button>`).join('');
const nMin=n=>`${ar(n)} ${n>=3&&n<=10?'دقايق':'دقيقة'}`, nDay=n=>n===1?'يوم':n===2?'يومين':`${ar(n)} ${n<=10?'أيام':'يوم'}`, nTask=n=>n===0?'مفيش مهام':n===1?'مهمة واحدة':n===2?'مهمتين':`${ar(n)} ${n<=10?'مهام':'مهمة'}`;
const CARDS=['today','health','home','notes'];
const all=()=>Object.entries(S.items).flatMap(([k,l])=>l.map(x=>({k,x}))).sort((a,b)=>a.k.localeCompare(b.k)||(a.x.time||'99').localeCompare(b.x.time||'99'));

/* ── التنقل ── */
const SUBS={today:[['today','النهاردة'],['tasks','المهام'],['calendar','التقويم'],['work','الشغل'],['timer','المؤقّت']],home:[['home','البيت']]}, ALLP=()=>Object.values(SUBS).flat().map(x=>x[0]);
/* كل صفحة جديدة بتسجّل نفسها هنا: VIEWS للصفحات، وDRAW للكروت */
const VIEWS={tasks:()=>vTasks(),calendar:()=>vCal(),work:()=>vWork(),timer:()=>vTimer()}, DRAW=[];
function go(){const h=location.hash.slice(1).split('/')[0];V=[...ALLP(),...CARDS].includes(h)?h:'today';document.body.dataset.v=V;nav();
  $('#cards').hidden=!CARDS.includes(V);document.querySelectorAll('[data-in]').forEach(c=>c.hidden=!c.dataset.in.split(' ').includes(V));
  Object.keys(VIEWS).forEach(v=>$('#v-'+v).hidden=v!==V);render();scrollTo(0,0)}
addEventListener('hashchange',go);

function render(){const t=noon(),w=satOf(day);paint();
  $('#year').textContent='نتيجة '+ar(day.getFullYear());leaf(top_,day);leaf($('#under'),add(day,1));calHint();$('#prev').textContent=isToday()?'امبارح':'اللي قبله';$('#subDate').textContent=fmt(t,{weekday:'long',day:'numeric',month:'long'});
  $('#week').innerHTML=[...Array(7)].map((_,i)=>{const d=add(w,i),k=key(d);return`<button class="press ${d.getDay()===5?'fri':''} ${k===key(t)?'today':''}" data-k="${i}" ${k===key(day)?'aria-current="date"':''}>${fmt(d,{weekday:'long'})}<b>${ar(d.getDate())}</b></button>`}).join('');
  metro();tasks();habits();money();water();mood();batt();sleep();meds();gam();pot();goal();wkChart();bills();shop();cook();occ();note();tea();bell();me();dbar();arrange();DRAW.forEach(f=>f());VIEWS[V]?.()}
$('#wPrev').onclick=()=>setDay(add(day,-7));$('#wNext').onclick=()=>setDay(add(day,7));

/* ── المتابعات ── */
function note(){const k=key(day);if(document.activeElement!==$('#note'))$('#note').value=S.notes[k]||'';$('#h8').textContent='كشكول '+(isToday()?'النهاردة':fmt(day,{weekday:'long',day:'numeric',month:'long'}));noteSum();$('#arc').innerHTML=Object.keys(S.notes).filter(x=>x!==k&&S.notes[x].trim()).sort().reverse().map(x=>`<button data-k="${x}"><b>${fmt(dk(x),{weekday:'long',day:'numeric',month:'long'})}</b>${esc(S.notes[x].split('\n')[0])}</button>`).join('')||'<p class="empty">الصفحات اللي هتكتبها هتتجمع هنا.</p>'}
const noteSum=()=>{const n=$('#note').value.split('\n').filter(x=>x.trim()).length;$('#noteSum').textContent=n?n===1?'سطر واحد':n===2?'سطرين':`${ar(n)} ${n<=10?'سطور':'سطر'}`:''};
$('#note').oninput=e=>{S.notes[key(day)]=e.target.value;save();noteSum()};$('#arc').onclick=e=>{const b=e.target.closest('button');if(b)setDay(dk(b.dataset.k)),scrollTo(0,0)};

/* ── البيت ── */
const due=b=>{const t=noon(),l=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();return Math.min(b.d,l)-t.getDate()};
function billSum(){const m=ymOf(noon()),r=S.bills.filter(b=>!b.paid[m]).reduce((a,b)=>a+b.a,0);$('#billSum').textContent=r?`باقي ${S.prefs.hm?'•••':ar(r)} جنيه`:'كله مدفوع'}
function shop(){if(V==='home')return shopHome();$('#shop').innerHTML=S.shop.map(x=>`<li><button class="chk" data-id="${x.id}" aria-pressed="${!!x.d}"><span class="box">${CHECK}</span><span class="lbl">${esc(x.t)}</span></button><button class="mv" data-del="${x.id}" aria-label="امسح ${esc(x.t)}">×</button></li>`).join('')||'<li class="empty">البيت مش ناقصه حاجة.</li>';shopSum()}
const shopSum=()=>{const n=S.shop.filter(x=>!x.d).length;const p=V==='home'?S.shop.filter(x=>!x.d).reduce((a,x)=>a+shP(x),0):0;$('#shopSum').textContent=n?`ناقص ${ar(n)}${p?`، حوالي ${EGP(p)}`:''}`:''};
$('#shop').onclick=e=>{const pr=e.target.dataset.pr;if(pr)return shopPr(S.shop.find(i=>i.id===pr));const c=e.target.closest('.chk'),d=e.target.dataset.del;if(c){const x=S.shop.find(i=>i.id===c.dataset.id);x.d=!x.d;press(c,x.d);save();shopSum()}else if(d){const s=JSON.stringify(S),z=S.shop.find(i=>i.id===d);if(z?.dn)(S.bought??=[]).push({t:z.t,dn:z.dn});S.shop=S.shop.filter(i=>i.id!==d);save();shop();toast('اتمسح من الطلبات',s)}};
$('#addShop').onsubmit=e=>{e.preventDefault();const v=$('#sn').value.trim();if(!v)return $('#sn').focus();S.shop.push({id:uid(),t:v});$('#sn').value='';save();shop()};
$('#wa').onclick=async()=>{const l=S.shop.filter(x=>!x.d);if(!l.length)return toast('مفيش طلبات ناقصة');try{await navigator.clipboard.writeText('طلبات البيت:\n'+l.map(x=>'- '+x.t).join('\n'));toast('اتنسخت، افتح واتساب والزقها')}catch{toast('المتصفح منع النسخ، جرّب من متصفح تاني')}};

/* ── المؤقت ── */
const PRE=[['شفطة',10,5],['خمسينة',25,5],['كوباية',50,10],['براد',90,20],['على مزاجك',40,10]];let T={brew:0,mode:'focus',pre:1,phase:'work',n:0,end:0,left:1500,task:'',iv:0};
const wrkM=()=>PRE[T.pre][1]+(T.add||0), rstM=()=>{const r=PRE[T.pre][2];return T.n&&T.n%4===0?Math.max(r,Math.min(30,r*3)):r}, tot=()=>T.mode==='stop'?0:T.mode==='down'?((T.dm||10)+(T.add||0))*60:T.phase==='work'?wrkM()*60:(rstM()+(T.add||0))*60, cur=()=>T.mode==='stop'?(T.end?Math.floor((Date.now()-T.end)/1000):T.left):T.end?Math.max(0,Math.ceil((T.end-Date.now())/1000)):T.left;
function setT(o){tmPart();clearInterval(T.iv);Object.assign(T,{end:0,iv:0,brew:0,add:0},o);T.left=tot();tmSave();tea();if(V==='timer')vTimer()}
let AC,amb;const ctx=()=>{AC??=new (window.AudioContext||window.webkitAudioContext)();AC.resume();return AC};
function beep(){try{const a=ctx();[660,880].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.28;o.frequency.value=f;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g).connect(a.destination);o.start(t);o.stop(t+1)})}catch{}}
const SND=['من غير','بحر إسكندرية','مروحة السقف','مطر على الشباك','قهوة بلدي'];let sn=0,tink;
function sound(i){amb?.forEach(n=>n.stop());amb=null;clearTimeout(tink);sn=i;if(!i)return;const a=ctx(),b=a.createBuffer(1,a.sampleRate*4,a.sampleRate),d=b.getChannelData(0);let z=0;for(let j=0;j<d.length;j++){const w=Math.random()*2-1;z=(z+.02*w)/1.02;d[j]=i===3?w*.25:z*3.2}
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),o=a.createOscillator(),og=a.createGain();s.buffer=b;s.loop=true;f.type=i===3?'highpass':i===4?'bandpass':'lowpass';f.frequency.value=[0,650,260,1800,420][i];g.gain.value=[0,.35,.6,.22,.4][i];o.frequency.value=[0,.11,3.2,.05,.3][i];og.gain.value=[0,.25,.18,.04,.12][i];o.connect(og).connect(g.gain);s.connect(f).connect(g).connect(a.destination);s.start();o.start();amb=[s,o];if(i===4)tinks()}
/* رنّة المعلقة في الكوباية */
function tinks(){tink=setTimeout(()=>{if(sn!==4)return;const a=ctx();[0,.13,.27].forEach((d,j)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+d;o.frequency.value=2300+j*260;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0005,t+.25);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.3)});tinks()},5000+Math.random()*9000)}

/* ── المهام ── */
let F='today',SC='all',sel='';const REP={'':'مرة واحدة',day:'كل يوم',work:'أيام الشغل (الأحد للخميس)',week:'كل أسبوع',days:'أيام معينة',month:'كل شهر'};
const when=k=>{const n=Math.round((dk(k)-noon())/864e5);return n===0?'النهاردة':n===1?'بكرة':n===-1?'امبارح':fmt(dk(k),{weekday:'long',day:'numeric',month:'long'})};
const refresh=()=>{save();render()};

/* ── التنبيهات والبحث والحساب ── */
function me(){}
const PG=()=>Object.entries(PNAME).map(([h,t])=>[t,h]),nz=s=>s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ً-ْ]/g,'');
function find(){const q=nz($('#fq').value.trim()),R=[...PG().map(([t,h])=>[t,'صفحة',()=>location.hash=h]),...(q?all().map(({k,x})=>[x.title,when(k),()=>{sel=x.id;F='all';SC='all';V==='tasks'?vTasks():location.hash='tasks'}]):[]),...(q?S.later.map(x=>[x.title,'مهمة في «بعدين»',()=>{F='later';SC='all';V==='tasks'?vTasks():location.hash='tasks'}]):[]),...(q?Object.entries(S.notes).map(([k,n])=>[n.replace(/\n/g,'، '),'ملاحظة '+when(k),()=>{day=dk(k);V==='notes'?render():location.hash='notes'}]):[]),...(q?[...S.pages.map(p=>[`${p.t}، ${p.x.replace(/\n/g,'، ')}`,'ورقة',()=>npSheet(p)]),...S.subj.map(x=>[x.n,'مادة',()=>location.hash='study']),...S.books.map(b=>[`${b.n} ${b.by||''}`,b.u==='p'?'كتاب':'كورس',()=>lbGo(b)]),...S.debts.map(x=>[`${x.who} ${x.note||''}`,'ليك وعليك',()=>location.hash='people']),...S.noqta.map(x=>[`${x.who} ${x.occ||''}`,'نقوط',()=>location.hash='people']),...S.duty.map(x=>[x.who,'واجب',()=>location.hash='people']),...S.shop.map(x=>[x.t,'طلبات البيت',()=>location.hash='home']),...S.bills.map(x=>[`فاتورة ${x.n}`,'فواتير',()=>location.hash='home'])]:[])].filter(r=>nz(r[0]).includes(q)).slice(0,8);
  $('#fr').innerHTML=R.map((r,i)=>`<li><button data-i="${i}">${esc(r[0].slice(0,60))}<small>${r[1]}</small></button></li>`).join('')||'<li class="empty">مفيش نتيجة بالكلمة دي.</li>';$('#fr').onclick=e=>{const b=e.target.closest('button');if(b){$('#find').close();R[b.dataset.i][2]()}}}
$('#bSearch').onclick=()=>{$('#fq').value='';find();$('#find').showModal()};$('#fq').oninput=find;$('#fq').onkeydown=e=>{if(e.key==='Enter')$('#fr button')?.click()};$('#find').onclick=e=>{if(e.target===$('#find'))$('#find').close()};
const openAdd=()=>{$('#dock').classList.add('open');$('#q').focus()};$('#bNew').onclick=openAdd;$('#mplus').onclick=()=>$('#dock').classList.contains('open')?$('#dock').classList.remove('open'):openAdd();
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openAdd()}});
/* المايك في fadfada.js: بيفتح فضفض ويسمع */
document.querySelectorAll('[data-soon]').forEach(b=>b.onclick=()=>toast(b.dataset.soon+' هتتعمل بعد اعتماد التصميم'));
function paint(){look();if(S.prefs.auto)S.theme=thMq.matches?'night':'day';document.documentElement.dataset.theme=S.theme;document.querySelector('meta[name=theme-color]').content=S.theme==='night'?'#08111A':'#A9D3EC';document.body.classList.toggle('nozina',!zinaOn());document.body.classList.toggle('noPray',!S.pray);}
$('#theme').onclick=()=>{S.prefs.auto=false;S.theme=S.theme==='night'?'day':'night';paint();save();V==='me'&&pfDraw()};
