const nav=document.querySelector('.fx-tabs');if(nav){const ind=nav.querySelector('.fx-tabs__ind'),out=document.querySelector('.fx-tabs__out');
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.hasAttribute('aria-current'))return;
const go=()=>{nav.querySelector('[aria-current]').removeAttribute('aria-current');b.setAttribute('aria-current','true');b.append(ind);out.textContent=b.dataset.t};
document.startViewTransition?document.startViewTransition(go):go()})}
