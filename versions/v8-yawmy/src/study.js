/* ═════════ v7: مذاكرتي ═════════
   الدرس: {t, d خلص, at خلص يوم إيه, r اتراجع كام مرة, lr آخر مراجعة}. المراجعات بعد ١ و٣ و٧ أيام من يوم ما خلص،
   ولو اتأخرت عن واحدة، اللي بعدها بتتزق على قدها.
   الكتاب أو الكورس: {id, n, u (p صفحة، l درس، v فيديو), tot, at وصلت لفين, c, end, log[يوم]} */
const RVG=[1,3,7], BU={p:['صفحة','صفحة واحدة','صفحتين','صفحات'],l:['درس','درس واحد','درسين','دروس'],v:['فيديو','فيديو واحد','فيديوهين','فيديوهات'],m:['محاضرة','محاضرة واحدة','محاضرتين','محاضرات']};
const nU=(n,u)=>n===1?BU[u][1]:n===2?BU[u][2]:`${ar(n)} ${n>=3&&n<=10?BU[u][3]:BU[u][0]}`;
function tpSet(t,on,k=key(noon())){t.d=+!!on;if(on){t.at=k;t.r=0;delete t.lr}else{delete t.at;delete t.r;delete t.lr}}
function rvNx(t){if(!t.d||!t.at||(t.r||0)>=3)return null;const r=t.r||0,a=key(add(dk(t.at),RVG[r]));if(!r||!t.lr)return a;const b=key(add(dk(t.lr),RVG[r]-RVG[r-1]));return a>b?a:b}
const rvAll=()=>S.subj.flatMap(x=>x.topics.map((t,i)=>({x,t,i,k:rvNx(t)}))).filter(o=>o.k).sort((a,b)=>a.k.localeCompare(b.k)), rvDue=(k=key(noon()))=>rvAll().filter(o=>o.k<=k);
const rvLate=k=>Math.round((noon()-dk(k))/864e5), rvTxt=t=>{if(!t.d)return'';if((t.r||0)>=3)return'ثبت';const k=rvNx(t);return!k?'':rvLate(k)>=0?'راجعه النهاردة':`مراجعة ${rvLate(k)===-1?'بكرة':`بعد ${nDay(-rvLate(k))}`}`};
const rvYes=t=>{t.r=(t.r||0)+1;t.lr=key(noon());const l=t.rl??=[];if(!l.includes(t.lr))l.push(t.lr)}, rvNo=t=>{t.at=t.fg=key(noon());t.r=0;delete t.lr};
const subSeg=v=>({k:'s',l:'المادة',t:'seg',v:v||S.subj[0]?.id,o:S.subj.map(x=>[x.id,esc(x.n)])}), needSub=()=>S.subj.length?0:(toast('ضيف مادة الأول'),subjSheet(),1);
/* الدرس خلص أو رجع: ومهمته في جدول الأيام معاه */
const tpIs=(o,s,t)=>o.tp?.s===s&&(o.tp.i?o.tp.i===t.id:o.tp.t===t.t);
function tpDone(x,t,on){tpSet(t,on);all().forEach(o=>{if(tpIs(o.x,x.id,t)&&!!o.x.done!==!!on){o.x.done=!!on;o.x.st=on?'done':'todo'}})}

/* ── ١: امتحاناتي وتسليماتي، ومعاهم: هتلحق ولا لأ ── */
const nLes=n=>nU(n,'l');
function exSay(x){const e=toExam(x),rem=x.topics.filter(t=>!t.d).length;if(!x.topics.length)return['اكتب دروسها وأقولك هتلحق ولا لأ',''];if(!rem)return['خلصت المنهج، فاضل تراجع بس','ok'];if(e<=0)return[`فاضل ${nLes(rem)}`,'bad'];
  const need=rem/e,done=x.topics.filter(t=>t.at&&rvLate(t.at)<14).length/14,say=need>=1?`${nLes(Math.ceil(need))} في اليوم`:`درس كل ${nDay(Math.floor(1/need))}`;return[`فاضل ${nLes(rem)}، ${say} يكفّي`,done>=need?'ok':need>=1.5?'bad':'mid']}
const EXW={ok:'هتلحق',mid:'شد حيلك',bad:'طوارئ'};
function vExam(){const L=[...S.subj.filter(x=>x.exam&&toExam(x)>=0).map(x=>({x,d:x.exam})),...S.hand.filter(h=>!h.ok).map(h=>({h,d:h.d}))].sort((a,b)=>a.d.localeCompare(b.d));
  $('#xmL').innerHTML=L.map(o=>{const n=-rvLate(o.d),big=`<span class="s7d ${n<=2?'hot':''}" style="--c:${SC5[(o.x||subjOf(o.h.s))?.c]||SC5[0]}"><b>${n<0?'فات':n===0?'النهاردة':n===1?'بكرة':ar(n)}</b>${n>1?`<small>${n<=10?'أيام':'يوم'}</small>`:''}</span>`;
    if(o.h){const x=subjOf(o.h.s);return`<li data-h="${o.h.id}">${big}<span>تسليم ${esc(o.h.n)}<small>${x?esc(x.n)+'، ':''}${when(o.d)}</small></span><button class="btn quiet" data-ok="1">سلّمته</button><button class="ed" data-ed="1" aria-label="عدّل ${esc(o.h.n)}">عدّل</button></li>`}
    const[s,c]=exSay(o.x);return`<li data-x="${o.x.id}">${big}<span>امتحان ${esc(o.x.n)}<small>${when(o.d)}</small><small>${s}</small></span>${c?`<em class="s7e ${c}">${EXW[c]}</em>`:''}<button class="ed" data-ed="1" aria-label="عدّل امتحان ${esc(o.x.n)}">عدّل</button></li>`}).join('')||'<li class="empty">مفيش امتحانات ولا تسليمات. ضيف أول معاد وأنا أعدّ لك الأيام.</li>'}
function dateSheet(){if(needSub())return;sheet({i:'i-cal',h:'معاد جديد',btn:'ضيف المعاد',f:[{k:'k',l:'إيه هو؟',t:'seg',v:'x',o:[['x','امتحان'],['h','تسليم']]},subSeg(),{k:'n',l:'اسم التسليم (لو تسليم)',p:'شيت ٣'},{k:'d',l:'يوم إيه؟',t:'date',v:'',req:'اختار اليوم'}],
  ok(v){if(v.d<key(noon()))return'اليوم ده عدّى';if(v.k==='h'&&!v.n)return'اكتب اسم التسليم';const s=snap();if(v.k==='x')subjOf(v.s).exam=v.d;else S.hand.push({id:uid(),n:v.n,s:v.s,d:v.d});put(s,'المعاد اتسجل')}})}
function handSheet(h){sheet({i:'i-cal',h:'عدّل التسليم',btn:'احفظ',f:[{k:'n',l:'اسمه',v:h.n,req:'اكتب اسمه'},...(S.subj.length?[subSeg(h.s)]:[]),{k:'d',l:'يوم إيه؟',t:'date',v:h.d,req:'اختار اليوم'}],ok(v){const s=snap();Object.assign(h,{n:v.n,d:v.d,s:v.s||h.s});put(s,'اتعدّل')},del(){const s=snap();S.hand=S.hand.filter(x=>x!==h);put(s,'اتمسح')},delTxt:'امسح التسليم'})}
$('#xmA').onclick=dateSheet;$('#xmL').onclick=e=>{const li=e.target.closest('li'),d=e.target.dataset;if(!li)return;if(li.dataset.x)return d.ed&&subjSheet(subjOf(li.dataset.x));const h=S.hand.find(x=>x.id===li.dataset.h);if(d.ok){const s=snap();h.ok=1;put(s,'اتسلّم، هم وانزاح')}else if(d.ed)handSheet(h)};

/* ── ٢: مذاكرة النهاردة. الكوباية بتتملي بالوقت اللي ذاكرته فعلًا (المؤقّت أو «سجّل وقت»)، وتحتها درس واحد تبدأ بيه وسببه.
   الترتيب: المراجعات اللي معادها جه، وبعدها أقرب امتحان، وبعده اللي بقالك كتير ما فتحتهاش. قبل الامتحان بيومين القايمة كلها ليه.
   t.fg: اليوم اللي الدرس اتحط فيه للمراجعة من غير ما يكون خلص فيه، عشان ما يتعدّش في «خلصت النهاردة» ── */
const stLast=id=>{const k=Object.keys(S.study).filter(k=>S.study[k][id]).sort().pop();return k?Math.max(0,rvLate(k)):14};
let tdFirst=null;
function stPick(){const all0=x=>x.topics.map((t,i)=>({x,t,i})),td=key(noon()),sos=S.subj.filter(x=>x.exam&&toExam(x)>=0&&toExam(x)<=2).sort((a,b)=>a.exam.localeCompare(b.exam)).find(x=>x.topics.some(t=>!t.d||((t.r||0)<3&&t.lr!==td)));let L;
  if(sos){const A=all0(sos);L=[...A.filter(o=>!o.t.d),...A.filter(o=>o.t.d&&(o.t.r||0)<3&&o.t.lr!==td).map(o=>({...o,rv:1}))]}
  else{const R=rvDue().map(o=>({...o,rv:1})),Q=S.subj.map(x=>{const U=all0(x).filter(o=>!o.t.d),e=toExam(x);return{U,p:(e!=null&&e>=0?U.length/(e+1)*10:1)+Math.min(14,stLast(x.id))/4}}).filter(q=>q.U.length).sort((a,b)=>b.p-a.p),N=[];for(let i=0;Q.some(q=>q.U[i]);i++)Q.forEach(q=>q.U[i]&&N.push(q.U[i]));L=[...R.slice(0,2),...N.slice(0,1),...R.slice(2),...N.slice(1)]}
  const f=tdFirst?L.findIndex(o=>o.x.id===tdFirst.s&&o.t.t===tdFirst.t):-1;if(f>0)L.unshift(...L.splice(f,1));return{sos,L}}
function tdWhy({x,t,rv}){if(rv){const n=t.at?rvLate(t.at):0;return`خلصته ${n<1?'النهاردة':n===1?'امبارح':`من ${nDay(n)}`}. بصّ عليه ١٠ دقايق قبل ما يطير.`}
  const e=toExam(x),rem=nLes(x.topics.filter(q=>!q.d).length),l=stLast(x.id);return e!=null&&e>=0?`الامتحان ${e===0?'النهاردة':e===1?'بكرة':`بعد ${nDay(e)}`}، ولسه عليك ${rem}.`:l>=7?`بقالك كتير ما فتحتش المادة دي، ولسه عليك ${rem}.`:`لسه عليك ${rem} في المادة دي.`}
function vToday(){const T=S.stm||60,td=key(noon()),{L,sos}=stPick(),tps=S.subj.flatMap(x=>x.topics.map((t,i)=>({x,t,i}))),old=tps.filter(o=>o.t.d&&!o.t.at).length,m=S.subj.reduce((a,x)=>a+studyMin(x.id,[td]),0),D=tps.filter(o=>o.t.d&&(o.t.lr===td||(o.t.at===td&&o.t.fg!==td))),nx=rvAll().find(o=>o.k>td),o=L[0];
  $('#tdH').textContent=sos?`خطة طوارئ: امتحان ${sos.n} ${when(sos.exam)}`:'مذاكرة النهاردة';$('#tdG').hidden=!S.subj.length;$('#tdF').style.transform=`scaleY(${Math.min(1,m/T)})`;seg('#tdT',[[30,'نص ساعة'],[60,'ساعة'],[120,'ساعتين']],T);
  $('#tdP').innerHTML=m>=T?`<b>ذاكرت ${hrs(m)}</b> الكوباية اتملت، عملت اللي عليك`:m?`<b>ذاكرت ${hrs(m)}</b> فاضل ${hrs(T-m)} والكوباية تتملي`:'<b>لسه ما ذاكرتش</b> كل ما تذاكر، الكوباية تتملي';
  const bk=c=>`<i class="swt" style="background:${SC5[c]}"></i>`, at=o=>`data-s="${o.x.id}" data-i="${o.i}"`, B=S.subj.map(x=>`<button class="n7r" data-sj="${x.id}">${bk(x.c)}<span>${esc(x.n)}<small>${x.topics.length?'دروسها خلصت، ذاكرها تاني':'لسه ما كتبتش دروسها'}</small></span><em>ذاكر</em></button>`).join('');
  $('#tdL').innerHTML=(o?`<article class="n7" style="--c:${SC5[o.x.c]}" ${at(o)}><small>${o.rv?'راجع':m||D.length?'كمّل بـ':'ابدأ بـ'}</small><h3>${esc(o.t.t)}</h3><p><b>${esc(o.x.n)}:</b> ${tdWhy(o)}</p><div class="dbtn">${o.rv?'<button class="btn go" data-y="1">راجعته</button><button class="btn quiet" data-n="1">نسيته</button>':'<button class="btn go" data-go="1">ذاكر دلوقتي</button><button class="btn quiet" data-fin="1">خلصته</button>'}<button class="btn quiet" data-lg="1">سجّل وقت</button></div></article>${L.length>1?`<h3 class="n7h">وبعده${L.length>4?`<small>و${nU(L.length-4,'l')} كمان</small>`:''}</h3>${L.slice(1,4).map(q=>`<button class="n7r" data-up="1" ${at(q)}>${bk(q.x.c)}<span>${esc(q.t.t)}<small>${esc(q.x.n)}، ${q.rv?'مراجعة':'درس جديد'}</small></span><em>هاته الأول</em></button>`).join('')}`:''}`
    :S.subj.length?`<div class="n7 n7e"><h3>مفيش دروس مستنياك</h3><p>${nx?`المراجعة الجاية: ${esc(nx.t.t)}، ${when(nx.k)}.`:'ضيف دروس جديدة من «عدّل» في كارت المادة.'}</p></div><h3 class="n7h">عايز تذاكر برضه؟ اختار مادة</h3>${B}`
    :`<div class="n7 n7e"><h3>ضيف أول مادة</h3><p>اكتب دروسها ومعاد امتحانها، وأنا أقولك كل يوم تبدأ بإيه.</p><div class="dbtn"><button class="btn go" data-ns="1">ضيف مادة</button></div></div>`)
    +(D.length?`<h3 class="n7h">خلصت النهاردة</h3><ul class="n7d">${D.map(q=>`<li>${CHECK}<span>${q.t.lr===td?'راجعت ':''}${esc(q.t.t)}</span></li>`).join('')}</ul>`:'');
  $('#rvO').hidden=!old;$('#rvOt').textContent=old===1?'عندك درس خلصته من زمان، أفكّرك تراجعه؟':`عندك ${old===2?'درسين خلصتهم':`${ar(old)} ${old<11?'دروس':'درس'} خلصتهم`} من زمان، أفكّرك تراجعهم؟`}
$('#tdT').onclick=e=>{const v=+e.target.closest('button')?.dataset.v;if(v){S.stm=v;save();vToday()}};
$('#tdL').onclick=e=>{const b=e.target.closest('button'),d=b?.dataset;if(!b)return;if(d.ns)return subjSheet();if(d.sj)return studyNow(d.sj);const h=b.closest('[data-s]'),x=subjOf(h.dataset.s),t=x?.topics[h.dataset.i];if(!t)return;
  if(d.up){tdFirst={s:x.id,t:t.t};vToday();return $('.n7 .btn').focus({preventScroll:true})}if(d.go){studyNow(x.id);return toast(`الكوباية على ${t.t}، دوس ابدأ`)}if(d.lg)return logStudy(x);const s=snap();
  if(d.fin){tpDone(x,t,1);put(s,'عاش. هفكّرك تراجعه بكرة')}else if(d.n){rvNo(t);put(s,'ولا يهمك، هفكّرك بيه بكرة ونبدأ من الأول')}
  else if(!t.at){tpSet(t,1);put(s,'عاش. هفكّرك تراجعه بكرة')}else{rvYes(t);put(s,t.r>=3?`«${t.t}» ثبت في دماغك، مش هيطير`:`عاش. المراجعة الجاية ${when(rvNx(t))}`)}$('.n7 .btn')?.focus({preventScroll:true})};
/* الدروس القديمة بتدخل على مهلها: ٣ في اليوم */
$('#rvOb').onclick=()=>{const s=snap();S.subj.flatMap(x=>x.topics).filter(t=>t.d&&!t.at).forEach((t,i)=>{const k=key(add(noon(),Math.floor(i/3)));tpSet(t,1,k);t.fg=k});put(s,'تمام، ٣ في اليوم من بكرة')};

/* ── ٣: موادي، بكارت الكشكول. أسئلتي قايمة بسيطة: اكتب، وعلّم لما تفهم ── */
function grTxt(g){if(!g)return'';const tot=g.of+g.fin,need=Math.ceil(g.want/100*tot-g.got-1e-9);return need<=0?`ضمنت ${ar(g.want)}٪ من قبل الفاينال`:need>g.fin?`${ar(g.want)}٪ بقت بعيدة، أقصى حاجة ${ar(Math.floor((g.got+g.fin)/tot*100))}٪`:`محتاج ${ar(need)} من ${ar(g.fin)} في الفاينال عشان تجيب ${ar(g.want)}٪`}
const qOk=q=>q.ok??!!q.a;
function vSubj(){const w=wkKeys(),keep={};document.querySelectorAll('#stL .s7i input').forEach(i=>{if(i.value)keep[i.closest('.kash').dataset.id]=i.value});
  $('#stL').innerHTML=S.subj.map(x=>{const n=x.topics.length,d=x.topics.filter(t=>t.d).length,e=toExam(x),m=studyMin(x.id,w);
  return`<article class="kash" style="--c:${SC5[x.c]}" data-id="${x.id}"><header><h3>${esc(x.n)}</h3><p class="${e!=null&&e>=0&&e<=7?'hot':''}">${exTxt(e)}</p></header><div class="kb"><div class="bar"><i style="transform:scaleX(${n?d/n:0})"></i></div><p>${n?`${ar(Math.round(d/n*100))}٪، ${ar(d)} من ${ar(n)} دروس`:'مفيش دروس لسه'}، ${m?hrs(m)+' الأسبوع ده':'من غير وقت الأسبوع ده'}</p>
  <ul>${x.topics.map((t,i)=>`<li><button class="chk" data-i="${i}" aria-pressed="${!!t.d}"><span class="box">${CHECK}</span><span class="lbl">${esc(t.t)}</span></button>${rvTxt(t)?`<small class="rvs ${t.r>=3?'ok':''}">${rvTxt(t)}</small>`:''}</li>`).join('')||'<li class="empty">اكتب الدروس من «عدّل».</li>'}</ul>
  <h4>أسئلتي</h4><ul>${(x.qs||[]).map(q=>`<li><button class="chk" data-q="${q.id}" aria-pressed="${qOk(q)}"><span class="box">${CHECK}</span><span class="lbl">${esc(q.q)}</span></button><button class="s7n" data-qx="${q.id}" aria-label="امسح سؤال ${esc(q.q)}">امسح</button>${q.a?`<small class="s7o">${esc(q.a)}</small>`:''}</li>`).join('')}</ul><form class="s7i"><input aria-label="سؤال في ${esc(x.n)}" placeholder="إيه اللي مش فاهمه؟" maxlength="200" autocomplete="off"><button class="btn quiet">ضيف</button></form>
  <h4>درجاتي</h4><div class="s7r"><p>${grTxt(x.gr)||'محتاج كام في الفاينال؟'}</p><button class="btn quiet" data-gr="1">${x.gr?'عدّل درجاتي':'احسبها'}</button></div>
  <div class="dbtn"><button class="btn go" data-go="1">ذاكر بكوباية شاي</button><button class="btn quiet" data-pl="1">وزّع الباقي</button><button class="btn quiet" data-lg="1">سجّل وقت</button><button class="btn quiet" data-ed="1">عدّل</button></div></div></article>`}).join('')||'<div class="panel blank"><h3>مفيش مواد لسه</h3><p>ضيف أول مادة بدروسها ومعاد امتحانها، والباقي عليّا.</p></div>';
  for(const id in keep){const i=$(`.kash[data-id="${id}"] .s7i input`);if(i)i.value=keep[id]}}
function grSheet(x){const g=x.gr;sheet({i:'i-chart',h:`درجات ${x.n}`,note:'اجمع الميدترم وأعمال السنة والكويزات مع بعض.',btn:'احسبها',f:[{k:'got',l:'جبت كام لحد دلوقتي؟',t:'num',v:g?.got??'',w:0},{k:'of',l:'من كام؟',t:'num',v:g?.of??40,w:0,req:'اكتب من كام'},{k:'fin',l:'الفاينال من كام؟',t:'num',v:g?.fin??60,w:0,req:'اكتب الفاينال من كام'},{k:'want',l:'عايز كام في المية؟',t:'num',v:g?.want??85,w:0,req:'اكتب النسبة'}],ok(v){if(v.got>v.of)return'اللي جبته أكتر من الدرجة كلها، راجعها';if(v.want>100)return'النسبة آخرها ١٠٠';const s=snap();x.gr={got:v.got,of:v.of,fin:v.fin,want:v.want};put(s,grTxt(x.gr))},del:g?()=>{const s=snap();delete x.gr;put(s,'الدرجات اتمسحت')}:0,delTxt:'امسح الدرجات'})}
$('#stA').onclick=()=>subjSheet();
$('#stL').onsubmit=e=>{e.preventDefault();const a=e.target.closest('.kash'),i=e.target.querySelector('input'),v=i.value.trim();if(!v)return i.focus();const x=subjOf(a.dataset.id),s=snap();i.value='';(x.qs??=[]).push({id:uid(),q:v,a:''});put(s,'السؤال اتسجل، علّم عليه لما تفهمه');$(`.kash[data-id="${x.id}"] .s7i input`)?.focus({preventScroll:true})};
$('#stL').onclick=e=>{const a=e.target.closest('.kash'),b=e.target.closest('button');if(!a||!b)return;const x=subjOf(a.dataset.id),d=b.dataset;
  if(b.matches('.chk')){const t=d.q?x.qs.find(q=>q.id===d.q):x.topics[d.i],on=d.q?t.ok=!qOk(t):(tpDone(x,t,!t.d),t.d);press(b,on);save();setTimeout(()=>{const f=document.activeElement===b;vStudy();if(f)$(`.kash[data-id="${x.id}"] .chk[data-${d.q?'q':'i'}="${d.q||d.i}"]`)?.focus({preventScroll:true})},calm.matches?0:240);if(on)toast(d.q?'فهمتها؟ الله ينوّر':x.topics.every(q=>q.d)?`خلّصت ${x.n} كلها، عاش`:'عاش. هفكّرك تراجعه بكرة')}
  else if(d.qx){const s=snap();x.qs=x.qs.filter(q=>q.id!==d.qx);put(s,'السؤال اتمسح')}
  else if(d.gr)grSheet(x);else if(d.go)studyNow(x.id);else if(d.pl)planStudy(x);else if(d.lg)logStudy(x);else if(d.ed)subjSheet(x)};

/* ── ٤: كورساتي وكتبي ── */
const bkGo=(b,n)=>{const v=clamp(n,0,b.tot),k=key(noon()),d=v-b.at;b.at=v;b.log[k]=Math.max(0,(b.log[k]||0)+d);if(!b.log[k])delete b.log[k];if(v>=b.tot){if(d)b.dn=k}else{delete b.dn;if(v&&d>0)b.st='now'}delete b.pa;return d};
const bkUrl=u=>{u=(u||'').trim();if(!u)return'';if(!/^[a-z][a-z\d+.-]*:/i.test(u))u='https://'+u;try{const x=new URL(u);return/^https?:$/.test(x.protocol)&&x.hostname.includes('.')?x.href:null}catch{return null}};
function bkSay(b){const rem=b.tot-b.at,t=noon();if(rem<=0)return'خلص، مبروك';
  if(b.end){const n=-rvLate(b.end);return n<0?`معاده عدّى، وفاضل ${nU(rem,b.u)}`:`${nU(Math.ceil(rem/(n+1)),b.u)} في اليوم وتخلصه ${when(b.end)}`}
  const L=Object.keys(b.log).filter(k=>k>key(add(t,-14))).sort();if(!L.length)return b.at?'بقالك فترة ما فتحتوش':'لسه ما بدأتش فيه';
  const days=rvLate(L[0])+1,av=L.reduce((a,k)=>a+b.log[k],0)/days,n=Math.ceil(rem/av);return n>365?'بالسرعة دي هيورثوه عيالك':`على سرعتك دي هيخلص بعد ${nDay(n)}`}

/* ── ٥: أسبوعي، وجدول المحاضرات الثابت. d يوم الأسبوع زي getDay ── */
const LCD=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'], WO7=[6,0,1,2,3,4,5];
function vWeek7(){const K=wkKeys(),M=K.map(k=>Object.values(S.study[k]||{}).reduce((a,b)=>a+b,0)),mx=Math.max(60,...M),t=key(noon()),sum=M.reduce((a,b)=>a+b,0);$('#wvN').textContent=sum?hrs(sum):'';
  $('#wvC').innerHTML=K.map((k,i)=>`<div class="${k===t?'now7':''}"><small>${M[i]?ar(M[i])+' د':''}</small><i><u style="transform:scaleY(${M[i]/mx})"></u></i><span>${LCD[dk(k).getDay()].replace(/^ال/,'')}</span></div>`).join('');
  const L=S.subj.flatMap(x=>(x.lec||[]).map(l=>({x,l}))).sort((a,b)=>WO7.indexOf(+a.l.d)-WO7.indexOf(+b.l.d)||a.l.t.localeCompare(b.l.t));
  $('#lcL').innerHTML=L.map(({x,l},i)=>`<li class="${+l.d===noon().getDay()?'now7':''}" data-s="${x.id}" data-l="${l.id}"><b class="dy">${i&&L[i-1].l.d===l.d?'':LCD[l.d]}</b><i class="swt" style="background:${SC5[x.c]}"></i><span>${l.k} ${esc(x.n)}<small>${clock(l.t)}${l.p?`، ${esc(l.p)}`:''}</small></span><button class="ed" data-ed="1" aria-label="عدّل ${l.k} ${esc(x.n)}">عدّل</button></li>`).join('')||'<li class="empty">ضيف محاضراتك وسكاشنك مرة، وهتلاقيها كل أسبوع في يومها.</li>'}
function lecSheet(x,l){if(needSub())return;sheet({i:'i-cal',h:l?'عدّل المحاضرة':'محاضرة كل أسبوع',btn:l?'احفظ':'ضيفها',f:[{k:'k',l:'إيه هي؟',t:'seg',v:l?.k||'محاضرة',o:[['محاضرة','محاضرة'],['سيكشن','سيكشن'],['درس','درس']]},subSeg(x?.id),{k:'d',l:'يوم إيه؟',t:'seg',v:l?.d??noon().getDay(),o:WO7.map(d=>[d,LCD[d]])},{k:'t',l:'الساعة كام؟',t:'time',v:l?.t||'',w:0,req:'اكتب الساعة'},{k:'p',l:'فين؟ (لو حابب)',v:l?.p,p:'مدرج ٣',w:0}],
  ok(v){const s=snap(),o={id:l?.id||uid(),k:v.k,d:+v.d,t:v.t,p:v.p};if(l)x.lec=x.lec.filter(y=>y!==l);(subjOf(v.s).lec??=[]).push(o);put(s,l?'اتعدّلت':'اتضافت لجدولك')},del:l?()=>{const s=snap();x.lec=x.lec.filter(y=>y!==l);put(s,'اتشالت من الجدول')}:0,delTxt:'شيلها من الجدول'})}
$('#lcA').onclick=()=>lecSheet();$('#lcL').onclick=e=>{const li=e.target.closest('li');if(!li||!e.target.dataset.ed)return;const x=subjOf(li.dataset.s);lecSheet(x,x.lec.find(l=>l.id===li.dataset.l))};
function vStudy(){const tot=S.subj.reduce((a,x)=>a+studyMin(x.id,wkKeys()),0);$('#stN').textContent=!S.subj.length?'':tot?`ذاكرت ${hrs(tot)} الأسبوع ده`:'لسه ماذاكرتش الأسبوع ده';vExam();vToday();vSubj();vWeek7();stJump()}
VIEWS.study=vStudy;
/* التلات سكاشن: كل واحد بسطر يقولك فيه إيه، ودوسة توصّلك */
function stJump(){const td=key(noon()),m=S.subj.reduce((a,x)=>a+studyMin(x.id,[td]),0),E=S.subj.filter(x=>x.exam&&toExam(x)>=0).map(x=>[toExam(x),`امتحان ${x.n}`]).concat(S.hand.filter(h=>!h.ok).map(h=>[-rvLate(h.d),`تسليم ${h.n}`])).sort((a,b)=>a[0]-b[0])[0],n=S.subj.length;
  $('#stQ').innerHTML=[['s7t','مذاكرة النهاردة',m?`ذاكرت ${hrs(m)} من ${hrs(S.stm||60)}`:'لسه ما بدأتش'],['s7x','امتحاناتي وتسليماتي',E?`${esc(E[1])} ${E[0]<0?'معاده فات':E[0]===0?'النهاردة':E[0]===1?'بكرة':`بعد ${nDay(E[0])}`}`:'مفيش مواعيد'],['s7s','موادي',n?`${n===1?'مادة واحدة':n===2?'مادتين':`${ar(n)} ${n<=10?'مواد':'مادة'}`}`:'ضيف أول مادة']].map(([c,h,t])=>`<button data-c="${c}"><b>${h}</b><small>${t}</small></button>`).join('')}
$('#stQ').onclick=e=>{const c=e.target.closest('button')?.dataset.c;if(c)$(`.s7g .${c}`).scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'})};

/* ── فضفض: «خلصت درس التسويات»، «راجعت قيود اليومية»، «قريت ٢٠ صفحة من الأيام» ── */
const stW=s=>` ${nz(latin(s)).split(/[\s،,]+/).map(w=>w.replace(/^(?:وال|بال|لل|ال)(?=..)/,'')).filter(Boolean).join(' ')} `;
function fBook(l){const s=F0(fLead(l)),w=s.trim().split(' ')[0];if(!/^(?:قريت|قرأت|خلصت|وصلت|اتفرجت|شفت|سمعت|ذاكرت)$/.test(w))return null;
  const q=stW(l),gen=/^(?:كتاب|كورس|روايه|في|من|على)$/,sc=b=>Math.max(...[b.n,b.n.split(/[،,\-–:(]/)[0]].map(y=>{const n=stW(y).trim().split(' ').filter(x=>x.length>1&&!gen.test(x));return n.length?n.filter(x=>q.includes(` ${x} `)).length/n.length:0})),b0=S.books.map(b=>[b,sc(b)]).filter(x=>x[1]>=.5).sort((a,b)=>b[1]-a[1])[0]?.[0];
  const um=s.match(/ (?:ل|ال|لل)?(صفح|فيديو|درس|دروس|فصل|فصول|حلق|محاضر)\S* /),U=um&&(um[1]==='صفح'?'p':'x');
  let b=b0;if(!b&&um){const r=s.slice(s.indexOf(um[0])+um[0].length).replace(/(?:^| )(?:\d+|النهارد[ةه]|امبارح|(?:في|من) الكتاب)(?= |$)/g,'').trim(),L=S.books.filter(x=>x.u===U&&x.at<x.tot);if(!r&&L.length===1)b=L[0]}if(!b)return null;
  const n=/ (?:صفحتين|درسين|فيديوهين|فصلين|حلقتين|محاضرتين) /.test(s)?2:+(s.match(/ (\d+) /)?.[1]||0)||(um?1:0);if(w==='وصلت')return n?{b,to:n}:null;if(um)return{b,to:b.at+n,n};return w==='خلصت'?{b,to:b.tot}:null}
function fTopic(l){const c=fLead(l),w=c.split(' ')[0];if(!/^(?:خلصت|راجعت|حفظت|ذاكرت|نسيت)$/.test(w))return null;const q=stW(l),H=S.subj.flatMap(x=>x.topics.map(t=>({x,t}))).filter(o=>stW(o.t.t).length>4&&q.includes(stW(o.t.t)));if(!H.length)return null;const j=fSubj(l),L=j&&H.some(o=>o.x===j)?H.filter(o=>o.x===j):H,m=Math.max(...L.map(o=>o.t.t.length)),B=L.filter(o=>o.t.t.length===m);return{w,...B[0],many:B.length>1&&B[0].x!==B[1].x?B.map(o=>o.x.n):0}}
const fTpSub=s=>{const q=stW(s);return S.subj.find(x=>x.topics.some(t=>stW(t.t).length>4&&q.includes(stW(t.t))))};
/* «مش فاهم التسويات في المحاسبة»: سؤال في مادته */
const fAsk=l=>{const m=F0(l).match(/ مش (?:فاهم|فاهمة|فاهمه) (.+) $/);if(!m)return null;const x=fSubj(m[1])||fTpSub(m[1]);return x?{ask:1,x,q:m[1]}:null};
const fStu=l=>fAsk(l)||S.books&&fBook(l)||fTopic(l);
function fStuRow(l,o,p0){const g=fStu(l),now=key(noon());if(!g)return null;const k='study',pd=p0.date||o.d,d=pd&&pd<=now?pd:now;
  if(g.ask)return{k,x:`سؤال: ${digAr(g.q)}`,sub:`في أسئلة ${g.x.n}`,go(){(g.x.qs??=[]).push({id:uid(),q:digAr(g.q),a:''})}};
  if(g.b){const b=g.b,to=clamp(g.to,0,b.tot);return{k,x:g.n?`${nU(g.n,b.u)} من ${b.n}`:b.n,sub:to>=b.tot?'كده خلص، مبروك':b.u==='p'?`هتبقى في صفحة ${ar(to)} من ${ar(b.tot)}`:`هتبقى خلصت ${ar(to)} من ${ar(b.tot)}`,dup:to===b.at,go(){bkGo(b,g.n?b.at+g.n:to)}}}
  const{x,t,w}=g;if(g.many)return{k,x:digAr(l),bad:`«${t.t}» موجود في ${g.many.join(' و')}، اكتب اسم المادة معاه`};
  if(w==='ذاكرت'){const m=fDur(l);if(m)return{k,x:`ذاكرت ${t.t} ${nMin(m)}`,sub:`${when(d)}، مادة ${x.n}`,go(){const q=S.study[d]??={};q[x.id]=(q[x.id]||0)+m;S.focus[d]=(S.focus[d]||0)+m}}}
  if(w==='نسيت')return t.d?{k,x:`نسيت ${t.t}`,sub:`${x.n}، هنراجعه من الأول من بكرة`,go(){rvNo(t)}}:null;
  if(w==='راجعت'){if(!t.d)return null;const r=t.r||0;return{k,x:`راجعت ${t.t}`,sub:t.at?r>=3?`${x.n}، ده ثابت أصلًا`:`${x.n}، اتراجع ${ar(r+1)} من ٣`:`${x.n}، وهيدخل المراجعة`,dup:r>=3||t.lr===now,go(){t.at?r<3&&rvYes(t):tpSet(t,1)}}}
  return{k,x:`خلصت ${t.t}`,sub:t.d?`${x.n}، متعلّم قبل كده`:`${x.n}، وهفكّرك تراجعه`,dup:!!t.d,go(){if(!t.d)tpSet(t,1,d);all().forEach(z=>{if(tpIs(z.x,x.id,t)&&!z.x.done){z.x.done=true;z.x.st='done'}})}}}
