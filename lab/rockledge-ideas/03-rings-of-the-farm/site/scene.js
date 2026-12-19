/* 03 Rings of the farm: history written as tree rings. Procedural CONCEPT. */
window.SCENES = window.SCENES || {};
SCENES['03'] = function (c, w, h, i) {
  const P = h > w; c.fillStyle = '#1c1814'; c.fillRect(0, 0, w, h);
  const cx = P ? w * .5 : w * .3, cy = P ? h * .3 : h * .5, R = P ? Math.min(w * .42, h * .24) : Math.min(h * .4, w * .24);
  const data = [['Late 1700s', 'Our family first homesteaded farms in this area.'], ['Early 1800s', 'The first home and barns were built, much added on over the years.'], ['Mid-1800s', 'Our own branch of the family left Vermont for Massachusetts, and eventually New York and New Jersey.'], ['1930s', 'The great-great-grandparents returned to their Vermont roots, purchasing Rockledge Farm, and began a mail-order business.'], ['1940s', 'They acquired a water-powered Grist Mill in Reading Village, and sold Rockledge Farm Stone Ground Wheat Flour.'], ['Today', 'A small, family operated business. Barns converted to workshops, wood storage and the Gallery.']];
  const widths = [.14, .15, .08, .2, .2, .23], tot = widths.reduce((a, b) => a + b, 0);
  let acc = 0; const rad = widths.map(x => (acc += x) / tot * R);
  c.save(); c.beginPath(); c.arc(cx, cy, R * 1.06, 0, 7); c.fillStyle = '#2b1d12'; c.fill(); c.restore();
  const wob = (a, k) => 1 + Math.sin(a * 3 + k) * .012 + Math.sin(a * 7 + k * 2) * .006;
  const ring = (k, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); for (let a = 0; a <= 6.29; a += .05) { const r = rad[k] * wob(a, k), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; a ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); c.stroke(); };
  c.save(); c.beginPath(); for (let a = 0; a <= 6.29; a += .05) { const r = R * wob(a, 5); c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); c.clip();
  K.grain(c, cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2, 'walnut', { seed: 3 }); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2);
  for (let k = 0; k <= i; k++) { const g = c.createRadialGradient(cx, cy, k ? rad[k - 1] : 0, cx, cy, rad[k]); g.addColorStop(0, 'rgba(232,186,120,.0)'); g.addColorStop(1, 'rgba(232,186,120,' + (.16 + k * .03) + ')'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, rad[k], 0, 7); c.fill(); }
  c.restore();
  for (let k = 0; k <= i; k++) ring(k, k === i ? '#f3c26b' : 'rgba(25,14,8,.75)', k === i ? 3.2 : (k === 2 ? 1 : 2.2));
  c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 3; c.beginPath(); for (let a = 0; a <= 6.29; a += .05) { const r = R * 1.04 * wob(a, 5); a ? c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); c.stroke();
  c.fillStyle = '#f3c26b'; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill();
  /* write-on head */
  const a0 = -.6; c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(cx + Math.cos(a0) * rad[i], cy + Math.sin(a0) * rad[i], 5, 0, 7); c.fill();
  /* ring labels along a ray */
  
  const tx = P ? w * .08 : w * .6, ty = P ? h * .62 : h * .3, tw = P ? w * .84 : w * .34, fs = Math.min(w * (P ? .1 : .052), 46);
  K.txt(c, data[i][0], tx, ty, fs, { col: '#f3c26b' });
  K.wrap(c, data[i][1], tx, ty + fs * 1.1, tw, fs * .62, fs * .46, { f: 'Georgia,serif', col: '#efe7d8' });
  /* timeline pips */
  for (let k = 0; k < 6; k++) { c.fillStyle = k <= i ? '#f3c26b' : 'rgba(239,231,216,.25)'; c.beginPath(); c.arc(tx + k * (tw / 5), P ? h * .91 : h * .83, 4, 0, 7); c.fill(); K.txt(c, ['1700s', '1800s', 'mid', '1930s', '1940s', 'now'][k], tx + k * (tw / 5), P ? h * .945 : h * .875, Math.min(w * .016 + 3, 12), { al: 'center', f: 'system-ui,sans-serif', col: k <= i ? '#f3c26b' : '#8a7e6a', w: 500 }); }
};
