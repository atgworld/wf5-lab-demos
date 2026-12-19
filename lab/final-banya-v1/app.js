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
  // 2
  const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/London' }).format(new Date()).slice(0, 3);
  const li = document.querySelector(`.week li[data-d="${day}"]`);
  if (li) {
    li.setAttribute('aria-current', 'date');
    const hrs = document.getElementById('today-hours');
    hrs.textContent = day === 'Sun' ? '10:00 am – 10:00 pm' : '10:00 am – 11:00 pm';
    hrs.parentElement.hidden = false;
  }
  // 3
  const rail = document.querySelector('.rail');
  document.querySelectorAll('.rail-ctl button').forEach(b => b.addEventListener('click', () => {
    const card = rail.querySelector('blockquote');
    rail.scrollBy({ left: +b.dataset.dir * (card.getBoundingClientRect().width + 24), behavior: 'smooth' });
  }));
})();
