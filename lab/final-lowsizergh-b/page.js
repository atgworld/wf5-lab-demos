/* page.js (Outlook B): live opening state + the day clock. Everything else is CSS. */
(function () {
  if (window.LSB) {
    var t = LSB.state(new Date()).text;
    document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = t; });
  }
  var root = document.querySelector('[data-clock]'); if (!root) return;
  var range = root.querySelector('[data-range]'), out = root.querySelector('[data-time]'), list = root.querySelector('[data-now]');
  var rows = {}; root.querySelectorAll('.crow').forEach(function (r) { rows[r.dataset.k] = r; });
  var fmt = function (h) { return window.LSB ? LSB.fmt(h) : String(h); };
  function inside(h, s, e) { return h >= s && h < e; }
  function li(label, text, on) { return '<li' + (on ? ' data-on' : '') + '><span><b>' + label + '</b> ' + text + '</span></li>'; }
  function update() {
    var t = parseFloat(range.value);
    root.style.setProperty('--t', t); out.textContent = fmt(t);
    var on = {
      milk1: inside(t, 4.5, 7), shop: inside(t, 9, 17), cafe: inside(t, 9, 16.5), bf: inside(t, 9, 11.5), main: inside(t, 11.5, 16.5), milk2: inside(t, 15.5, 17)
    };
    Object.keys(rows).forEach(function (k) { if (on[k]) rows[k].setAttribute('data-on', ''); else rows[k].removeAttribute('data-on'); });
    var milking = on.milk1 || on.milk2;
    var h = '';
    h += li('Farm shop', on.shop ? 'open until 5.00pm' : (t < 9 ? 'opens at 9.00am' : 'closed for today'), on.shop);
    h += li('Café', on.cafe ? 'open until 4.30pm' : (t < 9 ? 'opens at 9.00am' : 'closed for today'), on.cafe);
    if (on.bf) h += li('Breakfast', 'is being served until 11.30am', true);
    else if (on.main) h += li('Main menu', 'is being served until 4.30pm', true);
    else h += li('Menu', t < 9 ? 'served from 9.00am' : 'service is over for today', false);
    h += li('Milking', milking ? 'under way' : (t < 4.5 ? 'starts at 4.30am' : (t < 15.5 ? 'next from 3.30pm' : 'done for the day, next from 4.30am')), milking);
    list.innerHTML = h;
  }
  var p = window.LSB ? LSB.parts(new Date()).h : 9, start = (p >= 4 && p <= 17.5) ? Math.round(p * 4) / 4 : 9;
  range.value = start; update();
  range.addEventListener('input', update);
})();
