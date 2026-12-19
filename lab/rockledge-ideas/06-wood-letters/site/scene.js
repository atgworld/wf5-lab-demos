/* 06 Words cut from Vermont woods. Procedural CONCEPT. */
window.SCENES = window.SCENES || {};
SCENES['06'] = function (c, w, h, i) {
  const P = h > w; c.fillStyle = '#14110e'; c.fillRect(0, 0, w, h);
  K.grain(c, 0, 0, w, h, 'walnut', { seed: 9, vert: true }); c.fillStyle = 'rgba(8,5,3,.9)'; c.fillRect(0, 0, w, h);
  const woodText = (s, x, y, size, sp, seed, al = 'left', alpha = 1) => {
    const f = '700 ' + size + 'px Georgia,serif'; c.font = f; const tw = Math.ceil(c.measureText(s).width) + 8, th = Math.ceil(size * 1.3);
    const o = document.createElement('canvas'); o.width = tw; o.height = th; const q = o.getContext('2d');
    K.grain(q, 0, 0, tw, th, sp, { seed }); K.shade(q, 0, 0, tw, th, .3); q.globalCompositeOperation = 'destination-in'; q.font = f; q.textBaseline = 'alphabetic'; q.fillStyle = '#000'; q.fillText(s, 2, size * .98);
    const dx = al === 'center' ? x - tw / 2 : x; c.save(); c.globalAlpha = alpha; c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 14; c.shadowOffsetY = 6; c.drawImage(o, dx, y - size * .98); c.shadowColor = 'transparent'; c.font = f; c.strokeStyle = 'rgba(243,194,107,.4)'; c.lineWidth = 1; c.strokeText(s, dx + 2, y); c.restore();
  };
  const S = Math.min(w * (P ? .17 : .085), 130);
  const lines = P ? [['Made', 'cherry', 1], ['one', 'curly', 2], ['at a', 'walnut', 3], ['time', 'birdseye', 4], ['in', 'flame', 5], ['Vermont', 'oak', 6]] : null;
  const cutLine = (y) => { c.strokeStyle = '#f3c26b'; c.lineWidth = 2; c.shadowColor = '#f3c26b'; c.shadowBlur = 10; c.beginPath(); c.moveTo(w * .06, y); c.lineTo(w * .94, y); c.stroke(); c.shadowBlur = 0; };
  const sub = (t) => K.wrap(c, t, w * .5, h * (P ? .84 : .82), w * (P ? .84 : .56), Math.min(w * .03, 20), Math.min(w * (P ? .04 : .016), 17), { al: 'center', col: '#d8cdb8', f: 'Georgia,serif' });
  const words = [['Made', 'cherry'], ['one', 'curly'], ['at a time', 'oak'], ['in', 'flame'], ['Vermont', 'birdseye']];
  const draw = (n) => {
    if (P) { let y = h * .17; words.slice(0, n).forEach(([t, sp], k) => { woodText(t, w / 2, y + S * .8, S * (t === 'in' ? .8 : t === 'at a time' ? .8 : 1.05), sp, k + 3, 'center'); y += S * 1.15; }); }
    else { const rows = [[0, 1, 2], [3, 4]]; let y = h * .38; rows.forEach(r => { const items = r.filter(k => k < n); if (!items.length) return; c.font = '700 ' + S + 'px Georgia,serif'; const ws = items.map(k => c.measureText(words[k][0]).width + 8); const tot = ws.reduce((a, b) => a + b, 0) + (items.length - 1) * S * .3; let x = (w - tot) / 2; items.forEach((k, j) => { woodText(words[k][0], x, y + S * .7, S, words[k][1], k + 3); x += ws[j] + S * .3; }); y += S * 1.2; }); }
  };
  if (i === 0) { const y = h * (P ? .45 : .5); cutLine(y); K.txt(c, 'One cut at a time', w / 2, y + h * .08, Math.min(w * .04, 22), { al: 'center', col: '#d8cdb8' }); const r = K.rng(4); c.fillStyle = '#e8d3a8'; for (let k = 0; k < 60; k++) { c.globalAlpha = r() * .8; c.fillRect(w * (.3 + r() * .4), y + r() * h * .06, 2, 2); } c.globalAlpha = 1; }
  if (i === 1) { draw(2); }
  if (i === 2) { draw(3); }
  if (i === 3) { draw(5); sub('A small, family owned Vermont farm crafting custom furniture from native wood for generations.'); }
  if (i === 4) {
    const sp = ['birdseye', 'curly', 'cherry', 'walnut', 'flame', 'oak']; const sz = Math.min(w * (P ? .12 : .06), 66);
    K.txt(c, 'Vermont and Northern New England woods', w / 2, h * .1, Math.min(w * (P ? .045 : .022), 22), { al: 'center', col: '#f3c26b', f: 'system-ui,sans-serif', w: 500 });
    const per = P ? 1 : 2; sp.forEach((k, j) => { const col = j % per, row = j / per | 0, x = w * (per === 1 ? .5 : .27 + col * .46), y = h * (P ? .2 : .3) + row * sz * 1.35; woodText(K.species[k].n, x, y, sz * (P ? .8 : .9), k, j + 11, 'center'); });
  }
  if (i === 5) {
    const nav = [['Furniture', 'oak'], ['Gifts', 'curly'], ['Visit', 'cherry'], ['Hours', 'flame'], ['Contact', 'birdseye']]; const sz = Math.min(w * (P ? .13 : .07), 84);
    nav.forEach(([t, sp], k) => { woodText(t, w / 2, h * (P ? .22 : .28) + k * sz * 1.25, sz, sp, k + 20, 'center', k === 2 ? 1 : .85); });
    c.fillStyle = '#f3c26b'; c.fillRect(w * .5 - sz * 1.3, h * (P ? .22 : .28) + 2 * sz * 1.25 + sz * .15, sz * 2.6, 3);
  }
  K.txt(c, 'Rockledge Farm Woodworks', w / 2, h * .05, Math.min(w * (P ? .04 : .016), 16), { al: 'center', col: '#a89a80', f: 'system-ui,sans-serif', w: 500 });
};
