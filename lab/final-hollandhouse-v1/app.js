document.querySelectorAll('.top details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.top details').forEach(o=>{if(o!==d)o.open=false})}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.top details[open]').forEach(d=>d.open=false)});
