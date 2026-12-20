import { THREE, mount, softboxEnv, canvasTex } from '../../_shared/three/fx3.js';
// Product turntable: physically based glazed jar (lathe), studio reflections from a generated softbox environment, soft ground shadow, drag to spin.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.75 });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1.4, .1, 40); cam.position.set(0, 1.25, 6.4); cam.lookAt(0, .55, 0);
  scn.environment = softboxEnv(renderer); scn.background = new THREE.Color(0xcfc3ae);
  const prof = [new THREE.Vector2(0, 0), ...new THREE.SplineCurve([[.62, 0], [.78, .1], [.9, .55], [1, 1.1], [.95, 1.6], [.74, 1.9], [.5, 2.02], [.46, 2.14], [.54, 2.2]].map(([x, y]) => new THREE.Vector2(x * .8, y * .8))).getPoints(48), new THREE.Vector2(.4 * .8, 2.22 * .8), new THREE.Vector2(0, 2.24 * .8)];
  const glaze = new THREE.MeshPhysicalMaterial({ color: 0xb4532a, roughness: .22, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, sheen: .3, sheenColor: new THREE.Color(0xffd9b0) });
  const jar = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), glaze); jar.position.y = 0;
  const band = new THREE.Mesh(new THREE.TorusGeometry(.93 * .8, .035, 16, 72), new THREE.MeshStandardMaterial({ color: 0xe7d6b3, roughness: .35, metalness: .9 })); band.rotation.x = Math.PI / 2; band.position.y = .86 * .8 * 1.1;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.42, .075, 16, 36, Math.PI * 1.1), glaze); handle.position.set(.78, 1.05, 0); handle.rotation.z = -Math.PI * .55;
  const label = new THREE.Mesh(new THREE.CylinderGeometry(.84, .87, .5, 40, 1, true, -.7, 1.4), new THREE.MeshStandardMaterial({ color: 0xf3ead7, roughness: .7 })); label.position.set(0, .95, 0); label.rotation.y = Math.PI / 2;
  const rot = new THREE.Group(); rot.add(jar, band, handle, label); scn.add(rot);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(3.2, 64), new THREE.MeshStandardMaterial({ color: 0xcfc3ae, roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -.002; scn.add(floor);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(.5, 'rgba(0,0,0,.18)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }, false) }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = .004; scn.add(sh);
  const key = new THREE.DirectionalLight(0xfff1de, 1.2); key.position.set(3, 5, 4); scn.add(key);
  let yaw = .6, vel = 0, drag = false, lx = 0;
  host.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; host.setPointerCapture(e.pointerId); host.classList.add('is-drag'); });
  host.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; yaw += dx * .01; vel = dx * .01; s.wake(); });
  const up = () => { drag = false; host.classList.remove('is-drag'); s.wake(); }; host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  host.tabIndex = 0; host.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') yaw -= .2; else if (e.key === 'ArrowRight') yaw += .2; else return; s.wake(); });
  const fit = (w, h) => { cam.aspect = w / h; cam.position.z = w / h < 1 ? 8.6 : 6.4; cam.updateProjectionMatrix(); }; s.onResize.push(fit);
  s.start((t, dt) => { if (!s.calm && !drag) yaw += (dt || 0) * .55; rot.rotation.y = yaw; renderer.render(scn, cam); if (s.calm) return false; });
}
