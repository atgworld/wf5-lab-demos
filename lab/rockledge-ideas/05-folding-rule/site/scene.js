/* 05 The folding rule: budget slider makes the shop. Prices from rockledgefarm.com/shop. Procedural CONCEPT. */
window.SCENES = window.SCENES || {};
window.RL_ITEMS = [
  { n: 'Cherry Cheese Spreader', lo: 16, hi: 16, k: 'spoon', sp: 'cherry' },
  { n: 'Cherry Coffee Spoon', lo: 40, hi: 40, k: 'spoon', sp: 'flame' },
  { n: '6″ × 9″ Cutting Board', lo: 55, hi: 60, k: 'board', sp: 'curly' },
  { n: 'Round 10″ Cutting Board', lo: 65, hi: 75, k: 'round', sp: 'walnut' },
  { n: 'Cherry Serving Bowl', lo: 45, hi: 260, k: 'bowl', sp: 'cherry' },
  { n: 'Divided Carrier', lo: 195, hi: 215, k: 'carrier', sp: 'birdseye' },
  { n: 'Burl Lazy Susan', lo: 275, hi: 275, k: 'round', sp: 'spalted' },
  { n: 'Cherry Burl Peg Rack', lo: 395, hi: 395, k: 'peg', sp: 'cherry' }
];
window.RL_draw = function (c, w, h, budget, sel) {
  const P = h > w, MAX = 400, cols = P ? 4 : 8, rows = P ? 2 : 1;
  c.fillStyle = '#1c1814'; c.fillRect(0, 0, w, h);
  K.grain(c, 0, 0, w, h, 'walnut', { seed: 6, vert: true }); c.fillStyle = 'rgba(12,8,5,.62)'; c.fillRect(0, 0, w, h);
  const top = h * (P ? .13 : .16), shelfH = h * (P ? .27 : .5);
  const fs = Math.min(w * (P ? .05 : .02), 17);
  K.txt(c, budget == null ? 'Slide the rule to your budget' : 'Up to $' + budget, w / 2, h * .08, Math.min(w * (P ? .07 : .03), 30), { al: 'center', col: '#f3c26b' });
  RL_ITEMS.forEach((it, k) => {
    const col = k % cols, row = k / cols | 0, cw = w / cols, cx = cw * (col + .5); let cy = top + row * shelfH + shelfH * .4; const rad = Math.min(cw * .3, shelfH * .22);
    const on = budget != null && it.lo <= budget, isSel = sel === k;
    c.save(); c.globalAlpha = budget == null ? .85 : on ? 1 : .22; if (!on && budget != null) c.filter = 'grayscale(1)'; if (on && budget != null) cy -= shelfH * .05;
    if (it.k === 'spoon') K.spoon(c, cx, cy, rad * 2.8, it.sp, k + 1, -.7);
    if (it.k === 'board') K.board(c, cx - rad * .8, cy - rad, rad * 1.6, rad * 2.1, it.sp, k + 1, 6);
    if (it.k === 'round') K.round(c, cx, cy, rad, it.sp, k + 1);
    if (it.k === 'bowl') K.bowl(c, cx, cy, rad * 1.1, it.sp, k + 1);
    if (it.k === 'carrier') { K.board(c, cx - rad * 1.1, cy - rad * .3, rad * 2.2, rad * .8, it.sp, k + 1, 6); c.strokeStyle = '#d9b27d'; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy - rad * .3, rad * .9, Math.PI, 0); c.stroke(); }
    if (it.k === 'peg') K.peg(c, cx - rad * 1.2, cy - rad * .3, rad * 2.4, it.sp, k + 1, 4);
    c.restore();
    if (isSel) { c.strokeStyle = '#f3c26b'; c.lineWidth = 2; K.rr(c, cx - cw * .46, cy - rad * 1.5, cw * .92, shelfH * .86, 8); c.stroke(); }
    c.fillStyle = '#6a4630'; if (col === 0) c.fillRect(0, top + row * shelfH + shelfH * .78, w, h * .008);
    c.globalAlpha = budget == null ? .85 : on ? 1 : .35; const px = it.lo === it.hi ? '$' + it.lo : '$' + it.lo + '–' + it.hi;
    K.txt(c, px, cx, top + row * shelfH + shelfH * .9, fs * (P ? 1.05 : 1.1), { al: 'center', col: on || budget == null ? '#f3c26b' : '#efe7d8', f: 'system-ui,sans-serif', w: 600 }); c.globalAlpha = 1;
  });
  /* the folding rule */
  const ry = h * (P ? .78 : .84), rx = w * .05, rw = w * .9, rh = h * (P ? .06 : .08), seg = 10;
  for (let k = 0; k < seg; k++) { const x = rx + rw * k / seg; c.fillStyle = k % 2 ? '#e9d9a8' : '#ecdeb2'; c.fillRect(x, ry, rw / seg - 2, rh); c.fillStyle = '#7a6a3a'; c.fillRect(x + rw / seg - 5, ry + rh * .4, 6, rh * .2); }
  c.strokeStyle = '#3b2f1c'; c.lineWidth = 1; for (let k = 0; k <= 40; k++) { const x = rx + rw * k / 40; c.beginPath(); c.moveTo(x, ry); c.lineTo(x, ry + rh * (k % 4 ? .22 : .42)); c.stroke(); if (k % 4 === 0) K.txt(c, '$' + k * 10, x, ry + rh * .85, Math.min(fs * .7, 11), { al: 'center', col: '#3b2f1c', f: 'system-ui,sans-serif', w: 600 }); }
  if (budget != null) { const x = rx + rw * budget / MAX; c.fillStyle = '#b0301c'; c.fillRect(x - 2, ry - rh * .35, 4, rh * 1.7); c.beginPath(); c.arc(x, ry - rh * .4, 8, 0, 7); c.fill(); }
};
SCENES['05'] = function (c, w, h, i) {
  const P = h > w, B = [null, 40, 100, 300, 400, 400][i];
  if (i < 5) { RL_draw(c, w, h, B, null); return; }
  RL_draw(c, w, h, 400, 5); c.fillStyle = 'rgba(10,6,3,.82)'; c.fillRect(0, 0, w, h);
  const fs = Math.min(w * (P ? .06 : .028), 26), x0 = w * (P ? .1 : .1), y0 = P ? h * .12 : h * .18, bw = P ? w * .8 : w * .3, bh = P ? h * .24 : h * .46;
  K.board(c, x0, y0, bw, bh * .5, 'birdseye', 14, 8); c.strokeStyle = '#d9b27d'; c.lineWidth = 7; c.beginPath(); c.arc(x0 + bw / 2, y0, bw * .38, Math.PI, 0); c.stroke();
  const tx = P ? x0 : w * .5, ty = P ? y0 + bh * .75 : h * .3;
  K.txt(c, 'Divided Carrier', tx, ty, fs * 1.3); K.txt(c, '$195.00 – $215.00', tx, ty + fs * 1.5, fs * 1.1, { col: '#f3c26b', f: 'system-ui,sans-serif' });
  K.wrap(c, 'Intricately figured Birdseye Maple. Made one at a time.', tx, ty + fs * 2.7, P ? w * .8 : w * .4, fs * 1.3, fs * .85, { f: 'system-ui,sans-serif', col: '#d8cdb8' });
  c.fillStyle = '#2f5d3a'; K.rr(c, tx, ty + fs * 5.6, w * (P ? .44 : .2), fs * 2, 4); c.fill(); K.txt(c, 'Ordering info', tx + w * (P ? .22 : .1), ty + fs * 6.9, fs * .72, { al: 'center', col: '#fff', f: 'system-ui,sans-serif' });
  c.fillStyle = 'transparent'; K.txt(c, 'Or visit the Gallery: Tuesday to Sunday', tx, ty + fs * 9.2, fs * .7, { col: '#d8cdb8', f: 'system-ui,sans-serif', w: 400 });
};
