if(matchMedia('(hover:hover) and (pointer:fine) and (min-width: 0px)').matches){
const bs=[...document.querySelectorAll('.fx-mag')];
addEventListener('pointermove',e=>{for(const b of bs){const k=b.getBoundingClientRect(),dx=e.clientX-(k.left+k.width/2),dy=e.clientY-(k.top+k.height/2),
near=Math.hypot(dx,dy)<(+b.dataset.radius||80)+k.width/2,s=+b.dataset.pull||.35;
b.style.setProperty('--tx',near?dx*s+'px':'0px');b.style.setProperty('--ty',near?dy*s+'px':'0px')}},{passive:true})}
