/* ═════════ التنبيهات: مكان واحد بيسمع من كل الكروت ═════════
   ntAll بترجّع كل اللي مستني. l: now دلوقتي | day النهاردة | soon جاي. m: دقيقته في اليوم. a: [زرار, بيعمل إيه] */
const NTC=[['task','المواعيد والمهام','i-list'],['work','الشغل','i-bag'],['study','المذاكرة','i-book'],['med','الدوا والكشوفات','i-pill'],['self','المية والعادات','i-drop'],['money','الفلوس والفواتير','i-wallet'],['home','البيت','i-home'],['ppl','الناس والواجب','i-hand'],['occ','المناسبات','i-gift'],['pray','الصلاة','i-lamp'],['rama','رمضان','i-moon']], NTI=Object.fromEntries(NTC.map(c=>[c[0],c[2]]));
const ntP=()=>S.prefs.nt??={off:['pray'],lead:10,day:9};
/* اللي اتبعت واللي اتأجل: على الجهاز ده بس، وبيتمسح كل يوم */
let NTM={},ntSet=false,ntAllS=false;const ntLoad=()=>{const t=key(noon());try{NTM=store.json('bell')||{}}catch{NTM={}}if(NTM.d!==t)NTM={d:t,sent:{},sn:{}}},ntSave=()=>{try{store.set('bell',JSON.stringify(NTM))}catch{}};
function ntAll(){const R=[],n=nowM(),N=noon(),t=key(N),tm=key(add(N,1)),mo=ymOf(N),on=k=>!modOff(k),un=(f,msg)=>()=>{const s=snap();f();put(s,msg)},lv=d=>d==null?'soon':d<0?'now':d===0?'day':'soon',
  P=(g,id,title,sub,l,o={})=>R.push({g,id:g+':'+id,t:title,s:sub,l,...o});
  /* مهام ومواعيد */
  for(const x of S.items[t]||[])if(!x.done){const w=x.scope==='work',go=w?'work':'tasks',a=['خلصت',un(()=>mark(x,t),'عاش، خلصت')];if(x.time){const m=mins(x.time);P(w?'work':'task',x.id,x.title,m<n?`كان ميعاده ${clock(x.time)}`:clock(x.time),m<=n?'now':'day',{m,go,a})}else if(x.pri)P(w?'work':'task',x.id,x.title,'مستعجلة',"day",{go,a})}
  const late=all().filter(o=>o.k<t&&!o.x.done);if(late.length)P('task','late',`${nTask(late.length)} فات معادها`,late.slice(0,3).map(o=>o.x.title).join('، '),'now',{go:'tasks',a:['هاتهم النهاردة',un(()=>late.forEach(o=>{S.items[o.k]=S.items[o.k].filter(i=>i!==o.x);o.x.mv=(o.x.mv||0)+1;items(t).push(o.x)}),'اتنقلوا للنهاردة')]});
  (S.items[tm]||[]).filter(x=>!x.done&&(x.time||x.pri)).slice(0,4).forEach(x=>P(x.scope==='work'?'work':'task',x.id,x.title,'بكرة'+(x.time?` ${clock(x.time)}`:''),'soon',{go:x.scope==='work'?'work':'tasks'}));
  if(on('work'))S.jobs.filter(j=>!j.dn&&j.due&&jobD(j)<=2).forEach(j=>P('work','j'+j.id,`تسليم ${j.n}`,jobDue(j),lv(jobD(j)),{go:'work'}));
  /* مذاكرة */
  if(on('study')){for(const x of S.subj){for(const l of x.lec||[])if(+l.d===N.getDay()&&l.t&&mins(l.t)+90>n){const m=mins(l.t);P('study','l'+l.id,`${l.k} ${x.n}`,clock(l.t)+(l.p?`، ${l.p}`:''),m<=n?'now':'day',{m,go:'study'})}if(x.exam&&toExam(x)>=0&&toExam(x)<=7)P('study','e'+x.id,`امتحان ${x.n}`,exTxt(toExam(x)),lv(toExam(x)),{go:'study'})}
    S.hand.filter(h=>!h.ok&&-rvLate(h.d)<=2).forEach(h=>P('study','h'+h.id,`تسليم ${h.n}`,rvLate(h.d)>0?`فات من ${nDay(rvLate(h.d))}`:when(h.d),lv(-rvLate(h.d)),{go:'study',a:['سلّمته',un(()=>h.ok=1,'اتسلّم، هم وانزاح')]}));
    rvDue().slice(0,3).forEach(o=>P('study',`r${o.x.id}${o.i}`,`راجع ${o.t.t}`,o.x.n,'day',{go:'study'}));
    S.books.filter(b=>b.end&&b.at<b.tot).forEach(b=>{const q=lbDay(b),r=q.need-q.dn;if(r>0)P('study','b'+b.id,b.n,`فاضل على نصيب النهاردة ${ar(r)} ${b.u==='p'?'صفحة':'درس'}`,'day',{go:b.u==='p'?'library':'courses'})})}
  /* دوا وكشوفات وعناية */
  if(on('mood')){const l=S.medsLog[t]||[];S.meds.filter(m=>mdLive(m,t)).forEach(m=>{if(m.t&&!l.includes(m.id)){const q=mins(m.t);P('med',m.id,m.n,(q<=n?`ميعاده كان ${clock(m.t)}`:clock(m.t))+(m.q?`، ${m.q}`:''),q<=n?'now':'day',{m:q,go:'meds',a:['أخدته',un(()=>mdT(m.id,t,true),'بالشفا')]})}if(mdL(m)!=null&&mdL(m)<=3)P('med','s'+m.id,m.n,mdL(m)?`فاضل منه ${ar(mdL(m))} بس`:'خلص من عندك',mdL(m)?'soon':'now',{go:'meds'})})}
  if(on('body'))S.visits.filter(v=>!v.ok&&v.d<=tm).forEach(v=>{const m=v.d===t&&v.t?mins(v.t):undefined;P('med','v'+v.id,`${VK[v.k][0]}: ${v.n}`,v.d<t?'المعاد فات، رحت؟':`${when(v.d)}${v.t?` ${clock(v.t)}`:''}`,v.d<t||m<=n?'now':v.d===t?'day':'soon',{m,go:'body'})});
  if(on('care'))S.care.rep.filter(x=>x.last&&crDue(x)<=0).slice(0,3).forEach(x=>P('med','c'+x.id,x.n,crDue(x)?`متأخرة ${nDay(-crDue(x))}`:'معادها النهاردة','day',{go:'care',a:['اتعملت',un(()=>{x.last=t;(x.log??=[]).push(t)},'نعيمًا')]}));
  /* مية وعادات ومزاج: على حسب الساعة */
  if(on('water')){const w=S.water[t]||0,ex=Math.floor(S.waterGoal*clamp((n-540)/780,0,1));if(ex-w>=2)P('self','water','اشرب مية',`شربت ${ar(w)} من ${ar(S.waterGoal)}`,'day',{go:'health',a:['شربت',un(()=>S.water[t]=w+1,'بالهنا والشفا')]})}
  if(on('habits')&&n>=1080){const h=S.habits.filter(h=>!h.days[t]);if(h.length)P('self','hab',`${h.length===1?'عادة واحدة':h.length===2?'عادتين':`${ar(h.length)} عادات`} لسه من غير بلاطة`,h.slice(0,3).map(h=>h.name).join('، '),'day',{go:'habits'})}
  if(n>=1200){const q=[on('mood')&&S.mood[t]==null&&'المزاج',on('sleep')&&!S.sleep[t]&&'النوم',on('batt')&&S.batt[t]==null&&'البطارية'].filter(Boolean);if(q.length)P('self','log','قفّل يومك',`لسه ماسجلتش ${q.join(' و')}`,'soon',{go:'today'})}
  /* فلوس */
  if(on('bill'))S.bills.filter(b=>!b.paid[mo]&&due(b)<=3).forEach(b=>P('money','b'+b.id,`فاتورة ${b.n}`,`${money3(b.a)} جنيه، ${due(b)<0?'معادها فات':due(b)===0?'آخر معاد النهاردة':`فاضل ${nDay(due(b))}`}`,lv(due(b)),{go:'home',a:['دفعتها',un(()=>b.paid[mo]=true,'اتدفعت، نورك مكمّل')]}));
  if(on('gam')){gamDue().forEach(g=>P('money',`g${g.id}${g.m}`,`قسط ${g.name}`,`${money3(g.amt)} جنيه، ${g.txt}`,lv(g.n),{go:'home'}));S.gams.filter(g=>g.turn&&!g.got&&gM(g,g.turn-1)===mo).forEach(g=>P('money','t'+g.id,`دورك في ${g.name}`,`هتقبض ${money3(g.amt*g.n)} جنيه الشهر ده`,'soon',{go:'home'}))}
  if(on('people'))S.debts.filter(x=>dRem(x)&&x.due&&dDays(x)<=3).forEach(x=>P('money','d'+x.id,x.dir==='me'?`ليك عند ${x.who}`:`عليك لـ ${x.who}`,`${EGP(dRem(x))}، ${dTxt(dDays(x))}`,lv(dDays(x)),{go:'people'}));
  if(on('money')){const h=hmSafe();if(h.sp>0&&h.left<0)P('money','over','مصروف النهاردة عدّى',`زاد ${EGP(-h.left)}، خِف إيدك شوية`,'day',{go:'home'})}
  if(on('month'))envBell().forEach(([a,b],i)=>P('money','v'+a,a,b,'soon',{go:'month'}));
  /* بيت وناس ومناسبات */
  (S.fix||[]).filter(x=>fxD(x)<=2).forEach(x=>P('home','f'+x.id,x.n,fxD(x)<0?`متأخرة ${nDay(-fxD(x))}`:hmWh(fxD(x)),lv(fxD(x)),{go:'home'}));
  if(on('shop')){const q=S.shop.filter(x=>!x.d);if(q.length)P('home','shop',`البيت ناقصه ${ar(q.length)} ${q.length>=3&&q.length<=10?'حاجات':'حاجة'}`,q.slice(0,3).map(x=>x.t).join('، '),'soon',{go:'home'})}
  if(on('people'))duties().filter(x=>dutyN(x).n<=1).forEach(x=>P('ppl',x.id,`${KD[x.k][0]}: ${x.who}`,dutyTxt(x),dutyN(x).n<=0?'day':'soon',{go:'people',a:dutyN(x).n<=0?[x.k==='call'?heSh(x.who,'كلمته','كلمتها'):'عملته',()=>dutyDone(x)]:0}));
  if(on('rama'))S.rama.inv.filter(x=>!x.iid&&(x.d===t||x.d===tm)).forEach(x=>P('ppl','i'+x.id,x.side==='me'?`عازم ${x.who}`:`معزوم عند ${x.who}`,when(x.d),x.d===t?'day':'soon',{go:'ramadan'}));
  if(on('rama'))ramaBell(P,N,n);
  if(on('occ')){S.dates.forEach(o=>{const d=Math.round((nextOf(o)-N)/864e5);if(d>=0&&d<=3)P('occ',o.id||o.n,o.n,when(key(nextOf(o))),lv(d),{go:'calendar'})});S.lets.filter(l=>rsSt(l)==='due').forEach(l=>P('occ','rs'+l.id,'جالك جواب من نفسك',`كتبته ${rsF(l.at)}`,'day',{go:'me'}));S.miles.filter(m=>m.d.slice(5)===t.slice(5)&&m.d<t).forEach(m=>P('occ','mh'+m.id,m.t,`زي النهاردة من ${nYear(+t.slice(0,4)-+m.d.slice(0,4))}`,'day',{go:'me'}));if(bdOn(N))P('occ','bd','عيد ميلاد سعيد','النهاردة يومك، الشغل يستنى','day',{go:'me'});[0,1].forEach(i=>{const h=holiday(add(N,i));if(h)P('occ','h'+i,h,i?'بكرة، كل سنة وانت طيب':'كل سنة وانت طيب',i?'soon':'day',{go:'calendar'})})}
  if(on('board'))S.boards.flatMap(b=>b.it||[]).filter(i=>i.k==='goal'&&i.due&&!i.ok).forEach(i=>{const d=Math.round((dk(i.due)-N)/864e5);if(d>=0&&d<=3)P('occ','w'+i.id,i.t||'حلم على اللوحة',lwDue(i),lv(d),{go:'board'})});
  {const q=prayers(N).filter(p=>mins(p[1])>=n);q.forEach((p,i)=>P('pray',p[0],`صلاة ${p[0]}`,clock(p[1]),'day',{m:mins(p[1]),go:'today',h:i>0}))}
  if(!isDemo(S)&&Math.round((N-dk(S.bk??=t))/864e5)>=14)P('sys','bk','نزّل نسخة احتياطية','بياناتك على الجهاز ده بس','soon',{a:['نزّل',()=>$('#bkOut').click()]});
  const off=ntP().off,O={now:0,day:1,soon:2};return R.filter(x=>!off.includes(x.g)).sort((a,b)=>O[a.l]-O[b.l]||(a.m??9999)-(b.m??9999))}
let NTL=[];const ntOn=()=>!!S.prefs.push,ntOut=()=>'Notification'in window&&Notification.permission==='granted',ntSay=()=>!ntOn()?'مقفولة':ntOut()?'شغالة طول ما يومي مفتوح':'جوه يومي بس، المتصفح قافلها بره';
function bell(){ntLoad();const A=ntAll().filter(x=>!x.h),z=Date.now(),L=A.filter(x=>!(NTM.sn[x.id]>z)),sn=A.length-L.length,c=L.filter(x=>x.l!=='soon').length;NTL=L;
  $('#badge').textContent=c?ar(c):'';
  const h=[['now','دلوقتي'],['day','النهاردة'],['soon','جاي']].map(([l,n])=>{const Z=L.filter(x=>x.l===l),G=l==='soon'&&!ntAllS&&Z.length>5?Z.slice(0,4):Z;return G.length?`<section class="bl-${l}"><h3>${n}</h3><ul>${G.map(x=>`<li><button class="blb" data-go="${esc(x.id)}"><svg aria-hidden="true"><use href="#${NTI[x.g]||'i-bell'}"/></svg><span>${esc(x.t)}<small>${esc(x.s)}</small></span></button>${x.a?`<button class="btn quiet" data-a="${esc(x.id)}">${x.a[0]}</button>`:''}<button class="blz" data-z="${esc(x.id)}" aria-label="فكّرني بـ ${esc(x.t)} بعد ساعة" title="فكّرني بعد ساعة">بعدين</button></li>`).join('')}</ul>${Z.length>G.length?`<button class="btn quiet wide" data-more="1">كمان ${ar(Z.length-G.length)}</button>`:''}</section>`:''}).join('')||'<p class="bl0">مفيش حاجة مستنياك. اشرب شايك.</p>',f=h+(sn?`<button class="btn quiet wide" data-back="1">رجّع المتأجل (${ar(sn)})</button>`:''),B=$('#bellList');
  if(B.dataset.h!==f){B.dataset.h=f;B.innerHTML=f}
  const p=ntP();$('#ntS').hidden=!ntSet;$('#ntG').setAttribute('aria-expanded',ntSet);$('#ntP').checked=ntOn();$('#ntT').textContent=$('#krNt').textContent=ntSay();
  const op=(q,l,v)=>$(q).innerHTML=l.map(([a,b])=>`<option value="${a}" ${a===v?'selected':''}>${b}</option>`).join('');if(document.activeElement!==$('#ntL'))op('#ntL',[[0,'في وقته بس'],[5,'٥ دقايق'],[10,'١٠ دقايق'],[30,'نص ساعة'],[60,'ساعة']],p.lead);if(document.activeElement!==$('#ntD'))op('#ntD',[[-1,'من غير'],...[6,7,8,9,10,12].map(h=>[h,clock(`${h}:00`)])],p.day);
  const C=NTC.map(([k,n,i])=>`<button data-c="${k}" aria-pressed="${!p.off.includes(k)}"><svg aria-hidden="true"><use href="#${i}"/></svg>${n}</button>`).join('');if($('#blSrc').dataset.h!==C){$('#blSrc').dataset.h=C;$('#blSrc').innerHTML=C}}
$('#bellList').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;const x=NTL.find(x=>x.id===(d.go||d.a||d.z));if(d.more){ntAllS=true;bell()}else if(d.back){NTM.sn={};ntSave();bell()}else if(!x)return;
  else if(d.go){if(!x.go)return;$('#pBell').hidePopover?.();location.hash=x.go}
  else{if(d.z){NTM.sn[x.id]=Date.now()+36e5;ntSave()}else x.a[1]();bell();(document.activeElement===document.body)&&($('#bellList button')||$('#ntG')).focus({preventScroll:true})}};
$('#ntG').onclick=()=>{ntSet=!ntSet;bell()};$('#pBell').addEventListener('toggle',e=>{if(e.newState==='closed'){ntSet=ntAllS=false}else bell()});
$('#ntL').onchange=e=>{ntP().lead=+e.target.value;save()};$('#ntD').onchange=e=>{ntP().day=+e.target.value;save()};
$('#blSrc').onclick=e=>{const k=e.target.closest('button')?.dataset.c,p=ntP();if(!k)return;p.off=p.off.includes(k)?p.off.filter(x=>x!==k):[...p.off,k];save();bell();$(`#blSrc [data-c="${k}"]`).focus({preventScroll:true})};
$('#ntP').onchange=async e=>{const on=e.target.checked;S.prefs.push=on;save();if(on&&'Notification'in window&&Notification.permission==='default')await Notification.requestPermission().catch(()=>0);bell();toast(!on?'سكتنا خالص':ntOut()?'هفكّرك في الميعاد بالظبط':'المتصفح قافل الإشعارات، هنبّهك جوه يومي')};
$('#ntX').onclick=()=>{ntFire('يومي بيندهلك','لو سمعت ده يبقى كله تمام','test','today')};
let ntAc;function ntDing(){try{ntAc??=new AudioContext();ntAc.resume();const t=ntAc.currentTime;[[880,0],[1174,.16]].forEach(([f,d])=>{const o=ntAc.createOscillator(),g=ntAc.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.16,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+.5);o.connect(g).connect(ntAc.destination);o.start(t+d);o.stop(t+d+.55)})}catch{}}
async function ntFire(t,b,tag,go,snd){toast(b?`${t}، ${b}`:t);snd==='boom'?sndBoom(1):snd==='drum'?sndDrum():ntDing();navigator.vibrate?.([200,90,200]);if(!ntOut())return;if(S.prefs.np){t='يومي';b='عندك تنبيه جديد'}const o={body:b,lang:'ar',dir:'rtl',tag,icon:'icon-192.png',vibrate:[200,90,200],requireInteraction:snd==='drum',data:{go}};try{const g=await navigator.serviceWorker?.getRegistration();if(g?.active)await g.showNotification(t,o);else{const x=new Notification(t,o);x.onclick=()=>{focus();if(go)location.hash=go}}}catch{}}
/* كل نص دقيقة: الميعاد قبله وفي وقته، والمية كل ٣ ساعات، وملخص الصبح مرة */
function ntTick(){if(!ntOn())return;ntLoad();const n=nowM(),p=ntP(),z=Date.now(),L=ntAll(),F=[],hit=k=>NTM.sent[k]?0:NTM.sent[k]=1;
  for(const x of L){if(NTM.sn[x.id]>z)continue;if(NTM.sn[x.id]){delete NTM.sn[x.id];F.push([x.t,x.s,x]);if(x.m!=null)hit(x.id+x.m);continue}
    if(x.m!=null){const d=n-x.m;if(d>=0&&d<=10){if(hit(x.id+x.m))F.push([x.t,x.msg||(x.g==='pray'?'حي على الصلاة':'ميعاده دلوقتي'),x])}else if(p.lead&&d<0&&-d<=p.lead&&!['med','pray','rama'].includes(x.g)&&hit(`${x.id}${x.m}b`))F.push([x.t,`فاضل ${nMin(-d)}`,x])}
    else if(x.id==='self:water'&&n>=720&&hit('w'+Math.floor(n/180)))F.push([x.t,x.s,x])}
  if(p.day>=0&&n>=p.day*60&&n<p.day*60+180&&hit('day')){const q=L.filter(x=>!x.h&&x.l!=='soon'&&x.g!=='pray'&&!x.msg);if(q.length)F.push(['يومك فيه إيه؟',q.slice(0,3).map(x=>x.t).join('، ')+(q.length>3?` و${ar(q.length-3)} كمان`:''),{id:'day',go:'today'}])}
  ntSave();if(F.length>2)ntFire(`${ar(F.length)} حاجات مستنياك`,F.slice(0,3).map(f=>f[0]).join('، '),'many','today',F.map(f=>f[2].snd).find(Boolean));else F.forEach(([a,b,x])=>ntFire(a,b,x.id,x.go,x.snd));if(F.length)bell()}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.go&&PNAME[e.data.go])location.hash=e.data.go});
DRAW.push(bell);setInterval(ntTick,30000);setTimeout(ntTick,4000);
