/* الشغل من غير نت. الصفحة من النت الأول، ولو مفيش نت تطلع آخر نسخة محفوظة */
const C='ywm8-2',F='https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Rakkas&display=swap';
const G=x=>fetch(x,{signal:AbortSignal.timeout(8000)});
const put=async(k,r)=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r};
addEventListener('install',e=>{skipWaiting();e.waitUntil((async()=>{await put('./',await fetch('./index.html',{cache:'reload'}));
  /* الخطوط والأيقونات لو ماوصلتش دلوقتي هتتحفظ أول ما تتفتح */
  try{const r=await put(F,await G(F)),u=[...new Set((await r.text()).match(/https:[^)]+woff2/g)||[])];await Promise.allSettled(u.map(async x=>put(x,await G(x))))}catch{}
  await Promise.allSettled(['manifest.webmanifest','icon-192.png','icon-512.png'].map(async x=>put(x,await G(x))))})())});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ywm8-')&&k!==C)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(u.pathname.startsWith(new URL('admin',location).pathname))return; /* غرفة التحكم مابتتحفظش على الجهاز */
  if(q.mode==='navigate'){if(!u.pathname.startsWith(new URL('./',location).pathname))return;return e.respondWith(fetch(q).then(r=>put('./',r)).catch(async()=>await caches.match('./')||Response.error()))}
  if(u.origin===location.origin||u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com')e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>put(q,r))))});
addEventListener('notificationclick',e=>{e.notification.close();const go=e.notification.data?.go||'today';e.waitUntil((async()=>{const w=(await clients.matchAll({type:'window'})).find(c=>c.url.startsWith(registration.scope));if(w){await w.focus();w.postMessage({go})}else await clients.openWindow('./#'+go)})())});
