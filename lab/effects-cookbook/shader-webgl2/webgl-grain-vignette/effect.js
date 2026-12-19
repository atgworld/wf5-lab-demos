const VS='#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
function prog(gl,fs){const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const p=gl.createProgram();gl.attachShader(p,mk(gl.VERTEX_SHADER,VS));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);gl.useProgram(p);return p}
function tex(gl,src,u){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
const cv=document.querySelector('.fx-gv');if(cv){const calm=matchMedia('(prefers-reduced-motion: reduce) and (min-width: 99999px)').matches;let gl=null;try{gl=cv.getContext('webgl2')}catch(e){}
if(gl){const p=prog(gl,`#version 300 es
precision mediump float;uniform vec2 uRes;uniform float uT,uG;out vec4 o;
float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p+19.19);return fract(p.x*p.y);}
void main(){vec2 uv=gl_FragCoord.xy/uRes;float g=h(gl_FragCoord.xy+uT*37.);vec2 q=(uv-.5)*vec2(uRes.x/uRes.y,1.);float v=smoothstep(.35,.95,length(q)*1.15)*.6;
float lk=pow(max(0.,1.-length(uv-vec2(0.,1.))*1.3),2.)*.35;vec3 rgb=vec3(g)*uG+vec3(1.,.55,.25)*lk*.5;float a=uG+lk*.5+v*(1.-uG);o=vec4(rgb,a);}`);
gl.uniform1f(gl.getUniformLocation(p,'uG'),+cv.dataset.grain||.12);const uT=gl.getUniformLocation(p,'uT'),uR=gl.getUniformLocation(p,'uRes');
const fit=()=>{cv.width=Math.max(2,cv.clientWidth>>1);cv.height=Math.max(2,cv.clientHeight>>1);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uR,cv.width,cv.height)};
const draw=t=>{gl.uniform1f(uT,t);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)};
let vis=true,last=0;fit();draw(1);new ResizeObserver(()=>{fit();draw(1)}).observe(cv);
if(!calm){new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);const loop=t=>{if(vis&&!document.hidden&&t-last>83){last=t;draw(t*.001)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}}}
