import { THREE, mount, softboxEnv } from '../../_shared/three/fx3.js';
// 260 floating pebbles drawn in ONE draw call (InstancedMesh). Each bobs on its own phase and drifts away from the pointer.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1.6, .1, 60); cam.position.set(0, 0, 11); scn.environment = softboxEnv(renderer); scn.environmentIntensity = .9;
  const N = innerWidth < 600 ? 140 : 260, geo = new THREE.IcosahedronGeometry(.34, 1), mat = new THREE.MeshStandardMaterial({ roughness: .38, metalness: .08, flatShading: true });
  const im = new THREE.InstancedMesh(geo, mat, N); scn.add(im); scn.add(new THREE.DirectionalLight(0xffe6c7, 1.6).translateX(3).translateY(5).translateZ(6));
  const pal = [0xe0522b, 0xe7d6b3, 0x8fb7a8, 0xf2d27a, 0xc9b6e4].map(c => new THREE.Color(c)), base = [], ph = [];
  for (let i = 0; i < N; i++) { base.push(new THREE.Vector3((Math.random() - .5) * 17, (Math.random() - .5) * 9, (Math.random() - .5) * 8)); ph.push(Math.random() * 6.28, .5 + Math.random() * 1.2, .5 + Math.random() * 1.4); im.setColorAt(i, pal[i % 5]); }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), pos = new THREE.Vector3(), mp = new THREE.Vector3();
  s.onResize.push((w, h) => { cam.aspect = w / h; cam.updateProjectionMatrix(); });
  s.start(() => {
    const t = s.calm ? 4 : s.t; mp.set(s.p.x * 8, s.p.y * 4.3, 0);
    for (let i = 0; i < N; i++) { const b = base[i], p = ph[i * 3], sp = ph[i * 3 + 1], sz = ph[i * 3 + 2];
      pos.set(b.x + Math.sin(t * .3 * sp + p) * .5, b.y + Math.sin(t * .5 * sp + p) * .45, b.z);
      const dx = pos.x - mp.x, dy = pos.y - mp.y, d2 = dx * dx + dy * dy; if (d2 < 5 && s.p.inside) { const f = (1 - d2 / 5) * 1.6 / Math.sqrt(d2 + .01); pos.x += dx * f; pos.y += dy * f; }
      e.set(t * .3 * sp + p, t * .2 * sp, p); q.setFromEuler(e); sc.setScalar(sz); m.compose(pos, q, sc); im.setMatrixAt(i, m); }
    im.instanceMatrix.needsUpdate = true; renderer.render(scn, cam);
  });
}
