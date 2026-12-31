/* ── هرم الهدف ── */
function goal(){const G=S.goal,n=G.steps.length,d=G.steps.filter(s=>s.d).length,H=160/Math.max(n,1);if(document.activeElement!==$('#goName'))$('#goName').value=G.name;$('#goSum').textContent=`${ar(d)} من ${ar(n)} خطوات`;
  if($('#pyr').childElementCount!==n+2)$('#pyr').innerHTML='<circle cx="196" cy="34" r="17" fill="#F5B01C"/><path d="M0 184h240" stroke="var(--line)" stroke-width="5" stroke-linecap="round"/>'+G.steps.map((_,i)=>{const y1=182-i*H,y0=y1-H+3,w=y=>(y-22)/160*104,a=w(y1),b=Math.max(0,w(y0));return`<g class="stn no"><path d="M${120-a} ${y1}L${120-b} ${y0}H120V${y1}z" fill="#E9BE62"/><path d="M${120+a} ${y1}L${120+b} ${y0}H120V${y1}z" fill="#C4903A"/></g>`}).join('');
  requestAnimationFrame(()=>$('#pyr').querySelectorAll('.stn').forEach((e,i)=>e.classList.toggle('no',i>=d)));
  $('#goSteps').innerHTML=G.steps.map((s,i)=>`<li><button class="chk" data-i="${i}" aria-pressed="${!!s.d}"><span class="box">${CHECK}</span><span class="lbl">${esc(s.t)}</span></button><button class="mv" data-x="${i}" aria-label="امسح ${esc(s.t)}">×</button></li>`).join('');
  goMore()}
/* على الموبايل أول تلات خطوات وآخر واحدة، والباقي بزرار، عشان الكارت مايطولش من غير سكرول جواه */
function goMore(){const h=S.goal.steps.length-4,a=$('#goSteps').classList.contains('all');$('#goMore').hidden=h<=0;$('#goMore').textContent=a?'اعرض أقل':`كمان ${ar(h)} في النص، اعرض الكل`}
$('#goMore').onclick=()=>{$('#goSteps').classList.toggle('all');goMore()};
$('#goSteps').onclick=e=>{const c=e.target.closest('.chk'),x=e.target.dataset.x,G=S.goal;if(c){const s=G.steps[c.dataset.i];s.d=+!s.d;press(c,s.d);save();const d=G.steps.filter(q=>q.d).length;$('#goSum').textContent=`${ar(d)} من ${ar(G.steps.length)} خطوات`;$('#pyr').querySelectorAll('.stn').forEach((g,i)=>g.classList.toggle('no',i>=d));if(d===G.steps.length)toast('الهرم كمل، مبروك')}else if(x!=null){const s=snap();G.steps.splice(x,1);save();goal();toast('الخطوة اتمسحت',s)}};
$('#goAdd').onsubmit=e=>{e.preventDefault();const v=$('#goN').value.trim();if(!v)return $('#goN').focus();S.goal.steps.push({t:v,d:0});$('#goN').value='';save();goal()};$('#goName').onchange=e=>{S.goal.name=e.target.value.trim()||'هدفي';save()};
