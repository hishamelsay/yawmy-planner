/* ═════════ المؤقّت: محفوظ، وكل دقيقة بتتحسب ═════════ */
const TK=K+'.t';
function tmSave(){try{const{mode,pre,phase,n,end,left,task,add,dm,dn,ask}=T;localStorage.setItem(TK,JSON.stringify({mode,pre,phase,n,end,left,task,add,dm,dn,ask,d:key(noon()),cust:PRE[4][1]}))}catch{}}
function credit(n,k=key(noon()),at=new Date()){S.focus[k]=(S.focus[k]||0)+n;studyLog(n,k);const sj=String(T.task).startsWith('s:')&&subjOf(T.task.slice(2)),t=sj?sj.n:loc(T.task)?.x.title;S.tlog.push({k,n,id:t?T.task:'free',t:t||'تركيز حر',at:hhmm(at)});save()}
const hhmm=d=>`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
/* لو وقفت قبل الآخر، اللي فات مابيضيعش. العدّ التنازلي مش تركيز فمابيتحسبش */
function tmPart(){if(T.phase!=='work'||T.mode==='down')return;const m=Math.floor((T.mode==='stop'?cur():tot()-cur())/60);if(m<1)return;credit(m);toast(`اتحسب لك ${nMin(m)} تركيز`)}
function tmLoad(){let t;try{t=JSON.parse(localStorage.getItem(TK))}catch{}if(!t||!PRE[t.pre])return;if(t.cust){PRE[4][1]=t.cust;PRE[4][2]=Math.max(3,Math.round(t.cust/5))}delete t.cust;if(t.d!==key(noon())&&!t.end)t.n=0;delete t.d;Object.assign(T,t);
  if(T.end){if(T.mode!=='stop'&&T.end<=Date.now()){const e=T.end,w=T.phase==='work'&&T.mode==='focus',n=wrkM();T.end=0;T.left=tot();if(T.mode==='down')toast(`${T.dn||'الوقت'} خلص وإنت بعيد`);if(w)T.ask=T.task;if(w&&S.tend!==e){S.tend=e;credit(n,key(new Date(e)),new Date(e));toast(`الكوباية خلصت وإنت بعيد، اتحسب لك ${nMin(n)}`)}setT({phase:w?'rest':'work',n:T.n+(w?1:0)})}
    else{T.brew=2;T.iv=setInterval(tea,1000)}}tea()}
const tmOf=id=>S.tlog.reduce((a,x)=>a+(x.id===id?x.n:0),0);
