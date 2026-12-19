if(!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches)document.querySelectorAll('.fx-glow').forEach(g=>{const cs=[...g.children];
g.addEventListener('pointermove',e=>{for(const c of cs){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}},{passive:true})})
