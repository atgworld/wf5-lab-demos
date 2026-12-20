import { THREE, mount, canvasTex, FRAG_OUT } from '../../_shared/three/fx3.js';
// Photo + depth map -> a subdivided plane pushed forward by depth; the camera sways with the pointer, so near things really move more than far things.
const host = document.querySelector('[data-stage]');
function scene(depth) {   // procedural stand-in picture; swap for a real photo + grey depth map (near = white)
  return canvasTex(1024, 640, (g, w, h) => {
    const P = depth ? { sky: '#000', sun: '#303030', h1: '#777', h2: '#aaa', h3: '#fff', fg: '#fff' } : { sky: null, sun: '#fff1c1', h1: '#b5546b', h2: '#6b2f55', h3: '#2a1630', fg: '#120a18' };
    if (depth) { g.fillStyle = P.sky; g.fillRect(0, 0, w, h); } else { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#f6c177'); s.addColorStop(.7, '#e07f58'); s.addColorStop(1, '#b4532a'); g.fillStyle = s; g.fillRect(0, 0, w, h); }
    g.fillStyle = P.sun; g.beginPath(); g.arc(700, 210, 84, 0, 7); g.fill();
    const hill = (c, y0, a, b) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); g.lineTo(0, y0); g.bezierCurveTo(w * .25, y0 - a, w * .5, y0 + b, w * .75, y0 - a * .6); g.bezierCurveTo(w * .9, y0 - a * 1.2, w, y0, w, y0 + b); g.lineTo(w, h); g.fill(); };
    hill(P.h1, 400, 90, 40); hill(P.h2, 480, 70, 30); hill(P.h3, 560, 40, 20);
    g.fillStyle = P.fg; for (const x of [150, 880]) { g.fillRect(x - 8, 520, 16, 120); for (let i = 0; i < 3; i++) { const top = 330 + i * 62, hw = 52 + i * 20; g.beginPath(); g.moveTo(x - hw, top + 110); g.lineTo(x, top); g.lineTo(x + hw, top + 110); g.fill(); } }
    if (!depth) { g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 60; i++) { g.fillRect((i * 173) % w, (i * 97) % 300, 2, 2); } }
  }, !depth);
}
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s, scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1.6, .1, 50);
  const W = 3.2, H = 2;
  const mat = new THREE.ShaderMaterial({ uniforms: { uI: { value: scene(false) }, uD: { value: scene(true) }, uDepth: { value: .34 } },
    vertexShader: `uniform sampler2D uD;uniform float uDepth;varying vec2 vUv;void main(){vUv=uv;float d=texture2D(uD,uv).r;vec3 p=position;p.z+=(d-.5)*uDepth;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `uniform sampler2D uI;varying vec2 vUv;void main(){gl_FragColor=texture2D(uI,vUv);${FRAG_OUT}}` });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H, 256, 160), mat); scn.add(mesh);
  const fit = (w, h) => { cam.aspect = w / h; const need = Math.min(H * .84, (W * .84) / cam.aspect); cam.position.z = (need / 2) / Math.tan(cam.fov * Math.PI / 360); cam.updateProjectionMatrix(); };
  s.onResize.push(fit);
  s.start(() => { const p = s.p; cam.position.x = p.x * .16; cam.position.y = p.y * .1; cam.lookAt(0, 0, 0); renderer.render(scn, cam); return s.settled() ? false : undefined; });
}
