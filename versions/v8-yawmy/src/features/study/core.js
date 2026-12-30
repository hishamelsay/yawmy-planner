/* ═════════ v7: مذاكرتي ═════════
   الدرس: {t, d خلص, at خلص يوم إيه, r اتراجع كام مرة, lr آخر مراجعة}. المراجعات بعد ١ و٣ و٧ أيام من يوم ما خلص،
   ولو اتأخرت عن واحدة، اللي بعدها بتتزق على قدها.
   الكتاب أو الكورس: {id, n, u (p صفحة، l درس، v فيديو), tot, at وصلت لفين, c, end, log[يوم]} */
const RVG=[1,3,7], BU={p:['صفحة','صفحة واحدة','صفحتين','صفحات'],l:['درس','درس واحد','درسين','دروس'],v:['فيديو','فيديو واحد','فيديوهين','فيديوهات'],m:['محاضرة','محاضرة واحدة','محاضرتين','محاضرات']};
const nU=(n,u)=>n===1?BU[u][1]:n===2?BU[u][2]:`${ar(n)} ${n>=3&&n<=10?BU[u][3]:BU[u][0]}`;
function tpSet(t,on,k=key(noon())){t.d=+!!on;if(on){t.at=k;t.r=0;delete t.lr}else{delete t.at;delete t.r;delete t.lr}}
function rvNx(t){if(!t.d||!t.at||(t.r||0)>=3)return null;const r=t.r||0,a=key(add(dk(t.at),RVG[r]));if(!r||!t.lr)return a;const b=key(add(dk(t.lr),RVG[r]-RVG[r-1]));return a>b?a:b}
const rvAll=()=>S.subj.flatMap(x=>x.topics.map((t,i)=>({x,t,i,k:rvNx(t)}))).filter(o=>o.k).sort((a,b)=>a.k.localeCompare(b.k)), rvDue=(k=key(noon()))=>rvAll().filter(o=>o.k<=k);
const rvLate=k=>Math.round((noon()-dk(k))/864e5), rvTxt=t=>{if(!t.d)return'';if((t.r||0)>=3)return'ثبت';const k=rvNx(t);return!k?'':rvLate(k)>=0?'راجعه النهاردة':`مراجعة ${rvLate(k)===-1?'بكرة':`بعد ${nDay(-rvLate(k))}`}`};
const rvYes=t=>{t.r=(t.r||0)+1;t.lr=key(noon());const l=t.rl??=[];if(!l.includes(t.lr))l.push(t.lr)}, rvNo=t=>{t.at=t.fg=key(noon());t.r=0;delete t.lr};
const subSeg=v=>({k:'s',l:'المادة',t:'seg',v:v||S.subj[0]?.id,o:S.subj.map(x=>[x.id,esc(x.n)])}), needSub=()=>S.subj.length?0:(toast('ضيف مادة الأول'),subjSheet(),1);
/* الدرس خلص أو رجع: ومهمته في جدول الأيام معاه */
const tpIs=(o,s,t)=>o.tp?.s===s&&(o.tp.i?o.tp.i===t.id:o.tp.t===t.t);
function tpDone(x,t,on){tpSet(t,on);all().forEach(o=>{if(tpIs(o.x,x.id,t)&&!!o.x.done!==!!on){o.x.done=!!on;o.x.st=on?'done':'todo'}})}
