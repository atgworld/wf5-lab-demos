import { THREE, mount, GLSL_NOISE, FRAG_OUT } from '../../_shared/three/fx3.js';
// Shader gradient background: four brand colours blended by slowly warped noise on one full-screen triangle-pair. Replace the 4 uniforms with the brand palette. Text sits on top as normal HTML.
const host = document.querySelector('[data-stage]');
const s = mount(host, { maxDpr: 1, antialias: false });   // a smooth gradient needs no extra pixels: render at 1x and let the browser scale
if (s) {
  const { renderer } = s, scn = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), cols = (host.dataset.colors || '#e0522b,#f2d27a,#2f5d62,#f4efe6').split(',').map(c => new THREE.Color(c.trim()));
  const U = { uT: { value: 0 }, uAsp: { value: 1.6 }, uM: { value: new THREE.Vector2() }, uC: { value: cols } };
  scn.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform float uT,uAsp;uniform vec2 uM;uniform vec3 uC[4];varying vec2 vUv;${GLSL_NOISE}
void main(){vec2 p=(vUv-.5)*vec2(uAsp,1.)*1.6+uM*.15;float t=uT*.07;vec2 w=vec2(fbm(p+vec2(t,0.)),fbm(p+vec2(5.2,1.3)-t));vec2 q=p+(w-.5)*1.4;float a=fbm(q*1.2+t),b=fbm(q*1.1+7.7-t);
vec3 c=mix(uC[0],uC[1],smoothstep(.25,.75,a));c=mix(c,uC[2],smoothstep(.35,.8,b)*.85);c=mix(c,uC[3],smoothstep(.6,.95,fbm(q*.8+3.1))*.7);
c+=(h21(gl_FragCoord.xy+uT)-.5)*.02;gl_FragColor=vec4(c,1.);${FRAG_OUT}}` })));
  s.onResize.push((w, h) => { U.uAsp.value = w / h; });
  s.start(() => { U.uT.value = s.calm ? 20 : s.t + 20; U.uM.value.set(s.p.x, s.p.y); renderer.render(scn, cam); });
}
