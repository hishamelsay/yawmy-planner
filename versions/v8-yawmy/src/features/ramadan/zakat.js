/* الزكاة والصدقة: بتتحسب في مصروف اليوم */
/* بعد العيد بشهر ونص لسه بنحسب على رمضان اللي فات */
const zkS=()=>{const R=ramaInfo();return R.to>285?add(R.start,-354):R.start}, zkY=()=>zkS().getFullYear(), zkL=()=>{const a=key(add(zkS(),-60)),b=key(add(zkS(),80));return(S.rama.sad||[]).filter(x=>x.d>=a&&x.d<=b)};
const zkAdd=(a,c)=>{const t=key(noon()),id=uid();(S.spend[t]??=[]).push({id,c,a});return{id,d:t,a}}, zkDel=x=>{if(S.spend[x.d])S.spend[x.d]=S.spend[x.d].filter(i=>i.id!==x.id)};
