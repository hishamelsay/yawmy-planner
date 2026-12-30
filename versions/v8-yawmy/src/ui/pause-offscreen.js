/* الأنيميشن بيقف لما الكارت يخرج من الشاشة */
{const io=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));document.querySelectorAll('.card,.scene').forEach(c=>io.observe(c))}
