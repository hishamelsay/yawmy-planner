drag(top_,{start:()=>top_.classList.add('torn'),move:(x,y)=>top_.style.transform=`translate(${x}px,${Math.max(y,-12)}px) rotate(${x/18}deg)`,
  end:(x,y,v,c)=>{const back=v&&Math.sign(v)!==Math.sign(x)&&Math.abs(v)>.2,far=Math.hypot(x,Math.max(y,0))>130;
    if(!c&&!back&&(far||Math.abs(v)>.5))tear(Math.sign(x)||-1);else{top_.style.transform='';top_.classList.remove('torn')}}});
$('#tear').onclick=()=>tear();
$('#prev').onclick=()=>{setDay(add(day,-1));if(!calm.matches)top_.animate([{transform:'translateY(36px) rotate(3deg)',opacity:0},{transform:'none',opacity:1}],{duration:280,easing:'cubic-bezier(.23,1,.32,1)'})};


$('#week').onclick=e=>{const b=e.target.closest('button');if(b)setDay(add(satOf(day),+b.dataset.k))};
