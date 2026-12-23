/* PDH B: reveal, scroll-lit steps, menu close, open-now line. No libraries. */
(function(){
  var d=document,root=d.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;
  if(!calm&&'IntersectionObserver' in window){
    root.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    d.querySelectorAll('[data-rv]').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight*.98)el.classList.add('in');else io.observe(el)});
    /* steps light up while they sit in the middle band of the screen */
    var li=d.querySelectorAll('.lit li');
    if(li.length){var so=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'-38% 0px -38% 0px'});li.forEach(function(x){so.observe(x)})}
  } else d.querySelectorAll('.lit li').forEach(function(x){x.classList.add('on')});
  var m=d.getElementById('menu');if(m)m.addEventListener('click',function(ev){if(ev.target.closest('a')&&m.hidePopover)m.hidePopover()});
  var st=d.querySelector('[data-status]');
  if(st){try{
    var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Dublin',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};
    f.forEach(function(p){o[p.type]=p.value});
    var day=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),mins=(+o.hour%24)*60+ +o.minute,wk=day>0&&day<6,open=wk&&mins>=450&&mins<1020;
    st.dataset.open=open?'1':'0';
    st.textContent=open?'Open now, until 17:00':(wk&&mins<450?'Closed, opens today at 07:30':(day===5&&mins>=1020||day===6||day===0?'Closed, opens Monday at 07:30':'Closed, opens tomorrow at 07:30'));
  }catch(e){}}
})();

/* exclusive accordions: keep the tapped row where the finger is when the open panel above it closes */
(function(){document.querySelectorAll('details[name] > summary').forEach(function(s){s.addEventListener('click',function(){var t=s.getBoundingClientRect().top;requestAnimationFrame(function(){requestAnimationFrame(function(){var d=s.getBoundingClientRect().top-t;if(Math.abs(d)>2)scrollBy({top:d,behavior:'instant'})})})})})})();
