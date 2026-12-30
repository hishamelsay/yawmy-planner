/* ═════════ دمج التعديلات ═════════
   b: الأصل اللي الاتنين بدأوا منه، m: نسختي (بتتعدل مكانها عشان أي نافذة مفتوحة تفضل ماسكة نفس السجل)، t: نسخة التاني.
   اللي اتغير عند واحد بس بيمشي، والسجلات اللي ليها id بتتقارن سجل سجل، ولو نفس الخانة اتغيرت عند الاتنين نسختي هي اللي تمشي.
   u: قايمة في حالة «رجّعها» بس (t ساعتها هي الحالة القديمة): اللي هيترجّع بعد ما اتعدّل بيتحط فيها عشان يروح السلة. p: مكان الخانة */
const isO=v=>v!==null&&typeof v==='object', cpy=v=>isO(v)?JSON.parse(JSON.stringify(v)):v;
/* عدّادات: الزيادة عند الاتنين بتتجمع */
const CNT=/^(water|focus)\/|(^|\/)(has|seen)$|^pot\/log\/|^rama\/(juz$|jl\/)/;
function eq(a,b){if(a===b)return true;if(!isO(a)||!isO(b)||Array.isArray(a)!==Array.isArray(b))return false;
  if(Array.isArray(a))return a.length===b.length&&a.every((x,i)=>eq(x,b[i]));
  for(const k in a)if(a[k]!==undefined&&!eq(a[k],b[k]))return false;for(const k in b)if(b[k]!==undefined&&a[k]===undefined)return false;return true}
const recs=a=>a.every(x=>isO(x)&&x.id!=null)&&new Set(a.map(x=>String(x.id))).size===a.length;
function mrg(b,m,t,u,p=[]){if(eq(b,t)||eq(m,t))return m;
  if(!isO(m)||!isO(t)||Array.isArray(m)!==Array.isArray(t))return eq(b,m)?cpy(t):typeof m==='number'&&typeof t==='number'&&CNT.test(p.join('/'))?Math.max(0,m+t-(+b||0)):m;
  if(Array.isArray(m)){const B=Array.isArray(b)?b:[];
    if(recs(B)&&recs(m)&&recs(t))return mrgL(B,m,t,u,p);
    if(B.length===m.length&&m.length===t.length&&[B,m,t].every(l=>l.every(x=>isO(x)&&!Array.isArray(x)))){m.forEach((_,i)=>m[i]=mrg(B[i],m[i],t[i],u,[...p,String(i)]));return m}
    /* قايمة كلام أو أرقام: اللي أنا شيلته يتشال، واللي ضفته يتضاف */
    const R=cpy(t),less=(x,y)=>{const Y=y.map(v=>JSON.stringify(v));return x.filter(v=>{const i=Y.indexOf(JSON.stringify(v));if(i<0)return true;Y.splice(i,1);return false})};
    for(const v of less(B,m)){const i=R.findIndex(x=>eq(x,v));if(i>=0)R.splice(i,1)}R.push(...less(less(m,B),less(t,B)));m.splice(0,m.length,...R);return m}
  const B=isO(b)&&!Array.isArray(b)?b:{},em=v=>Array.isArray(v)?!v.length:!Object.keys(v).length;
  for(const k of new Set([...Object.keys(m),...Object.keys(t)])){const x=m[k],y=t[k],o=B[k],q=[...p,k];if(k==='__proto__')continue;
    if(x!==undefined&&y!==undefined){m[k]=mrg(o,x,y,u,q);continue}
    if(x===undefined&&y===undefined||o===undefined&&y===undefined)continue;
    if(o===undefined){m[k]=cpy(y);continue}
    if(eq(o,x??y)){delete m[k];continue}
    /* واحد شال الخانة كلها والتاني غيّر فيها: اللي اتغير بس هو اللي يفضل */
    if(isO(x??y)){const r=mrg(o,x??(Array.isArray(y)?[]:{}),y??(Array.isArray(x)?[]:{}),u,q);if(em(r))delete m[k];else m[k]=r}
    else if(typeof o==='number'&&CNT.test(q.join('/'))){const n=(x??y)-o;if(n>0)m[k]=n;else delete m[k]}
    else if(x===undefined&&!u)m[k]=y}
  return m}
function mrgL(b,m,t,u,p){const ix=l=>new Map(l.map(x=>[String(x.id),x])),B=ix(b),M=ix(m),T=ix(t),R=new Map;
  for(const i of new Set([...M.keys(),...T.keys()])){const o=B.get(i),x=M.get(i),y=T.get(i);
    if(x&&y)R.set(i,mrg(o,x,y,u,[...p,'#'+i]));
    else if(x){if(!o)R.set(i,x);else if(!eq(o,x)){if(u)u.push({at:Date.now(),p,x});else R.set(i,x)}}
    else if(!o)R.set(i,cpy(y));else if(!u&&!eq(o,y))R.set(i,cpy(y))}
  /* الترتيب: بتاع اللي رتّب، والجديد عند التاني بينزل بعد اللي كان قبله */
  const cm=l=>l.map(x=>String(x.id)).filter(i=>B.has(i)&&M.has(i)&&T.has(i)).join(),A=cm(m)===cm(b)?[t,m]:[m,t],L=A[0].map(x=>String(x.id)).filter(i=>R.has(i));
  A[1].forEach((x,n)=>{const i=String(x.id);if(!R.has(i)||L.includes(i))return;let j=-1;for(let z=n-1;z>=0&&j<0;z--)j=L.indexOf(String(A[1][z].id));L.splice(j+1,0,i)});
  m.splice(0,m.length,...L.map(i=>R.get(i)));return m}
/* مهمة أو مصروف اتنقل ليوم تاني عند واحد، والتاني عدّل فيه: يفضل سجل واحد في اليوم الجديد */
function mvs(b,m,t){for(const g of ['items','spend','move']){const at=s=>{const I=new Map;for(const k in s[g]||{})if(Array.isArray(s[g][k]))s[g][k].forEach(x=>x.id!=null&&I.set(String(x.id),k));if(g==='items')s.later?.forEach(x=>I.set(String(x.id),''));return I},
    ls=(s,k)=>k===''?s.later??=[]:(s[g]??={})[k]??=[],B=at(b),M=at(m),T=at(t);
  for(const[i,k]of M){const y=T.get(i);if(y===undefined||y===k)continue;const to=B.get(i)===k?y:k;
    for(const[s,I]of[[b,B],[m,M],[t,T]]){const f=I.get(i);if(f===undefined||f===to)continue;const l=ls(s,f);ls(s,to).push(...l.splice(l.findIndex(x=>String(x.id)===i),1))}}}}
const merge3=(b,m,t,u)=>{mvs(b,m,t);return mrg(b,m,t,u)};
