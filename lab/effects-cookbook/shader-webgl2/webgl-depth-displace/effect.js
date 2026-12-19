const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
function prog(gl,fs){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);gl.useProgram(p);return p}
function tex(gl,src,u){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
function scene(k){const c=document.createElement('canvas');c.width=640;c.height=400;const g=c.getContext('2d');if(k)g.filter='blur(3px)';
const C=[['#f2a65a','#000'],['#fff1c1','#222'],['#b5546b','#555'],['#6b2f55','#999'],['#1d1024','#fff']];
if(!k){const s=g.createLinearGradient(0,0,0,400);s.addColorStop(0,'#f6c177');s.addColorStop(1,'#d86b4b');g.fillStyle=s}else g.fillStyle=C[0][1];g.fillRect(0,0,640,400);
g.fillStyle=C[1][k];g.beginPath();g.arc(440,130,52,0,7);g.fill();
g.fillStyle=C[2][k];g.beginPath();g.moveTo(0,400);g.lineTo(0,230);g.quadraticCurveTo(160,150,320,240);g.quadraticCurveTo(480,170,640,230);g.lineTo(640,400);g.fill();
g.fillStyle=C[3][k];g.beginPath();g.moveTo(0,400);g.lineTo(0,300);g.quadraticCurveTo(200,230,400,310);g.quadraticCurveTo(540,250,640,300);g.lineTo(640,400);g.fill();
g.fillStyle=C[4][k];for(const x of [90,520]){g.beginPath();g.moveTo(x-50,400);g.lineTo(x,210);g.lineTo(x+50,400);g.fill()}return c}
const cv=document.querySelector('.fx-dd');if(cv){const calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches,I=scene(0),Dm=scene(1);let gl=null;try{gl=cv.getContext('webgl2')}catch(e){}
if(!gl){cv.getContext('2d').drawImage(I,0,0)}else{
const p=prog(gl,`#version 300 es
precision mediump float;uniform sampler2D uI,uD;uniform vec2 uRes,uM;uniform float uA;out vec4 o;
void main(){vec2 uv=gl_FragCoord.xy/uRes;uv=(uv-.5)*.94+.5;float z=texture(uD,uv).r;o=texture(uI,uv+(uM-.5)*uA*(z-.45)*-2.);}`);
tex(gl,I,0);tex(gl,Dm,1);gl.uniform1i(gl.getUniformLocation(p,'uI'),0);gl.uniform1i(gl.getUniformLocation(p,'uD'),1);gl.uniform2f(gl.getUniformLocation(p,'uRes'),cv.width,cv.height);
const uM=gl.getUniformLocation(p,'uM'),uA=gl.getUniformLocation(p,'uA');gl.uniform1f(uA,+cv.dataset.amount||.035);
let mx=.5,my=.5,tx=.5,ty=.5,run=false;const draw=()=>{gl.uniform2f(uM,mx,my);gl.drawArrays(gl.TRIANGLES,0,3)};
const tick=()=>{mx+=(tx-mx)*.12;my+=(ty-my)*.12;draw();if(Math.abs(tx-mx)+Math.abs(ty-my)>.002)requestAnimationFrame(tick);else run=false};
draw();if(!calm){cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=1-(e.clientY-r.top)/r.height;if(!run){run=true;requestAnimationFrame(tick)}},{passive:true});
cv.addEventListener('pointerleave',()=>{tx=.5;ty=.5;if(!run){run=true;requestAnimationFrame(tick)}})}}}
