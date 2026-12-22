/* Harlyn Surf School home: small enhancements. The page works without this file. */
(() => {
  const d = document, root = d.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;

  /* reveal on scroll: one observer, nothing hidden without JS */
  if (!calm && 'IntersectionObserver' in window) {
    root.classList.add('js-rv');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    d.querySelectorAll('[data-rv]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.98) el.classList.add('in'); else io.observe(el);
    });
  }

  /* native <dialog> menu sheet */
  d.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
    const dlg = d.getElementById(b.dataset.open); if (dlg && dlg.showModal) dlg.showModal();
  }));
  d.querySelectorAll('dialog').forEach(dlg => {
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  });

  /* today's row in the beach office hours, in the school's own time zone */
  const wd = new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/London' }).format(new Date());
  const idx = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[wd];
  d.querySelectorAll('[data-hours] [data-day]').forEach(li => { if (+li.dataset.day === idx) li.setAttribute('data-today', ''); });
})();
