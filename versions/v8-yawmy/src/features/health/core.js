/* ═════════ الصحة: كوكتيل اليوم، العادات، الدوا، الحركة، القياسات والكشوفات، العناية ═════════
   كل صفحة بتكتب في S وبتسمّع في الجرد. الكوكتيل مابيخزنش حاجة: بيتقري من باقي الأقسام */
const hNow=()=>key(noon()), hTo=(l,a,b)=>l.length?a:b;
const hlBuy=t=>{if(S.shop.some(x=>!x.d&&x.t===t))return toast('موجود في طلبات البيت أصلًا');const s=snap();S.shop.push({id:uid(),t});put(s,`«${t}» اتضاف لطلبات البيت`)};
function hlSeed(){if(S.hlX!==undefined||!isDemo(S))return;const t=noon(),d=n=>key(add(t,n)),V=(n,v)=>({id:uid(),d:d(n),v});
  for(const[n,k,m]of[[-6,'walk',30],[-4,'ball',60],[-2,'walk',25],[-9,'home',12],[-12,'walk',35]])(S.move[d(n)]??=[]).push({id:uid(),k,m});S.mvP={6:'walk',1:'walk',3:'home',4:'ball'};
  S.body.w=[V(-35,84.2),V(-28,83.6),V(-20,83.1),V(-12,82.4),V(-3,81.9)];S.body.bp=[V(-20,[128,84]),V(-9,[124,80]),V(-2,[121,79])];
  S.visits=[{id:uid(),k:'teeth',n:'دكتور الأسنان',d:d(5),t:'18:30',w:'العيادة اللي جنب الصيدلية',q:'الضرس اللي ورا بيوجع مع الساقع'},{id:uid(),k:'lab',n:'صورة دم كاملة',d:d(-15),t:'',w:'المعمل',q:'',ok:1,r:'النتيجة كويسة، والإعادة بعد ٦ شهور'}];
  S.care={steps:CRS.slice(0,7).map(([n,p,b])=>({id:uid(),n,p,b})),log:{},rep:CRR.slice(0,4).map(([n,ev],i)=>({id:uid(),n,ev,last:d([-24,-80,-6,-100][i])}))};S.care.log[d(-1)]=S.care.steps.slice(0,5).map(x=>x.id);
  S.meds.forEach((m,i)=>{if(m.st==null&&['فيتامين د','أوميجا ٣','زنك'].includes(m.n)){m.t||=['09:00','14:30','22:00'][i%3];m.st=[6,24,40][i%3];m.pk=30;m.c0=mdC(m)}});S.hlX=1;save()}
