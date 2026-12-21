// "Taking calls now" chip: the live page says "Call from 8am-9pm any day to reserve."; this only compares the clock in Pennsylvania with those hours.
(function(){var el=document.querySelector('[data-open]');if(!el)return;
var h=+new Intl.DateTimeFormat('en-US',{hour:'numeric',hour12:false,timeZone:'America/New_York'}).format(new Date())%24;
var on=h>=8&&h<21;el.classList.add(on?'is-open':'is-shut');
var s=document.createElement('strong');s.textContent=on?'Taking calls now':'Not taking calls now';el.prepend(s)})();
