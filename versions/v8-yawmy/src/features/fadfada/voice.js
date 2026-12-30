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
