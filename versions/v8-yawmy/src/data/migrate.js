/* يكمّل أي بيانات ناقصة، ويقرا بيانات v3 زي ما هي */
function mig(s){s.demo??=+demoN(s);if(!GOV[s.gov])s.gov=GOVA[s.gov]||'القاهرة';if(s.meds.some(m=>typeof m==='string')){const ids=s.meds.map(uid);s.meds=s.meds.map((n,i)=>({id:ids[i],n,q:'',t:''}));for(const k in s.medsLog)s.medsLog[k]=s.medsLog[k].map(i=>ids[i]).filter(Boolean)}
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
