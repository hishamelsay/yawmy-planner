/* ── أكتر من تاب ──
   BASE: آخر حاجة التاب ده قراها أو كتبها. لو المحفوظ غيرها يبقى تاب تاني كتب، فبندمج الاتنين قبل ما نحفظ. BJ: نفسها بعد التجهيز، وهي الأصل في الدمج */
let BASE=null,BJ='',PND=0;const own=()=>{BASE=localStorage.getItem(K)};
function pull(r){try{const t=JSON.parse(r);if(heal(t))return false;const j=JSON.stringify(mig(t));merge3(JSON.parse(BJ),S,t);BASE=r;BJ=j;lnk(S);return true}catch{return false}}
/* النافذة المفتوحة مابتتلمسش: الرسم بيستنى لما تتقفل */
function pullUI(){if(!PND||document.querySelector('dialog[open]'))return;PND=0;const r=localStorage.getItem(K);if(r&&r!==BASE)pull(r);render()}
const save=()=>{jStamp(S);const cur=localStorage.getItem(K);if(cur&&cur!==BASE&&pull(cur)){PND=1;setTimeout(pullUI)}const j=JSON.stringify(S),no=()=>toast('المتصفح مش سامح بالحفظ، نزّل نسخة احتياطية من تحت');if(noSv)return no();try{localStorage.setItem(K,j)}catch{try{localStorage.removeItem(KG);localStorage.setItem(K,j)}catch{return no()}}BASE=BJ=j;if(Date.now()-KGt>36e5)kpGood(j)};
if(BAD&&!noSv)try{localStorage.setItem(K,JSON.stringify(S))}catch{}
own();BJ=JSON.stringify(S);
