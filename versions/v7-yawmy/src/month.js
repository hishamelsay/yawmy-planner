/* ═════════ v5: البيانات الجديدة ═════════ */
function isDemo(s){return s.gams?.some(g=>g.name==='جمعية الشغل')&&Object.values(s.items).flat().some(x=>x.title==='مكالمة مع سارة');}
/* الأمثلة بتتحط بس لو البيانات لسه هي التجريبية */
function mig5(s){if(s.v>=5)return s;const demo=isDemo(s),t=noon(),D=n=>key(add(t,n)),I=()=>uid();s.v=5;
  Object.assign(s,{income:[],subj:[],study:{},rama:{on:'auto',adj:0,fast:{},juz:0,inv:[]},debts:[],noqta:[],duty:[],weekNote:{},wkTo:s.wkTo||''},Object.fromEntries(['income','subj','study','rama','debts','noqta','duty','weekNote'].filter(k=>s[k]).map(k=>[k,s[k]])));
  if(!demo)return s;const m=ymOf(t),m1=ymOf(new Date(t.getFullYear(),t.getMonth()-1,1,12));
  s.income=[{id:I(),n:'المرتب',a:14000,d:m1+'-01',rep:true},{id:I(),n:'شغلانة تصميم',a:1800,d:m+'-12',rep:false}];
  [[3,'أكل',320],[5,'مواصلات',90],[8,'لبس',650],[11,'أكل',410],[14,'خروجة',280],[17,'دوا',145],[20,'أكل',370],[23,'مواصلات',120],[26,'قهوة',85]].forEach(([d,c,a])=>[m,m1].forEach((M,i)=>{const k=`${M}-${String(d).padStart(2,'0')}`;if(k<key(t)&&!s.spend[k]?.length)s.spend[k]=[{id:I(),c,a:i?Math.round(a*1.15):a}]}));
  const a=I(),b=I();s.subj=[{id:a,n:'محاسبة مالية',c:0,exam:D(12),topics:[{t:'قيود اليومية',d:1},{t:'ميزان المراجعة',d:1},{t:'التسويات',d:0},{t:'القوائم المالية',d:0}]},{id:b,n:'إنجليزي',c:1,exam:D(20),topics:[{t:'Unit 1',d:1},{t:'Unit 2',d:0},{t:'Unit 3',d:0}]}];s.study={[D(-2)]:{[a]:50},[D(-1)]:{[a]:25,[b]:25}};
  {const r=ramaInfo(0).start;s.rama.inv=[{id:I(),who:'بيت العيلة',d:key(add(r,2)),side:'him',n:0,dish:'هاخد صينية كنافة',iid:''},{id:I(),who:'أصحاب الشغل',d:key(add(r,10)),side:'me',n:8,dish:'محشي وفراخ محمرة',iid:''}]}s.debts=[{id:I(),who:'كريم',a:500,dir:'me',date:D(-20),due:D(3),paid:[{a:200,d:D(-6)}],note:'تذاكر الماتش'},{id:I(),who:'منى',a:300,dir:'on',date:D(-4),due:D(6),paid:[],note:'الغدا'}];
  s.noqta=[{id:I(),who:'خالة نادية',occ:'فرحي',a:1000,d:D(-400),dir:'in'},{id:I(),who:'أحمد جارنا',occ:'سبوع ليلى',a:300,d:D(-150),dir:'in'},{id:I(),who:'أحمد جارنا',occ:'فرح أخوه',a:300,d:D(-40),dir:'out'}];
  s.duty=[{id:I(),who:'تيتة',k:'call',every:7,d:D(-9)},{id:I(),who:'كريم',k:'bday',d:D(6)},{id:I(),who:'عم حسن',k:'sick',d:D(1)}];return s}

/* ═════════ دفتر الشهر ═════════ */
let MM=ymOf(noon()),mf='all';
const mStep=(m,n)=>{const d=dk(m+'-01');return ymOf(new Date(d.getFullYear(),d.getMonth()+n,1,12))}, mLen=m=>{const d=dk(m+'-01');return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()}, mKey=(m,d)=>`${m}-${String(Math.min(d,mLen(m))).padStart(2,'0')}`;
const EGP=n=>`${money3(n)} جنيه`;
/* الصف: {k يوم, n اسم, a مبلغ, t: in داخل | out خارج | due لسه, ref} */
function mData(m){const now=ymOf(noon()),R=[];
  S.income.forEach(x=>{if(x.rep?x.d.slice(0,7)<=m:x.d.slice(0,7)===m)R.push({k:mKey(m,+x.d.slice(8)),n:x.n,a:x.a,t:'in',s:x.rep?'كل شهر':'',id:x.id,go:()=>incSheet(x)})});
  Object.keys(S.spend).filter(k=>k.startsWith(m)).forEach(k=>S.spend[k].forEach(x=>R.push({k,n:x.c,a:x.a,t:'out',c:x.c,e:x.e,go:()=>spSheet(k,x)})));
  S.bills.forEach(b=>{const p=b.paid[m];if(p||m>=now)R.push({k:mKey(m,b.d),n:'فاتورة '+b.n,a:b.a,t:p?'out':'due',c:'الفواتير',q:'bill',go:()=>billSheet(b)})});
  S.gams.forEach(g=>{for(let i=0;i<g.n;i++)if(gM(g,i)===m){const r=g.log[m];if(r||m>=now)R.push({k:r&&r.d.startsWith(m)?r.d:mKey(m,g.day),n:'قسط '+g.name,a:r?r.a:g.amt,t:r?'out':'due',c:'الجمعية',q:'gam',go:()=>{location.hash='home'}});if(i===g.turn-1&&g.got)R.push({k:mKey(m,g.day),n:'قبض '+g.name,a:g.amt*g.n,t:'in',go:()=>{location.hash='home'}})}});
  if(!modOff('pot'))potA().forEach(p=>Object.entries(p.log||{}).forEach(([k,a])=>{if(k.startsWith(m)&&a)R.push({k,n:a>0?`حوّشت لـ ${p.name}`:`سحبت من ${p.name}`,a,t:'save',go:()=>{location.hash='home'}})}));
  const sum=t=>R.filter(x=>x.t===t).reduce((a,x)=>a+x.a,0),cat={};R.filter(x=>x.t==='out').forEach(x=>cat[x.c]=(cat[x.c]||0)+x.a);
  const inc=sum('in'),out=sum('out'),dueA=sum('due'),save=sum('save'),left=inc-out-dueA-save,days=m===now?mLen(m)-noon().getDate()+1:0;
  return{R:R.sort((a,b)=>b.k.localeCompare(a.k)),inc,out,due:dueA,save,left,days,cat:Object.entries(cat).sort((a,b)=>b[1]-a[1])}}
const mBar=d=>{const T=Math.max(d.inc,d.out+d.due+Math.max(0,d.save),1),w=x=>Math.max(0,x/T*100);return`<div class="mbar" role="img" aria-label="اتصرف ${EGP(d.out)}، ولسه عليك ${EGP(d.due)}، وفاضل ${EGP(Math.max(0,d.left))}"><i class="o" style="width:${w(d.out)}%"></i><i class="d" style="width:${w(d.due)}%"></i>${d.save>0?`<i class="v" style="width:${w(d.save)}%"></i>`:''}</div><ul class="mleg"><li class="o">اتصرف<b class="num">${money3(d.out)}</b></li><li class="d">لسه عليك<b class="num">${money3(d.due)}</b></li>${d.save>0?`<li class="v">اتحوّش<b class="num">${money3(d.save)}</b></li>`:''}<li class="l">الدخل<b class="num">${money3(d.inc)}</b></li></ul>`};
const mNow=d=>{if(!d.inc||d.left<0||!d.days)return mSay(d);const A=hmSafe();return A.left<0?`عدّيت مصروف النهاردة بـ ${EGP(-A.left)}`:`تقدر تصرف منهم النهاردة ${EGP(A.left)}`};
const mSay=d=>!d.inc?'اكتب دخلك الأول عشان نحسب الباقي':d.left<0?'الشهر أطول من المرتب، امسك إيدك شوية':d.days?`يعني ${EGP(Math.floor(d.left/d.days))} في اليوم لحد آخر الشهر`:'ده اللي فضل من الشهر ده';
function cMonth(){const d=mData(ymOf(noon()));$('#cmB').innerHTML=`<div class="mleft"><b class="big num ${d.left<0?'neg':''}">${money3(Math.abs(d.left))} <small>${d.left<0?'جنيه بالسالب':'جنيه فاضلين'}</small></b><p>${V==='home'?mNow(d):mSay(d)}</p></div>${mBar(d)}`;$('#cmT').textContent='دفتر '+fmt(noon(),{month:'long'})}
DRAW.push(cMonth);
function vMonth(){const d=mData(MM),p=mData(mStep(MM,-1)),now=ymOf(noon()),nm=fmt(dk(MM+'-01'),{month:'long',year:'numeric'}),L=d.R.filter(x=>mf==='all'||x.t===mf||mf==='out'&&x.t==='save');
  $('#mT').textContent='دفتر '+nm;$('#mNow').hidden=MM===now;
  $('#mTop').innerHTML=`<p>${d.left<0?'زايد عن دخلك':MM===now?'فاضل معاك لآخر الشهر':MM<now?'فضل من الشهر':'المتوقع يفضل'}</p><b class="huge num ${d.left<0?'neg':''}">${money3(Math.abs(d.left))} <small>جنيه</small></b><p class="ms">${MM===now?mNow(d):mSay(d)}</p>${mBar(d)}`;
  seg('#mF',[['all','الكل'],['in','داخل'],['out','خارج'],['due','لسه']],mf);let last='';
  $('#mL').innerHTML=L.map((x,i)=>{const h=x.k!==last;last=x.k;return`<li class="${x.t} ${h?'h':''}"><button data-i="${i}"><span class="dn num">${h?ar(+x.k.slice(8)):''}<small>${h?fmt(dk(x.k),{weekday:'long'}).replace('ال',''):''}</small></span><span class="nm">${esc(x.n)}${x.s?`<small>${x.s}</small>`:''}${x.t==='due'?'<small>لسه مادفعتهاش</small>':''}</span><b class="num">${x.t==='in'||x.a<0?'+':'−'}${money3(Math.abs(x.a))}</b></button></li>`}).join('')||`<li class="empty">${mf==='all'?'الصفحة دي بيضا. سجّل دخلك أو أول مصروف.':'مفيش حاجة هنا الشهر ده.'}</li>`;
  $('#mL').onclick=e=>{const b=e.target.closest('button');if(b)L[b.dataset.i].go()};
  const mx=d.cat[0]?.[1]||1;$('#mC').innerHTML=d.cat.map(([c,a])=>`<li><span>${esc(c)}</span><b class="num">${money3(a)}</b><i style="transform:scaleX(${a/mx})"></i></li>`).join('')||'<li class="empty">لسه ماصرفتش حاجة الشهر ده.</li>';
  const df=d.out-p.out,pn=fmt(dk(mStep(MM,-1)+'-01'),{month:'long'});$('#mV').textContent=p.out?`${pn} صرفت فيه ${EGP(p.out)}. ${df===0?'زي الشهر ده بالظبط.':df>0?`الشهر ده زايد ${EGP(df)}.`:`الشهر ده أقل بـ ${EGP(-df)}${MM===now?' لحد دلوقتي':''}.`}`:`مفيش مصاريف متسجلة في ${pn} عشان نقارن.`;
  $('#mI').innerHTML=S.income.map(x=>`<li><span>${esc(x.n)}<small>${x.rep?`كل شهر يوم ${ar(+x.d.slice(8))}`:fmt(dk(x.d),{day:'numeric',month:'long'})}</small></span><b class="num">${money3(x.a)}</b><button class="ed" data-ed="${x.id}" aria-label="عدّل ${esc(x.n)}">عدّل</button></li>`).join('')||'<li class="empty">المرتب، شغلانة جانبية، إيجار شقة: أي فلوس داخلة لك.</li>'}
VIEWS.month=()=>{vMonth();vEnv()};SUBS.home.push(['month','دفتر الشهر']);
function incSheet(x){sheet({i:'i-wallet',h:x?'عدّل الدخل':'دخل جديد',btn:x?'احفظ التعديل':'سجّله',f:[{k:'a',l:'كام جنيه؟',t:'num',v:x?.a,w:0,req:'اكتب المبلغ'},{k:'n',l:'جاي منين؟',v:x?.n,p:'المرتب',req:'اكتب الدخل ده جاي منين'},{k:'d',l:x?.rep?'أول مرة':'يوم إيه',t:'date',v:x?.d||(MM===ymOf(noon())?key(noon()):MM+'-01'),w:0,req:'اختار اليوم'},{k:'rep',l:'بييجي كل شهر في نفس اليوم',t:'check',v:x?x.rep:true}],
  ok(v){const s=snap();if(x)Object.assign(x,v);else S.income.push({id:uid(),...v});put(s,x?'الدخل اتعدّل':'الدخل اتسجل')},del:x?()=>{const s=snap();S.income=S.income.filter(i=>i!==x);put(s,'الدخل اتمسح')}:0,delTxt:x?.rep?'امسحه من كل الشهور':'امسح الدخل'})}
function spSheet(k,x){sheet({i:'i-wallet',h:x?'عدّل المصروف':'مصروف جديد',btn:x?'احفظ التعديل':'سجّله',f:[{k:'a',l:'كام جنيه؟',t:'num',v:x?.a||'',w:0,req:'اكتب المبلغ'},{k:'d',l:'يوم إيه',t:'date',v:k,w:0,req:'اختار اليوم'},{k:'c',l:'اتصرفوا في إيه؟',v:x?.c,p:'دوا، لبس، هدية',req:'اكتب اتصرفوا في إيه'},...(S.env.length?[{k:'e',l:'من أنهي ظرف؟',t:'seg',v:x?.e||'',o:[['','لوحده'],...S.env.map(e=>[e.id,esc(e.n)])]}]:[])],
  ok(v){const s=snap();if(x)S.spend[k]=S.spend[k].filter(i=>i.id!==x.id);(S.spend[v.d]??=[]).push({id:x?.id||uid(),c:v.c,a:v.a,...(v.e&&{e:v.e})});put(s,x?'المصروف اتعدّل':`اتسجل ${EGP(v.a)}`)},more:x?0:v=>{spSheet(v.d);return SH},del:x?()=>{const s=snap();S.spend[k]=S.spend[k].filter(i=>i.id!==x.id);put(s,'المصروف اتمسح')}:0,delTxt:'امسح المصروف'})}
$('#mPrev').onclick=()=>{MM=mStep(MM,-1);VIEWS.month()};$('#mNext').onclick=()=>{MM=mStep(MM,1);VIEWS.month()};$('#mNow').onclick=()=>{MM=ymOf(noon());VIEWS.month()};
$('#mF').onclick=e=>{const v=e.target.dataset.v;if(v){mf=v;vMonth()}};$('#mInc').onclick=$('#cmInc').onclick=()=>incSheet();$('#mSp').onclick=()=>spSheet(MM===ymOf(noon())?key(noon()):MM+'-01');
$('#mI').onclick=e=>{const d=e.target.dataset.ed;if(d)incSheet(S.income.find(x=>x.id===d))};
