/* ── باب التخزين ──
   الوحيد اللي بيكلّم تخزين المتصفح. أي كود محتاج يقرا أو يحفظ بيعدّي من هنا، والصور والتسجيلات من data/media.js.
   main البيانات، good آخر نسخة سليمة، bad التالف، trash السلة، lock القفل، locked اتقفل من تاب تاني، media صور v7 لسه بتتنسخ، bell التنبيهات، timer المؤقّت.
   لو التخزين مليان أو مقفول بيرمي غلطة، واللي بينده هو اللي بيقرر يعمل إيه */
const STK={main:'',good:'.gd',bad:'.bad',trash:'.tr',lock:'.lk',locked:'.lx',media:'.mc',bell:'.n',timer:'.t'};
const store={
  key(n){if(!Object.hasOwn(STK,n))throw Error('مكان تخزين مش معروف: '+n);return K+STK[n]},
  get:n=>localStorage.getItem(store.key(n)),
  json:n=>JSON.parse(store.get(n)),
  set:(n,v)=>localStorage.setItem(store.key(n),v),
  drop:n=>localStorage.removeItem(store.key(n)),
  /* بيانات نسخة أقدم من يومي: قراية بس */
  old:k=>localStorage.getItem(k),
  /* تاب تاني كتب في المكان ده */
  watch:(n,f)=>addEventListener('storage',e=>{if(e.key===store.key(n))f(e.newValue)}),
  /* التاب ده اتفتح قفله، وبتروح لما يتقفل */
  open:{get:()=>sessionStorage.getItem(K+'.ok'),set:()=>sessionStorage.setItem(K+'.ok','1'),drop:()=>sessionStorage.removeItem(K+'.ok')}
};
