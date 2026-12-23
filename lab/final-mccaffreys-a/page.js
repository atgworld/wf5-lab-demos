/* McCaffrey's Estate page script: native dialogs (age check, menu sheet) and the business-day "today" line. No library. */
(function () {
  'use strict';
  // age check: the original site asks it too ("You must be 18 years old to enter."). Remembered on this device only.
  var age = document.getElementById('age'), ok = false;
  try { ok = localStorage.getItem('mc-age') === '1'; } catch (e) {}
  if (/[?&]age=ok\b/.test(location.search)) ok = true;
  if (age && !ok && age.showModal) {
    age.addEventListener('cancel', function (e) { e.preventDefault(); });
    // Esc cannot be cancelled before the person has touched the page, so "remember" only on Yes; anything else asks again
    age.addEventListener('close', function () { if (age.returnValue === 'yes') { try { localStorage.setItem('mc-age', '1'); } catch (e) {} } else { age.showModal(); } });
    age.showModal();
  }
  // menu sheet
  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { var d = document.getElementById(b.getAttribute('data-open')); if (d && d.showModal) d.showModal(); });
  });
  var menu = document.getElementById('menu');
  // close on a click outside the sheet (a click on its own padding is not outside)
  if (menu) menu.addEventListener('click', function (e) { var r = menu.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) menu.close(); });

  // cellar-door "today", in the business's own time zone (Pokolbin NSW)
  var fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney', year: 'numeric', month: '2-digit', day: '2-digit' });
  var today = fmt.format(new Date());                         // 2026-12-23
  var hol = document.querySelector('.mc-holiday');
  var line = document.querySelector('[data-mc-today]');
  if (hol) {
    var until = hol.getAttribute('data-holiday-until');
    if (today >= until) { hol.hidden = true; }
    else {
      hol.querySelectorAll('li[data-d]').forEach(function (li) {
        if (li.getAttribute('data-d').split(' ').indexOf(today) > -1) {
          li.setAttribute('aria-current', 'date');
          var closed = /closed/i.test(li.lastElementChild.textContent);
          if (line) line.textContent = closed ? 'Closed today' : 'Open today 10.00am–5.00pm';
        }
      });
      if (line && line.textContent === 'Open daily 10.00am–5.00pm' && !hol.querySelector('[aria-current]')) line.textContent = 'Open today 10.00am–5.00pm';
    }
  }
})();
