/* ═════════ v5: رتّب صفحتي ═════════
   S.layout={order:[مفاتيح],hide:[مفاتيح]}، وبيأثر على الصفحة الرئيسية بس */
const CARD=[['metro','#cMetro','خط اليوم','i-train'],['tasks','#cTasks','مهام اليوم','i-list'],['tea','#ahwa','كوباية تركيز','i-cup'],['water','section.water','شربت مية؟','i-drop'],['batt','#battCard','بطاريتك','i-bolt'],['sleep','section.sleep','نومك','i-moon'],['habits','#cHabits','بلاط العادات','i-tile'],['mood','section.moodc','عامل إيه؟ والفيتامينات','i-smile'],['study','#cStudy','مذاكرتي','i-book'],['month','#cMonth','دفتر الشهر','i-ledger'],['people','#cPeople','الناس والواجب','i-hand'],['gam','#cGam','الجمعية','i-ring'],['money','#money','مصروف اليوم','i-wallet'],['pot','section.potc','الحصّالة','i-pot'],['goal','section.goalc','هرم الهدف','i-pyr'],['week','section.weekc','إنجاز الأسبوع','i-chart'],['bill','section.bill','فواتير البيت','i-bill'],['shop','section.shop','طلبات البيت','i-cart'],['cook','section.cook','هنطبخ إيه؟','i-pan'],['note','#noteCard','كشكول اليوم','i-note'],['occ','section.occ','فاضل على','i-cal']].filter(c=>$(c[1]));
const CEL={};CARD.forEach(([k,q])=>{CEL[k]=$(q);CEL[k].dataset.c=k;CEL[k].dataset.w=+(CEL[k].className.match(/\bs(\d+)\b/)||[0,12])[1]});
const HIDE0=['study','people'], DEF=CARD.map(c=>c[0]), MID=['metro','habits','gam','tasks','tea','goal','pot','sleep','week','occ','note','month'];
const PRESET=[['كله',DEF],['يوم شغل',['metro','tasks','tea','batt','note','week']],['يوم مذاكرة',['study','tea','metro','tasks','water','sleep']],['يوم البيت',['tasks','cook','shop','bill','month','people','occ']],['خفيف',['metro','tasks','water','mood']]];
const layOrder=()=>{const o=(S.layout?.order||DEF).filter(k=>CEL[k]);DEF.forEach((k,i)=>{if(!o.includes(k))o.splice(i,0,k)});return o}, layHide=()=>S.layout?.hide||HIDE0;
function arrange(){const T=V==='today',H=V==='home',o=T?layOrder():H?[...HMO.flatMap(g=>g[1]),...DEF.filter(k=>!HMW[k])]:DEF,h=[...(T?layHide():[]),...DEF.filter(k=>!cardOn(k))],P=$('#cards'),now=[...P.children].filter(e=>e.dataset.c).map(e=>e.dataset.c);
  if(now.join()!==o.join())o.forEach(k=>P.append(CEL[k]));P.append($('#cPages'),$('.arc'));
  o.forEach(k=>{const e=CEL[k];e.hidden=!e.dataset.in.split(' ').includes(V)||h.includes(k)});
  const vis=o.map(k=>CEL[k]).filter(e=>!e.hidden);let r=[],s=0;
  /* كل صف لازم يكمّل ١٢ عمود، فمفيش فراغ لما كارت يستخبى */
  const flush=()=>{let left=12-s,n=r.length;r.forEach(([e,w],i)=>{const x=Math.ceil(left/(n-i));left-=x;e.style.setProperty('--s',w+x)});r=[];s=0};
  document.querySelectorAll('.hgt').forEach(e=>e.remove());let gp='';vis.forEach(e=>{const c=e.dataset.c,w=H&&HMW[c]||+e.dataset.w,G=H&&HMO.find(g=>g[1].includes(c))?.[0];if(G&&G!==gp){flush();gp=G;const x=document.createElement('h2');x.className='hgt s12';x.textContent=G;e.before(x)}if(s+w>12)flush();r.push([e,w]);s+=w});if(r.length)flush();
  let q=null;vis.forEach(e=>{if(MID.includes(e.dataset.c)){if(q)q.style.setProperty('--m',12);q=null;e.style.setProperty('--m',12)}else{e.style.setProperty('--m',6);q=q?null:e}});if(q)q.style.setProperty('--m',12);
  $('#layEnd').hidden=$('#layBtn').hidden=!T}
let laySnap='';
function layList(){const h=layHide(),o=layOrder().filter(cardOn);$('#layL').innerHTML=o.map((k,i)=>{const c=CARD.find(x=>x[0]===k),off=h.includes(k);return`<li data-k="${k}" class="${off?'off':''}"><span class="grip" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/></svg></span><svg class="ic" aria-hidden="true"><use href="#${c[3]}"/></svg><b>${c[2]}</b><button class="ud" data-d="-1" aria-label="طلّع ${c[2]}" ${i?'':'disabled'}>▲</button><button class="ud" data-d="1" aria-label="نزّل ${c[2]}" ${i<o.length-1?'':'disabled'}>▼</button><input type="checkbox" class="sw" aria-label="اظهر ${c[2]}" ${off?'':'checked'}></li>`}).join('');
  const on=o.filter(k=>!h.includes(k));$('#layN').textContent=`ظاهر ${ar(on.length)} من ${ar(o.length)}. اسحب الكارت من النقط، أو استخدم الأسهم.`;
  $('#layP').innerHTML=PRESET.map(([n,l],i)=>`<button data-i="${i}" aria-pressed="${l.filter(cardOn).length===on.length&&l.filter(cardOn).every(k=>on.includes(k))}">${n}</button>`).join('')}
const laySet=(order,hide)=>{S.layout={order,hide};save();arrange()};
const layOpen=()=>{laySnap=snap();layList();$('#lay').showModal();$('#layL').scrollTop=0};
$('#layBtn').onclick=$('#layEnd').onclick=layOpen;$('#layX').onclick=$('#layOk').onclick=()=>$('#lay').close();
$('#lay').onclose=()=>{if(snap()!==laySnap)toast('صفحتك اترتبت',laySnap)};
$('#layR').onclick=()=>{delete S.layout;save();arrange();layList()};
$('#layP').onclick=e=>{const p=PRESET[e.target.dataset.i];if(!p)return;const l=p[1];laySet([...l,...DEF.filter(k=>!l.includes(k))],DEF.filter(k=>!l.includes(k)));layList()};
$('#layL').onchange=e=>{const k=e.target.closest('li').dataset.k,h=new Set(layHide());e.target.checked?h.delete(k):h.add(k);laySet(layOrder(),[...h]);const t=$('#layL').scrollTop;layList();$('#layL').scrollTop=t;$(`#layL [data-k=${k}] .sw`).focus()};
$('#layL').onclick=e=>{const d=+e.target.dataset.d;if(!d)return;const k=e.target.closest('li').dataset.k,o=layOrder(),i=o.indexOf(k);const vis=o.filter(cardOn),to=o.indexOf(vis[vis.indexOf(k)+d]);if(to<0)return;o.splice(i,1);o.splice(to,0,k);laySet(o,layHide());const t=$('#layL').scrollTop;layList();$('#layL').scrollTop=t;($(`#layL [data-k=${k}] [data-d="${d}"]:not(:disabled)`)||$(`#layL [data-k=${k}] .ud:not(:disabled)`)).focus()};
/* السحب: الكارت ماشي مع الصباع، والجيران بتوسّع له */
{const L=$('#layL');let d=null;
  const slide=(e,dy)=>{if(!calm.matches)e.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'})};
  L.addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(!g||e.button||d)return;e.preventDefault();const li=g.parentNode;d={li,id:e.pointerId,y:e.clientY};L.setPointerCapture(e.pointerId);li.classList.add('up')});
  L.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const {li}=d,b=L.getBoundingClientRect(),st=L.scrollTop;if(e.clientY<b.top+36)L.scrollTop-=9;else if(e.clientY>b.bottom-36)L.scrollTop+=9;d.y-=L.scrollTop-st;
    const H=li.offsetHeight,n=li.nextElementSibling,p=li.previousElementSibling;let dy=e.clientY-d.y;if(n&&dy>H/2){n.after(li);d.y+=H;dy-=H;slide(n,H)}else if(p&&dy<-H/2){p.before(li);d.y-=H;dy+=H;slide(p,-H)}li.style.transform=`translateY(${dy}px)`});
  const end=e=>{if(!d||e.pointerId!==d.id)return;const {li}=d,m=new DOMMatrix(getComputedStyle(li).transform).f;d=null;li.style.transform='';li.classList.remove('up');slide(li,m);laySet([...L.children].map(x=>x.dataset.k),layHide());setTimeout(()=>{if(d)return;const t=L.scrollTop;layList();L.scrollTop=t},190)};
  L.addEventListener('pointerup',end);L.addEventListener('pointercancel',end)}
