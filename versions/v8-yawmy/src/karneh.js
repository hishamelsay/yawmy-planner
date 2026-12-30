/* ═════════ البروفايل ═════════ */
const KRT=['','ريّس','باشا','بشمهندس','دكتور','أستاذ','أستاذة','ست الكل','معلّم'],
  PFB=['الشغل على نفسي جاري، والتسليم قريب','القهوة الأول، وبعدين نتفاهم','واحدة واحدة، وهنوصل','عشر تابات مفتوحة في دماغي، ومزيكا شغالة','الخطة محكمة، فاضل التنفيذ بس','مواعيدي كتير، والكنبة أولى','بكرة أحلى، بس بعد الفطار'];
function krName(){const t=S.prefs.ttl;return!t?S.name:t==='باشا'?`${S.name} باشا`:t==='ست الكل'?t:`${t} ${S.name}`}
const bdOn=d=>!!S.prefs.bd&&S.prefs.bd.slice(5)===key(d).slice(5), pfW=()=>innerWidth>820;
let pfO=innerWidth>820?'look':'',pfCk='';

/* الصورة: في البروفايل، وفي الزرار اللي فوق */
async function krPic(){const id=S.prefs.ph,u=id?await ksSrc(id).catch(()=>''):'';if(id!==S.prefs.ph)return;const h=u?`<img src="${u}" alt="">`:'',f=$('#krF'),m=$('.icon.me'),n=(S.name||'').trim()[0];
  if(f.dataset.u!==u+n){f.dataset.u=u+n;f.innerHTML=(h||(n?`<b>${esc(n)}</b>`:'<svg aria-hidden="true"><use href="#i-user"/></svg>'))+'<i aria-hidden="true"><svg><use href="#i-pcam"/></svg></i>'}if(m.dataset.u!==u){m.dataset.u=u;m.innerHTML=h||'<svg><use href="#i-user"/></svg>'}}
async function pfCov(){const k=S.prefs.cv||'nile',id=k==='my'?S.prefs.cvp:'',b=bdOn(noon()),ck=k+id+b;if(ck===pfCk)return;pfCk=ck;const u=id?await ksSrc(id).catch(()=>''):'';if(pfCk!==ck)return;
  $('#pfVi').innerHTML=(u?`<img src="${u}" alt="">`:pcArt(PCV[k]?k:'nile'))+(b?`<svg class="pfa" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true" style="position:absolute;inset:0"><path d="M0 14Q300 70 600 20T1200 14" fill="none" stroke="#fff" stroke-width="2"/>${[...Array(25)].map((_,i)=>{const x=20+i*48,y=x<600?14+44*Math.sin(x/600*Math.PI):20-20*Math.sin((x-600)/600*Math.PI);return`<path d="M${x-14} ${y}h28l-14 26Z" fill="${['#F5B01C','#C41F2B','#0F8F7E','#FBF6EA'][i%4]}"/>`}).join('')}</svg>`:'')}

function pfDraw(){const p=S.prefs;
  $('#pfN').textContent=S.name?krName():'اسمك إيه؟';
  $('#pfB').innerHTML=(p.bio?`<p>${esc(p.bio)}</p>`:'<button class="pfb1" data-ed><svg aria-hidden="true"><use href="#i-ppen"/></svg>اكتب سطر عنك</button>')+`<span class="pfb1"><svg aria-hidden="true"><use href="#i-ppin"/></svg>${esc(S.gov)}</span>`+(p.bd?`<span class="pfb1"><svg aria-hidden="true"><use href="#i-gift"/></svg>${bdOn(noon())?'النهاردة عيد ميلادك، كل سنة وإنت طيب':fmt(dk(p.bd),{day:'numeric',month:'long'})}</span>`:'');
  if(!fvG().length)$('#pfB').insertAdjacentHTML('beforeend','<button class="pfb1" data-fv><svg aria-hidden="true"><use href="#i-heart"/></svg>ضيف حاجتك المفضلة</button>');
  pfCov();fvDraw();mhDraw();rsDraw();
  /* الإعدادات */
  if(pfW()&&!pfO)pfO='look';
  document.querySelectorAll('#pfG .pfr').forEach(b=>{const on=b.dataset.g===pfO;b.setAttribute('aria-expanded',on);$('#pf-'+b.dataset.g).hidden=!on});
  document.querySelectorAll('#pfG [data-q]').forEach(q=>{const v=PFQ[q.dataset.q][0]();if(q.matches('.sw'))q.checked=v;else[...q.children].forEach(b=>press(b,b.dataset.v===v))});
  const off=MODL.filter(m=>modOff(m.k)).length,lk=!!lkG(),bk=S.bk&&!isDemo(S)&&S.bkd?Math.round((noon()-dk(S.bkd))/864e5):-1,bt=bk<0?'لسه مفيش نسخة احتياطية':bk?`آخر نسخة من ${nDay(bk)}`:'آخر نسخة النهاردة',T=trL();
  const s=(q,t)=>$(q).textContent=t;
  s('#pf1',{day:'نهار',night:'ليل',auto:'زي الجهاز'}[PFQ.theme[0]()]+(p.big?'، والخط كبير':''));s('#pf2',off?`مقفول ${ar(off)} من ${ar(MODL.length)} قسم`:'كل الأقسام مفتوحة');s('#pf2b',off?`مفتوح ${ar(MODL.length-off)} من ${ar(MODL.length)}`:'كلها مفتوحة');s('#pf3',ntSay());s('#pf4',lk?'مقفول برقم سري':p.hm?'المبالغ مستخبية':'من غير قفل');s('#pf5',bt);s('#krK',bt);
  lkUi();
  const st=$('#pfSt');if(document.activeElement!==st)st.innerHTML=ALLP().filter(x=>x!=='me'&&pageOn(x)).map(x=>`<option value="${x}" ${x===(p.start||'today')?'selected':''}>${PNAME[x]}</option>`).join('');
  s('#pfTn',T.length?`${ar(T.length)} في السلة، وبتتفضّى بعد ٣٠ يوم`:'السلة فاضية');$('#pfTx').hidden=!T.length;$('#pfT').hidden=!T.length;$('#pfT').innerHTML=T.map(x=>`<li><span>${esc(trN(x.x))}<small>${[TRN[x.p.at(-1)]||TRN[x.p[0]],trD(x.at)].filter(Boolean).join('، ')}</small></span><button class="btn quiet" data-id="${esc(String(x.x.id))}">رجّعها</button></li>`).join('');
  if(pfO==='data')pfSize()}
async function pfSize(){let b=new Blob([snap()]).size;try{for(const x of await ksTx(0,s=>s.getAll()))b+=x.b?.size||0}catch{}const m=b/1048576;$('#pfZ').textContent=m<.1?'أقل من ١٠٠ كيلوبايت':m<1?`${ar(Math.round(b/1024))} كيلوبايت`:`${ar(Math.round(m*10)/10)} ميجابايت`}
SUBS.me=[['me','حسابي']];VIEWS.me=pfDraw;PNAME.me='حسابي وإعداداتي';
DRAW.push(()=>{$('#greet').classList.toggle('lng',$('#greet').textContent.length>18);krPic();document.querySelectorAll('.pfey').forEach(b=>{press(b,S.prefs.hm);b.title=b.ariaLabel=S.prefs.hm?'اظهر المبالغ':'اخفي المبالغ';b.querySelector('use').setAttribute('href',S.prefs.hm?'#i-peyx':'#i-peye')});const m=$('.icon.me');V==='me'?m.setAttribute('aria-current','page'):m.removeAttribute('aria-current')});

/* تعديل البروفايل */
const pfPick=(L,was)=>{const A=L.filter(x=>x!==was);return A[Math.floor(Math.random()*A.length)]};
function pfEdit(){const p=S.prefs;sheet({i:'i-user',h:'عدّل البروفايل',f:[{k:'n',l:'الاسم',v:S.name,max:24,w:0,p:'ينادوك إيه؟'},{k:'t',l:'يتقال قبله',t:'sel',v:p.ttl||'',w:0,o:KRT.map(t=>[t,t||'من غير'])},
  {k:'g',l:'المحافظة',t:'sel',v:S.gov,w:0,html:govO(S.gov)},{k:'bd',l:'عيد ميلادك',t:'date',v:p.bd||'',w:0},
  {k:'bio',l:'سطر عنك',v:p.bio||'',max:90,p:PFB[0],after:'<button type="button" class="btn quiet pfid" data-idea="bio">اقترح جملة</button>'}],
  ok(v){if(v.bd&&v.bd>key(noon()))return'عيد ميلادك لسه ماجاش؟ راجع السنة';const s=snap();S.name=v.n;S.gov=v.g;Object.assign(S.prefs,{ttl:v.t,bio:v.bio,bd:v.bd});put(s,'البروفايل اتحدّث')}})}
$('#sh').addEventListener('click',e=>{const k=e.target.closest('[data-idea]')?.dataset.idea;if(k){const i=$('#shF').elements[k];i.value=pfPick(PFB,i.value)}});
$('#pfE').onclick=pfEdit;$('#pfB').onclick=e=>{if(e.target.closest('[data-ed]'))pfEdit()};
$('.icon.me').onclick=()=>{V==='me'?scrollTo(0,0):location.hash='me'};
$('#krF').onclick=()=>{if(!S.prefs.ph)return $('#krP').click();sheet({i:'i-user',h:'صورتك',btn:'غيّرها',f:[],del:()=>{const s=snap();S.prefs.ph='';put(s,'الصورة رجعت حرف')},delTxt:'شيل الصورة',ok(){$('#krP').click()}})};
const pfUp=(q,mx,fn)=>$(q).onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const{b}=await ksImg(f,mx),id=await ksPut(b),s=snap();put(s,fn(id))}catch{toast('الصورة دي مافتحتش، جرّب غيرها')}};
pfUp('#krP',480,id=>{S.prefs.ph=id;return'منوّر يا '+(S.name||'باشا')});pfUp('#pfCf',1800,id=>{S.prefs.cvp=id;S.prefs.cv='my';return'الغلاف الجديد اتعلّق'});
$('#pfVb').onclick=()=>sheet({i:'i-pcam',h:'غيّر الغلاف',btn:'علّقه',f:[{k:'c',l:'اختار',t:'seg',v:S.prefs.cv||'nile',o:[...Object.entries(PCV).map(([k,n])=>[k,`<span class="pfth">${pcArt(k)}</span>${n}`]),['my','<span class="pfth my"><svg aria-hidden="true"><use href="#i-pcam"/></svg></span>صورة من عندك']]}],ok(v){if(v.c==='my')return void $('#pfCf').click();const s=snap();S.prefs.cv=v.c;put(s,'الغلاف الجديد اتعلّق')}});

/* ═════════ الإعدادات ═════════ [القيمة دلوقتي, لما تتغير] */
const thMq=matchMedia('(prefers-color-scheme:dark)'), PFQ={
  theme:[()=>S.prefs.auto?'auto':S.theme==='night'?'night':'day',v=>{S.prefs.auto=v==='auto';if(v!=='auto')S.theme=v}],
  ac:[()=>S.prefs.ac||'',v=>S.prefs.ac=v],
  big:[()=>S.prefs.big?'1':'',v=>S.prefs.big=!!v],
  snow:[()=>wnS(),v=>{S.prefs.snow=v;setTimeout(()=>toast(SHTA[v][1]))}],
  zina:[()=>S.prefs.rz!==false,v=>S.prefs.rz=v],still:[()=>!S.prefs.still,v=>S.prefs.still=!v],
  hm:[()=>!!S.prefs.hm,v=>S.prefs.hm=v],np:[()=>!!S.prefs.np,v=>S.prefs.np=v],pv:[()=>!!S.prefs.pv,v=>S.prefs.pv=v],be:[()=>!!S.prefs.be,v=>S.prefs.be=v],pray:[()=>!!S.pray,v=>S.pray=v]};
thMq.addEventListener('change',()=>{if(S.prefs.auto){paint();save()}});
$('#pfG').addEventListener('click',e=>{const r=e.target.closest('.pfr'),b=e.target.closest('[data-q] button');
  if(r){const g=r.dataset.g;pfO=pfO===g&&!pfW()?'':g;pfDraw()}
  else if(b){PFQ[b.parentNode.dataset.q][1](b.dataset.v);refresh()}});
$('#pfG').addEventListener('change',e=>{const q=e.target;if(q.matches('.sw[data-q]')){PFQ[q.dataset.q][1](q.checked);refresh()}});
$('#pfSt').onchange=e=>{S.prefs.start=e.target.value;save();toast(`يومي هيفتح على ${PNAME[e.target.value]}`)};
$('#pfLy').onclick=()=>layOpen();
document.querySelectorAll('.pfey').forEach(b=>b.onclick=()=>{S.prefs.hm=!S.prefs.hm;refresh()});
$('#krB').onclick=()=>{ntSet=true;bell();$('#pBell').showPopover?.()};
$('#krO').onclick=()=>$('#bkOut').click();$('#krI').onclick=()=>$('#bkIn').click();$('#pfNw').onclick=()=>$('#fresh').click();
addEventListener('resize',()=>{if(V==='me'&&pfW()&&!pfO)pfDraw()});

/* ═════════ سلة المهملات: أي حاجة بتتمسح بتستنى ٣٠ يوم على الجهاز ده ═════════ */
const TRK=K+'.tr',TRN={miles:'محطة',lets:'رسالة',items:'مهمة',later:'مهمة',shop:'طلب للبيت',bills:'فاتورة',spend:'مصروف',income:'دخل',books:'كتاب',courses:'كورس',pages:'ملاحظة',kash:'كشكول',boards:'لوحة',habits:'عادة',meds:'دوا',foods:'أكلة',jobs:'شغل',subj:'مادة',topics:'درس',hand:'تسليم',occ:'مناسبة',dates:'مناسبة',pots:'هدف حصّالة',gams:'جمعية',env:'ظرف',visits:'كشف',duty:'واجب',debts:'حساب مع حد'};
const trN=x=>{const t=x.title||x.n||x.name||x.t||x.c||x.who||x.w||String(x.h||'').replace(/<[^>]+>|&\w+;/g,' ').trim();return(String(t||'حاجة من غير اسم')).slice(0,70)},trD=at=>{const d=Math.round((noon()-dk(key(new Date(at))))/864e5);return d<1?'النهاردة':d===1?'امبارح':`من ${nDay(d)}`};
const trIds=(o,I=new Set)=>{if(Array.isArray(o))o.forEach(x=>{if(x&&typeof x==='object'){if(x.id!=null)I.add(String(x.id));trIds(x,I)}});else if(o&&typeof o==='object')Object.values(o).forEach(v=>trIds(v,I));return I};
function trL(){let L;try{L=JSON.parse(localStorage.getItem(TRK))||[]}catch{L=[]}const n=L.length,I=n?trIds(S):0;L=L.filter(x=>Date.now()-x.at<2592e6&&!I.has(String(x.x.id)));return L}
const trS=L=>{try{localStorage.setItem(TRK,JSON.stringify(L.slice(0,80)))}catch{}};
function trAdd(b){try{const B=JSON.parse(b),I=trIds(S),R=[];
  const go=(o,p)=>{if(Array.isArray(o))o.forEach(x=>{if(!x||typeof x!=='object')return;if(x.id!=null&&!I.has(String(x.id)))R.push({at:Date.now(),p,x});else go(x,x.id!=null?[...p,'#'+x.id]:p)});else if(o&&typeof o==='object')for(const k in o)if(p.length||!['prefs','layout','bought'].includes(k))go(o[k],[...p,k])};go(B,[]);
  if(R.length&&R.length<21)trIn(R)}catch{}}
const trIn=R=>{const N=new Set(R.map(r=>String(r.x.id)));trS([...R,...trL().filter(x=>!N.has(String(x.x.id)))])};
function trBack(id){const L=trL(),r=L.find(x=>String(x.x.id)===id);if(!r)return;const s=snap();let o=S;r.p.forEach((k,i)=>{if(o==null)return;o=k[0]==='#'?Array.isArray(o)?o.find(x=>String(x.id)===k.slice(1)):null:(o[k]??=i===r.p.length-1||r.p[i+1][0]==='#'?[]:{})});if(!Array.isArray(o))return toast('المكان اللي كانت فيه اتمسح هو كمان، رجّعه الأول');o.push(r.x);trS(L.filter(x=>x!==r));put(s,'رجعت مكانها')}
$('#pfT').onclick=e=>{const b=e.target.closest('button');if(b)trBack(b.dataset.id)};
$('#pfTx').onclick=()=>ask('تفضّي السلة؟','اللي فيها هيتمسح نهائي، ومش هيرجع.','فضّيها',()=>{localStorage.removeItem(TRK);pfDraw();toast('السلة فضيت')});
