// effects/_shared/three/fx3.js : the one shared three.js helper for every effects/three/* demo.
// Handles: WebGL2 check + fallback, DPR cap + adaptive DPR, resize, visibility pause, reduced-motion twin, smoothed pointer, sleep when settled.
// Test hooks: ?nogl=1 forces the no-WebGL2 path, ?calm=1 forces the reduced-motion path.
import * as THREE from './three.module.js';
export { THREE };
const Q = new URLSearchParams(location.search);
export const isCalm = () => matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches || Q.get('calm') === '1';
export function hasWebGL2() { if (Q.get('nogl') === '1') return false; try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }
export const GLSL_NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;
export const FRAG_OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
export function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; }
// Soft studio light box for reflections (no HDR file needed): a dark room with a few bright panels, prefiltered once.
export function softboxEnv(renderer, panels) {
  const sc = new THREE.Scene(); sc.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: 0x2a2623, side: THREE.BackSide })));
  (panels || [[0, 5.9, 0, 8, 8, 14, 'x'], [-9.9, 1, 2, 6, 5, 8, 'z'], [9.9, 0, -2, 4, 6, 4, 'z']]).forEach(([x, y, z, w, hgt, k, ax]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hgt), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .96, .9).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); if (ax === 'x') m.rotation.x = Math.PI / 2; else m.rotation.y = Math.PI / 2; sc.add(m); });
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(sc, 0.04); pm.dispose(); return rt.texture;
}
export function mount(host, o = {}) {
  host.classList.add('fx3');
  if (!hasWebGL2()) { host.classList.add('fx3-fallback'); return null; }
  let renderer; try { renderer = new THREE.WebGLRenderer({ antialias: o.antialias !== false, alpha: !!o.alpha, powerPreference: 'low-power' }); } catch (e) { host.classList.add('fx3-fallback'); return null; }
  const calm = isCalm(); const maxDpr = o.maxDpr || 1.75;
  const s = { THREE, renderer, canvas: renderer.domElement, host, calm, w: 1, h: 1, dpr: 1, t: 0, onResize: [], p: { x: 0, y: 0, u: .5, v: .5, tx: 0, ty: 0, inside: false }, frame: null, sleeping: false, _raf: 0, visible: true };
  host.appendChild(s.canvas); s.canvas.setAttribute('aria-hidden', 'true');
  s.dpr0 = Math.min(window.devicePixelRatio || 1, innerWidth < 600 ? Math.min(maxDpr, 1.5) : maxDpr); s.dpr = s.dpr0;
  s.size = () => { const r = host.getBoundingClientRect(); s.w = Math.max(1, Math.round(r.width)); s.h = Math.max(1, Math.round(r.height)); renderer.setPixelRatio(s.dpr); renderer.setSize(s.w, s.h, false); s.onResize.forEach(f => f(s.w, s.h, s)); };
  s.settled = () => Math.abs(s.p.tx - s.p.x) + Math.abs(s.p.ty - s.p.y) < .003;
  s.render = () => { if (s.frame) { if (s.frame(s.t, s._dt || 0, s) === false) s.sleeping = true; } };
  s.wake = () => { s.sleeping = false; if (calm) { if (!s._raf) s._raf = requestAnimationFrame(() => { s._raf = 0; s.render(); }); } else s._go(); };
  s._go = () => { if (!s._raf && !s.calm && s.visible && !document.hidden && !s.sleeping && s.frame) { s._last = performance.now(); s._raf = requestAnimationFrame(s._tick); } };
  let slow = 0, n = 0;
  s._tick = now => { s._raf = 0; const dt = Math.min(.1, (now - s._last) / 1000); s._last = now; s._dt = dt; s.t += dt;
    const p = s.p, k = 1 - Math.pow(.001, dt); p.x += (p.tx - p.x) * k * .9; p.y += (p.ty - p.y) * k * .9; p.u = p.x * .5 + .5; p.v = p.y * .5 + .5;
    s.render();
    if (++n > 30 && n <= 90) { slow += dt; if (n === 90) { if (slow / 60 > .026 && s.dpr > 1) { s.dpr = Math.max(1, s.dpr - .5); s.size(); } } }   // adaptive DPR: drop resolution once if sustained slow
    if (!s.sleeping) s._go(); };
  s.start = frame => { s.frame = frame; host.dataset.ready = '1'; host.classList.add('fx3-live'); s.size(); if (calm) { s.render(); } else s._go(); };
  if (!calm) {
    const move = e => { const r = host.getBoundingClientRect(); s.p.tx = ((e.clientX - r.left) / r.width) * 2 - 1; s.p.ty = 1 - ((e.clientY - r.top) / r.height) * 2; s.p.inside = true; s.wake(); };
    host.addEventListener('pointermove', move, { passive: true }); host.addEventListener('pointerdown', move, { passive: true });
    host.addEventListener('pointerleave', () => { s.p.tx = 0; s.p.ty = 0; s.p.inside = false; s.wake(); });
  }
  new ResizeObserver(() => { s.size(); if (calm || s.sleeping) s.wake(); }).observe(host);
  new IntersectionObserver(es => { s.visible = es[0].isIntersecting; if (s.visible) s.wake(); }, { rootMargin: '80px' }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) s.wake(); });
  s.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); host.classList.remove('fx3-live'); host.classList.add('fx3-fallback'); s.sleeping = true; });
  host.__fx3 = s; return s;
}
