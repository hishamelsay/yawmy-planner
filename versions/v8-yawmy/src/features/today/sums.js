function train(){const el=$('.train');if(!el)return;el.hidden=!isToday();el.style.display=isToday()?'':'none';const l=items().filter(x=>x.time).map(x=>mins(x.time)).sort((a,b)=>a-b),n=l.length,m=nowM();
  const sm=innerWidth<=820;let p=m<=l[0]?(sm?-.02:.2):n-(sm?-.02:.2);for(let i=0;i<n-1;i++)if(m>l[i]&&m<=l[i+1])p=i+.5+(m-l[i])/(l[i+1]-l[i]);el.style.setProperty('--p',p/n*100+'%')}
function sums(){hero();const l=items(),a=l.filter(x=>x.time),b=l.filter(x=>!x.time),d=x=>x.filter(i=>i.done).length;
  const nx=isToday()&&a.filter(x=>!x.done&&mins(x.time)>=nowM()).sort((p,q)=>mins(p.time)-mins(q.time))[0];
  $('#metroSum').textContent=nx?`المحطة الجاية: ${nx.title}، ${clock(nx.time)}`:a.length?`${ar(d(a))} من ${ar(a.length)} خلصوا`:'';
  $('#taskSum').textContent=b.length?(d(b)===b.length?'خلّصت كله، الله ينوّر':`${ar(d(b))} من ${ar(b.length)} خلصوا`):''}

function later(id){const s=JSON.stringify(S),l=items(),i=l.findIndex(x=>x.id===id);if(i<0)return;const[x]=l.splice(i,1);x.mv=(x.mv||0)+1;items(key(add(day,1))).push(x);save();render();toast('اتنقلت لليوم اللي بعده',s)}
