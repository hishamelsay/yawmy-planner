/* ═════════ v6: السنة في بلاطة ═════════
   كل يوم مربع، ولونه بييجي لوحده من اللي اتسجل في اليوم ده */
let YY=noon().getFullYear(),YMo=noon().getMonth(),ym='pct',yv='year',yx=false,yk=key(noon());
const YL={pct:['مفيش','شوية','النص','أغلبه','كله'],mood:MO.map(m=>m[0]),sleep:['مش متسجل','قليل','ناقص','قرّبت','مظبوط'],focus:['مفيش','شوية','نص هدفك','قرّبت','وصلت'],move:['مفيش','شوية','ربع ساعة','نص ساعة','أكتر']},
  YE={pct:'كل مربع يوم من سنتك. كل ما تخلّص مهام وعادات أكتر، لون اليوم يغمق، ولو خلّصتهم كلهم بيطلع عليه نجمة صفرا.',mood:'كل مربع يوم، ولونه المزاج اللي اخترته في كارت «عامل إيه؟».',sleep:'كل مربع يوم، ولونه نومك: كل ما تقرّب من هدفك اللون يغمق.',focus:'كل مربع يوم، ولونه وقت تركيزك في المؤقّت قصاد هدفك اليومي.',move:'كل مربع يوم، ولونه الدقايق اللي اتحركتها.'};
/* المثال ثابت ومابيتحفظش، عشان يبان الشكل وهو مليان */
const yEx=k=>{let h=7;for(const c of k+ym)h=(h*31+c.charCodeAt(0))%9973;return ym==='mood'?[0,0,1,1,1,2,2,3,4][h%9]:[0,1,2,2,3,3,3,4,4][h%9]};
const yVal=k=>{if(yx)return yEx(k);if(ym==='mood')return S.mood[k]??-1;if(ym==='sleep'){const h=slH(S.sleep[k])/S.sleepGoal;return!h?0:h<.5?1:h<.7?2:h<.87?3:4}if(ym==='focus'){const f=(S.focus[k]||0)/(S.fgoal||120);return!f?0:f<.34?1:f<.67?2:f<1?3:4}if(ym==='move'){const m=mvM(k);return!m?0:m<15?1:m<30?2:m<45?3:4}const p=dayPct(k);return p<=0?0:p<.34?1:p<.67?2:p<1?3:4};
const yGot=v=>ym==='mood'?v>=0:v>0, yCls=(k,t)=>{if(k>t&&!yx)return'fu';const v=yVal(k);return v<0?'no':'v'+v};
function yMonth(m,big){const t=key(noon()),f=new Date(YY,m,1,12),l=new Date(YY,m+1,0).getDate(),nm=fmt(f,{month:'long'});
  return`<div class="ygr">${big?[...Array(7)].map((_,i)=>`<b class="wd">${fmt(add(satOf(noon()),i),{weekday:'long'}).replace('ال','')}</b>`).join(''):''}${'<i></i>'.repeat((f.getDay()+1)%7)}${[...Array(l)].map((_,i)=>{const k=key(new Date(YY,m,i+1,12)),c=yCls(k,t),v=+c.slice(1);return`<button data-k="${k}" class="${c} ${k===t?'cur':''}" aria-pressed="${big&&k===yk}" aria-label="${ar(i+1)} ${nm}${c==='fu'?'، لسه ماجاش':`، ${isNaN(v)?'مش متسجل':YL[ym][v]}`}"><span aria-hidden="true">${ar(i+1)}</span></button>`}).join('')}</div>`}
function vYear(){const t=key(noon()),ks=[];for(let d=new Date(YY,0,1,12);d.getFullYear()===YY;d=add(d,1))ks.push(key(d));
  seg('#yM',[['pct','إنجازي'],['mood','مزاجي'],['sleep','نومي'],['focus','تركيزي'],['move','حركتي']].filter(x=>(x[0]!=='move'||!modOff('move'))&&(x[0]!=='sleep'||!modOff('sleep'))),ym);seg('#yV',[['year','السنة كلها'],['month','شهر شهر']],yv);
  $('#yT').textContent=yv==='month'?fmt(new Date(YY,YMo,1,12),{month:'long',year:'numeric'}):`سنة ${ar(YY)}`;$('#yE').textContent=YE[ym]+(yv==='year'?innerWidth<=820?' دوس على أي شهر تكبّره.':' دوس على أي يوم تدخله، أو على اسم الشهر تكبّره.':' دوس على أي يوم تشوف ملخصه.');$('#v-year').classList.toggle('yall',yv==='year');
  press($('#yX2'),yx);$('#yX2').textContent=yx?'رجّع أيامي أنا':'وريني مثال مليان';$('#yBadge').hidden=!yx;$('#ySt').textContent=yx?'أرقام المثال':'سنتك بالأرقام';
  const g=$('#yG');g.className=`yg y-${ym} ${yv==='month'?'one':''}`;
  g.innerHTML=yv==='month'?yMonth(YMo,1):[...Array(12)].map((_,m)=>`<section><button class="ymn" data-m="${m}">${fmt(new Date(YY,m,1,12),{month:'long'})}</button>${yMonth(m)}</section>`).join('');
  let n=0,run=0,mx=0;const by=Array(12).fill(0);ks.filter(k=>k<=t||yx).forEach(k=>{if(yGot(yVal(k))){n++;run++;mx=Math.max(mx,run);by[+k.slice(5,7)-1]++}else run=0});const bm=by.indexOf(Math.max(...by));
  $('#yS').innerHTML=n?`<li><b class="num">${ar(n)}</b>يوم متلوّن</li><li><b class="num">${ar(mx)}</b>أطول سلسلة ورا بعض</li><li><b>${fmt(new Date(YY,bm,1,12),{month:'long'})}</b>أكتر شهر متلوّن</li>`:'<li class="empty">لسه مفيش أيام متلوّنة في السنة دي. خلّص أي مهمة أو عادة، ومربع النهاردة هيتلوّن لوحده.</li>';
  $('#yK').innerHTML=YL[ym].map((x,i)=>`<li><i class="v${i}"></i>${x}</li>`).join('');$('#yK').className='yk y-'+ym;yDay();yHas();yExtra()}
/* ملخص اليوم اللي اتداس عليه */
function yDay(){const k=yk,t=key(noon()),d=dk(k),l=S.items[k]||[],dn=l.filter(x=>x.done),h=S.habits.filter(x=>x.days[k]),sp=(S.spend[k]||[]).reduce((a,x)=>a+x.a,0),sl=slH(S.sleep[k]),R=[];
  if(l.length)R.push(['المهام والمواعيد',`${ar(dn.length)} من ${ar(l.length)}`]);if(S.habits.length)R.push(['العادات',`${ar(h.length)} من ${ar(S.habits.length)}`]);if(S.mood[k]!=null)R.push(['المزاج',MO[S.mood[k]][0]]);if(sl)R.push(['النوم',`${hm(sl)} ساعة`]);if(S.focus[k])R.push(['التركيز',hrs(S.focus[k])]);if(sp)R.push(['المصروف',EGP(sp)]);
  $('#yD').innerHTML=`<h2>${when(k)}</h2><p class="fdc">${fmt(d,{day:'numeric',month:'long',year:'numeric'})}</p>${k>t?'<p class="empty">اليوم ده لسه ماجاش.</p>':`<p class="ypc"><b class="num">${ar(Math.round(dayPct(k)*100))}٪</b> من يومك خلص</p><ul class="lst">${R.map(([a,b])=>`<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>${dn.length?`<p class="fdc">خلّصت: ${dn.map(x=>esc(x.title)).join('، ')}</p>`:''}`}<button class="btn go wide" data-go="1">افتح اليوم ده</button>`}
VIEWS.year=vYear;
const yStep=n=>{if(yv==='year')YY+=n;else{const d=new Date(YY,YMo+n,1,12);YY=d.getFullYear();YMo=d.getMonth()}vYear();slideX($('#yG'),n)};
$('#yP').onclick=()=>yStep(-1);$('#yX').onclick=()=>yStep(1);$('#yM').onclick=e=>{const v=e.target.dataset.v;if(v){ym=v;vYear()}};$('#yV').onclick=e=>{const v=e.target.dataset.v;if(v){yv=v;vYear()}};$('#yX2').onclick=()=>{yx=!yx;vYear()};
$('#yG').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){YMo=+b.dataset.m;yv='month';return vYear()}yk=b.dataset.k;if(yv==='year'&&innerWidth<=820){YMo=dk(yk).getMonth();yv='month';return vYear()}if(yv==='year'){day=dk(yk);location.hash='today';return}vYear();$(`#yG [data-k="${yk}"]`)?.focus({preventScroll:true})};
$('#yD').onclick=e=>{if(e.target.dataset.go){day=dk(yk);location.hash='today'}};
$('#yPr').onclick=()=>{const v=yv;yv='year';vYear();print();yv=v;vYear()};
