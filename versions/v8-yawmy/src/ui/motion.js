/* ═════════ v3: الكروت التفاعلية ═════════ */
const wait=ms=>new Promise(r=>setTimeout(r,calm.matches?0:ms)), EIO='cubic-bezier(.77,0,.175,1)', EO='cubic-bezier(.23,1,.32,1)', clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
/* يحرّك أرقام object من قيمة لقيمة، وبيخلص حتى لو التاب مستخبي */
function tween(o,to,ms,draw){return new Promise(res=>{const from={},t0=performance.now();let end=false;for(const k in to)from[k]=o[k];
  const fin=()=>{if(end)return;end=true;Object.assign(o,to);draw();res()};if(calm.matches)return fin();
  const f=t=>{if(end)return;const p=Math.min(1,(t-t0)/ms),e=p<.5?4*p**3:1-(-2*p+2)**3/2;if(p>=1)return fin();for(const k in to)o[k]=from[k]+(to[k]-from[k])*e;draw();requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(fin,ms+60)})}
