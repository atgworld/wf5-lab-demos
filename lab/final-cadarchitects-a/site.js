// native <dialog> menu: open, close on link tap or backdrop click
const d=document.getElementById('menu');
document.querySelector('[data-open=menu]').addEventListener('click',()=>d.showModal());
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a[href^="#"]'))d.close()});

/* exclusive accordions: keep the tapped row where the finger is when the open panel above it closes */
(function(){document.querySelectorAll('details[name] > summary').forEach(function(s){s.addEventListener('click',function(){var t=s.getBoundingClientRect().top;requestAnimationFrame(function(){requestAnimationFrame(function(){var d=s.getBoundingClientRect().top-t;if(Math.abs(d)>2)scrollBy({top:d,behavior:'instant'})})})})})})();
