/* ═════════ إعدادات صاحب الموقع ═════════
   من غير بوابة (/api) مفيش أي حاجة من دي. معاها: الإعلان، وقفل الأقسام، والبلاغات، والتصويت، وعدّ الزيارة.
   القفل هنا شكل بس: بيانات القسم على جهاز صاحبها وبتفضل زي ما هي */
const SITE_PREVIEW=/[?&]preview\b/.test(location.search)&&window.parent!==window;
let siteExtra={poll:null,replies:[]}, siteLive=false, siteAdmin='';

document.querySelector('header.hd').insertAdjacentHTML('beforebegin','<div id="siteBar" hidden></div>');
document.querySelector('main').insertAdjacentHTML('afterbegin',`<section id="siteLock" hidden><svg aria-hidden="true"><use href="#i-plock"/></svg><h2></h2><p></p><a class="btn solid" href="#today">ارجع للنهاردة</a></section>`);

const siteUntil=l=>l.mode==='soon'&&l.until?`بيفتح ${fmt(dk(l.until),{weekday:'long',day:'numeric',month:'long'})}`:'';
const siteSay2=l=>l.msg||siteUntil(l)||(l.mode==='soon'?'قريب':l.mode==='season'?'بيفتح في موسمه':'مقفول دلوقتي');

function siteCards(){
  for(const m of MODL){const l=siteLock(m.k);for(const c of m.c){const e=CEL[c];if(!e)continue;const on=!!l&&l.mode!=='hidden';
    if(on)e.dataset.slk=siteSay2(l)+(l.msg&&siteUntil(l)?` · ${siteUntil(l)}`:'');else delete e.dataset.slk;
    if(e.inert!==on)e.inert=on}}
  const m=modOfPage(V),l=m&&siteLock(m.k),P=$('#siteLock');P.hidden=!l;document.body.classList.toggle('slkp',!!l);
  if(l){P.querySelector('h2').textContent=m.n;P.querySelector('p').textContent=l.mode==='hidden'?'القسم ده مش متاح دلوقتي':siteSay2(l)+(l.msg&&siteUntil(l)?`، ${siteUntil(l)}`:'')}}
DRAW.push(siteCards);

function siteBar(){const B=$('#siteBar'),R=[],b=SITE.banner,t=key(noon()),seen=siteBox.seen();
  const row=(id,tone,text,btn)=>`<div class="sbr" data-tone="${tone}"><p>${esc(text)}</p>${btn?`<button class="btn quiet" data-sb="${id}">${btn}</button>`:''}<button class="sbx" data-sx="${esc(id+'|'+text)}" aria-label="اقفل">✕</button></div>`;
  const show=(id,text)=>!seen.includes(id+'|'+text);
  if(b?.on&&b.text&&(!b.from||t>=b.from)&&(!b.to||t<=b.to)&&show('ban',b.text))R.push(row('ban',['info','warn','party'].includes(b.tone)?b.tone:'info',b.text));
  const p=siteExtra.poll;if(p&&!p.voted&&show('poll',p.question))R.push(row('poll','info',p.question,'جاوب'));
  const r=siteExtra.replies?.[0];if(r&&show('rep',r.reply))R.push(row('rep','party',r.reply,'بلاغك'));
  B.innerHTML=R.join('');B.hidden=!R.length}
$('#siteBar').onclick=e=>{const x=e.target.closest('[data-sx]');if(x){siteBox.see(x.dataset.sx);return siteBar()}
  const k=e.target.closest('[data-sb]')?.dataset.sb;
  if(k==='rep'){const r=siteExtra.replies[0];sheet({i:'i-bug',h:'رد على بلاغك',note:`كتبت: ${r.body}\n\nالرد: ${r.reply}`,btn:'تمام',f:[],ok(){siteBox.see('rep|'+r.reply);siteBar()}})}
  if(k==='poll'){const p=siteExtra.poll;sheet({i:'i-chart',h:p.question,btn:'ابعت صوتي',f:[{k:'c',l:'اختار',t:'seg',v:'',o:p.options.map((o,i)=>[i,esc(o)])}],
    async ok(){const c=$('#shB input:checked');if(!c)return'اختار إجابة';const r=await acApi('vote',{v:siteBox.vid(),poll:p.id,choice:+c.value});if(!r.ok)return acErr(r);p.voted=true;siteBar();toast('صوتك وصل')}})}};

function siteBugs(){document.querySelectorAll('[data-bug]').forEach(b=>b.onclick=()=>sheet({i:'i-bug',h:'بلّغ عن مشكلة',note:'بيوصل لصاحب يومي، ولو رد هتلاقي الرد فوق في الصفحة.',btn:'ابعت',
  f:[{k:'x',l:'إيه اللي حصل؟',t:'area',p:'دوست على كذا، وكان المفروض يحصل كذا',req:'اكتب المشكلة'}],
  async ok(v){const r=await acApi('feedback',{v:siteBox.vid(),text:v.x.slice(0,1000)});if(!r.ok)return r.code==='slow'?'بعت كتير النهاردة، كمّل بكرة':acErr(r);toast('وصلت، شكرًا')}}))}

/* إعدادات جديدة: بنعيد رسم الصفحة كلها */
function siteApply(c){SITE=c&&typeof c==='object'?c:{};siteBar();go();paint();wnPaint()}

/* المعاينة: يفتح القسم اللي صاحب الموقع دايس عليه. scrollTo مش scrollIntoView عشان صفحة غرفة التحكم ماتتحركش */
let siteAt='';
function siteShow(k){const m=MODL.find(x=>x.k===k);if(!m)return;const c=CEL[m.c[0]],p=m.p[0]||c?.dataset.in.split(' ')[0];if(!p)return;
  if(siteAt!==k){siteAt=k;if(V!==p)location.hash=p}
  setTimeout(()=>scrollTo(0,!m.p[0]&&c?c.getBoundingClientRect().top+scrollY-140:0),120)}

/* الموقع المفتوح بيسأل عن الجديد كل دقيقة، وأول ما ترجعله. مش وهو بيكتب أو فاتح نافذة */
function siteWatch(v){const pull=()=>{if(document.hidden||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select'))return;
    fetch('/api/site',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({v,count:false})}).then(r=>r.ok?r.json():null).then(r=>{
      if(!r?.ok)return;siteExtra={poll:r.poll,replies:r.replies};const was=JSON.stringify(SITE);siteBox.set(r.config);if(JSON.stringify(r.config)!==was)siteApply(r.config);else siteBar()}).catch(()=>{})};
  setInterval(pull,60000);document.addEventListener('visibilitychange',pull)}

/* أخطاء المتصفح بتروح لصفحة صحة الموقع: نص الغلط ومكانه في الكود بس، بحد ٥ في المرة */
function siteErrors(){const seen=new Set();const send=(msg,at)=>{msg=String(msg||'').slice(0,300);if(!msg||seen.has(msg)||seen.size>=5)return;seen.add(msg);
    fetch('/api/error',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({msg,at,m:/Mobi|Android/i.test(navigator.userAgent)})}).catch(()=>{})};
  addEventListener('error',e=>send(e.message,e.filename?`${e.filename.split('/').pop().split('?')[0]||'index'}:${e.lineno}:${e.colno}`:''));
  addEventListener('unhandledrejection',e=>send(e.reason?.message||e.reason,'promise'))}

function siteBoot(){
  if(SITE_PREVIEW){addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.yawmyPreview){siteApply(e.data.yawmyPreview);if(e.data.go)siteShow(e.data.go)}});siteBar();parent.postMessage({yawmyReady:1},location.origin);return}
  if(!/^https?:/.test(location.protocol))return;
  siteBar();const v=siteBox.vid();
  fetch('/api/site',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({v,count:!siteBox.own(),m:/Mobi|Android/i.test(navigator.userAgent)})}).then(r=>r.ok?r.json():null).then(async r=>{
    if(!r?.ok)return;siteLive=true;siteErrors();siteBox.keep(v);const was=JSON.stringify(SITE);siteExtra={poll:r.poll,replies:r.replies};siteBox.set(r.config);
    if(JSON.stringify(r.config)!==was)siteApply(r.config);else siteBar();siteBugs();siteWatch(v);
    if(!ACC)return;const a=await acApi('adm_me',{p_visitor:v});if(a.ok){siteAdmin=a.role;siteBox.mine();if(V==='me')acDraw()}}).catch(()=>{})}
