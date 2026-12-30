/* ═════════ سلة المهملات: أي حاجة بتتمسح بتستنى ٣٠ يوم على الجهاز ده ═════════ */
const TRK=K+'.tr',TRN={miles:'محطة',lets:'رسالة',items:'مهمة',later:'مهمة',shop:'طلب للبيت',bills:'فاتورة',spend:'مصروف',income:'دخل',books:'كتاب',courses:'كورس',pages:'ملاحظة',kash:'كشكول',boards:'لوحة',habits:'عادة',meds:'دوا',foods:'أكلة',jobs:'شغل',subj:'مادة',topics:'درس',hand:'تسليم',occ:'مناسبة',dates:'مناسبة',pots:'هدف حصّالة',gams:'جمعية',env:'ظرف',visits:'كشف',duty:'واجب',debts:'حساب مع حد'};
const trN=x=>{const t=x.title||x.n||x.name||x.t||x.c||x.who||x.w||String(x.h||'').replace(/<[^>]+>|&\w+;/g,' ').trim();return(String(t||'حاجة من غير اسم')).slice(0,70)},trD=at=>{const d=Math.round((noon()-dk(key(new Date(at))))/864e5);return d<1?'النهاردة':d===1?'امبارح':`من ${nDay(d)}`};
const trIds=(o,I=new Set)=>{if(Array.isArray(o))o.forEach(x=>{if(x&&typeof x==='object'){if(x.id!=null)I.add(String(x.id));trIds(x,I)}});else if(o&&typeof o==='object')Object.values(o).forEach(v=>trIds(v,I));return I};
function trL(){let L;try{L=JSON.parse(localStorage.getItem(TRK))||[]}catch{L=[]}const n=L.length,I=n?trIds(S):0;L=L.filter(x=>Date.now()-x.at<2592e6&&!I.has(String(x.x.id)));return L}
const trS=L=>{try{localStorage.setItem(TRK,JSON.stringify(L.slice(0,80)))}catch{}};
function trAdd(b){try{const B=JSON.parse(b),I=trIds(S),R=[];
  const go=(o,p)=>{if(Array.isArray(o))o.forEach(x=>{if(!x||typeof x!=='object')return;if(x.id!=null&&!I.has(String(x.id)))R.push({at:Date.now(),p,x});else go(x,x.id!=null?[...p,'#'+x.id]:p)});else if(o&&typeof o==='object')for(const k in o)if(p.length||!['prefs','layout','bought'].includes(k))go(o[k],[...p,k])};go(B,[]);
  if(R.length&&R.length<21)trIn(R)}catch{}}
const trIn=R=>{const N=new Set(R.map(r=>String(r.x.id)));trS([...R,...trL().filter(x=>!N.has(String(x.x.id)))])};
function trBack(id){const L=trL(),r=L.find(x=>String(x.x.id)===id);if(!r)return;const s=snap();let o=S;r.p.forEach((k,i)=>{if(o==null)return;o=k[0]==='#'?Array.isArray(o)?o.find(x=>String(x.id)===k.slice(1)):null:(o[k]??=i===r.p.length-1||r.p[i+1][0]==='#'?[]:{})});if(!Array.isArray(o))return toast('المكان اللي كانت فيه اتمسح هو كمان، رجّعه الأول');o.push(r.x);trS(L.filter(x=>x!==r));put(s,'رجعت مكانها')}
$('#pfT').onclick=e=>{const b=e.target.closest('button');if(b)trBack(b.dataset.id)};
$('#pfTx').onclick=()=>ask('تفضّي السلة؟','اللي فيها هيتمسح نهائي، ومش هيرجع.','فضّيها',()=>{localStorage.removeItem(TRK);pfDraw();toast('السلة فضيت')});
