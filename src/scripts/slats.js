// @ts-nocheck
/* Intersect slats: the hero signature (Layer 1 only). Ported from intersect-portfolio GlowShader.astro, re-lit in cobalt.
   Usage: <canvas id="slats"></canvas> absolutely filling a #050A1F hero, then  IntersectSlats(canvas, {op, edge, grain, glow}).
   Defaults are Ajay's final values (2026-12-02): {op:1, edge:1.2, grain:0, glow:1}. Full strength, no grain; grain was what looked noisy on his external monitor. No library needed. */
export function intersectSlats(cv,opts){
const S=Object.assign({op:1,edge:1.2,grain:0,glow:1},opts||{},{t:Math.random()*30,mx:.5,my:.5,tx:.5,ty:.5,vis:true});
const gl=cv.getContext('webgl');if(!gl){cv.style.background='#050a1f';return null;}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FS=`precision highp float;uniform float t,op,edge,grain,glow,dpr;uniform vec2 res,m;
vec3 pm(vec3 x){return mod(((x*34.0)+1.0)*x,289.0);}
float sn(vec2 v){const vec4 C=vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.0,0.0):vec2(0.0,1.0);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.0);vec3 p=pm(pm(i.y+vec3(0.0,i1.y,1.0))+i.x+vec3(0.0,i1.x,1.0));vec3 mm=max(0.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.0);mm=mm*mm;mm=mm*mm;vec3 x=2.0*fract(p*C.www)-1.0;vec3 h=abs(x)-0.5;vec3 ox=floor(x+0.5);vec3 a0=x-ox;mm*=1.79284291400159-0.85373472095314*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.0*dot(mm,g);}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 cb=vec3(.02,.04,.12),cd=vec3(.03,.07,.27),cm=vec3(.09,.2,.82),cg=vec3(.14,.28,1.),cl=vec3(.84,.88,1.);
vec2 uv=gl_FragCoord.xy/res;vec2 p=uv*2.0-1.0;p.x*=res.x/res.y;float s=sin(-0.65),c=cos(-0.65);vec2 rp=vec2(p.x*c-p.y*s,p.x*s+p.y*c);
float aa=1.5*dpr/res.y*2.0/0.28;
float lx=fract(rp.x/0.28);float bi=floor(rp.x/0.28);float bm=smoothstep(0.0,0.02+aa,lx)*(1.0-smoothstep(0.7,0.9,lx));float be=smoothstep(0.01,0.04+aa,lx)*(1.0-smoothstep(0.03+aa,0.1+aa,lx));
vec2 mo=(m-0.5)*1.5;float n1=sn(rp*0.8+mo*0.5+t*0.05);float n2=sn(rp*2.5-mo*0.8+t*0.1);float L=mix(smoothstep(-0.2,0.8,n1*0.7+n2*0.3),smoothstep(1.5,0.0,length(p-mo)),0.3)*glow;
vec3 base=mix(cd,cm,0.2+hs(vec2(bi,42.0))*0.8);vec3 g=mix(base,cg,L);g=mix(g,cl,pow(L,3.0)*0.9);g+=cl*be*L*edge;vec3 col=mix(cb,g,bm*(0.3+0.7*L)*op);
col+=cg*bm*smoothstep(0.0,1.0,rp.y*1.5+n2*0.5+t*0.1)*0.2*L*op;
col+=(hs(floor(gl_FragCoord.xy/max(1.0,dpr))+fract(t*0.5)*step(0.06,grain))-0.5)*grain;
col*=(1.0-smoothstep(0.5,3.5,length(p)))*0.85+0.15;gl_FragColor=vec4(col,1.0);}`;
const mk=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s;};
const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}'));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U={};['t','op','edge','grain','glow','dpr','res','m'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
const draw=()=>{const r=Math.min(devicePixelRatio||1,1.5);const w=Math.max(1,Math.round(cv.clientWidth*r)),h=Math.max(1,Math.round(cv.clientHeight*r));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}gl.viewport(0,0,w,h);
 gl.uniform1f(U.t,S.t);gl.uniform1f(U.op,S.op);gl.uniform1f(U.edge,S.edge);gl.uniform1f(U.grain,S.grain);gl.uniform1f(U.glow,S.glow);gl.uniform1f(U.dpr,r);gl.uniform2f(U.res,w,h);gl.uniform2f(U.m,S.mx,1-S.my);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);};
const host=cv.parentElement;host.addEventListener('pointermove',e=>{const b=host.getBoundingClientRect();S.tx=(e.clientX-b.left)/b.width;S.ty=(e.clientY-b.top)/b.height;if(still){S.mx=S.tx;S.my=S.ty;draw();}});
new IntersectionObserver(es=>{S.vis=es[0].isIntersecting;}).observe(cv);new ResizeObserver(draw).observe(cv);
let raf;const loop=()=>{if(S.vis){S.mx+=(S.tx-S.mx)*.08;S.my+=(S.ty-S.my)*.08;S.t+=.01;draw();}raf=requestAnimationFrame(loop);};
if(still)draw();else loop();
return {set:o=>{Object.assign(S,o);draw();},destroy:()=>cancelAnimationFrame(raf)};
}
