/* باب التخزين بتاع غرفة التحكم: الوضع (ليل ونهار) ورقم الجهاز بس، ومفيش بيانات ناس */
const admBox={vid:()=>{try{return localStorage.getItem('yawmy.v8.vid')||undefined}catch{}},own:()=>{try{localStorage.setItem('yawmy.v8.own','1')}catch{}},
  theme:v=>{try{if(v)localStorage.setItem('yawmy.v8.admtheme',v);return localStorage.getItem('yawmy.v8.admtheme')}catch{return null}}};
