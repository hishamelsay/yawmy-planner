/* ── المصروف ── */
function money(){const l=S.spend[key(day)]??=[],s=l.reduce((a,x)=>a+x.a,0),A=isToday()?hmSafe():0,B=A?A.cap:S.budget,r=Math.round((B-s)*100)/100;
  $('#h5').textContent=isToday()?'مصروف النهاردة':'مصروف اليوم';$('#budget').textContent=A&&A.mon?`نصيب النهاردة ${money3(B)} جنيه`:`الميزانية ${money3(B)} جنيه`;$('#money').classList.toggle('over',r<0);
  $('#left').innerHTML=`${money3(Math.abs(r))} <small>${r<0?A&&A.mon?'جنيه زيادة عن نصيب النهاردة':'جنيه زيادة عن الميزانية':'جنيه فاضلين'}</small>`;$('#bar').style.transform=`scaleX(${B>0?Math.min(1,s/B):+(s>0)})`;
  $('#spent').innerHTML=l.slice(-4).reverse().map(x=>`<li>${esc(x.c)}<b class="num">${S.prefs.hm?'•••':ar(x.a)} جنيه</b><button data-id="${x.id}" aria-label="امسح ${esc(x.c)}">×</button></li>`).join('')}
const latin=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function spend(c,a,k=key(day)){(S.spend[k]??=[]).push({id:uid(),c,a});save();money()}
$('.pay').onclick=e=>{const c=e.target.dataset.cat;if(!c)return;const a=num($('#amt').value);if(!(a>0)){$('#amt').focus();return toast('اكتب المبلغ الأول، وبعدها اختار اتصرف في إيه')}spend(c,a);$('#amt').value=''};
$('#spent').onclick=e=>{const id=e.target.dataset.id;if(!id)return;const s=JSON.stringify(S),k=key(day);S.spend[k]=S.spend[k].filter(x=>x.id!==id);save();money();toast('اتمسح من المصروف',s)};
