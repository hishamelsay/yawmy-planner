/* ═════════ رمضان: الفوانيس، الختمة، يومك، الإمساكية، المسحراتي، السبحة، الزكاة ═════════ */
const RD=()=>{const R=ramaInfo();return [...Array(R.len)].map((_,i)=>{const d=add(R.start,i);return{d,k:key(d),i:i+1}})};
const hmOf=m=>{m=(m+1440)%1440;return clock(`${m/60|0}:${m%60}`)}, rmS=m=>hmOf(m).slice(0,-2);
const ramaNt=()=>{const o=S.rama.nt??={suh:1,ims:1,ift:1,wrd:1,lead:45};return o};
const rFoc=q=>$(q)?.focus({preventScroll:true});
const FCL=['#FFD873','#FF8272','#5FE0C6','#8FC7F2'];

/* الفوانيس */
function vFan(){const D=RD(),t=key(noon()),F=S.rama.fast,n=D.filter(x=>F[x.k]).length,c=D.find(x=>x.k===t);
  $('#fanN').textContent=n?`نوّرت ${ar(n)} من ${ar(D.length)}`:c?'دوس على فانوس النهاردة':'هتبدأ مع أول يوم';
  $('#fanL').innerHTML=D.map(x=>`<button data-k="${x.k}" style="--fc:${FCL[x.i%4]}" aria-pressed="${!!F[x.k]}" class="${x.k===t?'cur':''}" ${x.k>t?'disabled':''} aria-label="${ar(x.i)} رمضان، ${F[x.k]?'صمته':'لسه'}"><svg aria-hidden="true"><use href="#fan1"/></svg><b>${ar(x.i)}</b></button>`).join('')}
$('#fanL').onclick=e=>{const k=e.target.closest('button')?.dataset.k,F=S.rama.fast;if(!k)return;F[k]?delete F[k]:F[k]=1;save();vFan();rFoc(`#fanL [data-k="${k}"]`);
  if(F[k]){sndBell();const b=$(`#fanL [data-k="${k}"] svg`);if(!calm.matches)b.animate([{transform:'none',filter:'brightness(.4)'},{transform:'scale(1.16) rotate(-8deg)',filter:'brightness(1.6)'},{transform:'rotate(6deg)'},{transform:'none',filter:'none'}],{duration:620,easing:EO})}};

/* يومك في رمضان. ورد القرآن بيتعلّم لوحده من الختمة، والصدقة من كارتها */
const RDY=[['suh','السحور','i-cup'],['am','أذكار الصبح','i-sun'],['qr','ورد القرآن','i-book'],['sd','صدقة','i-hand'],['rhm','صلة رحم','i-heart'],['du','دعا قبل الفطار','i-drop'],['pm','أذكار المسا','i-lamp'],['tr','التراويح','i-moon']];
const rdT=k=>(S.rama.day??={})[k]??=[], rdL=()=>{const n=ramaDayOf(noon());return [...RDY,...(n&&n>ramaInfo().len-10?[['th','التهجد','i-bulb']]:[]),...(S.rama.my||[]).map(t=>['my'+t,t,'i-flag'])]};
const rdOn=(id,v)=>{const l=rdT(key(noon())),i=l.indexOf(id);v&&i<0?l.push(id):!v&&i>=0&&l.splice(i,1)};
function vRd(){const L=rdL(),D=S.rama.day||{},t=noon(),d=D[key(t)]||[],n=L.filter(x=>d.includes(x[0])).length,o=ramaDayOf(t);
  $('#rdS').innerHTML=`<div class="head"><h2>${o?`يومك، ${ar(o)} رمضان`:'اتعوّد قبل رمضان'}</h2><p>${n===L.length?'يوم كامل، تقبّل الله':`${ar(n)} من ${ar(L.length)}`}</p><button class="plus" data-add="1"><svg aria-hidden="true"><use href="#i-plus"/></svg>ضيف</button></div><div class="bar"><i style="transform:scaleX(${n/L.length})"></i></div><div class="rdg">${L.map(([k,x,i])=>`<button data-r="${esc(k)}" aria-pressed="${d.includes(k)}"><svg aria-hidden="true"><use href="#${i}"/></svg>${esc(x)}</button>`).join('')}</div>
  <h3 class="rdh">عملت كام حاجة في آخر ٧ أيام</h3><ul class="rdw">${[6,5,4,3,2,1,0].map(i=>{const q=add(t,-i),c=Math.min(L.length,(D[key(q)]||[]).length);return`<li class="${c===L.length?'rfu':''}" aria-label="${fmt(q,{weekday:'long'})}، ${ar(c)} من ${ar(L.length)}"><b style="--p:${c/L.length*100}%"><i>${c?ar(c):'–'}</i></b>${i?i===1?'امبارح':fmt(q,{weekday:'long'}).replace('ال',''):'النهاردة'}</li>`}).join('')}</ul>`}
$('#rdS').onclick=e=>{const b=e.target.closest('button')?.dataset,k=b?.r;if(b?.add)return sheet({i:'i-flag',h:'حاجات تانية في يومك',f:[{k:'n',l:'اكتبهم، بينهم فاصلة',t:'area',v:(S.rama.my||[]).join('، '),p:'قيام الليل، ساعة من غير موبايل'}],ok(v){const s=snap();S.rama.my=cmL(v.n);put(s,'اتحفظت')}});if(!k)return;const on=!rdT(key(noon())).includes(k);rdOn(k,on);save();vRd();rFoc(`#rdS [data-r="${CSS.escape(k)}"]`);if(on)sndTick()};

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

/* الإمساكية: يوم مختار فوق، والشهر متقسّم عشرات */
let imD=null,imT=null;
const imV=d=>{const p=prayers(d).map(x=>mins(x[1]));return{im:p[0]-10,f:p[0],g:p[3],e:p[4]}};
function vIm(){const D=RD(),t=key(noon()),x=D.find(x=>x.k===imD)||D.find(x=>x.k===t)||D[0],v=imV(x.d),T=imT??Math.min(2,(x.i-1)/10|0),n=nowM(),now=x.k===t,h=v.g-v.f,pc=clamp((n-v.f)/h,0,1);$('#rCity').textContent=S.gov;
  $('#imS').innerHTML=`<div class="imh"><div><b>${ar(x.i)} رمضان</b><span>${fmt(x.d,{weekday:'long',day:'numeric',month:'long'})}</span></div><p>الصيام ${ar(h/60|0)} ساعة و${nMin(h%60)}</p></div>
  <div class="imb ${now?'':'off'}" aria-hidden="true"><i style="transform:scaleX(${now?pc:0})"></i>${now&&pc>0&&pc<1?`<s style="inset-inline-start:${pc*100}%"></s>`:''}</div>
  <dl class="img">${[['الإمساك',v.im,'i-moon'],['الفجر',v.f,'i-lamp'],['الفطار',v.g,'i-sun'],['العشا',v.e,'i-bell']].map(([l,m,i],q)=>`<div class="${q===2?'mg':''}"><svg aria-hidden="true"><use href="#${i}"/></svg><dt>${l}</dt><dd>${rmS(m)}</dd></div>`).join('')}</dl>`;
  seg('#imG',[['0','أول عشرة'],['1','تاني عشرة'],['2','آخر عشرة'],['3','الشهر كله']],String(T));
  $('#rTab').innerHTML=D.filter(o=>T===3||(o.i-1)/10>=T&&(T===2||(o.i-1)/10<T+1)).map(o=>{const q=imV(o.d);return`<tr data-k="${o.k}" class="${o.k===t?'cur ':''}${o.k===x.k?'sel':''}"><th scope="row"><button aria-label="اعرض ${ar(o.i)} رمضان"><b>${ar(o.i)}</b> ${fmt(o.d,{weekday:'long'}).replace('ال','')}<small>${fmt(o.d,{day:'numeric',month:'short'})}</small></button></th><td>${rmS(q.im)}</td><td>${rmS(q.f)}</td><td class="mg">${rmS(q.g)}</td><td>${rmS(q.e)}</td></tr>`}).join('')}
$('#imG').onclick=e=>{const v=e.target.dataset.v;if(v==null)return;imT=+v;vIm();rFoc(`#imG [data-v="${v}"]`)};
$('#rTab').onclick=e=>{const k=e.target.closest('tr')?.dataset.k;if(!k)return;imT??=+$('#imG [aria-pressed=true]').dataset.v;imD=k;vIm();rFoc(`#rTab [data-k="${k}"] button`)};

/* المسحراتي: مع كل دقة شباك بينوّر */
$('#msW').innerHTML=`<svg viewBox="0 0 320 168" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h320v168H0z" fill="#0D1B38"/><g fill="#FFE9B0">${[...Array(14)].map((_,i)=>`<circle cx="${(i*83)%316}" cy="${8+(i*37)%62}" r="${1+i%3*.5}" opacity="${.4+i%3*.2}"/>`).join('')}</g><path d="M60 20a18 18 0 1 0 15 28 15 15 0 1 1-15-28z" fill="#FFE9B0"/><path d="M0 168V74h64v22h34v72zM222 168V88h40V62h58v106z" fill="#1A2F56"/><g class="msw" fill="#22365C"><path d="M14 90h14v18H14z"/><path d="M40 90h14v18H40z"/><path d="M72 112h14v18H72z"/><path d="M234 104h14v18h-14z"/><path d="M276 80h14v18h-14z"/><path d="M276 114h14v18h-14z"/></g><path d="M0 156h320v12H0z" fill="#0A1429"/>
<g transform="translate(128 0)"><g id="msF"><path d="M-14 74h30q12 34 16 84h-62q2-50 16-84z" fill="#E9EEF2"/><path d="M-3 76h8l2 82h-10z" fill="#CBD6DF"/><path d="M-16 78q18 12 34 0l2 9q-19 12-38 0z" fill="#B0282F"/><path d="M-14 158h14v5h-18zM8 158h14l4 5H8z" fill="#7A3B1E"/><circle cx="1" cy="56" r="17" fill="#C98B5E"/><path d="M-18 51q0-23 19-23t19 23q-19-9-38 0z" fill="#F4F7FA"/><path d="M-18 50q19-14 38-3" fill="none" stroke="#1FA98F" stroke-width="4"/><path d="M-8 62q4-4 9 0 5-4 9 0-2 6-9 3-7 3-9-3z" fill="#3A2418"/><circle cx="-6" cy="54" r="2" fill="#17233F"/><circle cx="8" cy="54" r="2" fill="#17233F"/><g id="msD"><ellipse cx="-34" cy="108" rx="19" ry="8" fill="#FFF3D6"/><path d="M-53 108q2 26 19 28 17-2 19-28a19 8 0 0 1-38 0z" fill="#C98F1B"/><path d="M-50 116l12 14 8-13 9 12 5-13" fill="none" stroke="#7A3B1E" stroke-width="2"/></g><path d="M-12 86q-14 6-15 28" fill="none" stroke="#DCE4EA" stroke-width="11" stroke-linecap="round"/><g id="msA"><path d="M15 86q14 4 6 17-10 6-22 2" fill="none" stroke="#DCE4EA" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 106l-30-6" stroke="#8A5230" stroke-width="5" stroke-linecap="round"/><circle cx="2" cy="105" r="6" fill="#C98B5E"/></g></g></g></svg><p id="msT" role="status"></p>`;
let msI=0;const msNm=()=>[S.name,...(S.rama.nm||[])].filter(Boolean);
$('#msB').onclick=()=>{sndDrum();const w=[...document.querySelectorAll('.msw path')],N=msNm(),c=N.length?N[msI%N.length]:'نايم';if(msI&&msI%w.length===0)w.forEach(p=>p.classList.remove('on'));w[(msI++*5)%w.length].classList.add('on');const T=$('#msT');T.textContent=msI%w.length===0?'الشارع كله صحي':`اصحى يا ${c}، وحّد الدايم`;if(calm.matches)return;T.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:240,easing:EO});
  const O=[0,.22,.39,.56].map(x=>x/.9);$('#msA').animate([...O.flatMap(o=>[{transform:'rotate(13deg)',offset:o},{transform:'rotate(-7deg)',offset:Math.min(1,o+.08)}]),{transform:'none',offset:1}],{duration:900});$('#msD').animate([{transform:'none'},{transform:'translateY(2px)'},{transform:'none'}],{duration:225,iterations:4})};
const msAt=()=>`يصحّيك ${hmOf(imV(ramaIn()?noon():ramaInfo().start).f-ramaNt().lead)}`;
/* المعاد المستخدم اللي بيكتبه. لازم يبقى قبل الإمساك، والإمساك قبل الفجر بـ١٠ دقايق */
$('#msS').oninput=e=>{if(!e.target.closest('.msq'))return;const n=Math.round(num($('#msH').value)*60+num($('#msM').value)),bad=!n?'اكتب الوقت':n<11?'أقل حاجة ١١ دقيقة، عشان تلحق قبل الإمساك':n>300?'أكتر حاجة ٥ ساعات':'';$('#msE').textContent=bad;if(bad)return;ramaNt().lead=n;save();$('#msAt').textContent=msAt()};
$('#msS').addEventListener('focusout',e=>{if(e.target.closest('.msq')&&!e.relatedTarget?.closest?.('.msq'))setTimeout(()=>{vMs();bell()})});
function vMs(){if(document.activeElement?.closest?.('.msq'))return;const o=ramaNt(),v=imV(ramaIn()?noon():ramaInfo().start),on=ntOn();if(!msI)$('#msT').textContent='اصحى يا نايم، وحّد الدايم';
  $('#msS').innerHTML=`${on?'':'<button class="btn go wide" data-on="1">شغّل التنبيهات بالصوت</button>'}<ul class="lst"><li><span>بينده على مين؟<small>${msNm().map(esc).join('، ')||'لسه مفيش أسامي'}</small></span><button class="ed" data-nm="1" aria-label="عدّل الأسامي">عدّل</button></li>${[['suh','المسحراتي',`<span id="msAt">${msAt()}</span>`],['ims','الإمساك',hmOf(v.im)],['ift','مدفع الفطار',hmOf(v.g)],['wrd','ورد الختمة','بعد العصر']].map(([k,t,s])=>`<li><label class="msl"><span>${t}<small>${s}</small></span><input type="checkbox" class="sw" data-n="${k}" ${o[k]?'checked':''}></label></li>`).join('')}</ul><div class="msq" role="group" aria-labelledby="msQl"><p id="msQl">صحّيني قبل الفجر بـ</p><div><input id="msH" inputmode="numeric" maxlength="1" autocomplete="off" value="${o.lead>59?ar(o.lead/60|0):''}"><label for="msH">ساعة</label><input id="msM" inputmode="numeric" maxlength="3" autocomplete="off" value="${o.lead%60?ar(o.lead%60):''}"><label for="msM">دقيقة</label></div><small id="msE" role="status"></small></div><button class="btn quiet wide" data-ics="1">حطّها في تقويم الموبايل</button>`}
const cmL=v=>[...new Set(v.split(/[،,\n]/).map(x=>x.trim().slice(0,30)).filter(Boolean))].slice(0,12);
$('#msS').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.ics)icsGet('ramadan',icsRama());else if(d.nm)sheet({i:'i-hand',h:'بينده على مين؟',f:[{k:'n',l:'الأسامي، بينهم فاصلة',t:'area',v:(S.rama.nm||[]).join('، '),p:'ماما، أحمد، منى'}],ok(v){const s=snap();S.rama.nm=cmL(v.n);msI=0;put(s,'اتحفظت')}});else if(d.on){$('#ntP').checked=true;$('#ntP').onchange({target:$('#ntP')}).then(vMs)}};
$('#msS').onchange=e=>{const o=ramaNt(),k=e.target.dataset.n;if(k)o[k]=+e.target.checked;else return;save();vMs();bell();rFoc(`#msS [data-n="${k}"]`)};

/* السبحة: كل دوسة الخيط بيلف حبة. كل ٣٣ بتنقل على الذكر اللي بعده */
const SBH=['سبحان الله','الحمد لله','الله أكبر','أستغفر الله','اللهم صلِّ على محمد'],SBC=['#1FA98F','#F5B01C','#3E8FD0','#E5604F','#8E7BEA'];
$('#sbB').innerHTML=`<svg viewBox="0 0 260 304" aria-hidden="true"><defs><radialGradient id="sbh" cx=".35" cy=".3" r=".7"><stop stop-color="#fff" stop-opacity=".75"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs><circle cx="130" cy="130" r="112" fill="none" stroke="#B8862B" stroke-width="2"/><circle id="sbR" cx="130" cy="130" r="84" fill="none" stroke="currentColor" stroke-width="3" opacity="0"/><g id="sbG">${[...Array(33)].map((_,i)=>{const a=Math.PI/2+(i+.5)/33*6.2832,x=(130+112*Math.cos(a)).toFixed(1),y=(130+112*Math.sin(a)).toFixed(1);return`<g><circle class="b" cx="${x}" cy="${y}" r="9.500"/><circle cx="${x}" cy="${y}" r="9.500" fill="url(#sbh)"/></g>`}).join('')}</g><g id="sbI"><path d="M130 246v14" stroke="#B8862B" stroke-width="3"/><path d="M122 236q0-9 8-9t8 9v10q0 7-8 7t-8-7z" fill="#C98F1B"/><circle cx="130" cy="263" r="6" fill="#C98F1B"/><path d="M125 268h10l5 30q-10 5-20 0z" fill="currentColor"/><path d="M127 270l-3 28M130 270v30M133 270l3 28" stroke="#000" stroke-opacity=".22" stroke-width="1.500"/></g></svg><span><b id="sbN"></b><small id="sbT"></small></span>`;
let sbT=0,sbA=0;
function vSb(){const s=S.rama.sb??={i:0,n:0,d:{}},t=s.d[key(noon())]||0;$('#sbN').textContent=ar(s.n);$('#sbT').textContent=SBH[s.i];$('#sbD').textContent=`النهاردة ${ar(t)}`;const B=$('#sbB');B.style.color=SBC[s.i];B.setAttribute('aria-label',`${SBH[s.i]}، ${ar(s.n)} من ${ar(33)}`);
  document.querySelectorAll('#sbG>g').forEach((c,i)=>c.classList.toggle('on',i<s.n));$('#sbG').style.transform=`rotate(${sbA}deg)`;$('#sbP').innerHTML=SBH.map((x,i)=>`<button data-i="${i}" style="--c:${SBC[i]}" aria-pressed="${i===s.i}">${x}</button>`).join('')}
$('#sbB').onclick=()=>{const s=S.rama.sb,t=key(noon());clearTimeout(sbT);if(s.n>=33){s.n=0;if(s.i<2)s.i++}s.n++;s.d[t]=(s.d[t]||0)+1;sbA-=360/33;navigator.vibrate?.(s.n===33?[30,40,30]:8);const end=s.n===33;end?sndBell():sndTick();save();vSb();
  if(end&&s.i<2)sbT=setTimeout(()=>{if(s!==S.rama.sb||s.n!==33)return;s.i++;s.n=0;save();vSb();if(!calm.matches)$('#sbT').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,easing:EO})},1100);
  if(calm.matches)return;$('#sbN').animate([{transform:'scale(1.22)'},{transform:'none'}],{duration:260,easing:EO});$('#sbR').animate([{opacity:.6,transform:'scale(.9)'},{opacity:0,transform:'scale(1.24)'}],{duration:520,easing:EO});$('#sbI').animate([{transform:'rotate(0)'},{transform:'rotate(7deg)'},{transform:'rotate(-4deg)'},{transform:'none'}],{duration:620,easing:'ease-out'});
  if(end)document.querySelectorAll('#sbG>g').forEach((g,i)=>g.animate([{transform:'none',filter:'none'},{transform:'scale(1.4)',filter:'brightness(1.7)'},{transform:'none',filter:'none'}],{duration:460,delay:i*14,easing:EO}))};
$('#sbP').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;clearTimeout(sbT);Object.assign(S.rama.sb,{i:+i,n:0});save();vSb();rFoc(`#sbP [data-i="${i}"]`)};
$('#sbZ').onclick=()=>{clearTimeout(sbT);S.rama.sb.n=0;save();vSb()};

/* الزكاة والصدقة: بتتحسب في مصروف اليوم */
/* بعد العيد بشهر ونص لسه بنحسب على رمضان اللي فات */
const zkS=()=>{const R=ramaInfo();return R.to>285?add(R.start,-354):R.start}, zkY=()=>zkS().getFullYear(), zkL=()=>{const a=key(add(zkS(),-60)),b=key(add(zkS(),80));return(S.rama.sad||[]).filter(x=>x.d>=a&&x.d<=b)};
const zkAdd=(a,c)=>{const t=key(noon()),id=uid();(S.spend[t]??=[]).push({id,c,a});return{id,d:t,a}}, zkDel=x=>{if(S.spend[x.d])S.spend[x.d]=S.spend[x.d].filter(i=>i.id!==x.id)};
/* حصاد رمضان: بيظهر آخر يومين في الشهر ولحد شهر بعد العيد، ولو فيه حاجة اتسجلت بس */
function hsR(){const R=ramaInfo(),t=noon(),o=ramaDayOf(t);if(o)return o>=R.len-1?{start:R.start,len:R.len}:null;if(R.to<290)return null;const F=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}),a=S.rama.adj||0,is=i=>F.formatToParts(add(t,i-a)).find(x=>x.type==='month').value==='9';let i=0;while(i>-32&&!is(i))i--;if(!is(i))return null;let n=0;while(is(i-n))n++;return{start:add(t,i-n+1),len:n}}
function hsD(){const R=hsR();if(!R)return null;const a=key(R.start),b=key(add(R.start,R.len)),D=[...Array(R.len)].map((_,i)=>key(add(R.start,i))),A=S.rama,c=klCalc(b),sum=(o,f)=>D.reduce((n,k)=>n+(o?.[k]?f(o[k]):0),0),r={R,F:D.map(k=>!!A.fast[k]),kh:c.n+ +(c.pos>=604)-klCalc(a).n,pg:D.reduce((n,k)=>n+klDay(k),0),sd:zkL().reduce((n,x)=>n+x.a,0)+(A.zf?.y===zkY()?A.zf.a:0),sb:sum(A.sb?.d,n=>n)};r.f=r.F.filter(Boolean).length;return r.f||r.pg||r.sd||r.sb?r:null}
let hsN=0;
function vHs(){const h=hsD(),E=$('#hsS');E.hidden=!h;if(!h)return;const T=[h.f&&[nDay(h.f),'صيام'],h.kh?[nKh(h.kh),nPg(h.pg)]:h.pg&&[nPg(h.pg),'قرآن'],h.sd&&[EGP(h.sd),'زكاة وصدقة'],h.sb&&[ar(h.sb),'تسبيحة']].filter(Boolean);
  E.innerHTML=`<div><h2>حصاد رمضان ${new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura-nu-arab',{year:'numeric'}).formatToParts(add(h.R.start,10)).find(x=>x.type==='year').value}</h2><p>${ramaDayOf(noon())?'الشهر عدّى هوا، تقبّل الله':'كل سنة وإنت طيب، تقبّل الله'}</p></div><ul class="hsf" aria-label="صمت ${ar(h.f)} من ${ar(h.R.len)}">${h.F.map((f,i)=>`<li class="${f?'on':''}" style="--i:${i};--fc:${FCL[(i+1)%4]}"><svg aria-hidden="true"><use href="#fan1"/></svg></li>`).join('')}</ul><dl>${T.map(([n,l],i)=>`<div style="--i:${i}"><dd>${n}</dd><dt>${l}</dt></div>`).join('')}</dl>`;
  E.classList.toggle('go',!hsN&&V==='ramadan');if(V==='ramadan')hsN=1}
function vZk(){const R=S.rama,n=R.zp||1,a=R.za||0,f=R.zf?.y===zkY(),L=zkL(),T=L.reduce((s,x)=>s+x.a,0);
  $('#zkS').innerHTML=`<div class="head"><h2>زكاة وصدقة</h2></div><div class="zkf ${f?'ok':''}"><h3>زكاة الفطر</h3>${f?`<p><b>${EGP(R.zf.a)}</b> طلعت، تقبّل الله</p><button class="btn quiet" data-z="un">رجّعها</button>`:`<div class="zkr"><span>كام فرد؟</span><div><button class="btn quiet" data-z="-" aria-label="قلّل فرد" ${n<2?'disabled':''}>−</button><b>${ar(n)}</b><button class="btn quiet" data-z="+" aria-label="زوّد فرد">+</button></div></div><label class="zkr"><span>على الفرد كام؟</span><input id="zkA" type="number" inputmode="decimal" min="0" value="${a||''}" placeholder="حسب دار الإفتا"></label><button class="btn go wide" data-z="ok" ${a?'':'disabled'}>${a?`طلّعت ${EGP(n*a)}`:'طلّعتها'}</button>`}</div>
  <div class="zks"><h3>صدقات الشهر</h3><b class="num">${EGP(T)}</b></div><div class="zkc">${[10,20,50,100].map(x=>`<button data-c="${x}" aria-label="ضيف صدقة ${ar(x)} جنيه">${ar(x)}</button>`).join('')}<button data-c="?">مبلغ تاني</button></div>${L.length?`<ul class="lst">${L.slice(-3).reverse().map(x=>`<li><span>${EGP(x.a)}<small>${when(x.d)}</small></span><button class="s7n" data-del="${x.id}" aria-label="امسح صدقة ${ar(x.a)}">×</button></li>`).join('')}</ul>`:''}`}
$('#zkS').onclick=e=>{const d=e.target.closest('button')?.dataset,R=S.rama;if(!d)return;const s=snap(),give=a=>{(S.rama.sad??=[]).push(zkAdd(a,'صدقة'));rdOn('sd',1);sndCoin();put(s,'تقبّل الله، واتحسبت في مصروف النهاردة')};
  if(d.z==='+'||d.z==='-'){R.zp=clamp((R.zp||1)+(d.z==='+'?1:-1),1,60);save();vZk();rFoc(`#zkS [data-z="${d.z}"]`)}
  else if(d.z==='ok'){const a=(R.zp||1)*R.za;R.zf={...zkAdd(a,'زكاة الفطر'),y:zkY()};sndCoin();put(s,'تقبّل الله، واتحسبت في مصروف النهاردة')}
  else if(d.z==='un'){zkDel(R.zf);delete R.zf;put(s,'رجعت',0,1)}
  else if(d.del){const x=R.sad.find(x=>x.id===d.del);zkDel(x);R.sad=R.sad.filter(y=>y!==x);put(s,'اتمسحت')}
  else if(d.c==='?')sheet({i:'i-hand',h:'صدقة',btn:'سجّلها',f:[{k:'a',l:'كام جنيه؟',t:'num',req:'اكتب المبلغ'}],ok:v=>give(+v.a)});
  else if(d.c)give(+d.c)};
$('#zkS').oninput=e=>{if(e.target.id!=='zkA')return;const a=S.rama.za=Math.max(0,+e.target.value||0),b=$('#zkS [data-z=ok]');save();b.disabled=!a;b.textContent=a?`طلّعت ${EGP((S.rama.zp||1)*a)}`:'طلّعتها'};

/* التجهيزات: قسم وتمن ويوم. اللي ليها يوم بتنزل في المهام، واللي بتتعلّم وليها تمن بتتحسب في المصروف */
const PRG=[['eat','الأكل'],['home','البيت'],['pray','العبادة'],['ppl','الناس'],['eid','العيد']],PRN=Object.fromEntries(PRG);
const PRX={eat:['قمر الدين وتمر هندي','سمبوسك وكفتة للفريزر','سكر وزيت وسمنة','كنافة وقطايف'],home:['نضافة البيت قبل الشهر','ترتيب الفريزر','مفرش وأطباق السفرة','نور البلكونة'],pray:['مصلية ومصحف للورد','أسأل على تراويح قريبة','أحضّر دعواتي','أخلّص أيام القضا'],ppl:['أصالح حد زعلان مني','أتفق على أول عزومة','أكلّم قرايبي قبل الشهر','هدية رمضان لأهلي'],eid:['هدوم العيد','كحك وبسكوت','فكة العيدية','خروجة أول يوم']};
const prG=x=>x.g||({'تمر وياميش':'eat','تخزين الفراخ واللحمة':'eat','شنطة رمضان لحد محتاج':'ppl'}[x.n]||'home');
let prF='';
function vPr(){const P=S.rama.prep??=RPX.map(n=>({id:uid(),n}));for(const x of P){const o=x.iid&&loc(x.iid);if(o&&!!o.x.done!==!!x.ok)prSet(x,!!o.x.done,1)}
  const L=P.filter(x=>!prF||prG(x)===prF).sort((a,b)=>!!a.ok-!!b.ok),dn=P.filter(x=>x.ok).length,T=P.reduce((a,x)=>a+(x.c||0),0),sp=P.reduce((a,x)=>a+(x.ok?x.c||0:0),0),has=new Set(P.map(x=>x.n)),sg=(prF?PRX[prF].map(n=>[prF,n]):PRG.flatMap(([g])=>PRX[g].slice(0,2).map(n=>[g,n]))).filter(x=>!has.has(x[1])).slice(0,3),R=ramaInfo(),fr=P.filter(x=>!x.ok&&!x.d);
  $('#rpS').innerHTML=`<div class="head"><h2>تجهيزات رمضان</h2><p>${ar(dn)} من ${ar(P.length)}</p><button class="plus" data-add="1"><svg aria-hidden="true"><use href="#i-plus"/></svg>ضيف</button></div><div class="bar"><i style="transform:scaleX(${P.length?dn/P.length:0})"></i></div>
  <div class="prf" role="group" aria-label="القسم">${[['','الكل'],...PRG].map(([k,n])=>`<button data-g="${k}" aria-pressed="${k===prF}">${n}</button>`).join('')}</div>${T?`<div class="prm"><span>هتتكلف <b>${EGP(T)}</b></span><span>اتصرف <b>${EGP(sp)}</b></span></div>`:''}
  <ul class="lst">${L.map(x=>`<li><button class="chk" data-p="${x.id}" aria-pressed="${!!x.ok}"><span class="box">${CHECK}</span><span class="lbl">${esc(x.n)}<small>${[PRN[prG(x)],x.c?EGP(x.c):'',x.d&&!x.ok?when(x.d):''].filter(Boolean).join('، ')}</small></span></button><button class="ed" data-e="${x.id}" aria-label="عدّل ${esc(x.n)}">عدّل</button></li>`).join('')||'<li class="empty">مفيش حاجة هنا لسه.</li>'}</ul>
  ${sg.length?`<div class="prs">${sg.map(([g,n])=>`<button data-s="${n}" data-sg="${g}"><svg aria-hidden="true"><use href="#i-plus"/></svg>${n}</button>`).join('')}</div>`:''}${!ramaIn()&&R.to>2&&fr.length>1?'<button class="btn quiet wide" data-sp="1">وزّعهم على الأيام اللي فاضلة</button>':''}`}
/* sync: التعليم جاي من المهمة نفسها، فمانرجعش نعلّمها */
function prSet(x,on,sync){x.ok=on;if(on&&x.c>0&&!x.sp)x.sp=zkAdd(x.c,x.n);if(!on&&x.sp){zkDel(x.sp);delete x.sp}if(!sync&&x.iid){const o=loc(x.iid);if(o)o.x.done=on}}
const prDay=(x,d)=>{if(x.iid){const o=loc(x.iid);if(o)S.items[o.k]=S.items[o.k].filter(i=>i!==o.x);x.iid=''}x.d=d||'';if(d){x.iid=uid();items(d).push({id:x.iid,title:x.n,scope:'me',done:!!x.ok})}};
function prSheet(x){sheet({i:'i-lamp',h:x?'عدّل التجهيزة':'هتجهّز إيه؟',btn:x?'احفظ التعديل':'ضيفها',f:[{k:'n',l:'الحاجة',v:x?.n,p:'زينة وفانوس',max:60,req:'اكتب هتجهّز إيه'},{k:'g',l:'القسم',t:'sel',v:x?prG(x):prF||'home',o:PRG},{k:'c',l:'هتتكلف كام؟',t:'num',v:x?.c||'',w:0},{k:'d',l:'هتعملها يوم إيه؟',t:'date',v:x?.d||'',w:0},...(x?[]:[{k:'s',l:'حطها في طلبات البيت',t:'check'}])],
  ok(v){const s=snap(),y=x&&S.rama.prep.find(i=>i.id===x.id),o=y||{id:uid()},was=!!o.ok;if(was)prSet(o,false,1);Object.assign(o,{n:v.n,g:v.g,c:v.c||0});if(was)prSet(o,true,1);if(!y)S.rama.prep.push(o);prDay(o,v.d);if(v.s&&!S.shop.some(i=>i.t===v.n&&!i.d))S.shop.push({id:uid(),t:v.n});put(s,v.d?'اتحفظت، ونزلت في المهام':'اتحفظت')},
  del:x?()=>{const s=snap(),y=S.rama.prep.find(i=>i.id===x.id);prSet(y,false,1);prDay(y,'');S.rama.prep=S.rama.prep.filter(i=>i!==y);put(s,'اتمسحت')}:0,delTxt:'امسحها'})}
$('#rpS').onclick=e=>{const d=e.target.closest('button')?.dataset,P=S.rama.prep;if(!d)return;const f=i=>P.find(x=>x.id===i);
  if(d.p){const s=snap(),x=f(d.p);prSet(x,!x.ok);if(x.ok)sndTick();if(x.c)put(s,x.ok?'اتجهّزت، واتحسبت في مصروف النهاردة':'رجعت');else{save();vPr()}rFoc(`#rpS [data-p="${d.p}"]`)}
  else if(d.e)prSheet(f(d.e));else if(d.add)prSheet();else if(d.g!=null){prF=d.g;vPr();rFoc(`#rpS [data-g="${d.g}"]`)}
  else if(d.s){const s=snap();P.push({id:uid(),n:d.s,g:d.sg});put(s,'اتضافت')}
  else if(d.sp){const s=snap(),L=P.filter(x=>!x.ok&&!x.d),n=ramaInfo().to-1;L.forEach((x,i)=>prDay(x,key(add(noon(),1+Math.floor(i*n/L.length)))));put(s,'اتوزّعوا، ونزلوا في المهام')}};

/* تقويم الموبايل: ملف مواعيد، والموبايل نفسه هو اللي بيرن حتى والموقع مقفول */
function icsGet(name,L){if(!L.length)return toast('مفيش مواعيد جاية بساعتها');
  const z=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),x=s=>String(s).replace(/([\\;,])/g,'\\$1').replace(/\s*\n\s*/g,' '),fo=l=>{const c=[...l],o=[];while(c.length)o.push(c.splice(0,34).join(''));return o.join('\r\n ')},n=z(new Date());
  const T=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Yawmy//AR','CALSCALE:GREGORIAN',...L.flatMap(e=>['BEGIN:VEVENT',`UID:${e.u}@yawmy`,`DTSTAMP:${n}`,`DTSTART:${z(e.at)}`,`DTEND:${z(new Date(+e.at+(e.len||10)*6e4))}`,fo(`SUMMARY:${x(e.t)}`),'BEGIN:VALARM','ACTION:DISPLAY',fo(`DESCRIPTION:${x(e.t)}`),`TRIGGER:-PT${e.al||0}M`,'END:VALARM','END:VEVENT']),'END:VCALENDAR',''].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([T],{type:'text/calendar;charset=utf-8'}));a.download=`yawmy-${name}.ics`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast(`نزلوا ${ar(L.length)} تنبيه، افتح الملف من موبايلك`)}
const icsAt=(d,m)=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),m/60|0,m%60), icsNew=l=>l.filter(e=>e.at>new Date());
function icsRama(){const o=ramaNt();return icsNew(RD().flatMap(x=>{const v=imV(x.d);return[o.suh&&{u:'suh'+x.k,t:'المسحراتي: قوم اتسحّر',at:icsAt(x.d,v.f-o.lead)},o.ims&&{u:'ims'+x.k,t:'الإمساك',at:icsAt(x.d,v.im)},o.ift&&{u:'ift'+x.k,t:`الفطار، ${ar(x.i)} رمضان`,at:icsAt(x.d,v.g)}].filter(Boolean)}))}
function icsAll(){const N=noon(),ld=ntP().lead,E=[];for(let i=0;i<60;i++){const d=add(N,i),k=key(d);
    for(const x of S.items[k]||[])if(x.time&&!x.done)E.push({u:x.id+k,t:x.title,at:icsAt(d,mins(x.time)),len:30,al:ld});
    if(i<30){if(!modOff('mood'))for(const m of S.meds)if(m.t&&mdLive(m,k))E.push({u:'m'+m.id+k,t:`ميعاد ${m.n}`,at:icsAt(d,mins(m.t))});
      if(!modOff('study'))for(const s of S.subj)for(const l of s.lec||[])if(l.t&&+l.d===d.getDay())E.push({u:'l'+l.id+k,t:`${l.k} ${s.n}`,at:icsAt(d,mins(l.t)),len:90,al:ld})}
    if(!modOff('body'))for(const v of S.visits)if(!v.ok&&v.d===k&&v.t)E.push({u:'v'+v.id,t:`${VK[v.k][0]}: ${v.n}`,at:icsAt(d,mins(v.t)),len:30,al:ld})}
  return icsNew(E)}
$('#ntIcs').onclick=()=>icsGet('mawaeed',icsAll());

/* اللي بيوصل للجرس من رمضان: اللي جاي بس بيظهر، والباقي بيرن في وقته */
function ramaBell(P,N,n){const R=ramaInfo(),o=ramaNt(),d=ramaDayOf(N),A=S.rama;
  if(!d){const l=Math.max(0,(A.owe||0)-(A.qd||[]).length),q=(A.prep||[]).filter(x=>!x.ok);if(R.to>0&&R.to<=45&&l)P('rama','owe',`عليك ${nDay(l)} قضا`,`رمضان بعد ${nDay(R.to)}`,'soon',{go:'ramadan'});if(R.to>0&&R.to<=10&&q.length)P('rama','prep','تجهيزات رمضان',q.slice(0,3).map(x=>x.n).join('، '),'soon',{go:'ramadan'});return}
  if(d===R.len&&hsD())P('rama','hs','حصاد رمضان جاهز','شوف عملت إيه في الشهر','day',{go:'ramadan'});
  const v=imV(N),rd=klDay(key(N)),gp=kmNeed(N).need,a=mins(prayers(N)[2][1])+30;
  [o.suh&&['suh',v.f-o.lead,v.im-1,'المسحراتي',`اصحى يا ${S.name||'نايم'}، وحّد الدايم`,'drum'],o.ims&&['ims',v.im,v.f,'الإمساك','آخر بُق مية'],o.wrd&&(gp?rd<gp:!rd&&!S.rama.kg)&&['wrd',a,v.g-1,'وردك من الختمة',gp?`فاضل ${nPg(gp-rd)}`:'لسه ماسجلتش قراية النهاردة'],o.ift&&['ift',v.g,v.g+20,'مدفع الفطار','المغرب أدّن، صوم مقبول','boom']]
    .filter(z=>z&&n<=z[2]).forEach((z,i)=>P('rama',z[0],z[3],n>=z[1]?z[4]:hmOf(z[1]),n>=z[1]?'now':'day',{m:z[1],msg:z[4],snd:z[5],go:'ramadan',h:i>0}));
  if(n>=1260){const L=rdL(),x=L.filter(q=>!(A.day?.[key(N)]||[]).includes(q[0]));if(x.length)P('rama','day','يومك في رمضان',`لسه ${x.slice(0,3).map(q=>q[1]).join('، ')}`,'soon',{go:'ramadan'})}
  if(d>R.len-5&&A.zf?.y!==zkY())P('rama','zf','زكاة الفطر','قبل صلاة العيد','day',{go:'ramadan'});}

const vR2=()=>{vFan();vRd();vKm();vIm();vMs();vSb();vZk();vPr();vHs()};
VIEWS.ramadan=()=>{vRama();vRmx();vR2()};
/* المتصفح مابيسمحش بصوت غير بعد أول لمسة: بنجهّزه معاها عشان التنبيه يرن في وقته */
addEventListener('pointerdown',()=>{if(ntOn()||V==='ramadan')try{ctx();ntAc??=new AudioContext();ntAc.resume()}catch{}},{capture:true});
