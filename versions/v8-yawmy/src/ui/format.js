const $=s=>document.querySelector(s), esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* أداة التنسيق تجهيزها بطيء، فكل شكل بيتجهّز مرة واحدة. لو الجهاز غيّر المنطقة الزمنية بيتجهّزوا من الأول */
const NFA=new Intl.NumberFormat('ar-EG',{useGrouping:false}), NFG=new Intl.NumberFormat('ar-EG'), DTF=new Map;let DTZ;
const dtf=(l,o)=>{const z=new Date().getTimezoneOffset(),k=l+JSON.stringify(o);if(z!==DTZ){DTF.clear();DTZ=z}let f=DTF.get(k);if(!f)DTF.set(k,f=new Intl.DateTimeFormat(l,o));return f};
const ar=n=>NFA.format(Number(n)), MQ=matchMedia('(prefers-reduced-motion:reduce)'), calm={get matches(){return MQ.matches||!!window.__still}};
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x}, noon=()=>{const d=new Date();d.setHours(12,0,0,0);return d};
const fmt=(d,o)=>dtf('ar-EG',o).format(d), cal=(d,c)=>dtf('ar-EG-u-ca-'+c,{day:'numeric',month:'long'}).format(d);
const mins=t=>{const[h,m]=t.split(':');return h*60+ +m};
const clock=t=>{let[h,m]=t.split(':').map(Number);return `${ar(h%12||12)}:${m<10?ar(0):''}${ar(m)} ${h<12?'ص':'م'}`};
const satOf=d=>add(d,-((d.getDay()+1)%7)), CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.500l4 4 8-9"/></svg>';
