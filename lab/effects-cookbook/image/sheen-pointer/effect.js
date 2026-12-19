if(!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches)document.querySelectorAll('.fx-sheen').forEach(c=>{
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--fx-sp',((e.clientX-r.left)/r.width*140-20)+'%')},{passive:true});
c.addEventListener('pointerleave',()=>c.style.removeProperty('--fx-sp'))})
