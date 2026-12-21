// page layer: (1) strip travel distance for the pinned line-up, (2) budget ruler. No reveal code here (the kit owns reveals).
(function(){
  var sec=document.querySelector('.k-line'); if(!sec) return;
  var strip=sec.querySelector('.k-strip'), rail=sec.querySelector('.k-line__rail');
  function measure(){
    var shift=Math.max(0,strip.scrollWidth-document.documentElement.clientWidth+40);
    rail.style.setProperty('--shift',shift+'px');
  }
  measure(); addEventListener('resize',measure);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measure);
  addEventListener('load',measure);
  var imgs=strip.querySelectorAll('img'); imgs.forEach(function(i){ if(!i.complete) i.addEventListener('load',measure,{once:true}); });

  var input=sec.querySelector('.k-ruler input'), out=sec.querySelector('.k-ruler__o'), count=sec.querySelector('.k-count');
  var items=[].slice.call(strip.querySelectorAll('.k-bottle'));
  function apply(){
    var v=+input.value, n=0;
    items.forEach(function(li){ var over=+li.dataset.price>v; li.classList.toggle('is-over',over); if(!over) n++; });
    out.textContent='Up to $'+v; count.textContent=n+' of '+items.length;
  }
  input.addEventListener('input',apply); apply();
})();
