/* ═════════ التقويم: كل حاجة ليها يوم في مكان واحد ═════════
   شهر: نظرة عامة. أسبوع: بالساعة. أجندة: قايمة بالترتيب. والنتيجة على الجنب بتفتح اليوم المختار */
const CK={task:['شخصي','--sky','i-list'],work:['شغل','--mango','i-bag'],money:['فلوس','--teal','i-wallet'],exam:['امتحانات','--violet','i-book'],ppl:['ناس ومناسبات','--plum','i-gift'],hol:['إجازات','--red','i-flag']};
let CM='month',CC=noon(),CD='',tqL={},tqPast=0;
/* كل مصدر بيرجّع حاجاته في اليوم ده. a: المبلغ، سالب يعني هيطلع من جيبك. القسم المقفول من التفضيلات مابيظهرش */
function evA(d){const k=key(d),m=ymOf(d),now=ymOf(noon()),R=[],h=holiday(d),hash=p=>()=>location.hash=p,at=x=>gDay({day:x},m);
  if(h)R.push({t:h,c:'hol'});
  for(const x of S.items[k]||[])R.push({t:x.title,c:x.scope==='work'?'work':'task',time:x.time,done:!!x.done,x});
  if(!modOff('bill'))for(const b of S.bills)if((b.paid[m]||m>=now)&&key(at(b.d))===k)R.push({t:`فاتورة ${b.n}`,s:EGP(b.a),a:-b.a,c:'money',done:!!b.paid[m],go:()=>billSheet(b)});
  if(!modOff('gam'))for(const g of S.gams)for(let i=0;i<g.n;i++)if(gM(g,i)===m&&key(gDay(g,m))===k){if(g.log[m]||m>=now)R.push({t:`قسط ${g.name}`,s:EGP(g.amt),a:-g.amt,c:'money',done:!!g.log[m],go:hash('home')});if(i===g.turn-1)R.push({t:`قبض ${g.name}`,s:EGP(g.amt*g.n),a:g.amt*g.n,c:'money',done:!!g.got,go:hash('home')})}
  if(!modOff('notes'))for(const p of S.pages)if(p.day===k)R.push({t:`ورقة: ${p.t||'من غير عنوان'}`,c:'task',go:()=>ksGo(p.id)});
  if(!modOff('study'))for(const b of S.books||[])if(b.end===k&&b.at<b.tot)R.push({t:`آخر معاد لـ«${b.n}»`,c:'exam',go:()=>lbGo(b)});
  if(!modOff('board'))for(const b of S.boards)for(const i of b.it)if(i.k==='goal'&&!i.ok&&i.due===k)R.push({t:`حلم: ${i.t}`,c:'task',go:()=>{lwId=b.id;location.hash='board'}});
  if(!modOff('work'))for(const j of S.jobs)if(j.due===k)R.push({t:`تسليم ${j.n}`,c:'work',done:!!j.dn,go:()=>{WP=j.id;location.hash='work'}});
  if(!modOff('study'))for(const h of S.hand)if(!h.ok&&h.d===k)R.push({t:`تسليم ${h.n}`,c:'exam',go:hash('study')});
  if(!modOff('body'))for(const v of S.visits)if(v.d===k)R.push({t:`${VK[v.k][0]}: ${v.n}`,time:v.t||'',c:'ppl',done:!!v.ok,go:hash('body')});
  if(!modOff('study'))for(const x of S.subj)if(x.exam===k)R.push({t:`امتحان ${x.n}`,c:'exam',go:hash('study')});
  if(!modOff('occ'))for(const o of S.dates)if(o.d===k||(o.y&&o.d.slice(5)===k.slice(5)))R.push({t:o.n,c:'ppl',go:()=>occSheet(o)});
  if(!modOff('people')){for(const x of S.duty){if(x.k==='bday'?x.d.slice(5)===k.slice(5):!(x.done)&&key(dutyN(x).d)===k)R.push({t:`${KD[x.k][0]}: ${x.who}`,c:'ppl',go:hash('people')})}
    for(const x of S.debts)if(dRem(x)&&x.due===k)R.push({t:x.dir==='me'?`ليك عند ${x.who}`:`عليك لـ ${x.who}`,s:EGP(dRem(x)),a:x.dir==='me'?dRem(x):-dRem(x),c:'money',go:hash('people')})}
  if(!modOff('rama'))for(const x of S.rama.inv)if(x.d===k&&!x.iid)R.push({t:x.side==='me'?`عازم ${x.who}`:`معزوم عند ${x.who}`,c:'ppl',go:hash('ramadan')});
  return R.sort((a,b)=>(a.c==='hol'?-1:b.c==='hol'?1:0)||(a.time||'99').localeCompare(b.time||'99'))}
const evs=d=>evA(d).filter(e=>!S.prefs.cal.includes(e.c));
const tqHij=new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{day:'numeric'}), tqWd=d=>fmt(d,{weekday:'long'}), tqOpen=l=>l.filter(e=>!e.done&&e.c!=='hol'), tqN=n=>n===1?'حاجة واحدة':n===2?'حاجتين':`${ar(n)} ${n<11?'حاجات':'حاجة'}`, tqOut=l=>l.reduce((a,e)=>a+(!e.done&&e.a<0?-e.a:0),0), tqSm=()=>innerWidth<821;
/* معادين بينهم أقل من نص ساعة يبقوا خبطوا في بعض */
const tqHitL=l=>{const T=l.filter(e=>e.time&&!e.done),R=[];T.forEach((e,i)=>{const n=T[i+1];if(n&&mins(n.time)-mins(e.time)<30)R.push([e,n])});return R};

function vCal(){if(CD!==key(day)){CD=key(day);CC=day}
  const y=CC.getFullYear(),m=CC.getMonth(),wk=CM==='week',f=new Date(y,m,1,12),s=satOf(wk?CC:f),len=new Date(y,m+1,0).getDate(),t=key(noon()),G=$('#cGrid'),P=wk?[...Array(7)].map((_,i)=>add(s,i)):[...Array(len)].map((_,i)=>add(f,i));
  tqL={};const get=d=>tqL[key(d)]??=evs(d);seg('#cMode',[['month','شهر'],['week','أسبوع'],['list','أجندة']],CM);
  $('#cTitle').textContent=wk?`${fmt(s,{day:'numeric',month:'long'})} إلى ${fmt(add(s,6),{day:'numeric',month:'long'})}`:fmt(CC,{month:'long',year:'numeric'});
  const cnt={};P.forEach(d=>evA(d).forEach(e=>cnt[e.c]=(cnt[e.c]||0)+1));
  $('#cFil').innerHTML=Object.entries(CK).map(([k,[n,c,i]])=>`<button data-c="${k}" style="--k:var(${c})" aria-pressed="${!S.prefs.cal.includes(k)}"><svg aria-hidden="true"><use href="#${i}"/></svg>${n}<b>${cnt[k]?ar(cnt[k]):''}</b></button>`).join('');
  tqIns(P,get,t,wk);
  G.innerHTML=CM==='list'?tqList(P,get,t):wk?tqSm()?tqList(P,get,t,1):tqWeek(P,get,t):tqMonth(s,Math.ceil((((f.getDay()+1)%7)+len)/7)*7,m,get,t);
  get(day);calDay()}
const tqPill=(e,k,i,tm)=>`<button class="tq-e ${e.done?'fin1':''}" tabindex="-1" data-k="${k}" data-i="${i}" ${e.x?`data-mv="${e.x.id}"`:''} style="--k:var(${CK[e.c][1]})" title="${esc(e.t)}">${tm&&e.time?`<time>${clock(e.time)}</time> `:''}${esc(e.t)}</button>`;
function tqMonth(s,n,m,get,t){return`<div class="tq-m">${[...Array(7)].map((_,i)=>`<span class="tq-w">${tqWd(add(s,i)).replace('ال','')}</span>`).join('')}${[...Array(n)].map((_,i)=>{const d=add(s,i),k=key(d),l=get(d),h=l.find(e=>e.c==='hol'),O=tqOpen(l),dn=l.filter(e=>e.done).length,mx=O.length>3?2:3;
  return`<div class="tq-c ${d.getMonth()!==m?'out':''} ${k===t?'now':''} ${k<t?'past':''} ${d.getDay()===5?'fri':''} ${h?'hol':''} ${k===key(day)?'sel':''}" data-k="${k}"><button class="tq-d" data-k="${k}" aria-pressed="${k===key(day)}" aria-label="${fmt(d,{weekday:'long',day:'numeric',month:'long'})}، ${h?esc(h.t)+'، ':''}${O.length?tqN(O.length):dn?'خلص كله':'فاضي'}"><b>${ar(d.getDate())}</b><small>${tqHij.format(d)}</small></button>${h?`<span class="tq-h">${esc(h.t)}</span>`:''}<div class="tq-l">${O.slice(0,mx).map(e=>tqPill(e,k,l.indexOf(e))).join('')}${O.length>mx?`<span class="tq-r">و${tqN(O.length-mx)} كمان</span>`:''}</div>${dn?`<span class="tq-ok">${CHECK}${O.length?`خلص ${ar(dn)}`:'خلص كله'}</span>`:''}</div>`}).join('')}</div>`}
/* الأسبوع بالساعة. المهمة مالهاش مدة، فبتترسم كساعة تقريبًا، واللي وقتهم متداخل بيقفوا جنب بعض */
const TQH=56;let tqLo=8;
function tqWeek(P,get,t){const T=P.flatMap(d=>get(d).filter(e=>e.time).map(e=>mins(e.time)));tqLo=Math.min(8,...T.map(v=>Math.floor(v/60)));const hi=Math.min(24,Math.max(22,...T.map(v=>Math.floor(v/60)+1))),H=hi-tqLo,nw=tkNowM();
  const col=d=>{const k=key(d),l=get(d),E=l.filter(e=>e.time);let B=[],end=-1,out='';const flush=()=>{const n=Math.max(1,...B.map(b=>b.g+1));out+=B.map(({e,g})=>`<div class="tq-b" style="top:${(mins(e.time)-tqLo*60)/60*TQH}px;inset-inline-start:${g/n*100}%;width:${100/n}%">${tqPill(e,k,l.indexOf(e),1)}</div>`).join('');B=[]};
    for(const e of E){const v=mins(e.time);if(v>=end)flush();const g=[...Array(9).keys()].find(g=>!B.some(b=>b.g===g&&b.z>v));B.push({e,g,z:v+50});end=Math.max(end,v+50)}flush();
    return`<div class="tq-col ${k===t?'now':''} ${d.getDay()===5?'fri':''}" data-k="${k}" style="height:${H*TQH}px">${out}${k===t&&nw>=tqLo*60&&nw<hi*60?`<i class="tq-now" style="top:${(nw-tqLo*60)/60*TQH}px"></i>`:''}</div>`};
  return`<div class="tq-wk"><span></span>${P.map(d=>{const k=key(d),O=tqOpen(get(d)).length;return`<button class="tq-hd ${k===t?'now':''} ${k===key(day)?'sel':''}" data-k="${k}" aria-pressed="${k===key(day)}"><small>${tqWd(d).replace('ال','')}</small><b>${ar(d.getDate())}</b><em>${O?tqN(O):'فاضي'}</em></button>`}).join('')}
  <span class="tq-al">أي وقت</span>${P.map(d=>{const k=key(d),l=get(d);return`<div class="tq-any" data-k="${k}">${l.filter(e=>!e.time).map(e=>tqPill(e,k,l.indexOf(e))).join('')}</div>`}).join('')}
  <div class="tq-hs" style="height:${H*TQH}px">${[...Array(H)].map((_,i)=>`<span style="top:${i*TQH}px">${clock(String(tqLo+i).padStart(2,'0')+':00').replace(':٠٠','')}</span>`).join('')}</div>${P.map(col).join('')}</div><p class="fdc">دوس على أي ساعة فاضية تضيف فيها معاد، أو اسحب المهمة لساعة أو يوم تاني.</p>`}
const tqRow=(e,k,i)=>`<li class="tq-i ${e.done?'fin1':''}" style="--k:var(${CK[e.c][1]})">${e.x?`<button class="chk" data-k="${k}" data-i="${i}" aria-pressed="${e.done}" aria-label="${e.done?'رجّع':'خلّص'} ${esc(e.t)}"><span class="box">${CHECK}</span></button>`:`<span class="tq-ic"><svg aria-hidden="true"><use href="#${CK[e.c][2]}"/></svg></span>`}${e.x||e.go?`<button class="op" data-k="${k}" data-i="${i}">`:'<div class="op">'}${esc(e.t)}<small>${[e.time&&clock(e.time),e.x?.prj&&esc(e.x.prj),CK[e.c][0],!e.x&&e.done&&'خلصت'].filter(Boolean).join('، ')}</small>${e.x||e.go?'</button>':'</div>'}${e.s?`<b class="${e.a>0?'in':''}">${e.s}</b>`:''}</li>`;
function tqList(P,get,t,all7){const D=P.filter(d=>all7||get(d).length),old=D.filter(d=>key(d)<t),L=all7||tqPast||old.length===D.length?D:D.filter(d=>key(d)>=t);
  return(L.length<D.length?`<button class="btn quiet wide" data-past="1">هات اللي فات من الشهر</button>`:'')+(L.map(d=>{const k=key(d),l=get(d);return`<section class="tq-ag ${k===t?'now':''}"><button class="tq-ad" data-k="${k}" aria-pressed="${k===key(day)}" aria-label="افتح ${when(k)}"><b>${ar(d.getDate())}</b><span>${tqWd(d)}<small>${k===t?'النهاردة':`${tqHij.format(d)} هجري`}</small></span></button><ul>${l.map((e,i)=>tqRow(e,k,i)).join('')||'<li class="empty">فاضي</li>'}</ul></section>`}).join('')||'<p class="empty">مفيش حاجة متسجلة في الشهر ده. دوس على أي يوم وضيف.</p>')}
/* الملخص: أربع إجابات سريعة، وكل واحدة بتفتح يومها */
function tqIns(P,get,t,wk){const nm=wk?'الأسبوع':'الشهر',F=P.filter(d=>key(d)>=t),R=[],go=d=>key(d);let nx=null;for(let i=0;i<90&&!nx;i++){const d=add(noon(),i),e=evA(d).find(e=>['exam','ppl','hol'].includes(e.c)&&!e.done);if(e)nx=[d,e,i]}
  R.push(nx?['i-gift','--plum','أقرب مناسبة',nx[1].t,nx[2]===0?'النهاردة':nx[2]===1?'بكرة':`فاضل ${nDay(nx[2])}`,go(nx[0])]:['i-gift','--plum','أقرب مناسبة','مفيش قريب','ضيف عيد ميلاد أو امتحان','']);
  const M=P.map(d=>[d,tqOut(evA(d))]).filter(x=>x[1]),sum=M.reduce((a,x)=>a+x[1],0),big=[...M].sort((a,b)=>b[1]-a[1])[0];R.push(sum?['i-wallet','--teal',`لسه هتدفع ${wk?'الأسبوع ده':'الشهر ده'}`,EGP(sum),M.length>1?`أتقل يوم ${when(key(big[0]))}، ${EGP(big[1])}`:when(key(big[0])),go(big[0])]:['i-wallet','--teal',`مطلوب منك في ${nm}`,'ولا مليم','مفيش فواتير ولا أقساط مستنية','']);
  const B=(F.length?F:P).map(d=>[d,tqOpen(evA(d)).length]).sort((a,b)=>b[1]-a[1])[0];R.push(B?.[1]?['i-chart','--mango','أزحم يوم',when(go(B[0])),`عليه ${tqN(B[1])}`,go(B[0])]:['i-chart','--mango','أزحم يوم','مفيش زحمة',`${nm} رايق`,'']);
  const X=F.map(d=>[d,tqHitL(evA(d))[0]]).find(x=>x[1]),fr=F.find(d=>!evA(d).filter(e=>e.c!=='hol').length);R.push(X?['i-bell','--red','معادين خبطوا في بعض',`${X[1][0].t} و${X[1][1].t}`,`${when(go(X[0]))}، ${clock(X[1][0].time)}`,go(X[0]),1]:fr?['i-sun','--sky','أول يوم فاضي',when(go(fr)),'ينفع لخروجة أو راحة',go(fr)]:['i-sun','--sky','أول يوم فاضي',F.length?'مفيش':`${nm} ده عدّى`,F.length?`${nm} كله مشغول`:'قلّب لقدام تلاقي الفاضي','']);
  $('#cIns').innerHTML=R.map(([i,c,h,b,s,k,w])=>`<li><button data-k="${k}" ${k?'':'disabled'} class="${w?'warn':''}" style="--k:var(${c})"><svg aria-hidden="true"><use href="#${i}"/></svg><span><small>${h}</small><b>${esc(b)}</b><em>${esc(s)}</em></span></button></li>`).join('')}

/* النتيجة: ورقة اليوم المختار */
let tqLeaf='';
function calDay(){const k=key(day),l=tqL[k]??=evs(day),old=$('#cN')?.value||'',O=tqOpen(l),X=tqHitL(l),nx=O.find(e=>e.time&&(k!==key(noon())||mins(e.time)>=tkNowM())),h=l.find(e=>e.c==='hol'),out=tqOut(l),G=[['بمواعيد',l.filter(e=>e.time)],['في أي وقت',l.filter(e=>e.x&&!e.time)],['فلوس ومناسبات',l.filter(e=>!e.x)]].filter(g=>g[1].length);
  $('#cDay').innerHTML=`<div class="tq-leaf"><div class="tq-top"><i></i><i></i><span>${fmt(day,{month:'long',year:'numeric'})}</span></div><div class="tq-num"><small>${tqWd(day)}${isToday()?'، النهاردة':''}</small><b>${ar(day.getDate())}</b><p>${cal(day,'islamic-umalqura')}<br>${cal(day,'coptic')}</p></div></div>
  <p class="tq-say">${h?`${esc(h.t)}، إجازة سعيدة. `:''}${O.length?`عليك ${tqN(O.length)}${nx?`، أقربها ${esc(nx.t)} ${clock(nx.time)}`:''}${out?`، ومطلوب ${EGP(out)}`:''}.`:l.some(e=>e.done)?'خلصت كل اللي عليك، الله ينوّر.':'يوم فاضي. ارتاح، أو ضيف له حاجة.'}</p>
  ${X.map(([a,b])=>`<div class="tq-hit"><span>«${esc(a.t)}» و«${esc(b.t)}» في نفس الوقت تقريبًا</span><button class="btn quiet" data-k="${k}" data-i="${l.indexOf(b)}">غيّر المعاد</button></div>`).join('')}
  ${G.map(([n,L])=>`<h3>${n}</h3><ul>${L.map(e=>tqRow(e,k,l.indexOf(e))).join('')}</ul>`).join('')}
  <form class="addh"><input id="cN" aria-label="ضيف لليوم ده" placeholder="ضيف: غدا مع كريم ٣ العصر" autocomplete="off" value="${esc(old)}"><button class="btn solid">ضيف</button></form><div class="dbtn"><a class="btn quiet" href="#today">افتح اليوم</a>${pageOn('week')?`<a class="btn quiet" href="#week/${k}">جرد اليوم</a>`:''}</div>`;
  if(tqLeaf&&tqLeaf!==k&&V==='calendar'&&!calm.matches)$('#cDay .tq-num').animate([{transform:'perspective(700px) rotateX(-38deg)',opacity:.3},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'});tqLeaf=k}
$('#cMode').onclick=e=>{const v=e.target.dataset.v;if(v){CM=v;CC=day;tqPast=0;vCal()}};
$('#cFil').onclick=e=>{const c=e.target.closest('button')?.dataset.c;if(!c)return;const L=S.prefs.cal;S.prefs.cal=L.includes(c)?L.filter(x=>x!==c):[...L,c];save();vCal();$(`#cFil [data-c=${c}]`).focus()};
/* تقليب الشهور بيغيّر المعروض بس، واليوم المفتوح بيفضل زي ما هو */
const cStep=n=>{tqPast=0;CC=CM==='week'?add(CC,7*n):new Date(CC.getFullYear(),CC.getMonth()+n,1,12);vCal();slideX($('#cGrid'),n)};
$('#cPrev').onclick=()=>cStep(-1);$('#cNext').onclick=()=>cStep(1);$('#cNow').onclick=()=>{CC=noon();setDay(noon())};
const tqGo=k=>{setDay(dk(k));if(innerWidth<1081)$('#cDay').scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'})};
$('#cIns').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k){CC=dk(k);tqGo(k)}};
/* فتح حاجة أو تعليمها، من الشبكة أو الأجندة أو النتيجة */
const tqAct=e=>{const b=e.target.closest('[data-i]');if(!b)return 0;const v=tqL[b.dataset.k]?.[b.dataset.i];if(!v)return 1;if(b.matches('.chk')){mark(v.x);save();press(b,v.x.done);setTimeout(render,calm.matches?0:300)}else v.x?openTask(v.x.id):v.go?v.go():tqGo(b.dataset.k);return 1};
$('#cGrid').onclick=e=>{if(e.target.dataset.past){tqPast=1;return vCal()}if(tqAct(e))return;const c=e.target.closest('.tq-col');if(c){const r=c.getBoundingClientRect(),v=tqLo*60+Math.floor((e.clientY-r.top)/TQH*2)*30;return itemSheet('',{date:c.dataset.k,time:tqHM(v),st:1})}
  const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;tqGo(k);$(`#cGrid button[data-k="${k}"]:not([data-i])`)?.focus({preventScroll:true})};
const tqHM=v=>{v=clamp(v,0,1410);return`${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`};
/* سحب مهمة ليوم أو ساعة تانية بالماوس. على الموبايل السحب بيقلّب الشهر */
{const G=$('#cGrid');let p=null;const at=e=>document.elementsFromPoint(e.clientX,e.clientY).find(n=>n.matches?.('.tq-c,.tq-col,.tq-any')),clr=()=>G.querySelectorAll('.drop').forEach(n=>n.classList.remove('drop'));
  G.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-mv]');if(!b||e.pointerType!=='mouse'||e.button)return;e.stopPropagation();p={b,x:e.clientX,y:e.clientY,o:e.clientY-b.getBoundingClientRect().top,on:0}},true);
  addEventListener('pointermove',e=>{if(!p)return;const x=e.clientX-p.x,y=e.clientY-p.y;if(!p.on){if(Math.hypot(x,y)<6)return;p.on=1;p.b.classList.add('up')}p.b.style.transform=`translate(${x}px,${y}px)`;const o=at(e);clr();o?.classList.add('drop')});
  const end=e=>{if(!p)return;const{b,on,o:off}=p;p=null;if(!on)return;const c=e.type==='pointerup'&&at(e);b.style.transform='';b.classList.remove('up');clr();const eat=x=>{x.stopPropagation();x.preventDefault()};G.addEventListener('click',eat,true);setTimeout(()=>G.removeEventListener('click',eat,true),50);
    const o=c&&loc(b.dataset.mv);if(!o)return;const k=c.dataset.k,s=snap();let tm=o.x.time;if(c.matches('.tq-col'))tm=tqHM(tqLo*60+Math.round((e.clientY-off-c.getBoundingClientRect().top)/TQH*2)*30);else if(c.matches('.tq-any'))tm=undefined;if(k===o.k&&tm===o.x.time)return;o.x.time=tm;if(k!==o.k)moveTo(o,k);put(s,`اتنقلت ${when(k)}${tm?`، ${clock(tm)}`:''}`)};
  addEventListener('pointerup',end);addEventListener('pointercancel',end)}
drag($('#cGrid'),{move:x=>$('#cGrid').style.transform=`translateX(${x}px)`,end:(x,y,v,c)=>{const G=$('#cGrid'),go=!c&&Math.sign(v||x)===Math.sign(x)&&(Math.abs(x)>G.offsetWidth*.28||Math.abs(v)>.5);G.style.transform='';if(go)cStep(x>0?1:-1);else if(!calm.matches)G.animate([{transform:`translateX(${x}px)`},{transform:'none'}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)'})}});
$('#cDay').onsubmit=e=>{e.preventDefault();const i=$('#cN');addFrom(i,{},day);const n=$('#cN');if(!i.value)n.value='';n.focus()};$('#cDay').onclick=tqAct;
matchMedia('(max-width:820px)').addEventListener('change',()=>V==='calendar'&&vCal());
