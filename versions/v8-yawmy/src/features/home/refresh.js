/* الكروت التانية بتحفظ من غير render، فبنحدّث العمارة وراها */
const hmLate=e=>{if(V!=='home'||!e.target.closest('#cards')||e.target.closest('#hmX'))return;const f=()=>{if(V==='home'){hmX();cMonth();potUi()}};setTimeout(f);if(e.type==='submit')setTimeout(f,700)};
['click','submit','change'].forEach(t=>document.addEventListener(t,hmLate));
const hmBell=()=>(S.fix||[]).filter(x=>fxD(x)<=2).map(x=>[x.n,fxD(x)<0?`متأخرة ${nDay(-fxD(x))}`:hmWh(fxD(x))]);
DRAW.push(onV('today home',potUi),hmX);
