import { THREE, mount, softboxEnv, canvasTex } from '../../_shared/three/fx3.js';
// A product that floats: the object bobs, tilts toward the pointer, and its soft shadow shrinks and fades as it rises (a fake, but the cheapest convincing ground contact).
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.75 });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1.6, .1, 40); cam.position.set(0, 1.4, 8); cam.lookAt(0, .6, 0); scn.environment = softboxEnv(renderer); scn.background = new THREE.Color(0xf1e9dc);
  const prof = [new THREE.Vector2(0, -.9), ...new THREE.SplineCurve([[.5, -1], [.86, -.72], [1, -.1], [.9, .5], [.55, .95], [.48, 1.15], [.52, 1.2]].map(([x, y]) => new THREE.Vector2(x * .9, y * .9))).getPoints(48), new THREE.Vector2(.45 * .9, 1.3 * .9), new THREE.Vector2(0, 1.32 * .9)];
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), new THREE.MeshPhysicalMaterial({ color: 0x2f5d62, roughness: .28, metalness: .15, clearcoat: 1, clearcoatRoughness: .1 }));
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, .22, 40), new THREE.MeshStandardMaterial({ color: 0xe7d6b3, roughness: .3, metalness: 1 })); cap.position.y = 1.35 * .9 + .1;
  const obj = new THREE.Group(); obj.add(body, cap); scn.add(obj);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0xf1e9dc, roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.2; scn.add(floor);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(30,20,10,.6)'); r.addColorStop(.55, 'rgba(30,20,10,.15)'); r.addColorStop(1, 'rgba(30,20,10,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }, false) })); sh.rotation.x = -Math.PI / 2; sh.position.y = -1.19; scn.add(sh);
  scn.add(new THREE.DirectionalLight(0xfff1de, 1.3).translateX(3).translateY(5).translateZ(4));
  s.onResize.push((w, h) => { cam.aspect = w / h; cam.position.z = w / h < 1.2 ? 11 : 8; cam.updateProjectionMatrix(); });
  s.start(() => { const t = s.calm ? 1.2 : s.t, lift = .22 + Math.sin(t * 1.1) * .16; obj.position.y = lift; obj.rotation.y = t * .35 + s.p.x * .7; obj.rotation.x = s.p.y * -.18; obj.rotation.z = Math.sin(t * .8) * .04; const k = 1 - lift * .8; sh.scale.setScalar(k); sh.material.opacity = .55 + (1 - k); renderer.render(scn, cam); if (s.calm) return false; });
}
