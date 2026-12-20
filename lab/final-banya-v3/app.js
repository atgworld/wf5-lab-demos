// Tiny JS: (1) split the lead sentence into words for the scroll-lit effect, (2) mark today on the week board (London clock),
// (3) previous/next buttons for the review rail. Nothing is stored or sent.
(() => {
  // 1
  const lead = document.querySelector('.split');
  if (lead && matchMedia('(min-width: 0px)').matches && CSS.supports('animation-timeline:view()')) {
    const words = lead.textContent.trim().split(/\s+/);
    lead.setAttribute('aria-label', lead.textContent.trim());
    lead.innerHTML = words.map((w, i) => `<span class="w" style="--f:${(i / (words.length - 1)).toFixed(3)}">${w}</span>`).join(' ');
  }
  // 2 day board: today (London clock) is pressed first; any day can be pressed. It lights the live sentence for that day and
  // marks each package: Fri, Sat, Sun are "not available for online booking" (live package note); Just Banya always is.
  const names = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const today = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/London' }).format(new Date()).slice(0, 3);
  const btns = [...document.querySelectorAll('.week button')];
  const pick = day => {
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.d === day)));
    document.querySelectorAll('.daynotes p').forEach(p => p.classList.toggle('is-on', p.dataset.days.split(' ').includes(day)));
    const noOnline = ['Fri','Sat','Sun'].includes(day);
    document.querySelectorAll('.pk-list details').forEach(d => {
      const st = d.querySelector('[data-state]'), never = d.dataset.online === 'never';
      if (never || noOnline) { st.className = 'pk-state no'; st.textContent = 'Not available for online booking'; }
      else { st.className = 'pk-state'; st.textContent = ''; }
    });
  };
  btns.forEach(b => b.addEventListener('click', () => pick(b.dataset.d)));
  const tb = btns.find(b => b.dataset.d === today);
  if (tb) {
    tb.setAttribute('aria-current', 'date');
    document.querySelectorAll('[data-today-hours]').forEach(h => { h.textContent = today === 'Sun' ? '10:00 am – 10:00 pm' : '10:00 am – 11:00 pm'; h.parentElement.hidden = false; });
    pick(today);
  }
  // 3
  const rail = document.querySelector('.rail');
  document.querySelectorAll('.rail-ctl button').forEach(b => b.addEventListener('click', () => {
    const card = rail.querySelector('blockquote');
    rail.scrollBy({ left: +b.dataset.dir * (card.getBoundingClientRect().width + 24), behavior: 'smooth' });
  }));
})();
