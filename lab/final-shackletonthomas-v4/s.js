// two small jobs, nothing else needs script: (1) catalogue filter + sort with view transitions, (2) rail previous/next
(()=>{const g=document.getElementById('grid');if(g){const li=[...g.children],chips=[...document.querySelectorAll('.chips button')],sel=document.getElementById('sort'),cnt=document.getElementById('count');let t='';
const key={i:(a,b)=>a.dataset.i-b.dataset.i,pa:(a,b)=>a.dataset.p-b.dataset.p,pd:(a,b)=>b.dataset.p-a.dataset.p,na:(a,b)=>a.dataset.n.localeCompare(b.dataset.n),nz:(a,b)=>b.dataset.n.localeCompare(a.dataset.n)};
const pack=()=>{li.forEach(x=>{if(!x.hidden)x.style.gridRow='span '+Math.ceil(x.offsetHeight/8)})};const apply=()=>{li.sort(key[sel.value]).forEach(x=>{g.append(x);x.hidden=!!t&&x.dataset.t!==t;x.style.gridRow='auto'});pack();cnt.textContent=li.filter(x=>!x.hidden).length};
const run=()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches){const v=document.startViewTransition(apply);v.ready.catch(()=>{});v.finished.catch(()=>{})}else apply()};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{li.forEach(x=>{x.style.gridRow='auto'});pack()},120)});(document.fonts?document.fonts.ready:Promise.resolve()).then(pack);pack();chips.forEach(c=>c.addEventListener('click',()=>{t=c.dataset.t;chips.forEach(x=>x.setAttribute('aria-pressed',x===c));run()}));sel.addEventListener('change',run)}
const r=document.getElementById('rail'),p=document.getElementById('rp'),n=document.getElementById('rn');
if(r&&p&&n){const st=()=>{p.disabled=r.scrollLeft<4;n.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-4};
const by=d=>r.scrollBy({left:d*r.querySelector('li').offsetWidth*1.05,behavior:matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches?'auto':'smooth'});
p.onclick=()=>by(-1);n.onclick=()=>by(1);r.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()}})();

/* catalogue photos: once the page is idle, fetch them all (570 KB of AVIF) so a fast scroll never meets an unpainted tile */
addEventListener('load',()=>(window.requestIdleCallback||setTimeout)(()=>document.querySelectorAll('#grid img[loading=lazy]').forEach(i=>{i.loading='eager'}),{timeout:3000}));

/* drop leaf: Open / Closed jump to the matching point of the pinned scroll scene (the scene itself is pure CSS) */
(()=>{const d=document.querySelector('.dl');if(!d)return;document.querySelectorAll('.dl-ctl button').forEach(b=>b.addEventListener('click',()=>{const y=d.getBoundingClientRect().top+scrollY+(d.offsetHeight-innerHeight)*parseFloat(b.dataset.at);scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches?'auto':'smooth'})}))})();
