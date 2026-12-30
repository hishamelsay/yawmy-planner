/* ═════════ v5: مذاكرتي ═════════ */
const SC5=['#0F6B62','#B0433A','#2F6FA0','#7A5AB0','#A8650F','#4A6B2A'], subjOf=id=>S.subj.find(x=>x.id===id), wkKeys=(d=noon())=>[...Array(7)].map((_,i)=>key(add(satOf(d),i)));
const studyMin=(id,ks)=>ks.reduce((a,k)=>a+(S.study[k]?.[id]||0),0), toExam=x=>x.exam?Math.round((dk(x.exam)-noon())/864e5):null;
const exTxt=n=>n==null?'مفيش امتحان متحدد':n<0?'الامتحان عدّى':n===0?'الامتحان النهاردة، بالتوفيق':n===1?'الامتحان بكرة':`الامتحان بعد ${nDay(n)}`;
const hrs=m=>m<60?nMin(m):`${ar(Math.floor(m/60))} س${m%60?` و${ar(m%60)} د`:''}`;
/* المؤقّت بيسلّم هنا لما الكوباية تخلص */
function studyLog(n,k=key(noon())){const x=String(T.task).startsWith('s:')&&subjOf(T.task.slice(2));if(!x)return;const o=S.study[k]??={};o[x.id]=(o[x.id]||0)+n}
const studyNow=id=>{setT({task:'s:'+id,phase:'work',mode:'focus',n:0});location.hash='timer';toast(`الكوباية على ${subjOf(id).n}، دوس ابدأ`)};
function subjSheet(x){sheet({i:'i-book',h:x?'عدّل المادة':'مادة جديدة',btn:x?'احفظ التعديل':'ضيفها',f:[
    {k:'n',l:'المادة',v:x?.n,p:'رياضة',req:'اكتب اسم المادة'},
    {k:'exam',l:'الامتحان يوم إيه؟ (لو معروف)',t:'date',v:x?.exam},
    {k:'t',l:'الدروس (كل درس في سطر)',t:'area',v:x?x.topics.map(t=>t.t).join('\n'):''},
    {k:'c',l:'لون الجلدة',t:'seg',v:x?.c??S.subj.length%SC5.length,o:SC5.map((c,i)=>[i,`<i class="swt" style="background:${c}" role="img" aria-label="لون ${ar(i+1)}"></i>`])}],
  ok(v){const s=snap(),P=x?.topics||[],N=v.t.split('\n').map(t=>t.trim()).filter(Boolean),U=new Set,R=N.map(n=>{const t=P.find(t=>t.t===n&&!U.has(t));if(t)U.add(t);return t}),/* اسم درس اتعدّل: لو عدد السطور زي ما هو، ده نفس الدرس باسم جديد */T=N.map((n,i)=>R[i]||(N.length===P.length&&!U.has(P[i])?Object.assign(P[i],{t:n}):{id:uid(),t:n,d:0})),o={n:v.n,exam:v.exam,c:+v.c,topics:T};
    if(x)Object.assign(x,o);else S.subj.push({id:uid(),...o});put(s,'المادة اتحفظت')},
  del:x?()=>{const s=snap();S.subj=S.subj.filter(i=>i!==x);put(s,'المادة اتمسحت')}:0,delTxt:'امسح المادة'})}
function cStudy(){const w=wkKeys(),L=[...S.subj].sort((a,b)=>(a.exam||'9').localeCompare(b.exam||'9')).slice(0,3);
  $('#csL').innerHTML=L.map(x=>{const m=studyMin(x.id,w);return`<li><i class="swt" style="background:${SC5[x.c]}"></i><span>${esc(x.n)}<small>${exTxt(toExam(x))}، ${m?hrs(m)+' الأسبوع ده':'لسه مابدأتش'}</small></span><button class="btn quiet" data-id="${x.id}">ذاكر</button></li>`}).join('')||'<li class="empty">ضيف موادك وامتحاناتك، وذاكرها بكوباية الشاي.</li>'}
DRAW.push(onV('today',cStudy));$('#csL').onclick=e=>{const id=e.target.dataset.id;if(id)studyNow(id)};$('#csA').onclick=()=>subjSheet();
