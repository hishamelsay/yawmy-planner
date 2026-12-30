/* تقويم الموبايل: ملف مواعيد، والموبايل نفسه هو اللي بيرن حتى والموقع مقفول */
function icsGet(name,L){if(!L.length)return toast('مفيش مواعيد جاية بساعتها');
  const z=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),x=s=>String(s).replace(/([\\;,])/g,'\\$1').replace(/\s*\n\s*/g,' '),fo=l=>{const c=[...l],o=[];while(c.length)o.push(c.splice(0,34).join(''));return o.join('\r\n ')},n=z(new Date());
  const T=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Yawmy//AR','CALSCALE:GREGORIAN',...L.flatMap(e=>['BEGIN:VEVENT',`UID:${e.u}@yawmy`,`DTSTAMP:${n}`,`DTSTART:${z(e.at)}`,`DTEND:${z(new Date(+e.at+(e.len||10)*6e4))}`,fo(`SUMMARY:${x(e.t)}`),'BEGIN:VALARM','ACTION:DISPLAY',fo(`DESCRIPTION:${x(e.t)}`),`TRIGGER:-PT${e.al||0}M`,'END:VALARM','END:VEVENT']),'END:VCALENDAR',''].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([T],{type:'text/calendar;charset=utf-8'}));a.download=`yawmy-${name}.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast(`نزلوا ${ar(L.length)} تنبيه، افتح الملف من موبايلك`)}
const icsAt=(d,m)=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),m/60|0,m%60), icsNew=l=>l.filter(e=>e.at>new Date());
function icsRama(){const o=ramaNt();return icsNew(RD().flatMap(x=>{const v=imV(x.d);return[o.suh&&{u:'suh'+x.k,t:'المسحراتي: قوم اتسحّر',at:icsAt(x.d,v.f-o.lead)},o.ims&&{u:'ims'+x.k,t:'الإمساك',at:icsAt(x.d,v.im)},o.ift&&{u:'ift'+x.k,t:`الفطار، ${ar(x.i)} رمضان`,at:icsAt(x.d,v.g)}].filter(Boolean)}))}
function icsAll(){const N=noon(),ld=ntP().lead,E=[];for(let i=0;i<60;i++){const d=add(N,i),k=key(d);
    for(const x of S.items[k]||[])if(x.time&&!x.done)E.push({u:x.id+k,t:x.title,at:icsAt(d,mins(x.time)),len:30,al:ld});
    if(i<30){if(!modOff('mood'))for(const m of S.meds)if(m.t&&mdLive(m,k))E.push({u:'m'+m.id+k,t:`ميعاد ${m.n}`,at:icsAt(d,mins(m.t))});
      if(!modOff('study'))for(const s of S.subj)for(const l of s.lec||[])if(l.t&&+l.d===d.getDay())E.push({u:'l'+l.id+k,t:`${l.k} ${s.n}`,at:icsAt(d,mins(l.t)),len:90,al:ld})}
    if(!modOff('body'))for(const v of S.visits)if(!v.ok&&v.d===k&&v.t)E.push({u:'v'+v.id,t:`${VK[v.k][0]}: ${v.n}`,at:icsAt(d,mins(v.t)),len:30,al:ld})}
  return icsNew(E)}
$('#ntIcs').onclick=()=>icsGet('mawaeed',icsAll());
