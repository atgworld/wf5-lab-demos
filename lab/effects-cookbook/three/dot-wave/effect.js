import { THREE, mount, GLSL_NOISE } from '../../_shared/three/fx3.js';
// Dotted wave terrain: a 150x70 grid of points lifted by layered sine waves in the vertex shader, with a ripple under the pointer. Fine for a hero behind a headline.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5, antialias: false });
if (s) {
  const { renderer } = s, X = innerWidth < 600 ? 90 : 150, Z = innerWidth < 600 ? 44 : 70, pos = new Float32Array(X * Z * 3);
  for (let z = 0; z < Z; z++) for (let x = 0; x < X; x++) pos.set([(x / (X - 1) - .5) * 16, 0, (z / (Z - 1) - .5) * 9], (z * X + x) * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const U = { uT: { value: 0 }, uM: { value: new THREE.Vector2(9, 9) }, uPx: { value: 1 } };
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1.6, .1, 60); cam.position.set(0, 2.6, 7.2); cam.lookAt(0, 0, -.6);
  scn.add(new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uT,uPx;uniform vec2 uM;varying float vH;varying float vF;void main(){vec3 p=position;float w=sin(p.x*.9+uT*.8)*.28+sin(p.z*1.3-uT*.6+p.x*.4)*.22+sin((p.x+p.z)*.5+uT*.3)*.3;
float d=distance(p.xz,uM);w+=exp(-d*d*.9)*sin(d*7.-uT*5.)*.35;p.y=w;vH=w;vF=smoothstep(-5.,2.,p.z);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(1.6+.5*(w+.6))*(7./-mv.z)*1.7;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vH;varying float vF;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;vec3 c=mix(vec3(.18,.36,.38),vec3(.95,.62,.35),smoothstep(-.4,.7,vH));gl_FragColor=vec4(c*(.35+.9*vF),smoothstep(.5,.2,d)*(.4+.6*vF));}` })));
  s.onResize.push((w, h, st) => { cam.aspect = w / h; cam.position.z = Math.max(7.2, 7.2 * 1.6 / (w / h) * .85); cam.updateProjectionMatrix(); U.uPx.value = st.dpr * h / 400; });
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), v = new THREE.Vector2();
  s.start(() => { U.uT.value = s.calm ? 5 : s.t; if (!s.calm && s.p.inside) { v.set(s.p.x, s.p.y); ray.setFromCamera(v, cam); if (ray.ray.intersectPlane(plane, hit)) U.uM.value.set(hit.x, hit.z); } else U.uM.value.set(99, 99); renderer.render(scn, cam); });
}
