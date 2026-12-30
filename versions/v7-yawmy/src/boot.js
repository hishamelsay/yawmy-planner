if(!location.hash&&S.prefs.start&&S.prefs.start!=='today'&&ALLP().includes(S.prefs.start)&&pageOn(S.prefs.start))history.replaceState(null,'','#'+S.prefs.start);
go();tmLoad();setInterval(()=>{train();sums();bell()},30000);
/* تطبيق على الجهاز: بيفتح من غير نت، وزرار التنزيل بيظهر لو المتصفح سامح */
if('serviceWorker'in navigator&&/^http/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
{let pw=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();pw=e;$('#pwa').hidden=false});addEventListener('appinstalled',()=>{$('#pwa').hidden=true;toast('يومي بقى على جهازك')});$('#pwa').onclick=async()=>{if(!pw)return;pw.prompt();await pw.userChoice;pw=null;$('#pwa').hidden=true}}
