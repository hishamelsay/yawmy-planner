if(!location.hash&&S.prefs.start&&S.prefs.start!=='today'&&ALLP().includes(S.prefs.start)&&pageOn(S.prefs.start))history.replaceState(null,'','#'+S.prefs.start);
go();tmLoad();setInterval(()=>{train();sums();bell()},30000);
/* تطبيق على الجهاز: بيفتح من غير نت، وزرار التنزيل بيظهر لو المتصفح سامح */
if('serviceWorker'in navigator&&/^http/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
{let pw=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();pw=e;$('#pwa').hidden=false});addEventListener('appinstalled',()=>{$('#pwa').hidden=true;toast('يومي بقى على جهازك')});$('#pwa').onclick=async()=>{if(!pw)return;pw.prompt();await pw.userChoice;pw=null;$('#pwa').hidden=true}}
/* غلاف مانزلش: بيتشال ويفضل المرسوم اللي تحته */
addEventListener('error',e=>{if(e.target.matches?.('img[src^="covers/"]'))e.target.remove()},true);
/* نسخة سليمة أول ما الموقع يفتح، ولو في بيانات اتلفت بنقول لصاحبها بعد ما يفتح القفل */
if(!BAD&&!noSv&&localStorage.getItem(K))kpGood(JSON.stringify(S));
{let B=BAD;if(!B)try{const r=localStorage.getItem(KB),i=r?r.indexOf('\n'):-1;if(i>0){B={...JSON.parse(r.slice(0,i)),r:r.slice(i+1)};if(B.seen){if(Date.now()-B.at>2592e6)localStorage.removeItem(KB);B=null}}}catch{}
if(B){const W={g:`رجّعنالك آخر نسخة سليمة، من ${B.ga?new Date(B.ga).toLocaleString('ar-EG',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'}):'قبل كده'}. اللي كتبته بعدها ممكن يكون ناقص.`,o:'رجّعنالك بياناتك من فيرجن أقدم من يومي، فممكن يكون فيها حاجات ناقصة.',p:'صلّحنا الجزء البايظ، والباقي زي ما هو.',n:'اللي قدامك أمثلة مش بياناتك. لو عندك نسخة احتياطية رجّعها من حسابك.'}[B.k]||'';
  const iv=setInterval(()=>{if(document.documentElement.classList.contains('lkd')||document.querySelector('dialog[open]'))return;clearInterval(iv);
    sheet({i:'i-note',h:'في بيانات اتلفت على الجهاز',note:`${W} ${noSv?'المساحة مليانة، فالحفظ واقف لحد ما تنزّل الملف التالف.':'الملف التالف محفوظ، نزّله وخليه عندك.'}`,btn:'نزّل الملف التالف',ok(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([B.r],{type:'text/plain'}));a.download=`yawmy-damaged-${key(noon())}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
      if(noSv){noSv=false;save()}else try{localStorage.setItem(KB,JSON.stringify({at:B.at,k:B.k,ga:B.ga,seen:1})+'\n'+B.r)}catch{}toast('الملف نزل في Downloads')}})},700)}}
if(localStorage.getItem(K+'.mc'))ksDb().catch(()=>{});
