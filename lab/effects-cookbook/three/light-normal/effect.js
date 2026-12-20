import { THREE, mount, canvasTex } from '../../_shared/three/fx3.js';
// Relighting a flat surface: a height pattern is turned into a normal map once (JS Sobel), then a point light follows the pointer so every dimple catches light. Works for hammered metal, plaster, linen, leather.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s, SZ = 512, h = new Float32Array(SZ * SZ);
  const hc = document.createElement('canvas'); hc.width = hc.height = SZ; const g = hc.getContext('2d'); g.fillStyle = '#808080'; g.fillRect(0, 0, SZ, SZ);
  let sd = 3; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const x = rnd() * SZ, y = rnd() * SZ, r = 14 + rnd() * 26; for (const [ox, oy] of [[0, 0], [-SZ, 0], [SZ, 0], [0, -SZ], [0, SZ]]) { const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(.8, 'rgba(0,0,0,.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x + ox, y + oy, r, 0, 7); g.fill(); } }
  const d = g.getImageData(0, 0, SZ, SZ).data; for (let i = 0; i < SZ * SZ; i++) h[i] = d[i * 4] / 255;
  const nc = document.createElement('canvas'); nc.width = nc.height = SZ; const ng = nc.getContext('2d'), nd = ng.createImageData(SZ, SZ), at = (x, y) => h[((y + SZ) % SZ) * SZ + ((x + SZ) % SZ)];
  for (let y = 0; y < SZ; y++) for (let x = 0; x < SZ; x++) { const dx = (at(x + 1, y) - at(x - 1, y)) * 7, dy = (at(x, y + 1) - at(x, y - 1)) * 7, l = Math.hypot(dx, dy, 1), i = (y * SZ + x) * 4; nd.data[i] = (-dx / l * .5 + .5) * 255; nd.data[i + 1] = (dy / l * .5 + .5) * 255; nd.data[i + 2] = (1 / l * .5 + .5) * 255; nd.data[i + 3] = 255; }
  ng.putImageData(nd, 0, 0); const normalMap = new THREE.CanvasTexture(nc); normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping; normalMap.repeat.set(2, 1.25);
  const colour = canvasTex(8, 8, (c, w, hh) => { c.fillStyle = '#b87a4b'; c.fillRect(0, 0, w, hh); }); colour.wrapS = colour.wrapT = THREE.RepeatWrapping;
  const scn = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1.6, 1.6, 1, -1, .1, 10); cam.position.z = 3;
  scn.add(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2), new THREE.MeshStandardMaterial({ map: colour, normalMap, normalScale: new THREE.Vector2(1.3, 1.3), roughness: .38, metalness: .35 })));
  scn.add(new THREE.AmbientLight(0xffe2c4, .22)); const lamp = new THREE.PointLight(0xffe0b0, 7, 0, 1.4); lamp.position.set(-.8, .4, .7); scn.add(lamp);
  const bulb = new THREE.Mesh(new THREE.CircleGeometry(.05, 24), new THREE.MeshBasicMaterial({ color: 0xfff4dc })); bulb.position.z = .5; scn.add(bulb);
  s.onResize.push((w, hh) => { const a = w / hh; cam.left = -a; cam.right = a; cam.top = 1; cam.bottom = -1; cam.updateProjectionMatrix(); });
  s.start(() => { const a = (cam.right), x = s.calm ? -.5 : s.p.x * a, y = s.calm ? .3 : s.p.y; lamp.position.set(x, y, .55); bulb.position.set(x, y, .5); bulb.visible = !s.calm && s.p.inside; renderer.render(scn, cam); if (s.calm || s.settled()) return false; });
}
