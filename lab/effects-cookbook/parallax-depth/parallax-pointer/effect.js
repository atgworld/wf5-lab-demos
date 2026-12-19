const pp=document.querySelector('.fx-pp');if(pp&&matchMedia('(hover:hover) and (pointer:fine) and (min-width: 0px)').matches){
pp.addEventListener('pointermove',e=>{const r=pp.getBoundingClientRect();pp.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);pp.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)},{passive:true});
pp.addEventListener('pointerleave',()=>{pp.style.setProperty('--mx',0);pp.style.setProperty('--my',0)})}
