/* ═════════ مكتبتي وكورساتي ═════════
   الاتنين في S.books: الكتاب u='p'، والكورس أي حاجة تانية. الزيادات هنا كلها اختيارية:
   st الرف (now/next/done)، sy شكل الجلدة، cv صورة الغلاف، q جمل عجبتني، rt التقييم، dn خلص يوم إيه، ln متسلّف لمين، pa كان واصل لفين قبل ما يتعلّم خلصان
   وللكورس: les أسامي الدروس، mn دقايق الدرس، nt ملاحظات. وS.lcOn الشريط اللي في الجهاز، وS.lbY هدف السنة */
const LBC=[...SC5,'#8C2F5A','#2A3442','#C58A1B'], LBV={plain:'سادة',gold:'مدهّب',old:'جلد قديم',band:'بشريط',kh:'خيامية'}, LBN={now:['بقراه دلوقتي','بتابعه دلوقتي'],next:['مستني دوره','مستني دوره'],done:['خلّصته','خلّصته']};
const LBR=['ندمان على وقتي','يعدّي','حلو','حلو قوي','لازم أرجع له تاني'], lbBk=b=>b.u==='p', lbL=bk=>S.books.filter(b=>lbBk(b)===bk), lbG=id=>S.books.find(b=>b.id===id), lbC=b=>/^[0-9a-f]{6}$/.test(b.hx)?'#'+b.hx:LBC[b.c]||LBC[0];
const lbSt=b=>b.at>=b.tot?'done':b.st==='next'||b.st==='now'?b.st:b.at?'now':'next', lbH=b=>[...String(b.id)].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7), lbNm=(b,n=60)=>b.n.length>n?b.n.slice(0,n-1)+'…':b.n;
/* بقاله كام يوم ماتلمسش. التراب بينزل بعد أسبوعين */
const lbIdle=b=>{const k=Object.keys(b.log||{}).sort().pop()||b.ad;return k?Math.max(0,rvLate(k)):0}, lbDust=b=>lbSt(b)==='now'&&!b.ln&&lbIdle(b)>=14;
function lbMove(b,to){const f=lbSt(b),t=key(noon());if(f===to)return;if(to==='done'){b.pa=b.at;b.at=b.tot;b.dn=t}else{if(f==='done'){b.at=b.pa??0;if(b.at>=b.tot)b.at=0;delete b.dn;delete b.pa}b.st=to}if(S.lcOn===b.id&&to==='next')S.lcOn='-'}
/* نصيب النهاردة من الكتاب، واللي اتقرا منه */
const lbDay=b=>{const k=key(noon()),dn=b.log[k]||0,rem=b.tot-b.at+dn,n=b.end?-rvLate(b.end):-1;return{dn,need:Math.min(rem,n>=0?Math.ceil(rem/(n+1)):b.dg||10)}};
const lbSay=(b,to)=>to==='done'?`خلّصت «${lbNm(b,30)}»، مبروك`:lbBk(b)?to==='now'?'نزل على الترابيزة، قراية ممتعة':'رجع يستنى دوره':to==='now'?'الشريط مع اللي بتابعهم':'رجع يستنى دوره';
const lbPut=(id,f,msg)=>{const s=snap(),b=lbG(id);if(!b)return;const m=f(b);put(s,m||msg);lbRe()};
