// guest-review rail: previous / next buttons (touch and trackpad scroll natively)
(function(){var r=document.querySelector('.rail');if(!r)return;
document.querySelectorAll('[data-rail]').forEach(function(b){b.addEventListener('click',function(){
var c=r.querySelector('.card');var step=(c?c.getBoundingClientRect().width:400)+parseFloat(getComputedStyle(r).columnGap||24);
r.scrollBy({left:step*(+b.dataset.rail),behavior:matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches?'auto':'smooth'})})})})();
