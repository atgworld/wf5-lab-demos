document.querySelectorAll('.fx-hz').forEach(f=>f.addEventListener('pointermove',e=>{const r=f.getBoundingClientRect(),i=f.firstElementChild;
i.style.setProperty('--ox',(e.clientX-r.left)/r.width*100+'%');i.style.setProperty('--oy',(e.clientY-r.top)/r.height*100+'%')},{passive:true}))
