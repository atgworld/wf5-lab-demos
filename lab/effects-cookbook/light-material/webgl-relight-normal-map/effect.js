const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
function prog(gl,fs){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);gl.useProgram(p);return p}
function tex(gl,src,u){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
function height(){const W=640,H=400,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
for(let x=0;x<W;x++){const v=128+50*Math.sin(x*.21+Math.sin(x*.037)*4)+30*Math.sin(x*.9);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,0,1,H)}
for(let r=70;r>0;r-=4){const v=128+(r%8?45:-45);g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.ellipse(400,190,r*1.7,r*.8,0,0,7);g.fill()}
const d=document.createElement('canvas');d.width=W;d.height=H;const h=d.getContext('2d');h.filter='blur(1.2px)';h.drawImage(c,0,0);return d}
const cv=document.querySelector('.fx-rl');if(cv){const calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;let gl=null;try{gl=cv.getContext('webgl2')}catch(e){}const Hm=height();
if(!gl){cv.getContext('2d').drawImage(Hm,0,0)}else{
const p=prog(gl,`#version 300 es
precision mediump float;uniform sampler2D uH;uniform vec2 uRes,uL;uniform float uK,uSp;out vec4 o;
void main(){vec2 uv=gl_FragCoord.xy/uRes;vec2 e=1./vec2(textureSize(uH,0));
float l=texture(uH,uv-vec2(e.x,0.)).r,r=texture(uH,uv+vec2(e.x,0.)).r,d=texture(uH,uv-vec2(0.,e.y)).r,u=texture(uH,uv+vec2(0.,e.y)).r;
vec3 n=normalize(vec3((l-r)*uK,(d-u)*uK,1.));vec3 L=normalize(vec3(uL-uv,.28));float df=max(dot(n,L),0.);
vec3 H=normalize(L+vec3(0.,0.,1.));float s=pow(max(dot(n,H),0.),36.);float h=texture(uH,uv).r;vec3 base=mix(vec3(.34,.19,.09),vec3(.74,.48,.25),h);
float fall=1./(1.+2.2*distance(uv,uL));o=vec4(base*(.22+df*fall*1.5)+vec3(1.,.92,.75)*s*uSp*fall,1.);}`);
tex(gl,Hm,0);gl.uniform1i(gl.getUniformLocation(p,'uH'),0);gl.uniform2f(gl.getUniformLocation(p,'uRes'),cv.width,cv.height);
gl.uniform1f(gl.getUniformLocation(p,'uK'),+cv.dataset.bump||6);gl.uniform1f(gl.getUniformLocation(p,'uSp'),+cv.dataset.spec||.5);
const uL=gl.getUniformLocation(p,'uL');let x=.3,y=.75,tx=.3,ty=.75,run=false;const draw=()=>{gl.uniform2f(uL,x,y);gl.drawArrays(gl.TRIANGLES,0,3)};
const k=calm?1:.14,tick=()=>{x+=(tx-x)*k;y+=(ty-y)*k;draw();if(Math.abs(tx-x)+Math.abs(ty-y)>.002)requestAnimationFrame(tick);else run=false};
draw();cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=1-(e.clientY-r.top)/r.height;if(!run){run=true;requestAnimationFrame(tick)}},{passive:true})}}
