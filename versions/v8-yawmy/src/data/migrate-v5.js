/* ═════════ v5: البيانات الجديدة ═════════ */
/* demo علامة بتتحط مع الأمثلة. الأسماء لوحدها ماتكفيش عشان ممكن حد يكتب زيها، وبتتقري مرة واحدة للبيانات القديمة اللي من غير علامة */
function isDemo(s){return !!s.demo&&demoN(s)}
function demoN(s){return !!s.gams?.some(g=>g.name==='جمعية الشغل')&&Object.values(s.items).flat().some(x=>x.title==='مكالمة مع سارة')}
/* الأمثلة بتتحط بس لو البيانات لسه هي التجريبية */
function mig5(s){if(s.v>=5)return s;const demo=isDemo(s),t=noon(),D=n=>key(add(t,n)),I=()=>uid();s.v=5;
  Object.assign(s,{income:[],subj:[],study:{},rama:{on:'auto',adj:0,fast:{},juz:0,inv:[]},debts:[],noqta:[],duty:[],weekNote:{},wkTo:s.wkTo||''},Object.fromEntries(['income','subj','study','rama','debts','noqta','duty','weekNote'].filter(k=>s[k]).map(k=>[k,s[k]])));
  if(!demo)return s;const m=ymOf(t),m1=ymOf(new Date(t.getFullYear(),t.getMonth()-1,1,12));
  s.income=[{id:I(),n:'المرتب',a:14000,d:m1+'-01',rep:true},{id:I(),n:'شغلانة تصميم',a:1800,d:m+'-12',rep:false}];
  [[3,'أكل',320],[5,'مواصلات',90],[8,'لبس',650],[11,'أكل',410],[14,'خروجة',280],[17,'دوا',145],[20,'أكل',370],[23,'مواصلات',120],[26,'قهوة',85]].forEach(([d,c,a])=>[m,m1].forEach((M,i)=>{const k=`${M}-${String(d).padStart(2,'0')}`;if(k<key(t)&&!s.spend[k]?.length)s.spend[k]=[{id:I(),c,a:i?Math.round(a*1.15):a}]}));
  const a=I(),b=I();s.subj=[{id:a,n:'محاسبة مالية',c:0,exam:D(12),topics:[{t:'قيود اليومية',d:1},{t:'ميزان المراجعة',d:1},{t:'التسويات',d:0},{t:'القوائم المالية',d:0}]},{id:b,n:'إنجليزي',c:1,exam:D(20),topics:[{t:'Unit 1',d:1},{t:'Unit 2',d:0},{t:'Unit 3',d:0}]}];s.study={[D(-2)]:{[a]:50},[D(-1)]:{[a]:25,[b]:25}};
  {const r=ramaInfo(0).start;s.rama.inv=[{id:I(),who:'بيت العيلة',d:key(add(r,2)),side:'him',n:0,dish:'هاخد صينية كنافة',iid:''},{id:I(),who:'أصحاب الشغل',d:key(add(r,10)),side:'me',n:8,dish:'محشي وفراخ محمرة',iid:''}]}s.debts=[{id:I(),who:'كريم',a:500,dir:'me',date:D(-20),due:D(3),paid:[{a:200,d:D(-6)}],note:'تذاكر الماتش'},{id:I(),who:'منى',a:300,dir:'on',date:D(-4),due:D(6),paid:[],note:'الغدا'}];
  s.noqta=[{id:I(),who:'خالة نادية',occ:'فرحي',a:1000,d:D(-400),dir:'in'},{id:I(),who:'أحمد جارنا',occ:'سبوع ليلى',a:300,d:D(-150),dir:'in'},{id:I(),who:'أحمد جارنا',occ:'فرح أخوه',a:300,d:D(-40),dir:'out'}];
  s.duty=[{id:I(),who:'تيتة',k:'call',every:7,d:D(-9)},{id:I(),who:'كريم',k:'bday',d:D(6)},{id:I(),who:'عم حسن',k:'sick',d:D(1)}];return s}
