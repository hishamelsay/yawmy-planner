/* ── على الموبايل: القوايم الطويلة بتتطوي عشان الكارت ما يطولش. مفيش حاجة بتتمسح، كله ورا زرار ── */
const FOLD_MQ=matchMedia('(max-width:620px)');
// [القايمة، كام يبان، اللي يتخبى الأول]. منيو الأسبوع: الأيام اللي فاتت كلها
const FOLDS=[['#tasks',5,'.done'],['#shop',5,'.done'],['#bills',5,'.paid'],['#mL',6],['#ppS ul',4],['#csL',4],['#cpL',4],['#dL',4],['#wL',4],['#qL',4],['#lcL',4],['#rpS ul.lst',4],['#nL',0,'.past']];
const foldSt=new Map;
function foldList(ul,sel,keep,first){
  const li=[...ul.children];if(!li.length)return; // لسه ماترسمتش
  const st=foldSt.get(sel)||{n:li.length,open:false};
  if(li.length===st.n+1)st.open=true; // لسه ضايف حاجة: لازم يشوفها
  st.n=li.length;foldSt.set(sel,st);
  const done=first?li.filter(x=>x.matches(first)):[];
  const over=keep?(li.length>keep+1?li.length-keep:0):done.length;
  const gone=new Set([...done,...li.filter(x=>!done.includes(x)).reverse()].slice(0,over));
  li.forEach(x=>x.classList.toggle('folded',!st.open&&gone.has(x)));
  let b=ul.nextElementSibling;if(!b?.classList.contains('foldb'))b=null;
  if(!over){b?.remove();return}
  if(!b){b=document.createElement('button');b.type='button';b.className='btn quiet foldb';ul.after(b)}
  b.onclick=()=>{st.open=!st.open;foldList(ul,sel,keep,first)};
  const t=st.open?'اطوي تاني':keep?`وكمان ${ar(over)}`:`أيام فاتت: ${ar(over)}`;
  if(b.textContent!==t)b.textContent=t;
  b.setAttribute('aria-expanded',st.open);
}
/* كشكول المادة: الدروس تبان، والأسئلة والدرجات وباقي الزراير ورا «التفاصيل» */
const foldOpen=new Set;
function foldKash(a){
  const row=a.querySelector('.dbtn');if(!row)return;
  const id=a.dataset.id,on=foldOpen.has(id);a.classList.toggle('open',on);
  let b=row.querySelector('.foldk');
  if(!b){b=document.createElement('button');b.type='button';b.className='btn quiet foldk';row.append(b)}
  b.onclick=e=>{e.stopPropagation();foldOpen.has(id)?foldOpen.delete(id):foldOpen.add(id);foldKash(a)};
  const t=on?'اطوي':'الأسئلة والدرجات';if(b.textContent!==t)b.textContent=t;
  b.setAttribute('aria-expanded',on);
}
let foldDue=false;
function foldAll(){
  foldDue=false;
  if(!FOLD_MQ.matches)return;
  for(const [sel,keep,first] of FOLDS){const ul=document.querySelector(sel);if(ul)foldList(ul,sel,keep,first)}
  document.querySelectorAll('#stL .kash').forEach(foldKash);
}
const foldSoon=()=>{if(!foldDue){foldDue=true;queueMicrotask(foldAll)}};
new MutationObserver(foldSoon).observe(document.querySelector('main'),{childList:true,subtree:true});
FOLD_MQ.addEventListener('change',foldSoon);
foldSoon();
