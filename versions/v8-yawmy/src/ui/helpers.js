/* ═════════ الصفحة الرئيسية ═════════ */
const press=(b,v)=>b.setAttribute('aria-pressed',!!v), seg=(id,l,cur)=>$(id).innerHTML=l.map(([v,t])=>`<button data-v="${v}" aria-pressed="${v===cur}">${t}</button>`).join('');
const nMin=n=>`${ar(n)} ${n>=3&&n<=10?'دقايق':'دقيقة'}`, nDay=n=>n===1?'يوم':n===2?'يومين':`${ar(n)} ${n<=10?'أيام':'يوم'}`, nTask=n=>n===0?'مفيش مهام':n===1?'مهمة واحدة':n===2?'مهمتين':`${ar(n)} ${n<=10?'مهام':'مهمة'}`;
const CARDS=['today','health','home','notes'];
const all=()=>Object.entries(S.items).flatMap(([k,l])=>l.map(x=>({k,x}))).sort((a,b)=>a.k.localeCompare(b.k)||(a.x.time||'99').localeCompare(b.x.time||'99'));
