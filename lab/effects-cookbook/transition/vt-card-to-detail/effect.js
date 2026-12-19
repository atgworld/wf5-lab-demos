const root=document.querySelector('.fx-cd');if(root){const grid=root.querySelector('.fx-cd__grid'),det=root.querySelector('.fx-cd__detail'),di=det.querySelector('.fx-cd__img'),h=det.querySelector('h3'),back=det.querySelector('[data-back]'),
calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;let last=null;
const run=(fn,done)=>{if(!document.startViewTransition){fn();done&&done();return}const t=document.startViewTransition(fn);if(done)t.finished.finally(done)};
root.addEventListener('click',e=>{const c=e.target.closest('.fx-cd__card');if(c){last=c;const im=c.querySelector('.fx-cd__img');if(!calm)im.style.viewTransitionName='fx-hero';
run(()=>{im.style.viewTransitionName='';di.className=im.className;if(!calm)di.style.viewTransitionName='fx-hero';h.textContent=c.dataset.t;grid.hidden=true;det.hidden=false;back.focus()},()=>di.style.viewTransitionName='');return}
if(e.target.closest('[data-back]')&&last){const im=last.querySelector('.fx-cd__img');if(!calm)di.style.viewTransitionName='fx-hero';
run(()=>{di.style.viewTransitionName='';if(!calm)im.style.viewTransitionName='fx-hero';det.hidden=true;grid.hidden=false;last.focus()},()=>im.style.viewTransitionName='')}})}
