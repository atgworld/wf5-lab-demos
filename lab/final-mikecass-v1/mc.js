/* Mike Cass Creative: gallery viewer (native dialog). The only page script. */
(function () {
  var dlg = document.getElementById('mc-lb'); if (!dlg || !dlg.showModal) return;
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.mc-tile')), i = 0;
  var img = dlg.querySelector('img'), fig = dlg.querySelector('.mc-lb__fig');
  function show(n) {
    i = (n + tiles.length) % tiles.length;
    var t = tiles[i]; fig.style.setProperty('--r', t.dataset.r); img.src = t.dataset.full;
  }
  tiles.forEach(function (t, n) { t.addEventListener('click', function () { show(n); dlg.showModal(); }); });
  dlg.querySelector('.mc-lb__close').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.mc-lb__prev').addEventListener('click', function () { show(i - 1); });
  dlg.querySelector('.mc-lb__next').addEventListener('click', function () { show(i + 1); });
  dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(i - 1); else if (e.key === 'ArrowRight') show(i + 1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
