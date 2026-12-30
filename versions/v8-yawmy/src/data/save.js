/* ── أكتر من تاب ──
   BASE: آخر حاجة التاب ده قراها أو كتبها. لو المحفوظ غيرها يبقى تاب تاني كتب، فبندمج الاتنين قبل ما نحفظ. BJ: نفسها بعد التجهيز، وهي الأصل في الدمج */
let BASE=null,BJ='',PND=0;const snap=()=>JSON.stringify(S), own=()=>{BASE=store.get('main')};
function pull(r){try{const t=JSON.parse(r);if(heal(t))return false;const j=JSON.stringify(mig(t));merge3(JSON.parse(BJ),S,t);BASE=r;BJ=j;lnk(S);return true}catch{return false}}
/* لو تاب تاني كتب بعد آخر قراية، ناخد اللي كتبه */
const catchUp=()=>{const r=store.get('main');if(r&&r!==BASE)pull(r)};
/* النافذة المفتوحة مابتتلمسش: الرسم بيستنى لما تتقفل */
function pullUI(){if(!PND||document.querySelector('dialog[open]'))return;PND=0;catchUp();render()}
const save=()=>{jStamp(S);const cur=store.get('main');if(cur&&cur!==BASE&&pull(cur)){PND=1;setTimeout(pullUI)}const j=snap(),no=()=>toast('المتصفح مش سامح بالحفظ، نزّل نسخة احتياطية من تحت');if(noSv)return no();try{store.set('main',j)}catch{try{store.drop('good');store.set('main',j)}catch{return no()}}BASE=BJ=j;if(Date.now()-KGt>36e5)kpGood(j);cloudPing()};
/* «رجّعها»: بتعكس الفرق بين was و now بس. اللي اتعدّل بعد ما اتضاف بيروح السلة */
function undo(now,was){const X=[];merge3(JSON.parse(now),S,JSON.parse(was),X);if(X.length)trIn(X);save()}
if(BAD&&!noSv)try{store.set('main',snap())}catch{}
own();BJ=snap();
