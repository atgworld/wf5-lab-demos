/* 02 Four seasons, one view. Procedural CONCEPT. */
window.SCENES = window.SCENES || {};
SCENES['02'] = function (c, w, h, i) {
  const P = h > w, seas = ['autumn', 'winter', 'spring', 'summer'], names = ['Autumn', 'Winter', 'Spring', 'Summer'];
  const si = i < 4 ? i : 1, s = seas[si];
  const hill = { autumn: ['#b8782f', '#8e4f21'], winter: ['#e3e9ec', '#cbd5da'], spring: ['#a9c97a', '#7ea657'], summer: ['#54904a', '#3b6e39'] }[s];
  const shelfMode = i >= 4, top = shelfMode ? h * .0 : 0, vh = shelfMode ? h * .5 : h;
  c.save(); c.beginPath(); c.rect(0, 0, w, vh); c.clip();
  K.sky(c, w, vh, s, .62);
  const sx = w * .8, sy = vh * .2; c.fillStyle = s === 'winter' ? '#f6f1e2' : '#fff1c4'; c.globalAlpha = .9; c.beginPath(); c.arc(sx, sy, vh * .05, 0, 7); c.fill(); c.globalAlpha = 1;
  K.hills(c, w, vh, .46, .1, hill[0], 3, 2.2); K.hills(c, w, vh, .58, .08, hill[1], 8, 3);
  if (s === 'winter') { for (let k = 0; k < 14; k++) { const x = w * (.03 + k * .07), y = vh * (.52 + (k % 3) * .03), t = vh * .1; c.fillStyle = '#2f4a40'; c.beginPath(); c.moveTo(x, y - t); c.lineTo(x - t * .3, y); c.lineTo(x + t * .3, y); c.fill(); } }
  c.fillStyle = hill[1]; c.fillRect(0, vh * .74, w, vh);
  const g = c.createLinearGradient(0, vh * .74, 0, vh); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); c.fillStyle = g; c.fillRect(0, vh * .74, w, vh * .3);
  const bw = w * (P ? .56 : .3), bx = w * (P ? .5 : .45), by = vh * .8;
  K.barn(c, bx, by, bw, { snow: s === 'winter', lit: s === 'winter', noWin: false });
  K.tree(c, w * (P ? .1 : .16), vh * .8, vh * .5, s, 4); K.tree(c, w * (P ? .9 : .78), vh * .82, vh * .45, s, 9); if (!P) K.tree(c, w * .9, vh * .78, vh * .36, s, 12);
  const r = K.rng(5); c.fillStyle = s === 'winter' ? '#ffffff' : s === 'autumn' ? '#d2622a' : s === 'spring' ? '#f3d4de' : 'rgba(255,255,255,0)';
  for (let k = 0; k < 40; k++) { c.globalAlpha = .8; c.beginPath(); c.arc(r() * w, r() * vh * .9, s === 'winter' ? 2 : 3, 0, 7); c.fill(); } c.globalAlpha = 1;
  c.restore();
  const chips = (y) => { const cw = w * (P ? .21 : .1), gap = w * .015, tot = 4 * cw + 3 * gap; let x0 = (w - tot) / 2; names.forEach((n, k) => { const on = k === si; c.fillStyle = on ? '#efe7d8' : 'rgba(20,14,10,.6)'; K.rr(c, x0 + k * (cw + gap), y, cw, h * .045, 14); c.fill(); K.txt(c, n, x0 + k * (cw + gap) + cw / 2, y + h * .03, Math.min(w * (P ? .036 : .016), 15), { al: 'center', col: on ? '#231a14' : '#efe7d8', f: 'system-ui,sans-serif', w: 600 }); }); };
  if (!shelfMode) {
    chips(h * .04);
    c.fillStyle = 'rgba(20,14,10,.62)'; c.fillRect(0, h * .9, w, h * .1);
    K.txt(c, ['A hill farm in autumn', 'The same hill in winter', 'The same hill in spring', 'The same hill in summer'][si], w / 2, h * .955, Math.min(w * (P ? .06 : .03), 28), { al: 'center' });
  } else {
    K.grain(c, 0, vh, w, h - vh, 'walnut', { seed: 11 }); c.fillStyle = 'rgba(15,9,5,.45)'; c.fillRect(0, vh, w, h - vh);
    c.fillStyle = '#6a4630'; c.fillRect(0, vh, w, h * .012);
    chips(vh + h * .015);
    const items = [['Cherry Serving Bowl', 'bowl', 'cherry'], ['Round 10″ Cutting Board', 'round', 'curly'], ['Cherry Coffee Spoon', 'spoon', 'cherry'], ['Maple Burl Clock', 'clock', 'spalted']];
    const cw = w / 4, rad = Math.min(cw * .32, h * .09);
    items.forEach(([nm, k, sp], j) => {
      const cx = cw * (j + .5), cy = vh + (h - vh) * .52;
      if (k === 'bowl') K.bowl(c, cx, cy, rad * 1.1, sp, j + 3); if (k === 'round') K.round(c, cx, cy, rad, sp, j + 3); if (k === 'spoon') K.spoon(c, cx, cy, rad * 2.6, sp, j + 3, -.6); if (k === 'clock') K.clock(c, cx, cy, rad, sp, j + 3);
      c.save(); c.font = '500 ' + Math.min(cw * .105, 13) + 'px system-ui,sans-serif'; c.fillStyle = '#efe7d8'; c.textAlign = 'center'; const ws = nm.split(' '); const half = Math.ceil(ws.length / 2); c.fillText(ws.slice(0, half).join(' '), cx, cy + rad * 1.55); c.fillText(ws.slice(half).join(' '), cx, cy + rad * 1.55 + Math.min(cw * .125, 15)); c.restore();
    });
    K.txt(c, i === 4 ? 'The winter shelf' : 'Every season has its shelf', w / 2, vh + h * .105, Math.min(w * (P ? .05 : .024), 24), { al: 'center', col: '#f3c26b' });
    if (i === 5) { c.fillStyle = 'rgba(20,14,10,.78)'; K.rr(c, w * .08, h * .925, w * .84, h * .05, 6); c.fill(); K.txt(c, 'Gallery hours: Tuesday to Saturday 9 to 4, Sunday 12 to 4', w / 2, h * .925 + h * .034, Math.min(w * (P ? .036 : .016), 15), { al: 'center', f: 'system-ui,sans-serif', w: 500 }); }
  }
};
