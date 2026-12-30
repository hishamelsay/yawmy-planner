/* ═════════ v6: مذاكرتي ═════════ */
function logStudy(x){sheet({i:'i-book',h:`سجّل مذاكرة ${x.n}`,note:'لو ذاكرت من غير المؤقّت، سجّل الوقت هنا عشان يتحسب.',btn:'سجّل',f:[{k:'n',l:'كام دقيقة؟',t:'num',v:30,w:0,req:'اكتب كام دقيقة'},{k:'d',l:'يوم إيه',t:'date',v:key(noon()),w:0,req:'اختار اليوم'}],
  ok(v){if(v.n>720)return'ده أكتر من ١٢ ساعة، راجع الرقم';if(v.d>key(noon()))return'اليوم ده لسه ماجاش';const s=snap(),o=S.study[v.d]??={},n=Math.round(v.n);o[x.id]=(o[x.id]||0)+n;S.focus[v.d]=(S.focus[v.d]||0)+n;put(s,`اتسجل ${nMin(n)} مذاكرة`)}})}
/* الدروس الباقية بتتوزع من النهاردة لليوم اللي قبل الامتحان، كل درس مهمة، ولما تخلص الدرس يتعلّم */
function planStudy(x){const n=toExam(x),has=t=>all().some(o=>!o.x.done&&tpIs(o.x,x.id,t)),Q=x.topics.filter(t=>!t.d&&!has(t)),L=Q.map(t=>t.t);
  if(n==null)return toast('حط معاد الامتحان الأول من «عدّل»');if(n<1)return toast('مفيش أيام قبل الامتحان نوزع عليها');if(!L.length)return toast('كل الدروس الباقية متوزعة خلاص');
  const D=L.map((_,i)=>key(add(noon(),L.length>=n?Math.floor(i*n/L.length):Math.round(i*(n-1)/Math.max(L.length-1,1)))));
  ask(`توزّع دروس ${x.n}؟`,`${L.length===1?'درس واحد':L.length===2?'درسين':`${ar(L.length)} دروس`}: ${L.map((t,i)=>`${t} ${when(D[i])}`).join('، ')}.`,'وزّعهم على أيامي',()=>{const s=snap();L.forEach((t,i)=>items(D[i]).push({id:uid(),title:`مذاكرة ${x.n}: ${t}`,scope:'me',tp:{s:x.id,t,i:Q[i].id}}));put(s,'الدروس اتوزعت على أيامك')})}
