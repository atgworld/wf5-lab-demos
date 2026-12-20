import { THREE, mount } from '../../_shared/three/fx3.js';
// Scroll-driven camera dolly: the page scroll position moves the camera along a spline through a small scene. The stage is a tall section; the canvas is sticky inside it.
const sec = document.querySelector('[data-stage]'), host = sec.querySelector('.fx3');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scn = new THREE.Scene(); scn.background = new THREE.Color(0x1b1713); scn.fog = new THREE.Fog(0x1b1713, 6, 26);
  scn.add(new THREE.HemisphereLight(0xffe6c7, 0x2a1d17, 1.1)); const sun = new THREE.DirectionalLight(0xffd29a, 2.2); sun.position.set(4, 8, 3); scn.add(sun);
  const pal = [0xe0522b, 0xe7d6b3, 0x8fb7a8, 0xf2d27a, 0xc9b6e4], geos = [new THREE.CylinderGeometry(.5, .6, 1.6, 28), new THREE.SphereGeometry(.7, 32, 20), new THREE.BoxGeometry(1.1, 1.1, 1.1), new THREE.TorusGeometry(.6, .22, 16, 40), new THREE.ConeGeometry(.65, 1.5, 6)];
  const stops = [[0, 0, 0], [2.2, .2, -7], [-2, .5, -14], [1.6, .3, -21], [0, .9, -29]];
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 80), new THREE.MeshStandardMaterial({ color: 0x3a2d24, roughness: .95 })); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -.7, -15); scn.add(ground);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  stops.forEach(([x, y, z], i) => { for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(geos[(i + k) % 5], new THREE.MeshStandardMaterial({ color: pal[(i * 2 + k) % 5], roughness: .45, metalness: .1 })); const side = k === 0 ? -1 : k === 1 ? 1 : 0; m.position.set(x + side * (2 + rnd()), -.7 + .8 + (k === 2 ? 1.8 : 0), z - 1.5 - rnd() * 2); m.rotation.set(rnd(), rnd() * 3, 0); scn.add(m); } });
  const path = new THREE.CatmullRomCurve3(stops.map(([x, y, z]) => new THREE.Vector3(x, y + .6, z + 4.5))), look = new THREE.CatmullRomCurve3(stops.map(([x, y, z]) => new THREE.Vector3(x * .6, y + .4, z - 1.5)));
  const cam = new THREE.PerspectiveCamera(48, 1.6, .1, 60); s.onResize.push((w, h) => { cam.aspect = w / h; cam.updateProjectionMatrix(); });
  let target = 0, cur = 0; const prog = () => { const r = sec.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight); return Math.min(1, Math.max(0, -r.top / span)); };
  addEventListener('scroll', () => { target = prog(); s.wake(); }, { passive: true }); target = cur = prog();
  const label = sec.querySelector('[data-step]');
  s.start((t, dt) => {
    if (s.calm) cur = Math.round(target * 4) / 4; else cur += (target - cur) * Math.min(1, (dt || .016) * 5);   // calm twin: jump station to station, no glide
    const u = Math.min(.999, Math.max(0, cur)); cam.position.copy(path.getPoint(u)); cam.lookAt(look.getPoint(u)); renderer.render(scn, cam);
    if (label) label.textContent = 'Stop ' + (1 + Math.min(4, Math.round(cur * 4))) + ' of 5';
    if (!s.calm && Math.abs(target - cur) < .0004) return false;
  });
}
