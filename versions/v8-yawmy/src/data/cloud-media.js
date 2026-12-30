/* ═════════ الصور والتسجيلات على السيرفر ═════════
   بعد كل مزامنة: اللي على الجهاز ومستخدم بيترفع مرة واحدة، واللي مستخدم وناقص هنا بينزل. الفشل مابيمسحش حاجة، وبيتجرّب المرة الجاية */
const MD_MAX=26214400;let mdBusy=null,mdSent='';
const mdSync=()=>mdBusy??=mdRun().catch(()=>{cloud.media='server'}).finally(()=>mdBusy=null);
const mdPost=(fn,headers,body)=>fetch('/api/'+fn,{method:'POST',headers,body,signal:AbortSignal.timeout(120000)});
async function mdRun(){const used=[...ksUsed()].filter(i=>/^[\w-]{1,64}$/.test(i)).sort();let up={},got=0,stop='';try{up=store.json('up')||{}}catch{}
  const here=new Set((await ksTx(0,s=>s.getAllKeys())).map(String));
  for(const id of used){let r;
    if(here.has(id)){if(up[id])continue;const b=await ksGet(id);if(!b||b.size>MD_MAX)continue;
      r=await(await mdPost('media_up',{'x-media-id':id,'content-type':b.type.split(';')[0]||'application/octet-stream'},b)).json()}
    else{const x=await mdPost('media_get',{'content-type':'application/json'},JSON.stringify({id}));
      if(x.ok&&x.headers.get('content-disposition')){await ksPut(await x.blob(),id);delete ksUrl[id];got++;r={ok:true}}else r=await x.json()}
    if(r.ok){up[id]=1;store.set('up',JSON.stringify(up))}
    else if(r.code!=='media'){stop=r.code;if(['media_closed','auth','server','deleting'].includes(r.code))break} // media: لسه ماترفعتش من جهازها
  }
  cloud.media=stop;
  const sig=used.join();if(sig!==mdSent&&(await(await mdPost('media_used',{'content-type':'application/json'},JSON.stringify({p_ids:used}))).json()).ok)mdSent=sig;
  if(got)render()}
