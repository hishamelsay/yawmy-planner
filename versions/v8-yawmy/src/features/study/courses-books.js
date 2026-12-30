/* ── ٤: كورساتي وكتبي ── */
const bkGo=(b,n)=>{const v=clamp(n,0,b.tot),k=key(noon()),d=v-b.at;b.at=v;b.log[k]=Math.max(0,(b.log[k]||0)+d);if(!b.log[k])delete b.log[k];if(v>=b.tot){if(d)b.dn=k}else{delete b.dn;if(v&&d>0)b.st='now'}delete b.pa;return d};
const bkUrl=u=>{u=(u||'').trim();if(!u)return'';if(!/^[a-z][a-z\d+.-]*:/i.test(u))u='https://'+u;try{const x=new URL(u);return/^https?:$/.test(x.protocol)&&x.hostname.includes('.')?x.href:null}catch{return null}};
function bkSay(b){const rem=b.tot-b.at,t=noon();if(rem<=0)return'خلص، مبروك';
  if(b.end){const n=-rvLate(b.end);return n<0?`معاده عدّى، وفاضل ${nU(rem,b.u)}`:`${nU(Math.ceil(rem/(n+1)),b.u)} في اليوم وتخلصه ${when(b.end)}`}
  const L=Object.keys(b.log).filter(k=>k>key(add(t,-14))).sort();if(!L.length)return b.at?'بقالك فترة ما فتحتوش':'لسه ما بدأتش فيه';
  const days=rvLate(L[0])+1,av=L.reduce((a,k)=>a+b.log[k],0)/days,n=Math.ceil(rem/av);return n>365?'بالسرعة دي هيورثوه عيالك':`على سرعتك دي هيخلص بعد ${nDay(n)}`}
