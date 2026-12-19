/* 01 The Road In: camera dolly from Route 106 to the barn doors. Procedural CONCEPT. */
window.SCENES = window.SCENES || {};
SCENES['01'] = function (c, w, h, i) {
  const P = h > w, hz = h * (P ? .44 : .5);
  const road = (vpx, bw, hzY) => {
    c.fillStyle = '#5d554d'; c.beginPath(); c.moveTo(vpx - 2, hzY); c.lineTo(w / 2 - bw * w / 2, h); c.lineTo(w / 2 + bw * w / 2, h); c.lineTo(vpx + 2, hzY); c.closePath(); c.fill();
    c.strokeStyle = '#d9d0b8'; c.lineWidth = 2; c.setLineDash([h * .035, h * .03]); c.beginPath(); c.moveTo(vpx, hzY); c.lineTo(w / 2, h); c.stroke(); c.setLineDash([]);
  };
  const land = (k) => {
    K.sky(c, w, h, k, .55); K.hills(c, w, h, .5, .08, '#6f8e86', 2, 2.2); K.hills(c, w, h, hz / h + .03, .06, '#4d7a45', 5, 3);
    c.fillStyle = '#5c8c3d'; c.fillRect(0, hz, w, h - hz);
    const g = c.createLinearGradient(0, hz, 0, h); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,.18)'); c.fillStyle = g; c.fillRect(0, hz, w, h - hz);
    for (let k2 = 0; k2 < 9; k2++) K.tree(c, w * (.05 + k2 * .115) + (k2 % 2) * 12, hz + 4 + (k2 % 3) * 6, h * (.13 + (k2 % 3) * .02), 'summer', k2 + 4);
  };
  const sign = (x, y, s) => { c.fillStyle = '#3b2a20'; c.fillRect(x - 3 * s, y - 70 * s, 6 * s, 70 * s); c.fillStyle = '#efe6d3'; K.rr(c, x - 52 * s, y - 100 * s, 104 * s, 34 * s, 4 * s); c.fill(); K.txt(c, 'ROCKLEDGE FARM', x, y - 78 * s, 10.5 * s, { al: 'center', col: '#2a1c14' }); };
  const prog = () => { c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(w * .1, h * .035, w * .8, 3); c.fillStyle = '#f3c26b'; c.fillRect(w * .1, h * .035, w * .8 * i / 5, 3); c.beginPath(); c.arc(w * .1 + w * .8 * i / 5, h * .035 + 1.5, 5, 0, 7); c.fill(); };
  const tag = (t, sub) => { const y = h * (P ? .84 : .86); c.fillStyle = 'rgba(20,14,10,.62)'; c.fillRect(0, y - h * .06, w, h); K.txt(c, t, w / 2, y + h * .01, Math.min(w, h * 1.5) * (P ? .068 : .036), { al: 'center', sh: 1 }); if (sub) K.txt(c, sub, w / 2, y + h * (P ? .055 : .075), Math.min(w, h * 1.5) * (P ? .036 : .02), { al: 'center', w: 400, f: 'system-ui,sans-serif', col: '#d8cdb8' }); };
  if (i === 0) { land('day'); road(w * .5, .92, hz); sign(w * .78, hz + h * .22, P ? 1.5 : 1.3); tag('Watch for our sign on the corner', 'Vermont Route 106, Weathersfield'); }
  if (i === 1) { land('day'); road(w * .56, .62, hz); sign(w * .72, hz + h * .3, P ? 2 : 1.9); tag('Turn onto Ascutney Basin Road', 'Only 75 yards off Route 106'); }
  if (i === 2) {
    land('day'); road(w * .55, .82, hz);
    c.fillStyle = '#5aa0c8'; c.fillRect(0, hz + h * .2, w * .22, h * .8); c.fillRect(w * .78, hz + h * .2, w * .22, h * .8);
    c.strokeStyle = '#d6c7a6'; c.lineWidth = 5; [[.1, 1], [.9, 1]].forEach(([f]) => { c.beginPath(); c.moveTo(w * f * .8 + w * .1, hz + h * .12); c.lineTo(w * (f < .5 ? .02 : .98), h * .76); c.stroke(); });
    c.strokeStyle = '#7a5a38'; c.lineWidth = 7; c.beginPath(); c.moveTo(w * .26, hz + h * .12); c.lineTo(0, h * .72); c.moveTo(w * .74, hz + h * .12); c.lineTo(w, h * .72); c.stroke();
    K.barn(c, w * (P ? .28 : .3), hz + h * .06, w * (P ? .3 : .14), { sign: false, noWin: true });
    tag('Cross the small bridge', 'You will see us on the left');
  }
  if (i === 3) { land('day'); road(w * .5, .55, hz); K.barn(c, w * (P ? .5 : .33), hz + h * .22, w * (P ? .86 : .42), {}); tag('The name is on the end of the barn', '58 Ascutney Basin Road'); }
  if (i === 4) {
    c.fillStyle = '#3d5a35'; c.fillRect(0, 0, w, h); K.sky(c, w, h, 'day', .5);
    K.hills(c, w, h, .42, .05, '#4d7a45', 4, 2); c.fillStyle = '#5c8c3d'; c.fillRect(0, h * .6, w, h);
    K.barn(c, w * .5, h * (P ? .78 : .86), w * (P ? .98 : .62), { open: .6, lit: true, interior: (cc, x, y, ww, hh) => { for (let k = 0; k < 3; k++) { cc.fillStyle = '#5a3b22'; cc.fillRect(x + ww * .08, y + hh * (.3 + k * .24), ww * .84, hh * .035); K.board(cc, x + ww * (.14 + k * .05), y + hh * (.19 + k * .24), ww * .2, hh * .1, ['walnut', 'cherry', 'curly'][k], k + 2, 3); K.round(cc, x + ww * .68, y + hh * (.25 + k * .24), ww * .07, ['curly', 'walnut', 'cherry'][k], k + 9); } } });
    tag('The barn doors open', 'Early 1800s barns, now workshops, wood storage and the Gallery');
  }
  if (i === 5) {
    K.grain(c, 0, 0, w, h, 'walnut', { seed: 4, vert: true }); c.fillStyle = 'rgba(15,9,5,.5)'; c.fillRect(0, 0, w, h);
    const g = c.createRadialGradient(w * .5, h * .35, 10, w * .5, h * .35, h * .9); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const n = P ? 2 : 4; for (let k = 0; k < n; k++) { const sy = h * (P ? .12 + k * .15 : .16); }
    c.fillStyle = '#6a4630'; c.fillRect(0, h * (P ? .3 : .34), w, h * .02);
    const items = [['cherry', 0], ['curly', 1], ['walnut', 2], ['birdseye', 3]];
    items.forEach(([sp, k]) => { const bx = w * (.12 + k * .22); K.board(c, bx, h * (P ? .17 : .14), w * (P ? .17 : .12), h * (P ? .12 : .18), sp, k + 20, 4); });
    c.fillStyle = '#efe6d3'; K.rr(c, w * (P ? .1 : .27), h * (P ? .42 : .4), w * (P ? .8 : .46), h * (P ? .36 : .34), 8); c.fill();
    const fs = Math.min(w * (P ? .056 : .026), 26); K.txt(c, 'Gallery hours', w / 2, h * (P ? .47 : .49), fs * 1.3, { al: 'center', col: '#231a14' });
    [['Monday', 'Closed'], ['Tuesday to Saturday', '9 to 4'], ['Sunday', '12 to 4']].forEach(([d, t], k) => { const yy = h * (P ? .55 : .57) + k * fs * 1.9; K.txt(c, d, w * (P ? .15 : .31), yy, fs, { col: '#231a14', w: 500, f: 'system-ui,sans-serif' }); K.txt(c, t, w * (P ? .85 : .69), yy, fs, { al: 'right', col: '#2f5d3a', w: 700, f: 'system-ui,sans-serif' }); });
    tag('Come in', 'Visit Us: the Gallery at Rockledge Farm');
  }
  prog();
};
