// catalogue: filter by product type and sort by the site's own sort options. Nothing else on the page needs script.
(()=>{const g=document.getElementById('grid');if(!g)return;const li=[...g.children],chips=[...document.querySelectorAll('.chips button')],sel=document.getElementById('sort'),cnt=document.getElementById('count');let t='';
const key={i:(a,b)=>a.dataset.i-b.dataset.i,pa:(a,b)=>a.dataset.p-b.dataset.p,pd:(a,b)=>b.dataset.p-a.dataset.p,na:(a,b)=>a.dataset.n.localeCompare(b.dataset.n),nz:(a,b)=>b.dataset.n.localeCompare(a.dataset.n)};
const apply=()=>{li.sort(key[sel.value]).forEach(x=>{g.append(x);x.hidden=!!t&&x.dataset.t!==t});cnt.textContent=li.filter(x=>!x.hidden).length};
const run=()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches){const v=document.startViewTransition(apply);v.ready.catch(()=>{});v.finished.catch(()=>{})}else apply()};
chips.forEach(c=>c.addEventListener('click',()=>{t=c.dataset.t;chips.forEach(x=>x.setAttribute('aria-pressed',x===c));run()}));sel.addEventListener('change',run)})();
