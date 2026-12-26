/* La llave: placa de latón con las dos hojas de laca de la puerta. Geometría y materiales propios. */
function crearLlave(cv){
 const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
 const es=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,60);
 // estudio de luces para los reflejos
 const st=new THREE.Scene();st.background=new THREE.Color(0x14090a);const caja=(w,h,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);st.add(m)};
 st.background=new THREE.Color(0x0a0706);
 // ventanal en degradado detrás de la cámara: su reflejo barre el latón al girar
 const gc=document.createElement('canvas');gc.width=512;gc.height=256;const gx=gc.getContext('2d'),gd=gx.createLinearGradient(0,40,512,216);[[0,'#0a0706'],[.2,'#4a3f35'],[.36,'#fff4e2'],[.44,'#8a7a68'],[.6,'#2a221d'],[.74,'#cbbba6'],[.8,'#3a302a'],[1,'#0a0706']].forEach(q=>gd.addColorStop(...q));gx.fillStyle=gd;gx.fillRect(0,0,512,256);
 const pan=new THREE.Mesh(new THREE.PlaneGeometry(26,13),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),color:new THREE.Color(1.5,1.45,1.38),side:2}));pan.position.set(0,1,9);pan.lookAt(0,0,0);st.add(pan);
 caja(1,9,-7,0,-1,0xffeed8,3);caja(1,9,7,0,-1,0xe4ebff,2.4);caja(8,1.4,0,8,0,0xffffff,2);
 const pm=new THREE.PMREMGenerator(r);es.environment=pm.fromScene(st,.025).texture;
 const cepillo=()=>{const c=document.createElement('canvas');c.width=512;c.height=1024;const x=c.getContext('2d');x.fillStyle='#8c8c8c';x.fillRect(0,0,512,1024);for(let i=0;i<5200;i++){const v=110+Math.random()*80|0;x.fillStyle=`rgba(${v},${v},${v},.35)`;x.fillRect(Math.random()*512,Math.random()*1024,1,60+Math.random()*300)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
 const br=cepillo(),laton=new THREE.MeshPhysicalMaterial({color:0xc4a878,metalness:1,roughness:.34,roughnessMap:br,bumpMap:br,bumpScale:.004,envMapIntensity:1.15});
 const laca=new THREE.MeshPhysicalMaterial({color:0x5a0d16,roughness:.38,clearcoat:.5,clearcoatRoughness:.08,envMapIntensity:.4});
 const placa=(w,h,ra,p,bi)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+ra,y);s.lineTo(x+w-ra,y);s.quadraticCurveTo(x+w,y,x+w,y+ra);s.lineTo(x+w,y+h-ra);s.quadraticCurveTo(x+w,y+h,x+w-ra,y+h);s.lineTo(x+ra,y+h);s.quadraticCurveTo(x,y+h,x,y+h-ra);s.lineTo(x,y+ra);s.quadraticCurveTo(x,y,x+ra,y);return{s,geo:hs=>{hs&&hs.forEach(h=>s.holes.push(h));const g=new THREE.ExtrudeGeometry(s,{depth:p,bevelEnabled:true,bevelThickness:bi,bevelSize:bi,bevelSegments:5,curveSegments:14});g.translate(0,0,-p/2);return g}}};
 const lin=m=>{m.color.convertSRGBToLinear();return m};lin(laton);lin(laca);const g=new THREE.Group();es.add(g);
 const W=1.5,A=3.5,vano=placa(.86,1.72,.012,.1,.01).s,hoyo=new THREE.Path(vano.getPoints(12).map(p=>new THREE.Vector2(p.x,p.y+.42)));
 const cuerpo=new THREE.Mesh(placa(W,A,.075,.15,.018).geo([hoyo]),laton);g.add(cuerpo);
 const fondo=new THREE.Mesh(new THREE.BoxGeometry(.9,1.76,.03),laton);fondo.position.set(0,.42,0);g.add(fondo);
 const hojas=[-1,1].map(l=>{const pv=new THREE.Group();pv.position.set(l*.428,.42,.055);const m=new THREE.Mesh(placa(.408,1.69,.006,.022,.006).geo(),laca);m.position.x=-l*.214;pv.add(m);const j=new THREE.Mesh(new THREE.BoxGeometry(.017,.5,.03),laton);j.position.set(-l*.37,-.1,.035);pv.add(j);g.add(pv);return pv});
 const luz=new THREE.Mesh(new THREE.PlaneGeometry(.82,1.68),new THREE.MeshBasicMaterial({toneMapped:false}));luz.position.set(0,.42,.018);g.add(luz);
 // adentro está la mesa del club
 new THREE.TextureLoader().load('img/mesa-llave.webp',t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=8;luz.material.map=t;luz.material.needsUpdate=true});
 // grabado
 const grabado=(txt,n)=>{const c=document.createElement('canvas');c.width=1536;c.height=640;const x=c.getContext('2d');x.clearRect(0,0,1536,640);x.fillStyle='#1c0f06';x.textAlign='center';try{x.fontStretch='expanded'}catch{}x.font='500 118px Archivo';txt.forEach((t,i)=>x.fillText(t,768,170+i*140));x.font='500 84px Archivo';x.fillText(n,768,560);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(1.24,.5167),new THREE.MeshStandardMaterial({transparent:true,roughness:.8,metalness:.3,polygonOffset:true,polygonOffsetFactor:-2}));gr.position.set(0,-1.17,.0945);g.add(gr);
 document.fonts.load('500 118px Archivo').then(()=>{gr.material.map=grabado(['The Longevity','Society'],'Your name');gr.material.needsUpdate=true});
 const k=new THREE.DirectionalLight(0xffe7c4,.55);k.position.set(-3,4,5);es.add(k);
 let w=0,h=0;return e=>{const a=cv.clientWidth,b=cv.clientHeight;if(a!==w||b!==h){w=a;h=b;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  const v=w/h<.85;cam.position.set(0,v?-1.12:0,v?25:10.4);
  const S=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)},ab=S((e.p-.56)/.3);
  g.rotation.set(-.08+e.my*.14+Math.sin(e.p*3.14)*.08,-1.05+S(e.p/.5)*1.65-S((e.p-.42)/.5)*.78+e.mx*.26,.05-e.p*.07);g.position.y=Math.sin(e.t*.7)*.03;g.scale.setScalar(.9+ab*.14);
  hojas[0].rotation.y=-ab*2.05;hojas[1].rotation.y=ab*2.05;luz.material.color.setScalar(.15+ab*.95);r.render(es,cam)}}
