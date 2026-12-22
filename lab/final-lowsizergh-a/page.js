/* page.js (Outlook A): menu sheet + live opening state. Everything else is CSS. */
(function () {
  var dlg = document.getElementById('menu'), btn = document.querySelector('[data-open=menu]');
  if (dlg && btn && dlg.showModal) {
    btn.addEventListener('click', function () { dlg.showModal(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { dlg.close(); }); });
  }
  if (window.LSB) {
    var s = LSB.state(new Date()), t = s.text;
    document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = t; });
  }
})();
