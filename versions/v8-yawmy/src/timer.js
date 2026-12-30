/* ═════════ المؤقّت: قعدة قهوة ═════════
   صبّ الشاي = بداية التركيز، الكوباية بتنزل مع الوقت، والقهوجي ساكت ورا الجرنال لحد ما تخلص */
const FIRE7=[['بيض مسلوق',10],['مكرونة',12],['رز',20],['كيكة',35],['صينية فرن',45]];
const RST7=['قوم اتمشى لحد المطبخ وارجع','ارفع دراعاتك ومدّد ضهرك','بص من الشباك على حاجة بعيدة، عينك تعبت','اغسل وشك بمية ساقعة وتعالى','رد على اللي مستنيك، بس رد واحد'];
const SAY7={idle:['أعمل لك واحد شاي؟','الكرسي بتاعك فاضي، اتفضل','اختار هتعمل إيه، والشاي عليّا','سكر كام معلقة؟ هنسى برضو','نوّرت القهوة يا باشا'],work:['أنا ساكت أهو، ركّز إنت','بقرا الجرنال، اعتبرني مش موجود','الموبايل مش هيطير، سيبه','كمّل، الشاي لسه سخن','ماشي زي الفل','شايف القطة نامت من كتر الهدوء؟','الموبايل نايم، ماتصحّيهوش'],pause:['الشاي بيبرد يا باشا','وقفت ليه؟ الدبان بدأ يتلم','روح وتعالى، الكرسي محجوز لك'],rest:RST7,rested:['خلصت الكوباية، بالهنا والشفا','تستاهل راحة، خدها'],fire:['هنحط إيه على النار؟','قول الأكلة وأنا أعدّ لك'],cook:['أنا واقف على الحلة، ماتقلقش','ماتفتحش الغطا كل شوية','الريحة بدأت تطلع'],off:['النار هادية، نكمّل؟'],open:['عدّاد مفتوح، توقّفه إنت لما تخلص'],count:['بعدّ لك، خد راحتك','كل ٢٥ دقيقة بكوباية، والحساب عندي']};
let tmI=0,tmT0='',tmKey='';
/* بيرجّع الحالة: idle work pause rest rested | fire cook off | open count */
function tmState(l){const run=!!T.end,part=T.mode==='stop'?l>0:l<tot();return T.mode==='down'?run?'cook':part?'off':'fire':T.mode==='stop'?run?'count':part?'pause':'open':T.phase==='rest'?run||part?'rest':'rested':run?'work':part?'pause':'idle'}
const tmTitle=()=>String(T.task).startsWith('s:')?subjOf(T.task.slice(2))?.n:loc(T.task)?.x.title;
function start(){if(T.phase==='work'&&T.mode!=='down'){T.ask='';if(!T.task){const x=(S.items[key(noon())]||[]).find(i=>!i.done&&!i.time);T.task=x?x.id:'free'}}
  T.brew=2;T.end=T.mode==='stop'?Date.now()-T.left*1000:Date.now()+T.left*1000;clearInterval(T.iv);T.iv=setInterval(tea,1000);tmSave();tea();if(V==='timer')vTimer()}
function tmPause(){T.left=cur();T.end=0;clearInterval(T.iv);tmSave();tea();if(V==='timer')vTimer()}
/* بعد كوباية تركيز: راحة، وسؤال واحد «خلصتها؟» */
function tmRest(n){const id=T.task;setT({phase:'rest',n});T.ask=id;tmSave();if(S.auto)start();else if(V==='timer')vTimer()}
function ring(){beep();clearInterval(T.iv);const work=T.phase==='work';
  if(T.mode==='focus'&&work){const n=wrkM(),e=T.end;const b4=drN(fTot()),r4=rnk()[0];if(S.tend!==e){S.tend=e;credit(n)}T.end=0;T.left=tot();const nw=DRK[drN(fTot())-1];tmPing(`الكوباية خلصت، ركّزت ${nMin(n)}`);tmRest(T.n+1);tmYay();S.mnS??=b4;if(rnk()[0]!==r4)ahTell(`مبروك، بقيت ${rnk()[0]}`,12000);else if(drN(fTot())>b4)ahTell(`نزل في المنيو جديد: ${nw.n}`,12000);return}
  if(T.mode==='down'){setTimeout(beep,1200);setTimeout(beep,2400);tmPing(T.dn?`«${T.dn}» جاهز، الحقه قبل ما يشيط`:'الوقت خلص')}else tmPing('الراحة خلصت، نصب واحد كمان؟');
  T.end=0;T.left=tot();setT({phase:'work'})}
function tmPing(m){toast(m);if(document.hidden&&S.tmNo)try{if(Notification.permission==='granted')new Notification('يومي',{body:m})}catch{}}
function tmYay(){if(!['timer','today'].includes(V)||calm.matches)return;const C=['#F5B01C','#F4FBFA','#D4483B','#52B7EA'];for(let i=0;i<18;i++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',350);c.setAttribute('cy',165);c.setAttribute('r',4+i%3);c.setAttribute('fill',C[i%4]);$('#tmF').append(c);const a=Math.PI*(1+i/17),d=90+i%4*28;c.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.8}px)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.1}px,${Math.sin(a)*d*.8+70}px)`,opacity:0}],{duration:1300+i%5*120,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>c.remove();setTimeout(()=>c.remove(),2200)}}
/* الصبّة: العدّ شغال من أول لحظة، والقهوجي بيصب في نفس الوقت */
async function tmPour(){if(busy||calm.matches)return;busy=true;A.gr=1;A.lq=0;A.np=0;draw();await pour();busy=false;T.brew=2;tea()}
/* الكلام بيتغيّر كل ٥ دقايق، أو لما تدوس على القهوجي */
function tmLine(l,s){if(ahSay[1]>Date.now())return ahSay[0];const L=SAY7[s];return s==='idle'&&T.brew===2?`اتفضل، ${drk().n} على أصوله`:s==='idle'&&T.brew===1?'المية غليت، أصُب؟':s==='work'&&l<=60?'آخر شفطة يا بطل':s==='idle'&&new Date().getHours()<5&&!tmI?'الوقت اتأخر، واحدة خفيفة وننام':L[(tmI+(T.end?Math.floor(l/300):0))%L.length]}
/* كل ثانية: اللي بيتغيّر بس */
function tmScene(l){const run=!!T.end,s=tmState(l),m=Math.floor(l/60),tt=run?`${ar(m)}:${l%60<10?ar(0):''}${ar(l%60)} ${s==='rest'?'راحة':s==='cook'?T.dn||'على النار':tmTitle()||'تركيز'}`:'يومي';if(document.title!==tt)document.title=tt;
  if(tmKey!==s){tmKey=s;tmI=Math.floor(Math.random()*SAY7[s].length)}ahDraw(l,s);ahCard(l,s);
  if(V!=='timer')return tmAskS('#ahA');const E=$('#tmS'),part=T.mode==='stop'?l>0:l<tot();E.dataset.s=s;E.dataset.m=T.mode;
  const at=clock(hhmm(new Date(Date.now()+l*1000))),en=s==='work'?`شغال على: ${tmTitle()||'تركيز حر'}، تخلص ${at}`:s==='rest'&&run?`راحة لحد ${at}`:s==='cook'?`${T.dn||'اللي على النار'}، يخلص ${at}`:s==='idle'?`لو بدأت دلوقتي تخلص ${at}`:s==='pause'?tmTitle()||'':s==='count'&&m?`لحد دلوقتي ${nMin(m)}`:'';if($('#tmEnd').textContent!==en)$('#tmEnd').textContent=en;
  $('#tmGo').textContent=run?'وقّف شوية':part?'كمّل':s==='rested'?'ابدأ الراحة':s==='fire'?'ولّع النار':s==='open'?'ابدأ العدّ':`صُب ${drk().s} وابدأ`;
  $('#tmPl').hidden=T.mode==='stop'||!part;$('#tmWa').hidden=T.phase!=='rest'||T.mode!=='focus'||modOff('water');
  const sk=T.mode==='focus'&&(T.phase==='rest'?'كفاية راحة':run&&'خلصت بدري');$('#tmSkip').hidden=!sk;if(sk)$('#tmSkip').textContent=sk;
  const rs=T.mode==='stop'?part&&'خلصت، احسبها':T.mode==='down'?part&&'طفّي النار':s==='pause'&&'من الأول';$('#tmReset').hidden=!rs;if(rs)$('#tmReset').textContent=rs;
  $('#tmO').hidden=part||run;$('#tmRo').hidden=T.mode!=='focus';const q=4-T.n%4;$('#tmRo p').textContent=T.phase==='rest'&&T.n&&T.n%4===0?`خلصت ٤ كوبايات، دي راحة طويلة ${nMin(rstM())}`:q===1?'الكوباية دي وبعدها راحة طويلة':`فاضل ${ar(q)} كوبايات على الراحة الطويلة`}

const tmOpts=()=>{const o=loc(T.task),IT=[...new Set([...(S.items[key(noon())]||[]).filter(x=>!x.done).sort((a,b)=>!!b.pri-!!a.pri),o?.x].filter(Boolean))];return`<option value="">أول مهمة في اليوم</option><option value="free">تركيز حر، من غير مهمة</option>`+(IT.length?`<optgroup label="مهام النهاردة">${IT.map(x=>`<option value="${x.id}">${esc(x.title)}${x.pri?' (مستعجلة)':''}</option>`).join('')}</optgroup>`:'')+(S.subj.length&&!modOff('study')?`<optgroup label="مذاكرتي">${S.subj.map(x=>`<option value="s:${x.id}">${esc(x.n)}</option>`).join('')}</optgroup>`:'')};
/* خلصتها ولا لسه: في المؤقّت وفي الرئيسية */
function tmAskS(q){const a=T.ask&&T.mode==='focus'&&(T.phase==='rest'||!T.end)&&(String(T.ask).startsWith('s:')?subjOf(T.ask.slice(2)):loc(T.ask)?.x),A=$(q);A.hidden=!a||a.done;if(A.hidden)return;
  const h=a.title!=null?`<p>خلصت «${esc(a.title)}»؟</p><button class="btn" data-a="1">أيوه خلصت</button><button class="btn gh" data-a="0">لسه، كوباية كمان</button>`:`<p>ذاكرت ${esc(a.n)}، خلصت درس؟</p><button class="btn" data-a="2">علّم عليه</button><button class="btn gh" data-a="0">لسه بكمّل</button>`;if(A.dataset.h!==h){A.innerHTML=h;A.dataset.h=h}}
function tmAskDo(v){if(!v)return;if(v==='1')return tmFin(T.ask);T.ask='';tmSave();tea();if(v==='2')location.hash='study';else if(V==='timer')vTimer()}
function vTimer(){const td=key(noon()),run=!!T.end,fire=T.mode==='down',o=loc(T.task),sj=String(T.task).startsWith('s:')&&subjOf(T.task.slice(2));
  if(!run&&T.phase==='work'&&T.left===tot()&&(o?.x.done||(T.task&&T.task!=='free'&&!o&&!sj)))return T.task='',tmSave(),tea(),vTimer();
  seg('#tmMode',[['focus','تركيز'],['down','على النار'],['stop','عدّاد']],T.mode);tmScene(cur());
  const P=fire?FIRE7:PRE,cu=fire&&T.dm&&!FIRE7.some(f=>f[1]===T.dm&&f[0]===T.dn);
  $('#pre').hidden=T.mode==='stop';$('#pre').innerHTML=P.map((p,i)=>`<button class="press" data-i="${i}" aria-pressed="${fire?!cu&&p[0]===(T.dn||FIRE7[0][0]):i===T.pre}"><b>${p[0]}</b>${nMin(p[1])}</button>`).join('')+(fire?`<button class="press" data-i="x" aria-pressed="${!!cu}"><b>على مزاجك</b>${cu?nMin(T.dm):'إنت تقول'}</button>`:'');
  $('#tmC').hidden=!(fire?cu:T.mode==='focus'&&T.pre===4);if(document.activeElement!==$('#tmCN'))$('#tmCN').value=ar(fire?T.dm||10:PRE[4][1]);
  $('#tmW').hidden=fire;$('.tmu').hidden=fire;
  $('#tmTask').innerHTML=tmOpts();$('#tmTask').value=T.task||'';
  tmAskS('#tmAsk');
  /* اللي في إيدك دلوقتي */
  const x=!fire&&o?.x,sb=x?.subs||[];$('#tmJ').hidden=fire;$('#tmJb').innerHTML=x?`<div class="head"><h2>${esc(x.title)}</h2><button class="btn quiet" data-ok="1">خلصتها</button></div>${sb.length?sb.map((s,i)=>`<div class="lo"><label><input type="checkbox" data-s="${i}" ${s.d?'checked':''}><span>${esc(s.t)}</span></label></div>`).join(''):`<p class="tmn">${x.note?esc(x.note):'مهمة من غير خطوات، خلّصها على بعضها.'}</p>`}`:sj?`<div class="head"><h2>${esc(sj.n)}</h2><a class="btn quiet" href="#study">افتح مذاكرتي</a></div><p class="tmn">الوقت بيتحسب لوحده في المادة.</p>`:'<h2>فضّي دماغك وركّز</h2>';
  /* النهاردة */
  const f=S.focus[td]||0,G=S.fgoal||120,TL=S.tlog.filter(t=>t.k===td).slice().reverse();$('#tmGn').textContent=f>=G?`وصلت للهدف، ركّزت ${nMin(f)}`:f?`${nMin(f)}، فاضل ${nMin(G-f)} على هدفك`:'لسه أول كوباية ماتصبّتش';$('#tmGb i').style.transform=`scaleX(${Math.min(1,f/G)})`;seg('#tmGs',[[60,'ساعة'],[120,'ساعتين'],[180,'٣ ساعات'],[240,'٤ ساعات']],G);[...$('#tmGs').children].forEach(b=>press(b,+b.dataset.v===G));
  $('#tmT').innerHTML=`<b>قهوة يومي</b><small>${fmt(noon(),{weekday:'long',day:'numeric',month:'long'})}، حساب ${S.prefs.who?esc(S.prefs.who):'الزبون'}</small>${TL.length?`<ul>${TL.slice(0,6).reverse().map(t=>`<li><span>${esc(t.t)}</span><i></i><b>${nMin(t.n)}</b></li>`).join('')}</ul>${TL.length>6?`<small>وقبلهم ${ar(TL.length-6)}</small>`:''}<p><span>المجموع</span><b>${nMin(f)}</b></p>`:'<p class="nt0">النوتة فاضية، صُب أول كوباية وهتتكتب هنا.</p>'}<small>المطلوب: ولا مليم، إنت صاحب مكان</small>${f>=G?'<em>خالص</em>':''}`;$('#ntC').hidden=!TL.length;
  $('#snd').innerHTML=SND.map((s,i)=>`<button class="press" data-i="${i}" aria-pressed="${i===sn}">${s}</button>`).join('');$('#tmAuto').checked=S.auto;$('#tmNo').checked=!!S.tmNo;
  /* الأسبوع */
  const w=satOf(noon()),K=[...Array(7)].map((_,i)=>key(add(w,i))),v=K.map(k=>S.focus[k]||0),mx=Math.max(...v,50),sum=v.reduce((p,q)=>p+q),ti=K.indexOf(td),old=[...Array(ti+1)].reduce((p,_,i)=>p+(S.focus[key(add(w,i-7))]||0),0),df=sum-old;
  $('#fcSum').textContent='المجموع '+nMin(sum);$('#chart').innerHTML=v.map((n,i)=>`<div class="${i===ti?'now7':''}"><small>${n?ar(n):''}</small><i><u style="transform:scaleY(${n/mx})"></u></i><span>${fmt(add(w,i),{weekday:'long'}).replace('ال','')}</span></div>`).join('');
  const lim=key(add(noon(),-30)),B={},H=S.tlog.filter(t=>t.at&&t.k>=lim);H.forEach(t=>{const h=+t.at.slice(0,2),n=h<5?'بالليل':h<12?'الصبح':h<17?'بعد الضهر':h<21?'المغرب':'بالليل';B[n]=(B[n]||0)+t.n});const best=H.length>4&&Object.entries(B).sort((p,q)=>q[1]-p[1])[0];
  $('#tmIn').textContent=[old&&df?`${df>0?'زيادة':'أقل'} ${nMin(Math.abs(df))} عن نفس الوقت الأسبوع اللي فات`:'',best?`أحسن وقت بتركّز فيه: ${best[0]}`:''].filter(Boolean).join('. ');$('#tmIn').hidden=!$('#tmIn').textContent;
  const R={};S.tlog.filter(t=>K.includes(t.k)).forEach(t=>{const r=R[t.id]??={n:0,t:t.t};r.n+=t.n});const L=Object.values(R).sort((p,q)=>q.n-p.n).slice(0,5),lm=L[0]?.n||1;
  $('#tmL').innerHTML=L.map(t=>`<li><span>${esc(t.t)}</span><b>${nMin(t.n)}</b><i style="transform:scaleX(${t.n/lm})"></i></li>`).join('')||'<li class="empty">أول كوباية هتعرّفك وقتك بيروح فين.</li>'}

$('#tmGo').onclick=()=>{if(T.end)return tmPause();const f=T.mode==='focus'&&T.phase==='work'&&T.left===tot();if(f)tmPour();start()};
$('#tmPl').onclick=()=>{T.add=(T.add||0)+5;if(T.end)T.end+=3e5;else T.left+=300;tmSave();tea();toast('زوّدنا ٥ دقايق')};
$('#tmWa').onclick=()=>{const k=key(noon()),s=snap();S.water[k]=Math.min(S.waterGoal+4,(S.water[k]||0)+1);put(s,`بالهنا، دي الكوباية ${ar(S.water[k])} النهاردة`)};
$('#tmSkip').onclick=()=>{if(T.phase==='rest')return setT({phase:'work'});tmRest(T.n)};$('#tmReset').onclick=()=>setT({phase:'work'});
$('#tmMode').onclick=e=>{const v=e.target.dataset.v;if(!v||v===T.mode)return;if(T.end)return toast('وقّف اللي شغال الأول');setT({mode:v,phase:'work',dm:v==='down'?T.dm||FIRE7[0][1]:T.dm,dn:v==='down'?T.dn??FIRE7[0][0]:T.dn})};
$('#pre').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=b.dataset.i;if(T.mode!=='down')return setT({pre:+i,phase:'work'});if(i==='x'){setT({dn:'',dm:T.dm||15,phase:'work'});$('#tmCN').focus();return $('#tmCN').select()}setT({dn:FIRE7[i][0],dm:FIRE7[i][1],phase:'work'})};
$('#tmCN').onchange=e=>{const n=Math.round(num(e.target.value)),d=T.mode==='down';if(n<1||n>240){e.target.value=ar(d?T.dm:PRE[4][1]);return toast('المدة من دقيقة لـ ٢٤٠ دقيقة')}if(d)return setT({dm:n,dn:'',phase:'work'});PRE[4][1]=n;PRE[4][2]=Math.max(3,Math.round(n/5));T.left=tot();setT({pre:4,phase:'work'})};
$('#tmTask').onchange=e=>{T.task=e.target.value;tmSave();tea();vTimer()};$('#tmAuto').onchange=e=>{S.auto=e.target.checked;save()};
$('#tmNo').onchange=async e=>{const c=e.target;if(c.checked){const p='Notification'in window?await Notification.requestPermission().catch(()=>'denied'):'denied';if(p!=='granted'){c.checked=false;toast('المتصفح قافل التنبيهات، افتحها من إعداداته')}}S.tmNo=c.checked;save()};
$('#tmGs').onclick=e=>{const v=+e.target.closest('button')?.dataset.v;if(v){S.fgoal=v;save();vTimer()}};
$('#snd').onclick=e=>{const b=e.target.closest('button');if(!b)return;sound(+b.dataset.i);[...$('#snd').children].forEach((c,i)=>press(c,i===sn))};
/* «خلصتها»: لو العدّ شغال، الوقت اللي فات يتحسب وتدخل راحة */
function tmFin(id){const o=loc(id);if(!o||o.x.done)return;const s=snap(),on=T.task===id&&T.phase==='work'&&T.mode==='focus'&&(T.end||T.left<tot());if(on)tmRest(T.n);mark(o.x,o.k);T.ask='';if(T.task===id)T.task='';tmSave();tmYay();put(s,'عاش، واحدة خلصت')}
$('#tmAsk').onclick=e=>tmAskDo(e.target.dataset.a);
$('#tmJb').onclick=e=>{if(e.target.dataset.ok)tmFin(T.task)};$('#tmJb').onchange=e=>{const i=e.target.dataset.s,x=loc(T.task)?.x;if(i==null||!x)return;x.subs[i].d=e.target.checked;save()};
$('#tmD').onsubmit=e=>{e.preventDefault();const i=$('#tmDi'),t=i.value.trim();if(!t)return i.focus();const s=snap();S.later.push({id:uid(),title:t.slice(0,120),scope:'me'});i.value='';put(s,'شلتها في «بعدين»، ارجع لشغلك')};
$('#ntC').onclick=async()=>{const td=key(noon()),TL=S.tlog.filter(t=>t.k===td),tx=['نوتة حسابي في قهوة يومي',...TL.map(t=>`${t.t}: ${nMin(t.n)}`),`المجموع: ${nMin(S.focus[td]||0)} تركيز`,`اللقب: ${rnk()[0]}`].join('\n');try{await navigator.clipboard.writeText(tx);toast('الحساب اتنسخ، ابعته لأي حد')}catch{toast('المتصفح منع النسخ')}};
const tmZen=on=>{document.body.classList.toggle('tmz',on);press($('#tmZ'),on);$('#tmZ').textContent=on?'رجّع الصفحة':'ركّز بس';if(on)scrollTo(0,0)};
$('#tmZ').onclick=()=>tmZen(!document.body.classList.contains('tmz'));addEventListener('hashchange',()=>{if(location.hash!=='#timer')tmZen(false)});addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('tmz'))tmZen(false)});
