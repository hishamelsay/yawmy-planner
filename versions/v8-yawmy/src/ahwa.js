/* ═════════ قهوة يومي: المنيو والزباين والطاولة ═════════
   كل ما تركّز، المنيو يفتح مشاريب جديدة. مفيش فلوس ومفيش عقاب */
const DRK=[{n:'شاي كشري',s:'الشاي',t:'شاي',m:0,c:['#A63D12','#D9662C'],q:'فتلة؟ عيب، ده كشري على أصوله'},{n:'شاي بنعناع',s:'الشاي',t:'نعناع',m:0,c:['#A24A12','#D98030'],g:'mnt',q:'النعناع لسه مقطوف من البلكونة'},{n:'قهوة مظبوط',s:'القهوة',t:'بُن',m:60,c:['#2E140A','#5E3018'],q:'بوش، ولو الوش راح أعملها تاني'},{n:'ينسون',s:'الينسون',t:'ينسون',m:150,c:['#C28A22','#EDC05A'],q:'هدّي أعصابك، الدنيا مش هتطير'},{n:'كركديه',s:'الكركديه',t:'كركديه',m:300,c:['#8E1030','#D02850'],q:'أسواني، ولونه يفتح النفس'},{n:'سحلب',s:'السحلب',t:'سحلب',m:600,c:['#E2CFA8','#FBF1DC'],g:'nut',q:'بالمكسرات، عشان إنت غالي'},{n:'شاي بحليب',s:'الشاي',t:'حليب',m:900,c:['#B0713F','#DCA876'],q:'زي بتاع الحاجة بالظبط'},{n:'تمر هندي',s:'التمر',t:'تمر',m:1500,c:['#4A1A10','#8A3A22'],g:'ice',q:'مشبّر، يرد الروح'}];
const RNK=[['زبون جديد',0],['زبون معروف',120],['زبون دايم',400],['صاحب الكرسي',1000],['شريك في القهوة',2500],['عمدة القهوة',6000]];
const TWN=['','يك','دو','سيه','جهار','بيش','شيش'],TWD=['','هب يك','دوبارة','دوسة','دورجي','دبش','دوشيش'],PIP=['','4','08','048','0268','02468','023568'];
const PSN={tk:'توك توك معدّي، ولا يهمك',bk:'عم العيش فايت، طابونة سخنة'};
let ahSay=['',0],ahPose='',ahLit='',ahPl=0;
const fTot=()=>Object.values(S.focus).reduce((a,b)=>a+b,0), drk=()=>DRK[S.drk]&&fTot()>=DRK[S.drk].m?DRK[S.drk]:DRK[0], rnk=()=>{const t=fTot(),i=RNK.reduce((a,r,i)=>t>=r[1]?i:a,0);return[RNK[i][0],RNK[i+1],t]}, drN=t=>DRK.filter(d=>t>=d.m).length;
/* كلمة عابرة من القهوجي، وبعدها يرجع لكلامه */
const ahTell=(t,ms=4200)=>{ahSay=[t,Date.now()+ms];say2(t)};
const twN=(a,b)=>a===b?TWD[a]:`${TWN[Math.max(a,b)]} ${TWN[Math.min(a,b)]}`, die=n=>[...PIP[n]].map(c=>`<circle cx="${[-6,0,6][c%3]}" cy="${[-6,0,6][c/3|0]}" r="2.300" fill="${n===1?'#C9323A':'#1E1410'}"/>`).join('');
const dieSet=(a,b)=>[...document.querySelectorAll('.ah-d g')].forEach((g,i)=>{g.setAttribute('transform',`translate(${i?248:218} 228)`);g.innerHTML=die(i?b:a)});
function tawla(){const R=()=>1+Math.floor(Math.random()*6),[a,b,c,d]=[R(),R(),R(),R()],w=S.twl??={a:0,b:0};document.querySelectorAll('.ah-d').forEach((g,i)=>{if(!calm.matches)g.animate([{transform:`translate(${120+i*20}px,-60px) rotate(0)`},{transform:`translate(${-12+i*16}px,0) rotate(${-300-i*90}deg)`,offset:.6},{transform:'translateY(-10px) rotate(-345deg)',offset:.8},{transform:'rotate(-360deg)'}],{duration:760,easing:'cubic-bezier(.2,.7,.4,1)'})});
  setTimeout(()=>dieSet(a,b),calm.matches?0:420);const r=a+b-c-d;if(r>0)w.a++;else if(r<0)w.b++;save();
  setTimeout(()=>ahTell(`إنت ${twN(a,b)}، وأنا ${twN(c,d)}. ${r>0?'كسبتني، المشروب عليّا':r<0?'خدتها منك، معلش':'خالصين، ارمي تاني'}. النتيجة ${ar(w.a)} لـ ${ar(w.b)}`,9000),calm.matches?0:700)}
function ahSky(){const pr=prayers(noon()).map(x=>mins(x[1])),m=tkNowM();return m<pr[0]-10||m>pr[3]+35?'night':m<pr[0]+123?'dawn':m>pr[3]-50?'sunset':'day'}
/* المشهد نفسه بيتنقل بين كارت الرئيسية وصفحة المؤقّت */
function ahHost(){const t=V==='timer',h=$(t?'#tmH':'#ahH'),st=$('#tea').parentNode;if(st.parentNode!==h){h.append(st);$('#tea').setAttribute('viewBox',t?'0 -62 560 342':'0 -4 560 304')}}
function ahDraw(l,s){ahHost();const E=$('#tea'),d=drk(),run=!!T.end,now=new Date(),p=ahSky();if($('#ahG').nextElementSibling!==$('.ah-fy'))E.insertBefore($('#ahG'),$('.ah-fy'));E.dataset.s=s;E.dataset.m=T.mode;E.dataset.p=p;E.dataset.g=d.g||'';E.dataset.r=sn?1:0;E.style.setProperty('--dk1',d.c[0]);E.style.setProperty('--dk2',d.c[1]);if($('#ahTx').textContent!==d.t){$('#ahTx').textContent=d.t;$('#ahTi').setAttribute('fill',d.t==='شاي'?'#C9323A':d.c[0])}
  const lit=S.lmp??(p!=='day');E.dataset.l=lit?1:0;
  /* الشمس أو القمر: ماشيين مع الكوباية وهي شغالة */
  const f=s==='work'||s==='cook'||s==='pause'||s==='off'?1-l/tot():p==='night'?.35:clamp((tkNowM()-360)/660,.05,.95);$('#ahSn').style.transform=`translate(${418+f*96}px,${146-Math.sin(f*Math.PI)*52}px)`;
  const M=now.getMinutes()+now.getSeconds()/60,H=now.getHours()%12+M/60;$('#ahH1').setAttribute('transform',`rotate(${H*30} 82 62)`);$('#ahH2').setAttribute('transform',`rotate(${M*6} 82 62)`);
  const lm=run&&T.mode!=='stop'?Math.min(l/60,59.9):0,pt=a=>`${82+22*Math.sin(a)} ${62-22*Math.cos(a)}`,a0=M*Math.PI/30,a1=a0+lm*Math.PI/30;$('#ahAr').setAttribute('d',lm?`M82 62L${pt(a0)}A22 22 0 ${lm>30?1:0} 1 ${pt(a1)}z`:'');
  if(!busy){const np=s==='work'||s==='count',want=np?'np':'';if(want!==ahPose){ahPose=want;go2(np?{np:1,lx:222,ly:166,rx:330,ry:164,hr:0}:{...REST,np:0},520)}
    const fc=s==='rest'||s==='rested'?0:s==='pause'?3:1;if($('#hd').dataset.i!=fc){$('#hd').dataset.i=fc;$('#hd').innerHTML=head(fc)}}}
/* تحت المشهد في الرئيسية */
function ahCard(l,s){const run=!!T.end,part=T.mode==='stop'?l>0:l<tot(),d=drk(),[r,nx,t]=rnk(),f=S.focus[key(noon())]||0,G=S.fgoal||120,sel=$('#ahT');
  $('#ahO').hidden=run||part||T.mode==='down';if(!$('#ahO').hidden&&document.activeElement!==sel){const h=tmOpts();if(sel.dataset.h!==h){sel.innerHTML=h;sel.dataset.h=h}sel.value=T.task||''}
  const news=drN(t)>(S.mnS??drN(t));document.querySelectorAll('.ahm').forEach(b=>{const h=`<i style="--dk1:${d.c[0]};--dk2:${d.c[1]}"></i>${d.n}${news?'<em>جديد</em>':''}`;if(b.innerHTML!==h&&b.dataset.h!==h){b.innerHTML=h;b.dataset.h=h}});
  document.querySelectorAll('.ahd').forEach(b=>b.hidden=!(T.mode==='focus'&&T.phase==='rest'));
  document.querySelectorAll('.ahr').forEach(e=>{const h=`<span><b>${r}</b>، ${nx?`فاضل ${hrs(nx[1]-t)} وتبقى ${nx[0]}`:'مفيش فوقك غير السقف'}</span><span>${f>=G?`هدف النهاردة خلص، ${hrs(f)}`:`النهاردة ${hrs(f)} من ${hrs(G)}`}</span>`;if(e.dataset.h!==h){e.innerHTML=h;e.dataset.h=h}});$('#ahB i').style.transform=`scaleX(${Math.min(1,f/G)})`}
function menuO(){const t=fTot();S.mnS=drN(t);save();$('#mnL').innerHTML=DRK.map((d,i)=>{const o=t>=d.m;return`<button type="button" data-i="${i}" aria-pressed="${d===drk()}" class="${o?'':'mnx'}"><svg viewBox="0 0 60 74" aria-hidden="true"><path d="M7 ${o?16:62}h46l-5 ${o?52:6}q-1 4-5 4H17q-4 0-5-4z" fill="${d.c[1]}"/><path d="M5 6h50l-6 62q-1 4-5 4H16q-4 0-5-4z" fill="none" stroke="currentColor" stroke-width="3"/>${o?`<path d="M16 14l4 50" stroke="#fff" stroke-width="4" opacity=".35"/>`:''}</svg><b>${d.n}</b><small>${o?d.q:`ركّز كمان ${hrs(d.m-t)} وتنزل المنيو`}</small></button>`}).join('');if(!$('#mnD').open)$('#mnD').showModal()}
document.querySelectorAll('.ahm').forEach(b=>b.onclick=menuO);$('#mnX').onclick=()=>$('#mnD').close();$('#mnD').onclick=e=>{if(e.target===$('#mnD'))$('#mnD').close()};$('#mnD').onclose=()=>tea();
$('#mnL').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=DRK[b.dataset.i];if(fTot()<d.m)return toast(`${d.n} لسه، ركّز كمان ${hrs(d.m-fTot())}`);S.drk=+b.dataset.i;save();$('#mnD').close();tea();ahTell(d.q);if(!calm.matches)$('#ahG').animate([{transform:'none'},{transform:'translateY(-12px)'},{transform:'none'}],{duration:420,easing:EO})};
$('#ahT').onchange=e=>{T.task=e.target.value;tmSave();tea()};document.querySelectorAll('.ahd').forEach(b=>b.onclick=tawla);
$('#ahA').onclick=e=>tmAskDo(e.target.dataset.a);
/* المشهد كله بيتداس */
$('#tea').onclick=e=>{const h=q=>e.target.closest(q),hop=(q,k,ms=600)=>{if(!calm.matches)$(q).animate(k,{duration:ms,easing:EO})};
  if(h('#ahDc'))return tawla();
  if(h('#ahG')){hop('#ahG',[{transform:'none'},{transform:'translateY(-34px) rotate(-12deg)',offset:.45},{transform:'none'}],750);return ahTell(['بالهنا والشفا','سخن، على مهلك','شفطة محترمة'][tmI++%3])}
  if(h('#ahRd')){sound((sn+1)%SND.length);tea();if(V==='timer')vTimer();return ahTell(sn?`الراديو على: ${SND[sn]}`:'قفلنا الراديو')}
  if(h('#ahLp')){S.lmp=!(S.lmp??ahSky()!=='day');save();tea();return ahTell(S.lmp?'نوّرت القهوة':'وفّرنا في الكهربا')}
  if(h('#ahCt')){hop('#ahCt',[{transform:'none'},{transform:'translateY(-14px)'},{transform:'none'}],420);return ahTell(['مشمش بتقول لك كمّل شغلك','مياو. يعني عايزة تونة','مشمش مديرة المكان، أنا موظف عندها'][tmI++%3])}
  if(h('.ah-tk'))return ahTell(PSN.tk);if(h('.ah-bk'))return ahTell(PSN.bk);if(h('#ahW'))return ahTell(T.end&&T.mode==='focus'?'الشارع مش هيطير، ارجع لشغلك':'الشارع زحمة، خليك قاعد معايا');
  if(h('#sKt'))return $('#brew').click();
  if(h('#hd,.brth,#ahNp')){tmI++;ahSay=['',0];if(!busy)say2(tmLine(cur(),tmState(cur())));hop('#hd',[{translate:'0 0'},{translate:'0 -7px'},{translate:'0 0'}],360)}};
