/* ── الحصّالة: أكتر من هدف، والشغّال فيهم هو S.pot ── */
const potO=()=>potA().sort((a,b)=>(a.o||0)-(b.o||0));
function potUi(){const L=potO();$('#potTabs').hidden=L.length<2;$('#potTabs').innerHTML=L.map(p=>`<button data-o="${p.o||0}" aria-pressed="${p===S.pot}">${esc(p.name)}</button>`).join('');$('#potPlan').textContent=hmPlan(S.pot);$('#potEd').textContent=S.pot.by?'غيّر المعاد':'عايز توصل إمتى؟'}
function potSheet(x,q={}){sheet({i:'i-pot',h:x?`هدف «${x.name}»`:'هدف تحويش جديد',btn:x?'احفظ الهدف':'ابدأ التحويش',f:[{k:'name',l:'بتحوّش لإيه؟',v:x?.name||q.n,p:'مصيف العيلة',req:'اكتب بتحوّش لإيه'},{k:'goal',l:'محتاج كام؟',t:'num',v:x?.goal||q.a||'',w:0,req:'اكتب المبلغ'},{k:'by',l:'عايز توصل إمتى؟',t:'date',v:x?.by,w:0}],
  ok(v){const s=snap();if(x)Object.assign(x,v);else{(S.pots??=[]).push(S.pot);S.pot={...v,has:0,o:Math.max(...potA().map(p=>p.o||0))+1}}put(s,x?'الهدف اتحفظ':'هدف جديد في الحصّالة')},del:x&&S.pots?.length?()=>{const s=snap();S.pot=S.pots.pop();put(s,'الهدف اتشال')}:0,delTxt:'شيل الهدف ده'})}
$('#potNew').onclick=()=>potSheet();$('#potEd').onclick=()=>potSheet(S.pot);
$('#potTabs').onclick=e=>{const o=e.target.dataset.o;if(o==null)return;const i=(S.pots||[]).findIndex(p=>(p.o||0)===+o);if(i<0)return;const p=S.pots[i];S.pots[i]=S.pot;S.pot=p;save();render();$(`#potTabs [data-o="${o}"]`)?.focus({preventScroll:true})};
