/* ── باب الصور والتسجيلات ── في IndexedDB لأنها كبيرة */
const ksDb=()=>ksDb.p??=new Promise((ok,no)=>{const r=indexedDB.open(ACC?'ywm8.media@'+ACC:'ywm8.media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}).then(ksV7).catch(e=>{ksDb.p=null;throw e});
/* صور v7 (أو ٢: صور الجهاز من غير أكونت) بتتنسخ مرة واحدة. لو القاعدة القديمة مش موجودة مابنعملهاش، ولو النسخ وقف في النص بيكمّل المرة الجاية */
async function ksV7(d){if(!store.get('media'))return d;const rq=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});let o;
  try{o=await new Promise((ok,no)=>{const r=indexedDB.open(store.get('media')==='2'?'ywm8.media':'yawmy.media');let nw=0;r.onupgradeneeded=()=>{nw=1;r.transaction.abort()};r.onsuccess=()=>ok(r.result);r.onerror=e=>{e.preventDefault();nw?ok(null):no(r.error)}});
    if(o?.objectStoreNames.contains('m')){const st=(b,w)=>b.transaction('m',w?'readwrite':'readonly').objectStore('m'),hv=new Set(await rq(st(d).getAllKeys()));for(const id of await rq(st(o).getAllKeys()))if(!hv.has(id)){const v=await rq(st(o).get(id));await rq(st(d,1).put(v,id))}}
    store.drop('media')}catch{}finally{o?.close()}return d}
const ksTx=async(w,f)=>{const d=await ksDb();return new Promise((ok,no)=>{const t=d.transaction('m',w?'readwrite':'readonly'),r=f(t.objectStore('m'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})};
const ksPut=async(b,id=uid())=>{await ksTx(1,s=>s.put({b,at:Date.now()},id));return id}, ksGet=id=>ksTx(0,s=>s.get(id)).then(x=>x?.b), ksUrl={};
const ksSrc=async id=>ksUrl[id]??=await ksGet(id).then(b=>b?URL.createObjectURL(b):''), ksUsed=()=>new Set([...S.pages.flatMap(p=>[...(p.h||'').matchAll(/data-m="([^"]+)"/g)].map(m=>m[1])),...S.boards.flatMap(b=>b.it.flatMap(i=>[i.m,i.o]).filter(Boolean)),...(S.books||[]).map(b=>b.cv).filter(Boolean),...S.miles.map(m=>m.ph).filter(Boolean),...(S.prefs.ph?[S.prefs.ph]:[]),...(S.prefs.cvp?[S.prefs.cvp]:[])]);
/* الصورة بتصغر قبل الحفظ عشان الموقع يفضل خفيف */
async function ksImg(f,mx=1600){const i=await createImageBitmap(f),s=Math.min(1,mx/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/webp',.86));return{b,ar:c.width/c.height}}
/* حجم كل الملفات بالبايت */
const ksSize=async()=>(await ksTx(0,s=>s.getAll())).reduce((a,x)=>a+(x.b?.size||0),0);
const ksB64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function ksOut(){const M={};for(const id of ksUsed()){const b=await ksGet(id).catch(()=>0);if(b)M[id]=await ksB64(b)}return JSON.stringify(Object.keys(M).length?{...S,_media:M}:S)}
async function ksIn(M){for(const id in M||{}){if(!/^[\w-]{1,64}$/.test(id)||!/^data:[\w/+.\-;=]+,/.test(M[id]))continue;await ksPut(await(await fetch(M[id])).blob(),id);delete ksUrl[id]}}
/* اللي مابقاش مستخدم من أكتر من أسبوع بيتمسح */
setTimeout(async()=>{try{if(!store.get('main'))return;const u=ksUsed(),K1=await ksTx(0,s=>s.getAllKeys());const tr=store.get('trash')||'';for(const id of K1)if(!u.has(id)&&!tr.includes(id)){const x=await ksTx(0,s=>s.get(id));if(x&&Date.now()-x.at>6048e5)await ksTx(1,s=>s.delete(id))}}catch{}},9000);
