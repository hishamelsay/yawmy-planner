/* ── حصاد السنة: ملخص فوق، وتحته مجموعات، وكل رقم بأيقونته وجملة تفهّمه ── */
const YDID={pct:'خلّصت فيه حاجة',mood:'سجّلت مزاجك',sleep:'سجّلت نومك',focus:'ركّزت فيه',move:'اتحركت فيه'};
const yIc=i=>`<svg aria-hidden="true"><use href="#${i}"/></svg>`, yDays=['يوم واحد','يومين','أيام','يوم'];
const yTime=m=>{const h=Math.floor(m/60),n=m%60;return[h&&jN(h,['ساعة','ساعتين','ساعات','ساعة']),n&&jN(n,['دقيقة','دقيقتين','دقايق','دقيقة'])].filter(Boolean).join(' و')};
/* الملخص: كام يوم متلوّن، وأطول سلسلة، وأحسن شهر */
function yTop(){const t=key(noon()),by=Array(12).fill(0);let n=0,run=0,mx=0;
  for(let d=new Date(YY,0,1,12);d.getFullYear()===YY;d=add(d,1)){const k=key(d);if(k>t&&!yx)break;if(yGot(yVal(k))){n++;run++;mx=Math.max(mx,run);by[d.getMonth()]++}else run=0}
  if(!n)return'';const bm=by.indexOf(Math.max(...by)),box=(i,b,s,x)=>`<li>${yIc(i)}<div><b>${b}</b><span>${s}</span><small>${x}</small></div></li>`;
  return`<ul class="ytop">${box('i-year',jN(n,yDays),YDID[ym],'من أول السنة لحد النهاردة')}${box('i-bolt',jN(mx,yDays),'أطول سلسلة','أيام ورا بعض من غير ما تقطع')}${box('i-pyr',fmt(new Date(YY,bm,1,12),{month:'long'}),'أحسن شهر',`فيه ${jN(by[bm],yDays)} متلوّنة`)}</ul>`}
function yHas(){const y=String(YY),I=k=>k.startsWith(y)&&k<=hNow(),su=o=>Object.entries(o||{}).reduce((a,[k,v])=>a+(I(k)&&+v>0?+v:0),0),on=m=>!modOff(m),G=[[],[],[]],put1=(g,i,l,v,s='')=>G[g].push(`<li>${yIc(i)}<span>${l}${s&&`<small>${s}</small>`}</span><b>${v}</b></li>`);
  const T=Object.entries(S.items).filter(([k])=>I(k)).flatMap(x=>x[1]).filter(x=>x.done).length,f=su(S.focus),st=Object.entries(S.study).filter(([k])=>I(k)).reduce((a,[,o])=>a+Object.values(o).reduce((x,z)=>x+z,0),0),hb=S.habits.reduce((a,h)=>a+Object.keys(h.days).filter(k=>I(k)&&h.days[k]).length,0),mv=Object.keys(S.move).filter(I).reduce((a,k)=>a+mvM(k),0),bk=S.books.filter(b=>b.dn?.startsWith?.(y)&&b.at>=b.tot).length,pg=S.books.filter(lbBk).reduce((a,b)=>a+su(b.log),0),wt=su(S.water),sp=Object.entries(S.spend).filter(([k])=>I(k)).reduce((a,[,l])=>a+l.reduce((x,z)=>x+z.a,0),0),po=potA().reduce((a,p)=>a+su(p.log),0),sl=Object.entries(S.sleep).filter(([k])=>I(k)).map(x=>slH(x[1])).filter(Boolean);
  if(T)put1(0,'i-list','مهام خلّصتها',ar(T));
  if(f)put1(0,'i-cup','وقت تركيزك',yTime(f),`يعني ${jN(Math.max(1,Math.round(f/25)),['كوباية شاي','كوبايتين شاي','كوبايات شاي','كوباية شاي'])}`);
  if(st&&on('study'))put1(0,'i-book','وقت مذاكرتك',yTime(st));
  if(pg&&on('study'))put1(0,'i-ledger','صفحات قريتها',ar(pg),bk?`وخلصت ${jN(bk,['كتاب واحد','كتابين','كتب','كتاب'])}`:'');
  if(hb&&on('habits'))put1(1,'i-tile','مرات التزمت بعادة',ar(hb));
  if(mv&&on('move'))put1(1,'i-bolt','وقت الحركة',yTime(mv));
  if(sl.length&&on('sleep'))put1(1,'i-moon','متوسط نومك',`${hm(sl.reduce((a,b)=>a+b,0)/sl.length)} ساعة`,'في الليلة');
  if(wt&&on('water'))put1(1,'i-drop','مية شربتها',`${ar(Math.max(1,Math.round(wt/4)))} لتر`,'تقريبًا');
  if(sp&&on('money'))put1(2,'i-wallet','صرفت',`${money3(sp)} جنيه`,'من مصروف كل يوم');
  if(po&&on('pot'))put1(2,'i-pot','حوّشت في الحصّالة',`${money3(po)} جنيه`);
  const card=([n,i,c],j)=>G[j].length?`<section style="--c:var(${c})"><h3>${yIc(i)}${n}</h3><ul>${G[j].join('')}</ul></section>`:'',top=yTop();
  $('#yH').innerHTML=`<h2>${yx?'سنة المثال':`حصاد سنة ${ar(YY)}`}</h2>${top}${yx?'':top||G.some(g=>g.length)?`<div class="ygrp">${[['شغلك ومذاكرتك','i-book','--teal'],['صحتك','i-heart','--sky'],['فلوسك','i-wallet','--mango']].map(card).join('')}</div>`:'<p class="empty">السنة دي لسه ما بدأتش عندك. أول حاجة تسجلها هتبان هنا.</p>'}`}
