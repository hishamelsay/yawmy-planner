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
