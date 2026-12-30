/* ── بلاط العادات ── */
const M=['<rect width="40" height="40" fill="#F5B01C"/><path d="M20 0L40 20 20 40 0 20z" fill="#0E5344"/><path d="M20 9L31 20 20 31 9 20z" fill="#FDFEFA"/><circle cx="20" cy="20" r="4.500" fill="#C41F2B"/>',
 '<rect width="40" height="40" fill="#FDFEFA"/><path d="M0 0h14A14 14 0 0 1 0 14zM40 0v14A14 14 0 0 1 26 0zM40 40H26A14 14 0 0 1 40 26zM0 40V26A14 14 0 0 1 14 40z" fill="#C41F2B"/><path d="M12 12h16v16H12z" fill="#17233F"/><path d="M12 12h16v16H12z" fill="#17233F" transform="rotate(45 20 20)"/><circle cx="20" cy="20" r="5" fill="#F5B01C"/>',
 '<rect width="40" height="40" fill="#2F7FA8"/><path d="M0 0Q20 2 20 20 2 20 0 0zM40 0Q38 20 20 20 20 2 40 0zM40 40Q20 38 20 20 38 20 40 40zM0 40Q2 20 20 20 20 38 0 40z" fill="#FDFEFA"/><circle cx="20" cy="20" r="4" fill="#F5B01C"/>',
 '<rect width="40" height="40" fill="#17233F"/><path d="M0 0L20 8 40 0 32 20 40 40 20 32 0 40 8 20z" fill="#8FCBC0"/><path d="M20 12L28 20 20 28 12 20z" fill="#C41F2B"/>'];
function habits(){const w=satOf(day),t=key(noon());
  $('#hb').innerHTML='<span class="corner"></span>'+[...Array(7)].map((_,i)=>{const d=add(w,i);return`<span class="d ${key(d)===key(day)?'cur':''}">${fmt(d,{weekday:'long'}).replace('ال','')}</span>`}).join('')+
  S.habits.map((h,j)=>`<button class="n" data-e="${j}" title="عدّل العادة">${esc(h.name)}<small></small></button>`+[...Array(7)].map((_,i)=>{const d=add(w,i),k=key(d);return`<button class="tile ${hbOn(h,k)?'':'off'}" data-h="${j}" data-k="${k}" ${k>t?'disabled':''} aria-pressed="${!!h.days[k]}" aria-label="${esc(h.name)}، ${fmt(d,{weekday:'long'})}"><svg viewBox="0 0 40 40" aria-hidden="true">${M[h.m]}</svg></button>`}).join('')).join('');habSum()}
function habSum(){hero();const w=satOf(day),ks=[...Array(7)].map((_,i)=>key(add(w,i)));let all=0;
  document.querySelectorAll('#hb .n small').forEach((s,j)=>{const c=ks.filter(k=>S.habits[j].days[k]).length;all+=c;const g=ks.filter(k=>hbOn(S.habits[j],k)||S.habits[j].days[k]).length;s.textContent=c===g?'الأسبوع كامل':`${ar(c)} من ${ar(g)}`});
  $('#habSum').textContent=`ركّبت ${ar(all)} بلاطة من ${ar(ks.reduce((a,k)=>a+hbN(k),0))} الأسبوع ده`}
$('#hb').onclick=e=>{const b=e.target.closest('.tile');if(!b)return;const h=S.habits[b.dataset.h].days,k=b.dataset.k;h[k]?delete h[k]:h[k]=1;b.setAttribute('aria-pressed',!!h[k]);save();habSum()};
