document.addEventListener('click',e=>{const b=e.target.closest('.fx-flip');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);
b.querySelector('.fx-flip__a').setAttribute('aria-hidden',on);b.querySelector('.fx-flip__b').setAttribute('aria-hidden',!on)})
