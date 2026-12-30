/* لو الصفحة مفتوحة في تابين، الاتنين يفضلوا على نفس البيانات */
store.watch('main',v=>{if(!v)return;PND=1;pullUI()});document.addEventListener('close',pullUI,true);
