/* ═════════ شريط اليوم المفتوح ═════════ */
const DBAR=['notes','health'];
function dbar(){const b=$('#dbar'),t=isToday(),on=DBAR.includes(V)||(!t&&['today','home'].includes(V));b.hidden=!on;if(!on)return;b.classList.toggle('away',!t);
  $('#dbT').innerHTML=`<small>${t?'إنت فاتح':'خد بالك، إنت فاتح'}</small><b>${t?'النهاردة، ':''}${fmt(day,{weekday:'long',day:'numeric',month:'long'})}</b>`;$('#dbN').hidden=t}
$('#dbP').onclick=()=>setDay(add(day,-1));$('#dbX').onclick=()=>setDay(add(day,1));$('#dbN').onclick=()=>setDay(noon());
