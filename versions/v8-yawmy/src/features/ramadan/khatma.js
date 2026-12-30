/* الختمة: سجل قراية بالصفحات. الشباك بينوّر حتة مع كل جزء يخلص. الترقيم على مصحف المدينة ٦٠٤ صفحة */
const SRN='الفاتحة,البقرة,آل عمران,النساء,المائدة,الأنعام,الأعراف,الأنفال,التوبة,يونس,هود,يوسف,الرعد,إبراهيم,الحجر,النحل,الإسراء,الكهف,مريم,طه,الأنبياء,الحج,المؤمنون,النور,الفرقان,الشعراء,النمل,القصص,العنكبوت,الروم,لقمان,السجدة,الأحزاب,سبأ,فاطر,يس,الصافات,ص,الزمر,غافر,فصلت,الشورى,الزخرف,الدخان,الجاثية,الأحقاف,محمد,الفتح,الحجرات,ق,الذاريات,الطور,النجم,القمر,الرحمن,الواقعة,الحديد,المجادلة,الحشر,الممتحنة,الصف,الجمعة,المنافقون,التغابن,الطلاق,التحريم,الملك,القلم,الحاقة,المعارج,نوح,الجن,المزمل,المدثر,القيامة,الإنسان,المرسلات,النبأ,النازعات,عبس,التكوير,الانفطار,المطففين,الانشقاق,البروج,الطارق,الأعلى,الغاشية,الفجر,البلد,الشمس,الليل,الضحى,الشرح,التين,العلق,القدر,البينة,الزلزلة,العاديات,القارعة,التكاثر,العصر,الهمزة,الفيل,قريش,الماعون,الكوثر,الكافرون,النصر,المسد,الإخلاص,الفلق,الناس'.split(',');
const SRP=[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,602,603,603,603,604,604,604];
/* آخر صفحة في كل جزء */
const JZE=[21,41,61,81,101,120,141,161,181,200,221,241,261,281,301,321,341,361,381,401,421,441,461,481,501,521,541,561,581,604];
const srAt=p=>{let i=0;while(i<113&&SRP[i+1]<=p)i++;return i}, jzAt=p=>JZE.filter(e=>e<=p).length;
const nPg=n=>n===1?'صفحة':n===2?'صفحتين':`${ar(n)} ${n%100>=3&&n%100<=10?'صفحات':'صفحة'}`;
const klL=()=>{const R=S.rama;R.kb??=R.juz?JZE[R.juz-1]:0;return R.kl??=[]};
/* مكان القراية عشان الشباك ينوّر: الصفحة اللي كتبها، وإلا مجموع الصفحات. n: بداية ختمة جديدة */
function klCalc(til){const L=klL().filter(x=>!til||x.d<til).sort((a,b)=>a.d.localeCompare(b.d));let p=S.rama.kb,n=0,last=null;for(const x of L){if(x.n){p=0;n++;last=null;continue}last=x;if(x.pg)p=Math.min(604,x.pg);else{p=Math.min(604,p+x.p);if(x.s!=null&&x.s!==''&&srAt(p)!==+x.s)p=SRP[+x.s]}}return{pos:p,n,last,L}}
const klDay=k=>(S.rama.kl||[]).reduce((a,x)=>a+(x.d===k?x.p||0:0),0);
const klSync=()=>{S.rama.juz=jzAt(klCalc().pos);const t=key(noon());rdOn('qr',klDay(t)>0)};
const KMC=['#E5483B','#F5B01C','#1FA98F','#3E8FD0'];
const kmP=(r,q,a,b)=>{const P=(R,t)=>`${(150+R*Math.cos(t)).toFixed(1)} ${(150+R*Math.sin(t)).toFixed(1)}`,g=.035*70/q;return `M${P(r,a+g)}L${P(q-7,a+g*.8)}Q${P(q+5,(a+b)/2)} ${P(q-7,b-g*.8)}L${P(r,b-g)}Q${P(r+3,(a+b)/2)} ${P(r,a+g)}Z`};
$('#kmW').innerHTML=`<svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="149" fill="#C98F1B"/><circle cx="150" cy="150" r="145" fill="#0B1730"/><g id="kmG">${[...Array(30)].map((_,i)=>{const s=Math.PI/15,a=-Math.PI/2-(i+1)*s,m=a+s/2;return `<g data-j="${i+1}"><path d="${kmP(96,139,a,a+s)}" fill="${KMC[i%4]}"/><text x="${(150+119*Math.cos(m)).toFixed(1)}" y="${(155+119*Math.sin(m)).toFixed(1)}">${ar(i+1)}</text></g>`}).join('')}</g><circle cx="150" cy="150" r="90" fill="#132A4D" stroke="#C98F1B" stroke-width="2"/></svg><div id="jz"></div>`;
const nKh=n=>jN(n,['ختمة واحدة','ختمتين','ختمات','ختمة']), nJz=n=>jN(n,['جزء واحد','جزئين','أجزاء','جزء']);
/* المستخدم بيكتب هيختم كام مرة، والموقع بيقسم الأجزاء اللي فاضلة على أيام رمضان اللي فاضلة، والجزء ٢٠ صفحة. آخر يوم بيبقى باللي فاضل فعلاً. قراية النهاردة مابتغيّرش نصيب النهاردة */
const jzF=p=>{const J=jzAt(p),a=J?JZE[J-1]:0;return J>29?30:J+(p-a)/(JZE[J]-a)};
function kmNeed(d=noon()){const k=+S.rama.kg||0,R=ramaInfo(),o=ramaDayOf(d);if(!k)return{k,o,need:0};const c=klCalc(key(d)),n=o?R.len-o+1:R.len,pg=(k-c.n)*604-c.pos;return{k,o,need:pg<=0?0:n===1?pg:Math.min(pg,Math.ceil(((k-c.n)*30-jzF(c.pos))*20/n-1e-6))}}
const jzTx=n=>{const j=n/20|0,r=n%20;return j?`يعني ${nJz(j)}${r?` و${nPg(r)}`:''}`:''};
const kmAt=x=>[x.s!=null&&x.s!==''?`سورة ${SRN[+x.s]}`:'',x.pg?`صفحة ${ar(x.pg)}`:'',x.ay?`آية ${ar(x.ay)}`:''].filter(Boolean);
/* نصيب اليوم مقسوم على الصلوات. الدوسة بتسجّل لحد الصلاة دي، وكل دوسات اليوم في سطر واحد في السجل */
const KP=['الفجر','الضهر','العصر','المغرب','العشا'];
const kpL=n=>{let c=0;return KP.map((t,i)=>{const p=(n/5|0)+(i<n%5);return{t,p,c:c+=p}})};
const kpH=(g,td,full)=>`<h3>بعد كل صلاة</h3><div class="kmp">${kpL(g.need).map((x,i)=>{const T=`<b>${x.p?ar(x.p):'–'}</b>${x.t}`,ok=x.p&&td>=x.c;return g.o?`<button data-i="${i}" class="${ok?'ok':''}" ${ok||!x.p||full?'disabled':''} aria-label="${x.t}، ${nPg(x.p)}، ${ok?'قريتهم':'سجّلهم'}">${T}</button>`:`<span>${T}</span>`}).join('')}</div>`;
/* نفس السطور في كل الحالات، عشان طول الكارت مايتغيّرش وإنت بتكتب */
function kmB(g,td,full,bad){const n=g.need,[a,b,c]=bad?['أكبر عدد','٦٠ ختمة','مرة في الشهر']:!g.k?['المفروض تقرا','–','كل يوم في رمضان']:n?['المفروض تقرا',nPg(n),'كل يوم في رمضان']:['خلصت اللي ناويه','تقبّل الله','كل رمضان وإنت طيب'];
  $('#kmQ').innerHTML=`<p>${a}<b>${b}</b><em>${!bad&&n&&jzTx(n)||'&nbsp;'}</em>${c}</p>${g.o?`<div class="bar"><i style="transform:scaleX(${n?clamp(td/n,0,1):0})"></i></div><small>${!n?'&nbsp;':td>=n?'خلصت نصيب النهاردة':`قريت ${ar(td)} من ${ar(n)} النهاردة`}</small>`:''}${kpH(bad?{...g,need:0}:g,td,full)}`}
let kmX=false,kmO=null,kmS=0;
const kmJ=j=>{const a=j>1?JZE[j-2]+1:1,z=JZE[j-1],u=SRN[srAt(a)],w=SRN[srAt(z)];return{a,z,t:u===w?u:`${u} لـ ${w}`}};
/* الجزء اللي واقف عليه: اسمه في النص، والزرار تحت بيتغيّر معاه */
function kmC(){const P=klCalc().pos,J=jzAt(P),x=kmS&&kmJ(kmS),up=x&&P<604&&x.z>P;
  $('#jz').innerHTML=x?`<small>الجزء</small><b>${ar(kmS)}</b><small>${x.t}</small><small>صفحة ${ar(x.a)} لـ ${ar(x.z)}</small>`:J?`<small>خلصت</small><b>${ar(J)}</b><small>من ٣٠ جزء</small>`:`<small>المصحف</small><b>٣٠</b><small>جزء</small>`;
  document.querySelectorAll('#kmG>g').forEach((e,i)=>e.classList.toggle('cur',i+1===kmS));
  const w=$('#kmW');w.setAttribute('aria-valuenow',kmS);w.setAttribute('aria-valuetext',x?`الجزء ${ar(kmS)}، ${x.t}، ${x.z<=P?'خلصته':'لسه'}`:`خلصت ${ar(J)} من ٣٠ جزء`);
  $('#jzP').textContent=up?`وصلت لآخر الجزء ${ar(kmS)}`:'سجّل قريت إيه'}
function kmSel(j,q){if(j===kmS)return;kmS=j;kmC();if(!j||q)return;sndTick();if(!calm.matches)$('#jz').animate([{transform:'scale(.94)',opacity:.4},{transform:'none',opacity:1}],{duration:180,easing:EO})}
function vKm(){const c=klCalc(),P=c.pos,full=P>=604,t=key(noon()),td=klDay(t),L=[...c.L].reverse(),V=kmX?L:L.slice(0,1),dn=c.n+ +full,A=c.last?kmAt(c.last):[],g=kmNeed(),I=$('#kmI');
  kmC();$('#jzC').textContent=dn?`ختمت ${ar(dn)}${g.k?` من ${ar(g.k)}`:''}`:'';
  document.querySelectorAll('#kmG>g').forEach((e,i)=>{const a=i?JZE[i-1]:0,f=clamp((P-a)/(JZE[i]-a),0,1);e.classList.toggle('on',f>=.5);e.firstChild.style.opacity=.2+.8*f;if(kmO!=null&&!calm.matches&&P>kmO&&JZE[i]>kmO&&a<P)e.animate([{filter:'brightness(3)'},{filter:'none'}],{duration:800,delay:Math.min(900,(i-jzAt(kmO))*60),easing:EO})});kmO=P;$('#kmW').classList.toggle('full',full);
  $('#jzS').innerHTML=full?'<b>ختمت، تقبّل الله</b>':A.length?`<span>وقفت عند</span><b>${A.join('، ')}</b>`:c.last?`<b>${nPg(L.reduce((a,x)=>a+(x.p||0),0))}</b>`:'';
  if(document.activeElement!==I)I.value=g.k?ar(g.k):'';
  kmB(g,td,full);
  $('#jzN').hidden=!full;$('#jzP').hidden=full;
  $('#kmL').innerHTML=V.map(x=>x.n?`<li><span>ختمة جديدة<small>${when(x.d)}</small></span></li>`:`<li><span>${x.d===t?'النهاردة':fmt(dk(x.d),{weekday:'long',day:'numeric',month:'short'})}، ${nPg(x.p)}<small>${kmAt(x).join('، ')}</small></span><button class="ed" data-e="${x.id}" aria-label="عدّل قراية ${when(x.d)}">عدّل</button></li>`).join('')+(L.length>1?`<li><button class="btn quiet wide" data-all="1">${kmX?'اقفل السجل':`كل السجل (${ar(L.length)})`}</button></li>`:'')}
function kmSheet(x,j){const t=key(noon()),P0=j?klCalc().pos:0,z=j?JZE[j-1]:0;sheet({i:'i-book',h:x?'عدّل القراية':'قريت إيه؟',btn:x?'احفظ التعديل':'سجّلها',f:[{k:'p',l:'كام صفحة؟',t:'num',v:x?.p||(j?z-P0:''),w:0,req:'اكتب عدد الصفحات'},{k:'d',l:'يوم إيه؟',t:'date',v:x?.d||t,w:0,req:'اختار اليوم'},{k:'s',l:'وقفت عند سورة إيه؟',t:'sel',v:x?.s!=null?String(x.s):j?String(srAt(z)):'',o:[['','اختار السورة'],...SRN.map((n,i)=>[String(i),n])]},{k:'pg',l:'صفحة رقم كام؟',t:'num',v:x?.pg||z||'',w:0},{k:'ay',l:'آية رقم كام؟',t:'num',v:x?.ay||'',w:0}],
  ok(v){if(v.p>604||v.pg>604)return'أكبر رقم صفحة ٦٠٤';if(v.ay>286)return'مفيش آية بالرقم ده';if(v.d>t)return'اليوم ده لسه ماجاش';const s=snap(),L=klL(),y=x&&L.find(i=>i.id===x.id),e=y||{id:uid()};Object.assign(e,{p:Math.round(v.p),d:v.d,s:v.s,pg:v.pg||0,ay:v.ay||0});if(!y)L.push(e);kmS=0;klSync();sndBell();put(s,klCalc().pos>=604?'ختمت، تقبّل الله':'تقبّل الله')},
  del:x?()=>{const s=snap();S.rama.kl=klL().filter(i=>i.id!==x.id);klSync();put(s,'اتمسحت')}:0,delTxt:'امسح القراية'})}
$('#kmQ').onclick=e=>{const i=e.target.closest('button')?.dataset.i;if(i==null)return;const t=key(noon()),c=klCalc(),g=kmNeed(),n=Math.min(604-c.pos,kpL(g.need)[i].c-klDay(t));if(n<1)return;const s=snap(),L=klL(),z=c.last?.w&&c.last.d===t?c.last:null,E=z||{id:uid(),d:t,p:0,w:1},pg=c.pos+n;if(!z)L.push(E);Object.assign(E,{p:E.p+n,pg,s:String(srAt(pg)),ay:0});kmS=0;klSync();sndBell();put(s,pg>=604?'ختمت، تقبّل الله':`اتسجّلت ${nPg(n)}، تقبّل الله`);rFoc('#kmQ button:enabled')};
$('#jzP').onclick=()=>kmSheet(0,kmS&&JZE[kmS-1]>klCalc().pos?kmS:0);
{const w=$('#kmW');let d=null;
const at=e=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*300-150,y=(e.clientY-r.top)/r.height*300-150;return{r:Math.hypot(x,y),j:Math.floor(((-Math.PI/2-Math.atan2(y,x))%(2*Math.PI)+2*Math.PI)%(2*Math.PI)/(Math.PI/15))%30+1}};
w.onpointerdown=e=>{const p=at(e);if(p.r>152)return;d={o:kmS,in:p.r<88,m:0};if(d.in)return;w.setPointerCapture(e.pointerId);d.same=p.j===kmS;kmSel(p.j)};
w.onpointermove=e=>{if(!d||d.in)return;const p=at(e);if(p.r>40&&p.j!==kmS){d.m=1;kmSel(p.j)}};
w.onpointerup=()=>{if(d&&(d.in||d.same&&!d.m))kmSel(0);d=null};w.onpointercancel=()=>{if(d)kmSel(d.o,1);d=null};
w.onkeydown=e=>{const s={ArrowLeft:1,ArrowUp:1,ArrowRight:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();kmSel(clamp(kmS+s,1,30))}else if(e.key==='Enter'&&!$('#jzP').hidden)$('#jzP').click();else if(e.key==='Escape')kmSel(0)}}
$('#kmI').oninput=e=>{const n=Math.round(num(e.target.value));if(n>60){kmB({...kmNeed(),need:0},0,0,1);return}S.rama.kg=n;delete S.rama.kpd;save();vKm()};$('#kmI').onblur=()=>vKm();
$('#kmL').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.all){kmX=!kmX;vKm();rFoc('#kmL [data-all]')}else kmSheet(klL().find(x=>x.id===d.e))};
$('#jzN').onclick=()=>{const s=snap();kmS=0;klL().push({id:uid(),n:1,d:key(noon())});klSync();put(s,'ختمة جديدة، ربنا يعينك')};
