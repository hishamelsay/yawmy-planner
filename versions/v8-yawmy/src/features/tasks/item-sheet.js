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
