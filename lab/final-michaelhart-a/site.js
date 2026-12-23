/* Menu sheet: native <dialog>. Opens from the Menu button; Esc, the Close button or a click outside the sheet closes it. */
(function () {
  'use strict';
  var btn = document.getElementById('mbtn'), sheet = document.getElementById('sheet');
  if (!btn || !sheet || !sheet.showModal) return;
  btn.addEventListener('click', function () { sheet.showModal(); });
  sheet.addEventListener('click', function (e) {
    var r = sheet.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) sheet.close();
  });
})();
