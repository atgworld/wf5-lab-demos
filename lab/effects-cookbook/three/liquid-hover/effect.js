import { THREE, mount, canvasTex, FRAG_OUT } from '../../_shared/three/fx3.js';
// Liquid hover: the pointer drops expanding ripples into a picture; the shader bends the image along each ring. 14 ripples live at a time, all maths in the fragment shader.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s, scn = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const tex = canvasTex(1024, 640, (g, w, h) => {   // stand-in artwork; swap for a real photo
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, '#f2d27a'); bg.addColorStop(1, '#e0522b'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1b1713'; for (let i = 0; i < 9; i++) g.fillRect(0, 40 + i * 70, w, 8);
    g.fillStyle = '#f4efe6'; g.beginPath(); g.arc(512, 320, 190, 0, 7); g.fill(); g.fillStyle = '#2f5d62'; g.beginPath(); g.arc(512, 320, 120, 0, 7); g.fill(); g.fillStyle = '#e8b46f'; g.beginPath(); g.arc(512, 320, 50, 0, 7); g.fill();
    g.strokeStyle = '#1b1713'; g.lineWidth = 6; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(160, 160, 30 + i * 22, 0, 7); g.stroke(); g.beginPath(); g.arc(880, 480, 30 + i * 22, 0, 7); g.stroke(); }
  });
  const N = 14, R = Array.from({ length: N }, () => new THREE.Vector3(0, 0, -99)), U = { uI: { value: tex }, uT: { value: 0 }, uR: { value: R }, uAsp: { value: 1.6 } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D uI;uniform float uT,uAsp;uniform vec3 uR[${N}];varying vec2 vUv;
void main(){vec2 uv=vUv,off=vec2(0.);for(int i=0;i<${N};i++){float age=uT-uR[i].z;if(age<0.||age>3.)continue;vec2 d=(uv-uR[i].xy)*vec2(uAsp,1.);float r=length(d);float ring=age*.32;float w=exp(-pow((r-ring)*14.,2.));float fade=1.-age/3.;off+=normalize(d+1e-4)*sin((r-ring)*60.)*w*fade*.03;}
gl_FragColor=texture2D(uI,uv+off);${FRAG_OUT}}` });
  scn.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  s.onResize.push((w, h) => { U.uAsp.value = w / h; });
  let k = 0, lx = -1, ly = -1, lt = 0;
  const drop = (e, force) => { const r = host.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height, d = Math.hypot(x - lx, y - ly); if (!force && (d < .045 || s.t - lt < .06)) return; lx = x; ly = y; lt = s.t; R[k].set(x, y, s.t); k = (k + 1) % N; s.wake(); };
  if (!s.calm) { host.addEventListener('pointermove', e => drop(e, false)); host.addEventListener('pointerdown', e => drop(e, true)); }
  s.start(() => { U.uT.value = s.t; renderer.render(scn, cam); if (s.t - lt > 3.2) return false; });
}
