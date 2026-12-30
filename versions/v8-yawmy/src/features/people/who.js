/* ═════════ هوية كل شخص ═════════
   المفتاح: pid لو متسجل على السجل، وإلا الاسم نفسه. فكل القديم بيفضل مكانه من غير ترقية.
   S.ppl[المفتاح]: nt اللي تفتكره عنه، tg وصف يفرّقه، n اسمه لو المفتاح مش هو الاسم */
const pk=x=>x.pid||x.who.trim(), ppTg=k=>S.ppl?.[k]?.tg||'', pLb=(n,k)=>ppTg(k)?`${n} (${ppTg(k)})`:n, pN=x=>pLb(x.who,pk(x)), pId=(n,k)=>k===n?undefined:k;
const ppSame=n=>ppAll().filter(p=>p.n===n.trim()), ppTgE=(L,t)=>!t?'اكتب وصف يفرّقه، زي: الشغل':L.some(p=>ppTg(p.k)===t)?'فيه واحد بنفس الاسم والوصف، اكتب وصف تاني':'';
/* تحت خانة الاسم: لو الاسم موجود في الدفتر اسأل أنهي واحد. nw: حد جديد دايمًا */
function whoAsk(k,nw){const w=$('#shF').elements.who,b=document.createElement('div');b.className='whq w';w.closest('label').after(b);
  const draw=k=>{const n=w.value.trim(),L=n?ppSame(n):[],on=L.some(p=>p.k===k)?k:L.length===1?L[0].k:'';b.hidden=!L.length;
    b.innerHTML=!L.length?'':`${nw?'':`<fieldset class="sf"><legend>أنهي ${esc(n)}؟</legend><div class="rad">${[...L.map(p=>[p.k,pLb(n,p.k)]),['+','واحد تاني']].map(([a,t])=>`<label><input type="radio" name="pw" value="${esc(a)}" ${a===on?'checked':''}><span>${esc(t)}</span></label>`).join('')}</div></fieldset>`}<label class="sf" ${nw?'':'hidden'}>فيه ${esc(n)} تاني، يفرّقه إيه؟<input name="ptg" maxlength="24" placeholder="الشغل" autocomplete="off"></label>`};
  w.addEventListener('input',()=>draw());b.onchange=e=>{if(e.target.name!=='pw')return;const l=b.querySelector('[name=ptg]').closest('label');l.hidden=e.target.value!=='+';if(!l.hidden)l.control.focus()};draw(k)}
/* قبل الحفظ: er غلطة، أو k المفتاح ومعاه tg لو شخص جديد */
function whoGet(v){const E=$('#shF').elements,L=ppSame(v.who);if(!L.length)return{k:v.who};const c=E.pw?E.pw.value:'+';if(!c)return{er:`فيه أكتر من ${v.who}، اختار أنهي واحد`};if(c!=='+')return{k:c};const tg=E.ptg.value.trim(),er=ppTgE(L,tg);return er?{er}:{k:uid(),tg}}
function whoSet(v,r){if(r.tg)(S.ppl??={})[r.k]={n:v.who,tg:r.tg};v.pid=pId(v.who,r.k)}
/* نقل سجلات من شخص للتاني اللي بنفس اسمه */
function ppMove(p){const L=ppSame(p.n).filter(o=>o.k!==p.k),h=(a,b)=>heSh(p.n,a,b),R=[...p.de.map(x=>[x,`${x.dir==='me'?h('سلّفته','سلّفتها'):`استلفت ${h('منه','منها')}`} ${EGP(x.a)}`,x.note,x.date]),...p.nq.map(x=>[x,`${x.dir==='in'?h('نقّطك','نقّطتك'):h('نقّطته','نقّطتها')} ${EGP(x.a)}`,x.occ,x.d]),...p.du.map(x=>[x,KD[x.k][0],'',x.d])],
  tg=on=>{$('#shF').elements.tg.closest('label').hidden=!on};
  sheet({i:'i-hand',h:`انقل لـ ${p.n} تاني`,btn:'انقل',f:[...(L.length?[{k:'to',l:`أنهي ${esc(p.n)}؟`,t:'seg',v:L[0].k,o:[...L.map(o=>[esc(o.k),esc(pLb(o.n,o.k))]),['+','واحد تاني']]}]:[]),{k:'tg',l:'يفرّقه إيه؟',p:'الشغل',max:24},...R.map(([x,t,s,d])=>({k:'r'+x.id,t:'check',l:`<span>${esc(t)}<small>${esc([s,d&&when(d)].filter(Boolean).join('، '))}</small></span>`}))],
    on(){tg(!L.length)},live(E,n){if(n==='to')tg(E.to.value==='+')},
    ok(v){const M=R.filter(([x])=>v['r'+x.id]).map(r=>r[0]),nw=!L.length||v.to==='+',er=nw&&ppTgE([p,...L],v.tg);if(er)return er;if(!M.length)return'علّم على اللي هيتنقل';const s=snap(),k=nw?uid():v.to;if(nw)(S.ppl??={})[k]={n:p.n,tg:v.tg};M.forEach(x=>{x.pid=pId(p.n,k)});put(s,`اتنقل لـ ${pLb(p.n,k)}`)}})}
