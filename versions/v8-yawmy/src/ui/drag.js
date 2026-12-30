function drag(el,{start,move,end}){let p;
  el.addEventListener('pointerdown',e=>{if(e.button||p)return;const m=new DOMMatrix(getComputedStyle(el).transform);p={id:e.pointerId,x:e.clientX,y:e.clientY,bx:m.e,by:m.f,on:false,lt:0,vx:0}});
  el.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!p.on){if(Math.hypot(dx,dy)<8)return;p.on=true;el.setPointerCapture(p.id);el.classList.add('drag');start?.()}
    const n=performance.now();if(e.movementX)p.vx=(e.clientX-(p.lx??p.x))/Math.max(n-(p.lt||n-16),8);p.lt=n;p.lx=e.clientX;p.dx=p.bx+dx;p.dy=p.by+dy;move(p.dx,p.dy)});
  const up=e=>{if(!p||e.pointerId!==p.id)return;const q=p;p=null;if(!q.on)return;el.classList.remove('drag');const c=e.type==='pointercancel';
    const eat=x=>{x.stopPropagation();x.preventDefault()};el.addEventListener('click',eat,true);setTimeout(()=>el.removeEventListener('click',eat,true),50);
    end(q.dx,q.dy,c||performance.now()-q.lt>50?0:q.vx,c)};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
