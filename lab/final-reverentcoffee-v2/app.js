// Tiny JS: announcement bar close and the roast filter (view transition when motion is allowed). Today's hours, reveals and the footer wordmark are the kit's (finesse.js).
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$('#barx')?.addEventListener('click',()=>{$('#bar').hidden=true});
const chips=$$('.chips button'),cards=$$('.pcard');
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches&&document.startViewTransition;
const cnt=$('#count');
function apply(f){chips.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===f)));cards.forEach(c=>{c.hidden=!(f==='all'||c.dataset.roast===f)});if(cnt)cnt.textContent=cards.filter(c=>!c.hidden).length+' coffees'}
function setFilter(f){const run=()=>apply(f);motion()?document.startViewTransition(run):run()}
chips.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.f)));
$$('a[data-roast]').forEach(a=>a.addEventListener('click',()=>{apply(a.dataset.roast)}));
apply('all');
// hidden beats are not decoded until they show: decode the four hero bags now so no beat ever arrives empty
$$('.bagstage img').forEach(i=>i.decode&&i.decode().catch(()=>{}));
