/* ═════════ v6: الأقسام والتنقل والتفضيلات ═════════
   MODS: كل اللي في الموقع. c كروته، p صفحاته. اللي المستخدم يقفله بيختفي من الرئيسية والقوايم، وبياناته بتفضل */
const MODS=[
  ['يومك',[['tasks','المهام والمواعيد','i-list','خط اليوم، ومهامك بالتكرار والخطوات',['metro','tasks'],['tasks'],1],['cal','التقويم','i-cal','كل مواعيدك وفواتيرك وامتحاناتك في شهر واحد',[],['calendar'],1],['occ','فاضل على','i-gift','عدّاد للأعياد والمناسبات اللي تهمك',['occ'],[]],['notes','الملاحظات','i-note','كشكول فيه كلام ورسم وصور وصوت',['note'],['notes']],['board','لوحة الأحلام','i-tile','علّق صورك وأحلامك قدام عينك',[],['board']],['goal','هرم الهدف','i-pyr','هدف كبير تبنيه خطوة خطوة',['goal'],[]]]],
  ['شغل ومذاكرة',[['work','الشغل','i-bag','كل شغلانة بخطواتها ومعاد تسليمها وفلوسها',[],['work']],['tea','كوباية التركيز','i-cup','مؤقّت بكوباية شاي، وبيحسب وقتك',['tea'],['timer']],['study','مذاكرتي','i-book','مواد ودروس وامتحانات وخطة مذاكرة',['study'],['study','library','courses']]]],
  ['صحتك',[['move','الحركة','i-bolt','مشيك وتمارينك، وهدفك في الأسبوع',[],['move']],['body','القياسات والكشوفات','i-heart','وزنك وضغطك ومواعيد الدكاترة',[],['body']],['care','العناية','i-sun','روتين الصبح وبالليل، وحاجات كل فترة',[],['care']],['water','المية','i-drop','كام كوباية شربت',['water'],[]],['sleep','النوم','i-moon','نمت كام ساعة وهدفك كام',['sleep'],[]],['mood','المزاج والفيتامينات','i-smile','عامل إيه، والدوا في ميعاده',['mood'],['meds']],['batt','بطاريتك','i-bolt','طاقتك زادت ولا نقصت',['batt'],[]],['habits','بلاط العادات','i-tile','عادة كل يوم تركّب بلاطة',['habits'],['habits']]]],
  ['بيتك وفلوسك',[['money','مصروف اليوم','i-wallet','صرفت كام وفاضل كام',['money'],[]],['month','دفتر الشهر','i-ledger','الدخل والمصروف والباقي',['month'],['month']],['bill','الفواتير','i-bill','مواعيد الدفع وعلّم على اللي اتدفع',['bill'],[]],['gam','الجمعية','i-ring','أقساطك ودورك هييجي إمتى',['gam'],[]],['pot','الحصّالة','i-pot','تحوّش لحاجة معينة',['pot'],[]],['shop','طلبات البيت','i-cart','قايمة تتبعت على الواتساب',['shop'],[]],['cook','هنطبخ إيه؟ والمنيو','i-pan','أكلة كل يوم ومنيو الأسبوع وطلباته',['cook'],['menu']]]],
  ['ناسك ومراجعاتك',[['people','الناس والواجب','i-hand','ليك وعليك، والنقوط، ومين تسأل عليه',['people'],['people']],['rama','رمضان','i-lamp','إمساكية وفوانيس وعزومات وختمة',[],['ramadan']],['week','جرد الأسبوع','i-chart','أسبوعك في ورقة واحدة',['week'],['week']],['year','السنة في بلاطة','i-year','كل يوم مربع ملوّن بيومك',[],['year']]]]];
/* إعدادات صاحب الموقع (features/site). آخر نسخة وصلت محفوظة، فبتشتغل من غير نت */
let SITE=siteBox.get();
function siteLock(k){const l=SITE.locks?.[k];if(!l||!['locked','hidden','soon','season'].includes(l.mode))return null;
  if(l.mode==='soon'&&l.until&&key(noon())>=l.until)return null;
  if(l.mode==='season'&&ramaOpen(+l.before||0))return null;return l}
/* رمضان مفتوح: قبله بعدد الأيام اللي صاحب الموقع كتبه، وطوله، ولحد تالت يوم العيد */
function ramaOpen(before){const F=dtf('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}),p=Object.fromEntries(F.formatToParts(noon()).map(x=>[x.type,x.value]));return p.month==='9'||p.month==='10'&&+p.day<=3||ramaInfo().to<=before}
const siteSay=d=>SITE.daily?.text&&key(d)===key(noon())?esc(SITE.daily.text):'';
const MODL=MODS.flatMap(g=>g[1]).map(([k,n,i,d,c,p,lock])=>({k,n,i,d,c,p,lock})), modOff=k=>S.prefs.off.includes(k)||siteLock(k)?.mode==='hidden', modOfPage=p=>MODL.find(m=>m.p.includes(p)), pageOn=p=>{const m=modOfPage(p);return!m||!modOff(m.k)}, cardOn=c=>{const m=MODL.find(m=>m.c.includes(c));return!m||!modOff(m.k)};

/* القوايم: كل تبويب ممكن يضم أكتر من صفحة */
const TABS={health:[['صحتك النهاردة',['health']],['العادات',['habits']],['الدوا والفيتامين',['meds']],['الحركة',['move']],['القياسات والكشوفات',['body']],['العناية',['care']]],today:[['النهاردة',['today']],['المهام',['tasks']],['التقويم',['calendar']],['الشغل',['work']],['المؤقّت',['timer']],['جرد الأسبوع',['week']],['رمضان',['ramadan']]],study:[['مذاكرتي',['study']],['مكتبتي',['library']],['كورساتي',['courses']]],home:[['البيت',['home']],['دفتر الشهر',['month']],['منيو الأسبوع',['menu']],['الناس والواجب',['people']]],year:[['السنة في بلاطة',['year']]],notes:[['الملاحظات',['notes']],['لوحة الأحلام',['board']]]};
const PNAME={today:'النهاردة',tasks:'قايمة المهام',work:'لوحة الشغل',calendar:'التقويم',timer:'المؤقّت',study:'مذاكرتي',library:'مكتبتي',courses:'كورساتي',week:'جرد الأسبوع',year:'السنة في بلاطة',ramadan:'رمضان',health:'الصحة',habits:'العادات',meds:'الدوا والفيتامين',move:'الحركة',body:'القياسات والكشوفات',care:'العناية',home:'البيت والفلوس',month:'دفتر الشهر',menu:'منيو الأسبوع',people:'الناس والواجب',notes:'الملاحظات',board:'لوحة الأحلام'};
const secOn=s=>s==='today'||(s==='study'||s==='year'?pageOn(s):s==='home'?TABS.home.slice(1).some(t=>pageOn(t[1][0])):s==='notes'&&pageOn('notes'))||CARD.some(([k])=>cardOn(k)&&CEL[k].dataset.in.split(' ').includes(s)&&k!=='note');
/* على الموبايل الأسامي الطويلة بتقصر عشان تبان كلها */
const SHORT={'صحتك النهاردة':'النهاردة','الدوا والفيتامين':'الدوا','القياسات والكشوفات':'القياسات','جرد الأسبوع':'الأسبوع'},narrow=matchMedia('(max-width:820px)');
narrow.addEventListener('change',()=>nav());
function nav(){const sec=Object.keys(TABS).find(s=>TABS[s].some(t=>t[1].includes(V)))||V;
  document.querySelectorAll('#nav a').forEach(a=>{a.hidden=!secOn(a.dataset.sec)&&a.dataset.sec!==sec;a.dataset.sec===sec?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  const L=(TABS[sec]||[]).map(([n,p])=>[n,p.filter(x=>pageOn(x)||x===V)]).filter(([n,p])=>p.length),cur=L.find(t=>t[1].includes(V));
  $('#subL').innerHTML=L.map(([n,p])=>`<a href="#${p.includes(V)?V:p[0]}" ${p.includes(V)?'aria-current="page"':''}>${narrow.matches&&SHORT[n]||n}</a>`).join('');$('#sub').hidden=!TABS[sec];
  const g=$('#subG');g.hidden=!cur||cur[1].length<2;g.innerHTML=g.hidden?'':cur[1].map(p=>`<a href="#${p}" ${p===V?'aria-current="page"':''}>${PNAME[p]}</a>`).join('');
  /* مش scrollIntoView: جوه معاينة غرفة التحكم كانت بتزحزح الموبايل كله */
  const S_=$('#subL'),A=S_.querySelector('[aria-current]');if(A){const b=S_.getBoundingClientRect(),r=A.getBoundingClientRect();S_.scrollLeft+=r.left+r.width/2-b.left-b.width/2}}

/* كل الصفحات في مكان واحد */
function allPages(){const X=[['today','i-sun','يومك كله في صفحة واحدة'],['health','i-heart','مية ونوم ومزاج وعادات'],['home','i-home','الفواتير والطلبات والأكل والفلوس']],row=(p,i,n,d,off,k)=>`<button data-p="${p}" ${off?`data-m="${k}" class="off"`:''} ${p===V?'aria-current="page"':''}><svg aria-hidden="true"><use href="#${i}"/></svg><span><b>${n}</b><small>${off?'مقفول من تفضيلاتك، دوس تشغّله وتفتحه':d}</small></span></button>`;
  $('#allL').innerHTML=X.map(([p,i,d])=>row(p,i,PNAME[p],d)).join('')+MODL.filter(m=>siteLock(m.k)?.mode!=='hidden').flatMap(m=>m.p.map(p=>row(p,m.i,PNAME[p],siteLock(m.k)?'مقفول دلوقتي':{library:'كتبك على الرف، وكل واحد واقف لحد فين',courses:'كورساتك شرايط، والشهادة في الآخر',meds:'علبة الأسبوع، وفاضل عندك كام حباية'}[p]||m.d,modOff(m.k),m.k))).join('')}
$('#allB').onclick=()=>{allPages();$('#all').showModal()};$('#allH').onclick=$('#allB').onclick;$('#allLay').onclick=()=>{$('#all').close();layOpen()};$('#allX').onclick=()=>$('#all').close();
$('#allL').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){S.prefs.off=S.prefs.off.filter(k=>k!==b.dataset.m);save()}$('#all').close();location.hash===`#${b.dataset.p}`?go():location.hash=b.dataset.p};
