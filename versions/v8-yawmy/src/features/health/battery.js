/* ── البطارية ── */
const BT=[[15,'فاصل شحن، نام شوية','#E4574C','M8 14Q20 4 32 14'],[40,'على الشعرة، خد بريك','#EE8242','M9 12Q20 6 31 12'],[65,'نص نص، ماشية','#F5B01C','M9 10H31'],[89,'فايق ورايق','#5FB65A','M8 8Q20 16 32 8'],[101,'مشحون على الآخر','#1FB39A','M7 6Q20 22 33 6']],CH=[['قهوة',10],['غفوة',20],['تمشية',15],['شغل كتير',-20],['زحمة',-15],['سهر',-25]];
function batt(){const v=S.batt[key(day)]??50,b=BT.find(x=>v<x[0]),c=$('#battCard');c.style.setProperty('--lv',v);c.style.setProperty('--bc',b[2]);$('#bRange').value=v;$('#bNum').textContent=ar(v)+'٪';$('#bMouth').style.d=`path("${b[3]}")`;$('#bMouth').setAttribute('d',b[3]);$('#bSay').textContent=b[1];$('#bFace').style.color=v>=45?'#12212E':''}
$('#bChips').innerHTML=CH.map(([t,n],i)=>`<button data-i="${i}">${t}<b class="num">${n>0?'+':'−'}${ar(Math.abs(n))}</b></button>`).join('');
$('#bRange').oninput=e=>{S.batt[key(day)]=+e.target.value;batt()};$('#bRange').onchange=save;$('#bRange').onpointerdown=()=>$('#battCard').classList.add('drag');addEventListener('pointerup',()=>$('#battCard').classList.remove('drag'));
$('#bChips').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=CH[b.dataset.i][1],k=key(day);S.batt[k]=clamp((S.batt[k]??50)+n,0,100);save();batt();if(!calm.matches)$('.cell').animate(n>0?[{transform:'none'},{transform:'scale(1.035)'},{transform:'none'}]:[{transform:'none'},{transform:'translateX(6px)'},{transform:'translateX(-5px)'},{transform:'none'}],{duration:300,easing:EO})};

/* ── النوم ── */
