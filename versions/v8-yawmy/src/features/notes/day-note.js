/* ── المتابعات ── */
/* الكلام بيتحدّث حتى لو بتكتب فيه، والمؤشر يفضل مكانه */
function keepV(e,v){if(e.value===v)return;const c=e.selectionStart;e.value=v;if(document.activeElement===e)e.setSelectionRange(c,c)}
function note(){const k=key(day);keepV($('#note'),S.notes[k]||'');$('#h8').textContent='كشكول '+(isToday()?'النهاردة':fmt(day,{weekday:'long',day:'numeric',month:'long'}));noteSum();if(V==='notes')$('#arc').innerHTML=Object.keys(S.notes).filter(x=>x!==k&&S.notes[x].trim()).sort().reverse().map(x=>`<button data-k="${x}"><b>${fmt(dk(x),{weekday:'long',day:'numeric',month:'long'})}</b>${esc(S.notes[x].split('\n')[0])}</button>`).join('')||'<p class="empty">الصفحات اللي هتكتبها هتتجمع هنا.</p>'}
const noteSum=()=>{const n=$('#note').value.split('\n').filter(x=>x.trim()).length;$('#noteSum').textContent=n?n===1?'سطر واحد':n===2?'سطرين':`${ar(n)} ${n<=10?'سطور':'سطر'}`:''};
$('#note').oninput=e=>{S.notes[key(day)]=e.target.value;save();noteSum()};$('#arc').onclick=e=>{const b=e.target.closest('button');if(b)setDay(dk(b.dataset.k)),scrollTo(0,0)};
