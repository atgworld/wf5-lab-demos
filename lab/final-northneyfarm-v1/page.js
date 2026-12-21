// food strip: previous / next buttons (touch and trackpad scroll natively)
(function(){var r=document.querySelector('.strip');if(r){document.querySelectorAll('[data-rail]').forEach(function(b){b.addEventListener('click',function(){
var c=r.querySelector('.card');var step=(c?c.getBoundingClientRect().width:400)+parseFloat(getComputedStyle(r).columnGap||24);
r.scrollBy({left:step*(+b.dataset.rail),behavior:matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches?'auto':'smooth'})})})}
// opening-hours board: "now" in the business time zone (hours are the live ones; nothing else is claimed)
var bd=document.querySelector('.board');if(!bd)return;
var now=bd.querySelector('[data-now]'),mk=bd.querySelector('[data-marker]');
function tick(){var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()),h=+p.find(function(x){return x.type==='hour'}).value,m=+p.find(function(x){return x.type==='minute'}).value,t=h+m/60;
var rows=[['Drinks',10,17],['Breakfast',10,11.5],['Lunch',12,15.5]];
var on=rows.filter(function(r){return t>=r[1]&&t<r[2]}).map(function(r){return r[0]});
if(t>=10&&t<17){bd.style.setProperty('--now',((t-10)/7).toFixed(4));bd.classList.add('is-open');bd.classList.remove('is-closed');
 now.textContent='Now: '+on.join(' · ')}
else{bd.classList.remove('is-open');bd.classList.add('is-closed');now.textContent=t<10?'Opens at 10am':'Open again at 10am'}}
tick();setInterval(tick,60000);
})();
