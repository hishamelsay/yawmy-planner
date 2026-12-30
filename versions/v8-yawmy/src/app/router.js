/* ── التنقل ── */
const SUBS={today:[['today','النهاردة'],['tasks','المهام'],['calendar','التقويم'],['work','الشغل'],['timer','المؤقّت']],home:[['home','البيت']]}, ALLP=()=>Object.values(SUBS).flat().map(x=>x[0]);
/* كل صفحة جديدة بتسجّل نفسها هنا: VIEWS للصفحات، وDRAW للكروت */
const VIEWS={tasks:()=>vTasks(),calendar:()=>vCal(),work:()=>vWork(),timer:()=>vTimer()}, DRAW=[];
/* كارت بيترسم في الصفحات اللي بيظهر فيها بس (نفس data-in بتاعه)، وأول ما تفتح صفحته بيترسم من جديد */
const onV=(p,f)=>()=>{if(p.split(' ').includes(V))f()};
function go(){const h=location.hash.slice(1).split('/')[0];V=[...ALLP(),...CARDS].includes(h)?h:'today';document.body.dataset.v=V;nav();
  $('#cards').hidden=!CARDS.includes(V);document.querySelectorAll('[data-in]').forEach(c=>c.hidden=!c.dataset.in.split(' ').includes(V));
  Object.keys(VIEWS).forEach(v=>$('#v-'+v).hidden=v!==V);render();scrollTo(0,0)}
addEventListener('hashchange',go);

function render(){const t=noon(),w=satOf(day),T=V==='today',TH=T||V==='home',TS=T||V==='health';items();S.spend[key(day)]??=[];paint();
  $('#year').textContent='نتيجة '+ar(day.getFullYear());leaf(top_,day);leaf($('#under'),add(day,1));calHint();$('#prev').textContent=isToday()?'امبارح':'اللي قبله';$('#subDate').textContent=fmt(t,{weekday:'long',day:'numeric',month:'long'});
  $('#week').innerHTML=[...Array(7)].map((_,i)=>{const d=add(w,i),k=key(d);return`<button class="press ${d.getDay()===5?'fri':''} ${k===key(t)?'today':''}" data-k="${i}" ${k===key(day)?'aria-current="date"':''}>${fmt(d,{weekday:'long'})}<b>${ar(d.getDate())}</b></button>`}).join('');
  if(T){metro();tasks();goal();wkChart();occ()}if(TS){habits();water();mood();batt();sleep();meds()}if(TH){money();gam();pot();bills();shop();cook()}if(T||V==='notes')note();tea();bell();me();dbar();arrange();DRAW.forEach(f=>f());VIEWS[V]?.()}
$('#wPrev').onclick=()=>setDay(add(day,-7));$('#wNext').onclick=()=>setDay(add(day,7));
