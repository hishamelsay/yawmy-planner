/* ═════════ v6: اكتب بالبلدي ═════════
   الداخل: جملة عادية. الخارج واحد من اتنين:
   {type:'spend', a مبلغ, c الاسم, date} أو {type:'item', title, date, time, rep, rd}
   date بيبقى null لو الجملة مافيهاش يوم، وساعتها بيتسجل على اليوم المفتوح */
const MONS=['يناير','فبراير','مارس','[أا]بريل','مايو','يوني[وه]','يولي[وه]','[أا]غسطس','سبتمبر','[أا]كتوبر','نوفمبر','ديسمبر'];
const DW='سبت|حد|[أا]حد|[اإ]تنين|[اإ]ثنين|تلات|تلاتاء?|ثلاثاء?|[أا]ربعاء?|[أا]ربع|خميس|جمع[ةه]';
const dwOf=w=>/سبت/.test(w)?6:/حد/.test(w)?0:/نين/.test(w)?1:/لا[تث]/.test(w)?2:/ربع/.test(w)?3:/خميس/.test(w)?4:5;
const UNIT=/^(كيلو|ك|كيس|[أا]كياس|علب[ةه]|علب|لتر|رغيف|[أا]رغف[ةه]|قطع[ةه]?|حت[ةه]|جرام|متر|كارت|كروت|تذاكر|تذكر[ةه]|كوباي[ةه]|كوبايات|ازاز[ةه]|شنط[ةه]?|فرد|[أا]فراد)$/;
function parse(raw){
  let s=' '+latin(raw).replace(/(\d)[٬,](\d{3})(?!\d)/g,'$1$2').replace(/(\d)٫(\d)/g,'$1.$2').replace(/(\d)(جنيه|ج)(?=\s|$)/g,'$1 $2').replace(/(^|\s)بـ?(?=\d)/g,'$1ب ').replace(/[،,]/g,' ، ').trim().replace(/\s+/g,' ')+' ';
  let date=null,time=null,rep='',rd;const t=noon(),wd=t.getDay();
  const spend=/\d/.test(s)&&(/ (صرفت|دفعت|حاسبت) /.test(s)||(/ ([اإ]شتريت|جبت) /.test(s)&&/ ب \d|\d (جنيه|ج) /.test(s)));
  const cut=(r,f)=>{const m=s.match(r);if(!m||f(m)===false)return false;s=s.replace(m[0],' § ');return true};
  const mk=(y,mo,d)=>{const x=new Date(y,mo,d,12);return x.getDate()===d&&x.getMonth()===mo?x:null};
  /* من غير سنة: المواعيد لقدّام، والمصاريف لورا */
  const near=(mo,d,y)=>{if(y)return mk(+y,mo,d);const x=mk(t.getFullYear(),mo,d);if(!x)return null;const k=key(x),n=key(t);return spend?(k>n?mk(t.getFullYear()-1,mo,d):x):(k<n?mk(t.getFullYear()+1,mo,d):x)};
  const set=x=>x?(date=x,true):false, mon=n=>{const f=new Date(t.getFullYear(),t.getMonth()+n,1,12);return new Date(f.getFullYear(),f.getMonth(),Math.min(t.getDate(),new Date(f.getFullYear(),f.getMonth()+1,0).getDate()),12)};
  if(!spend)cut(/ كل يوم /,()=>{rep='day'})||cut(/ (كل )?[أا]يام الشغل /,()=>{rep='work'})||cut(/ كل [أا]سبوع /,()=>{rep='week'})||cut(/ كل شهر /,()=>{rep='month'})||cut(new RegExp(` كل (?:يوم )?(?:ال)?(${DW}) `),m=>{rep='week';date=add(t,(dwOf(m[1])-wd+7)%7)});
  date||cut(/ (يوم )?[أا]ول [إا]?مبارح /,()=>{date=add(t,-2)})||cut(/ [إا]?مبارح /,()=>{date=add(t,-1)})||cut(/ بعد بكر[ةه] /,()=>{date=add(t,2)})||cut(/ بكر[ةه] /,()=>{date=add(t,1)})||cut(/ (النهارد[ةه]|انهارد[ةه]) /,()=>{date=t})
  ||cut(/ بعد (\d{1,3}) (يوم|[أا]يام|[أا]سبوع|[أا]سابيع|شهر|شهور) /,m=>{date=/سب|ساب/.test(m[2])?add(t,m[1]*7):/شه/.test(m[2])?mon(+m[1]):add(t,+m[1])})
  ||cut(/ بعد (يومين|[أا]سبوعين|شهرين|[أا]سبوع|شهر|يوم) /,m=>{const w=m[1];date=/^يومين/.test(w)?add(t,2):/سبوعين/.test(w)?add(t,14):/شهرين/.test(w)?mon(2):/سبوع/.test(w)?add(t,7):/شهر/.test(w)?mon(1):add(t,1)})
  ||cut(/ ال[أا]سبوع (الجاي|اللي جاي) /,()=>{date=add(t,7)})||cut(/ الشهر (الجاي|اللي جاي) /,()=>{date=mon(1)})
  ||MONS.some((n,i)=>cut(new RegExp(` (?:يوم )?(\\d{1,2}) ${n}(?: (20\\d\\d))? `),m=>set(near(i,+m[1],m[2]))))
  ||cut(/ (?:يوم )?(\d{1,2})[\/-](\d{1,2})(?:[\/-](20\d\d))? (?!كيلو|لتر|كيس|رغيف|علب)/,m=>+m[2]>=1&&+m[2]<=12?set(near(m[2]-1,+m[1],m[3])):false)
  ||cut(/ يوم (\d{1,2}) /,m=>{const d=+m[1];if(d<1||d>31)return false;let x=mk(t.getFullYear(),t.getMonth(),d);if(spend){if(!x||key(x)>key(t))x=mk(t.getFullYear(),t.getMonth()-1,d)}else for(let i=1;(!x||key(x)<key(t))&&i<4;i++){const f=new Date(t.getFullYear(),t.getMonth()+i,1,12);x=mk(f.getFullYear(),f.getMonth(),d)}return set(x)})
  ||cut(new RegExp(` (?:يوم )?ال(${DW})( الجاي[ةه]?| اللي جاي[ةه]?| اللي فاتت?)? `),m=>{const n=(dwOf(m[1])-wd+7)%7,back=/فات/.test(m[2]||'')||spend;if(/ (صلا[ةه]|خطب[ةه]) ال/.test(s)){date=add(t,n);return false}date=back?add(t,n?n-7:/فات/.test(m[2]||'')?-7:0):add(t,n||(/جاي/.test(m[2]||'')?7:0))});
  const dk0=date&&key(date);
  if(spend){const W=s.split(' ').filter(w=>w&&w!=='§'&&w!=='،'),C=W.map((w,i)=>{if(!/^\d+(\.\d+)?$/.test(w))return null;const n=W[i+1]||'',th=/^([أا]لف|[آا]لاف)$/.test(n);return{i,v:+w*(th?1000:1),th,p:th||/^(جنيه|ج)$/.test(n)||W[i-1]==='ب'?3:UNIT.test(n)?0:1}}).filter(Boolean).sort((a,b)=>b.p-a.p||b.v-a.v)[0];
    if(C&&C.v>0){const c=W.filter((w,i)=>i!==C.i&&!(C.th&&i===C.i+1)&&!/^(صرفت|دفعت|حاسبت|[اإ]شتريت|جبت|جنيه|ج|ب|على|في)$/.test(w)).join(' ').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);return{type:'spend',a:Math.round(C.v*100)/100,c:c||'حاجات',date:dk0}}}
  let m=s.match(/ (الساعة |الساعه )?(\d{1,2})(?::(\d{2}))?( ونص| وربع| وتلت| إلا ربع| الا ربع| إلا تلت| الا تلت)?( الصبح| الضهر| الظهر| العصر| المغرب| العشاء?| بالليل| بليل| مساء| ص| م)? /);
  /* «الخميس ٥»: رقم لازق في اليوم وآخر الجملة يبقى ساعة */
  if(!(m&&(m[1]||m[3]||m[4]||m[5]))){const b=s.match(/§ (\d{1,2}) $/);m=b&&+b[1]>=1&&+b[1]<=12?[b[0].slice(1),'x',b[1]]:null}
  if(m&&+m[2]<24&&(+m[3]||0)<60){let h=+m[2],mm=+m[3]||0;const p=(m[5]||'').trim(),x=(m[4]||'').trim();if(x==='ونص')mm=30;if(x==='وربع')mm=15;if(x==='وتلت')mm=20;
    if(h<=12){if(p==='الصبح'||p==='ص')h%=12;else if(p==='بالليل'||p==='بليل')h=h===12?0:h>=6?h+12:h;else if(p==='الضهر'||p==='الظهر')h=h>=11?h:h+12;else if(p)h=h%12+12;else if(h<8&&h>0)h+=12}
    if(/لا (ربع|تلت)/.test(x)){mm=/ربع/.test(x)?45:40;h=(h+23)%24}
    time=`${String(h).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;s=s.replace(m[0],' ')}
  else{const P={الفجر:0,الضهر:1,الظهر:1,العصر:2,المغرب:3,العشا:4,العشاء:4},q=s.match(/ (بعد|قبل) (الفجر|الضهر|الظهر|العصر|المغرب|العشاء?) /);
    if(q){const x=mins(prayers(date||day)[P[q[2]]][1])+(q[1]==='بعد'?15:-20);time=`${String(x/60|0).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`;s=s.replace(q[0],' ')}}
  return{type:'item',title:(/[٠-٩]/.test(raw)?s.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):s).replace(/§/g,' ').replace(/\s+/g,' ').replace(/ ،/g,'،').replace(/^[\s،]+|[\s،]+$/g,'').replace(/ (في|يوم|الساعة)$/,'').replace(/^(في|يوم)$/,''),date:dk0,time,rep,rd}}
/* بيوري المستخدم هيتسجل إيه قبل ما يضيف */
function hintOf(v,base=day){if(!v.trim())return'';if(base===day&&V!=='tasks'&&V!=='work'){if(fMany(v))return'دول أكتر من حاجة، دوس Enter نراجعهم سوا';const z=fQuick(v);if(z)return z.bad?esc(z.bad):`${FK[z.k][0]}: <b>${esc(z.x)}</b>، ${esc(z.sub)}`}const p=fPlain(v),k=p.date||key(base);
  if(p.type==='spend')return`هيتسجل في المصروف: <b>${money3(p.a)} جنيه، ${esc(p.c)}</b>، ${when(k)}`;
  return p.title?`${p.time?'ميعاد':'مهمة'} ${when(k)}${p.time?` الساعة ${clock(p.time)}`:''}${p.rep?`، ${REP[p.rep]}`:''}: <b>${esc(p.title)}</b>`:'اكتب هتعمل إيه كمان'}
/* صفحات المهام والشغل: نفس التنضيف، بس بتفضل مهمة */
function fPlain(v){const p=parse(fEv(fLight(v)));if(p.type==='item'&&p.title)p.title=digAr(fTitle(p.title)||p.title);return p}
function quickAdd(v,q){const{base=day,...o}=q||{},z=q?null:fQuick(v);if(!q&&fMany(v)){fadOpen(v);return'1'}if(z?.bad){toast(z.bad);return''}if(z){const s=snap();z.go();put(s,`اتسجل في ${FK[z.k][0]}: ${z.x}`);return'1'}const p=fPlain(v),s=snap(),k=p.date||key(base);
  if(p.type==='spend'){(S.spend[k]??=[]).push({id:uid(),c:p.c,a:p.a});put(s,`اتسجل ${money3(p.a)} جنيه، ${when(k)}`);return k}
  if(!p.title)return'';items(k).push({id:uid(),title:p.title,time:p.time||undefined,scope:'me',rep:p.rep||undefined,...o});put(s,`اتضافت ${when(k)}${p.time?`، ${clock(p.time)}`:''}`);return k}
$('#q').oninput=e=>$('#hint').innerHTML=hintOf(e.target.value);
$('#quick').onsubmit=e=>{e.preventDefault();const q=$('#q');if(!q.value.trim()||!quickAdd(q.value))return q.focus();q.value='';$('#hint').textContent=''};
/* نفس التلميح تحت خانات الإضافة في الصفحات التانية */
const qBase=()=>V==='work'?noon():V==='tasks'?noon():day;
addEventListener('input',e=>{if(!e.target.matches('#tkN,#wkN,#cN'))return;const f=e.target.form;let h=f.nextElementSibling;if(!h?.classList.contains('qh')){h=document.createElement('p');h.className='qh';f.after(h)}h.innerHTML=hintOf(e.target.value,qBase())});
function addFrom(inp,o,base){if(!inp.value.trim()||!quickAdd(inp.value,{base,...o}))return inp.focus();inp.value='';const h=inp.form?.nextElementSibling;if(h?.classList.contains('qh'))h.textContent=''}
