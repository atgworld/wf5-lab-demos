if(!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches)document.querySelectorAll('.fx-tilt').forEach(c=>{
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,m=+c.dataset.max||10;
c.style.setProperty('--rx',((.5-py)*2*m).toFixed(2)+'deg');c.style.setProperty('--ry',((px-.5)*2*m).toFixed(2)+'deg');c.style.setProperty('--gx',px*100+'%');c.style.setProperty('--gy',py*100+'%')},{passive:true});
c.addEventListener('pointerleave',()=>{c.style.removeProperty('--rx');c.style.removeProperty('--ry')})})
