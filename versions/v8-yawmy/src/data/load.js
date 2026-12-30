/* ── أمان البيانات ──
   good: آخر نسخة سليمة (الوقت، سطر، البيانات). bad: اللي اتلف زي ما هو (وصف، سطر، البيانات)، ومابيتمسحش غير لما صاحبه يقول */
let KGt=0,BAD=null,noSv=false;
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
function kpBad(r,k,ga){KGt=Date.now();BAD={at:Date.now(),k,ga,r};const v=JSON.stringify({at:BAD.at,k,ga})+'\n'+r;try{store.set('bad',v);return}catch{}
  /* المساحة مش مكفية الاتنين: التالف بيتنقل مكان الأصلي، ولو مانفعش الحفظ بيقف عشان مايتكتبش فوقه */
  try{store.drop('main');store.set('bad',v)}catch{noSv=true;try{store.set('main',r)}catch{}}}
/* القفل والسلة بيتنقلوا مع البيانات، والصور بتتنسخ أول ما قاعدة الصور تتفتح (notes.js) */
function cp7(o){try{store.set('main',JSON.stringify(o));for(const n of ['lock','trash']){const v=store.old(K7+STK[n]);if(v)store.set(n,v)}store.set('media','1')}catch{}}
function ldS(){const rd=r=>{const o=JSON.parse(r);if(!o||typeof o!=='object'||Array.isArray(o))throw 0;const b=heal(o);return[mig(o),b]},get=k=>{try{return store.old(k)}catch{return null}},raw=get(store.key('main'));
  const g=raw?get(store.key('good')):null,i=g?g.indexOf('\n'):-1;
  /* خانة ناقصة أو بايظة بتتاخد من النسخة السليمة لو فيها */
  if(raw)try{let[o,b]=rd(raw);if(b){if(i>0)try{const D=JSON.parse(raw),G=JSON.parse(g.slice(i+1)),ty=v=>Array.isArray(v)?'a':v&&typeof v==='object'?'o':'';for(const k in G)if(ty(G[k])&&ty(D[k])!==ty(G[k]))D[k]=G[k];o=rd(JSON.stringify(D))[0]}catch{}kpBad(raw,'p')}return o}catch{}
  if(i>0)try{const[o]=rd(g.slice(i+1));kpBad(raw,'g',+g.slice(0,i));return o}catch{}
  /* أكونت بيتفتح أول مرة على الجهاز: فاضي ومستني أول تنزيل. من غير أمثلة، ومن غير بيانات حد تاني */
  if(ACC){if(raw)kpBad(raw,'n');syOff(1);return blankS()}
  /* أول مرة: بياخد نسخة من v7 من غير ما يلمسها. gd: آخر نسخة سليمة عندها لو الأساسية تالفة */
  for(const k of [K7,K7+'.gd','yawmy.v6','yawmy.v5','yawmy.v4','yawmy.v3']){let r=get(k);if(r&&k===K7+'.gd')r=r.slice(r.indexOf('\n')+1);if(r)try{const[o]=rd(r);if(raw)kpBad(raw,'o');else if(k.startsWith(K7))cp7(o);return o}catch{}}
  const o=mig(seed());if(raw){kpBad(raw,'n');o.prefs.done=1}return o}
/* مزامنة وقفت بين حفظ البيانات وتسجيلها: بنكمّلها قبل أي قراية */
try{const r=store.get('sync');if(r?.includes('"next":"')){const y=JSON.parse(r),j=y.next;delete y.next;if(j){store.set('main',j);store.set('sync',JSON.stringify(y))}}}catch{}
/* البيانات اللي على الجهاز تلفت أو ناقصة: الأصل بتاع المزامنة مابقاش ينفع، وإلا الناقص هيتمسح من السيرفر. nw: مفيش حاجة هنا، خد اللي هناك كله */
function syOff(nw){let dev;try{dev=store.json('sync')?.dev}catch{}try{store.set('sync',JSON.stringify({dev,...(nw&&{new:1})}))}catch{store.drop('sync')}}
S=ldS();if(ACC&&BAD&&BAD.k!=='n')syOff();
const kpGood=j=>{if(j.length>15e5)return;KGt=Date.now();try{store.set('good',KGt+'\n'+j)}catch{}};
