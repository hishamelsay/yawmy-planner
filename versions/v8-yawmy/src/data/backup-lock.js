/* ═════════ النسخة الاحتياطية بباسورد: مشفّرة بجد (AES-GCM) ═════════ */
const bkK=async(p,s,u)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:310000},await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,[u]);
const bkAsk=o=>new Promise(r=>{let v=null;sheet({i:'i-plock',...o,ok(x){const e=o.chk?.(x);if(e)return e;v=x.p}});$('#sh').addEventListener('close',()=>r(v),{once:true})});
async function bkLock(J){if(!crypto.subtle){toast('الباسورد محتاج يومي يتفتح من لينك آمن');return}
  const p=await bkAsk({h:'باسورد للنسخة',note:'لو نسيته النسخة مش هتفتح، ومفيش طريق تاني.',btn:'نزّل النسخة',f:[{k:'p',l:'الباسورد',t:'password'},{k:'p2',l:'اكتبه تاني',t:'password'}],chk:x=>x.p.length<8?'٨ حروف على الأقل':x.p!==x.p2?'الاتنين مش زي بعض':''});if(!p)return;
  const s=crypto.getRandomValues(new Uint8Array(16)),i=crypto.getRandomValues(new Uint8Array(12)),d=await crypto.subtle.encrypt({name:'AES-GCM',iv:i},await bkK(p,s,'encrypt'),new TextEncoder().encode(J));
  return JSON.stringify({yawmy:'enc',s:lk64(s),i:lk64(i),d:(await ksB64(new Blob([d]))).split(',')[1]})}
async function bkOpen(o){for(let er='';;er='الباسورد غلط، جرّب تاني'){const p=await bkAsk({h:'النسخة دي بباسورد',note:er,btn:'افتحها',f:[{k:'p',l:'الباسورد',t:'password',req:'اكتب الباسورد'}]});if(!p)return null;try{return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:lk8(o.i)},await bkK(p,lk8(o.s),'decrypt'),lk8(o.d))))}catch{}}}
