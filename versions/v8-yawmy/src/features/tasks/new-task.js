/* ── كارت المهمة الجديدة: الاسم واليوم، والباقي مقفول لحد ما تحتاجه.
   لو كتبت «بكرة ٣ العصر» جوه الاسم، اليوم والساعة بيتظبطوا لوحدهم، إلا لو غيّرتهم بإيدك ── */
let TN={};const tnE=()=>$('#tnF').elements;
function tnDay(k){const n=noon(),fri=(5-n.getDay()+7)%7||7,C=[[key(n),'النهاردة'],[key(add(n,1)),'بكرة'],...(fri>1?[[key(add(n,fri)),'الجمعة']]:[]),['later','بعدين'],['x','يوم تاني']],v=C.some(c=>c[0]===k)?k:'x';
  $('#tnD').innerHTML=C.map(([a,b])=>`<label><input type="radio" name="day" value="${a}" ${a===v?'checked':''}><span>${b}</span></label>`).join('');$('#tnO').hidden=v!=='x';if(v==='x'&&k!=='x')tnE().date.value=k}
function tnOpen(o={}){TN={base:o.date||key(noon())};$('#tnF').reset();$('#tnE').textContent=$('#tnQ').textContent=$('#tnW').textContent='';$('#tnM').open=false;const F=tnE();F.rep.innerHTML=Object.entries(REP).filter(([r])=>r!=='days').map(([v,l])=>`<option value="${v}">${l}</option>`).join('');F.scope.value=o.scope||'me';tnDay(TN.base);if(!$('#tn').open)$('#tn').showModal();F.title.focus()}
const tnParse=()=>{const v=tnE().title.value.trim(),p=v&&fPlain(v);return p&&p.title&&(p.date||p.time||p.rep)?p:null};
$('#tnT').oninput=()=>{const p=tnParse(),F=tnE();$('#tnE').textContent='';if(!TN.day)tnDay(p?.date||TN.base);if(!TN.time)F.time.value=p?.time||'';if(!TN.rep)F.rep.value=REP[p?.rep]&&p.rep!=='days'?p.rep:'';$('#tnQ').textContent=p?`هتتسجل: ${p.title}${F.time.value?`، ${clock(F.time.value)}`:''}${F.rep.value?`، ${REP[F.rep.value]}`:''}`:''};
function tnWarn(){const F=tnE(),p=tnParse(),d=F.day.value==='x'?F.date.value:F.day.value,T=nz((p?p.title:F.title.value).trim()),L=(S.items[d]||[]).filter(x=>!x.done),w=T&&L.find(x=>nz(x.title)===T),c=!w&&F.time.value&&L.find(x=>x.time&&Math.abs(mins(x.time)-mins(F.time.value))<30);$('#tnW').textContent=w?'دي موجودة في اليوم ده فعلًا':c?`خد بالك، قريبة من «${c.title}» ${clock(c.time)}`:''}
$('#tnF').addEventListener('input',tnWarn);$('#tnF').addEventListener('change',tnWarn);
$('#tnF').onchange=e=>{const n=e.target.name;if(n==='day'){TN.day=1;$('#tnO').hidden=e.target.value!=='x';if(e.target.value==='x')tnE().date.focus()}else if(n==='date')TN.day=1;else if(n==='time'||n==='rep')TN[n]=1};
$('#tnF').onsubmit=e=>{e.preventDefault();const F=tnE(),p=tnParse(),title=(p?p.title:F.title.value).trim(),er=m=>{$('#tnE').textContent=m},d=F.day.value==='x'?F.date.value:F.day.value;if(!title){er('اكتب هتعمل إيه الأول');return F.title.focus()}if(!d){er('اختار اليوم');return F.date.focus()}
  const s=snap(),x={id:uid(),title,scope:F.scope.value,pri:+F.pri.checked,note:F.note.value.trim()||undefined,subs:F.subs.value.split('\n').map(l=>l.trim()).filter(Boolean).map(t=>({t,d:0}))};
  if(d==='later')S.later.push(x);else{Object.assign(x,{time:F.time.value||undefined,rep:F.rep.value||p?.rep||undefined,rd:p?.rd});items(d).push(x)}
  if(e.submitter?.id==='tnA'){save();render();tnOpen({date:d==='later'?0:d,scope:x.scope});$('#tnQ').textContent=`«${title}» اتضافت، اكتب اللي بعدها`}else{$('#tn').close();put(s,d==='later'?'اتحطت في «بعدين»':`اتضافت، ${when(d)}`)}};
$('#tnX').onclick=()=>$('#tn').close();$('#tkNew').onclick=()=>tnOpen({date:F==='next'?key(add(noon(),1)):0,scope:SC==='work'?'work':'me'});$('#kAdd').onclick=()=>tnOpen({date:key(day)});

/* سحب المهمة: فوق وتحت لترتيبها، أو تحت يوم تاني فتتنقل له */
{const L=$('#tkList');let d=null;
  const near=y=>[...L.children].filter(n=>n!==d.li).find(n=>{const b=n.getBoundingClientRect();return y<b.top+b.height/2});
  L.addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(!g||e.button||d)return;e.preventDefault();const li=g.closest('.it');d={li,id:e.pointerId,y:e.clientY,top:li.offsetTop};L.setPointerCapture(e.pointerId);li.classList.add('up')});
  L.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;if(e.clientY<70)scrollBy(0,-10);else if(e.clientY>innerHeight-70)scrollBy(0,10);
    const b=near(e.clientY),was=d.li.offsetTop;if(b!==d.li.nextElementSibling&&b!==L.firstElementChild){L.insertBefore(d.li,b||null);d.y+=d.li.offsetTop-was}d.li.style.transform=`translateY(${e.clientY-d.y}px)`});
  const end=e=>{if(!d||e.pointerId!==d.id)return;const{li}=d;d=null;li.style.transform='';li.classList.remove('up');if(e.type==='pointercancel')return vTasks();
    let h=li.previousElementSibling;while(h&&!h.matches('h3'))h=h.previousElementSibling;const o=loc(li.dataset.id),to=h?.dataset.k,s=snap(),was=o.k;if(!to)return vTasks();
    if(to!==was)moveTo(o,to);const ord=[...L.querySelectorAll('.it')].map(n=>n.dataset.id);S.items[to].sort((a,b)=>ord.includes(a.id)&&ord.includes(b.id)?ord.indexOf(a.id)-ord.indexOf(b.id):0);to!==was?put(s,`اتنقلت ${when(to)}`):refresh()};
  L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end)}
