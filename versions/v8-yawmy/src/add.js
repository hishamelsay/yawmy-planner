/* ═════════ v4: كارت الإضافة والتعديل ═════════
   sheet({h,f:[{k,l,t,v,o,req,w}],ok(v)→نص خطأ أو undefined,more,del,note,btn}) */
const PLUS='<svg aria-hidden="true"><use href="#i-plus"/></svg>', snap=()=>JSON.stringify(S);
let SH=null;
function sheet(o){SH=o;$('#shT').textContent=o.h;$('#shN').textContent=o.note||'';$('#shI').setAttribute('href','#'+(o.i||'i-plus'));$('#shE').textContent='';$('#shOk').textContent=o.btn||'احفظ';$('#shMore').hidden=!o.more;$('#shD').hidden=!o.del;$('#shD').textContent=o.delTxt||'امسحها';
  $('#shB').innerHTML=(o.f||[]).map(f=>{const w=f.w===0?'':'w',v=f.v??'';
    if(f.t==='seg')return`<fieldset class="sf ${w}"><legend>${f.l}</legend><div class="rad">${f.o.map(([a,b])=>`<label><input type="radio" name="${f.k}" value="${a}" ${String(a)===String(v)?'checked':''}><span>${b}</span></label>`).join('')}</div></fieldset>`;
    if(f.t==='check')return`<label class="sf ck ${w}">${f.l}<input type="checkbox" class="sw" name="${f.k}" ${v?'checked':''}></label>`;
    if(f.t==='sel')return`<label class="sf ${w}">${f.l}<select class="fin" name="${f.k}">${f.html||f.o.map(([a,b])=>`<option value="${esc(a)}" ${a===v?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
    if(f.t==='area')return`<label class="sf ${w}">${f.l}<textarea name="${f.k}" placeholder="${f.p||''}">${esc(String(v))}</textarea></label>`;
    return`<label class="sf ${w}">${f.l}<input name="${f.k}" ${f.t==='num'?'inputmode="numeric"':`type="${f.t||'text'}"`} maxlength="${f.max||80}" placeholder="${f.p||''}" value="${esc(f.t==='num'&&v!==''?ar(v):String(v))}"></label>${f.after||''}`}).join('');
  if(!$('#sh').open)$('#sh').showModal();const i=$('#shB input:not([type=radio]),#shB textarea');if(i&&!o.del)i.focus()}
$('#shX').onclick=()=>$('#sh').close();$('#sh').onclick=e=>{const t=e.target.closest('[data-t]');if(t)$('#shF').elements.time.value=t.dataset.t};
$('#shF').onsubmit=e=>{e.preventDefault();const o=SH,F=e.target.elements,v={},more=e.submitter?.id==='shMore';
  for(const f of o.f||[]){const x=F[f.k];v[f.k]=f.t==='check'?x.checked:f.t==='num'?num(x.value):String(x.value).trim();if(f.req&&!v[f.k]){$('#shE').textContent=f.req;return x.focus?.()}}
  const er=o.ok(v);if(er){$('#shE').textContent=er;return}if(more)return sheet(o.more(v));$('#sh').close()};
$('#shD').onclick=()=>{$('#sh').close();SH.del()};
const put=(s,msg,d,keep)=>{save();render();toast(msg,s,d,keep)};

/* ── محطة أو مهمة: نفس البيانات، والميعاد هو اللي بيفرّق ── */
function itemSheet(id,o={}){const L=id&&loc(id),x=L?L.x:{},k=L?L.k:o.date||key(day),st=L?!!x.time:!!o.st;
  const pr=prayers(dk(k)).map(([n,t])=>{const m=mins(t)+15;return[n,`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`]});
  sheet({i:st?'i-train':'i-list',h:L?(st?'عدّل المحطة':'عدّل المهمة'):st?'محطة جديدة على خط اليوم':'مهمة جديدة',btn:L?'احفظ التعديل':'ضيفها',
    note:L?'':st?'حاجة ليها ميعاد. هتظهر على الخط، ودوسة عليها تعلّم إنها خلصت.':'حاجة من غير ميعاد. لو كتبت لها ساعة هتروح لخط اليوم.',
    f:[{k:'title',l:'هتعمل إيه؟',v:x.title,p:st?'اجتماع الفريق':'أدفع فاتورة الكهربا',req:'اكتب هتعمل إيه الأول'},{k:'date',l:'اليوم',t:'date',v:k,w:0,req:'اختار اليوم'},
      {k:'time',l:st?'الساعة':'الساعة (لو ليها)',t:'time',v:x.time||o.time||'',w:0,req:st&&!L?'المحطة لازم لها ساعة':'',after:`<div class="quickt" role="group" aria-label="بعد الصلاة بربع ساعة">${pr.map(([n,t])=>`<button type="button" data-t="${t}">بعد ${n}<b>${clock(t)}</b></button>`).join('')}</div>`},
      {k:'scope',l:'المجال',t:'seg',v:x.scope||o.scope||'me',o:[['me','شخصي'],['work','شغل']]},{k:'rep',l:'بتتكرر؟',t:'seg',v:x.rep||'',o:Object.entries(REP).filter(([r])=>r!=='days'||x.rep==='days')},{k:'pri',l:'مستعجلة',t:'check',v:x.pri}],
    ok(v){const s=snap(),n={title:v.title,time:v.time||undefined,scope:v.scope,rep:v.rep||undefined,pri:+v.pri};
      if(L){Object.assign(L.x,n);if(v.date!==L.k){S.items[L.k]=S.items[L.k].filter(i=>i!==L.x);items(v.date).push(L.x)}put(s,'اتعدّلت')}
      else{items(v.date).push({id:uid(),...n});put(s,v.date===key(day)?(v.time?'المحطة ركبت على الخط':'المهمة اتضافت'):`اتضافت ليوم ${when(v.date)}`)}},
    more:L?0:v=>itemSheetO({st,date:v.date,scope:v.scope}),
    del:L?()=>{const s=snap();S.items[L.k]=S.items[L.k].filter(i=>i!==L.x);put(s,'اتمسحت')}:0,delTxt:st?'امسح المحطة':'امسح المهمة'});return SH}
const itemSheetO=o=>itemSheet('',o);
$('#mAdd').onclick=()=>itemSheet('',{st:1});$('#kAdd').onclick=()=>itemSheet('');
function metro(){const l=items().filter(x=>x.time).sort((a,b)=>mins(a.time)-mins(b.time)),n=l.length;
  $('#track').innerHTML=n?l.map(x=>`<div class="stop ${n===1?'only':''} ${x.done?'on':''}"><button class="hit" data-id="${x.id}" aria-pressed="${!!x.done}"><span class="dot">${CHECK}</span><time>${clock(x.time)}</time><span class="t">${esc(x.title)}</span></button><button class="ed" data-ed="${x.id}" aria-label="عدّل ${esc(x.title)}">عدّل</button></div>`).join('')+'<div class="train">دلوقتي</div>':'';
  $('#track').hidden=!n;$('#mEmpty').hidden=!!n;train();sums()}
$('#track').onclick=e=>{const h=e.target.closest('.hit'),d=e.target.dataset.ed;if(h)flip(h);if(d)itemSheet(d)};
function flip(b){const x=items().find(i=>i.id===b.dataset.id);mark(x);b.setAttribute('aria-pressed',x.done);b.closest('.stop')?.classList.toggle('on',x.done);save();sums();tea()}
function tasks(){const l=items().filter(x=>!x.time),t=key(noon()),late=isToday()?all().filter(o=>o.k<t&&!o.x.done).length:0;
  $('#old').hidden=!late;$('#old span').textContent=`${nTask(late)} من أيام فاتت لسه ماخلصتش`;
  $('#tasks').innerHTML=l.map(x=>`<li class="row" data-id="${x.id}"><div class="under">انقلها لبكرة</div><div class="fg"><button class="chk" data-id="${x.id}" aria-pressed="${!!x.done}"><span class="box">${CHECK}</span><span class="lbl">${esc(x.title)}</span></button>${x.pri?'<span class="pri" title="مستعجلة"></span>':''}<button class="ed" data-ed="${x.id}" aria-label="عدّل ${esc(x.title)}">عدّل</button><button class="mv" aria-label="انقل «${esc(x.title)}» لبكرة">بكرة</button></div></li>`).join('')||'<li class="empty">مفيش مهام لليوم ده. ضيف أول واحدة.</li>';
  document.querySelectorAll('.row').forEach(r=>{const f=r.querySelector('.fg');
    drag(f,{start:()=>r.classList.add('sw'),move:x=>f.style.transform=`translateX(${x<0?x:x*.15}px)`,
      end:(x,y,v,c)=>{if(!c&&x<0&&v<.2&&(x<-f.offsetWidth*.4||v<-.5)){f.style.transform='translateX(-105%)';setTimeout(()=>later(r.dataset.id),calm.matches?0:220)}else{f.style.transform='';setTimeout(()=>r.classList.remove('sw'),300)}}})});sums()}
$('#tasks').onclick=e=>{const c=e.target.closest('.chk'),m=e.target.closest('.mv'),d=e.target.dataset.ed;if(c)flip(c);if(m)later(m.closest('.row').dataset.id);if(d)itemSheet(d)};
$('#old .btn').onclick=()=>{const s=snap(),t=key(noon());for(const o of all().filter(o=>o.k<t&&!o.x.done)){S.items[o.k]=S.items[o.k].filter(i=>i!==o.x);items(t).push(o.x)}put(s,'اتنقلوا للنهاردة')};

/* ── النوم ── */
const slH=s=>s&&s.b&&s.w?((mins(s.w)-mins(s.b)+1440)%1440)/60:0, hm=h=>{const m=Math.round(h*60);return`${ar(Math.floor(m/60))}:${m%60<10?ar(0):''}${ar(m%60)}`}, SQ={3:'زي الفل',2:'نص نص',1:'متقطع'};
function sleepSheet(k=key(day)){const s=S.sleep[k];sheet({i:'i-moon',h:s?'عدّل النومة':'سجّل نومة',note:'النومة بتتسجل على اليوم اللي صحيت فيه.',f:[{k:'d',l:'صحيت يوم',t:'date',v:k,req:'اختار اليوم'},{k:'b',l:'نمت الساعة',t:'time',v:s?.b||'23:30',w:0,req:'اكتب نمت إمتى'},{k:'w',l:'صحيت الساعة',t:'time',v:s?.w||'07:00',w:0,req:'اكتب صحيت إمتى'},{k:'q',l:'كانت نومة إيه؟',t:'seg',v:s?.q||3,o:[[3,'زي الفل'],[2,'نص نص'],[1,'متقطع']]},{k:'g',l:'هدفك كام ساعة',t:'num',v:S.sleepGoal}],
  ok(v){if(v.b===v.w)return'وقت النوم والصحيان نفس الساعة';if(v.g<3||v.g>14)return'الهدف يكون من ٣ لـ ١٤ ساعة';const z=snap();S.sleep[v.d]={b:v.b,w:v.w,q:+v.q};S.sleepGoal=v.g;put(z,'النومة اتسجلت')},del:s?()=>{const z=snap();delete S.sleep[k];put(z,'النومة اتمسحت')}:0,delTxt:'امسح النومة'})}
function sleep(){const s=S.sleep[key(day)],h=slH(s),G=S.sleepGoal,r=h/G;$('#slNum').textContent=h?hm(h):'—';$('#slSum').textContent=`هدفك ${ar(G)}`;$('#slSay').innerHTML=!h?'لسه ماسجلتش نومة لليوم ده':`${r>=1.1?'نومة العوافي':r>=.87?'نوم مظبوط':r>=.62?'ناقصك شوية، عوّضها الليلة':'ده تعسيلة مش نوم'}<br>من ${clock(s.b)} لـ ${clock(s.w)}${s.q?`<br>${SQ[s.q]}`:''}`;$('#slAdd').innerHTML=h?'عدّل':PLUS+'سجّل';
  $('#mShade').style.transform=`translate(${-clamp(r,0,1)*94}px,${-clamp(r,0,1)*14}px)`;
  const w=satOf(day);$('#slWk').innerHTML=[...Array(7)].map((_,i)=>{const d=add(w,i),k=key(d),q=slH(S.sleep[k]);return`<button data-k="${k}" class="${k===key(day)?'cur':''}" aria-label="${fmt(d,{weekday:'long'})}، ${q?hm(q)+' ساعة':'مش متسجل'}"><span><i style="transform:scaleY(${clamp(q/G,0,1)})"></i></span>${fmt(d,{weekday:'long'}).replace('ال','')}</button>`}).join('')}
$('#slAdd').onclick=()=>sleepSheet();$('#slWk').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(k&&k<=key(noon()))sleepSheet(k)};

/* ── الفيتامينات ── */
function medSheet(m){sheet({i:'i-pill',h:m?'عدّل الفيتامين':'فيتامين جديد',btn:m?'احفظ التعديل':'ضيفه',f:[{k:'n',l:'الاسم',v:m?.n,p:'فيتامين د',req:'اكتب اسم الفيتامين'},{k:'q',l:'الكمية',v:m?.q,p:'حباية بعد الأكل',w:0},{k:'t',l:'بتاخده الساعة',t:'time',v:m?.t,w:0},{k:'st',l:'عندك كام حباية؟ (اختياري)',t:'num',v:m&&mdL(m)!=null?mdL(m):'',w:0},{k:'pk',l:'العلبة فيها كام؟',t:'num',v:m?.pk||'',p:'٣٠',w:0},{k:'en',l:'آخر يوم في الكورس (لو ليه آخر)',t:'date',v:m?.en}],
  ok(v){const s=snap(),e=$('#shF').elements.st.value.trim(),z=m||{id:uid()};Object.assign(z,v,{st:e?v.st:null});z.c0=mdC(z);if(!m)S.meds.push(z);put(s,m?'اتعدّل':'الفيتامين اتضاف')},del:m?()=>{const s=snap();S.meds=S.meds.filter(x=>x!==m);put(s,'الفيتامين اتمسح')}:0,delTxt:'امسح الفيتامين'})}
const medLog=()=>S.medsLog[key(day)]??=[], medSum=()=>{const n=S.meds.filter(m=>medLog().includes(m.id)).length;$('#medSum').textContent=S.meds.length?`${ar(n)} من ${ar(S.meds.length)}`:''};
function meds(){$('#meds').innerHTML=S.meds.map(m=>`<li><button class="chk" data-id="${m.id}" aria-pressed="${medLog().includes(m.id)}"><span class="box">${CHECK}</span><span><span class="lbl">${esc(m.n)}</span>${m.q||m.t?`<small>${[m.t&&clock(m.t),m.q&&esc(m.q)].filter(Boolean).join('، ')}</small>`:''}</span></button><button class="ed" data-ed="${m.id}" aria-label="عدّل ${esc(m.n)}">عدّل</button></li>`).join('')||'<li class="empty">ضيف الفيتامينات أو الدوا اللي بتاخده، وعلّم عليه كل يوم.</li>';medSum()}
$('#medAdd').onclick=()=>medSheet();$('#meds').onclick=e=>{const c=e.target.closest('.chk'),d=e.target.dataset.ed;if(d)return medSheet(S.meds.find(m=>m.id===d));if(!c)return;const l=medLog(),j=l.indexOf(c.dataset.id);j<0?l.push(c.dataset.id):l.splice(j,1);press(c,j<0);save();medSum();bell()};
const medDue=()=>S.meds.filter(m=>m.t&&mins(m.t)<=nowM()&&!(S.medsLog[key(noon())]||[]).includes(m.id));

/* ── العادات والمصروف والفواتير والمواعيد ── */
function habSheet(h){sheet({i:'i-tile',h:h?'عدّل العادة':'عادة جديدة',f:[{k:'n',l:'اسم العادة',v:h?.name,p:'مشي ٢٠ دقيقة',req:'اكتب اسم العادة'},{k:'m',l:'شكل البلاطة',t:'seg',v:h?.m??S.habits.length%4,o:M.map((x,i)=>[i,`<svg viewBox="0 0 40 40" width="34" height="34" style="border-radius:7px" role="img" aria-label="شكل ${ar(i+1)}">${x}</svg>`])},{k:'wd',l:'بتعملها إمتى؟',t:'seg',v:h?.wd||'0123456',o:HWD}],
  ok(v){const s=snap();if(h){h.name=v.n;h.m=+v.m;h.wd=v.wd}else S.habits.push({id:uid(),name:v.n,m:+v.m,wd:v.wd,days:{}});put(s,h?'العادة اتعدّلت':'العادة اتركّبت')},del:h?()=>{const s=snap();S.habits=S.habits.filter(x=>x!==h);put(s,'العادة اتمسحت')}:0,delTxt:'امسح العادة بكل أيامها'})}
$('#habAdd').onclick=()=>habSheet();$('#hb').addEventListener('click',e=>{const n=e.target.closest('.n');if(n)habSheet(S.habits[n.dataset.e])});
$('#spAdd').onclick=()=>sheet({i:'i-wallet',h:'مصروف جديد',btn:'سجّله',f:[{k:'a',l:'كام جنيه؟',t:'num',v:num($('#amt').value)||'',w:0,req:'اكتب المبلغ'},{k:'d',l:'يوم إيه',t:'date',v:key(day),w:0,req:'اختار اليوم'},{k:'c',l:'اتصرفوا في إيه؟',p:'دوا، لبس، هدية',req:'اكتب اتصرفوا في إيه'}],ok(v){const s=snap();(S.spend[v.d]??=[]).push({id:uid(),c:v.c,a:v.a});$('#amt').value='';put(s,`اتسجل ${money3(v.a)} جنيه`)}});
$('#budget').onclick=()=>sheet({i:'i-wallet',h:'ميزانية اليوم',note:(A=>A.mon?`اللي فاضل في الشهر يكفّي ${EGP(A.fair)} في اليوم.`:'')(hmSafe()),f:[{k:'b',l:'كام جنيه في اليوم؟',t:'num',v:S.budget,req:'اكتب مبلغ أكبر من صفر'}],ok(v){const s=snap();S.budget=v.b;put(s,'الميزانية اتغيرت')}});
function billSheet(b){sheet({i:'i-bill',h:b?'عدّل الفاتورة':'فاتورة جديدة',btn:b?'احفظ التعديل':'ضيفها',f:[{k:'n',l:'فاتورة إيه؟',v:b?.n,p:'الموبايل',req:'اكتب اسم الفاتورة'},{k:'a',l:'كام جنيه',t:'num',v:b?.a,w:0,req:'اكتب المبلغ'},{k:'d',l:'آخر معاد يوم كام',t:'num',v:b?.d,p:'٢٥',w:0,req:'اكتب يوم من ١ لـ ٣١'}],
  ok(v){if(v.d>31)return'اليوم يكون من ١ لـ ٣١';const s=snap();if(b)Object.assign(b,v);else S.bills.push({id:uid(),paid:{},...v});put(s,b?'الفاتورة اتعدّلت':'الفاتورة اتضافت')},del:b?()=>{const s=snap();S.bills=S.bills.filter(x=>x!==b);put(s,'الفاتورة اتمسحت')}:0,delTxt:'امسح الفاتورة'})}
function bills(){const m=ymOf(noon());$('#bills').innerHTML=S.bills.map(b=>{const p=b.paid[m],n=due(b);return`<li><button class="pb ${!p&&n<0?'late':''}" data-id="${b.id}" aria-pressed="${!!p}"><span>${esc(b.n)}<small>${p?'مدفوعة':n<0?'معادها فات':n===0?'آخر معاد النهاردة':n===1?'آخر معاد بكرة':`فاضل ${nDay(n)}`}</small></span><b class="num">${money3(b.a)} جنيه</b><span class="stamp" aria-hidden="true">اتدفعت</span></button><button class="ed" data-ed="${b.id}" aria-label="عدّل فاتورة ${esc(b.n)}">عدّل</button></li>`}).join('')||'<li class="empty">مفيش فواتير متسجلة.</li>';billSum()}
$('#bills').onclick=e=>{const d=e.target.dataset.ed,b=e.target.closest('.pb');if(d)return billSheet(S.bills.find(x=>x.id===d));if(!b)return;const x=S.bills.find(i=>i.id===b.dataset.id),m=ymOf(noon());x.paid[m]=!x.paid[m];press(b,x.paid[m]);save();billSum();bell();setTimeout(bills,calm.matches?0:260)};
$('#billAdd').onclick=()=>billSheet();
function occSheet(o){sheet({i:'i-cal',h:o?'عدّل الميعاد':'ميعاد مهم',note:o?'':'عيد ميلاد، امتحان، فرح، سفرية. وهنعدّ لك الأيام.',f:[{k:'n',l:'إيه المناسبة؟',v:o?.n,p:'فرح كريم',req:'اكتب اسم المناسبة'},{k:'d',l:'يوم إيه',t:'date',v:o?.d,req:'اختار اليوم'},{k:'y',l:'بتتكرر كل سنة',t:'check',v:o?.y}],
  ok(v){if(!v.y&&v.d<key(noon()))return'اليوم ده فات. اختار يوم جاي، أو خليها بتتكرر كل سنة';const s=snap();if(o)Object.assign(o,v);else S.dates.push({id:uid(),...v});put(s,'الميعاد اتحفظ')},del:o?()=>{const s=snap();S.dates=S.dates.filter(x=>x!==o);put(s,'الميعاد اتمسح')}:0,delTxt:'امسح الميعاد'})}
const nextOf=o=>{const t=noon();let d=dk(o.d);if(o.y){d=new Date(t.getFullYear(),d.getMonth(),d.getDate(),12);if(key(d)<key(t))d.setFullYear(t.getFullYear()+1)}return d};
function occ(){const t=noon(),n=d=>Math.round((d-t)/864e5),own=S.dates.map(o=>({o,h:esc(o.n),d:nextOf(o)})).filter(x=>n(x.d)>=0),L=[...own,...S.subj.filter(x=>x.exam&&toExam(x)>=0).map(x=>({h:`امتحان ${esc(x.n)}`,d:dk(x.exam)}))];for(let i=0;i<420&&L.length<Math.max(5,own.length+3);i++){const d=add(t,i),h=holiday(d);if(h)L.push({h,d})}
  $('#occ').innerHTML=L.sort((a,b)=>a.d-b.d).map(({o,h,d})=>`<li><b>${n(d)?nDay(n(d)):'النهاردة'}</b><strong>${h}</strong><small>${fmt(d,{weekday:'long',day:'numeric',month:'long'})}</small>${o?`<button class="ed" data-ed="${o.id}" aria-label="عدّل ${h}">عدّل</button>`:''}</li>`).join('')}
$('#occAdd').onclick=()=>occSheet();$('#occ').onclick=e=>{const d=e.target.dataset.ed;if(d)occSheet(S.dates.find(x=>x.id===d))};

/* ── هنطبخ إيه؟ ── */
const MEAL={f:'فطار',g:'غدا',a:'عشا'};let ml=nowM()<660?'f':nowM()<1050?'g':'a',fm='',fs=false;
const foods=()=>[...S.foods,...FOOD], dishOf=(m=ml,k=key(day))=>{const L=foods(),p=S.plan[k]?.[m];return L.find(x=>x.n===p)||(q=>q[Math.floor(dk(k)/864e5)%q.length])(FOOD.filter(x=>x.m.includes(m)))};
/* الأزرار بتتعمل مرة واحدة، وبعدها الحالة بس بتتغير عشان الحركة تكمّل من مكانها */
const MICO={f:'<path d="M3 19h18"/><g class="msun"><circle cx="12" cy="17" r="4.500"/><path d="M12 9.500V7M5.500 12L4 10.500M18.500 12l1.500-1.500"/></g>',g:'<g class="msun"><circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M5.300 18.700L7 17M17 7l1.700-1.700"/></g>',a:'<g class="msun"><path d="M19 14.500A8 8 0 0 1 9.500 5a8 8 0 1 0 9.500 9.500z"/></g><path class="mstar" d="M17.500 4v4M15.500 6h4"/>'};
function mealUI(){const s=$('#mealSeg');if(!s.firstChild)s.innerHTML='<i class="mth" aria-hidden="true"></i>'+Object.entries(MEAL).map(([m,t])=>`<button data-m="${m}"><svg viewBox="0 0 24 24" aria-hidden="true">${m==='f'?`<defs><clipPath id="mClip"><path d="M0 0h24v18H0z"/></clipPath></defs>${MICO.f.replace('<g class="msun">','<g clip-path="url(#mClip)"><g class="msun">')}</g>`:MICO[m]}</svg>${t}</button>`).join('');s.dataset.m=ml;s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===ml))}
function cook(){const d=dishOf();$('#dish').textContent=d.n;$('#ing').textContent=d.g.join('، ');mealUI();$('#bookN').textContent=`دفتر الأكل: ${ar(foods().length)} أكلة`}
/* mk: يوم معيّن جاي من منيو الأسبوع، وفاضي يعني اليوم المفتوح */
let mk='';const setDish=n=>{(S.plan[mk||key(day)]??={})[ml]=n;save()};
$('#mealSeg').onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(!m||m===ml)return;const o=Object.keys(MEAL),d=o.indexOf(m)>o.indexOf(ml)?-1:1;ml=m;cook();if(calm.matches)return;
  /* الطبق بيلف ناحية الوجبة الجديدة (حافته بتتكرر كل ٢٤ درجة، فبيقف مظبوط) */
  $('#plate i').animate([{transform:'none'},{transform:`rotate(${d*72}deg)`}],{duration:480,easing:EO});['#dish','#ing'].forEach((q,i)=>$(q).animate([{opacity:0,transform:`translateX(${d*18}px)`},{opacity:1,transform:'none'}],{duration:300,delay:i*50,easing:EO,fill:'backwards'}))};
$('#dishNo').onclick=()=>{mk='';const L=foods().filter(x=>x.m.includes(ml)),c=dishOf().n;let n;do n=L[Math.floor(Math.random()*L.length)].n;while(n===c);setDish(n);if(calm.matches)return cook();$('#dish').animate([{opacity:1},{opacity:0,offset:.15},{opacity:0,offset:.8},{opacity:1}],{duration:900});$('#plate i').animate([{transform:'none'},{transform:'rotate(1080deg)'}],{duration:900,easing:EO});setTimeout(cook,450)};
$('#dishGo').onclick=()=>{const s=snap(),d=dishOf(),n=d.g.filter(t=>!S.shop.some(x=>x.t===t&&!x.d));n.forEach(t=>S.shop.push({id:uid(),t}));setDish(d.n);save();shop();toast(n.length?`طلبات «${d.n}» اتضافت لطلبات البيت`:'كل طلباتها موجودة في القايمة',n.length?s:0)};
function book(){const q=nz($('#fdQ').value.trim()),L=foods().filter(x=>(!fm||x.m.includes(fm))&&(!fs||x.s)&&(!q||nz(x.n+' '+x.g.join(' ')).includes(q)));seg('#fdM',[['','الكل'],...Object.entries(MEAL)],fm);press($('#fdS'),fs);$('#fdC').textContent=L.length?`${ar(L.length)} أكلة. اختار واحدة تتحط على ${MEAL[ml]} ${when(mk||key(day))}.`:'';
  $('#fdL').innerHTML=L.map(x=>`<li><button class="pk" data-n="${esc(x.n)}">${esc(x.n)}<small>${esc(x.g.join('، '))}</small></button>${x.id?`<button class="ed" data-ed="${x.id}" aria-label="عدّل ${esc(x.n)}">عدّل</button>`:''}</li>`).join('')||'<li class="empty">مفيش أكلة بالاسم ده. ضيفها من تحت.</li>'}
const openBook=()=>{fm=ml;fs=false;$('#fdQ').value='';book();$('#fd').showModal();$('#fdL').scrollTop=0};$('#bookGo').onclick=()=>{mk='';openBook()};$('#fdX').onclick=()=>$('#fd').close();$('#fdQ').oninput=book;$('#fdS').onclick=()=>{fs=!fs;book()};$('#fdM').onclick=e=>{const v=e.target.dataset.v;if(v!=null){fm=v;book()}};
$('#fdL').onclick=e=>{const n=e.target.closest('.pk')?.dataset.n,d=e.target.dataset.ed;if(d)return foodSheet(S.foods.find(x=>x.id===d));if(!n)return;const x=foods().find(y=>y.n===n);if(!x.m.includes(ml))ml=x.m[0];setDish(n);$('#fd').close();render();toast(`«${n}» على ${MEAL[ml]} ${when(mk||key(day))}`)};
function foodSheet(o){$('#fd').close();sheet({i:'i-pan',h:o?'عدّل الأكلة':'أكلة من عندك',btn:o?'احفظ التعديل':'ضيفها للدفتر',f:[{k:'n',l:'اسم الأكلة',v:o?.n,p:'مكرونة ماما',req:'اكتب اسم الأكلة'},{k:'g',l:'الطلبات (افصل بينهم بفاصلة)',t:'area',v:o?.g.join('، '),p:'مكرونة، صلصة، توم',req:'اكتب طلباتها'},{k:'m',l:'بتتاكل إمتى؟',t:'seg',v:o?.m||ml,o:[...Object.entries(MEAL),['fga','أي وقت']]},{k:'s',l:'صيامي',t:'check',v:o?.s}],
  ok(v){if(foods().some(x=>x!==o&&x.n===v.n))return'فيه أكلة بنفس الاسم في الدفتر';const s=snap(),x={n:v.n,g:v.g.split(/[،,\n]/).map(t=>t.trim()).filter(Boolean),m:v.m,s:v.s};if(!x.g.length)return'اكتب طلباتها';if(o){/* المنيو ماسك الأكلة باسمها */if(o.n!==x.n)for(const k in S.plan)for(const m in S.plan[k])if(S.plan[k][m]===o.n)S.plan[k][m]=x.n;Object.assign(o,x)}else S.foods.unshift({id:uid(),...x});if(!x.m.includes(ml))ml=x.m[0];setDish(x.n);put(s,`«${x.n}» في الدفتر وعلى طبق ${MEAL[ml]}`)},del:o?()=>{const s=snap();S.foods=S.foods.filter(x=>x!==o);put(s,'الأكلة اتمسحت')}:0,delTxt:'امسح الأكلة'})}
$('#fdA').onclick=()=>foodSheet();

/* ── الحفظ: نسخة احتياطية، وبداية نضيفة ── */
const ask=(h,note,btn,fn)=>sheet({i:'i-note',h,note,btn,ok(){fn()}});
$('#bkOut').onclick=async()=>{let J=await ksOut().catch(()=>snap());if(S.prefs.be){J=await bkLock(J);if(!J)return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([J],{type:'application/json'}));a.download=`yawmy-${key(noon())}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);S.bk=S.bkd=key(noon());save();bell();V==='me'&&pfDraw();toast('النسخة نزلت في Downloads')};
$('#bkIn').onclick=()=>$('#bkF').click();
/* ملف النسخة ممكن يكون حد لعب فيه: أي رقم تعريف مش شكله رقم تعريف بياخد واحد جديد في كل مكان، والخانات اللي مش كلام بتتنضف */
function bkSafe(d){const ok=/^[\w-]{1,64}$/,R=new Map,cl=v=>v.replace(/[<>"'&`]/g,''),NUM=['x','y','w','h','r','ar','z'];
  const ids=o=>{if(!o||typeof o!=='object')return;if(!Array.isArray(o)&&o.id!=null&&typeof o.id!=='number'&&!(typeof o.id==='string'&&ok.test(o.id))){if(typeof o.id==='string')R.has(o.id)||R.set(o.id,uid());else o.id=uid()}Object.values(o).forEach(ids)};ids(d);
  const go=(o,bd)=>{for(const k of Object.keys(o)){let v=o[k];if(k==='__proto__'){delete o[k];continue}
    if(typeof v==='string'){if(R.has(v))v=R.get(v);else if(['k','dir','side','scope','st','rep','u','ph','cvp','cv'].includes(k)||(bd&&!['t','n','cap'].includes(k)))v=cl(v);o[k]=v}
    if(bd&&NUM.includes(k)&&typeof v!=='number'){if(v&&isFinite(v))o[k]=+v;else delete o[k]}else if(v&&typeof v==='object')go(v,bd||(k==='it'&&Array.isArray(v)));
    if(R.has(k)){o[R.get(k)]=o[k];delete o[k]}}};go(d);return d}
$('#bkF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let d,M;try{d=JSON.parse(await f.text());if(d.yawmy==='enc'){d=await bkOpen(d);if(!d)return}M=d._media;delete d._media;if(!d.items||!Array.isArray(d.habits)||!Array.isArray(d.meds))throw 0;bkSafe(d);heal(d);d=mig(d)}catch{return toast('الملف ده مش نسخة من يومي')}ask('ترجّع النسخة دي؟','بياناتك اللي هنا دلوقتي هتتبدل باللي في الملف.','رجّعها',async()=>{await ksIn(M).catch(()=>toast('الصور مارجعتش، مساحة المتصفح مش مكفية'));const s=snap();ksId=lwId='';gi=0;gs=null;$('#ring').innerHTML='';try{own();S=d;render()}catch{S=JSON.parse(s);render();return toast('الملف ده فيه حاجة بايظة، وبياناتك زي ما هي')}put(s,'النسخة رجعت',0,1)})};
function freshS(){const e=seed();S=mig({...e,lbX:0,hlX:0,books:[],prefs:S.prefs,waterGoal:S.waterGoal,layout:S.layout,sleepGoal:S.sleepGoal,budget:S.budget,theme:S.theme,zina:S.zina,name:S.name,gov:S.gov,pray:S.pray,items:{},habits:[],spend:{},water:{},mood:{},batt:{},sleep:{},meds:[],medsLog:{},focus:{},notes:{},gams:[],pot:{name:'هدفي',goal:1000,has:0},goal:{name:'هدفي الجديد',steps:[]},bills:[],shop:[],foods:[],plan:{},dates:[]});day=noon();sel='';gi=0;gs=null;$('#ring').innerHTML=''}
$('#fresh').onclick=()=>ask('تبدأ على نضافة؟','كل البيانات اللي هنا هتتمسح، وتبدأ بصفحة فاضية ليك. لو كتبت حاجة تهمك، نزّل نسخة احتياطية الأول.','امسح وابدأ',()=>{const s=snap();own();freshS();[TRK,KG,KB].forEach(k=>localStorage.removeItem(k));KGt=0;put(s,'صفحة جديدة، بسم الله',0,1)});
$('#reset').onclick=()=>ask('ترجّع البيانات التجريبية؟','بياناتك اللي هنا دلوقتي هتتمسح وترجع الأمثلة الأولى.','رجّع الأمثلة',()=>{const s=snap();own();S=mig({...seed(),prefs:S.prefs,layout:S.layout});day=noon();sel='';gi=0;gs=null;$('#ring').innerHTML='';put(s,'رجعت البيانات التجريبية',0,1)});
/* لو الصفحة مفتوحة في تابين، الاتنين يفضلوا على نفس البيانات */
addEventListener('storage',e=>{if(e.key!==K||!e.newValue)return;PND=1;pullUI()});document.addEventListener('close',pullUI,true);
