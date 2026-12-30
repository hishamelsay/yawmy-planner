/* لو الصفحة مفتوحة في تابين، الاتنين يفضلوا على نفس البيانات */
addEventListener('storage',e=>{if(e.key!==K||!e.newValue)return;PND=1;pullUI()});document.addEventListener('close',pullUI,true);
