/* ── المهام ── */
let F='today',SC='all',sel='';const REP={'':'مرة واحدة',day:'كل يوم',work:'أيام الشغل (الأحد للخميس)',week:'كل أسبوع',days:'أيام معينة',month:'كل شهر'};
const when=k=>{const n=Math.round((dk(k)-noon())/864e5);return n===0?'النهاردة':n===1?'بكرة':n===-1?'امبارح':fmt(dk(k),{weekday:'long',day:'numeric',month:'long'})};
const refresh=()=>{save();render()};
