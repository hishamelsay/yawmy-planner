/* ── النتيجة ── */
function leaf(el,d){const p=prayers(d),live=key(d)===key(noon()),nx=live?p.findIndex(x=>mins(x[1])>nowM()):-1;
  el.classList.toggle('fri',d.getDay()===5);
  el.innerHTML=`<div class="m"><span>${fmt(d,{month:'long'})}</span><span>${live?'النهاردة':''}</span><span>${ar(d.getFullYear())}</span></div><div class="dname">${fmt(d,{weekday:'long'})}</div><div class="big">${ar(d.getDate())}</div><div class="alt"><span>${cal(d,'islamic-umalqura')}</span><span>${cal(d,'coptic')}</span></div><div class="pray num">${p.map((x,i)=>`<span class="${i===nx?'next':''}">${x[0]}<b>${clock(x[1]).slice(0,-2)}</b></span>`).join('')}</div><q>${siteSay(d)||SAY[Math.floor(d/864e5)%SAY.length]}</q>`}
function setDay(d){day=d;render()}
/* الشهر أو الأسبوع الجديد بيدخل من ناحيته: الجاي من الشمال */
function slideX(el,n){if(!calm.matches)el.animate([{transform:`translateX(${n>0?-32:32}px)`,opacity:0},{transform:'none',opacity:1}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'})}
const top_=$('#top');
function tear(dir=-1,stamp=''){const g=top_.cloneNode(true);g.removeAttribute('id');g.removeAttribute('aria-live');g.classList.remove('drag');g.classList.add('ghost','torn');const from=getComputedStyle(top_).transform;
  top_.parentNode.append(g);top_.style.transition='none';top_.style.transform='';top_.classList.remove('torn','drag');setDay(add(day,1));top_.offsetWidth;top_.style.transition='';
  const btn=from==='none',hold=stamp?750:0;if(stamp)seal(g,stamp);setTimeout(()=>{swing(dir);startle()},hold);
  const a=calm.matches?g.animate({opacity:[1,0]},{duration:200,delay:hold}):g.animate([{transform:btn?'translate(0,0) rotate(0)':from},...(btn?[{transform:`translate(${dir*10}px,14px) rotate(${dir*4}deg)`,offset:.2}]:[]),{transform:`translate(${dir*Math.max(innerWidth,700)}px,${innerHeight*.55}px) rotate(${dir*34}deg)`}],{duration:btn?900:750,delay:hold,easing:'cubic-bezier(.32,.72,0,1)'});
  a.onfinish=()=>g.remove();setTimeout(()=>g.remove(),1050+hold)}
