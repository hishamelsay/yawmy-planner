/* ═════════ المتكرر ═════════ */
/* الميعاد الجاي: بعد اليوم اللي خلص، وعمره ما ينزل في يوم فات */
function repNext(k,x){const t=key(noon()),dom=x.dom||+k.slice(8);let d=dk(k),i=0;const ok=()=>x.rep==='work'?d.getDay()<5:x.rep==='days'&&x.rd?.length?x.rd.includes(d.getDay()):true;
  do{if(x.rep==='month'){const f=new Date(d.getFullYear(),d.getMonth()+1,1,12);d=new Date(f.getFullYear(),f.getMonth(),Math.min(dom,new Date(f.getFullYear(),f.getMonth()+1,0).getDate()),12)}else d=add(d,x.rep==='week'?7:1)}while((!ok()||key(d)<t)&&++i<4000);return key(d)}
/* رقم الجاية طالع من رقم الأصل، فلو اتعلّمت على جهازين بتنزل مرة واحدة */
function repId(i){const m=/^(.*)-r(\d+)$/.exec(i),b=m?m[1]:String(i);let n=m?+m[2]+1:2;const id=()=>`${b}-r${n}`;while(loc(id())||S.later.some(x=>x.id===id()))n++;return id()}
function mark(x,k=key(day)){x.done=!x.done;x.st=x.done?'done':'todo';if(x.done)x.dn=key(noon());else delete x.dn;
  if(x.tp){const q=subjOf(x.tp.s)?.topics.find(t=>tpIs(x,x.tp.s,t));if(q&&!!q.d!==!!x.done)tpSet(q,x.done)}
  if(x.done&&x.rep&&!x.nx){if(x.rep==='month')x.dom??=+k.slice(8);const c={...x,id:repId(x.id),done:false,st:'todo',subs:(x.subs||[]).map(s=>({...s,d:0}))};delete c.nx;delete c.mv;delete c.dn;items(repNext(k,x)).push(c);x.nx=c.id}
  /* رجعت فيها: النسخة الجاية بتتشال معاها */
  else if(!x.done&&x.nx){const o=loc(x.nx);if(o&&!o.x.done)S.items[o.k]=S.items[o.k].filter(i=>i!==o.x);delete x.nx}}
