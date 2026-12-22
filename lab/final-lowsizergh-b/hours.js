/* hours.js: today's opening state, computed only from the hours the business publishes (Europe/London).
   Normal days: farm shop 9.00am-5.00pm, cafe 9.00am-4.30pm (last hot food 4.00pm); closed Christmas Day, Boxing Day, New Year's Day.
   Dec 24 - Jan 2 follow the "Christmas & New Year" table on /visitor-information/opening-times/. */
(function () {
  var SPECIAL = { '12-24': [[9, 16], [9, 15]], '12-25': null, '12-26': null, '12-27': [[10, 16.5], [10, 16]], '12-28': [[10, 16.5], [10, 16]],
    '12-29': [[9, 17], [9, 16.5]], '12-30': [[9, 17], [9, 16.5]], '12-31': [[9, 16], [9, 15]], '01-01': null, '01-02': [[9, 17], [9, 16.5]] };
  var NORMAL = [[9, 17], [9, 16.5]];
  function parts(d) {
    var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short' }).formatToParts(d), o = {};
    f.forEach(function (p) { o[p.type] = p.value; });
    return { key: o.month + '-' + o.day, h: (+o.hour % 24) + (+o.minute) / 60, wd: o.weekday, date: new Date(Date.UTC(+o.year, +o.month - 1, +o.day)) };
  }
  function dayInfo(key) { return Object.prototype.hasOwnProperty.call(SPECIAL, key) ? SPECIAL[key] : NORMAL; }
  function fmt(h) { var H = Math.floor(h), m = Math.round((h - H) * 60), ap = H >= 12 ? 'pm' : 'am', hh = H > 12 ? H - 12 : H; return hh + (m ? '.' + (m < 10 ? '0' + m : m) : '') + ap; }
  function state(now) {
    var p = parts(now || new Date()), info = dayInfo(p.key), next = parts(new Date(p.date.getTime() + 36 * 3600e3)), ninfo = dayInfo(next.key);
    var r = { shop: null, cafe: null, open: false, text: '', closedToday: !info };
    if (info) { r.shop = info[0]; r.cafe = info[1]; }
    var shopOpen = info && p.h >= info[0][0] && p.h < info[0][1], cafeOpen = info && p.h >= info[1][0] && p.h < info[1][1];
    r.open = !!shopOpen; r.cafeOpen = !!cafeOpen; r.h = p.h;
    if (shopOpen) r.text = 'Open now: farm shop until ' + fmt(info[0][1]) + (cafeOpen ? ', café until ' + fmt(info[1][1]) : ', café now closed');
    else if (info && p.h < info[0][0]) r.text = 'Opens today at ' + fmt(info[0][0]);
    else r.text = ninfo ? 'Closed now. Open again tomorrow at ' + fmt(ninfo[0][0]) : 'Closed now. Closed tomorrow';
    if (!info) r.text = 'Closed today' + (ninfo ? '. Open again tomorrow at ' + fmt(ninfo[0][0]) : '');
    return r;
  }
  window.LSB = { state: state, fmt: fmt, parts: parts, dayInfo: dayInfo };
})();
