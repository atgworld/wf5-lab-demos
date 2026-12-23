// native <dialog> menu + lightbox, rail arrows
const $=(s,r=document)=>r.querySelector(s),menu=$('#menu'),lb=$('#lb'),track=$('.rail__track');
$('[data-open=menu]').addEventListener('click',()=>menu.showModal());
menu.addEventListener('click',e=>{if(e.target===menu||e.target.closest('a[href^="#"]'))menu.close()});
document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>track.scrollBy({left:b.dataset.dir*track.querySelector('.sl').offsetWidth,behavior:'smooth'})));
track.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(!b)return;const i=$('img',lb);i.removeAttribute('src');i.src=b.dataset.lb;i.alt=b.dataset.alt;$('.lb__cap strong',lb).textContent=b.dataset.name;$('.lb__cap span',lb).textContent=b.dataset.cat;$('.lb__cap a',lb).href=b.dataset.url;lb.showModal()});
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});

/* exclusive accordions: keep the tapped row where the finger is when the open panel above it closes */
(function(){document.querySelectorAll('details[name] > summary').forEach(function(s){s.addEventListener('click',function(){var t=s.getBoundingClientRect().top;requestAnimationFrame(function(){requestAnimationFrame(function(){var d=s.getBoundingClientRect().top-t;if(Math.abs(d)>2)scrollBy({top:d,behavior:'instant'})})})})})})();

/* rail arrows: disabled at the ends */
(function(){var p=document.querySelector('[data-dir="-1"]'),n=document.querySelector('[data-dir="1"]');function u(){p.disabled=track.scrollLeft<=2;n.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-2}track.addEventListener('scroll',u,{passive:true});u()})();
