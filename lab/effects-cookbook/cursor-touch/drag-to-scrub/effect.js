document.querySelectorAll('.fx-scrub').forEach(s=>{const fr=[...s.querySelectorAll('.f')],r=s.querySelector('input'),n=fr.length;let cur=-1,sx=null,s0=0;
const show=i=>{i=((i%n)+n)%n;if(i===cur)return;if(fr[cur])fr[cur].removeAttribute('data-on');fr[i].setAttribute('data-on','');cur=i;r.value=i};show(0);
r.addEventListener('input',()=>show(+r.value));
s.addEventListener('pointerdown',e=>{if(e.target===r)return;sx=e.clientX;s0=cur;s.setPointerCapture(e.pointerId)});
s.addEventListener('pointermove',e=>{if(sx!=null)show(s0+Math.round((e.clientX-sx)/(+s.dataset.px||14)))});
for(const t of ['pointerup','pointercancel'])s.addEventListener(t,()=>sx=null)})
