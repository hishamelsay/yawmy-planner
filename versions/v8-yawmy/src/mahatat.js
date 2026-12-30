/* ═════════ حاجتي المفضلة: S.prefs.fav = [{k نوع, t اسم}] ═════════ */
const FVT={
  team:['فريقي','#3FA66B','منتخب مصر','<circle cx="12" cy="12" r="9"/><path d="M12 7.500l4.300 3.100-1.600 5H9.300l-1.600-5ZM12 3v4.500M20.500 9.500l-4.200 1.100M17.500 19l-2.800-3.400M6.500 19l2.800-3.400M3.500 9.500l4.200 1.100"/>'],
  food:['أكلتي','#EE8636','كشري، وزيادة دقة','<path d="M3 12h18a9 9 0 0 1-5 8H8a9 9 0 0 1-5-8ZM8 8c-1.500-1.500 1.500-2.500 0-4M12 8c-1.500-1.500 1.500-2.500 0-4M16 8c-1.500-1.500 1.500-2.500 0-4"/>'],
  drink:['مشروبي','#C58A2E','شاي في الخمسينة','<path d="M6 4h12l-1.500 16h-9ZM6.700 11h10.600M10 15.500h4"/>'],
  song:['أغنيتي','#E0568A','أغنية بتعلّيها كل مرة','<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>'],
  film:['فيلمي','#6C7BE0','فيلم حافظه بالكلمة','<path d="M4 10h16v10H4ZM4 10L3 6l16-4 1 4ZM8 4.800l3 3.400M13.500 3.400l3 3.400"/>'],
  book:['كتابي','#2FA3A0','كتاب رجعتله تاني','<path d="M12 6c-2-1.600-5-2-9-2v14c4 0 7 .4 9 2 2-1.600 5-2 9-2V4c-4 0-7 .4-9 2ZM12 6v14"/>'],
  place:['مكاني','#D9605A','مكان بترتاح فيه','<path d="M3 20h18M6 20v-9M18 20v-9M2 11c2-5 6-7 10-7s8 2 10 7ZM12 4v16"/>']};
const fvG=()=>(Array.isArray(S.prefs.fav)?S.prefs.fav:[]).filter(x=>x&&FVT[x.k]&&x.t).slice(0,4);
function fvDraw(){const L=fvG();$('#fvL').hidden=!L.length;$('#fvL').innerHTML=L.map((x,i)=>{const[n,c,,d]=FVT[x.k];return`<button class="fvc" data-i="${i}" style="--c:${c}" aria-label="${n}: ${esc(x.t)}، عدّلها"><span><svg aria-hidden="true">${d}</svg></span><span><small>${n}</small><b>${esc(x.t)}</b></span></button>`}).join('')+(L.length<4?`<button class="fvc add" data-i="${L.length}"><span>${PLUS}</span><span><b>ضيف حاجة</b></span></button>`:'')}
function fvEdit(i){const L=fvG(),x=L[i],k=x?.k||Object.keys(FVT).find(k=>!L.some(y=>y.k===k));
  sheet({i:'i-heart',h:x?'غيّر المفضلة':'حاجتك المفضلة',btn:x?'احفظ':'ضيفها',f:[{k:'k',l:'النوع',t:'sel',v:k,o:Object.entries(FVT).map(([k,v])=>[k,v[0]])},{k:'t',l:'اسمها إيه؟',v:x?.t||'',max:32,p:FVT[k][2],req:'اكتب اسمها الأول'}],
    ok(v){const s=snap();L[i]={k:v.k,t:v.t};S.prefs.fav=L;put(s,x?'اتغيّرت':'ذوقك عالي')},del:x?()=>{const s=snap();S.prefs.fav=L.filter((_,j)=>j!==i);put(s,'اتشالت من المفضلة')}:0,delTxt:'شيلها'});
  $('#shF').elements.k.onchange=e=>$('#shF').elements.t.placeholder=FVT[e.target.value][2]}
$('#fvL').onclick=e=>{const b=e.target.closest('.fvc');if(b)fvEdit(+b.dataset.i)};
$('#pfB').addEventListener('click',e=>{if(e.target.closest('[data-fv]'))fvEdit(0)});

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

/* ═════════ رسالة لنفسي: ظرف مقفول لحد يومه. S.lets = [{id,t,x الكلام,at اتكتبت,to تتفتح,op اتفتحت}] ═════════ */
const rsSt=l=>l.op?'op':l.to<=key(noon())?'due':'sl', rsD=l=>Math.round((dk(l.to)-noon())/864e5), rsF=d=>fmt(dk(d),{day:'numeric',month:'long',year:'numeric'});
const rsEnv=st=>`<svg class="rse ${st}" viewBox="0 0 132 104" aria-hidden="true"><rect x="8" y="30" width="116" height="68" rx="7" fill="#D9C08A"/>${st==='op'?'<path d="M12 33L66 4l54 29Z" fill="#E6D2A3"/><rect x="22" y="14" width="88" height="62" rx="4" fill="#FFFDF6"/><path d="M34 28h64M34 38h64M34 48h40" stroke="#B9AE93" stroke-width="3" stroke-linecap="round"/>':''}<path d="M8 36v55a7 7 0 0 0 7 7h102a7 7 0 0 0 7-7V36L66 72Z" fill="#F6EACB"/><path d="M12 96L56 62M120 96L76 62" stroke="#DDC691" stroke-width="2"/>${st==='op'?'':'<path d="M9 34a7 7 0 0 1 6-4h102a7 7 0 0 1 6 4L72 70q-6 5-12 0Z" fill="#EBD8A9" stroke="#D4BB83" stroke-width="1.500"/><circle cx="66" cy="68" r="14" fill="#A8232D"/><circle cx="66" cy="68" r="10" fill="none" stroke="#D0575F" stroke-width="1.500"/><path d="M61 68.500l3.500 3.500 7-7.500" fill="none" stroke="#FBE9E4" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'}</svg>`;
function rsDraw(){const O={due:0,sl:1,op:2},L=[...S.lets].sort((a,b)=>O[rsSt(a)]-O[rsSt(b)]||(a.op?(a.op<b.op?1:-1):a.to<b.to?-1:1));
  $('#rsL').innerHTML=L.map(l=>{const st=rsSt(l),n=rsD(l);return`<li><button class="${st}" data-id="${esc(String(l.id))}">${rsEnv(st)}<b>${st==='due'?'افتحها':st==='op'?'اتفتحت':n===1?'بكرة':`فاضل ${n>59?rsLong(n):nDay(n)}`}</b><small>${rsF(l.to)}</small></button></li>`}).join('')||`<li class="mt"><button data-new="1">${rsEnv('sl')}<b>اكتب لنفسك بعد سنة</b></button></li>`}
const rsLong=n=>{const m=Math.round(n/30.4);return m<12?`${ar(m)} ${m<=10?'شهور':'شهر'}`:nYear(Math.round(n/365.25))};
function rsNew(){const T=noon(),q=(m,n)=>{const d=noon();d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(T.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return`<button type="button" data-dq="${key(d)}">${n}</button>`};let b='';if(S.prefs.bd){const d=nextOf({d:S.prefs.bd,y:1});if(key(d)>key(T))b=`<button type="button" data-dq="${key(d)}">عيد ميلادي</button>`}
  sheet({i:'i-prsl',h:'رسالة لنفسي',btn:'اقفل الظرف',f:[{k:'x',l:'قول لنفسك إيه؟',t:'area',p:'يا أنا، لو بتقرا ده يبقى…',req:'الظرف فاضي، اكتبلك كلمتين'},{k:'to',l:'تتفتح إمتى؟',t:'date',v:'',req:'اختار يوم الفتح',after:`<div class="rsq w" role="group" aria-label="مواعيد سريعة">${q(1,'بعد شهر')}${q(6,'بعد ٦ شهور')}${q(12,'بعد سنة')}${b}</div>`}],
    ok(v){const t=key(noon());if(v.to<=t)return'اختار يوم لسه ماجاش';const s=snap();S.lets.push({id:uid(),t:'رسالة لنفسي',x:v.x.slice(0,6000),at:t,to:v.to});put(s,`الظرف اتقفل لحد ${rsF(v.to)}`)}});$('#shF textarea').maxLength=6000}
$('#sh').addEventListener('click',e=>{const b=e.target.closest('[data-dq]');if(b)$('#shF').elements.to.value=b.dataset.dq});
function rsOpen(id){const l=S.lets.find(x=>String(x.id)===id);if(!l)return;const st=rsSt(l),del=()=>{const s=snap();S.lets=S.lets.filter(x=>x!==S.lets.find(y=>String(y.id)===id));put(s,'الرسالة اتمسحت')};
  if(st==='sl')return sheet({i:'i-prsl',h:'لسه بدري',note:`الظرف ده يتفتح ${rsF(l.to)}.`,btn:'هستنى',f:[],ok(){},del,delTxt:'امسح الرسالة'});
  if(st==='due'){l.op=key(noon());save();render()}
  sheet({i:'i-prsl',h:'جواب من نفسك',btn:'تمام',f:[],ok(){},del,delTxt:'امسح الرسالة'});$('#shB').innerHTML=`<div class="rsp w ${st==='due'?'new':''}"><p>${esc(l.x||'')}</p><small>كتبتها ${rsF(l.at)}</small></div>`}
$('#rsA').onclick=rsNew;$('#rsL').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.new?rsNew():rsOpen(b.dataset.id)};
