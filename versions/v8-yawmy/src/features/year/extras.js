/* ═════════ v8: كلمة اليوم، وأيامك المهمة، والسلسلة، وزي النهاردة، وشخصية الشهر، وخلفية الموبايل ═════════ */
const yWords=()=>S.words??={};
const yEvents=k=>{const md=k.slice(5),E=[],h=holiday(dk(k));if(h)E.push(h);
  if(!modOff('occ'))for(const o of S.dates)if(o.d===k||(o.y&&o.d.slice(5)===md))E.push(o.n);
  if(!modOff('study'))for(const x of S.subj)if(x.exam===k)E.push(`امتحان ${x.n}`);
  if(S.prefs.bd&&S.prefs.bd.slice(5)===md)E.push('عيد ميلادك');return E};
/* السلسلة: الأيام المتلوّنة ورا بعض لحد النهاردة (أو امبارح لو النهاردة لسه) */
function yStreak(){const got=d=>yGot(yVal(key(d)));let d=noon();if(!got(d))d=add(d,-1);const now=[];while(got(d)&&now.length<1100){now.push(key(d));d=add(d,-1)}
  let run=0,best=0;for(let x=new Date(YY,0,1,12);x.getFullYear()===YY&&(yx||key(x)<=key(noon()));x=add(x,1)){run=got(x)?run+1:0;best=Math.max(best,run)}return{now,best:Math.max(best,now.length)}}
function yTitle(m){const t=key(noon()),l=new Date(YY,m+1,0).getDate(),V_=[];for(let i=1;i<=l;i++){const k=key(new Date(YY,m,i,12));if((yx||k<=t)&&yGot(yVal(k)))V_.push(yVal(k))}
  if(V_.length<5)return'';const a=V_.reduce((x,y)=>x+y,0)/V_.length,meh='شهر ماشي الحال 🙂';
  return{pct:a>=3?'شهر الإنجاز 🏆':a>=2?meh:'شهر الأنتخة 🛋️',mood:a<=1?'شهر الروقان 😎':a<=2?meh:'شهر الصبر 🫖',sleep:a>=3?'شهر النوم الهني 😴':'شهر السهر 🦉',focus:a>=3?'شهر المكنة 🔥':a>=2?meh:'شهر السرحان ☁️',move:a>=3?'شهر العافية 💪':'شهر الكنبة 🛋️'}[ym]}
/* «من سنة في اليوم ده» */
function yAgo(k){const p=`${+k.slice(0,4)-1}${k.slice(4)}`,R=[],w=S.words?.[p],n=(S.items[p]||[]).filter(x=>x.done).length;
  if(w)R.push(`«${esc(w)}»`);if(n)R.push(`خلّصت ${jN(n,['مهمة واحدة','مهمتين','مهام','مهمة'])}`);if(S.mood[p]!=null)R.push(`مزاجك كان ${MO[S.mood[p]][0]}`);
  return R.length?`<b>من سنة:</b> ${R.join('، ')}`:'<b>من سنة:</b> مفيش حاجة متسجلة. اكتب كلمة، والسنة الجاية تلاقيها هنا.'}
function yMarks(st){$('#yG').querySelectorAll('button[data-k]').forEach(b=>{const k=b.dataset.k,w=!yx&&S.words?.[k],E=yEvents(k);
  b.classList.toggle('ywr',!!w);b.classList.toggle('yev',!!E.length);b.classList.toggle('ystk',st.now.length>1&&st.now.includes(k));
  b.dataset.a??=b.getAttribute('aria-label');const x=[b.dataset.a,...E,w].filter(Boolean).join('، ');b.setAttribute('aria-label',x);b.title=[...E,w].filter(Boolean).join('، ')})}
function yExtra(){if(!$('#yW')){$('#yG').insertAdjacentHTML('beforebegin','<div id="yW"><label for="yWt" id="yWl"></label><input id="yWt" maxlength="60" autocomplete="off"><p id="yWe"></p><p id="yWs"></p><p id="yWa"></p></div>');
    $('#yPr').insertAdjacentHTML('beforebegin','<button class="btn quiet" id="yWp">خليها خلفية موبايل</button>');$('#yWp').onclick=yWall;
    $('#yWt').oninput=e=>{const v=e.target.value.trim();if(v)yWords()[yk]=v;else delete yWords()[yk];save();yMarks(yStreak())}}
  const t=key(noon()),I=$('#yWt'),st=yStreak(),n=st.now.length,left=st.best-n+1,days=['يوم واحد','يومين','أيام','يوم'];
  $('#yWl').textContent=yk===t?'كلمة النهاردة':`كلمة ${when(yk)}`;keepV(I,S.words?.[yk]||'');I.disabled=yk>t;I.placeholder=yk>t?'اليوم ده لسه ماجاش':'أول مرتب، خلصت الامتحان، خروجة حلوة…';
  const E=yEvents(yk);$('#yWe').textContent=E.length?`📌 ${E.join('، ')}`:'';
  $('#yWs').textContent=n<2?'':`🔥 سلسلتك ${jN(n,days)} ورا بعض`+(st.best>n?`، فاضل ${jN(left,days)} وتكسر رقمك`:'، وده رقمك القياسي');
  $('#yWa').innerHTML=yx?'':yAgo(yk);
  $('#yG').querySelectorAll('.ygr').forEach((g,i)=>{const s=yTitle(yv==='month'?YMo:i);if(s)g.insertAdjacentHTML('afterend',`<small class="ymt">${s}</small>`)});yMarks(st)}
/* الخلفية: السنة كلها على صورة طولية بمقاس الموبايل، بنفس ألوان البلاط */
async function yWall(){const P=document.createElement('div');P.className=`yg y-${ym}`;P.style.cssText='position:absolute;visibility:hidden';
  P.innerHTML=['v0','v1','v2','v3','v4','no','fu'].map(c=>`<button class="${c}"></button>`).join('');$('#v-year').append(P);
  const C=Object.fromEntries([...P.children].map(b=>[b.className,getComputedStyle(b).backgroundColor])),css=getComputedStyle(document.body),v=n=>css.getPropertyValue(n).trim(),ink=v('--ink');P.remove();
  await Promise.all([document.fonts.load('800 40px Cairo','يوم'),document.fonts.load('90px Rakkas','يوم')]);
  const c=document.createElement('canvas'),g=c.getContext('2d');c.width=1080;c.height=2340;g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
  g.fillStyle=v('--wall');g.fillRect(0,0,1080,2340);const text=(s,x,y,f,col=ink)=>{g.font=f;g.fillStyle=col;g.fillText(s,x,y)};
  /* فوق فاضي عشان الساعة */
  text(`سنتي ${ar(YY)}`,540,500,'96px Rakkas');const t=key(noon()),W=296,cell=37,gap=6;
  for(let m=0;m<12;m++){const x0=1080-60-W-(m%3)*(W+36),y0=610+Math.floor(m/3)*372,f=new Date(YY,m,1,12),off=(f.getDay()+1)%7;
    text(fmt(f,{month:'long'}),x0+W/2,y0+14,'800 32px Cairo');
    for(let i=1;i<=new Date(YY,m+1,0).getDate();i++){const k=key(new Date(YY,m,i,12)),cl=yCls(k,t),p=off+i-1,x=x0+W-cell-(p%7)*(cell+gap),y=y0+46+Math.floor(p/7)*(cell+gap);
      g.beginPath();g.roundRect(x,y,cell,cell,8);if(cl==='fu'){g.strokeStyle=v('--line');g.lineWidth=2;g.stroke()}else{g.fillStyle=C[cl];g.fill()}
      if(yEvents(k).length){g.beginPath();g.arc(x+6,y+6,5,0,7);g.fillStyle='#E5484D';g.fill()}
      const strong=/v[34]/.test(cl)||(ym==='mood'&&/v\d/.test(cl));text(ar(i),x+cell/2,y+cell/2+1,'800 18px Cairo',strong?'#0B1B26':ink)}
    text(yTitle(m),x0+W/2,y0+324,'700 24px Cairo',v('--muted'))}
  const n=yStreak().best;if(n>1)text(`أطول سلسلة: ${jN(n,['يوم واحد','يومين','أيام','يوم'])}`,540,2150,'800 36px Cairo');text('يومي',540,2230,'60px Rakkas','#F5B01C');
  const b=await new Promise(r=>c.toBlob(r,'image/png')),name=`yawmy-year-${YY}.png`,file=new File([b],name,{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]}))return navigator.share({files:[file]}).catch(()=>{});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('الصورة نزلت، حطها خلفية')}
