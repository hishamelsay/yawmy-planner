/* اللي بيوصل للجرس من رمضان: اللي جاي بس بيظهر، والباقي بيرن في وقته */
function ramaBell(P,N,n){const R=ramaInfo(),o=ramaNt(),d=ramaDayOf(N),A=S.rama;
  if(!d){const l=Math.max(0,(A.owe||0)-(A.qd||[]).length),q=(A.prep||[]).filter(x=>!x.ok);if(R.to>0&&R.to<=45&&l)P('rama','owe',`عليك ${nDay(l)} قضا`,`رمضان بعد ${nDay(R.to)}`,'soon',{go:'ramadan'});if(R.to>0&&R.to<=10&&q.length)P('rama','prep','تجهيزات رمضان',q.slice(0,3).map(x=>x.n).join('، '),'soon',{go:'ramadan'});return}
  if(d===R.len&&hsD())P('rama','hs','حصاد رمضان جاهز','شوف عملت إيه في الشهر','day',{go:'ramadan'});
  const v=imV(N),rd=klDay(key(N)),gp=kmNeed(N).need,a=mins(prayers(N)[2][1])+30;
  [o.suh&&['suh',v.f-o.lead,v.im-1,'المسحراتي',`اصحى يا ${S.name||'نايم'}، وحّد الدايم`,'drum'],o.ims&&['ims',v.im,v.f,'الإمساك','آخر بُق مية'],o.wrd&&(gp?rd<gp:!rd&&!S.rama.kg)&&['wrd',a,v.g-1,'وردك من الختمة',gp?`فاضل ${nPg(gp-rd)}`:'لسه ماسجلتش قراية النهاردة'],o.ift&&['ift',v.g,v.g+20,'مدفع الفطار','المغرب أدّن، صوم مقبول','boom']]
    .filter(z=>z&&n<=z[2]).forEach((z,i)=>P('rama',z[0],z[3],n>=z[1]?z[4]:hmOf(z[1]),n>=z[1]?'now':'day',{m:z[1],msg:z[4],snd:z[5],go:'ramadan',h:i>0}));
  if(n>=1260){const L=rdL(),x=L.filter(q=>!(A.day?.[key(N)]||[]).includes(q[0]));if(x.length)P('rama','day','يومك في رمضان',`لسه ${x.slice(0,3).map(q=>q[1]).join('، ')}`,'soon',{go:'ramadan'})}
  if(d>R.len-5&&A.zf?.y!==zkY())P('rama','zf','زكاة الفطر','قبل صلاة العيد','day',{go:'ramadan'});}

const vR2=()=>{vFan();vRd();vKm();vIm();vMs();vSb();vZk();vPr();vHs()};
VIEWS.ramadan=()=>{vRama();vRmx();vR2()};
/* المتصفح مابيسمحش بصوت غير بعد أول لمسة: بنجهّزه معاها عشان التنبيه يرن في وقته */
addEventListener('pointerdown',()=>{if(ntOn()||V==='ramadan')try{ctx();ntAc??=new AudioContext();ntAc.resume()}catch{}},{capture:true});
