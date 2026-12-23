/* Jerichos B: menu sheet, date guard, live breakfast line, one-shot reveal. No library. */
(()=>{
  const menu=document.getElementById('menu');
  document.querySelectorAll('[data-open=menu]').forEach(b=>b.addEventListener('click',()=>menu.showModal()));
  menu.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>menu.close()));
  menu.addEventListener('click',e=>{if(e.target===menu)menu.close()});

  // booking bar: today onwards, depart after arrive
  const a=document.querySelector('input[name=arrive]'),d=document.querySelector('input[name=depart]');
  if(a&&d){const iso=x=>x.toLocaleDateString('en-CA');a.min=iso(new Date());d.min=a.min;
    a.addEventListener('change',()=>{const n=new Date(a.value+'T12:00');n.setDate(n.getDate()+1);d.min=iso(n);if(d.value&&d.value<d.min)d.value=''})}

  // price ladder: the photo stays on the last room opened, even if the row is closed
  const lad=document.querySelector('.ladder');
  if(lad)lad.addEventListener('toggle',e=>{if(e.target.open)lad.dataset.last=e.target.id.slice(1)},true);

  // breakfast hours (08:00 to 09:30 daily) in the house's own time zone
  const s=document.getElementById('bf-status');
  if(s){const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
    const m=(+p.find(x=>x.type==='hour').value)*60+ +p.find(x=>x.type==='minute').value;
    s.textContent=m>=480&&m<=570?'Breakfast is being served now.':m<480?'Breakfast is served from 08:00 today.':'Breakfast is served again from 08:00 tomorrow.'}

  // reveal, one shot; resting state is visible
  const els=[...document.querySelectorAll('.rv')];
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));
})();
