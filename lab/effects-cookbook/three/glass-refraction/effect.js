import { THREE, mount, softboxEnv, canvasTex } from '../../_shared/three/fx3.js';
// Glass: MeshPhysicalMaterial with transmission + thickness bends the stripes behind it. The most expensive effect in this set (three.js renders the scene a second time for transmission), so DPR is capped at 1.25.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.25 });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1.6, .1, 40); cam.position.set(0, 0, 8.5); scn.environment = softboxEnv(renderer);
  const back = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#f4efe6'; g.fillRect(0, 0, w, h); const c = ['#e0522b', '#2f5d62', '#f2d27a', '#1b1713']; for (let i = 0; i < 16; i++) { g.fillStyle = c[i % 4]; g.fillRect(i * 64, 0, 32, h); } g.fillStyle = '#f4efe6'; g.beginPath(); g.arc(512, 256, 120, 0, 7); g.fill(); g.fillStyle = '#e0522b'; g.fillRect(340, 236, 344, 40); });
  back.wrapS = THREE.RepeatWrapping; const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), new THREE.MeshBasicMaterial({ map: back })); wall.position.z = -3; scn.add(wall);
  const prof = [[0, 0], [.5, 0], [.58, .05], [.55, .5], [.38, .95], [.36, 1.5], [.5, 1.8], [.46, 2.1]].map(([x, y]) => new THREE.Vector2(x * 1.35, (y - 1.05) * 1.35));
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, thickness: 1.2, ior: 1.45, roughness: .04, metalness: 0, clearcoat: 1, attenuationColor: new THREE.Color(0xcfeadf), attenuationDistance: 4 });
  const bottle = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), glass); const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 5), glass); orb.position.x = 2.8; const ring = new THREE.Mesh(new THREE.TorusGeometry(.8, .28, 32, 64), glass); ring.position.x = -3;
  const grp = new THREE.Group(); grp.add(bottle, orb, ring); scn.add(grp);
  s.onResize.push((w, h) => { cam.aspect = w / h; cam.position.z = Math.max(8.5, 8.5 * 1.6 / (w / h) * .85); cam.updateProjectionMatrix(); });
  s.start(() => { const t = s.calm ? 2 : s.t; bottle.rotation.y = t * .5; orb.rotation.set(t * .3, t * .4, 0); ring.rotation.set(t * .6, t * .2, 0); wall.position.x = Math.sin(t * .3) * .8 + s.p.x * .8; grp.position.y = Math.sin(t * .6) * .12; renderer.render(scn, cam); if (s.calm) return false; });
}
