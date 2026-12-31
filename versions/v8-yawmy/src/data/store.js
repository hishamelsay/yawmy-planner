/* ── باب التخزين ──
   الوحيد اللي بيكلّم تخزين المتصفح. أي كود محتاج يقرا أو يحفظ بيعدّي من هنا، والصور والتسجيلات من data/media.js.
   me اسم وإيميل الأكونت للعرض، up الصور اللي اترفعت، main البيانات، good آخر نسخة سليمة، bad التالف، trash السلة، lock القفل، locked اتقفل من تاب تاني، media صور لسه بتتنسخ، bell التنبيهات، timer المؤقّت، sync آخر حاجة متفقين عليها مع السيرفر.
   لو التخزين مليان أو مقفول بيرمي غلطة، واللي بينده هو اللي بيقرر يعمل إيه */
const STK={main:'',good:'.gd',bad:'.bad',trash:'.tr',lock:'.lk',locked:'.lx',media:'.mc',bell:'.n',timer:'.t',sync:'.sy',me:'.me',up:'.up'};
/* الأكونت المفتوح في التاب ده. فاضي: من غير أكونت، والأماكن زي ما كانت بالظبط. كل أكونت ليه أماكنه، فاتنين على نفس الجهاز بياناتهم ماتختلطش */
const ACC=(()=>{try{const v=localStorage.getItem(K+'.who')||'';return /^[\w-]{1,64}$/.test(v)?v:''}catch{return''}})(), KA=ACC?K+'@'+ACC:K;
const store={
  key(n){if(!Object.hasOwn(STK,n))throw Error('مكان تخزين مش معروف: '+n);return KA+STK[n]},
  get:n=>localStorage.getItem(store.key(n)),
  json:n=>JSON.parse(store.get(n)),
  set:(n,v)=>localStorage.setItem(store.key(n),v),
  drop:n=>localStorage.removeItem(store.key(n)),
  /* بيانات نسخة أقدم من يومي: قراية بس */
  old:k=>localStorage.getItem(k),
  /* تاب تاني كتب في المكان ده */
  watch:(n,f)=>addEventListener('storage',e=>{if(e.key===store.key(n))f(e.newValue)}),
  /* التاب ده اتفتح قفله، وبتروح لما يتقفل */
  open:{get:()=>sessionStorage.getItem(KA+'.ok'),set:()=>sessionStorage.setItem(KA+'.ok','1'),drop:()=>sessionStorage.removeItem(KA+'.ok')}
};
/* يفتح أكونت (أو '' من غير أكونت). التابات كلها بتفتح من الأول على بيانات الأكونت الجديد */
function whoGo(id){if(id&&!/^[\w-]{1,64}$/.test(id))throw Error('رقم أكونت مش مظبوط');id?localStorage.setItem(K+'.who',id):localStorage.removeItem(K+'.who');location.reload()}
addEventListener('storage',e=>{if((e.key===K+'.who'||e.key===null)&&(store.old(K+'.who')||'')!==ACC)location.reload()});
/* إعدادات صاحب الموقع (مشتركة لكل الأكونتات)، ورقم الزائر العشوائي، وعلامة إن ده جهاز أدمن فمايتعدش */
const siteBox={
  get(){try{return JSON.parse(localStorage.getItem(K+'.site'))||{}}catch{return{}}},
  set(c){try{localStorage.setItem(K+'.site',JSON.stringify(c))}catch{}},
  vid(){try{const v=localStorage.getItem(K+'.vid');if(v)return v}catch{}return siteBox.tmp??=crypto.randomUUID?.()},
  keep(v){try{v&&localStorage.setItem(K+'.vid',v)}catch{}},
  own(){try{return!!localStorage.getItem(K+'.own')}catch{return false}},
  mine(){try{localStorage.setItem(K+'.own','1')}catch{}},
  seen(){try{return JSON.parse(localStorage.getItem(K+'.seen'))||[]}catch{return[]}},
  see(x){try{localStorage.setItem(K+'.seen',JSON.stringify([x,...siteBox.seen()].slice(0,20)))}catch{}}
};
/* اسم وإيميل أكونت للعرض، بيتكتبوا في أماكنه قبل ما نفتحه. ومعلومة إن صاحبه وافق وهو بيسجّل */
const whoNote=(id,u)=>{try{localStorage.setItem(K+'@'+id+STK.me,JSON.stringify(u))}catch{}},
  agreed={get:()=>sessionStorage.getItem(K+'.agree'),set:()=>sessionStorage.setItem(K+'.agree','1'),drop:()=>sessionStorage.removeItem(K+'.agree')};
/* ياخد اللي اتكتب على الجهاز من غير أكونت لأكونت لسه فاضي. الأصل بيفضل مكانه، وبيتاخد لأكونت واحد بس. بيرجّع سبب الرفض، أو فاضي لو تمام */
function whoTake(id){if(ACC||!/^[\w-]{1,64}$/.test(id||''))return'who';if(isDemo(S))return'demo';if(store.old(K+'.took'))return'took';const to=K+'@'+id;if(store.old(to)||store.old(to+STK.sync))return'busy';
  const put=[];try{save();for(const n of ['main','trash']){const v=store.get(n);if(v){put.push(to+STK[n]);localStorage.setItem(to+STK[n],v)}}localStorage.setItem(to+STK.media,'2');localStorage.setItem(K+'.took',id);return''}catch{put.forEach(k=>localStorage.removeItem(k));localStorage.removeItem(to+STK.media);return'space'}}
