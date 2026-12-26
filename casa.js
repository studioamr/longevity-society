/* La casa: cada sala es una foto con profundidad real. La cámara avanza hacia el vano del fondo
   y ese vano contiene la sala siguiente. WebGL2, sin dependencias. */
const Casa=(()=>{
const GX=336,GY=189,IA=16/9;
const VS=`#version 300 es
precision highp float;in vec2 a;in float iz;uniform vec2 K,O,C,M;uniform float D,Q;out vec2 u;out float z_;out float w_;
void main(){u=a;vec2 p=(a-.5)*vec2(${IA},-1.);float z=1./iz;float w=z-D;w_=w;
 float b=smoothstep(0.,.10,min(min(a.x,1.-a.x),min(a.y,1.-a.y)));
 vec2 s=(p*z-C)+M*b*(1.-z);z_=z;
 gl_Position=vec4(s*K*Q+O*w,(w*.5)*w-w*.5,w);}`;
const FS=`#version 300 es
precision highp float;in vec2 u;in float z_;in float w_;uniform sampler2D T;uniform float N;uniform float E,L,S,Y,t,B;uniform vec4 V;uniform vec2 R;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec4 c=texture(T,u,B*smoothstep(.9,.3,z_));vec2 f=fwidth(u)*.7;vec2 q0=smoothstep(V.xy-f,V.xy+f,u)*smoothstep(V.zw+f,V.zw-f,u);c*=1.-q0.x*q0.y;c*=mix(1.,smoothstep(.10,.42,w_),N);if(c.a<.02)discard;vec2 v=gl_FragCoord.xy/R;
 vec3 k=c.rgb;
 if(L>0.){vec2 q=(u-vec2(.5,.84))*vec2(1.78,1.);float d=step(.84,u.y)*exp(-abs(q.x)*5.5)*exp(-q.y*9.);k+=vec3(1.,.62,.30)*d*L*.75*k*2.;}
 k*=E;float vg=1.-(.14+.2*S)*pow(length((v-.5)*vec2(1.,.9))*1.25,2.2);k*=vg;
 k*=1.-S*(.84*smoothstep(Y,.04,v.y)*smoothstep(.92,.12,v.x)+.5*smoothstep(.5,.1,v.y)*smoothstep(.76,.98,v.x));
 k+=(h(gl_FragCoord.xy+t)-.5)*.018*c.a;o=vec4(k,c.a);}`;
const VH=`#version 300 es
precision highp float;in vec2 a;uniform vec2 K,O,C;uniform float D,Q,TH,LD;uniform vec4 Z;out vec2 u;out float f;
void main(){// Z: hoja en uv (x0,y0,x1,y1); LD: +1 izquierda, -1 derecha
 float w0=(Z.z-Z.x)*${IA};float x=a.x;u=vec2(mix(Z.x,Z.z,a.x),mix(Z.y,Z.w,a.y));
 float hx=LD>0.?(Z.x-.5)*${IA}:(Z.z-.5)*${IA};float r=LD>0.?x*w0:(1.-x)*w0;
 vec3 P=vec3(hx+LD*r*cos(TH),.5-u.y,1.+r*sin(TH));float w=P.z-D;f=r/w0;
 gl_Position=vec4((P.xy-C)*K*Q+O*w,0.,w);}`;
const FH=`#version 300 es
precision highp float;in vec2 u;in float f;uniform sampler2D T;uniform float TH,E;out vec4 o;
void main(){vec3 c=texture(T,u).rgb;float s=sin(TH);c*=mix(1.,.34,s);c+=vec3(1.,.55,.26)*s*(.05+.16*f)*smoothstep(1.,.3,u.y);o=vec4(c*E,1.);}`;
function prog(g,v,f){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.bindAttribLocation(p,0,'a');g.bindAttribLocation(p,1,'iz');g.linkProgram(p);const U={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i);U[a.name]=g.getUniformLocation(p,a.name)}return{p,U}}

async function crear(cv,salas,aviso){
 const g=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return null;
 const P=prog(g,VS,FS),H=prog(g,VH,FH);
 const uv=new Float32Array(GX*GY*2),ix=new Uint32Array((GX-1)*(GY-1)*6);let k=0;
 for(let y=0;y<GY;y++)for(let x=0;x<GX;x++){uv[(y*GX+x)*2]=x/(GX-1);uv[(y*GX+x)*2+1]=y/(GY-1)}
 for(let y=0;y<GY-1;y++)for(let x=0;x<GX-1;x++){const i=y*GX+x;ix.set([i,i+1,i+GX,i+1,i+GX+1,i+GX],k);k+=6}
 const bu=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bu);g.bufferData(g.ARRAY_BUFFER,uv,g.STATIC_DRAW);
 const bi=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,bi);g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix,g.STATIC_DRAW);
 const vq=g.createVertexArray();g.bindVertexArray(vq);const bq=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bq);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const an=g.getExtension('EXT_texture_filter_anisotropic');const chico=Math.min(innerWidth,innerHeight)<700;
 async function pieza(id,plano){const[im,d]=await Promise.all([fetch(`img/${id}${chico?'-m':''}.webp`).then(r=>{if(!r.ok)throw Error(id);return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'premultiply'})),plano?null:fetch(`img/${id}.z16`).then(r=>r.arrayBuffer())]);
  const tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);im.close();
  const z=new Float32Array(GX*GY).fill(1);if(d){const q=new Uint16Array(d);for(let i=0;i<z.length;i++)z[i]=1+q[i]/65535*7}
  const vao=g.createVertexArray();g.bindVertexArray(vao);g.bindBuffer(g.ARRAY_BUFFER,bu);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);const bz=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bz);g.bufferData(g.ARRAY_BUFFER,z,g.STATIC_DRAW);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,1,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,bi);return{tex,vao}}
 async function carga(s){s.capas=s.plano?[await pieza(s.id,1)]:s.una?[await pieza(s.id+'-f')]:await Promise.all([pieza(s.id+'-f'),pieza(s.id)]);s.tex=s.capas[0].tex;s.lista=true}
 // las dos primeras abren la puerta; las demás llegan mientras tanto
 await Promise.all(salas.slice(0,2).map(carga));aviso&&aviso();(async()=>{for(const s of salas.slice(2))await carga(s).catch(console.error)})();
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);

 const lerp=(a,b,t)=>a+(b-a)*t;
 function geo(s,av,K){const v=s.vano,w=(v[2]-v[0])*IA,h=v[3]-v[1],cx=((v[0]+v[2])/2-.5)*IA,cy=.5-(v[1]+v[3])/2;return{w,h,cx,cy,max:Math.max(2/(w*K[0]),2/(h*K[1]))*1.03}}
 // dónde y a qué tamaño va la sala siguiente dentro del vano
 function hija(G,K,d,c){const e=1/(1-d),x=(G.cx-c[0])*e*K[0],y=(G.cy-c[1])*e*K[1],hx=G.w/2*e*K[0],hy=G.h/2*e*K[1];
  const vx=Math.min(Math.abs(x)+hx,hx,1),vy=Math.min(Math.abs(y)+hy,hy,1);return{o:[x,y],q:Math.max(vx/(IA/2*K[0]),vy/(.5*K[1]))}}
 function dibuja(e){// e: {i,s,puerta,mx,my,exp,sombra,t}
  const W=cv.width,A=cv.height,av=W/A;g.viewport(0,0,W,A);g.clearColor(.03,.025,.022,1);g.clear(g.COLOR_BUFFER_BIT);
  const ky=Math.max(2,2*av/IA),K=[ky/av,ky];const capas=[];let o=[0,0],q=1;
  for(let n=0;n<(chico?3:4)&&e.i+n<salas.length;n++){const s=salas[e.i+n];if(!s.lista)break;const c=[0,0];let d=0,G=null;
   if(s.vano){G=geo(s,av,K);if(!n){const es=Math.exp(e.s*Math.log(G.max));d=1-1/es;const m=1-Math.pow(1-e.s,2);c[0]=G.cx*m;c[1]=G.cy*m}}else if(!n)d=e.s*(s.empuje||0);
   // en vertical la cámara gira hacia lo importante de la sala y vuelve al vano
   if(!n&&s.foco){const f=Math.min(1,Math.max(0,(1.1-av)*2)),m=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};c[0]+=(s.foco-.5)*IA*f*(s.vano?.62*m(0,.2,e.u)*(1-m(.42,.74,e.u)):m(0,.35,e.u))}
   capas.push({s,o,q,c,d,n});if(!G)break;const j=hija(G,K,d,c);o=[o[0]+j.o[0]*q,o[1]+j.o[1]*q];q=q*j.q}
  g.activeTexture(g.TEXTURE0);
  for(const l of capas.reverse()){
   if(l.s.hojas){g.useProgram(H.p);const U=H.U;g.uniform2fv(U.K,K);g.uniform2fv(U.O,l.o);g.uniform2fv(U.C,l.c);g.uniform1f(U.D,l.d);g.uniform1f(U.Q,l.q);g.uniform1f(U.TH,e.puerta*1.50);g.uniform1f(U.E,e.exp);g.bindTexture(g.TEXTURE_2D,l.s.tex2||l.s.tex);g.bindVertexArray(vq);g.disable(g.BLEND);
    l.s.hojas.forEach((z,i)=>{g.uniform4fv(U.Z,z);g.uniform1f(U.LD,i?-1:1);g.drawArrays(g.TRIANGLE_STRIP,0,4)});g.enable(g.BLEND)}
   g.useProgram(P.p);const U=P.U;g.uniform2fv(U.K,K);g.uniform2fv(U.O,l.o);g.uniform2fv(U.C,l.c);const am=l.n?0:1;g.uniform2f(U.M,e.mx*.035*am,e.my*.022*am);g.uniform1f(U.D,l.d);g.uniform1f(U.Q,l.q);
   g.uniform1f(U.E,e.exp*(l.s.exp||1));g.uniform1f(U.L,l.s.hojas?e.puerta:0);g.uniform1f(U.S,e.sombra*(l.s.som||1));g.uniform1f(U.Y,l.s.tope||.66);g.uniform1f(U.t,e.t%10);g.uniform1f(U.B,l.n?0:Math.min(3,l.d*3.4));g.uniform2f(U.R,W,A);
   g.uniform4fv(U.V,l.s.hojas?l.s.vano:[2,2,2.1,2.1]);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);l.s.capas.forEach((c,ci)=>{g.uniform1f(U.N,ci);g.bindTexture(g.TEXTURE_2D,c.tex);g.bindVertexArray(c.vao);g.drawElements(g.TRIANGLES,ix.length,g.UNSIGNED_INT,0)});g.disable(g.DEPTH_TEST)}}
 return{dibuja}}
return{crear}})();
