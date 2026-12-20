/* finesse.js v1 : tiny helper for finesse.css. No library. No content.
   Load in <head> as a plain (non-defer) script so the arrival decision is made before first paint.
   Everything visual is CSS; this file only adds classes and sets a few custom properties,
   so a reload or a fast scroll can never leave a half-state. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;

  /* A. before first paint: mark JS present, decide whether the 1.2s arrival plays */
  root.classList.add('fn-js');
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var backForward = nav && nav.type === 'back_forward';
  var skipEnter = reduce || backForward || scrollY > 8 || location.hash.length > 1;
  if (!skipEnter) root.classList.add('fn-enter');

  function ready(fn) { d.readyState === 'loading' ? d.addEventListener('DOMContentLoaded', fn) : fn(); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }

  ready(function () {
    /* B. split words ([data-split] on a text-only element); real text kept in aria-label */
    $$('[data-split]').forEach(function (el) {
      if (el.querySelector('.fn-w')) return;
      var text = el.textContent.replace(/\s+/g, ' ').trim(), words = text.split(' ');
      el.setAttribute('aria-label', text);
      el.textContent = '';
      words.forEach(function (w, i) {
        var o = d.createElement('span'), n = d.createElement('span');
        o.className = 'fn-w'; o.setAttribute('aria-hidden', 'true');
        n.className = 'fn-w__i'; n.style.setProperty('--i', i); n.textContent = w;
        o.appendChild(n); el.appendChild(o);
        if (i < words.length - 1) el.appendChild(d.createTextNode(' '));
      });
    });

    /* C. section worlds: tell each world which colours came before it (for the shared edge and scroll colour shift) */
    var worlds = $$('.fn-world');
    function worldPrev() {
      worlds.forEach(function (w, i) {
        if (!i) return;
        var p = getComputedStyle(worlds[i - 1]);
        w.style.setProperty('--w-prev', p.getPropertyValue('--w-bg').trim() || p.backgroundColor);
        w.style.setProperty('--w-prev-ink', p.getPropertyValue('--w-ink').trim() || p.color);
      });
    }
    worldPrev();

    /* D. figures: skeleton colour from data-bg, decode before showing, never show alt or a grey block */
    $$('.fn-figure').forEach(function (f) {
      if (f.dataset.bg) f.style.setProperty('--fn-skel', f.dataset.bg);
      var m = f.querySelector('img,video'); if (!m) return;
      var ok = function () { f.classList.add('is-loaded'); }, bad = function () { f.classList.add('is-failed'); };
      if (m.tagName === 'VIDEO') { m.readyState > 1 ? ok() : m.addEventListener('loadeddata', ok, { once: true }); return; }
      m.decoding = 'async';
      if (f.hasAttribute('data-eager')) { m.loading = 'eager'; m.fetchPriority = 'high'; }
      else if (!m.hasAttribute('loading')) m.loading = 'lazy';
      var shown = function () { m.decode ? m.decode().then(ok, ok) : ok(); };
      if (m.complete) { m.naturalWidth ? shown() : (m.getAttribute('src') ? bad() : 0); }
      else { m.addEventListener('load', shown, { once: true }); m.addEventListener('error', bad, { once: true }); }
    });

    /* E. entrance order: [data-enter] elements get --e in document order (the CSS caps it) */
    $$('[data-enter]').forEach(function (el, i) { el.style.setProperty('--e', i); });

    /* F. one reveal vocabulary: IntersectionObserver adds .is-in; CSS does the motion.
          Elements already above the viewport get .is-instant (no replay). Stagger index = position within the batch. */
    var targets = $$('[data-reveal],.fn-count');
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('is-in', 'is-instant'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        var batch = entries.filter(function (e) { return e.isIntersecting || e.boundingClientRect.top < 0; })
          .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left; });
        batch.forEach(function (e, i) {
          var t = e.target;
          if (e.boundingClientRect.top < 0 && !e.isIntersecting) t.classList.add('is-instant');
          t.style.setProperty('--bi', Math.min(i, 8));
          if (!t.style.getPropertyValue('--i') && !t.querySelector('.fn-w__i')) t.style.setProperty('--i', Math.min(i, 8));
          t.classList.add('is-in'); io.unobserve(t);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      targets.forEach(function (t) { io.observe(t); });
    }

    /* G. today's hours: [data-fn-hours] holds <li data-day="0..6">; the matching row is marked and copied to [data-fn-today] */
    $$('[data-fn-hours]').forEach(function (list) {
      var tz = list.getAttribute('data-tz') || undefined, map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var day = map[new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: tz }).format(new Date())];
      var row = list.querySelector('[data-day="' + day + '"]'); if (!row) return;
      row.setAttribute('aria-current', 'date');
      var val = row.querySelector('[data-hours-value]');
      $$('[data-fn-today]').forEach(function (s) { if (val) s.textContent = val.textContent; });
    });

    /* H. footer wordmark: fit the text to the full width, then the CSS crops it at the bottom edge */
    function fit() {
      $$('.fn-footer__mark').forEach(function (m) {
        var s = m.firstElementChild; if (!s) return;
        m.style.fontSize = '100px';
        var avail = m.clientWidth - parseFloat(getComputedStyle(m).paddingInline) * 2, w = s.getBoundingClientRect().width;
        if (w > 0 && avail > 0) m.style.fontSize = (100 * avail / w) + 'px';
      });
    }
    fit();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { fit(); worldPrev(); });
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { fit(); worldPrev(); }, 120); });

    window.Finesse = { version: 1, entered: !skipEnter, refresh: function () { fit(); worldPrev(); } };
  });
})();
