/* ═════════ الإعدادات ═════════ [القيمة دلوقتي, لما تتغير] */
const thMq=matchMedia('(prefers-color-scheme:dark)'), PFQ={
  theme:[()=>S.prefs.auto?'auto':S.theme==='night'?'night':'day',v=>{S.prefs.auto=v==='auto';if(v!=='auto')S.theme=v}],
  ac:[()=>S.prefs.ac||'',v=>S.prefs.ac=v],
  big:[()=>S.prefs.big?'1':'',v=>S.prefs.big=!!v],
  snow:[()=>wnS(),v=>{S.prefs.snow=v;setTimeout(()=>toast(SHTA[v][1]))}],
  zina:[()=>S.prefs.rz!==false,v=>S.prefs.rz=v],still:[()=>!S.prefs.still,v=>S.prefs.still=!v],
  hm:[()=>!!S.prefs.hm,v=>S.prefs.hm=v],np:[()=>!!S.prefs.np,v=>S.prefs.np=v],pv:[()=>!!S.prefs.pv,v=>S.prefs.pv=v],be:[()=>!!S.prefs.be,v=>S.prefs.be=v],pray:[()=>!!S.pray,v=>S.pray=v]};
thMq.addEventListener('change',()=>{if(S.prefs.auto){paint();save()}});
$('#pfG').addEventListener('click',e=>{const r=e.target.closest('.pfr'),b=e.target.closest('[data-q] button');
  if(r){const g=r.dataset.g;pfO=pfO===g&&!pfW()?'':g;pfDraw()}
  else if(b){PFQ[b.parentNode.dataset.q][1](b.dataset.v);refresh()}});
$('#pfG').addEventListener('change',e=>{const q=e.target;if(q.matches('.sw[data-q]')){PFQ[q.dataset.q][1](q.checked);refresh()}});
$('#pfSt').onchange=e=>{S.prefs.start=e.target.value;save();toast(`يومي هيفتح على ${PNAME[e.target.value]}`)};
$('#pfLy').onclick=()=>layOpen();
document.querySelectorAll('.pfey').forEach(b=>b.onclick=()=>{S.prefs.hm=!S.prefs.hm;refresh()});
$('#krB').onclick=()=>{ntSet=true;bell();$('#pBell').showPopover?.()};
$('#krO').onclick=()=>$('#bkOut').click();$('#krI').onclick=()=>$('#bkIn').click();$('#pfNw').onclick=()=>$('#fresh').click();
addEventListener('resize',()=>{if(V==='me'&&pfW()&&!pfO)pfDraw()});
