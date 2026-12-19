/* 04 Plane the board: pointer reveals finished grain. Procedural CONCEPT. */
window.SCENES = window.SCENES || {};
SCENES['04'] = function (c, w, h, i) {
  const P = h > w; c.fillStyle = '#171310'; c.fillRect(0, 0, w, h);
  K.grain(c, 0, 0, w, h, 'oak', { seed: 2 }); c.fillStyle = 'rgba(10,6,3,.72)'; c.fillRect(0, 0, w, h);
  const bx = w * .08, bw = w * .84, by = P ? h * .24 : h * .2, bh = P ? h * .28 : h * .5;
  const spc = i === 4 ? 'birdseye' : (i === 5 ? 'curly' : 'curly');
  const prog = [0, .25, .55, 1, 1, 1][i];
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 22; c.shadowOffsetY = 12; c.fillStyle = '#000'; c.fillRect(bx, by, bw, bh); c.restore();
  K.grain(c, bx, by, bw, bh, 'oak', { seed: 31, rough: 1 }); c.fillStyle = 'rgba(40,25,14,.45)'; c.fillRect(bx, by, bw, bh);
  if (prog > 0) { c.save(); c.beginPath(); c.rect(bx, by, bw * prog, bh); c.clip(); K.grain(c, bx, by, bw, bh, spc, { seed: i === 4 ? 5 : 8 }); K.shade(c, bx, by, bw, bh, .15); c.restore(); }
  if (i >= 1 && i <= 2) { const px = bx + bw * prog; c.fillStyle = '#e8d3a8'; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(px + 6 + k * 5, by + bh * .5 + Math.sin(k * 1.7) * bh * .3, 7 - k * .6, 0, 7); c.strokeStyle = '#e8d3a8'; c.lineWidth = 2.2; c.stroke(); } c.fillStyle = '#c9a56a'; K.rr(c, px - w * .02, by + bh * .12, w * .12, bh * .7, 6); c.fill(); c.fillStyle = '#2a2018'; K.rr(c, px + w * .01, by - bh * .08, w * .04, bh * .3, 10); c.fill(); }
  const fs = Math.min(w * (P ? .07 : .03), 30);
  if (i === 0) { K.txt(c, 'Rough-sawn, straight from the barn', w / 2, by - h * .05, fs, { al: 'center' }); K.txt(c, 'Drag across the board', w / 2, by + bh + h * .08, fs * .8, { al: 'center', col: '#f3c26b', f: 'system-ui,sans-serif', w: 500 }); }
  if (i === 1 || i === 2) K.txt(c, 'One pass at a time', w / 2, by - h * .05, fs, { al: 'center' });
  if (i >= 3) {
    K.txt(c, i === 4 ? 'Birdseye Maple' : 'Curly Maple', w / 2, by - h * .05, fs * 1.2, { al: 'center' });
    const names = ['Birdseye Maple', 'Curly Maple', 'Black Walnut', 'Cherry', 'Flame Birch'], cw = w * (P ? .4 : .15), gap = w * .015;
    const per = P ? 2 : 5, rows = Math.ceil(5 / per); names.forEach((n, k) => { const rx = k % per, ry = P ? (k / per | 0) : 0, x0 = (w - (per * cw + (per - 1) * gap)) / 2 + rx * (cw + gap), y0 = by + bh + h * .05 + ry * h * .06, on = (i === 4 && k === 0) || (i !== 4 && k === 1); c.fillStyle = on ? '#efe7d8' : 'rgba(239,231,216,.12)'; K.rr(c, x0, y0, cw, h * (P ? .045 : .07), 20); c.fill(); K.txt(c, n, x0 + cw / 2, y0 + h * (P ? .03 : .045), Math.min(cw * .105, 14), { al: 'center', col: on ? '#231a14' : '#efe7d8', f: 'system-ui,sans-serif', w: 600 }); });
  }
  if (i === 5) {
    c.fillStyle = 'rgba(10,6,3,.78)'; c.fillRect(0, 0, w, h);
    const cwid = P ? w * .6 : w * .34, chh = cwid * 1.35 * (P ? 1 : .8), x0 = P ? (w - cwid) / 2 : w * .12, y0 = P ? h * .1 : h * .12;
    K.board(c, x0, y0, cwid, chh, 'curly', 8, 14); c.fillStyle = '#231a14'; c.beginPath(); c.arc(x0 + cwid / 2, y0 + chh * .07, cwid * .025, 0, 7); c.fill();
    const tx = P ? w * .1 : w * .55, ty = P ? y0 + chh + h * .07 : h * .3; K.txt(c, '8″ × 11″ Cutting Board', tx, ty, fs * (P ? .95 : 1.2)); K.txt(c, '$70.00 – $80.00', tx, ty + fs * 1.5, fs * 1.1, { col: '#f3c26b', f: 'system-ui,sans-serif' });
    c.fillStyle = '#2f5d3a'; K.rr(c, tx, ty + fs * 2.3, w * (P ? .5 : .22), fs * 2, 4); c.fill(); K.txt(c, 'Shop cutting boards', tx + w * (P ? .25 : .11), ty + fs * 3.5, fs * .7, { al: 'center', col: '#fff', f: 'system-ui,sans-serif' });
  }
};
