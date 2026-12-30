/* ── تقفيل اليوم ── */
$('#close').onclick=()=>{const l=items(),r=l.filter(x=>!x.done),sp=(S.spend[key(day)]||[]).reduce((a,x)=>a+x.a,0);
  $('#dsum').textContent=`خلّصت ${ar(l.length-r.length)} من ${ar(l.length)}، وصرفت ${S.prefs.hm?'•••':ar(sp)} جنيه، وركّزت ${ar(S.focus[key(day)]||0)} دقيقة.`+(r.length?' علّم على اللي يتنقل لبكرة:':' مفيش حاجة متعلقة، نام مرتاح.');
  $('#dlist').innerHTML=r.map(x=>`<div class="lo"><input type="checkbox" id="l${x.id}" value="${x.id}" checked><label for="l${x.id}">${esc(x.title)}</label></div>`).join('');$('#dlg').returnValue='';$('#dlg').showModal()};
$('#dlg').onclose=()=>{if($('#dlg').returnValue!=='ok')return;const s=JSON.stringify(S),d=day,mv=new Set([...document.querySelectorAll('#dlist input:checked')].map(i=>i.value)),k=key(day),out=items().filter(x=>mv.has(x.id));
  S.items[k]=items().filter(x=>!mv.has(x.id));items(key(add(day,1))).push(...out);save();tear(-1,out.length?'بكرة أحلى':'عاش يا بطل');toast('اليوم اتقفل',s,d)};
