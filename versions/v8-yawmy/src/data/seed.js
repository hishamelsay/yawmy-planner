function seed(){const t=noon(),k=key(t),w=satOf(t),I=(title,o={})=>({id:uid(),title,scope:'me',...o}),
  h=(name,m,on)=>{const days={};on.forEach(i=>{const x=add(w,i);if(x<=t)days[key(x)]=1});return{id:uid(),name,m,days}},D=n=>key(add(t,n)),m0=new Date(t.getFullYear(),t.getMonth()-3,1,12);
  return{demo:1,theme:'night',zina:true,pray:true,name:'',gov:'القاهرة',budget:300,auto:true,
    items:{[k]:[I('مراجعة عرض العميل',{time:'09:30',scope:'work',done:true,st:'done'}),I('اجتماع الفريق',{time:'11:00',scope:'work',done:true,st:'done'}),I('مكالمة مع سارة',{time:'15:00',scope:'work'}),I('مشوار البنك',{time:'16:30'}),I('عشا عند العيلة',{time:'20:00'}),
      I('رد على إيميلات الصبح',{scope:'work',done:true,st:'done'}),I('تجميع أرقام الشهر',{scope:'work',pri:1,st:'doing',subs:[{t:'المبيعات',d:1},{t:'المصاريف',d:0}]}),I('دفع فاتورة الكهربا'),I('شراء هدية عيد ميلاد كريم')],
      [D(-1)]:[I('تجديد رخصة العربية',{pri:1}),I('غسيل السجاد',{done:true})],[D(1)]:[I('تسليم التقرير الشهري',{scope:'work',time:'12:00',pri:1}),I('تمرين',{time:'19:00',rep:'week'})],[D(2)]:[I('سهرة راس السنة مع الصحاب',{time:'21:00'})],[D(5)]:[I('ميعاد دكتور الأسنان',{time:'17:30'})]},
    habits:[h('مشي ٢٠ دقيقة',0,[0,1,3]),h('عشر صفحات قراية',1,[0,1,2,3]),h('مكالمة مع الأهل',2,[1,2]),h('نوم بدري',3,[0,2])],
    spend:{[k]:[{id:uid(),c:'مواصلات',a:45},{id:uid(),c:'قهوة',a:60}]},water:{[k]:3},mood:{[k]:1},batt:{[k]:60},sleep:{[k]:{b:'23:30',w:'06:45'}},meds:['فيتامين د','أوميجا ٣','زنك'],medsLog:{[k]:[0]},
    focus:{[D(-3)]:50,[D(-2)]:75,[D(-1)]:25,[k]:25},notes:{[k]:'أسأل ماما على مقادير المحشي\nأدوّر على سباك للمطبخ',[D(-1)]:'فكرة: نطلع الفيوم آخر الأسبوع'},
    gams:[{id:uid(),name:'جمعية الشغل',amt:1000,start:ymOf(m0),n:10,turn:6,day:30,rem:3,on:true,log:Object.fromEntries([0,1,2].map(i=>{const d=new Date(m0.getFullYear(),m0.getMonth()+i,28,12);return[ymOf(d),{a:1000,d:key(d)}]}))}],
    pot:{name:'مصيف العيلة',goal:15000,has:6000},goal:{name:'أفتح مشروعي',steps:[{t:'أختار الفكرة',d:1},{t:'أحسب التكلفة',d:1},{t:'أعمل عيّنة',d:1},{t:'أول ١٠ زباين',d:0},{t:'أفتح الصفحة',d:0}]},
    bills:[{id:uid(),n:'الكهربا',a:420,d:30,paid:{}},{id:uid(),n:'النت',a:380,d:25,paid:{[ymOf(t)]:1}},{id:uid(),n:'الغاز',a:95,d:31,paid:{}},{id:uid(),n:'المية',a:120,d:20,paid:{[ymOf(t)]:1}}],
    shop:[{id:uid(),t:'عيش بلدي'},{id:uid(),t:'جبنة قديمة',d:1},{id:uid(),t:'طماطم ٢ كيلو'}],dish:0}}
