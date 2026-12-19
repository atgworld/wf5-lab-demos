document.addEventListener('click',e=>{const b=e.target.closest('.fx-ripple');if(!b)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span'),
x=e.detail?e.clientX-r.left:r.width/2,y=e.detail?e.clientY-r.top:r.height/2;s.className='fx-ripple__w';s.setAttribute('aria-hidden','true');
s.style.cssText=`width:${d}px;height:${d}px;left:${x-d/2}px;top:${y-d/2}px`;b.append(s);s.addEventListener('animationend',()=>s.remove())});
