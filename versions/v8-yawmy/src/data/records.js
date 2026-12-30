const money3=n=>S.prefs?.hm?'•••':Number(n).toLocaleString('ar-EG');
const items=(k=key(day))=>S.items[k]??=[];
const loc=id=>{for(const k in S.items){const x=S.items[k].find(i=>i.id===id);if(x)return{k,x}}};
