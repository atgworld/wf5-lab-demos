// two small jobs, nothing else needs script: (1) catalogue filter + sort with view transitions, (2) rail previous/next
(()=>{const g=document.getElementById('grid');if(g){const li=[...g.children],chips=[...document.querySelectorAll('.chips button')],sel=document.getElementById('sort'),cnt=document.getElementById('count');let t='';
const key={i:(a,b)=>a.dataset.i-b.dataset.i,pa:(a,b)=>a.dataset.p-b.dataset.p,pd:(a,b)=>b.dataset.p-a.dataset.p,na:(a,b)=>a.dataset.n.localeCompare(b.dataset.n),nz:(a,b)=>b.dataset.n.localeCompare(a.dataset.n)};
const apply=()=>{li.sort(key[sel.value]).forEach(x=>{g.append(x);x.hidden=!!t&&x.dataset.t!==t});cnt.textContent=li.filter(x=>!x.hidden).length};
const run=()=>{if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches){const v=document.startViewTransition(apply);v.ready.catch(()=>{});v.finished.catch(()=>{})}else apply()};
chips.forEach(c=>c.addEventListener('click',()=>{t=c.dataset.t;chips.forEach(x=>x.setAttribute('aria-pressed',x===c));run()}));sel.addEventListener('change',run)}
const r=document.getElementById('rail'),p=document.getElementById('rp'),n=document.getElementById('rn');
if(r&&p&&n){const st=()=>{p.disabled=r.scrollLeft<4;n.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-4};
const by=d=>r.scrollBy({left:d*r.querySelector('li').offsetWidth*1.05,behavior:matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches?'auto':'smooth'});
p.onclick=()=>by(-1);n.onclick=()=>by(1);r.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()}})();

/* shortlist: save pieces while browsing (UI only, kept in this browser's local storage; names and links are the shop's own) */
(()=>{const tray=document.getElementById('tray');if(!tray)return;const K='st-saved',L=document.getElementById('tr-l'),N=document.getElementById('tr-n'),H=tray.querySelector('.tr-h');
let S=[];try{S=JSON.parse(localStorage.getItem(K)||'[]')}catch{}
const btns=[...document.querySelectorAll('.sv')];
const paint=()=>{btns.forEach(b=>{const on=S.some(x=>x.n===b.dataset.name);b.setAttribute('aria-pressed',on);b.firstElementChild.textContent=on?'Saved':'Save'});
 N.textContent=S.length;tray.hidden=!S.length;L.replaceChildren(...S.map(x=>{const li=document.createElement('li'),a=document.createElement('a');a.href=x.h;a.textContent=x.n;li.append(a);return li}));if(!S.length){L.hidden=true;H.setAttribute('aria-expanded','false')}
 try{localStorage.setItem(K,JSON.stringify(S))}catch{}};
btns.forEach(b=>b.addEventListener('click',()=>{const n=b.dataset.name,i=S.findIndex(x=>x.n===n);i<0?S.push({n,h:b.dataset.href}):S.splice(i,1);paint()}));
H.addEventListener('click',()=>{const o=L.hidden;L.hidden=!o;H.setAttribute('aria-expanded',o)});
document.getElementById('tr-c').addEventListener('click',()=>{S=[];paint()});paint()})();
/* catalogue photos: once the page is idle, fetch them all (570 KB of AVIF) so a fast scroll never meets an unpainted tile */
addEventListener('load',()=>(window.requestIdleCallback||setTimeout)(()=>document.querySelectorAll('#grid img[loading=lazy]').forEach(i=>{i.loading='eager'}),{timeout:3000}));
