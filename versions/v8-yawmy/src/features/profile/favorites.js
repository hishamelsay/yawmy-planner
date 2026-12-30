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
