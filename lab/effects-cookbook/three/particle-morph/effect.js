import { THREE, mount } from '../../_shared/three/fx3.js';
// Particle morph: 5,000 points sit in a loose cloud, and form a word when the pointer is over them (tap toggles on touch). Two position attributes, one mix uniform, all motion on the GPU.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s, N = innerWidth < 600 ? 2600 : 5000, word = host.dataset.text || 'Welcome';
  const c = document.createElement('canvas'); c.width = 640; c.height = 200; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = 150; g.font = `700 ${fs}px Georgia, serif`; const mw = g.measureText(word).width; if (mw > 600) { fs *= 600 / mw; g.font = `700 ${fs}px Georgia, serif`; } g.fillText(word, 320, 100);
  const d = g.getImageData(0, 0, 640, 200).data, pts = []; for (let y = 0; y < 200; y += 2) for (let x = 0; x < 640; x += 2) if (d[(y * 640 + x) * 4 + 3] > 128) pts.push([(x - 320) / 640 * 9, -(y - 100) / 640 * 9]);
  const A = new Float32Array(N * 3), B = new Float32Array(N * 3), S = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) { const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), r = 3 + Math.random() * 2.2; A.set([r * Math.sin(ph) * Math.cos(th) * 1.5, r * Math.sin(ph) * Math.sin(th) * .8, r * Math.cos(ph)], i * 3); const p = pts[(Math.random() * pts.length) | 0] || [0, 0]; B.set([p[0] + (Math.random() - .5) * .04, p[1] + (Math.random() - .5) * .04, (Math.random() - .5) * .25], i * 3); S.set([Math.random(), Math.random() * 6.28], i * 2); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(A, 3)); geo.setAttribute('aB', new THREE.BufferAttribute(B, 3)); geo.setAttribute('aS', new THREE.BufferAttribute(S, 2));
  const U = { uMix: { value: s.calm ? 1 : 0 }, uT: { value: 0 }, uPx: { value: 1 } };
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1.6, .1, 50); cam.position.z = 11;
  scn.add(new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    vertexShader: `uniform float uMix,uT,uPx;attribute vec3 aB;attribute vec2 aS;varying float vK;void main(){float m=smoothstep(0.,1.,clamp((uMix*1.4-aS.x*.4),0.,1.));vec3 a=position;a.x+=sin(uT*.3+aS.y)*.35;a.y+=cos(uT*.25+aS.y*1.7)*.3;
vec3 p=mix(a,aB,m);float sw=sin(m*3.1416);p.xy+=vec2(cos(aS.y),sin(aS.y))*sw*.9;p.z+=sin(uT*.8+aS.y*3.)*.04*m;vK=m;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*mix(2.2,3.2,m)*(10./-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vK;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;vec3 c=mix(vec3(.95,.7,.45),vec3(.95,.93,.88),vK);gl_FragColor=vec4(c,smoothstep(.5,.15,d)*mix(.55,1.,vK));}` })));
  s.onResize.push((w, h, st) => { cam.aspect = w / h; cam.position.z = Math.max(11, 11 * 1.6 / (w / h) * .9); cam.updateProjectionMatrix(); U.uPx.value = st.dpr * h / 400; });
  let want = 0; if (!s.calm) { host.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { want = 1; s.wake(); } }); host.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { want = 0; s.wake(); } }); host.addEventListener('click', e => { if (e.pointerType !== 'mouse' || e.detail === 0) { want = want ? 0 : 1; s.wake(); } }); host.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); want = want ? 0 : 1; s.wake(); } }); host.tabIndex = 0; }
  s.start((t, dt) => { U.uT.value = s.calm ? 0 : t; if (!s.calm) U.uMix.value += (want - U.uMix.value) * Math.min(1, (dt || .016) * 2.2); renderer.render(scn, cam); if (s.calm || (Math.abs(want - U.uMix.value) < .003 && false)) return false; });
}
