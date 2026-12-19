document.querySelectorAll('.fx-fc').forEach(root=>{const chips=[...root.querySelectorAll('[data-f]')],items=[...root.querySelectorAll('li[data-k]')];
items.forEach((li,i)=>li.style.viewTransitionName='fx-fc-'+i);
root.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const f=b.dataset.f;
const go=()=>{chips.forEach(c=>c.setAttribute('aria-pressed',c===b));items.forEach(li=>li.hidden=!(f==='*'||li.dataset.k===f))};
document.startViewTransition?document.startViewTransition(go):go()})})
