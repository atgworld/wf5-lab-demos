/* McCaffrey's Estate, Outlook B: age check, menu sheet, holiday list, blend mixer. No library. */
(function () {
  'use strict';
  var age = document.getElementById('age'), ok = false;
  try { ok = localStorage.getItem('mc-age') === '1'; } catch (e) {}
  if (/[?&]age=ok\b/.test(location.search)) ok = true;
  if (age && !ok && age.showModal) {
    age.addEventListener('cancel', function (e) { e.preventDefault(); });
    // Esc cannot be cancelled before the person has touched the page, so "remember" only on Yes; anything else asks again
    age.addEventListener('close', function () { if (age.returnValue === 'yes') { try { localStorage.setItem('mc-age', '1'); } catch (e) {} } else { age.showModal(); } });
    age.showModal();
  }
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { var d = document.getElementById(b.getAttribute('data-open')); if (d && d.showModal) d.showModal(); });
  });
  var menu = document.getElementById('menu');
  // close on a click outside the sheet (a click on its own padding is not outside)
  if (menu) menu.addEventListener('click', function (e) { var r = menu.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) menu.close(); });

  // holiday list: highlight today (Pokolbin NSW time), hide after the last listed day
  var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  var hol = document.querySelector('.b-holiday');
  if (hol) {
    if (today >= hol.getAttribute('data-holiday-until')) hol.hidden = true;
    else hol.querySelectorAll('li[data-d]').forEach(function (li) { if (li.getAttribute('data-d').split(' ').indexOf(today) > -1) li.setAttribute('aria-current', 'date'); });
  }

  // blend mixer: three sliders, shares always add up to 100
  var mixer = document.querySelector('.b-mixer');
  if (mixer) {
    var keys = ['m', 'c', 's'], inp = {}, out = {};
    keys.forEach(function (k) { inp[k] = mixer.querySelector('input[data-k=' + k + ']'); out[k] = mixer.querySelector('output[data-o=' + k + ']'); });
    // the slider being moved keeps its value; the other two share what is left in their current proportion,
    // and every thumb is set to the number shown, so the sliders and the percentages always agree
    var draw = function (moved) {
      var v = keys.map(function (k) { return +inp[k].value; }), p;
      if (moved) {
        var ci = keys.indexOf(moved), o = [0, 1, 2].filter(function (i) { return i !== ci; }), rest = 100 - v[ci], osum = v[o[0]] + v[o[1]];
        p = [0, 0, 0]; p[ci] = v[ci]; p[o[0]] = osum ? Math.round(v[o[0]] / osum * rest) : Math.round(rest / 2); p[o[1]] = rest - p[o[0]];
      } else {
        var sum = v[0] + v[1] + v[2] || 1; p = v.map(function (x) { return Math.round(x / sum * 100); }); p[2] = 100 - p[0] - p[1];
      }
      keys.forEach(function (k, i) { inp[k].value = p[i]; out[k].textContent = p[i] + '%'; });
      mixer.style.setProperty('--pm', p[0] + '%'); mixer.style.setProperty('--pc', (p[0] + p[1]) + '%');
    };
    keys.forEach(function (k) { inp[k].addEventListener('input', function () { draw(k); }); });
    draw();
  }
})();
