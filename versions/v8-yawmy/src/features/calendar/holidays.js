/* الإجازات والمواسم */
const hc={};function holiday(d){const k=key(d);if(k in hc)return hc[k];const md=k.slice(5),F={'01-07':'عيد الميلاد المجيد','01-25':'٢٥ يناير','04-25':'عيد تحرير سيناء','05-01':'عيد العمال','06-30':'٣٠ يونيو','07-23':'ثورة يوليو','10-06':'نصر أكتوبر'};
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}).formatToParts(d).map(x=>[x.type,x.value]));
  const H={'1/1':'راس السنة الهجرية','3/12':'المولد النبوي','9/1':'أول رمضان','10/1':'عيد الفطر','12/9':'وقفة عرفات','12/10':'عيد الأضحى'};
  const y=d.getFullYear(),A=y%4,B=y%7,C=y%19,e=(19*C+15)%30,g=(2*A+4*B-e+34)%7,mo=Math.floor((e+g+114)/31),da=(e+g+114)%31+1,sham=key(add(new Date(y,mo-1,da,12),14));
  return hc[k]=H[p.month+'/'+p.day]||(k===sham?'شم النسيم':F[md])||''}
