/* ── مواقيت القاهرة (طريقة الهيئة المصرية ١٩٫٥/١٧٫٥) ── */
function prayers(d){const R=Math.PI/180,[lat,lng]=GOV[S.gov]||GOV['القاهرة'],s=x=>Math.sin(x*R),c=x=>Math.cos(x*R);
  const u=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12);
  const tz=(+new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'numeric',hourCycle:'h23'}).format(u))-12;
  const D=(u-Date.UTC(2000,0,1,12))/864e5,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*s(g)+.02*s(2*g),e=23.439-.00000036*D;
  let ra=Math.atan2(c(e)*s(L),c(L))/R/15;const dec=Math.asin(s(e)*s(L))/R;let eq=((q/15-ra)%24+24)%24;if(eq>12)eq-=24;
  const n=12+tz-lng/15-eq,T=a=>Math.acos((-s(a)-s(dec)*s(lat))/(c(dec)*c(lat)))/R/15,asr=-Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*R)))/R;
  return[['الفجر',n-T(19.5)],['الضهر',n],['العصر',n+T(asr)],['المغرب',n+T(.833)],['العشا',n+T(17.5)]].map(([a,x])=>{const m=Math.round(x*60);return[a,`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`]})}
