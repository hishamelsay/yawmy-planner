/* الفوانيس */
function vFan(){const D=RD(),t=key(noon()),F=S.rama.fast,n=D.filter(x=>F[x.k]).length,c=D.find(x=>x.k===t);
  $('#fanN').textContent=n?`نوّرت ${ar(n)} من ${ar(D.length)}`:c?'دوس على فانوس النهاردة':'هتبدأ مع أول يوم';
  $('#fanL').innerHTML=D.map(x=>`<button data-k="${x.k}" style="--fc:${FCL[x.i%4]}" aria-pressed="${!!F[x.k]}" class="${x.k===t?'cur':''}" ${x.k>t?'disabled':''} aria-label="${ar(x.i)} رمضان، ${F[x.k]?'صمته':'لسه'}"><svg aria-hidden="true"><use href="#fan1"/></svg><b>${ar(x.i)}</b></button>`).join('')}
$('#fanL').onclick=e=>{const k=e.target.closest('button')?.dataset.k,F=S.rama.fast;if(!k)return;F[k]?delete F[k]:F[k]=1;save();vFan();rFoc(`#fanL [data-k="${k}"]`);
  if(F[k]){sndBell();const b=$(`#fanL [data-k="${k}"] svg`);if(!calm.matches)b.animate([{transform:'none',filter:'brightness(.4)'},{transform:'scale(1.16) rotate(-8deg)',filter:'brightness(1.6)'},{transform:'rotate(6deg)'},{transform:'none',filter:'none'}],{duration:620,easing:EO})}};
