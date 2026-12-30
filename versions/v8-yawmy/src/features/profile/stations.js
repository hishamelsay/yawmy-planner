/* ═════════ محطاتي: خط مترو بأهم أيامك. S.miles = [{id,d,t,ph}] ═════════ */
const nYear=n=>n===1?'سنة':n===2?'سنتين':`${ar(n)} ${n<=10?'سنين':'سنة'}`, MHI=['اتخرجت','أول شغل','أول عربية'];
let mhN=-1;
function mhDraw(){const bd=S.prefs.bd,L=[...S.miles,...(bd&&!isNaN(dk(bd))?[{id:'bd',d:bd,t:'نوّرت الدنيا'}]:[])].sort((a,b)=>a.d<b.d?-1:1),yr=d=>dk(d).toLocaleDateString('ar-EG',{year:'numeric'}).replace(/[^٠-٩]/g,''),el=$('#mhL');
  el.innerHTML=L.map(x=>`<li><button data-id="${esc(String(x.id))}"><span class="mhp">${x.ph?`<i data-ph="${esc(String(x.ph))}"></i>`:`<em>${yr(x.d)}</em>`}</span><span class="mhd"></span><b>${esc(x.t)}</b><small>${fmt(dk(x.d),x.ph?{day:'numeric',month:'short',year:'numeric'}:{day:'numeric',month:'long'})}</small></button></li>`).join('')
    +(S.miles.length?'':MHI.map(t=>`<li class="gh"><button data-t="${t}"><span class="mhp">${PLUS}</span><span class="mhd"></span><b>${t}</b><small>إمتى؟</small></button></li>`).join(''))+`<li class="me"><div><span class="mhp"></span><span class="mhd"></span><b>إنت هنا</b><small>${fmt(noon(),{day:'numeric',month:'long'})}</small></div></li>`;
  el.querySelectorAll('[data-ph]').forEach(async i=>{const u=await ksSrc(i.dataset.ph).catch(()=>'');if(u)i.innerHTML=`<img src="${u}" alt="">`});
  /* أول ما تفتح، أو تضيف واحدة: بيقف على آخر الخط */
  if(mhN!==L.length&&el.clientWidth){mhN=L.length;el.scrollLeft=S.miles.length?-el.scrollWidth:0}}
let mhPh='';const mhPic=async()=>{const p=$('#mhPv');if(!p)return;const u=mhPh?await ksSrc(mhPh).catch(()=>''):'';p.innerHTML=(u?`<img src="${u}" alt="">`:'<svg aria-hidden="true"><use href="#i-pcam"/></svg>')+`<span>${u?'غيّر الصورة':'ضيف صورة'}</span>`;$('#mhPx').hidden=!mhPh};
function mhEdit(id,t=''){const x=S.miles.find(m=>String(m.id)===id);mhPh=x?.ph||'';
  sheet({i:'i-train',h:x?'عدّل المحطة':'محطة جديدة',btn:x?'احفظ':'ركّبها على الخط',f:[{k:'t',l:'حصل إيه؟',v:x?.t||t,max:40,p:'أول يوم في الشغل',req:'اكتب حصل إيه الأول'},{k:'d',l:'إمتى؟',t:'date',v:x?.d||'',req:'اختار اليوم',after:'<div class="mhf w"><button type="button" id="mhPv"></button><button type="button" class="btn quiet" id="mhPx" hidden>شيل الصورة</button></div>'}],
    ok(v){if(v.d>key(noon()))return'المحطة دي لسه ماجاتش، ركّبها لما توصلها';const s=snap(),n={t:v.t,d:v.d,ph:mhPh};if(x)Object.assign(x,n);else S.miles.push({id:uid(),...n});put(s,x?'المحطة اتعدّلت':'المحطة ركبت على الخط')},
    del:x?()=>{const s=snap();S.miles=S.miles.filter(m=>m!==x);put(s,'المحطة اتمسحت')}:0,delTxt:'امسح المحطة'});mhPic();$('#mhPv').onclick=()=>$('#mhCf').click();$('#mhPx').onclick=()=>{mhPh='';mhPic()}}
$('#mhCf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{mhPh=await ksPut((await ksImg(f,600)).b);mhPic()}catch{$('#shE').textContent='الصورة دي مافتحتش، جرّب غيرها'}};
$('#mhA').onclick=()=>mhEdit();$('#mhL').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.id==='bd'?pfEdit():b.dataset.id?mhEdit(b.dataset.id):mhEdit('',b.dataset.t)};
