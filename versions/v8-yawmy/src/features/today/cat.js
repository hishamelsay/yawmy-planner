/* ═════════ كارت النتيجة: القطة، الهزّة، وختم التقفيل ═════════ */
const JOKE=['أول يوم شغل: الجسم حضر، والروح لسه في الإجازة','الاتنين يعني اتنين قهوة، واحدة ماتكفيش','التلات: لا إحنا في الأول ولا شايفين الآخر','نص الأسبوع عدّى، والنص التاني اسمه «هخلّصه بكرة»','النهاردة الخميس، محدش يبدأ حاجة جديدة','الجمعة: الخطة الوحيدة هي الغدا','السبت: إجازة عند ناس، ومنبّه عند ناس'],
  MEOW=['نَو! يعني قوم خلّص اللي وراك','اقطع الورقة بالراحة، أنا نايمة وراها','أنا بنام ١٦ ساعة وعمري ما اتأخرت على حاجة','لو خلّصت كله، ليك عندي سمكة'];
let jk=0;
const calHint=()=>$('#calHint').textContent=`اسحب الورقة لأي ناحية عشان تقطعها. المواقيت تقريبية لـ${S.gov}.`.replace('لـال','للـ').replace('للـ','لل');
function startle(){if(calm.matches)return;
  $('.cat .body').animate([{transform:'none'},{transform:'translateY(-13px)',offset:.25},{transform:'translateY(-13px)',offset:.6},{transform:'none'}],{duration:900,easing:'cubic-bezier(.23,1,.32,1)'});
  $('.cat .eyes').animate([{transform:'none'},{transform:'scale(1.25)',offset:.25},{transform:'scale(1.25)',offset:.6},{transform:'none'}],{duration:900})}
/* البرواز متعلّق على مسمار، فبيتهز مع كل قطعة */
function swing(dir){if(!calm.matches)$('.board').animate([{transform:'none'},{transform:`rotate(${-dir*1.3}deg)`},{transform:`rotate(${dir*.8}deg)`},{transform:`rotate(${-dir*.35}deg)`},{transform:'none'}],{duration:900,easing:'ease-in-out'})}
$('#cat').onclick=()=>{const q=top_.querySelector('q'),n=jk++;q.textContent=n%2?MEOW[(n>>1)%MEOW.length]:JOKE[day.getDay()];startle();
  if(!calm.matches)q.animate([{transform:'translateY(8px)',opacity:0},{transform:'none',opacity:1}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'})};
/* الختم بينزل على الورقة القديمة وبعدها تطير */
function seal(g,txt){g.insertAdjacentHTML('beforeend',`<div class="seal"><b>${txt}</b></div>`);
  g.querySelector('.seal b').animate(calm.matches?[{opacity:0,transform:'rotate(-9deg)'},{opacity:1,transform:'rotate(-9deg)'}]:[{transform:'rotate(-16deg) scale(1.9)',opacity:0},{transform:'rotate(-9deg) scale(.96)',opacity:1,offset:.7},{transform:'rotate(-9deg)',opacity:1}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)',fill:'both'})}
