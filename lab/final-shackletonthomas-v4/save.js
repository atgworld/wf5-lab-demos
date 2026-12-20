/* OWNER DECISION PENDING: the Save feature (UI only; stored in this browser's local storage; no account, no server).
   Strings: Save, Saved, Saved pieces, Clear. Delete this file, save.css and the markup flagged data-feature="save" to remove it. */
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
