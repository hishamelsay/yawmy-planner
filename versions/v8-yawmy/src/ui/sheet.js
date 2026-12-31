/* ═════════ v4: كارت الإضافة والتعديل ═════════
   sheet({h,f:[{k,l,t,v,o,req,w}],ok(v)→نص خطأ أو undefined,more,del,note,btn}) */
const PLUS='<svg aria-hidden="true"><use href="#i-plus"/></svg>';
let SH=null;
function sheet(o){SH=o;$('#shT').textContent=o.h;$('#shN').textContent=o.note||'';$('#shI').setAttribute('href','#'+(o.i||'i-plus'));$('#shE').textContent='';$('#shOk').textContent=o.btn||'احفظ';$('#shMore').hidden=!o.more;$('#shD').hidden=!o.del;$('#shD').textContent=o.delTxt||'امسحها';
  $('#shB').innerHTML=(o.f||[]).map(f=>{const w=f.w===0?'':'w',v=f.v??'';
    if(f.t==='seg')return`<fieldset class="sf ${w}"><legend>${f.l}</legend><div class="rad">${f.o.map(([a,b])=>`<label><input type="radio" name="${f.k}" value="${a}" ${String(a)===String(v)?'checked':''}><span>${b}</span></label>`).join('')}</div></fieldset>`;
    if(f.t==='check')return`<label class="sf ck ${w}">${f.l}<input type="checkbox" class="sw" name="${f.k}" ${v?'checked':''}></label>`;
    if(f.t==='sel')return`<label class="sf ${w}">${f.l}<select class="fin" name="${f.k}">${f.html||f.o.map(([a,b])=>`<option value="${esc(a)}" ${a===v?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
    if(f.t==='area')return`<label class="sf ${w}">${f.l}<textarea name="${f.k}" placeholder="${f.p||''}">${esc(String(v))}</textarea></label>`;
    const pw=f.t==='password';
    return`<label class="sf ${w}">${f.l}${pw?'<span class="pw">':''}<input name="${f.k}" ${f.t==='num'?'inputmode="numeric"':`type="${f.t||'text'}"`} maxlength="${f.max||80}" ${f.ac?`autocomplete="${f.ac}"`:''} placeholder="${f.p||''}" value="${esc(f.t==='num'&&v!==''?ar(v):String(v))}">${pw?'<button type="button" class="eye" aria-label="اظهر الباسورد" aria-pressed="false"><svg aria-hidden="true"><use href="#i-peye"/></svg></button></span>':''}</label>${f.after||''}`}).join('');
  o.on?.();if(!$('#sh').open)$('#sh').showModal();const i=$('#shB input:not([type=radio]),#shB textarea');if(i&&!o.del)i.focus()}
/* العين: تظهر الباسورد وتخبّيه */
$('#shB').addEventListener('click',e=>{const b=e.target.closest('.eye');if(!b)return;const i=b.previousElementSibling,on=i.type==='password';i.type=on?'text':'password';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'خبّي الباسورد':'اظهر الباسورد');b.querySelector('use').setAttribute('href',on?'#i-peyx':'#i-peye');i.focus()});
$('#shX').onclick=()=>$('#sh').close();$('#sh').onclick=e=>{const t=e.target.closest('[data-t]');if(t)$('#shF').elements.time.value=t.dataset.t};
$('#shF').onsubmit=e=>{e.preventDefault();const o=SH,F=e.target.elements,v={},more=e.submitter?.id==='shMore';
  for(const f of o.f||[]){const x=F[f.k];v[f.k]=f.t==='check'?x.checked:f.t==='num'?num(x.value):f.t==='password'?x.value:String(x.value).trim();if(f.req&&!v[f.k]){$('#shE').textContent=f.req;return x.focus?.()}}
  const er=o.ok(v);if(er?.then){const b=$('#shOk');b.disabled=true;$('#shE').textContent='';return void er.then(x=>{b.disabled=false;if(SH!==o)return;if(x)$('#shE').textContent=x;else $('#sh').close()})}if(er){$('#shE').textContent=er;return}if(more)return sheet(o.more(v));$('#sh').close()};
$('#shD').onclick=()=>{$('#sh').close();SH.del()};
const put=(s,msg,d,keep)=>{save();render();toast(msg,s,d,keep)};
