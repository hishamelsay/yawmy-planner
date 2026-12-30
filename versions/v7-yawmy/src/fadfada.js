/* ═════════ v7: فضفض للقهوجي ═════════
   الكلام العادي بيعدّي على ٤ خطوات:
   fSplit يقسّم الكلام لحاجات {l النص, f نوع متحدد من عنوان, d يوم موروث من اللي قبله}
   fLight يشيل الحشو (بص يا عم، يعني، مثلا)، وfTitle يطلّع المهم بأسلوب يومي (هذاكر ← مذاكرة)
   fKind يعرف الكارت، وfRow يرجّع {k, x النص, sub السطر الصغير, go() التسجيل, dup متسجل قبل كده, bad ناقص إيه} */
const FK={task:['المهام','i-list','--sky'],work:['الشغل','i-bag','--violet'],study:['مذاكرتي','i-book','--teal'],done:['خلصت','i-list','--teal'],shop:['طلبات البيت','i-cart','--mango'],cook:['هنطبخ إيه','i-pan','--mango'],spend:['مصروف','i-wallet','--coral'],inc:['دخل','i-ledger','--teal'],bill:['الفواتير','i-bill','--coral'],gam:['الجمعية','i-ring','--mango'],debt:['سلفة','i-hand','--clay'],pot:['الحصّالة','i-pot','--clay'],habit:['العادات','i-tile','--mango'],med:['الفيتامينات','i-pill','--violet'],water:['المية','i-drop','--sky'],sleep:['النوم','i-moon','--violet'],mood:['المزاج','i-smile','--mango'],batt:['البطارية','i-bolt','--teal'],goal:['هرم الهدف','i-pyr','--mango'],occ:['مناسبة','i-cal','--coral'],note:['الكشكول','i-note','--mango']};
const FNUM={نص:.5,واحدة:1,واحد:1,كوباية:1,كوبايتين:2,ساعتين:2,تلات:3,تلاتة:3,اربع:4,أربع:4,خمس:5,ست:6,سبع:7,تمن:8,تسع:9,عشر:10};
const fNum=s=>{const m=s.match(/\d+(?:\.\d+)?/);if(m)return+m[0];const w=s.split(' ').find(w=>FNUM[w]);return w?FNUM[w]:0};
const F0=t=>` ${t} `, t2=n=>`${String(n/60|0).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`, digAr=s=>s.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]), fSq=s=>s.replace(/\s+/g,' ').trim();
/* نص الساعة في كلام النوم: ١٢ ونص بالليل */
const fHr=(h,half,night)=>{let m=(h%12)*60+(half?30:0);if(night&&h>=6&&h<12)m+=720;return m};

/* ── الأرقام المكتوبة بالحروف: خمسمية، ألفين، الساعة خمسة ── */
const FU=[['واحد[ةه]?',1],['[إا]?تنين',2],['تلات[ةه]?',3],['[أا]ربع[ةه]?',4],['خمس[ةه]?',5],['ست[ةه]?',6],['سبع[ةه]?',7],['تمان?ي?[ةه]?',8],['تسع[ةه]?',9],['عشر[ةه]?',10],['حداشر',11],['[إا]تناشر',12],['خمستاشر',15],['عشرين',20],['تلاتين',30],['[أا]ربعين',40],['خمسين',50],['ستين',60],['سبعين',70],['تمانين',80],['تسعين',90],['مي[ةهت]',100]];
const FH=[['ميتين',200],['(?:تلتو?مي|تلاتمي)[ةهت]',300],['ربعو?مي[ةهت]',400],['خمسو?مي[ةهت]',500],['ستو?مي[ةهت]',600],['سبعو?مي[ةهت]',700],['تمنو?مي[ةهت]',800],['تسعو?مي[ةهت]',900],['[أا]لفين',2000]];
function fWords(t){let s=F0(t);FH.forEach(([w,n])=>{s=s.replace(new RegExp(`(\\s)(و?)${w}(?=\\s|[،,.])`,'g'),`$1$2${n}`)});s=s.replace(/(\s)[أا]لف(?= جنيه)/g,'$11000');
  FU.forEach(([w,n])=>{s=s.replace(new RegExp(`(\\s)(و?)${w}(?= (?:جنيه|كوباي|ساعات|دق[اي]|[آا]لاف|صفح|فصول|دروس|فيديوهات|محاضرات|حلقات))`,'g'),`$1$2${n}`).replace(new RegExp(`(الساع[ةه] )${w}(?=\\s|[،,.])`,'g'),`$1${n}`)});
  return s.replace(/(\d+) و(\d+)(?= جنيه)/g,(_,a,b)=>+a+ +b)}

/* ── توحيد الإملاء: كروم بيكتب «مذاكره» و«الساعه» بالهاء ── */
const FTA='مذاكر|مراجع|محاضر|ماد|ساع|دقيق|مهم|جمعي|فاتور|كور|كلي|جامع|مدرس|برمج|بكر|النهارد|قهو|مكالم|زيار|خطو|عاد|فكر|ملاحظ|حصال|شرك|اوض|عربي|شق|رياض|هندس|لغ|اجاز|رحل|جبن|لحم|مكرون|كوس|صلص|فاكه|شنط|هدي|تذكر|كوباي|جمع|خروج|عزوم|سهر|مقابل|حاج|سلف|تلاج|غسال|ورق|صور|مشكل|اسئل|مسأل|كهربائي|انجليزي|محاسب|ادار|قاعد|شبك|خوارزمي|احصا|فيزي|مكتب|صيدلي|حلق|رخص|بطاق|شهاد|مباري|تمشي|قراي|كتاب|نظاف|صيان|واحد|خمس|تلات|اربع|ست|سبع|تماني|تسع|عشر';
const FTAR=new RegExp(`(\\s)((?:و|ب|ف|ل)?(?:ال|لل)?(?:${FTA}))ه(?=\\s)`,'g'), fTa=s=>s.replace(FTAR,'$1$2ة');
/* «عايز اروح عايز اروح» و«ماده ماده»: التكرار بيتقال مرة */
const fDup=s=>s.replace(/(^|\s)(\D\S*(?: \S+){0,2})(?: \2)+(?=\s|$)/g,'$1$2');
/* أوامر ليّا أنا مش جزء من الحاجة: «سجل لي إن أنا…» وبتبدأ حاجة جديدة */
const FCMD=/(^|\s)و?(?:(?:عايز|عاوز)ك? )?[اأت]?(?:سجل|كتب|ضيف|حط|زود)ي?(?: ?(?:لي|ليا|عندك)(?: عندك)?(?: (?:[إا]ني?|[إا]نه))?|(?: [إا]ني?))(?: [أا]نا)?(?=\s)/g;

/* ── الحشو اللي مالوش لازمة ── */
const FILL=/ (?:بص يا عم|بصي?|يا (?:[أا]سط[ىي]|عم|عمي|ريس|باشا|معلم|صاحبي|حاج|كبير|قهوجي|برنس|جدع)|يعني|مثل[اًا]+|اللي هو|اللي هي|بق[ىا]|آ+ه|اه|أه|اها|[أا]م+|[إا]ن شاء الله|انشاء الله|ب[إا]ذن الله|المهم|طيب|طب|والله|(?<! مش )فاهم|فاهمني|خليك معايا|ثاني[ةه] بس(?: كد[هةا])?|كد[هةا]|مش عارف [إا]يه|على فكر[ةه]|بصراح[ةه]|بالمناسب[ةه]|ماشي(?! الحال)|لو سمحت|من فضلك|معلش|دلوقتي|دلوقت|سامعني|سامعاني|[أا]لو|يا ا?بني|يا سيدي|زي ما قلت(?:لك)?|قصدي|[أا]قصد)(?= )/g;
const LEAD=/^(?:و|كنت|فاضل(?:ل?ي)?|[أا]نا|[إا]ني|[إا]ن|عايز[ةه]?|عاوز[ةه]?|محتاج[ةه]?|لازم|المفروض|ناوي[ةه]?|نفسي|ممكن|عندي|عندنا|عليا|ورايا|فكرني|فكريني|م[ات]*تنسانيش|ما?تنساش|[أا]فتكر|بفكر|قررت|كمان|برض[هو]|و?بعدين|و?بعدها|بعد كد[هةا]|(?:اكتب|سجل|سجلي|ضيف|حط)(?: عندك|لي|ي)|ضيفلي|حطلي|رايح[ةه]?|(?:حاج[ةه] )?(?:مهم[ةه]|تاسك|task)(?: (?:ليا|شخصي[ةه]?|جديد[ةه]))?)\s+/i;
function fLight(t){let s=F0(fSq(latin(t).replace(/([^\d\s]):|:(?=\s|$)/g,'$1 ').replace(/["«»()]/g,' '))),a;do{a=s;s=s.replace(FILL,'')}while(a!==s);return fDup(fSq(fTa(` ${fSq(s)} `)))}
function fLead(t){let s=t+' ',a;do{a=s;s=s.replace(LEAD,'')}while(a!==s);return s.trim()}

/* ── الفعل ← اسم، زي ما المهام مكتوبة في يومي ── */
const FV={ذاكر:'مذاكرة',راجع:'مراجعة',كلم:'مكالمة مع',تصل:'مكالمة مع',شتري:'شراء',جيب:'شراء',دفع:'دفع',روح:'مشوار',قابل:'مقابلة',خلص:'تخليص',سلم:'تسليم',كتب:'كتابة',بعت:'إرسال',نضف:'تنضيف',غسل:'غسيل',صلح:'تصليح',رتب:'ترتيب',جهز:'تجهيز',حضر:'تحضير',حجز:'حجز',زور:'زيارة',سافر:'سفر',تمرن:'تمرين',قرا:'قراية',قرأ:'قراية',رد:'رد',سأل:'سؤال',سال:'سؤال',جدد:'تجديد',عمل:'',طبع:'طباعة',دور:'تدوير',ظبط:'تظبيط',نزل:'نزول',حل:'حل',درس:'مذاكرة',بدأ:'بداية',بدا:'بداية',كمل:'تكملة',حفظ:'حفظ',نقل:'نقل',خرج:'خروجة',طلع:'خروجة',لعب:'لعب',حاسب:'محاسبة',سدد:'سداد',ركب:'تركيب',صمم:'تصميم',طبخ:'طبخ',صلي:'صلاة',اكل:'أكل',شرب:'شرب',نام:'نوم',سمع:'سماع',تفرج:'فرجة',تعلم:'تعلّم',لخص:'تلخيص',شرح:'شرح',وصل:'توصيل',ودي:'توصيل',ستلم:'استلام',سحب:'سحب',حول:'تحويل',قدم:'تقديم',فتح:'فتح',نشر:'نشر',رفع:'رفع',بيع:'بيع',مشي:'مشي',جري:'جري',تمشي:'تمشية',حضن:'حضن',لبس:'لبس',غير:'تغيير',عزم:'عزومة',سجل:'تسجيل',برمج:'برمجة',قعد:'قعدة',عدي:'مرور',عدى:'مرور',صحي:'صحيان',صحى:'صحيان',شوف:'',لغي:'إلغاء',تفق:'اتفاق'};
const FST=Object.keys(FV).join('|'), FVR=new RegExp(`^([هحب]?[اأإآن]?)(${FST})(?:ي|وا)?(?: (.*))?$`), FIMP=/^(ذاكر|راجع|كلم|خلص|رد|جهز|رتب|نضف|صلح|جدد)$/;
const fVerb=t=>{const m=t.match(FVR);return m&&(m[1]||FIMP.test(m[2]))?[m[2],(m[3]||'').trim()]:null};
function fNom(t){const v=fVerb(t);if(!v)return t;let[w,r]=v;if(/^(روح|نزل|عمل|بدأ|بدا)$/.test(w)&&fVerb(r))return fNom(r);if(!r)return FV[w].replace(/ مع$/,'')||t;
  if(w==='روح')return/جيم/.test(r)?'تمرين في الجيم':/^(?:لل?|عند )?(?:ال)?دكتور/.test(r)?r.replace(/^(?:عند |لل)/,'').replace(/^ل?(?:ال)?دكتور/,'دكتور'):`مشوار ${r.replace(/^(?:على |عند )/,'')}`;
  if(w==='تصل')r=r.replace(/^ب/,'');if(w==='كلم'||w==='تصل')r=r.replace(/^مع /,'');if(w==='حضر'&&/^(?:ال)?(محاضر|سيكشن|اجتماع|فرح|كورس|ندو)/.test(r))return`حضور ${r}`;
  return fSq(`${FV[w]} ${r}`)}
/* السبب («عشان…») بيخرج من العنوان ويفضل في ملاحظة المهمة */
const FWHY=/ (?:عشان|علشان|لأن\S*|لان\S*|بسبب|بحيث|بدل ما) .*$/;
const fTag=t=>t.replace(/^(?:في |مهم[ةه] )?(?:ال)?شغل (?=\S+)/,'').replace(/ (?:في|بتاع[ةه]?|من) الشغل$/,'').replace(/^(?:ماد[ةه]) /,'');
const fTitle=t=>{const c=fLead(t),b=c.replace(FWHY,'');return fSq(fTag(fNom(fTag(fLead(b.includes(' ')?b:c))))).replace(/^(مذاكرة|مراجعة) ماد[ةه] (?=\S)/,'$1 ')};
/* ميعاد وراه رقم لوحده: «اجتماع ٥» */
const fEv=s=>s.replace(/^((?:.* )?(?:اجتماع|ميتنج|معاد|ميعاد|دكتور|مقابل[ةه]|عزوم[ةه]|ماتش|فرح)(?: [^\d ]+){0,3}) (\d{1,2})$/,(m,a,n)=>+n>0&&n<=12&&!/ الساع[ةه]$/.test(a)?`${a} الساعة ${n}`:m).replace(/^(.*(?:صحابي|[أا]صحابي|خروج[ةه]|عزوم[ةه]|فرح|سهر[ةه]|ماتش|عشا).* (?:8|9|10|11))$/,'$1 بالليل');
const fParse=l=>parse(fEv(/(?:^| )[هحاأ]?[اأ]?صح[ىي] /.test(l)&&!/صبح|ظهر|عصر|بليل|بالليل/.test(l)?l.replace(/(الساع[ةه] \d+(?::\d+)?)/,'$1 الصبح'):l));

/* ── التقسيم ── */
const FPAST='صرفت|دفعت|سددت|قبضت|نمت|شربت|[اإ]شتريت|سلفت|[اإ]ستلفت|خلصت|حوشت|ذاكرت|اتمرنت|مشيت|قريت|[اأ]?خدت|كلمت|ركبت|جبت';
const FMOD='عندي|لازم|عايز|عاوز|محتاج|محتاجين|المفروض|فكرني|نجيب|هات|ناقصنا|ورايا|عليا|فاضل|فاضلي|فاضللي';
const FSW=new RegExp(`^(?:[هح][اأن]?(?:${FST}|طبخ|تغد[ىي]|تعش[ىي]|فطر)(?:ي|وا)?|${FPAST}|${FMOD})$`), FSO=new RegExp(`^(?:[اأن](?:${FST})(?:ي|وا)?|${FPAST}|${FMOD})$`);
const FGLUE=/^(?:اللي|لما|قبل|بعد|ما|عشان|علشان|مش|[إا]ن|[إا]ني|عايز[ةه]?|عاوز[ةه]?|لازم|ممكن|المفروض|محتاج[ةه]?|و?[أا]نا|لو|يا|ناوي|رايح)$/;
const FHD=[[/^(?:مهام |مهم[ةه] |تاسكات )?(?:ال)?شغل$/,'work'],[/^(?:ال)?مهام(?:ي| اليوم| النهارد[ةه])?$/,'task'],[/^(?:طلبات|الطلبات|طلبات البيت|السوبر ?ماركت|البقال[ةه]?|السوق)$/,'shop'],[/^(?:مذاكرتي|المذاكر[ةه]|مذاكر[ةه]|الكلي[ةه])$/,'study'],[/^(?:ال)?(?:مصاريف|مصروف|مصروفات)$/,'spend'],[/^(?:ملاحظات|ملاحظ[ةه]|الكشكول|[أا]فكار)$/,'note'],[/^(?:خلصت|اللي خلص)$/,'done']];
const fHead=t=>FHD.find(([r])=>r.test(fLead(fLight(t))||fLight(t)))?.[1];
/* الماضي («صرفت»، «نمت») بيبدأ حاجة جديدة حتى بعد «أنا» و«إن»، إلا بعد «اللي/لما/بعد ما» */
const FPR=new RegExp(`^(?:${FPAST})$`), FHARD=/^(?:اللي|لما|بعد|قبل|ما|مش|لو|كل|كنت)$/, fTail=s=>s.replace(/(?:(?:^| )(?:و?[أا]نا|[إا]ني?|كمان|بس|و))+$/,'').trim();
/* فعل لوحده لسه مستني باقيه: «هروح… ألعب كورة»، و«صرفت النهاردة… ١٥٠» */
const fHang=s=>{const w=s.split(' '),e=w[w.length-1].replace(/^و(?=.{3})/,'');return!!fVerb(e)&&!/(?:تمرن|سافر|نام|صلي)$/.test(e)};
const fOwed=s=>/(?:^| )و?(?:صرفت|دفعت|سددت|قبضت|حوشت)(?= |$)/.test(s)&&!/\d/.test(s)&&!fBill(s)&&!/جمعي[ةه]/.test(s);
function fRun(t){const W=t.split(' '),out=[];let c=[];const push=()=>{const s=fTail(c.join(' '));if(s)out.push(s);c=[]};W.forEach(w=>{const o=/^و./.test(w)?w.slice(1):'',so=!!o&&(FSW.test(o)||FSO.test(o)),v=so?o:w,p=c[c.length-1];
    if(!c.length)return c.push(v);
    const past=FPR.test(v),ok=past?!FHARD.test(p):!FGLUE.test(p);
    if(ok&&(so||FSW.test(w))&&!(fHang(c.join(' '))&&!so)){const q=parse(c.join(' '));if(q.type==='spend'||fLead(fTail(q.title))){push();return c.push(v)}}
    c.push(w)});if(c.length)push();return out}
/* جملة واحدة فيها كذا حاجة من نفس النوع: «صرفت ٢٠ مواصلات و٣٥ فطار»، و«هذاكر ساعتين جافا وساعة إنجليزي» */
const FMNY=/((?:^|\s)و?(صرفت|دفعت|[اإ]شتريت)(?=\s)(?:(?!وبعدين)[^\n؛،,])*?\d(?:(?!وبعدين)[^\n؛،,])*?) و ?(\d+ جنيه)(?=\s)/, FTWO=/((?:^|\s)[هحاأ]?[اأ]?(?:ذاكر|راجع)(?=\s)(?:(?!وبعدين)[^\n؛،,])*?(?:ساعة|ساعتين|ساعات|دقيقة|دقايق) (?:(?!وبعدين)[^\n؛،,])*?)و((?:(?:نص|ربع|تلت) )?ساعة|ساعتين|\d+ (?:ساعات|دقيقة|دقايق))(?= (?!ونص|راحة))/;
const FMNB=new RegExp(`((?:^|\\s)و?(صرفت|دفعت|[اإ]شتريت|جبت)(?=\\s)(?:(?!وبعدين)[^\\n؛،,])*? ب ?\\d+(?: جنيه)?) و ?(?!(?:${FPAST})\\s)([^\\d\\s]+(?: [^\\d\\s]+)? ب ?\\d+)`);
/* «هذاكر داتا بيز، لا لا هذاكر شبكات»: رجع في كلامه، فاللي قبلها بيتشال */
const FBACK=/\s(?:لا لا|لأ لأ|لا مش كد[هةا]|(?:لا|لأ) (?:قصدي|[أا]قصد))(?=\s)/g;
function fPre(s){s=s.replace(FBACK,' ؛ ⌫ ');for(let i=0;i<20&&FMNB.test(s);i++)s=s.replace(FMNB,'$1 وبعدين $2 $3');s=s.replace(/(\s)(?:ل|من )(?=(?:بعد )?بكرة(?:\s|$))/g,'$1').replace(/(\s(?:وال|ال|و)?)سكشن(?=\s|$)/g,'$1سيكشن').replace(/\sوقال(?:ي|لي|تلي|ولي)(?=\s)/g,' ؛ ');for(let i=0;i<20&&FMNY.test(s);i++)s=s.replace(FMNY,'$1 وبعدين $2 $3');for(let i=0;i<9&&FTWO.test(s);i++)s=s.replace(FTWO,'$1 وبعدين هذاكر $2');return s}
/* «عندي امتحان كريبتو، ولازم أذاكر له»: «له» يعني الامتحان اللي قبلها */
const fRef=(l,out)=>{const re=/((?:ذاكر|راجع)\S*) (?:لها?|ليها?|له|ليه|عليها?)(?= |$)/;if(!re.test(l))return l;for(let i=out.length-1;i>=0;i--){const p=parse(out[i].l),m=fLead(p.title||'').match(/^(?:امتحان|كويز|محاضر[ةه]|سيكشن|ماد[ةه]) (.+)$/);if(m)return l.replace(re,`$1 ${m[1]}`)}return l.replace(re,'$1')};
const FDAY=/^(?:بكر[ةه]|بعد بكر[ةه]|النهارد[ةه]|يوم |(?:ال)?(?:سبت|حد|[اإ]تنين|تلات|[أا]ربع|خميس|جمع[ةه]) )/;
function fSplit(t){const out=[];let sec='',last=null,keep=null;
  fPre(fWords(fTa(` ${latin(t).replace(/\n/g,' \n ')} `.replace(FCMD,'$1 ؛ ')))).replace(/(\d)[٬,](\d{3})(?!\d)/g,'$1$2').replace(/(\d)٫(\d)/g,'$1.$2').split('\n').forEach(line=>{line=line.replace(/^[\s\-–•*]+/,'').trim();if(!line){sec='';return}
    let f=sec,h=line.match(/^([^:]{2,24}):\s*(.*)$/),k=h&&fHead(h[1]);if(k){if(!h[2]){sec=k;return}f=k;line=h[2]}else if(k=fHead(line)){sec=k;return}
    let ld=fVo||/^و/.test(line)?keep:null,pk='';
    line.split(/[،,؛;|\\!?؟]+|\/(?!\d)|(?<!\d)\/|\s[-–]\s|\.(?=\s|$)|\sوكمان(?=\s)/).flatMap(x=>x.split(/(?:^|\s)(?:و?بعدين|و?بعدها|و?بعد كد[هةا])(?=\s)/).map((y,i)=>i?'>'+y:y)).forEach(seg=>{/* «وبعدين»: نفس يوم اللي قبلها */const th=seg[0]==='>';if(th)seg=seg.slice(1);if(seg.includes('⌫')){seg=seg.replace(/⌫/g,' ');const c=fLight(seg);if(out.length&&(fVerb(fLead(c))||parse(c).type==='spend'))out.pop()}const s=fLight(seg);if(s.length<2)return;const hk=fHead(seg);if(hk){f=hk;return}let d=th?last:ld;
      fRun(s).forEach(l=>{if(l.length<2)return;l=fRef(l,out);const p=parse(l);if(p.type==='item'){if(p.date&&!p.time&&!fLead(p.title)){d=ld=p.date;return}if(!fLead(p.title)&&!p.time)return}
        const o={l,f,d:p.date?null:d};if(!f){const kk=fKind(l);if(pk==='shop'&&kk==='task'&&!p.date&&!p.time&&!fVerb(fLead(l))&&l.split(' ').length<4)o.f='shop';pk=o.f||kk}
        out.push(o);if(p.date)d=p.date;last=p.date||d;if(p.date&&FDAY.test(fLead(l)))ld=p.date})});keep=ld});
  return out.slice(0,200)}

/* ── أنهي كارت؟ ── */
const FGR='عيش|فينو|توست|جبن[ةه]|لبن|زبادي|بيض|رز|[أا]رز|مكرون[ةه]|سكر|شاي|بن|زيت|سمن[ةه]?|زبد[ةه]|دقيق|طماطم|بطاطس|بصل|توم|خيار|جزر|كوس[ةه]|بتنجان|فلفل|خضار|فاكه[ةه]|موز|تفاح|برتقان|لحم[ةه]|فراخ|سمك|كبد[ةه]|سجق|تون[ةه]|فول|عدس|ملح|صلص[ةه]|عسل|مرب[ىي]|حلاو[ةه]|صابون|شامبو|مناديل|كلور|مسحوق|بامبرز|معجون|مي[ةه] معدني[ةه]|عصير|بسكوت|شيبسي|سوبر ?ماركت|طلبات';
const FGRR=new RegExp(`(?:^| )و?(?:ال)?(?:${FGR})(?= |$)`), FSHV=/^(?:[هح]?[اأن]?(?:شتري|جيب)|هاتي?|هاتوا|ناقصنا|ناقص|محتاجين|عايزين|البيت (?:ناقص[هو]?|محتاج|عايز)|طلبات(?: البيت)?|شراء)(?: |$)/;
const FWK=/(?:^| )(?:و|لل|ل|ب)?(?:ال)?(?:شغل|عميل|عملا|عملاء|اجتماع|ميتنج|مدير|كلاينت|ديدلاين|بريزنتيشن|تقرير|تقارير|موظفين|فاتورة العميل|شركة|مكتب)(?= |$)/;
const FPAY=/(?:^| )(?:دفعت|سددت|اديت)(?= |$)/, FDN={خلصت:'',عملت:'',انهيت:'',سلمت:'تسليم',كلمت:'مكالمة مع',نضفت:'تنضيف',غسلت:'غسيل',راجعت:'مراجعة',حضرت:'حضور',جددت:'تجديد',صلحت:'تصليح',رتبت:'ترتيب',قابلت:'مقابلة',زرت:'زيارة',حجزت:'حجز',قريت:'قراية',قرأت:'قراية',مشيت:'مشي',اتمشيت:'مشي',اتمرنت:'تمرين',لعبت:'لعب',صليت:'صلاة',كتبت:'كتابة',رحت:'مشوار',بعتت:'إرسال',ذاكرت:'مذاكرة'};
const FMO=[[/زي الفل|مبسوط|فرحان|سعيد/,0],[/مطحون|زفت|منهار|مكتئب|وحش/,4],[/تعبان|زعلان|متضايق|مخنوق|مرهق|زهقان|مضايق/,3],[/ماشي الحال|عادي|نص نص/,2],[/تمام|كويس|رايق|حلو/,1]], fMood=c=>{const m=FMO.find(([r])=>r.test(c));return m?m[1]:null};
const FBS=[['كهربا','كهرباء','نور'],['نت','انترنت','واي'],['غاز'],['ميه','مايه','مياه'],['موبايل','تليفون'],['ايجار']];
const fTok=s=>nz(latin(s)).split(/[\s،]+/).map(w=>w.replace(/^(?:وال|بال|لل|ال)/,'')).filter(w=>w.length>1&&!/^(?:في|من|مع|على|علي|عن|دقيقه|فاتوره|جمعيه|شهر|بتاع|بتاعه)$/.test(w));
const fHit=(a,b)=>{const B=fTok(b);return fTok(a).filter(w=>B.includes(w)).length};
const fBill=l=>{const w=fTok(l);return S.bills.find(b=>{const n=fTok(b.n);return n.some(x=>w.includes(x)||FBS.some(g=>g.includes(x)&&g.some(y=>w.includes(y))))})};
const fSubj=t=>{const q=nz(latin(t)),bare=x=>{const n=nz(latin(x.n));return n.length>5?n.replace(/^ال/,''):n};return S.subj.find(x=>q.includes(bare(x)))||(fTok(t).length>1?S.subj.find(x=>{const n=fTok(x.n);return n.length>1&&fHit(x.n,t)>=2}):0)};
const fDur=l=>{const s=F0(l),m=s.match(/ (\d+(?:\.\d+)?)( ونص)? (ساع|دق)/);if(m)return Math.round((+m[1]+(m[2]?.5:0))*(m[3]==='دق'?1:60));return/ ساعتين ونص /.test(s)?150:/ ساعتين /.test(s)?120:/ ساع[ةه] ونص /.test(s)?90:/ نص ساع[ةه] /.test(s)?30:/ (?:ربع|تلت) ساع[ةه] /.test(s)?(/ربع/.test(s)?15:20):/ ساع[ةه] /.test(s)?60:0};
const FDURX=/ ?(?:لمد[ةه] )?(?:\d+(?:\.\d+)? (?:ساع[ةه]|ساعات|دقيق[ةه]|دقايق)|ساعتين|(?:نص |ربع |تلت )?ساع[ةه])(?: ونص)?/;
/* اسم المادة من «الفصل التاني من نظم المعلومات ساعتين» */
function fSubName(t){let s=t.replace(/^(?:مذاكرة|مراجعة|دراسة|حضور)(?= |$)/,'').replace(FDURX,'').trim();s=s.replace(/^(?:شوي[ةه]|حب[ةه]|ماد[ةه]|نظام) /,'');const c=s.match(/^(?:ال)?(?:فصل|شابتر|درس|محاضر[ةه]|باب|جزء|سيكشن|شيت)(?: .*?)? (?:من|في|بتاع[ةه]?) (.+)$/);const o=s.match(/^(?:ال)?(?:محاضر[ةه]|سيكشن|كويز|شيت) (?!\d|ال(?:[أا]ول|تان|تالت|رابع|خامس|سادس|جاي))(.+)$/);if(c)s=c[1];else if(o)s=o[1];else if(/^(?:ال)?(?:فصل|شابتر|درس|محاضر[ةه]|باب|جزء|سيكشن|شيت|امتحان)(?= |$)/.test(s))return'';s=s.replace(/ (?:مع|في|من) .*$/,'').replace(/ \d+$/,'').trim();return s&&s.split(' ').length<5?digAr(s):''}
const fHabit=c=>{const w=c.split(' ')[0],n=FDN[w]!=null?`${FDN[w]} ${c.slice(w.length)}`:c,first=x=>fTok(x)[0];return S.habits.find(h=>first(h.name)&&first(n)===first(h.name)&&(first(n)!=='مكالمه'||fHit(h.name,n)>1))};
const fDish=c=>c.match(/^(?:(?:[هحاأ]ن?|ن)(?:طبخ|عمل غدا|تغد[ىي]|تعش[ىي]|فطر)|(?:ال)?(?:غدا|عشا|فطار)(?: النهارد[ةه])?) (?!عند|مع|بر[ةه]|في |[إا]يه|الساع)(.+)$/);
function fKind(l){const s=F0(l),p=fParse(l),c=fLead(p.type==='item'?p.title:l),n=/\d/.test(s),w=c.split(' ')[0];
  if(/ (?:مش|بلاش) (?:[هح]\S+|عايز|عاوز|لازم) /.test(s)||/^(?:فكر[ةه]|ملاحظ[ةه]) /.test(c+' '))return'note';
  if(fStu(l))return'study';
  if(/ نمت /.test(s)||/^صحيت \D*\d/.test(c)||/^صحيت /.test(c+' ')&&p.time)return'sleep';if(/ شربت /.test(s)&&!/ (?:قهو[ةه]|شاي|عصير|نسكافي[هة]) /.test(s))return'water';
  if(n&&(/ (?:سلفت|سلّفت|[اإ]ستلفت|سلفني) /.test(s)||/ ليا عند \S+ .*\d/.test(s)||/ عليا ل\S+ .*\d/.test(s)&&!/ عليا لازم /.test(s)))return'debt';
  if(/ جمعي[ةه]| الجمعي[ةه]/.test(s)&&/ (?:دفعت|سددت|اديت|قبضت|استلمت) /.test(s))return'gam';
  if(/ (?:حوشت|الحصال[ةه]|الحصّال[ةه]) /.test(s)&&n)return'pot';if(/ (?:قبضت|جالي|استلمت|دخلي|دخللي) /.test(s)&&n)return'inc';
  if(FPAY.test(s)&&fBill(l)&&!/ مي[ةه] (?:معدني|جنيه)/.test(s))return'bill';if(/ فاتور[ةه] /.test(s)&&n&&!FPAY.test(s)&&!fVerb(c))return'bill';
  if(p.type==='spend'||/^(?:صرفت|دفعت) /.test(c+' '))return'spend';
  if(/ (?:طاقتي|بطاريتي|شحني) .*\d/.test(s))return'batt';if(/ (?:مزاجي|نفسيتي|حاسس) /.test(s)&&fMood(c)!=null||(c.split(' ').length<4&&fMood(w)!=null&&!/^عادي/.test(w)))return'mood';
  if(/^[اأ]?خدت /.test(c)&&(S.meds.some(m=>fHit(m.n,c))||/ (?:الدوا|الفيتامين\S*|العلاج) /.test(s)))return'med';
  if(/^عاد[ةه] /.test(c))return'habit';if(/^(?:خطو[ةه]|حجر) /.test(c))return'goal';
  if(fDish(c)&&!p.time)return'cook';if(/^(?:عيد ميلاد|فرح|خطوب[ةه]|كتب كتاب|سبوع|عيد جواز|امتحان)(?: |$)/.test(c)&&p.date&&(!p.time||/^امتحان/.test(c)))return'occ';
  if(FDN[w]!=null)return'done';
  if(!p.time&&(!p.date||p.date===key(noon()))&&FSHV.test(c)){const v=fVerb(c);if(!v||/^ن|^هن/.test(c)||FGRR.test(c)||/ للبيت( |$)/.test(s))return'shop'}
  if(!p.date&&!p.time&&!fVerb(c)&&/\D \d+(\.\d+)?( (جنيه|ج))? $/.test(s)){const v=+s.match(/(\d+(?:\.\d+)?)(?: (?:جنيه|ج))? $/)[1];if(/ (جنيه|ج) $/.test(s)||(v>12&&!/ (?:ال)?(?:فصل|درس|صفح[ةه]|رقم|شق[ةه]|دور|شارع|باب|شيت|سيكشن|محاضر[ةه]|شابتر|قاع[ةه]|مدرج|خط|سؤال|unit|chapter) \d+ $/i.test(s)))return'spend'}
  const t=fTitle(c);if(/^(?:مذاكرة|(?:حضور )?(?:ال)?(?:محاضر[ةه]|سيكشن|كويز))(?: |$)/.test(t)||(/^مراجعة /.test(t)&&!FWK.test(s)&&!/عقد|ايميل|حساب|دكتور|بنك/.test(t))||(/^(?:مراجعة|حل|تكملة|حفظ|محاضر[ةه]|سيكشن|شيت|واجب|كويز|تلخيص) /.test(t)&&fSubj(t)))return'study';
  return FWK.test(F0(l))&&!/^مشوار/.test(t)?'work':'task'}

function fRow(o,k){if(typeof o==='string')o={l:o};const l=o.l;k??=o.f||fKind(l);const s=F0(l),bad=x=>({k,x:digAr(l),bad:x}),p0=fParse(l),now=noon();
  if(k==='study'){const g=fStuRow(l,o,p0);if(g)return g}
  if(k==='sleep'){const p=parse(l.replace(/نمت/,'')),d=p.date||key(now),old=S.sleep[d];let b,w;if(/ صحيت /.test(s)&&!/ نمت /.test(s)){const m=s.match(/ (\d{1,2})( ونص)? /);if(!m)return bad('صحيت الساعة كام؟');b=mins(old?.b||'23:30');w=fHr(+m[1],m[2])}else{
    const r=s.match(/ (\d{1,2})( ونص)?(?: \S+)?(?: (?:ل|لـ|لحد|الى|إلى|وصحيت|صحيت)(?: الساع[ةه])?) ?(\d{1,2})( ونص)? /);
    if(r){b=fHr(+r[1],r[2],true);w=fHr(+r[3],r[4])}else{const h=fDur(l)/60||fNum(s);if(!h||h>16)return bad('اكتب نمت كام ساعة، زي: نمت ٧ ساعات');w=mins(old?.w||'07:00');b=(w-Math.round(h*60)+1440)%1440}}
    const v={b:t2(b),w:t2(w),q:old?.q||2};return{k,x:`نمت ${hm(slH(v))} ساعة`,sub:`${when(d)}، من ${clock(v.b)} لـ ${clock(v.w)}`,go(){S.sleep[d]=v}}}
  if(k==='water'){const n=Math.round(fNum(s)*(/ لتر /.test(s)?4:/ (ازاز|إزاز|أزاز)/.test(s)?2:1))||1,d=p0.date||key(now);return{k,x:n===2?'كوبايتين مية':`${n===1?'':ar(n)+' '}${n>2&&n<11?'كوبايات':'كوباية'} مية`,sub:`هتتزوّد على ${when(d)}`,go(){S.water[d]=Math.min(S.waterGoal+4,(S.water[d]||0)+n)}}}
  if(k==='debt'){const m=s.match(/ (?:سلفت|سلّفت|[اإ]ستلفت|ليا عند)(?: من)? ([^\d ]+(?: [^\d ]+)?) .*?(\d+(?:\.\d+)?)/)||s.match(/ ([^\d ]+) سلفني .*?(\d+(?:\.\d+)?)/)||s.match(/ عليا ل([^\d ]+) .*?(\d+(?:\.\d+)?)/)||[];if(!m[2])return bad('اكتب سلفت مين وكام، زي: سلفت كريم ٢٠٠');const on=/ستلفت|سلفني| عليا ل/.test(s),who=m[1].replace(/ ب$/,'');return{k,x:`${on?'عليك لـ':'ليك عند'} ${who}: ${EGP(+m[2])}`,sub:'في الناس والواجب',go(){S.debts.push({id:uid(),who,a:+m[2],dir:on?'on':'me',date:key(now),due:'',paid:[],note:''})}}}
  if(k==='gam'){if(!S.gams.length)return bad('مفيش جمعية متسجلة عندك، ضيفها من كارت الجمعية الأول');const H=S.gams.map(g=>[g,fHit(g.name,l)]).sort((a,b)=>b[1]-a[1]);if(!H[0][1]&&S.gams.length>1)return bad(`أنهي جمعية؟ ${S.gams.map(g=>g.name).join(' ولا ')}`);const g=H[0][0];
    if(/ (?:قبضت|استلمت) /.test(s))return{k,x:`قبضت ${g.name}`,sub:`${EGP(g.amt*g.n)} مبروك`,dup:g.got,go(){g.got=true}};
    const ix=s.match(/ (?:قسط|القسط|رقم)(?: رقم)? (\d+) /),mm=s.match(/ شهر (\d{1,2}) /),mi=mm?+mm[1]-1:MONS.findIndex(n=>new RegExp(` ${n} `).test(s));let i=-1;
    if(ix&&+ix[1]<=g.n)i=+ix[1]-1;else for(let j=0;j<g.n;j++){const m=gM(g,j);if(mi>=0?+m.slice(5)-1===mi:m===ymOf(now)){i=j;break}}
    if(i<0)return bad(mi>=0?`الشهر ده مش من شهور ${g.name}`:`${g.name} مالهاش قسط الشهر ده`);
    const m=gM(g,i),am=+(s.replace(/ (?:شهر|رقم|قسط|القسط|يوم)(?: رقم)? \d+(?= )/g,' ').match(/ (\d{2,}(?:\.\d+)?) /)?.[1]||g.amt),paid=!!g.log[m];return{k,x:`قسط ${mName(m)}، ${EGP(am)}`,sub:`${g.name}، القسط رقم ${ar(i+1)}${paid?'، متسجل مدفوع قبل كده':''}`,dup:paid,go(){g.log[m]={a:am,d:p0.date||key(now)}}}}
  if(k==='bill'){const b=fBill(l),am=+(s.match(/ (\d+(?:\.\d+)?)(?: (?:جنيه|ج))? /)?.[1]||0);
    if(FPAY.test(s)){if(!b)return bad('مش لاقي الفاتورة دي، اختار «مصروف» أو ضيفها من كارت الفواتير');const a=p0.type==='spend'?p0.a:am||b.a,m=(p0.date||key(now)).slice(0,7),was=b.paid[m];return{k,x:`${b.n}، ${EGP(a)}`,sub:was?'متعلّم عليها مدفوعة الشهر ده':`هتتعلّم مدفوعة${a!==b.a?`، ومبلغها هيبقى كده بدل ${money3(b.a)}`:''}`,dup:was,go(){b.paid[m]=1;b.a=a}}}
    const q=parse('صرفت '+l.replace(/فاتور[ةه]/,'')),n=fLead(q.c||'').replace(/^ال(?=\S{3})/,'ال');if(q.type!=='spend'||q.c==='حاجات')return bad('اكتب فاتورة إيه وبكام، زي: فاتورة الموبايل ٢٠٠ يوم ١٥');const d=p0.date?+p0.date.slice(8):now.getDate();return{k,x:`فاتورة ${n}، ${EGP(q.a)}`,sub:`كل شهر، آخر معاد يوم ${ar(d)}`,dup:!!b,go(){S.bills.push({id:uid(),n,a:q.a,d,paid:{}})}}}
  if(k==='inc'||k==='spend'){const p=parse('صرفت '+l.replace(/(^|\s)(قبضت|جالي|استلمت|دخلي|دخللي|صرفت|دفعت|سددت|حاسبت|ركبت|كانت|طلعت|[أا]نا|بحوالي|حوالي)(?=\s|$)/g,'$1').replace(/\s+/g,' '));if(p.type!=='spend')return bad('بكام؟ اكتب المبلغ جنبها');const d=p.date||(o.d&&o.d<=key(now)?o.d:key(now)),c=digAr(fLead(p.c+' ').replace(FWHY,'').replace(/^(?:على|في|ثمن|حق|تمن) /,''))||'حاجات';
    if(k==='spend'){const e=envOf(c);return{k,x:`${c}، ${EGP(p.a)}`,sub:`${when(d)}${e?`، من ظرف ${e.n}`:''}`,go(){(S.spend[d]??=[]).push({id:uid(),c,a:p.a})}}}
    const n=c==='حاجات'?'دخل':c.replace(/^من /,''),dup=S.income.some(x=>x.rep&&nz(x.n)===nz(n));return{k,x:`${n}، ${EGP(p.a)}`,sub:dup?'متسجل عندك كل شهر، فمش هكرره':when(d),dup,go(){S.income.push({id:uid(),n,a:p.a,d,rep:false})}}}
  if(k==='pot'){const a=+(s.match(/ (\d+(?:\.\d+)?) /)?.[1]||0);if(!a)return bad('حوشت كام؟');return{k,x:`حوّشت ${EGP(a)}`,sub:`لـ ${S.pot.name}`,go(){S.pot.has+=a}}}
  if(k==='shop'){let t=fLead(p0.type==='item'?p0.title:l)+' ',a;do{a=t;t=t.replace(FSHV,'').replace(/^(?:شوي[ةه]|حب[ةه]|معايا|لل?بيت) /,'')}while(a!==t);t=t.replace(FWHY,'').replace(/ (?:للبيت|من السوبر ?ماركت|من السوق|من البقال|معايا|و[أا]نا (?:راجع|جاي|مروح))(?= |$)/g,'').trim();
    const L=t.split(/ و(?!رق(?: |$)|رد|جب[ةه]|احد|سط|صل|يندوز)(?=\S)|\s*\+\s*| و /).map(x=>digAr(x.trim())).filter(x=>x.length>1);if(!L.length)return bad('نجيب إيه؟');return{k,x:L.join('، '),sub:L.length>1?`${ar(L.length)} حاجات، كل واحدة في سطر`:'في طلبات البيت',go(){L.forEach(t=>{if(!S.shop.some(x=>!x.d&&nz(x.t)===nz(t)))S.shop.push({id:uid(),t})})}}}
  if(k==='cook'){const c=fLead(p0.title||l),n=digAr((fDish(c)?.[1]||c).replace(FWHY,'').replace(/ (?:على|ع|لل|في) ?(?:ال)?(?:غدا|عشا|فطار)(?= |$)/,'').trim()),m=/فطر|فطار/.test(c)?'f':/عش/.test(c.split(' ')[0])||/ (?:على |ع |لل|في )(?:ال)?عشا/.test(c)?'a':'g',d=p0.date||o.d||key(now),q=nz(latin(n)),f=foods().find(x=>nz(latin(x.n))===q);return{k,x:n,sub:`${MEAL[m]} ${when(d)}${f?'':'، وهتتكتب في دفتر الأكل'}`,go(){let y=f||foods().find(x=>x.n===n);if(!y)S.foods.unshift(y={id:uid(),n,g:[n],m,s:false});(S.plan[d]??={})[m]=y.n}}}
  if(k==='mood'){const i=fMood(l)??1;return{k,x:MO[i][0],sub:'مزاج النهاردة',go(){S.mood[key(now)]=i}}}
  if(k==='batt'){const v=clamp(fNum(s),0,100);if(!/\d/.test(s))return bad('اكتب الرقم، زي: طاقتي ٦٠');return{k,x:`طاقتك ${ar(v)}٪`,sub:'بطارية النهاردة',go(){S.batt[key(now)]=v}}}
  if(k==='med'){const c=l.replace(/(^|\s)[اأ]?خدت /,' '),L=S.meds.filter(m=>fHit(m.n,c)),M=L.length?L:/الدوا|الفيتامين|العلاج/.test(l)?S.meds:[],d=p0.date||key(now);if(!M.length)return bad('مش لاقيه في الفيتامينات، ضيفه من كارته الأول');return{k,x:M.map(m=>m.n).join('، '),sub:`اتاخد ${when(d)}`,go(){const g=S.medsLog[d]??=[];M.forEach(m=>g.includes(m.id)||g.push(m.id))}}}
  if(k==='habit'){const c=fLead(l),h=fHabit(c),d=p0.date||key(now);if(h)return{k,x:h.name,sub:`بلاطة ${when(d)}`,dup:!!h.days[d],go(){h.days[d]=1}};const n=digAr(c.replace(/^عاد[ةه](?: جديد[ةه])? /,''));return{k,x:n,sub:'عادة جديدة',go(){S.habits.push({id:uid(),name:n,m:S.habits.length%4,days:{}})}}}
  if(k==='goal'){const t=digAr(fTitle(fLead(l).replace(/^(?:خطو[ةه]|حجر)(?: جديد[ةه]?)?(?: (?:في|لل?)(?: ?ال)?هد\S+)? /,'')));return{k,x:t,sub:`حجر في «${S.goal.name}»`,go(){S.goal.steps.push({t,d:0})}}}
  if(k==='occ'){const n=digAr(fLead(p0.title||l)),d=p0.date||o.d;if(!d)return bad('يوم كام؟ اكتب التاريخ جنبها');const j=/امتحان/.test(n)&&fSubj(n);if(j)return{k,x:`امتحان ${j.n}`,sub:`${when(d)}، في مذاكرتي`,go(){j.exam=d;if(p0.time)items(d).push({id:uid(),title:`امتحان ${j.n}`,time:p0.time,scope:'me'})}};const y=/^عيد/.test(n);return{k,x:n,sub:`${when(d)}${y?'، وبتتكرر كل سنة':''}`,go(){S.dates.push({id:uid(),n,d,y});if(p0.time)items(d).push({id:uid(),title:n,time:p0.time,scope:'me'})}}}
  if(k==='note'){const t=digAr(fLead(l).replace(/^(?:فكر[ةه]|ملاحظ[ةه])\s+/,''))||digAr(l);return{k,x:t,sub:'في كشكول النهاردة',go(){const d=key(now);S.notes[d]=(S.notes[d]?S.notes[d]+'\n':'')+t}}}
  if(k==='done'){const c=fLead(p0.title||l),w=c.split(' ')[0],d=p0.date||(o.d&&o.d<=key(now)?o.d:key(now)),h=fHabit(c);if(h&&w!=='خلصت')return{k:'habit',x:h.name,sub:h.days[d]?'متركّبة قبل كده':`بلاطة ${when(d)}`,dup:!!h.days[d],go(){h.days[d]=1}};
    const r=c.slice(w.length).trim(),n=digAr(FDN[w]!=null?fNom(fSq(`${FDN[w]} ${r}`)):c)||digAr(c);
    if(w==='ذاكرت'||(w==='راجعت'&&fSubj(r))){const m=fDur(l),j=fSubj(r),q=j?j.n:fSubName(r);if(m&&q)return{k:'study',x:`ذاكرت ${q} ${nMin(m)}`,sub:`${when(d)}${j?'':'، ومادة جديدة في مذاكرتي'}`,go(){const y=fSubAdd(q),g=S.study[d]??={};g[y.id]=(g[y.id]||0)+m;S.focus[d]=(S.focus[d]||0)+m}}}
    const T=all().filter(({x,k})=>!x.done&&k>=key(add(now,-14))&&k<=key(add(now,7))).map(z=>[z,fHit(z.x.title,r)/Math.max(1,fTok(z.x.title).length)]).filter(z=>z[1]>=.5).sort((a,b)=>b[1]-a[1])[0]?.[0];
    if(T)return{k,x:T.x.title,sub:`هتتعلّم خلصت في مهام ${when(T.k)}`,go(){if(!T.x.done)mark(T.x,T.k)}};return{k,x:n,sub:`خلصت ${when(d)}`,go(){items(d).push({id:uid(),title:n,scope:FWK.test(s)?'work':'me',done:true,st:'done'})}}}
  /* مهمة أو شغل أو مذاكرة */
  const p=p0.type==='item'?p0:{title:l},raw=p.title||l;let t=digAr(fTitle(raw)||raw);const wk=/^صحيان/.test(t)&&!p.date,d=wk?(o.d>key(now)?o.d:key(add(now,1))):p.date||(o.d&&(o.d>=key(now))?o.d:null)||o.base||key(now),note=FWHY.test(fLead(raw))?digAr(l):undefined;
  const base=`${when(d)}${p.time?`، ${clock(p.time)}`:''}${p.rep?`، ${REP[p.rep]}`:''}`,put1=(x={})=>items(d).push({id:uid(),title:t,time:p.time||undefined,scope:k==='work'?'work':'me',rep:p.rep||undefined,...(note&&{note}),...x});
  if(k==='study'){if(!/^(?:مذاكرة|مراجعة|حل|تكملة|حفظ|حضور|محاضر|سيكشن|شيت|واجب|كويز|تلخيص)/.test(t))t=`مذاكرة ${t}`;const j=fSubj(t)||fTpSub(t),n=j?j.n:fSubName(latin(t));return{k,x:t,sub:`${base}${j?`، مادة ${j.n}`:n?`، و«${n}» مادة جديدة`:''}`,go(){if(n)fSubAdd(n);put1()}}}
  return{k,x:t,sub:base,go(){put1()}}}
function fSubAdd(n){let y=S.subj.find(x=>nz(x.n)===nz(n));if(!y)S.subj.push(y={id:uid(),n,exam:'',c:S.subj.length%SC5.length,topics:[]});return y}

/* FF: النوع اللي المستخدم غيّره بإيده، FX: اللي شاله من الحفظ (أو رجّعه) */
/* fVo: الكلام جاي من التسجيل، فالدردشة بتستخبى من الليستة. fAll: وريني كله */
let FF={},FX={},FL=[],fVo=false,fAll=false;const fOn=(l,r)=>!r.bad&&(FX[l]??!r.dup);
const FSAY=n=>n===0?'اتفضل يا ريس، قول كل اللي في دماغك وأنا بكتب.':n===1?'أيوه، وإيه كمان؟':n<4?'ماشي، كتبت. كمّل كمّل.':n<7?'واحدة واحدة عليا، القلم سخن.':'يا ساتر، ده إنت شايل كتير. خد نفسك وأنا معاك.';
function fad(){const A=fSplit($('#fdT1').value);FL=fVo&&!fAll?A.filter(fAct):A;const sk=fVo?A.filter(o=>!fAct(o)).length:0;$('#fdSk').hidden=!sk;$('#fdSk').textContent=fAll?'خبّي الكلام العادي':`سبت ${sk===1?'جملة':sk===2?'جملتين':`${ar(sk)} ${sk<11?'جمل':'جملة'}`} كلام عادي، وريني`;const R=FL.map(o=>fRow(o,FF[o.l])),n=R.filter((r,i)=>fOn(FL[i].l,r)).length,was=+$('#fdL1').dataset.n||0;
  $('#fdSay').textContent=fVo&&!R.length?'سمعتك، بس مالقيتش حاجة تتسجل. قول زي: لازم أكلم البنك بكرة.':fVo?'فهمت كلامك كده. راجعه، ووزّعهم لو تمام.':FSAY(R.length);if(R.length>was&&!calm.matches){$('#qm .ms1').animate([{transform:'none'},{transform:'rotate(-5deg) translateY(-1px)'},{transform:'rotate(5deg)'},{transform:'none'}],{duration:360});$('#qm .pen').animate([{transform:'none'},{transform:'translate(-5px,2px)'},{transform:'translate(3px,3px)'},{transform:'none'}],{duration:420})}
  $('#fdL1').dataset.n=R.length;$('#fdL1').innerHTML=R.map((r,i)=>{const[n,ic,c]=FK[r.k],l=FL[i].l,on=fOn(l,r);return`<li style="--k:var(${c})" class="${on?'':'offl'}"><svg aria-hidden="true"><use href="#${ic}"/></svg><span>${esc(r.x)}<small class="${r.bad?'hot2':''}">${esc(r.bad||r.sub)}</small></span><select data-i="${i}" aria-label="كارت «${esc(l)}»">${Object.entries(FK).map(([k,v])=>`<option value="${k}" ${k===r.k?'selected':''}>${v[0]}</option>`).join('')}</select><button type="button" class="chk" data-i="${i}" aria-pressed="${on}" ${r.bad?'disabled':''} aria-label="سجّل ${esc(r.x)}"><span class="box">${CHECK}</span></button></li>`}).join('');
  $('#fdEx').hidden=!!R.length||fVo;$('#fdGo').disabled=!n;$('#fdGo').textContent=n?`وزّعهم على الكروت (${ar(n)})`:'وزّعهم على الكروت'}
function fadOpen(v,vo){FF={};FX={};fAll=false;fVo=!!vo||(v===undefined&&fVo&&!!$('#fdT1').value);$('#dock').classList.remove('open');if(typeof v==='string')$('#fdT1').value=v;$('#fad').showModal();fad();const t=$('#fdT1');t.focus();t.setSelectionRange(t.value.length,t.value.length)}
$('#fdT1').oninput=()=>{if(!$('#fdT1').value.trim())fVo=false;fad()};$('#fdSk').onclick=()=>{fAll=!fAll;fad()};$('#fadX').onclick=()=>$('#fad').close();/* اللي مكتوب في الشريط بيروح معاه لفضفض */
$('#fadB').onclick=()=>{const q=$('#q'),v=q.value.trim();if(!v)return fadOpen();q.value='';$('#hint').textContent='';fadOpen([$('#fdT1').value.trim(),v].filter(Boolean).join('\n'))};
/* Enter سطر جديد، وCtrl+Enter يوزّع */
$('#fdT1').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('#fdF').requestSubmit()}};
$('#fdL1').onchange=e=>{const i=e.target.dataset.i;if(i==null)return;FF[FL[i].l]=e.target.value;fad();$(`#fdL1 select[data-i="${i}"]`)?.focus()};
$('#fdL1').onclick=e=>{const b=e.target.closest('.chk');if(!b)return;const l=FL[b.dataset.i].l;FX[l]=b.getAttribute('aria-pressed')!=='true';fad();$(`#fdL1 .chk[data-i="${b.dataset.i}"]`)?.focus()};
$('#fdEx').onclick=e=>{if(!e.target.closest('button'))return;$('#fdT1').value='بص يا عم انا عايز اذاكر نظم المعلومات بكرة ساعتين\nلازم اكلم العميل الساعة 3 عشان التقرير\nصرفت 45 على القهوة ودفعت النور\nهنجيب عيش وجبنة وطماطم\nنمت 7 ساعات وشربت 3 كوبايات';fad()};
$('#fdF').onsubmit=e=>{e.preventDefault();const R=FL.map(o=>[o.l,fRow(o,FF[o.l])]).filter(([l,r])=>fOn(l,r)).map(x=>x[1]);if(!R.length)return;const s=snap();R.forEach(r=>r.go());$('#fdT1').value='';$('#fad').close();put(s,`كله اتكتب يا ريس، ${ar(R.length)} ${R.length>2&&R.length<11?'حاجات':'حاجة'} في كروتها`)};
/* ── بصوتك ──
   شريط تحت بيسجّل بس. مفيش حاجة بتتفهم غير بعد «خلصت»، وساعتها الكلام كله بيتقري مرة واحدة.
   fRc: {r المتعرّف, on بيسمع, F الجمل اللي ثبتت, cur اللي لسه بيتقال, base اللي كان مكتوب, back راجع لفضفض, t0} */
let fRc=null;
const FVE={'not-allowed':'المايك مقفول للموقع. افتحه من علامة القفل جنب العنوان، وجرّب تاني.','service-not-allowed':'المتصفح ده قافل خدمة الصوت. افتح يومي من كروم أو Edge.','audio-capture':'مش لاقي مايك. اتأكد إنه متوصّل وشغال.','network':'الصوت محتاج نت، والمتصفح مش واصل له. لو النت شغال، افتح يومي من كروم.','language-not-supported':'المتصفح ده مابيفهمش عربي بالصوت. افتح يومي من كروم.','none':'المتصفح ده مابيدعمش الصوت. افتح يومي من كروم أو Edge.','app':'المتصفح اللي جوه التطبيق ده قافل المايك. افتح نفس العنوان من كروم أو Edge وهيشتغل.'};
/* الوقفة مش معناها حاجة جديدة: الجملة بتبدأ سطر لوحدها بس لو باين إنها حاجة قايمة بذاتها */
const FEVT=/^(?:ال)?(?:اجتماع|ميتنج|ميعاد|معاد|دكتور|محاضر[ةه]|سيكشن|امتحان|عيد ميلاد|فرح|عزوم[ةه]|مشوار|مكالم[ةه]|زيار[ةه]|شراء|تسليم|حجز|تمرين|مذاكر[ةه]|مراجع[ةه]|تصليح|تنضيف|غسيل|دفع|تجديد|ماتش|خروج[ةه])(?: |$)/;
function fOwn(c){if(/^\s*و?(?:سجل|ضيف|اكتب)ي? ?(?:لي|عندك|[إا]ن)/.test(c))return true;const s=fLight(c),w=s.split(' ')[0].replace(/^و(?=.{3})/,'');if(!s)return false;if(FSW.test(w)||FSO.test(w))return true;const p=fParse(s),k=fKind(s),x=fLead(p.type==='item'?p.title:s);return p.type==='spend'||!!fVerb(x)||FEVT.test(x)||!/^(?:task|work|note|mood)$/.test(k)}
function fJoin(L){const out=[];L.flatMap(x=>x.split(/\s*(?:سطر جديد|السطر اللي بعده|انزل سطر)\s*/).flatMap((s,i)=>i?['\n',s]:[s])).forEach(c=>{c=c.trim()||(c==='\n'?c:'');if(c==='\n')return out.push('');if(!c)return;const l=out[out.length-1];
    if(!l){out.length?out[out.length-1]=c:out.push(c);return}
    const e=l.split(' ').pop();const q=parse(fLight(l));if(fOwn(c)&&!fHang(fLight(l))&&!(fOwed(l)&&/\d/.test(latin(fWords(c)))&&!/(?:^| )(?:نمت|شربت|سلفت)(?= )/.test(c))&&!FGLUE.test(e)&&e!=='كنت'&&(q.type==='spend'||fLead(q.title)))out.push(c);else out[out.length-1]=l+' '+c});return out.filter(Boolean).join('\n')}
/* كلام ولا حاجة تتعمل؟ المهمة لازم يبان فيها فعل أو ميعاد أو «عايز/لازم/عندي» */
function fAct(o){if(o.f)return true;const l=o.l,k=fKind(l),p=fParse(l),x=fLead(p.type==='item'?p.title:l);if(k==='note')return/^(?:فكر[ةه]|ملاحظ[ةه]) /.test(x);const v=fVerb(x);if(k==='task'&&/^(?:صحيت|روحت|جيت|قلت|قولت|لقيت|شفت|شوفت|حسيت|نزلت|رجعت|وصلت|زهقت|قعدت|سمعت|اتأخرت|اتاخرت|نسيت|كنت|جعت|شربت|اكلت|فطرت|اتغديت|اتعشيت)(?: |$)/.test(x))return false;if(k==='work'||k==='task')return!!x&&(!!v&&(!!v[1]||/^(?:تمرن|سافر|صلي|ذاكر|نام|صحي|صحى|مشي|جري|طبخ)$/.test(v[0]))||FEVT.test(x)||(!v&&p.type==='item'&&!!(p.time||p.date||p.rep))||!v&&/(?:^| )(?:لازم|محتاج[ةه]?|المفروض|عندي|ورايا|فكرني|فكريني|مهم[ةه]|تاسك) /.test(l));return true}
function fRcUI(st){const b=$('#recb');b.hidden=!fRc;document.body.classList.toggle('recing',!!fRc);if(!fRc)return;if(st)b.dataset.s=st;const s=b.dataset.s,x=Math.floor((Date.now()-fRc.t0)/1000);$('#recT').textContent=s==='go'?`${ar(Math.floor(x/60))}:${ar(String(x%60).padStart(2,'0'))}`:'';$('#recH').textContent=s==='go'?'بسجّل':s==='fin'?'بفهم كلامك…':'التسجيل وقف';
  const q=$('#recX');if(s!=='err'){q.textContent=[...fRc.F,fRc.cur].filter(Boolean).join(' ')||'اتكلم براحتك، ولما تخلص دوس «خلصت».';q.scrollTop=q.scrollHeight}$('#recOk').hidden=s==='err'&&!fRc.F.length;$('#recOk').disabled=s==='fin'}
function fRcErr(e){if(!fRc)return;fRc.on=false;fRcUI('err');$('#recX').textContent=FVE[e]||'ماعرفتش أسمعك. جرّب تاني.'}
function fListen(){const R=window.SpeechRecognition||window.webkitSpeechRecognition,c=fRc;if(!R)return fRcErr('none');
  const r=c.r=new R(),at=Date.now();r.lang='ar-EG';r.interimResults=true;r.continuous=!/Android/i.test(navigator.userAgent);
  r.onresult=e=>{if(fRc!==c||c.r!==r)return;c.cur='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i][0].transcript.trim();if(!x)continue;if(e.results[i].isFinal)c.F.push(x);else c.cur+=(c.cur?' ':'')+x}fRcUI()};
  r.onerror=e=>{if(fRc!==c||c.r!==r||!c.on||e.error==='no-speech'||e.error==='aborted')return;fRcErr(e.error==='not-allowed'&&/ (?:Claude|Electron)\//.test(navigator.userAgent)?'app':e.error)};
  /* المتصفح بيقف لوحده بعد شوية سكوت: نكمّل تسجيل لحد ما يدوس «خلصت» */
  r.onend=()=>{if(fRc!==c||c.r!==r)return;if(c.fin)return c.fin();if(!c.on)return;if(c.cur){c.F.push(c.cur);c.cur=''}setTimeout(()=>{if(fRc===c&&c.on&&c.r===r)fListen()},Date.now()-at<400?800:120)};
  try{r.start()}catch{fRcErr('x')}}
function fMic(){if(fRc)return;const back=$('#fad').open,base=back?$('#fdT1').value.trim():'';if(back)$('#fad').close();$('#dock').classList.remove('open');fRc={on:true,F:[],cur:'',base,back,t0:Date.now()};fRc.iv=setInterval(()=>{if($('#recb').dataset.s==='go')fRcUI()},500);fRcUI('go');$('#recOk').focus();fListen()}
function fRcEnd(){const c=fRc;clearInterval(c.iv);clearTimeout(c.to);fRc=null;fRcUI();return c}
function fDone(){const c=fRc;if(!c||c.fin)return;const go=()=>{if(fRc!==c)return;fRcEnd();if(c.cur)c.F.push(c.cur);const x=fJoin(c.F);if(!x&&!c.base){toast('ماسمعتش كلام. جرّب تاني وقرّب من المايك');return}fadOpen([c.base,x].filter(Boolean).join('\n'),true)};
  if(!c.on)return go();c.on=false;c.fin=go;fRcUI('fin');c.to=setTimeout(go,1800);try{c.r.stop()}catch{go()}}
function fCancel(){if(!fRc)return;const c=fRcEnd();try{c.r?.abort()}catch{}if(c.back)fadOpen(c.base)}
$('#fdMic').onclick=fMic;$('#mic').onclick=fMic;$('#recOk').onclick=fDone;$('#recNo').onclick=fCancel;addEventListener('keydown',e=>{if(e.key==='Escape'&&fRc)fCancel()});
/* الخانة السريعة تحت بتفهم نفس الكلام. أكتر من حاجة؟ بتفتح فضفض تراجعهم */
const fQuick=v=>{const L=v.trim()?fSplit(v):[];return L.length===1?fRow({...L[0],base:key(day)}):null}, fMany=v=>fSplit(v).length>1;
$('#q').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();const v=e.target.value;e.target.value='';$('#hint').textContent='';fadOpen(v?v+'\n':'')}});
