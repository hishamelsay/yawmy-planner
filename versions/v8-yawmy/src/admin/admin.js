/* ═════════ غرفة التحكم ═════════
   MODS بيتحط فوق الملف ده وقت البناء من app/sections.js. الصلاحية الحقيقية في الداتابيز، والإخفاء هنا للشكل بس */
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>Number(n||0).toLocaleString('ar-EG'), when=(x,o={day:'numeric',month:'long',year:'numeric'})=>x?new Date(x).toLocaleDateString('ar-EG',o):'لسه';
const size=b=>b>=1073741824?`${ar(+(b/1073741824).toFixed(1))} جيجا`:b>=1048576?`${ar(+(b/1048576).toFixed(1))} ميجا`:`${ar(Math.ceil(b/1024))} ك.ب`;
const MODL=MODS.flatMap(g=>g[1]).map(([k,n])=>({k,n}));
const ERR={bad_login:'الإيميل أو الباسورد مش مظبوط',unconfirmed:'الإيميل ده لسه ماتأكدش',blocked:'الحساب ده موقوف',admin:'مالكش صلاحية لده',auth:'ادخل تاني',slow:'محاولات كتير، استنى شوية',short:'الباسورد لازم ١٥ حرف على الأقل',long:'أطول من اللازم',common:'الباسورد سهل يتخمّن',email:'الإيميل مش مكتوب صح',name:'اكتب الاسم',owner:'ده صاحب الموقع',user:'الحساب ده مايتلمسش',stale:'حد تاني عدّل قبلك. حمّلنا الجديد، راجعه وانشر تاني',limit:'الأرقام دي برّه المسموح',poll:'السؤال محتاج من ٢ لـ٦ اختيارات',config:'الإعدادات أكبر من اللازم',same:'ده نفس الباسورد القديم'};
const api=async(fn,body={})=>{try{const r=await fetch('/api/'+fn,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});return await r.json()}catch{return{ok:false,code:'server'}}};
const errT=r=>ERR[r.code]||'مفيش اتصال بالسيرفر';
let ME=null, saved={}, draft={}, updated='', limits={}, openCount=0, metric='visits', uq='', uoff=0;
const RANK={viewer:1,manager:2,owner:3}, can=n=>RANK[ME?.role]>=n;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
/* نافذة صغيرة: ok بترجّع نص الغلط أو فاضي */
function ask({h,p='',body='',btn='تمام',ok}){const d=$('#dlg'),F=$('#dlgF');F.querySelector('h2').textContent=h;F.querySelector('p').textContent=p;F.querySelector('div').innerHTML=body;F.querySelector('.err').textContent='';$('#dlgOk').textContent=btn;
  F.onsubmit=async e=>{e.preventDefault();$('#dlgOk').disabled=true;const er=await ok(Object.fromEntries(new FormData(F)));$('#dlgOk').disabled=false;er?F.querySelector('.err').textContent=er:d.close()};d.showModal()}
$('#dlgX').onclick=()=>$('#dlg').close();$('#dlg').addEventListener('close',()=>$('#dlgF div').innerHTML='');
const PASSF='<label>باسوردك إنت<input name="password" type="password" autocomplete="current-password" required></label>';
/* نداء بيعدّل: لو نجح رسالة وإعادة رسم */
async function act(fn,body,msg){const r=await api(fn,body);if(r.code==='auth')return showGate();toast(r.ok?msg:errT(r));if(r.ok)draw();return r}

/* ───────── الدخول ───────── */
function showGate(){ME=null;$('#app').hidden=true;$('#gate').hidden=false}
async function enter(){const r=await api('adm_me',{p_visitor:admBox.vid()});if(!r.ok){showGate();return r}
  ME=r;admBox.own();$('#gate').hidden=true;$('#app').hidden=false;$('#who').textContent=`${r.email} (${{owner:'صاحب الموقع',manager:'مدير',viewer:'مشاهد'}[r.role]})`;await load();draw();return r}
$('#login').onsubmit=async e=>{e.preventDefault();const F=e.target,v=Object.fromEntries(new FormData(F)),er=F.querySelector('.err'),b=F.querySelector('button');b.disabled=true;er.textContent='';
  const l=await api('login',v);if(!l.ok)er.textContent=errT(l);else{const r=await enter();if(!r.ok){er.textContent=r.code==='admin'?'الحساب ده مش من أدمنز يومي':errT(r)}else F.reset()}b.disabled=false};
$('#out').onclick=async()=>{await api('logout');showGate()};
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='day'?'night':'day';document.documentElement.dataset.theme=t;draw();admBox.theme(t)};
document.documentElement.dataset.theme=admBox.theme()||'night';

/* ───────── الإعدادات: بتتعدل في مسودة، وما بتوصلش للناس غير لما تنشر ───────── */
async function load(){const r=await api('adm_settings');if(!r.ok)return;saved=r.config||{};draft=structuredClone(saved);updated=r.updated;limits=r.limits;dirty()}
const get=path=>path.split('.').reduce((a,k)=>a?.[k],draft);
function set(path,v){const k=path.split('.'),last=k.pop(),o=k.reduce((a,x)=>a[x]??={},draft);if(v===''||v===undefined)delete o[last];else o[last]=v;dirty()}
function dirty(){$('#bar').hidden=!can(2)||JSON.stringify(clean(draft))===JSON.stringify(clean(saved));send()}
/* فاضي أو مفتوح مابيتخزنش */
function clean(c){const x=structuredClone(c);for(const k in x.locks||{})if(!x.locks[k].mode)delete x.locks[k];for(const k of ['locks','look','banner','daily'])if(x[k]&&!Object.keys(x[k]).length)delete x[k];if(x.signups===true)delete x.signups;return x}
/* peekGo: آخر قسم دوست عليه، والمعاينة بتفتحه */
let peekGo='';
const send=()=>$('#frame').contentWindow?.postMessage({yawmyPreview:clean(draft),go:peekGo},location.origin);
addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.yawmyReady)send()});
$('#undo').onclick=()=>{draft=structuredClone(saved);dirty();draw()};
$('#publish').onclick=async()=>{const r=await api('adm_save',{p_config:clean(draft),p_seen:updated,p_note:'نشر من غرفة التحكم'});if(r.ok){saved=structuredClone(draft);updated=r.updated;dirty();toast('اتنشر. هيبان للناس أول ما يفتحوا الموقع')}else{if(r.code==='stale'){await load();draw()}toast(errT(r))}};
addEventListener('beforeunload',e=>{if(ME&&!$('#bar').hidden)e.preventDefault()});

/* حقول مربوطة بالمسودة */
const dis=()=>can(2)?'':'disabled';
const field=(path,label,attr='')=>`<label>${label}<input data-p="${path}" value="${esc(get(path)??'')}" ${attr} ${dis()}></label>`;
const pick=(path,label,opts)=>`<label>${label}<select data-p="${path}" ${dis()}>${opts.map(([v,n])=>`<option value="${v}" ${String(get(path)??'')===v?'selected':''}>${n}</option>`).join('')}</select></label>`;
const check=(path,label,def=false)=>`<label class="ck"><input type="checkbox" data-p="${path}" ${(get(path)??def)?'checked':''} ${dis()}>${label}</label>`;
function onEdit(e){const i=e.target.closest('[data-p]');if(!i)return;if(i.dataset.p.startsWith('locks.'))peekGo=i.dataset.p.split('.')[1];set(i.dataset.p,i.type==='checkbox'?i.checked:i.value.trim()===''?'':i.value);if(e.type==='change'&&i.matches('[data-redraw]'))draw()}
$('#view').addEventListener('click',e=>{const d=e.target.closest('.door');if(d&&peekGo!==d.dataset.k){peekGo=d.dataset.k;send()}});
$('#view').addEventListener('input',onEdit);$('#view').addEventListener('change',onEdit);

/* ───────── الصفحات ───────── */
const PAGES={home:'النهاردة',users:'المستخدمين',locks:'الأقسام',look:'الشكل والإعلانات',inbox:'الرسايل والتصويت',admins:'الأدمنز',health:'صحة الموقع',server:'السيرفر والحدود',log:'سجل الأدمنز'};
/* نفس تقسيمة الموقع: أقسام فوق، وصفحات كل قسم تحتها */
const SECS=[['النهاردة','i-sun',['home']],['الناس','i-user',['users','admins']],['الموقع','i-home',['locks','look']],['الكلام','i-note',['inbox']],['السيرفر','i-gear',['health','server','log']]];
const icon=i=>`<svg aria-hidden="true"><use href="#${i}"/></svg>`;
const banner=(k,say,extra='')=>`<div class="a-ttl"><div><h1>${PAGES[k]}</h1><p>${say}</p></div><div class="row">${extra}</div></div>`;
const card=(cls,color,ic,h,p,body,extra='')=>`<section class="card ${cls}" style="--a:var(--${color})"><div class="head">${icon(ic)}<div><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>${extra?`<div class="side">${extra}</div>`:''}</div>${body}</section>`;
const nums=l=>`<ul class="nums">${l.map(([n,x])=>`<li><span>${n}</span><b>${x}</b></li>`).join('')}</ul>`;
const empty=t=>`<p class="empty">${t}</p>`;
const JOKES=['الإدارة مش بالساهل: اشرب حاجة الأول','لو الزوار قليلين، ابعت اللينك لخالتك','ماتقفلش حاجة وإنت متضايق','اللي ينشر من غير ما يبص على المعاينة، يستاهل','القطة دي هي المدير الفعلي، إنت مجرد أدمن','زائر جديد! افرد وشك'];
let jk=0, dayPick=29, days=[];
const WINTER=[['','مقفولة'],['snow','تلج'],['lit','أنوار بس']];
const seasons=()=>[['rama','رمضان'],['eid','العيد'],['exam','الامتحانات'],['none','أيام عادية']].map(([k,n])=>`<button class="btn quiet" data-a="preset" data-v="${k}" ${dis()}>${n}</button>`).join('');

function leaf(today){const d=new Date(today+'T12:00'),f=o=>d.toLocaleDateString('ar-EG',o);
  return`<div class="cal"><div class="board">
  <header><svg aria-hidden="true"><defs><pattern id="kh" width="44" height="37" patternUnits="userSpaceOnUse"><g transform="translate(22 18.5)"><rect x="-11" y="-11" width="22" height="22" fill="#F5B01C"/><rect x="-11" y="-11" width="22" height="22" fill="#F5B01C" transform="rotate(45)"/><circle r="8" fill="#C41F2B"/><circle r="3" fill="#FDFEFA"/></g><path d="M0-7L7 0 0 7-7 0zM44-7L51 0 44 7 37 0zM0 30L7 37 0 44-7 37zM44 30L51 37 44 44 37 37z" fill="#8FCBC0"/></pattern></defs><rect width="100%" height="100%" fill="url(#kh)"/></svg><span>نتيجة المعلّم</span></header>
  <div class="stack"><button class="cat" data-a="cat" aria-label="القطة، دوس تقول لك كلمة"><svg viewBox="0 0 66 62" aria-hidden="true"><g class="body"><path d="M9 28L10 3 29 17z" fill="#1B1E2B"/><path d="M57 28L56 3 37 17z" fill="#1B1E2B"/><path d="M14 20l1-10 8 7zM52 20l-1-10-8 7z" fill="#D9776A"/><circle cx="55" cy="13" r="4" fill="none" stroke="#F5B01C" stroke-width="2.5"/><path d="M6 62V34q0-21 27-21t27 21v28z" fill="#1B1E2B"/><ellipse cx="22" cy="31" rx="8" ry="7.5" fill="#F9D34C"/><ellipse cx="44" cy="31" rx="8" ry="7.5" fill="#F9D34C"/><ellipse cx="22" cy="31" rx="2.6" ry="5.5" fill="#1B1E2B"/><ellipse cx="44" cy="31" rx="2.6" ry="5.5" fill="#1B1E2B"/><path d="M30 38h6l-3 3.5z" fill="#D9776A"/><path d="M4 36l9 2M3 42l10-1M62 36l-9 2M63 42l-10-1" stroke="#FDFEFA" stroke-width="1.3" stroke-linecap="round"/></g></svg></button>
  <div class="leaf top"><p class="m"><span>${f({month:'long'})}</span><span>النهاردة</span><span>${f({year:'numeric'})}</span></p><p class="dname">${f({weekday:'long'})}</p><div class="big">${f({day:'numeric'})}</div><q id="quip">دوس على القطة، عندها رأي في الإدارة</q></div></div>
  <div class="calbtns"><button class="btn" data-a="refresh">حدّث</button><a class="btn go" href="#inbox">شوف الرسايل</a></div></div></div>`}

/* المشهد: السما على ساعتك، ومكان الفلوكة = النهاردة بالنسبة لأحسن يوم */
function sail(share){const s=$('#scene');if(!s)return;s.prepend($('#boatT').content.cloneNode(true));
  const orb=s.querySelector('#orb'),boat=s.querySelector('#boat');orb.setAttribute('cx',s.dataset.p==='night'?250:380);orb.setAttribute('cy',90);
  boat.style.transform='translate(700px,350px)';requestAnimationFrame(()=>requestAnimationFrame(()=>boat.style.transform=`translate(${Math.round(700-500*share)}px,350px)`))}

function shelf(){const max=Math.max(1,...days.map(d=>d[metric])),d=days[dayPick]||days.at(-1);
  return`<div class="shelf">${days.map((x,i)=>`<button data-a="day" data-v="${i}" aria-pressed="${x===d}" aria-label="${when(x.d+'T12:00',{day:'numeric',month:'long'})}: ${ar(x[metric])}"><i style="--v:${(x[metric]/max).toFixed(2)}"></i></button>`).join('')}</div>
  <p class="pick" aria-live="polite"><span>${when(d.d+'T12:00',{weekday:'long',day:'numeric',month:'long'})}</span><span>زوار<b>${ar(d.visits)}</b></span><span>أول مرة<b>${ar(d.fresh)}</b></span><span>سجّلوا<b>${ar(d.signups)}</b></span></p>`}

const V={
async home(){const r=await api('adm_stats');if(!r.ok)return r;openCount=r.open;const u=r.users,v=r.visitors,h=r.health;days=r.days;dayPick=days.length-1;
  const hr=new Date().getHours(), sky=hr<5||hr>=19?'night':hr<8?'dawn':hr<16?'day':'sunset', hello=hr<5?'لسه صاحي يا ريّس؟':hr<12?'صباح الفل يا ريّس':hr<17?'نهارك قشطة يا معلّم':'مساء الفل يا ريّس';
  const locked=Object.keys(saved.locks||{}).length, best=Math.max(1,...days.map(d=>d.visits));
  const todo=[[r.open,'رسايل مستنية رد','inbox','mango'],[h.deleting,'حسابات مستنية المسح','users','red'],[locked,'أقسام عليها ترباس دلوقتي','locks','sky'],[saved.signups===false?1:0,'التسجيل مقفول','server','red'],[h.maintained?0:1,'الصيانة لسه ماشتغلتش','server','violet']].filter(x=>x[0]);
  return`<h1 class="sr">${PAGES.home}</h1>
  <section class="hero">${leaf(r.today)}
    <div class="scene" id="scene" data-p="${sky}">
      <div class="say"><h2>${hello}</h2><p>${v.today?`يومي عليه زحمة: ${ar(v.newToday)} وش جديد النهاردة`:'الشط هادي لسه، استنى الزباين'}</p></div>
      <div class="pct"><b class="num">${ar(v.today)}</b><span>زاروا النهاردة</span><span>وأحسن يوم ${ar(best)}</span></div>
      <button class="hail" data-a="hail">نادي على المراكبي</button>
      <div class="parts">${[['مسجلين',u.total,'users'],['سجّلوا النهاردة',u.today,'users'],['زوار من غير حساب',v.guests,'log'],['رسايل مستنية',r.open,'inbox']].map(([n,x,to])=>`<a href="#${to==='log'?'home':to}"><span>${n}</span><b>${ar(x)}</b></a>`).join('')}</div>
    </div></section>
  <div class="g">
  ${card('s5','mango','i-bell','مستنيينك يا ريّس',todo.length?'دوس على أي واحدة تروحلها':'',todo.length?`<div class="todo">${todo.map(([x,n,to,c])=>`<a href="#${to}" style="--c:var(--${c})">${n}<b>${ar(x)}</b></a>`).join('')}</div>`:empty('كله تمام. روّق بكوباية شاي بالنعناع'))}
  ${card('s7','teal','i-gear','بضغطة واحدة','بتتغير في المسودة، وماتوصلش للناس غير لما تنشر',`<div class="row">${seasons()}</div><div class="frm">${pick('look.winter','زينة الشتا',WINTER)}${check('signups','أي حد يقدر يعمل حساب',true)}</div>`)}
  ${card('s12','sky','i-flag','رف آخر ٣٠ يوم','دوس على أي يوم',`<div id="shelf">${shelf()}</div>`,`<div class="seg">${[['visits','الزوار'],['fresh','أول مرة'],['signups','اللي سجّلوا']].map(([k,n])=>`<button class="btn" data-a="metric" data-v="${k}" aria-pressed="${k===metric}">${n}</button>`).join('')}</div>`)}
  ${card('s7','violet','i-heart','رحلة الزبون','من أول ما يعدّي لحد ما يبقى من أهل البيت',`<ul class="funnel">${[['عدّى على يومي',v.total],['دخل بحساب',v.members],['رجع بعد أسبوع أو أكتر',v.returned]].map(([n,x])=>`<li><span>${n}</span><span><i style="--v:${v.total?x/v.total:0}"></i></span><b>${ar(x)}</b></li>`).join('')}</ul>`)}
  ${card('s5','coral','i-user','الناس دي جاية منين','الزائر بيتعد بالجهاز، وأجهزة الأدمنز لأ',nums([['سجّلوا آخر ٧ أيام',ar(u.week)],['سجّلوا آخر ٣٠ يوم',ar(u.month)],['فتحوا الأسبوع ده',ar(u.active)],['أجهزة زارت',ar(v.total)],['شبكات (IP)',ar(v.nets)],['من موبايل',ar(v.mobile)]]))}
  </div>`},

async users(){const r=await api('adm_users',{p_q:uq,p_offset:uoff,p_limit:30});if(!r.ok)return r;
  return banner('users','الناس اللي شرّفونا. بتشوف بيانات الحساب بس، مش اللي كتبوه جواه',`<button class="btn quiet" data-a="csvUsers">نزّلهم Excel</button>`)+
  card('','sky','i-user',`${ar(r.total)} حساب`,'',`<form class="row" data-f="search"><input name="q" value="${esc(uq)}" placeholder="دوّر بالاسم أو الإيميل" style="flex:1;width:auto" aria-label="دوّر"><button class="btn go">دوّر</button></form>
  <div class="scroll"><table><thead><tr><th>مين</th><th>سجّل</th><th>آخر ظهور</th><th>أجهزة</th><th>المساحة</th><th>الحالة</th>${can(3)?'<th></th>':''}</tr></thead><tbody>${r.items.map(x=>`<tr><td><div class="who"><span class="face" aria-hidden="true">${esc([...(x.name||x.email)][0])}</span><span><b>${esc(x.name||'من غير اسم')}</b><br><small dir="ltr">${esc(x.email)}</small></span></div></td><td>${when(x.joined)}</td><td>${when(x.seen)}</td><td>${ar(x.devices)}</td><td>${size(x.data+x.media)}</td><td>${x.deleteAt?`<span class="tag bad">هيتمسح ${when(x.deleteAt,{day:'numeric',month:'long'})}</span>`:x.blocked?'<span class="tag bad">موقوف</span>':x.confirmed?'<span class="tag">شغال</span>':'<span class="tag">ماأكدش</span>'}</td>${can(3)?`<td><div class="row">${x.deleteAt?`<button class="btn quiet" data-a="undelete" data-id="${x.id}">الغي المسح</button>`:`<button class="btn quiet" data-a="block" data-id="${x.id}" data-on="${x.blocked?'':'1'}">${x.blocked?'شغّله':'وقّفه'}</button><button class="btn quiet bad" data-a="del" data-id="${x.id}" data-e="${esc(x.email)}">امسح</button>`}</div></td>`:''}</tr>`).join('')||'<tr><td colspan="7">دوّرنا تحت السرير ومالقيناش حد بالبحث ده.</td></tr>'}</tbody></table></div>
  <div class="row">${uoff?'<button class="btn quiet" data-a="page" data-v="-30">اللي قبلهم</button>':''}${uoff+30<r.total?'<button class="btn quiet" data-a="page" data-v="30">اللي بعدهم</button>':''}</div>`)},

async locks(){const LM=[['','مفتوح'],['locked','مقفول'],['soon','قريب'],['hidden','مستخبي']], AIC={'اليوم':['i-sun','mango'],'الصحة':['i-heart','coral'],'البيت':['i-home','teal'],'ملاحظات':['i-note','sky']};
  return banner('locks','الترباس في إيدك. القفل مابيمسحش بيانات حد')+MODS.map(([g,l])=>card('',(AIC[g]||['','teal'])[1],(AIC[g]||['i-home'])[0],g,'',`<div class="doors">${l.map(([k,n])=>{const m=get(`locks.${k}.mode`)||'',opts=k==='rama'?[...LM,['season','في موسمه']]:LM;
    return`<div class="door" data-k="${k}" data-m="${m}"><h3>${n}<span>${{'':'فاتح',locked:'متربس',soon:'قريب',hidden:'مستخبي',season:'مستني الهلال'}[m]}</span></h3><div class="opts" role="radiogroup" aria-label="حالة ${n}">${opts.map(([v,t])=>`<label><input type="radio" name="m-${k}" data-p="locks.${k}.mode" data-redraw value="${v}" ${m===v?'checked':''} ${dis()}><span>${t}</span></label>`).join('')}</div>${m&&m!=='hidden'?`<input data-p="locks.${k}.msg" value="${esc(get(`locks.${k}.msg`))}" maxlength="120" placeholder="رسالتك للناس (اختياري)" aria-label="رسالة ${n}" ${dis()}>`:''}${m==='soon'?`<input type="date" data-p="locks.${k}.until" value="${esc(get(`locks.${k}.until`))}" aria-label="تاريخ فتح ${n}" ${dis()}>`:m==='season'?`<input type="number" min="0" max="120" data-p="locks.${k}.before" value="${esc(get(`locks.${k}.before`))}" placeholder="قبل رمضان بكام يوم" aria-label="يفتح قبل رمضان بكام يوم" ${dis()}>`:''}</div>`}).join('')}</div>`)).join('')},

async look(){const ac=[['','من غير','var(--shish)'],['hib','كركديه','#C52C61'],['nil','نيلي','#3F66DE'],['mint','نعناعي','#35C493'],['vio','بنفسجي','#7F52DC']];
  return banner('look','البّس يومي على الموسم، وبص على المعاينة قبل ما تنشر')+
  card('','mango','i-sun','مواسم جاهزة','بيملا الإعدادات اللي تحت',`<div class="row">${seasons()}</div>`)+
  card('','plum','i-ppal','اللون والزينة','اللي غيّر من إعداداته بيفضل على اختياره',`<div class="paint">${ac.map(([v,n,c])=>`<label><input type="radio" name="accent" data-p="look.accent" value="${v}" ${(get('look.accent')||'')===v?'checked':''} ${dis()}><span style="--c:${c}"><i></i>${n}</span></label>`).join('')}</div><div class="frm">${pick('look.theme','ليل ولا نهار',[['','زي ما هو'],['night','ليل'],['day','نهار'],['auto','زي جهاز الشخص']])}${pick('look.winter','زينة الشتا',WINTER)}</div>`)+
  card('','coral','i-bell','إعلان فوق الصفحة','المنادي بتاع الحتة',`${check('banner.on','الإعلان ظاهر')}${field('banner.text','الكلام','maxlength="200" placeholder="يا أهل الحتة..."')}<div class="frm">${pick('banner.tone','نوعه',[['','خبر'],['warn','تنبيه'],['party','مناسبة']])}${field('banner.from','من يوم','type="date"')}${field('banner.to','لحد يوم','type="date"')}</div>`)+
  card('','teal','i-note','رسالة اليوم','بتظهر على ورقة النتيجة بدل المثل',field('daily.text','الرسالة','maxlength="160" placeholder="اكتب حاجة تفتح النفس"'))},

async inbox(){const[f,p]=await Promise.all([api('adm_feedback'),api('adm_polls')]);if(!f.ok)return f;if(!p.ok)return p;openCount=f.items.filter(x=>!x.done).length;
  return banner('inbox','صندوق الشكاوى، ومعاه ميكروفون تسأل بيه الناس')+
  card('','mango','i-bug','البلاغات',openCount?`${ar(openCount)} لسه مستنيين`:'',f.items.map(x=>`<div class="inner"><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(x.body)}</p><small>${x.email?esc(x.email):'زائر من غير حساب'}، ${when(x.at)} ${x.done?'<span class="tag">خلص</span>':''}</small>${x.reply?`<p><b>ردك:</b> ${esc(x.reply)}</p>`:''}${can(2)?`<div class="row"><button class="btn go" data-a="reply" data-id="${x.id}">رد</button>${x.done?'':`<button class="btn quiet" data-a="done" data-id="${x.id}">علّم إنه خلص</button>`}</div>`:''}</div>`).join('')||empty('محدش بيشتكي. يا إما الموقع زي الفل، يا إما لسه محدش لقى الزرار'))+
  card('','violet','i-flag','اسأل الناس','السؤال بيظهر فوق في الموقع',`${can(2)?`<form data-f="poll" class="inner"><label>السؤال<input name="q" required maxlength="200" placeholder="عايزين نضيف إيه؟"></label><label>الاختيارات، كل واحد في سطر (من ٢ لـ٦)<textarea name="o" required></textarea></label><button class="btn go">انشر السؤال</button></form>`:''}
  ${p.items.map(x=>{const all=x.votes.reduce((a,b)=>a+b,0);return`<div class="inner"><div class="row"><h3 style="flex:1">${esc(x.question)}</h3><span class="tag">${x.open?'مفتوح':'مقفول'}</span>${x.open&&can(2)?`<button class="btn quiet" data-a="closePoll" data-id="${x.id}">اقفله</button>`:''}</div><ul class="funnel">${x.options.map((o,i)=>`<li><span>${esc(o)}</span><span><i style="--v:${all?x.votes[i]/all:0}"></i></span><b>${ar(x.votes[i])}</b></li>`).join('')}</ul></div>`}).join('')}`)},

async admins(){const r=await api('adm_admins');if(!r.ok)return r;
  return banner('admins','صحابك في الإدارة. اختار بعقل',can(3)?'<button class="btn go" data-a="addAdmin">ضيف أدمن</button>':'')+card('','teal','i-user','المعلّمين',`«يعدّل الموقع» يعني الأقسام والشكل والرسايل. الحسابات والأدمنز والحدود ليك إنت بس`,`<div class="scroll"><table><thead><tr><th>الأدمن</th><th>صلاحيته</th><th>آخر دخول</th><th></th></tr></thead><tbody>${r.items.map(x=>`<tr><td><div class="who"><span class="face" aria-hidden="true">${esc([...(x.name||x.email)][0])}</span><span><b>${esc(x.name||'')}</b><br><small dir="ltr">${esc(x.email)}</small></span></div></td><td><span class="tag">${{owner:'صاحب الموقع',manager:'يشوف ويعدّل',viewer:'يشوف بس'}[x.role]}</span></td><td>${when(x.seen)}</td><td>${can(3)&&x.role!=='owner'?`<button class="btn quiet bad" data-a="rmAdmin" data-id="${x.id}" data-e="${esc(x.email)}">شيله</button>`:''}</td></tr>`).join('')}</tbody></table></div>`)+card('','mango','i-plock','باسوردك','مفتاح المحل',`<div><button class="btn quiet" data-a="myPass">غيّر الباسورد</button></div>`)},

async server(){const r=await api('adm_stats');if(!r.ok)return r;const h=r.health,mb=b=>b==null?'':+(b/1048576).toFixed(2),ro=can(3)?'':'disabled';
  return banner('server','الكرار: كل حاجة متخزنة فين وقد إيه',`<button class="btn quiet" data-a="csvDays">نزّل الأرقام Excel</button>`)+
  card('','sky','i-pbox','المساحة والصيانة','',nums([['بيانات الناس',size(h.data)],['صور وتسجيلات',size(h.media)],['حجم قاعدة البيانات',size(h.database)],['ملفات مستنية تتمسح',ar(h.filesWaiting)],['حسابات مستنية المسح',ar(h.deleting)],['موقوفين',ar(r.users.blocked)],['آخر صيانة',h.maintained?when(h.maintained,{day:'numeric',month:'long',hour:'numeric'}):'ماشتغلتش']]))+
  card('','teal','i-user','باب التسجيل','اللي عنده حساب بيدخل عادي في الحالتين',check('signups','أي حد يقدر يعمل حساب جديد',true))+
  card('','mango','i-gear','حدود كل حساب','الأرقام دي إنت اللي بتحطها',`<form data-f="limits" class="inner"><div class="frm"><label>البيانات (ميجا)<input name="data" type="number" step="any" min="0.01" required value="${mb(limits.data)}" ${ro}></label><label>الصور والتسجيلات (ميجا)<input name="media" type="number" step="any" min="0.01" value="${mb(limits.media)}" placeholder="فاضي: الرفع مقفول" ${ro}></label><label>عدد الأجهزة<input name="devices" type="number" min="1" max="1000" required value="${limits.devices}" ${ro}></label></div>${can(3)?'<button class="btn go">احفظ الحدود</button>':''}</form>`)},

async health(){const r=await api('adm_health',{p_hours:hl.hours});if(!r.ok)return r;hl.data=r;
  return banner('health','نبض يومي: بيتحدّث لوحده كل ٢٠ ثانية. أرقام بس، من غير أي حاجة عن الناس',`<span class="live"><i></i>مباشر</span><div class="seg">${[[24,'آخر يوم'],[168,'آخر أسبوع']].map(([v,n])=>`<button class="btn" data-a="hlHours" data-v="${v}" aria-pressed="${hl.hours===v}">${n}</button>`).join('')}</div>`)+
  `<p class="hl-state" id="hlState" role="status"></p>
  <div class="hl-tiles">${HL.map(([k,n,c])=>`<button class="hl-tile" data-a="hlPick" data-v="${k}" style="--c:var(--${c})" aria-pressed="${hl.pick===k}"><span>${n}</span><b data-num="${k}">٠</b><small data-sub="${k}"></small><svg viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><path data-spark="${k}"/></svg></button>`).join('')}</div>`+
  card('hl-big','sky','i-pbox','<span id="hlTitle"></span>','دوس على أي عمود',`<div class="hl-bars" id="hlBars">${r.series.map((x,i)=>`<button data-a="hlSlot" data-v="${i}"><i></i><em></em></button>`).join('')}</div><p class="pick" id="hlPickT" aria-live="polite"></p>`)+
  card('','teal','i-gear','أبطأ العمليات','الوقت اللي ٩٥٪ من الطلبات خلصت قبله','<ul class="hl-ops" id="hlOps"></ul>')+
  card('','coral','i-bug','أخطاء حصلت عند الناس','رسالة الغلط ومكانه في الكود. الكلام العربي والإيميلات بتتشال قبل ما تتخزن','<ul class="hl-errs" id="hlErrs"></ul>')},

async log(){const r=await api('adm_log');if(!r.ok)return r;const A={block:'وقّف حساب',unblock:'شغّل حساب',delete:'طلب مسح حساب',undelete:'لغى المسح',admin_add:'ضاف أدمن',admin_remove:'شال أدمن',settings:'نشر الإعدادات',limits:'غيّر الحدود',feedback:'رد على بلاغ',poll_new:'سأل سؤال',poll_close:'قفل سؤال',export:'نزّل ملف'};
  return banner('log','مين عمل إيه وإمتى. ولا حاجة بتستخبى')+card('','violet','i-note','الدفتر','',`<div class="scroll"><table><thead><tr><th>إمتى</th><th>مين</th><th>عمل إيه</th><th>تفاصيل</th></tr></thead><tbody>${r.items.map(x=>`<tr><td>${when(x.at,{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</td><td dir="ltr">${esc(x.who)}</td><td><span class="tag">${A[x.action]||esc(x.action)}</span></td><td>${esc(x.detail)}</td></tr>`).join('')||'<tr><td colspan="4">الدفتر لسه أبيض.</td></tr>'}</tbody></table></div>`)}
};

/* ───────── صحة الموقع ───────── */
const hl={hours:24,pick:'n',slot:-1,data:null,shown:{}};
const HL=[['n','الطلبات','sky'],['errors','أخطاء السيرفر','red'],['p95','سرعة الرد','teal'],['client','أخطاء المتصفحات','coral']];
const OPN={site:'فتح الموقع',pull:'تنزيل البيانات',push:'حفظ البيانات',hello:'تعريف الجهاز',login:'دخول',signup:'حساب جديد',confirm:'تأكيد الإيميل',me:'بيانات الحساب',logout:'خروج',logout_all:'خروج من الكل',devices:'الأجهزة',password:'تغيير الباسورد',reset:'باسورد جديد',forgot:'نسيت الباسورد',resend:'إعادة الكود',feedback:'بلاغ',vote:'تصويت',media_up:'رفع صورة',media_get:'تنزيل صورة',media_used:'تنضيف الصور',agree:'الموافقة',restore_day:'استرجاع يوم',revoke_device:'إخراج جهاز',ask_delete:'طلب مسح',cancel_delete:'إلغاء المسح',maintain:'الصيانة'};
const dur=ms=>!ms?'—':ms>30000?'أكتر من ٣٠ ثانية':ms>=1000?`${ar(ms/1000)} ثانية`:`${ar(ms)} م.ث`;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function count(el,to,fmt){const from=+el.dataset.at||0,t0=performance.now();el.dataset.at=to;if(calm()||from===to)return el.textContent=fmt(to);
  const step=t=>{const k=Math.min(1,(t-t0)/600);el.textContent=fmt(Math.round(from+(to-from)*(1-(1-k)**3)));if(k<1&&+el.dataset.at===to)requestAnimationFrame(step)};requestAnimationFrame(step)}
function hlPaint(){const r=hl.data;if(!r||!$('#hlBars'))return;const s=r.series,rate=r.total.n?r.total.errors/r.total.n:0;
  const delta=(a,b)=>!b?'مفيش فترة قبلها نقارن بيها':a===b?'زي الفترة اللي قبلها':`${a>b?'زاد':'قلّ'} ${ar(Math.round(Math.abs(a-b)/b*100))}٪ عن اللي قبلها`;
  const val={n:r.total.n,errors:r.total.errors,p95:r.p95,client:r.clientTotal},sub={n:delta(r.total.n,r.before.n),errors:r.total.n?`${ar(+(rate*100).toFixed(1))}٪ من الطلبات`:'مفيش طلبات',p95:'٩٥٪ من الطلبات أسرع',client:r.client.length?`${ar(r.client.length)} نوع`:'مفيش ولا غلطة'};
  for(const[k]of HL){count($(`[data-num=${k}]`),val[k],k==='p95'?dur:ar);$(`[data-sub=${k}]`).textContent=sub[k];
    const pts=k==='client'?[]:s.map(x=>x[k]),max=Math.max(1,...pts);$(`[data-spark=${k}]`).setAttribute('d',pts.map((v,i)=>`${i?'L':'M'}${(100-i/(pts.length-1)*100).toFixed(1)} ${(26-v/max*24).toFixed(1)}`).join(''))}
  const bad=rate>.05||r.p95>3000, meh=rate>.01||r.p95>1200||r.client.length;
  const st=$('#hlState');st.dataset.s=bad?'bad':meh?'meh':r.total.n?'ok':'none';st.textContent=bad?'فيه مشكلة: السيرفر بيقع أو بطيء':meh?'شغال، بس فيه حاجات تتبص عليها':r.total.n?'كله تمام، الموقع شغال زي الفل':'لسه مفيش طلبات في الفترة دي';
  const k=hl.pick==='client'?'n':hl.pick,max=Math.max(1,...s.map(x=>x[k])),i=hl.slot<0||hl.slot>=s.length?s.length-1:hl.slot;
  $('#hlTitle').textContent={n:'الطلبات',errors:'أخطاء السيرفر',p95:'سرعة الرد'}[k]+(hl.hours===24?' كل ساعة':' كل ٦ ساعات');
  const name=x=>new Date(x.t).toLocaleString('ar-EG',{weekday:'long',hour:'numeric'}),show=x=>k==='p95'?dur(x[k]):ar(x[k]);
  const bars=$('#hlBars');bars.style.setProperty('--c',`var(--${HL.find(h=>h[0]===k)[2]})`);
  [...bars.children].forEach((b,j)=>{b.style.setProperty('--v',s[j][k]/max);b.style.setProperty('--e',k==='n'&&s[j].n?s[j].errors/s[j].n:0);b.setAttribute('aria-pressed',j===i);b.setAttribute('aria-label',`${name(s[j])}: ${show(s[j])}`)});
  $('#hlPickT').innerHTML=`<span>${name(s[i])}</span><span>طلبات<b>${ar(s[i].n)}</b></span><span>أخطاء<b>${ar(s[i].errors)}</b></span><span>سرعة<b>${dur(s[i].p95)}</b></span>`;
  const slow=Math.max(1,...r.ops.map(o=>o.p95));
  $('#hlOps').innerHTML=r.ops.map(o=>`<li><span>${esc(OPN[o.op]||o.op)}<small>${ar(o.n)} طلب${o.errors?`، ${ar(o.errors)} فشلوا`:''}</small></span><span class="bar"><i style="--v:${o.p95/slow}"></i></span><b>${dur(o.p95)}</b></li>`).join('')||`<li class="empty">لسه مفيش طلبات.</li>`;
  $('#hlErrs').innerHTML=r.client.map(e=>`<li><code dir="ltr">${esc(e.msg)}</code><small>${e.mobile?'موبايل':'كمبيوتر'}${e.place?` · <span dir="ltr">${esc(e.place)}</span>`:''} · آخر مرة ${new Date(e.last).toLocaleString('ar-EG',{weekday:'long',hour:'numeric',minute:'2-digit'})}</small><b>${ar(e.n)}×</b></li>`).join('')||`<li class="empty">محدش وقع عنده حاجة. الله ينوّر.</li>`}
setInterval(async()=>{if(!ME||document.hidden||location.hash!=='#health'||!$('#hlBars'))return;const h=hl.hours,r=await api('adm_health',{p_hours:h});if(r.code==='auth')return showGate();if(r.ok&&h===hl.hours&&r.series.length===$('#hlBars')?.children.length){hl.data=r;hlPaint()}},20000);

/* ───────── الرسم ───────── */
let turn=0;
function nav(page){const sec=SECS.find(s=>s[2].includes(page));
  $('#nav').innerHTML=SECS.map(([n,i,l])=>`<a href="#${l[0]}" ${l===sec[2]?'aria-current="page"':''}>${icon(i)}${n}${l[0]==='inbox'&&openCount?`<i class="badge">${ar(openCount)}</i>`:''}</a>`).join('');
  $('#subL').innerHTML=sec[2].map(k=>`<a href="#${k}" ${k===page?'aria-current="page"':''}>${PAGES[k]}</a>`).join('')}
async function draw(){if(!ME)return;const p=location.hash.slice(1),page=V[p]?p:'home',n=++turn;nav(page);
  const peek=page==='locks'||page==='look';$('#peek').hidden=!peek;if(peek&&!$('#frame').src)$('#frame').src='index.html?preview';
  const y=scrollY,html=await V[page]();if(n!==turn)return;
  if(typeof html!=='string'){if(html.code==='auth'||html.code==='admin')return showGate();$('#view').innerHTML=`<p class="err">${errT(html)}</p>`;return}
  const a=document.activeElement,keep=a?.dataset?.p&&`[data-p="${a.dataset.p}"]`+(a.type==='radio'?`[value="${a.value}"]`:'');
  $('#view').innerHTML=html;if(page==='health')hlPaint();if(page==='home')sail(Math.min(1,days.at(-1).visits/Math.max(1,...days.map(d=>d.visits))));
  if(keep)$(keep)?.focus({preventScroll:true});scrollTo(0,y);nav(page)}
addEventListener('hashchange',()=>{scrollTo(0,0);draw()});
/* ملف CSV يفتح في Excel. أي خانة بتبدأ بعلامة معادلة بتتحول لنص */
function csv(name,rows){const cell=v=>{let s=String(v??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return`"${s.replace(/"/g,'""')}"`};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);api('adm_exported',{p_what:name})}

const PRESET={rama:{look:{accent:'vio'},banner:{on:true,tone:'party',text:'رمضان كريم'}},eid:{look:{accent:'hib',winter:'lit'},banner:{on:true,tone:'party',text:'كل سنة وإنتم طيبين'}},exam:{look:{accent:'nil'},banner:{on:true,tone:'info',text:'ربنا يوفقكم في الامتحانات'}},none:{look:{},banner:{}}};
const DO={
  hlHours:b=>{hl.hours=+b.dataset.v;hl.slot=-1;draw()},
  hlPick:b=>{hl.pick=b.dataset.v;document.querySelectorAll('[data-a=hlPick]').forEach(x=>x.setAttribute('aria-pressed',x===b));if(hl.pick==='client')$('#hlErrs').scrollIntoView({behavior:calm()?'auto':'smooth',block:'center'});hlPaint()},
  hlSlot:b=>{hl.slot=+b.dataset.v;hlPaint()},
  metric:b=>{metric=b.dataset.v;document.querySelectorAll('[data-a=metric]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#shelf').innerHTML=shelf()},
  day:b=>{dayPick=+b.dataset.v;$('#shelf').innerHTML=shelf()},
  cat:()=>{$('#quip').textContent=JOKES[jk++%JOKES.length];if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.cat .body').animate([{transform:'none'},{transform:'translateY(-13px)'},{transform:'none'}],{duration:600})},
  hail:()=>toast(['المراكبي: الزوار جايين على مهلهم يا ريّس','المراكبي: انشر اللينك وأنا أعدّيهم','المراكبي: الجو حلو والشط رايق'][jk++%3]),
  refresh:()=>draw(), page:b=>{uoff=Math.max(0,uoff+ +b.dataset.v);draw()},
  block:b=>act('adm_user_block',{p_id:b.dataset.id,p_on:!!b.dataset.on},b.dataset.on?'الحساب اتوقف':'الحساب رجع'),
  del:b=>ask({h:'امسح الحساب',p:`${b.dataset.e} هيتوقف دلوقتي ويتمسح هو وكل بياناته بعد ٧ أيام. تقدر تلغي قبلها.`,body:PASSF,btn:'امسحه',ok:async v=>{const r=await api('adm_user_delete',{p_id:b.dataset.id,p_on:true,password:v.password});if(!r.ok)return errT(r);draw()}}),
  undelete:b=>ask({h:'الغي المسح',body:PASSF,btn:'رجّع الحساب',ok:async v=>{const r=await api('adm_user_delete',{p_id:b.dataset.id,p_on:false,password:v.password});if(!r.ok)return errT(r);draw()}}),
  addAdmin:()=>ask({h:'ضيف أدمن',p:'لو الإيميل ده ليه حساب على يومي، هيبقى أدمن ويدخل بالباسورد بتاعه.',btn:'ضيفه',body:`<label>الاسم<input name="name" maxlength="60"></label><label>الإيميل<input name="email" type="email" required></label><label>باسورد ليه (للحساب الجديد)<input name="next" type="password" autocomplete="new-password" maxlength="72" placeholder="جملة من ١٥ حرف أو أكتر"></label><label>صلاحيته<select name="role"><option value="viewer">يشوف بس</option><option value="manager">يشوف ويعدّل الموقع</option></select></label>${PASSF}`,ok:async v=>{const r=await api('adm_add',v);if(!r.ok)return errT(r);toast(r.created?'اتضاف. ابعتله الإيميل والباسورد بنفسك':'بقى أدمن، ويدخل بالباسورد بتاعه');draw()}}),
  rmAdmin:b=>ask({h:'شيل الأدمن',p:`${b.dataset.e} مش هيقدر يفتح غرفة التحكم تاني.`,body:PASSF,btn:'شيله',ok:async v=>{const r=await api('adm_remove_admin',{p_id:b.dataset.id,password:v.password});if(!r.ok)return errT(r);draw()}}),
  myPass:()=>ask({h:'غيّر الباسورد',btn:'غيّره',body:'<label>الحالي<input name="password" type="password" autocomplete="current-password" required></label><label>الجديد<input name="next" type="password" autocomplete="new-password" required maxlength="72"></label>',ok:async v=>{const r=await api('password',v);if(!r.ok)return errT(r);toast('الباسورد اتغير')}}),
  reply:b=>ask({h:'رد على البلاغ',p:'هيظهر لصاحب البلاغ فوق في الموقع.',body:'<label>ردك<textarea name="reply" required maxlength="1000"></textarea></label>',btn:'ابعت',ok:async v=>{const r=await api('adm_feedback_set',{p_id:+b.dataset.id,p_reply:v.reply,p_done:true});if(!r.ok)return errT(r);draw()}}),
  done:b=>act('adm_feedback_set',{p_id:+b.dataset.id,p_done:true},'اتعلّم'),
  closePoll:b=>act('adm_poll_close',{p_id:+b.dataset.id},'السؤال اتقفل'),
  preset:b=>{const p=PRESET[b.dataset.v];draft.look=structuredClone(p.look);draft.banner=structuredClone(p.banner);if(b.dataset.v==='none')delete draft.daily;dirty();draw()},
  csvUsers:async()=>{const all=[];for(let o=0;;o+=1000){const r=await api('adm_users',{p_q:uq,p_offset:o,p_limit:1000});if(!r.ok)return toast(errT(r));all.push(...r.items);if(all.length>=r.total||!r.items.length)break}
    csv('yawmy-users.csv',[['الاسم','الإيميل','سجّل','آخر ظهور','أجهزة','المساحة بالبايت','موقوف'],...all.map(x=>[x.name,x.email,x.joined,x.seen,x.devices,x.data+x.media,x.blocked?'آه':'لأ'])])},
  csvDays:async()=>{const r=await api('adm_stats');if(!r.ok)return toast(errT(r));csv('yawmy-days.csv',[['اليوم','الزوار','أول مرة','سجّلوا'],...r.days.map(d=>[d.d,d.visits,d.fresh,d.signups])])}
};
$('#view').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)DO[b.dataset.a](b)});
$('#view').addEventListener('submit',e=>{e.preventDefault();const k=e.target.dataset.f,v=Object.fromEntries(new FormData(e.target));
  if(k==='search'){uq=v.q.trim();uoff=0;draw()}
  if(k==='poll')act('adm_poll_new',{p_question:v.q,p_options:v.o.split('\n').map(x=>x.trim()).filter(Boolean)},'السؤال اتنشر');
  if(k==='limits'){const b=x=>Math.round(+x*1048576);api('adm_limits',{p_data:b(v.data),p_media:v.media===''?null:b(v.media),p_devices:+v.devices}).then(async r=>{toast(r.ok?'الحدود اتحفظت':errT(r));if(r.ok){const s=await api('adm_settings');if(s.ok)limits=s.limits;draw()}})}});
enter();
