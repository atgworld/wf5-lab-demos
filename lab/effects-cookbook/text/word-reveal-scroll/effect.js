document.querySelectorAll('.fx-wr').forEach(p=>{if(p.dataset.ready)return;let n=0;(function w(el){for(const c of [...el.childNodes]){if(c.nodeType===3){const f=document.createDocumentFragment();
c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const s=document.createElement('span');s.className='w';s.style.setProperty('--i',n++);s.textContent=t;f.append(s)}});c.replaceWith(f)}else if(c.nodeType===1)w(c)}})(p);
p.style.setProperty('--n',n);p.dataset.ready=''})
