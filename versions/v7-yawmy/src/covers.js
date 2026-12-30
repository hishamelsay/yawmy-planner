/* ═════════ أغلفة البروفايل: أربع لوحات مرسومة بالكود ═════════ */
const PCV={nile:'النيل ساعة المغرب',cairo:'القاهرة بالليل',alex:'إسكندرية',nuba:'النوبة'};
function pcArt(k){
  const palm=(x,y,s,c='#1F5B3F')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round"><path d="M0 0Q8-44 2-92" stroke="#5B3A22" stroke-width="8"/><path d="M2-92Q-24-118-56-96M2-92Q-34-102-50-66M2-92Q28-118 60-96M2-92Q38-102 54-66M2-92Q-8-126-34-132M2-92Q14-126 40-130M2-92Q-12-84-20-56M2-92Q18-84 24-56" stroke="${c}" stroke-width="7"/></g>`,
    boat=(x,y,s,h='#7A3B22',v='#FFF6E3',c='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="pfdr ${c}"><path d="M-6-6V-118Q58-66 50-6Z" fill="${v}"/><path d="M-6-6V-118" stroke="#4A2A1A" stroke-width="4"/><path d="M-12-6V-80Q-40-44-42-6Z" fill="${v}" opacity=".82"/><path d="M-62-2H66Q56 20 36 20H-36Q-54 18-62-2Z" fill="${h}"/><path d="M-59 5H62" stroke="#F5B01C" stroke-width="4"/></g></g>`,
    dash=(L,c,w=4)=>`<path d="${L.map(([x,y,l])=>`M${x} ${y}h${l}`).join('')}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
    wrap=(bg,b)=>`<svg class="pfa" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="background:${bg}">${b}</svg>`,
    win=(x,y,w,h,n)=>{let p='';for(let r=0,i=n;r*18<h-22;r++)for(let c=0;c*16<w-18;c++,i++)if((i*7+r*5+c*3)%4<2)p+=`M${x+9+c*16} ${y+12+r*18}h7v9h-7z`;return`<path d="${p}" fill="${n%2?'#F5B01C':'#FFD978'}"/>`},
    minaret=(x,y,h,c)=>`<path d="M${x-7} ${y}V${y-h*.55}h-4v-7h4V${y-h*.82}h-3v-6h5L${x} ${y-h}L${x+5} ${y-h*.82-6}h5v6h-3V${y-h*.55-7}h4v7h-4V${y}Z" fill="${c}"/><path d="M${x} ${y-h}v-9" stroke="${c}" stroke-width="2.500"/>`;
  if(k==='cairo'){
    const B=[[0,150,84,1],[92,184,66,2],[166,132,74,3],[248,196,92,4],[930,176,72,5],[1010,138,80,6],[1098,190,102,7],[690,204,70,8],[848,150,74,9]];
    return wrap('linear-gradient(#0A1734,#233069 62%,#5A4A7E)',`${[[90,60],[210,92],[330,66],[420,110],[520,72],[650,104],[720,64],[905,84],[1000,66],[1120,96],[575,130],[290,130]].map(([x,y],i)=>`<circle class="pftw" cx="${x}" cy="${y}" r="${i%3?1.8:2.8}" fill="#FFF3CF"/>`).join('')}
      <path d="M322 64a30 30 0 1 0 34 42 25 25 0 1 1-34-42Z" fill="#FFE7A6"/>
      <path d="M0 236q90-34 190-14t210-22 220 6 200-8 200 14 180-10V300H0Z" fill="#1C2857"/>
      <g fill="#3C4684">${minaret(452,226,150,'#3C4684')}${minaret(618,226,150,'#3C4684')}<path d="M466 226v-42h26q4-44 43-48 39 4 43 48h26v42Z"/><path d="M535 136v-14" stroke="#3C4684" stroke-width="3"/><path d="M470 184q14-20 26 0ZM574 184q14-20 26 0Z"/></g>
      <path d="M494 226v-14a8 8 0 0 1 16 0v14Zm34 0v-18a8 8 0 0 1 16 0v18Zm34 0v-14a8 8 0 0 1 16 0v14Z" fill="#F5B01C"/>
      <g><path d="M780 250l8-138h20l8 138Z" fill="#4E5A9B"/><path d="M784 184l28-22M783 208l30-24M782 232l33-26M812 184l-28-22M814 208l-30-24M815 232l-33-26M811 160l-24-20M787 160l23-20" stroke="#8D97CE" stroke-width="2"/><path d="M780 112q4-26 18-26t18 26Z" fill="#6C78BB"/><path d="M784 104h28" stroke="#F5B01C" stroke-width="3"/><path d="M798 86V60" stroke="#8D97CE" stroke-width="3"/><circle class="pftw" cx="798" cy="60" r="3.500" fill="#FF6B5E"/></g>
      ${B.map(([x,y,w,n])=>`<path d="M${x} ${y}h${w}v120h-${w}Z" fill="#0B1431"/>${win(x,y,w,82,n)}`).join('')}
      <path d="M340 220h96v60h-96ZM632 230h60v50h-60Z" fill="#0B1431"/>${win(340,220,96,40,4)}
      <path d="M0 262H1200V300H0Z" fill="#101C46"/><path d="M0 262H1200" stroke="#F5B01C" stroke-width="3" stroke-dasharray="3 27" stroke-linecap="round"/>
      ${dash([[120,276,40],[320,284,60],[470,274,34],[540,288,52],[700,278,44],[798,286,30],[930,276,60],[1080,288,46]],'#D79A3A',3)}`)}
  if(k==='alex')return wrap('linear-gradient(#8FD3EA,#DDF3F2 66%)',`<circle cx="860" cy="92" r="34" fill="#FFD35C"/>
      <path d="M150 96q26-30 56-8 34-14 46 12h-104ZM990 78q22-26 48-8 30-12 42 12h-92Z" fill="#fff" opacity=".9"/>
      <path d="M470 98q12-12 22 0 10-12 22 0M690 84q10-10 18 0 8-10 18 0M740 112q8-8 15 0 7-8 15 0" fill="none" stroke="#3E5A70" stroke-width="3" stroke-linecap="round"/>
      <path d="M0 186H1200V300H0Z" fill="#2C9CC4"/><path d="M0 214q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V300H0Z" fill="#1F86B1"/>
      <g><path d="M300 206q30-26 90-22h190q60-4 84 22Z" fill="#B98C55"/><path d="M340 190v-58h10v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h12v9h14v58ZM506 190v-58h14v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h10v67Z" fill="#E3C08A"/><path d="M412 190V88h9V76h15v12h14V76h15v12h14V76h15v12h12v102Z" fill="#F0D3A1"/><path d="M328 192v-72q14-10 28 0v72ZM580 192v-72q14-10 28 0v72Z" fill="#D4AE77"/><path d="M446 190v-30q14-20 28 0v30Z" fill="#7B5430"/><path d="M436 112h9v18h-9Zm19 0h9v18h-9Zm19 0h9v18h-9ZM368 150h8v14h-8Zm168 0h8v14h-8Z" fill="#9A713F"/><path d="M460 76V48" stroke="#5B4326" stroke-width="3"/><path d="M460 48h28v6h-28Z" fill="#C41F2B"/><path d="M460 54h28v6h-28Z" fill="#fff"/><path d="M460 60h28v6h-28Z" fill="#17233F"/></g>
      ${boat(760,214,.62,'#C41F2B','#FFFDF5')}${boat(930,236,.8,'#0E5344','#FFFDF5','b')}
      ${dash([[80,236,50],[220,250,70],[420,232,46],[560,250,66],[700,262,40],[840,260,54],[1040,240,60]],'#A9E0F0')}
      <path d="M0 276H1200V300H0Z" fill="#EAD9B8"/><path d="M0 276H1200" stroke="#C9AE7E" stroke-width="5"/><path d="${[...Array(24)].map((_,i)=>`M${25+i*50} 281v19`).join('')}" stroke="#C9AE7E" stroke-width="4"/>`);
  if(k==='nuba'){
    const H=[[236,96,70,'#3BA7C9','#F5B01C'],[340,116,92,'#F2C14E','#C41F2B'],[464,92,74,'#E8745B','#FBF6EA'],[566,128,104,'#2E9E86','#F5B01C'],[704,96,78,'#F4E3C3','#2F7FA8'],[808,112,90,'#5D7FC9','#F2C14E'],[928,94,68,'#E99A4A','#0E5344']];
    return wrap('linear-gradient(#F6C27A,#FBE4B5 70%)',`<circle cx="620" cy="92" r="38" fill="#FFF1C4"/><path d="M0 190q130-84 270-46t230-40 260 34 230-30 210 62V300H0Z" fill="#DB9A5B"/><path d="M0 222q180-52 400-30t420-6 380 26V300H0Z" fill="#C77F45"/>
      ${palm(180,246,1.05)}${palm(1040,248,1.15)}${palm(690,226,.7,'#2F7350')}
      ${H.map(([x,w,h,c,d],i)=>{const y=248-h,m=x+w/2;return`<path d="M${x} 248V${y}${i%2?`h${w}`:`Q${m} ${y-w*.52} ${x+w} ${y}`}V248Z" fill="${c}"/><path d="M${m-12} 248v-30q12-18 24 0v30Z" fill="${d}"/><path d="M${m} 248v-36" stroke="${c}" stroke-width="2"/><path d="${[...Array(Math.floor((w-12)/16))].map((_,j)=>`M${x+8+j*16} ${y+20}l8-11 8 11Z`).join('')}" fill="${d}"/><path d="M${x+11} ${y+34}h13v13h-13ZM${x+w-24} ${y+34}h13v13h-13Z" fill="#17233F" opacity=".78"/>${i%2?`<path d="M${x} ${y}l8-10 8 10ZM${x+w-16} ${y}l8-10 8 10Z" fill="${c}"/>`:''}`}).join('')}
      <path d="M0 248H1200V300H0Z" fill="#1F7F96"/><path d="M0 248H1200" stroke="#8A5A33" stroke-width="8"/>${boat(420,278,.52,'#C41F2B','#FFF6E3')}${boat(860,282,.46,'#2F7FA8','#FFF6E3','b')}
      ${dash([[90,270,60],[270,286,44],[560,272,70],[660,288,40],[980,274,54],[1100,288,40]],'#7CC6CF')}`)}
  return wrap('linear-gradient(#5B3A72,#D9606A 42%,#F9A959 66%)',`<circle cx="640" cy="172" r="62" fill="#FFE9A8"/><circle cx="640" cy="172" r="84" fill="#FFE9A8" opacity=".22"/>
      <path d="M338 194l86-94 86 94ZM462 194l58-62 58 62Z" fill="#8C4A58"/><path d="M424 100l86 94h-54ZM520 132l58 62h-38Z" fill="#6E3850"/>
      <path d="M0 190q80-22 170-10t170 4 260 2 300-4 300 8V206H0Z" fill="#4A2C49"/>${[[60,.42],[112,.5],[250,.4],[306,.34],[884,.4],[930,.5],[1130,.46]].map(([x,s])=>palm(x,192,s,'#33284A')).join('')}
      <path d="M0 200H1200V300H0Z" fill="#8E4A66"/><path d="M0 238H1200V300H0Z" fill="#5E3A63"/>
      ${dash([[590,212,100],[606,224,70],[580,238,118],[614,252,54],[592,268,96],[624,284,40]],'#FFD98E',5)}${dash([[120,222,60],[260,244,44],[400,226,52],[430,272,70],[800,232,56],[900,258,70],[1040,226,50]],'#C97A7F',3)}
      ${boat(480,236,.86,'#3A2136','#FFF1D6')}${boat(800,220,.56,'#3A2136','#FFE2BE','b')}
      <path d="M0 300V262q70-22 150-6t110 44ZM1200 300V256q-90-22-160 0t-100 44Z" fill="#241A38"/>${palm(150,268,1.35,'#241A38').replace('#5B3A22','#241A38')}${palm(1050,266,1.55,'#241A38').replace('#5B3A22','#241A38')}`)}
