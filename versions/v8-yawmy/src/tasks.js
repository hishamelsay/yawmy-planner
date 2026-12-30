/* ═════════ v6: المهام ═════════ */
const DN7=[6,0,1,2,3,4,5], dShort=d=>fmt(add(satOf(noon()),DN7.indexOf(d)),{weekday:'long'}).replace('ال','');
const repTxt=x=>x.rep==='days'?`كل ${(x.rd||[]).slice().sort((a,b)=>DN7.indexOf(a)-DN7.indexOf(b)).map(dShort).join(' و')}`:REP[x.rep];
const GRIP='<span class="grip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg></span>';
const row=({k,x},g,q)=>`<div class="it ${x.done?'fin1':''} ${x.id===sel?'sel':''}" data-id="${x.id}" data-k="${k}">${g?GRIP:''}<button class="chk" aria-pressed="${!!x.done}" aria-label="${x.done?'رجّع':'خلّص'} ${esc(x.title)}"><span class="box">${CHECK}</span></button><button class="op">${esc(x.title)}${x.pri&&!x.done?' <span class="t7u">مستعجلة</span>':''}<small>${[x.time&&clock(x.time),x.scope==='work'&&'شغل',x.prj&&esc(x.prj),x.rep&&repTxt(x),x.subs?.length&&`${ar(x.subs.filter(s=>s.d).length)} من ${ar(x.subs.length)} خطوات`,tmOf(x.id)&&`ركّزت ${nMin(tmOf(x.id))}`,x.note&&'عليها ملاحظة'].filter(Boolean).join('، ')}</small>${!x.done&&x.time&&k===key(noon())&&mins(x.time)+30<tkNowM()?'<small class="t7m">فات وقتها، لسه هتعملها؟</small>':''}${!x.done&&x.mv>=3?`<small class="t7m">عشّشت عندك، اتأجلت ${ar(x.mv)} مرات</small>`:''}</button>${q?`<button class="s7n" data-to="${q[0]}" aria-label="انقل ${esc(x.title)} ${q[1]}">${q[1]}</button>`:''}</div>`;
const tkNowM=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()}, dnK=o=>o.x.dn||o.k, openOn=k=>(S.items[k]||[]).filter(x=>!x.done).length;
let MORE=0;
const lateL=()=>{const t=key(noon());return all().filter(({k,x})=>k<t&&!x.done&&(SC==='all'||x.scope===SC))};
/* الأرقام فوق هي نفسها أزرار الصفحة: دوس على رقم تشوف مهامه.
   «بعدين» مهام من غير يوم، محفوظة في S.later لحد ما تديها يوم */
const T7E={today:['يومك فاضي','ضيف أول مهمة، أو اقعد اشرب شاي.'],late:['مفيش حاجة فات معادها','ماشي على الساعة، ربنا يديمها.'],next:['مفيش حاجة جاية','رتّب لبكرة من دلوقتي وريّح دماغك.'],later:['مفيش حاجة متأجلة','أي حاجة مالهاش يوم لسه، ضيفها واختار «بعدين».'],all:['مفيش مهام خالص','ضيف أول مهمة ونبدأ.'],done:['لسه مفيش حاجة خلصت','أول علامة صح هتظهر هنا.']};
function vTasks(){const t=key(noon()),tm=key(add(noon(),1)),A=all(),sc=A.filter(({x})=>SC==='all'||x.scope===SC),T0={today:'مهام النهاردة',next:'اللي جاي',late:'فات معادها',later:'بعدين',all:'كل المهام',done:'اللي خلص'},lt=lateL(),TD=sc.filter(o=>o.k===t),dn=TD.filter(o=>o.x.done),LT=S.later.filter(x=>SC==='all'||x.scope===SC);
  const L=F==='later'?LT:sc.filter(({k,x})=>F==='today'?k===t:F==='next'?k>t&&!x.done:F==='late'?k<t&&!x.done:F==='done'?x.done:true);if(F==='done')L.sort((a,b)=>dnK(b).localeCompare(dnK(a)));
  const N=[['today','النهاردة',TD.length-dn.length],['late','فات معادها',lt.length],['next','الجاي',sc.filter(o=>o.k>t&&!o.x.done).length],['later','بعدين',LT.length],['all','الكل',sc.length],['done','خلصوا',sc.filter(o=>o.x.done).length]];
  $('#tkNums').innerHTML=N.map(([v,n,c])=>`<button data-v="${v}" aria-pressed="${v===F}" class="${v==='late'&&c?'late':''}"><b class="num">${ar(c)}</b>${n}</button>`).join('');
  $('#tkTitle').textContent=T0[F];$('#tkCount').textContent=F==='today'?'':nTask(L.length);seg('#tkS',[['all','الكل'],['me','شخصي'],['work','شغل']],SC);
  $('#tkP').hidden=F!=='today'||!TD.length;$('#tkP i').style.transform=`scaleX(${TD.length?dn.length/TD.length:0})`;$('#tkP p').textContent=dn.length===TD.length?'خلصت كله، قوم افرد ضهرك':dn.length?`خلصت ${ar(dn.length)} من ${ar(TD.length)}`:`عليك ${nTask(TD.length)}، ابدأ بأسهل واحدة`;
  $('#tkLate').hidden=!lt.length||!/today|late/.test(F);$('#tkLate span').textContent=`${nTask(lt.length)} فات معادها`;$('#tkLate .btn').textContent=lt.length===1?'انقلها للنهاردة':'انقلهم للنهاردة';
  const op=TD.length-dn.length;$('#tkFat').hidden=F!=='today'||op<7||!$('#tkLate').hidden;$('#tkFat span').textContent=`لسه عليك ${nTask(op)}، كتير على يوم واحد`;tkWeek(F==='done'?sc.filter(o=>o.x.done):0);
  const q=o=>o.x.done?0:o.k===t?[tm,'لبكرة']:[t,'للنهاردة'],sec=(h,G,g)=>G.length?`<h3 class="day" data-k="${g?t:''}">${h}</h3>${G.map(o=>row(o,g,q(o))).join('')}`:'';let last='',H;
  if(F==='later')H=L.map(x=>`<div class="it" data-lt="${x.id}"><span class="op">${esc(x.title)}<small>${[x.scope==='work'&&'شغل',x.subs?.length&&`${ar(x.subs.length)} خطوات`,x.note&&esc(x.note)].filter(Boolean).join('، ')}</small></span><button class="s7n" data-l="${t}">للنهاردة</button><button class="s7n" data-l="${tm}">لبكرة</button><button class="s7n" data-l="x" aria-label="امسح ${esc(x.title)}">امسح</button></div>`).join('');
  else if(F==='today'){const U=TD.filter(o=>!o.x.done);H=sec('ليها معاد',U.filter(o=>o.x.time))+sec('في أي وقت',U.filter(o=>!o.x.time),1)+sec('خلصوا',dn)}
  else H=(F==='done'&&!MORE?L.slice(0,30):L).map(o=>{const late=o.k<t&&!o.x.done,g=late?'فات معادها':when(F==='done'?dnK(o):o.k),h=g!==last?`<h3 class="day ${late?'late':''}" data-k="${late?'':o.k}">${g}</h3>`:'';last=g;return h+row(o,F!=='done'&&!o.x.done,q(o))}).join('');
  $('#tkList').innerHTML=(H&&F==='done'&&!MORE&&L.length>30?H+'<button class="btn quiet wide" data-more="1">هات الأقدم</button>':H)||`<div class="t7e"><b>${T7E[F][0]}</b><p>${T7E[F][1]}</p></div>`;
  /* ابدأ بإيه: المستعجل، وبعده اللي معاده قرّب، وبعده اللي فات معاده */
  const hm2=tkNowM(),C=[...TD.filter(o=>!o.x.done),...lt],pt=o=>(o.x.pri?100:0)+(o.k===t&&o.x.time&&mins(o.x.time)>=hm2&&mins(o.x.time)-hm2<=90?120:0)+(o.k<t?20:0)+(o.k===t&&o.x.time&&mins(o.x.time)-hm2>90?-30:0),b=C.sort((x,y)=>pt(y)-pt(x))[0],E=$('#tkNow');
  E.hidden=!!loc(sel)||!b;if(b)E.innerHTML=`<h2>ابدأ بدي</h2><p class="t7t">${esc(b.x.title)}</p><p>${b.k===t&&b.x.time&&mins(b.x.time)>=hm2?`معادها ${clock(b.x.time)}`:b.x.pri?'مستعجلة، خلّصها الأول وارتاح':b.k<t?'فات معادها، خلّص منها':'أول واحدة في قايمتك'}</p><div class="dbtn" data-id="${b.x.id}">${modOff('tea')?'':'<button class="btn go" data-tea="1">ركّز عليها</button>'}<button class="btn quiet" data-ok="1">خلصتها</button></div>`;
  edit()}
/* آخر ٧ أيام: خلصت كام في كل يوم، حسب اليوم اللي علّمت فيه مش يوم المهمة */
function tkWeek(D){const E=$('#tkWk');E.hidden=!D||!D.length;if(E.hidden)return;const K=[...Array(7)].map((_,i)=>key(add(noon(),i-6))),V=K.map(k=>D.filter(o=>dnK(o)===k).length),n=V.reduce((a,b)=>a+b,0),mx=Math.max(1,...V),bi=V.indexOf(mx);
  E.innerHTML=`<p><b>خلصت ${nTask(n)} في آخر ٧ أيام</b>${n>2&&V.filter(v=>v===mx).length===1?` وأشطر يوم كان ${when(K[bi])}`:''}</p><div class="s7c t7c">${K.map((k,i)=>`<div class="${i===6?'now7':''}"><small>${V[i]?ar(V[i]):''}</small><i><u style="transform:scaleY(${V[i]/mx})"></u></i><span>${i===6?'النهاردة':fmt(dk(k),{weekday:'long'}).replace('ال','')}</span></div>`).join('')}</div>`}
/* خفّف يومي: يقترح اللي مالوش ساعة ومش مستعجل، وكل واحدة على أول يوم فيه مكان (أقل من ٥) */
function lighten(){const t=key(noon()),U=(S.items[t]||[]).filter(x=>!x.done&&!x.rep&&(SC==='all'||x.scope===SC)).sort((a,b)=>(!!a.time+2*!!a.pri)-(!!b.time+2*!!b.pri)),n=openOn(t)-5,add1={},to=U.map(()=>{let i=1,k;do k=key(add(noon(),i++));while(i<8&&openOn(k)+(add1[k]||0)>=5);add1[k]=(add1[k]||0)+1;return k});
  if(!U.length)return toast('كل اللي فاضل بيتكرر، مفيش حاجة تتأجل');
  sheet({i:'i-list',h:'خفّف يومي',note:'دي اللي ينفع تستنى. اقفل أي حاجة عايزها تفضل النهاردة.',btn:'انقلهم',f:U.map((x,i)=>({k:'t'+i,t:'check',v:i<n&&!x.time&&!x.pri,l:`<span>${esc(x.title)}<small>${[x.time&&clock(x.time),x.pri&&'مستعجلة',`تروح ${when(to[i])}`].filter(Boolean).join('، ')}</small></span>`})),
    ok(v){const M=U.map((x,i)=>({x,k:to[i]})).filter((_,i)=>v['t'+i]);if(!M.length)return'اختار حاجة واحدة على الأقل';const s=snap();M.forEach(o=>moveTo({k:t,x:o.x},o.k));put(s,`يومك خف، اتنقل ${nTask(M.length)}`)}})}
/* «جرافيك / بروجكت / تعلم»: كذا حاجة في مهمة واحدة */
const parts=x=>{const P=x.title.split(/\s+[\/+]\s+|\s*\n\s*/).map(s=>s.trim()).filter(Boolean);return P.length>1&&P.length<9&&!x.subs?.length&&!x.done?P:0};

/* تفاصيل المهمة: جنب القايمة على الشاشة الكبيرة، وفي كارت على الموبايل ومن أي صفحة تانية */
function edit(){const o=loc(sel),E=$('#tkEdit');E.hidden=!o;if(!o){E.innerHTML='';return}const{k,x}=o,a=document.activeElement,af=E.contains(a)&&(a.dataset.f||a.dataset.rd!=null&&'rd'+a.dataset.rd),t=noon(),fri=(5-t.getDay()+7)%7||7,m=tmOf(x.id),pj=[...new Set(all().map(o=>o.x.prj).filter(Boolean))];
  const P=parts(x);E.innerHTML=`<div class="t7h"><h2>تفاصيل المهمة</h2><button type="button" class="x" data-cls="1" aria-label="اقفل التفاصيل">×</button></div><label class="sr" for="eT">اسم المهمة</label><div class="addh" style="margin:0 0 10px"><input id="eT" data-f="title" value="${esc(x.title)}"></div>${P?`<div class="old t7s"><span>دي ${ar(P.length)} حاجات في مهمة واحدة</span><button type="button" class="btn" data-spl="1">افصلهم</button></div>`:''}
  <div class="snz" role="group" aria-label="أجّلها">${[[key(t),'النهاردة'],[key(add(t,1)),'بكرة'],[key(add(t,fri)),'الجمعة'],[key(add(t,7)),'بعد أسبوع'],['later','بعدين']].filter(([d],i,A)=>A.findIndex(a=>a[0]===d)===i).map(([d,n])=>`<button type="button" data-z="${d}" aria-pressed="${d===k}">${n}</button>`).join('')}</div>
  <label class="fld">اليوم<input type="date" data-f="date" value="${k}"></label><label class="fld">الساعة<input type="time" data-f="time" value="${x.time||''}"></label><label class="fld">التكرار<select data-f="rep">${Object.entries(REP).map(([v,t])=>`<option value="${v}" ${v===(x.rep||'')?'selected':''}>${t}</option>`).join('')}</select></label>
  ${x.rep==='days'?`<div class="rdays" role="group" aria-label="أيام التكرار">${DN7.map(d=>`<button type="button" data-rd="${d}" aria-pressed="${!!x.rd?.includes(d)}">${dShort(d)}</button>`).join('')}</div>`:''}
  <label class="fld">المجال<select data-f="scope"><option value="me">شخصي</option><option value="work" ${x.scope==='work'?'selected':''}>شغل</option></select></label>${x.scope==='work'?`<label class="fld">الشغلانة<input data-f="prj" list="pjL" maxlength="40" placeholder="من غير" value="${esc(x.prj||'')}"></label><datalist id="pjL">${pj.map(p=>`<option value="${esc(p)}">`).join('')}</datalist>`:''}<label class="fld">مستعجلة<input type="checkbox" data-f="pri" ${x.pri?'checked':''}></label>
  <label class="sf w" style="margin-top:12px">ملاحظة<textarea data-f="note" placeholder="عنوان، رقم، أي تفصيلة">${esc(x.note||'')}</textarea></label>
  <h3 class="day">الخطوات</h3>${(x.subs||[]).map((s,i)=>`<div class="lo"><label><input type="checkbox" data-s="${i}" ${s.d?'checked':''}><span>${esc(s.t)}</span></label><button type="button" class="x" data-sx="${i}" aria-label="امسح خطوة ${esc(s.t)}">×</button></div>`).join('')}<form class="addh" id="eS"><input aria-label="خطوة جديدة" placeholder="خطوة جديدة" autocomplete="off"><button class="btn quiet">ضيف</button></form>
  ${x.done||modOff('tea')?'':`<button type="button" class="btn go wide" data-tea="1">ركّز عليها بكوباية شاي${m?`، لحد دلوقتي ${nMin(m)}`:''}</button>`}<button type="button" class="btn del">امسح المهمة</button><p class="t7v">أي تعديل بيتحفظ لوحده.</p>`;
  if(af)E.querySelector(af.startsWith('rd')?`[data-rd="${af.slice(2)}"]`:`[data-f="${af}"]`)?.focus({preventScroll:true})}
const upd=()=>{refresh();if(V!=='tasks')edit()};
function openTask(id){sel=id;const o=loc(id);if(!o)return;if(V==='tasks'&&innerWidth>=1081)return vTasks();if(V==='tasks')vTasks();else edit();$('#tkDB').append($('#tkEdit'));$('#tkD').showModal();$('#tkDB').scrollTop=0}
$('#tkDX').onclick=()=>$('#tkD').close();$('#tkD').onclose=()=>{$('#v-tasks .side').append($('#tkEdit'));sel='';render()};
const moveTo=(o,k)=>{if(k>o.k)o.x.mv=(o.x.mv||0)+1;S.items[o.k]=S.items[o.k].filter(i=>i!==o.x);items(k).push(o.x)};
$('#tkNums').onclick=e=>{const b=e.target.closest('button');if(b){F=b.dataset.v;sel='';MORE=0;vTasks();$(`#tkNums [data-v="${F}"]`).focus({preventScroll:true})}};
$('#tkNow').onclick=e=>{const d=e.target.dataset,id=e.target.parentNode.dataset.id,o=id&&loc(id);if(!o)return;if(d.tea){setT({task:id,phase:'work',mode:'focus',n:0});location.hash='timer';toast('الكوباية جاهزة، دوس ابدأ')}else if(d.ok){const s=snap();mark(o.x,o.k);put(s,'عاش، اللي بعدها')}};$('#tkS').onclick=e=>{const v=e.target.dataset.v;if(v){SC=v;vTasks()}};
$('#tkLate .btn').onclick=()=>{const s=snap(),t=key(noon());lateL().forEach(o=>moveTo(o,t));put(s,'المتأخر اتنقل للنهاردة')};
$('#tkFat .btn').onclick=lighten;
$('#tkList').onclick=e=>{if(e.target.dataset.more){MORE=1;return vTasks()}const r=e.target.closest('.it'),D=e.target.dataset;if(!r||e.target.closest('.grip'))return;
  if(r.dataset.lt){if(!D.l)return;const s=snap(),x=S.later.find(x=>x.id===r.dataset.lt);S.later=S.later.filter(y=>y!==x);if(D.l==='x')return put(s,'المهمة اتمسحت');items(D.l).push(x);return put(s,`اتنقلت ${when(D.l)}`)}
  const o=loc(r.dataset.id);if(D.to){const s=snap();moveTo(o,D.to);return put(s,`اتنقلت ${when(D.to)}`)}const c=e.target.closest('.chk');if(c){mark(o.x,o.k);save();press(c,o.x.done);r.classList.toggle('fin1',o.x.done);setTimeout(render,calm.matches?0:380)}else openTask(o.x.id)};
$('#tkEdit').onchange=e=>{const o=loc(sel),f=e.target.dataset.f,s=e.target.dataset.s,v=e.target.value;if(!o)return;
  if(s!=null)o.x.subs[s].d=+e.target.checked;else if(f==='date'){if(!v||v===o.k)return;moveTo(o,v);delete o.x.dom}else if(f==='pri')o.x.pri=+e.target.checked;else if(f==='title'){if(!v.trim())return edit();o.x.title=v.trim()}else if(f){o.x[f]=v.trim()||undefined;if(f==='prj'){delete o.x.jid;lnk(S)}if(f==='rep'){delete o.x.dom;if(v==='days'&&!o.x.rd?.length)o.x.rd=[dk(o.k).getDay()]}}else return;upd()};
$('#tkEdit').onsubmit=e=>{e.preventDefault();const i=e.target.querySelector('input'),o=loc(sel);if(!i.value.trim())return i.focus();(o.x.subs??=[]).push({t:i.value.trim(),d:0});upd();$('#eS input').focus()};
$('#tkEdit').onclick=e=>{const b=e.target.closest('button'),o=loc(sel);if(!b||!o)return;const{z,rd,sx,tea,cls,spl}=b.dataset;
  if(cls){sel='';return vTasks()}
  if(spl){const s=snap(),L=items(o.k),i=L.indexOf(o.x),N=parts(o.x).map((title,j)=>j?{id:uid(),title,scope:o.x.scope,pri:o.x.pri,prj:o.x.prj,jid:o.x.jid}:{...o.x,title});L.splice(i,1,...N);if(V!=='tasks'||innerWidth<1081)$('#tkD').close();return put(s,`بقوا ${nTask(N.length)}`)}
  if(z==='later'){const s=snap(),x=o.x;S.items[o.k]=S.items[o.k].filter(i=>i!==x);delete x.time;delete x.rep;delete x.rd;S.later.push(x);sel='';if($('#tkD').open)$('#tkD').close();return put(s,'اتحطت في «بعدين»')}
  if(z){if(z===o.k)return;const s=snap();moveTo(o,z);save();render();if(V!=='tasks')edit();toast(`اتنقلت ${when(z)}`,s)}
  else if(rd!=null){const d=+rd,R=o.x.rd||[];if(R.includes(d)&&R.length===1)return toast('سيب يوم واحد على الأقل');o.x.rd=R.includes(d)?R.filter(i=>i!==d):[...R,d];upd()}
  else if(sx!=null){o.x.subs.splice(sx,1);upd()}
  else if(tea){const id=sel;$('#tkD').close();setT({task:id,phase:'work',mode:'focus',n:0});location.hash='timer';toast('الكوباية جاهزة، دوس ابدأ')}
  else if(b.matches('.del')){const s=snap();S.items[o.k]=S.items[o.k].filter(i=>i!==o.x);sel='';$('#tkD').close();refresh();toast('المهمة اتمسحت',s)}};

/* ── كارت المهمة الجديدة: الاسم واليوم، والباقي مقفول لحد ما تحتاجه.
   لو كتبت «بكرة ٣ العصر» جوه الاسم، اليوم والساعة بيتظبطوا لوحدهم، إلا لو غيّرتهم بإيدك ── */
let TN={};const tnE=()=>$('#tnF').elements;
function tnDay(k){const n=noon(),fri=(5-n.getDay()+7)%7||7,C=[[key(n),'النهاردة'],[key(add(n,1)),'بكرة'],...(fri>1?[[key(add(n,fri)),'الجمعة']]:[]),['later','بعدين'],['x','يوم تاني']],v=C.some(c=>c[0]===k)?k:'x';
  $('#tnD').innerHTML=C.map(([a,b])=>`<label><input type="radio" name="day" value="${a}" ${a===v?'checked':''}><span>${b}</span></label>`).join('');$('#tnO').hidden=v!=='x';if(v==='x'&&k!=='x')tnE().date.value=k}
function tnOpen(o={}){TN={base:o.date||key(noon())};$('#tnF').reset();$('#tnE').textContent=$('#tnQ').textContent=$('#tnW').textContent='';$('#tnM').open=false;const F=tnE();F.rep.innerHTML=Object.entries(REP).filter(([r])=>r!=='days').map(([v,l])=>`<option value="${v}">${l}</option>`).join('');F.scope.value=o.scope||'me';tnDay(TN.base);if(!$('#tn').open)$('#tn').showModal();F.title.focus()}
const tnParse=()=>{const v=tnE().title.value.trim(),p=v&&fPlain(v);return p&&p.title&&(p.date||p.time||p.rep)?p:null};
$('#tnT').oninput=()=>{const p=tnParse(),F=tnE();$('#tnE').textContent='';if(!TN.day)tnDay(p?.date||TN.base);if(!TN.time)F.time.value=p?.time||'';if(!TN.rep)F.rep.value=REP[p?.rep]&&p.rep!=='days'?p.rep:'';$('#tnQ').textContent=p?`هتتسجل: ${p.title}${F.time.value?`، ${clock(F.time.value)}`:''}${F.rep.value?`، ${REP[F.rep.value]}`:''}`:''};
function tnWarn(){const F=tnE(),p=tnParse(),d=F.day.value==='x'?F.date.value:F.day.value,T=nz((p?p.title:F.title.value).trim()),L=(S.items[d]||[]).filter(x=>!x.done),w=T&&L.find(x=>nz(x.title)===T),c=!w&&F.time.value&&L.find(x=>x.time&&Math.abs(mins(x.time)-mins(F.time.value))<30);$('#tnW').textContent=w?'دي موجودة في اليوم ده فعلًا':c?`خد بالك، قريبة من «${c.title}» ${clock(c.time)}`:''}
$('#tnF').addEventListener('input',tnWarn);$('#tnF').addEventListener('change',tnWarn);
$('#tnF').onchange=e=>{const n=e.target.name;if(n==='day'){TN.day=1;$('#tnO').hidden=e.target.value!=='x';if(e.target.value==='x')tnE().date.focus()}else if(n==='date')TN.day=1;else if(n==='time'||n==='rep')TN[n]=1};
$('#tnF').onsubmit=e=>{e.preventDefault();const F=tnE(),p=tnParse(),title=(p?p.title:F.title.value).trim(),er=m=>{$('#tnE').textContent=m},d=F.day.value==='x'?F.date.value:F.day.value;if(!title){er('اكتب هتعمل إيه الأول');return F.title.focus()}if(!d){er('اختار اليوم');return F.date.focus()}
  const s=snap(),x={id:uid(),title,scope:F.scope.value,pri:+F.pri.checked,note:F.note.value.trim()||undefined,subs:F.subs.value.split('\n').map(l=>l.trim()).filter(Boolean).map(t=>({t,d:0}))};
  if(d==='later')S.later.push(x);else{Object.assign(x,{time:F.time.value||undefined,rep:F.rep.value||p?.rep||undefined,rd:p?.rd});items(d).push(x)}
  if(e.submitter?.id==='tnA'){save();render();tnOpen({date:d==='later'?0:d,scope:x.scope});$('#tnQ').textContent=`«${title}» اتضافت، اكتب اللي بعدها`}else{$('#tn').close();put(s,d==='later'?'اتحطت في «بعدين»':`اتضافت، ${when(d)}`)}};
$('#tnX').onclick=()=>$('#tn').close();$('#tkNew').onclick=()=>tnOpen({date:F==='next'?key(add(noon(),1)):0,scope:SC==='work'?'work':'me'});$('#kAdd').onclick=()=>tnOpen({date:key(day)});

/* سحب المهمة: فوق وتحت لترتيبها، أو تحت يوم تاني فتتنقل له */
{const L=$('#tkList');let d=null;
  const near=y=>[...L.children].filter(n=>n!==d.li).find(n=>{const b=n.getBoundingClientRect();return y<b.top+b.height/2});
  L.addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(!g||e.button||d)return;e.preventDefault();const li=g.closest('.it');d={li,id:e.pointerId,y:e.clientY,top:li.offsetTop};L.setPointerCapture(e.pointerId);li.classList.add('up')});
  L.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;if(e.clientY<70)scrollBy(0,-10);else if(e.clientY>innerHeight-70)scrollBy(0,10);
    const b=near(e.clientY),was=d.li.offsetTop;if(b!==d.li.nextElementSibling&&b!==L.firstElementChild){L.insertBefore(d.li,b||null);d.y+=d.li.offsetTop-was}d.li.style.transform=`translateY(${e.clientY-d.y}px)`});
  const end=e=>{if(!d||e.pointerId!==d.id)return;const{li}=d;d=null;li.style.transform='';li.classList.remove('up');if(e.type==='pointercancel')return vTasks();
    let h=li.previousElementSibling;while(h&&!h.matches('h3'))h=h.previousElementSibling;const o=loc(li.dataset.id),to=h?.dataset.k,s=snap(),was=o.k;if(!to)return vTasks();
    if(to!==was)moveTo(o,to);const ord=[...L.querySelectorAll('.it')].map(n=>n.dataset.id);S.items[to].sort((a,b)=>ord.includes(a.id)&&ord.includes(b.id)?ord.indexOf(a.id)-ord.indexOf(b.id):0);to!==was?put(s,`اتنقلت ${when(to)}`):refresh()};
  L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end)}
