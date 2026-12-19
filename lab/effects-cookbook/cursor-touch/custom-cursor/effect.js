const z=document.querySelector('.fx-cursor-zone');if(z&&matchMedia('(hover:hover) and (pointer:fine)').matches){
const calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches,dot=document.createElement('i'),ring=document.createElement('i');dot.className='fx-cur-dot';ring.className='fx-cur-ring';
for(const n of [dot,ring]){n.setAttribute('aria-hidden','true');document.body.append(n)}
let x=0,y=0,rx=0,ry=0,run=false,on=false;const k=calm?1:.18;
const tick=()=>{rx+=(x-rx)*k;ry+=(y-ry)*k;ring.style.translate=rx+'px '+ry+'px';if(Math.abs(x-rx)+Math.abs(y-ry)>.1)requestAnimationFrame(tick);else run=false};
z.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;dot.style.translate=x+'px '+y+'px';if(!on){on=true;rx=x;ry=y;document.body.classList.add('fx-cur-on')}
if(!run){run=true;requestAnimationFrame(tick)}ring.classList.toggle('is-hot',!!e.target.closest('a,button,[data-cursor]'))},{passive:true});
z.addEventListener('pointerleave',()=>{on=false;document.body.classList.remove('fx-cur-on')})}
