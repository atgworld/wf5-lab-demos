const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
function prog(gl,fs){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);gl.useProgram(p);return p}
function tex(gl,src,u){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
function source(){const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d');
for(let i=0;i<20;i++){g.fillStyle=i%2?'#2f5d62':'#e8b46f';g.fillRect(0,i*20,640,20)}g.fillStyle='#fff';g.font='700 120px system-ui,sans-serif';g.textAlign='center';g.fillText('Heading',320,235);return c}
const cv=document.querySelector('.fx-rp');if(cv){const calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;let gl=null;try{gl=cv.getContext('webgl2')}catch(e){}const S=source();
if(!gl){cv.getContext('2d').drawImage(S,0,0)}else{
const p=prog(gl,`#version 300 es
precision mediump float;uniform sampler2D uT;uniform vec2 uRes;uniform vec4 uR[8];uniform float uTime,uS;out vec4 o;
void main(){vec2 uv=gl_FragCoord.xy/uRes;float a=uRes.x/uRes.y;vec2 off=vec2(0.);
for(int i=0;i<8;i++){vec4 r=uR[i];float t=uTime-r.z;if(r.w>0.&&t>0.&&t<3.){vec2 dv=(uv-r.xy)*vec2(a,1.);float d=length(dv);float f=d-t*.3;float env=exp(-f*f*160.)*exp(-t*1.1);off+=normalize(dv+1e-5)*sin(f*70.)*env*.035*r.w*uS;}}
o=texture(uT,uv+off)+vec4(vec3(length(off)*5.),0.);}`);
tex(gl,S,0);gl.uniform1i(gl.getUniformLocation(p,'uT'),0);gl.uniform2f(gl.getUniformLocation(p,'uRes'),cv.width,cv.height);gl.uniform1f(gl.getUniformLocation(p,'uS'),+cv.dataset.strength||1);
const uR=gl.getUniformLocation(p,'uR'),uT=gl.getUniformLocation(p,'uTime'),R=new Float32Array(32);let n=0,run=false,last=0,lx=-99,ly=-99;const now=()=>performance.now()/1000;
const draw=()=>{gl.uniform1f(uT,now());gl.uniform4fv(uR,R);gl.drawArrays(gl.TRIANGLES,0,3)};
const tick=()=>{draw();let alive=false;for(let i=0;i<8;i++)if(R[i*4+3]>0){if(now()-R[i*4+2]>3)R[i*4+3]=0;else alive=true}if(alive)requestAnimationFrame(tick);else run=false};
const spawn=(x,y,a)=>{const i=n++%8;R.set([x,y,now(),a],i*4);if(!run){run=true;requestAnimationFrame(tick)}};
draw();if(!calm){const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]};
cv.addEventListener('pointermove',e=>{const t=now(),[x,y]=pos(e);if(t-last>.07&&Math.hypot((x-lx)*640,(y-ly)*400)>14){last=t;lx=x;ly=y;spawn(x,y,.8)}},{passive:true});
cv.addEventListener('pointerdown',e=>{const [x,y]=pos(e);spawn(x,y,1.4)})}}}
