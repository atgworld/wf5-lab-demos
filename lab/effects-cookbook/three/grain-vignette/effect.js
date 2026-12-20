import { THREE, mount, softboxEnv, FRAG_OUT } from '../../_shared/three/fx3.js';
// Post-processing without a library: render the scene into a half-float target, then one full-screen pass adds vignette, film grain and a hint of edge colour fringing. Toggle shows before/after.
const host = document.querySelector('[data-stage]'), btn = document.querySelector('[data-toggle]');
const s = mount(host, { maxDpr: 1.5, antialias: false });
if (s) {
  const { renderer } = s; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1.6, .1, 40); cam.position.set(0, .3, 7); scn.background = new THREE.Color(0x2a211b); scn.environment = softboxEnv(renderer);
  const mats = [0xe0522b, 0xe7d6b3, 0x8fb7a8].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .35, clearcoat: .6 }));
  const g = new THREE.Group(); scn.add(g);
  const a = new THREE.Mesh(new THREE.TorusKnotGeometry(.9, .3, 160, 20), mats[0]); a.position.x = -1.1; const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.8, 1), mats[1]); b.position.set(1.9, .5, -.5); const c = new THREE.Mesh(new THREE.CapsuleGeometry(.35, 1, 8, 20), mats[2]); c.position.set(.8, -1.1, .5); c.rotation.z = .8; g.add(a, b, c);
  const key = new THREE.DirectionalLight(0xffe0b8, 2.2); key.position.set(-3, 4, 5); scn.add(key);
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const post = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uI: { value: rt.texture }, uOn: { value: 1 }, uRes: { value: new THREE.Vector2(1, 1) } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D uI;uniform float uT,uOn;uniform vec2 uRes;varying vec2 vUv;
float hs(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
void main(){vec2 uv=vUv,c=uv-.5;float r2=dot(c,c);vec2 f=c*r2*.012*uOn;vec3 col=vec3(texture2D(uI,uv+f).r,texture2D(uI,uv).g,texture2D(uI,uv-f).b);
float vig=1.-uOn*smoothstep(.12,.62,r2)*.78;float gr=hs(floor(uv*uRes*.5)+floor(uT*24.))-.5;col*=vig;col+=gr*.05*uOn*(1.-col*.6);col=mix(col,col*vec3(1.04,1.,.94),uOn*.6);
gl_FragColor=vec4(col,1.);${FRAG_OUT}}` });
  const quadScene = new THREE.Scene(), qcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
  s.onResize.push((w, h, s) => { cam.aspect = w / h; cam.updateProjectionMatrix(); rt.setSize(Math.round(w * s.dpr), Math.round(h * s.dpr)); post.uniforms.uRes.value.set(w * s.dpr, h * s.dpr); });
  let on = 1; if (btn) btn.addEventListener('click', () => { on = on ? 0 : 1; btn.setAttribute('aria-pressed', String(!!on)); btn.textContent = on ? 'Grain and vignette: on' : 'Grain and vignette: off'; s.wake(); });
  s.start((t) => { const tt = s.calm ? 3 : t; g.rotation.y = Math.sin(tt * .4) * .5; a.rotation.x = tt * .3; b.rotation.y = tt * .4; c.rotation.z = .8 + Math.sin(tt * .7) * .2; post.uniforms.uT.value = s.calm ? 0 : t; post.uniforms.uOn.value = on;
    renderer.setRenderTarget(rt); renderer.render(scn, cam); renderer.setRenderTarget(null); renderer.render(quadScene, qcam); });
}
