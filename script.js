(() => {
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('.nav');
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false');toggle.textContent='☰';}));
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.service-card,.gallery-grid img,.review-grid blockquote,.story-copy,.intro-main').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 document.querySelectorAll('.gallery-grid img').forEach(img=>img.addEventListener('click',()=>{const overlay=document.createElement('div');overlay.className='lightbox';overlay.innerHTML='<button aria-label="Close">×</button><img alt="">';overlay.querySelector('img').src=img.src;overlay.querySelector('button').onclick=()=>overlay.remove();overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};document.body.append(overlay)}));
 const style=document.createElement('style');style.textContent='.lightbox{position:fixed;inset:0;background:#000e;z-index:200;display:grid;place-items:center;padding:5vw}.lightbox img{max-width:90vw;max-height:85vh;object-fit:contain}.lightbox button{position:absolute;right:25px;top:15px;background:none;border:0;color:white;font-size:40px;cursor:pointer}';document.head.append(style);
})();
