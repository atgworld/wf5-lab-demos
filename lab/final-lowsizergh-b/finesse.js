/* finesse.js v2 : tiny helper for finesse.css. No library. No content.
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

    /* C. section worlds and edges: tell each .fn-world / .fn-edge which surface sits above it (for the shared edge and the scroll colour shift).
          The surface above may be another world, a plain section, or a non-world hero (a wrapper's last world counts). Also marks light/dark grounds. */
    var surfaces = $$('.fn-world,.fn-edge'), cv = d.createElement('canvas').getContext('2d', { willReadFrequently: true });
    function rgba(c) { cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); var p = cv.getImageData(0, 0, 1, 1).data; return [p[0], p[1], p[2], p[3] / 255]; }
    function isDark(c) { var v = rgba(c), f = function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return (.2126 * f(v[0]) + .7152 * f(v[1]) + .0722 * f(v[2])) < .3; }
    function above(el) {                       // nearest earlier element that takes part in the layout; climbs to the parent's neighbour at the start of a wrapper
      for (var n = el; n && n !== d.body; n = n.parentElement) {
        for (var s = n.previousElementSibling; s; s = s.previousElementSibling) {
          if (/^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT)$/.test(s.tagName)) continue;
          var cs = getComputedStyle(s);
          if (cs.display === 'none' || cs.position === 'fixed' || cs.position === 'absolute' || !s.offsetHeight) continue;
          return s;
        }
      }
      return null;
    }
    function surface(s) {                      // {bg, ink} of the element above
      if (s.classList.contains('fn-world')) { var w = getComputedStyle(s); return { bg: w.getPropertyValue('--w-bg').trim(), ink: w.getPropertyValue('--w-ink').trim() }; }
      for (var e = s; e; e = e.parentElement) {
        var c = getComputedStyle(e), a = rgba(c.backgroundColor)[3];
        if (a > 0) return { bg: c.backgroundColor, ink: c.color };
        if (e === s) { var inner = $$('.fn-world', s).pop(); if (inner) return surface(inner); }   // wrapper (e.g. a pinned hero) with no colour of its own
      }
      var r = getComputedStyle(root); return { bg: r.getPropertyValue('--fn-bg').trim(), ink: r.getPropertyValue('--fn-ink').trim() };
    }
    function worldPrev() {
      surfaces.forEach(function (w) {
        if (w.classList.contains('fn-world')) w.setAttribute('data-ground', isDark(getComputedStyle(w).getPropertyValue('--w-bg').trim() || '#fff') ? 'dark' : 'light');
        if (w.hasAttribute('data-prev-lock')) return;       // page sets --w-prev itself
        var s = above(w); if (!s) return;
        var sf = surface(s);
        w.style.setProperty('--w-prev', sf.bg); w.style.setProperty('--w-prev-ink', sf.ink);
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

    /* D2. idle prefetch for rails and big grids: figures marked data-prefetch (or inside [data-fn-prefetch]) are fetched when the browser is idle,
           a few at a time at low priority, so a fast scroll never meets an empty frame. */
    var pre = $$('.fn-figure[data-prefetch] img,[data-fn-prefetch] .fn-figure img').filter(function (m) { return m.loading === 'lazy' && !m.complete; });
    if (pre.length) {
      var idle = window.requestIdleCallback || function (f) { return setTimeout(function () { f({ timeRemaining: function () { return 8; } }); }, 200); };
      var pump = function () { pre.splice(0, 3).forEach(function (m) { m.fetchPriority = 'low'; m.loading = 'eager'; }); if (pre.length) idle(pump); };
      addEventListener('load', function () { idle(pump); }, { once: true }); if (d.readyState === 'complete') idle(pump);
    }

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

    /* G. today's hours: [data-fn-hours] holds <li data-day="0..6"> (0 = Sunday) or <li data-days="2,3,4,5,6,0"> for a row that covers several days;
          any number of rows. The matching row is marked and copied to [data-fn-today]. data-today="off" on the list switches the highlight off. */
    $$('[data-fn-hours]').forEach(function (list) {
      if (list.getAttribute('data-today') === 'off') return;
      var tz = list.getAttribute('data-tz') || undefined, map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var day = map[new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: tz }).format(new Date())];
      var row = $$('[data-day],[data-days]', list).filter(function (r) {
        return (r.getAttribute('data-days') || r.getAttribute('data-day') || '').split(/[\s,]+/).indexOf(String(day)) > -1;
      })[0]; if (!row) return;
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

    window.Finesse = { version: 2, entered: !skipEnter, refresh: function () { fit(); worldPrev(); } };
  });
})();
