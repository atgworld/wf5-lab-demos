// native <dialog> menu: open, close on link tap or backdrop click
const d=document.getElementById('menu');
document.querySelector('[data-open=menu]').addEventListener('click',()=>d.showModal());
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a[href^="#"]'))d.close()});
