// native <dialog> menu + lightbox, rail arrows
const $=(s,r=document)=>r.querySelector(s),menu=$('#menu'),lb=$('#lb'),track=$('.rail__track');
$('[data-open=menu]').addEventListener('click',()=>menu.showModal());
menu.addEventListener('click',e=>{if(e.target===menu||e.target.closest('a[href^="#"]'))menu.close()});
document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>track.scrollBy({left:b.dataset.dir*track.querySelector('.sl').offsetWidth,behavior:'smooth'})));
track.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(!b)return;const i=$('img',lb);i.src=b.dataset.lb;i.alt=b.dataset.alt;$('.lb__cap strong',lb).textContent=b.dataset.name;$('.lb__cap span',lb).textContent=b.dataset.cat;$('.lb__cap a',lb).href=b.dataset.url;lb.showModal()});
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
