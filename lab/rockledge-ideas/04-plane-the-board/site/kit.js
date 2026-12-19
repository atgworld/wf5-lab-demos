/* Rockledge concept kit: procedural stand-in art. Everything drawn here is CONCEPT, not the farm's photography. */
const K = {};
K.rng = s => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
K.ridge = (x, s) => Math.sin(x * 1.3 + s) * .5 + Math.sin(x * 2.9 + s * 2.1) * .3 + Math.sin(x * 6.1 + s * 3.3) * .2;
K.skies = {
  day: ['#86b9e3', '#e8f1ee'], dawn: ['#6d84b8', '#f2c9a0'], autumn: ['#e2a56c', '#f7e5c4'],
  winter: ['#aebdca', '#eef1f2'], spring: ['#b3d3e4', '#f0f2dc'], summer: ['#6fb0e6', '#e4f0f6'],
  dusk: ['#27304d', '#e08f58'], night: ['#0f1220', '#2a2433'], barn: ['#2a1c14', '#6b4a2e']
};
K.sky = (c, w, h, k, hor = .6) => { const g = c.createLinearGradient(0, 0, 0, h * hor); g.addColorStop(0, K.skies[k][0]); g.addColorStop(1, K.skies[k][1]); c.fillStyle = g; c.fillRect(0, 0, w, h); };
K.hills = (c, w, h, base, amp, col, seed, freq = 3) => {
  c.fillStyle = col; c.beginPath(); c.moveTo(0, h);
  for (let x = 0; x <= w; x += 6) c.lineTo(x, h * base - K.ridge(x / w * freq, seed) * amp * h);
  c.lineTo(w, h); c.closePath(); c.fill();
};
K.species = {
  walnut: { n: 'Black Walnut', base: '#4b3322', dark: '#26170d', light: '#74503a' },
  cherry: { n: 'Cherry', base: '#a85a36', dark: '#6f3519', light: '#cc7f55' },
  curly: { n: 'Curly Maple', base: '#dfbd7f', dark: '#aa7d3c', light: '#f3deaa' },
  birdseye: { n: 'Birdseye Maple', base: '#e6cd96', dark: '#7e4f22', light: '#f5e6bd' },
  flame: { n: 'Flame Birch', base: '#d4a768', dark: '#94622e', light: '#eccb94' },
  oak: { n: 'Oak', base: '#b88c58', dark: '#7d5731', light: '#d9b27d' },
  spalted: { n: 'Spalted Maple', base: '#d9c6a0', dark: '#3b2f25', light: '#f0e3c4' }
};
/* grain: fill rect (x,y,w,h) with procedural wood. opts: seed, vert, rough (0..1 rough-sawn look) */
K.grain = (c, x, y, w, h, sp, o = {}) => {
  const S = typeof sp === 'string' ? K.species[sp] : sp, r = K.rng(o.seed || 7), v = !!o.vert;
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = S.base; c.fillRect(x, y, w, h);
  const L = v ? h : w, T = v ? w : h, n = Math.max(30, Math.floor(T / 3.2));
  for (let i = 0; i < n; i++) {
    const t = (i / n) * T + (r() - .5) * 5, ph = r() * 9, am = (S.n === 'Flame Birch' ? 14 : S.n === 'Curly Maple' ? 3 : 5) * (.3 + r());
    const col = r() > .5 ? S.dark : S.light; c.globalAlpha = .07 + r() * .2; c.strokeStyle = col; c.lineWidth = .6 + r() * 2.2;
    c.beginPath();
    for (let u = 0; u <= L; u += 10) {
      const wv = Math.sin(u / L * 5 + ph) * am + Math.sin(u / L * 13 + ph * 2) * am * .35 + Math.sin(u / L * 2 + ph + t / T * 6) * am * 1.6;
      v ? c.lineTo(x + t + wv, y + u) : c.lineTo(x + u, y + t + wv);
    }
    c.stroke();
  }
  if (S.n === 'Curly Maple' || S.n === 'Birdseye Maple') {
    for (let u = 0; u < L; u += 5 + r() * 4) { c.globalAlpha = .05 + r() * .1; c.fillStyle = (u / 7 | 0) % 2 ? S.dark : S.light; v ? c.fillRect(x, y + u, w, 2 + r() * 4) : c.fillRect(x + u, y, 2 + r() * 4, h); }
  }
  if (S.n === 'Birdseye Maple') {
    for (let i = 0; i < w * h / 2600; i++) { const ex = x + r() * w, ey = y + r() * h, er = 1.5 + r() * 3.5; c.globalAlpha = .55; c.fillStyle = S.dark; c.beginPath(); c.ellipse(ex, ey, er, er * .8, 0, 0, 7); c.fill(); c.globalAlpha = .22; c.strokeStyle = S.dark; c.lineWidth = 1; c.beginPath(); c.ellipse(ex, ey, er * 2.4, er * 1.8, 0, 0, 7); c.stroke(); }
  }
  if (S.n === 'Spalted Maple') {
    for (let i = 0; i < 9; i++) { c.globalAlpha = .5; c.strokeStyle = '#2a211b'; c.lineWidth = .8 + r() * 1.4; c.beginPath(); let px = x + r() * w, py = y + r() * h; c.moveTo(px, py); for (let k = 0; k < 24; k++) { px += (r() - .5) * 26; py += (r() - .5) * 26; c.lineTo(px, py); } c.stroke(); }
  }
  if (o.rough) { for (let i = 0; i < w * h / 70; i++) { c.globalAlpha = .08 + r() * .14; c.fillStyle = r() > .5 ? '#000' : '#fff'; c.fillRect(x + r() * w, y + r() * h, 1 + r() * 3, 1); } }
  c.restore(); c.globalAlpha = 1;
};
K.shade = (c, x, y, w, h, a = .35) => { const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, 'rgba(255,255,255,' + a * .5 + ')'); g.addColorStop(.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + a + ')'); c.fillStyle = g; c.fillRect(x, y, w, h); };
K.rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
K.tree = (c, x, y, h, season, seed = 3) => {
  const r = K.rng(seed); c.save();
  c.strokeStyle = season === 'winter' ? '#4a3d36' : '#4a372a'; c.lineCap = 'round'; c.lineWidth = h * .06; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * .5); c.stroke();
  if (season === 'winter') {
    c.lineWidth = h * .018; for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (r() - .5) * 2.4, l = h * (.18 + r() * .28), by = y - h * (.3 + r() * .4); c.beginPath(); c.moveTo(x, by); c.lineTo(x + Math.cos(a) * l, by + Math.sin(a) * l); c.stroke(); }
  } else {
    const cols = { summer: ['#2f6b34', '#3f8a40', '#5ba04b'], autumn: ['#c3481e', '#e08a22', '#b0301c'], spring: ['#9cc46a', '#b9d98c', '#e8c4cf'] }[season];
    for (let i = 0; i < 26; i++) { c.fillStyle = cols[i % 3]; c.globalAlpha = .9; const a = r() * 6.28, d = r() * h * .26; c.beginPath(); c.arc(x + Math.cos(a) * d, y - h * .68 + Math.sin(a) * d * .8, h * (.1 + r() * .08), 0, 7); c.fill(); }
  }
  c.restore(); c.globalAlpha = 1;
};
/* barn end-on: x,y = bottom centre; bw = body width. open: 0..1 door opening; lit: interior glow; snow: roof snow */
K.barn = (c, x, y, bw, o = {}) => {
  const bh = bw * .62, rh = bw * .34, left = x - bw / 2, top = y - bh, red = o.red || '#8f2c25';
  c.save();
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + bw * .06, y + 2, bw * .62, bw * .05, 0, 0, 7); c.fill();
  c.fillStyle = red; c.fillRect(left, top, bw, bh);
  c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 1; for (let i = 1; i < 22; i++) { c.beginPath(); c.moveTo(left + bw * i / 22, top); c.lineTo(left + bw * i / 22, y); c.stroke(); }
  c.fillStyle = red; c.beginPath(); c.moveTo(left, top); c.lineTo(x, top - rh); c.lineTo(left + bw, top); c.closePath(); c.fill();
  c.strokeStyle = '#efe6d3'; c.lineWidth = Math.max(2, bw * .012); c.beginPath(); c.moveTo(left - 2, top + 1); c.lineTo(x, top - rh - 1); c.lineTo(left + bw + 2, top + 1); c.stroke(); c.strokeRect(left, top, bw, bh);
  if (o.snow) { c.fillStyle = '#f4f6f7'; c.beginPath(); c.moveTo(left - bw * .02, top + 2); c.lineTo(x, top - rh - 3); c.lineTo(left + bw * 1.02, top + 2); c.lineTo(left + bw * .96, top + bw * .035); c.lineTo(x, top - rh + bw * .05); c.lineTo(left + bw * .04, top + bw * .035); c.closePath(); c.fill(); }
  if (o.sign !== false) { c.fillStyle = '#efe6d3'; c.font = '600 ' + Math.max(7, bw * .06) + 'px Georgia,serif'; c.textAlign = 'center'; c.fillText('ROCKLEDGE FARM', x, top - rh * .18); }
  const dw = bw * .46, dh = bh * .78, dx = x - dw / 2, dy = y - dh, op = o.open || 0;
  if (op > 0 || o.lit) { const g = c.createLinearGradient(0, dy, 0, y); g.addColorStop(0, '#6b3f1c'); g.addColorStop(1, '#f0b35c'); c.fillStyle = g; c.fillRect(dx, dy, dw, dh); if (o.interior) o.interior(c, dx, dy, dw, dh); }
  const leaf = dw / 2 * (1 - op * .88);
  [[dx, -1], [dx + dw, 1]].forEach(([ex, sgn]) => { const px = sgn < 0 ? ex : ex - leaf; c.fillStyle = '#7a241e'; c.fillRect(px, dy, leaf, dh); c.strokeStyle = '#efe6d3'; c.lineWidth = Math.max(1.5, bw * .008); c.strokeRect(px, dy, leaf, dh); c.beginPath(); c.moveTo(px, dy); c.lineTo(px + leaf, y); c.moveTo(px + leaf, dy); c.lineTo(px, y); c.stroke(); });
  c.strokeStyle = '#efe6d3'; c.lineWidth = Math.max(2, bw * .014); c.strokeRect(dx, dy, dw, dh);
  if (!o.noWin) { c.fillStyle = o.lit ? '#f7c76b' : '#2a1f1b'; [[.12], [.8]].forEach(([f]) => c.fillRect(left + bw * f, top + bh * .22, bw * .08, bh * .2)); }
  c.restore();
};
K.board = (c, x, y, w, h, sp, seed, r = 8) => { c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 10; c.shadowOffsetY = 5; K.rr(c, x, y, w, h, r); c.fillStyle = '#000'; c.fill(); c.restore(); c.save(); K.rr(c, x, y, w, h, r); c.clip(); K.grain(c, x, y, w, h, sp, { seed }); K.shade(c, x, y, w, h, .18); c.restore(); };
K.round = (c, cx, cy, rad, sp, seed) => { c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 10; c.shadowOffsetY = 5; c.beginPath(); c.arc(cx, cy, rad, 0, 7); c.fillStyle = '#000'; c.fill(); c.restore(); c.save(); c.beginPath(); c.arc(cx, cy, rad, 0, 7); c.clip(); K.grain(c, cx - rad, cy - rad, rad * 2, rad * 2, sp, { seed }); c.restore(); };
K.spoon = (c, x, y, len, sp, seed, ang = -.5) => { c.save(); c.translate(x, y); c.rotate(ang); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 8; c.shadowOffsetY = 4; const w = len * .12; c.beginPath(); c.ellipse(len * .38, 0, len * .16, w * 1.15, 0, 0, 7); c.rect(-len * .5, -w * .32, len * .72, w * .64); c.fillStyle = '#000'; c.fill(); c.shadowColor = 'transparent'; c.clip(); K.grain(c, -len * .55, -w * 1.4, len * 1.2, w * 2.8, sp, { seed }); c.restore(); };
K.bowl = (c, cx, cy, rad, sp, seed) => { c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 12; c.shadowOffsetY = 6; c.beginPath(); c.ellipse(cx, cy, rad, rad * .45, 0, 0, 7); c.fillStyle = '#000'; c.fill(); c.restore(); c.save(); c.beginPath(); c.ellipse(cx, cy, rad, rad * .45, 0, 0, 7); c.clip(); K.grain(c, cx - rad, cy - rad, rad * 2, rad * 2, sp, { seed }); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(cx, cy - rad * .06, rad * .82, rad * .3, 0, 0, 7); c.fill(); c.restore(); };
K.peg = (c, x, y, w, sp, seed, n = 5) => { K.board(c, x, y, w, w * .09, sp, seed, 4); for (let i = 0; i < n; i++) { const px = x + w * (i + .5) / n; c.fillStyle = '#e8d6b0'; c.fillRect(px - w * .012, y + w * .09, w * .024, w * .05); c.beginPath(); c.arc(px, y + w * .145, w * .02, 0, 7); c.fill(); } };
K.clock = (c, cx, cy, rad, sp, seed) => { K.round(c, cx, cy, rad, sp, seed); c.fillStyle = '#f2ead8'; c.beginPath(); c.arc(cx, cy, rad * .72, 0, 7); c.fill(); c.strokeStyle = '#231a14'; c.lineWidth = rad * .05; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx, cy - rad * .5); c.moveTo(cx, cy); c.lineTo(cx + rad * .32, cy + rad * .1); c.stroke(); };
K.stamp = (c, w, h, t = 'CONCEPT') => { c.save(); c.font = '600 ' + Math.max(9, Math.min(w, h) * .028) + 'px system-ui,sans-serif'; const pad = 6, tw = c.measureText(t).width + pad * 2, fh = Math.max(15, Math.min(w, h) * .05); c.fillStyle = 'rgba(20,16,12,.72)'; c.fillRect(8, h - fh - 8, tw, fh); c.fillStyle = '#efe7d8'; c.textBaseline = 'middle'; c.fillText(t, 8 + pad, h - fh / 2 - 8); c.restore(); };
K.txt = (c, s, x, y, size, o = {}) => { c.save(); c.font = (o.w || 600) + ' ' + size + 'px ' + (o.f || 'Georgia,serif'); c.fillStyle = o.col || '#efe7d8'; c.textAlign = o.al || 'left'; c.textBaseline = o.bl || 'alphabetic'; if (o.sh) { c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 8; } c.fillText(s, x, y, o.mw || (K.cur ? K.cur.W * .94 : 1e4)); c.restore(); };
K.wrap = (c, s, x, y, mw, lh, size, o = {}) => { c.save(); c.font = (o.w || 400) + ' ' + size + 'px ' + (o.f || 'system-ui,sans-serif'); c.fillStyle = o.col || '#efe7d8'; c.textAlign = o.al || 'left'; const ws = s.split(' '); let ln = ''; for (const wd of ws) { const t = ln + wd + ' '; if (c.measureText(t).width > mw && ln) { c.fillText(ln.trim(), x, y); ln = wd + ' '; y += lh; } else ln = t; } c.fillText(ln.trim(), x, y); c.restore(); return y; };
K.mount = (el, W, H, fn, i, dpr = 1.5) => { K.cur = { W, H }; const cv = document.createElement('canvas'); cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + '/' + H; const c = cv.getContext('2d'); c.scale(dpr, dpr); fn(c, W, H, i); K.stamp(c, W, H); el.appendChild(cv); return cv; };
