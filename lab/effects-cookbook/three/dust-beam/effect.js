import { THREE, mount } from '../../_shared/three/fx3.js';
// Dust in a light beam: GPU-animated soft points that only glow while inside a cone of light. All motion is in the vertex shader (zero CPU per frame).
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1.5 });
if (s) {
  const { renderer } = s, scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1.6, .1, 50); cam.position.set(0, 0, 7);
  const N = innerWidth < 600 ? 700 : 1600, pos = new Float32Array(N * 3), seed = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) { pos.set([(Math.random() - .5) * 11, (Math.random() - .5) * 8, (Math.random() - .5) * 6], i * 3); seed.set([Math.random() * 6.28, Math.random() * 6.28, .3 + Math.random(), Math.random()], i * 4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
  const A = new THREE.Vector3(-4.2, 4.4, 0), B = new THREE.Vector3(1.2, -4.2, 0), dir = B.clone().sub(A).normalize();
  const U = { uT: { value: 0 }, uPx: { value: 1 }, uA: { value: A }, uD: { value: dir }, uM: { value: new THREE.Vector2() } };
  const pm = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uT,uPx;uniform vec3 uA,uD;uniform vec2 uM;attribute vec4 aSeed;varying float vL;
void main(){vec3 p=position;p.x+=sin(uT*.21*aSeed.z+aSeed.x)*.7+sin(uT*.07+aSeed.y)*.4;p.y+=cos(uT*.17*aSeed.z+aSeed.y)*.5-uT*.04*aSeed.z;p.y=mod(p.y+4.,8.)-4.;p.z+=sin(uT*.13+aSeed.x)*.6;
p.xy+=uM*.35*(1.-aSeed.w);
vec3 q=p-uA;float along=dot(q,uD);float r=length(q-uD*along);float cone=along*.24+.3;float inB=smoothstep(cone,cone*.35,r)*smoothstep(0.,2.,along)*smoothstep(11.,6.,along);
vL=inB*(.35+.65*aSeed.w)*(.6+.4*sin(uT*1.3+aSeed.x*5.));vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(14.*(.5+aSeed.w))/(-mv.z)*4.5;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vL;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vec3(1.,.82,.55)*a*vL*3.2,a*vL);}` });
  scn.add(new THREE.Points(g, pm));
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1.9, 11.5, 40, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying float vY;varying vec3 vN;varying vec3 vV;void main(){vY=uv.y;vN=normalMatrix*normal;vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vY;varying vec3 vN;varying vec3 vV;void main(){float f=pow(abs(dot(normalize(vN),vV)),1.6);float a=f*(vY*.5+.06)*1.1;gl_FragColor=vec4(vec3(1.,.8,.5)*a,a);}` }));
  const mid = A.clone().add(B).multiplyScalar(.5); cone.position.copy(mid); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir); scn.add(cone);
  s.onResize.push((w, h, s) => { cam.aspect = w / h; cam.updateProjectionMatrix(); U.uPx.value = s.dpr * h / 520; });
  s.start(() => { U.uT.value = s.calm ? 14 : s.t + 14; U.uM.value.set(s.p.x, s.p.y); renderer.render(scn, cam); });
}
