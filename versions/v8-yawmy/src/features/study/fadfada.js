/* ── فضفض: «خلصت درس التسويات»، «راجعت قيود اليومية»، «قريت ٢٠ صفحة من الأيام» ── */
const stW=s=>` ${nz(latin(s)).split(/[\s،,]+/).map(w=>w.replace(/^(?:وال|بال|لل|ال)(?=..)/,'')).filter(Boolean).join(' ')} `;
function fBook(l){const s=F0(fLead(l)),w=s.trim().split(' ')[0];if(!/^(?:قريت|قرأت|خلصت|وصلت|اتفرجت|شفت|سمعت|ذاكرت)$/.test(w))return null;
  const q=stW(l),gen=/^(?:كتاب|كورس|روايه|في|من|على)$/,sc=b=>Math.max(...[b.n,b.n.split(/[،,\-–:(]/)[0]].map(y=>{const n=stW(y).trim().split(' ').filter(x=>x.length>1&&!gen.test(x));return n.length?n.filter(x=>q.includes(` ${x} `)).length/n.length:0})),b0=S.books.map(b=>[b,sc(b)]).filter(x=>x[1]>=.5).sort((a,b)=>b[1]-a[1])[0]?.[0];
  const um=s.match(/ (?:ل|ال|لل)?(صفح|فيديو|درس|دروس|فصل|فصول|حلق|محاضر)\S* /),U=um&&(um[1]==='صفح'?'p':'x');
  let b=b0;if(!b&&um){const r=s.slice(s.indexOf(um[0])+um[0].length).replace(/(?:^| )(?:\d+|النهارد[ةه]|امبارح|(?:في|من) الكتاب)(?= |$)/g,'').trim(),L=S.books.filter(x=>x.u===U&&x.at<x.tot);if(!r&&L.length===1)b=L[0]}if(!b)return null;
  const n=/ (?:صفحتين|درسين|فيديوهين|فصلين|حلقتين|محاضرتين) /.test(s)?2:+(s.match(/ (\d+) /)?.[1]||0)||(um?1:0);if(w==='وصلت')return n?{b,to:n}:null;if(um)return{b,to:b.at+n,n};return w==='خلصت'?{b,to:b.tot}:null}
function fTopic(l){const c=fLead(l),w=c.split(' ')[0];if(!/^(?:خلصت|راجعت|حفظت|ذاكرت|نسيت)$/.test(w))return null;const q=stW(l),H=S.subj.flatMap(x=>x.topics.map(t=>({x,t}))).filter(o=>stW(o.t.t).length>4&&q.includes(stW(o.t.t)));if(!H.length)return null;const j=fSubj(l),L=j&&H.some(o=>o.x===j)?H.filter(o=>o.x===j):H,m=Math.max(...L.map(o=>o.t.t.length)),B=L.filter(o=>o.t.t.length===m);return{w,...B[0],many:B.length>1&&B[0].x!==B[1].x?B.map(o=>o.x.n):0}}
const fTpSub=s=>{const q=stW(s);return S.subj.find(x=>x.topics.some(t=>stW(t.t).length>4&&q.includes(stW(t.t))))};
/* «مش فاهم التسويات في المحاسبة»: سؤال في مادته */
const fAsk=l=>{const m=F0(l).match(/ مش (?:فاهم|فاهمة|فاهمه) (.+) $/);if(!m)return null;const x=fSubj(m[1])||fTpSub(m[1]);return x?{ask:1,x,q:m[1]}:null};
const fStu=l=>fAsk(l)||S.books&&fBook(l)||fTopic(l);
function fStuRow(l,o,p0){const g=fStu(l),now=key(noon());if(!g)return null;const k='study',pd=p0.date||o.d,d=pd&&pd<=now?pd:now;
  if(g.ask)return{k,x:`سؤال: ${digAr(g.q)}`,sub:`في أسئلة ${g.x.n}`,go(){(g.x.qs??=[]).push({id:uid(),q:digAr(g.q),a:''})}};
  if(g.b){const b=g.b,to=clamp(g.to,0,b.tot);return{k,x:g.n?`${nU(g.n,b.u)} من ${b.n}`:b.n,sub:to>=b.tot?'كده خلص، مبروك':b.u==='p'?`هتبقى في صفحة ${ar(to)} من ${ar(b.tot)}`:`هتبقى خلصت ${ar(to)} من ${ar(b.tot)}`,dup:to===b.at,go(){bkGo(b,g.n?b.at+g.n:to)}}}
  const{x,t,w}=g;if(g.many)return{k,x:digAr(l),bad:`«${t.t}» موجود في ${g.many.join(' و')}، اكتب اسم المادة معاه`};
  if(w==='ذاكرت'){const m=fDur(l);if(m)return{k,x:`ذاكرت ${t.t} ${nMin(m)}`,sub:`${when(d)}، مادة ${x.n}`,go(){const q=S.study[d]??={};q[x.id]=(q[x.id]||0)+m;S.focus[d]=(S.focus[d]||0)+m}}}
  if(w==='نسيت')return t.d?{k,x:`نسيت ${t.t}`,sub:`${x.n}، هنراجعه من الأول من بكرة`,go(){rvNo(t)}}:null;
  if(w==='راجعت'){if(!t.d)return null;const r=t.r||0;return{k,x:`راجعت ${t.t}`,sub:t.at?r>=3?`${x.n}، ده ثابت أصلًا`:`${x.n}، اتراجع ${ar(r+1)} من ٣`:`${x.n}، وهيدخل المراجعة`,dup:r>=3||t.lr===now,go(){t.at?r<3&&rvYes(t):tpSet(t,1)}}}
  return{k,x:`خلصت ${t.t}`,sub:t.d?`${x.n}، متعلّم قبل كده`:`${x.n}، وهفكّرك تراجعه`,dup:!!t.d,go(){if(!t.d)tpSet(t,1,d);all().forEach(z=>{if(tpIs(z.x,x.id,t)&&!z.x.done){z.x.done=true;z.x.st='done'}})}}}
