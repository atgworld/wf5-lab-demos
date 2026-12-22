/* McCaffrey's Estate, Outlook B: age check, menu sheet, holiday list, blend mixer. No library. */
(function () {
  'use strict';
  var age = document.getElementById('age'), ok = false;
  try { ok = localStorage.getItem('mc-age') === '1'; } catch (e) {}
  if (/[?&]age=ok\b/.test(location.search)) ok = true;
  if (age && !ok && age.showModal) {
    age.addEventListener('cancel', function (e) { e.preventDefault(); });
    age.addEventListener('close', function () { try { localStorage.setItem('mc-age', '1'); } catch (e) {} });
    age.showModal();
  }
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { var d = document.getElementById(b.getAttribute('data-open')); if (d && d.showModal) d.showModal(); });
  });
  var menu = document.getElementById('menu');
  if (menu) menu.addEventListener('click', function (e) { if (e.target === menu) menu.close(); });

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
    var draw = function () {
      var v = keys.map(function (k) { return +inp[k].value; }), sum = v[0] + v[1] + v[2] || 1;
      var p = v.map(function (x) { return Math.round(x / sum * 100); });
      p[2] = 100 - p[0] - p[1];
      keys.forEach(function (k, i) { out[k].textContent = p[i] + '%'; });
      mixer.style.setProperty('--pm', p[0] + '%'); mixer.style.setProperty('--pc', (p[0] + p[1]) + '%');
    };
    keys.forEach(function (k) { inp[k].addEventListener('input', draw); });
    draw();
  }
})();
