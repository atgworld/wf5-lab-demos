import { THREE, mount, softboxEnv } from '../../_shared/three/fx3.js';
// Extruded block lettering from ANY text and any installed font: the word is drawn to a hidden 2D canvas, scanned into horizontal runs, and each run becomes one stretched box (InstancedMesh).
// (TextGeometry with a typeface JSON file is the crisper, heavier alternative; this needs no font file.)
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const word = host.dataset.text || 'OPEN', COLS = 120, ROWS = 36;
  const c = document.createElement('canvas'); c.width = COLS * 4; c.height = ROWS * 4; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = c.height * .95; g.font = `900 ${fs}px "Arial Black", Impact, system-ui, sans-serif`; const mw = g.measureText(word).width; if (mw > c.width * .94) { fs *= c.width * .94 / mw; g.font = `900 ${fs}px "Arial Black", Impact, system-ui, sans-serif`; } g.fillText(word, c.width / 2, c.height / 2 + fs * .04);
  const img = g.getImageData(0, 0, c.width, c.height).data, runs = [];
  for (let y = 0; y < ROWS; y++) { let x = 0; while (x < COLS) { const on = i => img[((y * 4 + 2) * c.width + (i * 4 + 2)) * 4] > 127; if (on(x)) { let x2 = x; while (x2 + 1 < COLS && on(x2 + 1)) x2++; runs.push([x, x2 - x + 1, y]); x = x2 + 1; } else x++; } }
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 2.2, .1, 80); cam.position.set(0, 0, 24); scn.environment = softboxEnv(renderer); scn.environmentIntensity = .8;
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xe0522b, roughness: .32, metalness: .15 }), runs.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pos = new THREE.Vector3(), cell = .2;
  runs.forEach(([x, w, y], i) => { pos.set((x + w / 2 - COLS / 2) * cell, (ROWS / 2 - y - .5) * cell, 0); sc.set(w * cell * .995, cell * .995, 1.1); m.compose(pos, q, sc); im.setMatrixAt(i, m); });
  const grp = new THREE.Group(); grp.add(im); scn.add(grp); scn.add(new THREE.DirectionalLight(0xfff0dc, 2.2).translateX(-4).translateY(6).translateZ(8));
  const back = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ color: 0xe9e1d3, roughness: 1 })); back.position.z = -1.2; scn.add(back);
  s.onResize.push((w, h) => { cam.aspect = w / h; cam.position.z = Math.max(24, 24 * (2.2 / (w / h))); cam.updateProjectionMatrix(); });
  s.start(() => { const t = s.calm ? 0 : s.t; grp.rotation.y = -.42 + s.p.x * .42 + Math.sin(t * .5) * .06; grp.rotation.x = s.p.y * -.22 + .08; renderer.render(scn, cam); if (s.calm) return false; });
}
