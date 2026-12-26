gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
let lenis=null;if(!quieto){lenis=new Lenis({lerp:.085,wheelMultiplier:.9});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const ir=(y,d=1.8)=>lenis?lenis.scrollTo(y,{duration:d,easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}):scrollTo(0,y);
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();const d=$(a.hash);ir(d.getBoundingClientRect().top+scrollY);d.tabIndex=-1;d.focus({preventScroll:true})});

/* textos de las salas */
const N=SALAS.length;
$('#salas').innerHTML=SALAS.slice(1).map(s=>`<div class="sala"><h2>${s.t}</h2><p>${s.p}</p></div>`).join('');
$('#indice').innerHTML=SALAS.slice(1).map((s,i)=>`<li><button type="button" data-i="${i+1}">${s.corto}</button></li>`).join('');
const salas=$$('.sala'),ind=$$('#indice button');
function lineas(h){const t=h.dataset.t||(h.dataset.t=h.textContent);h.innerHTML=t.split(' ').map(w=>`<span style="display:inline-block">${w}</span>`).join(' ');const f=[];let y=null;[...h.children].forEach(s=>{if(s.offsetTop!==y){f.push([]);y=s.offsetTop}f.at(-1).push(s.textContent)});h.innerHTML=f.map(l=>`<span class="ln"><span>${l.join(' ')}</span></span>`).join(' ')}
const parte=()=>salas.forEach(s=>lineas(s.querySelector('h2')));

/* recorrido: cada sala tiene una pausa para mirar y un tramo para avanzar */
const E={i:0,s:0,puerta:0,mx:0,my:0,exp:1,sombra:0,t:0,u:0},R={x:0,y:0};let casa=null,viva=-1;
const PESO=[1.5,...Array(N-2).fill(1.35),1.1],SUMA=PESO.reduce((a,b)=>a+b),INI=PESO.map((_,i)=>PESO.slice(0,i).reduce((a,b)=>a+b,0)/SUMA);
const suave=t=>t*t*(3-2*t);
function recorre(p){let i=0;while(i<N-1&&p>=INI[i+1])i++;const u=cl((p-INI[i])/(PESO[i]/SUMA));E.i=i;E.u=u;
 if(!i){E.puerta=suave(cl(u/.55));E.s=Math.pow(cl((u-.28)/.72),1.5)}else{E.puerta=1;const a=cl(u/.42)*.10,b=suave(cl((u-.36)/.64))*.90;E.s=i===N-1?u:a+b}
 E.sombra=i?cl(u*6)*(i===N-1?1:1-cl((u-.45)/.25)):0;
 gsap.set('.frente',{autoAlpha:i?0:1-cl(u/.16),y:i?0:-cl(u/.16)*30});gsap.set('.indice',{opacity:i?1:cl((u-.8)/.2)});
 const v=i?(u<.43||i===N-1?i:-1):(u>.97?1:-1);if(v!==viva){if(viva>0)sal(salas[viva-1]);if(v>0)entra(salas[v-1]);viva=v}
 ind.forEach((b,j)=>b.setAttribute('aria-current',j+1===Math.max(1,i<N-1&&i&&E.s>.55?i+1:i)))}
function entra(s){gsap.killTweensOf([s,...s.querySelectorAll('.ln>span,p')]);gsap.set(s,{autoAlpha:1});if(quieto){gsap.set(s.querySelectorAll('.ln>span,p'),{yPercent:0,opacity:1});return}
 gsap.fromTo(s.querySelectorAll('.ln>span'),{yPercent:112},{yPercent:0,duration:1.15,ease:'expo.out',stagger:.085});gsap.fromTo(s.querySelector('p'),{opacity:0,y:14},{opacity:1,y:0,duration:.9,delay:.28,ease:'power3.out'})}
function sal(s){gsap.killTweensOf(s);gsap.to(s,{autoAlpha:0,duration:.35})}
const st=ScrollTrigger.create({trigger:'#casa',start:'top top',end:'bottom bottom',scrub:true,onUpdate:s=>recorre(s.progress)});
const irSala=i=>ir(st.start+(st.end-st.start)*(INI[i]+PESO[i]/SUMA*(i?.14:0)),i===1?4.2:2.4);
$('#abrir').onclick=()=>irSala(1);ind.forEach(b=>b.onclick=()=>irSala(+b.dataset.i));
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){R.x=e.clientX/innerWidth*2-1;R.y=1-e.clientY/innerHeight*2}},{passive:true});

const cv=$('#lienzo');let esc=Math.min(devicePixelRatio||1,1.75),lento=0,ant=0,ver={casa:true,llave:false};
const mira=(q,k)=>new IntersectionObserver(e=>ver[k]=e[0].isIntersecting).observe($(q));mira('#casa','casa');mira('#llave','llave');
gsap.ticker.add(t=>{if(quieto){E.mx=E.my=0}else{E.mx+=(R.x-E.mx)*.045;E.my+=(R.y-E.my)*.045}E.t=quieto?0:t;
 if(casa&&ver.casa){const w=Math.round(cv.clientWidth*esc),h=Math.round(cv.clientHeight*esc);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  if(ant&&t-ant>.034&&t-ant<.4){if(++lento>40&&esc>.8){esc*=.85;lento=0}}else lento=Math.max(0,lento-1);casa.dibuja(E)}ant=t;
 if(llave&&ver.llave)llave({p:LL.p,mx:E.mx,my:E.my,t:E.t})});
let llave=null;const LL={p:0};
Casa.crear(cv,SALAS,()=>{}).then(c=>{if(!c)throw Error('sin WebGL2');casa=c;casa.dibuja(E);document.body.classList.remove('cerrada')}).catch(e=>{console.error(e);cv.remove();$('.respaldo').hidden=false;document.body.classList.remove('cerrada')});

/* credo palabra por palabra */
{const p=$('.credo p');const w=n=>[...n.childNodes].map(c=>c.nodeType===3?c.data.split(/(\s+)/).map(x=>x.trim()?`<span class="w">${x}</span>`:x).join(''):w(c)).join('');p.innerHTML=w(p);
 gsap.to('.credo .w',{opacity:1,stagger:.08,ease:'none',scrollTrigger:{trigger:p,start:'top 78%',end:'bottom 45%',scrub:true}})}

/* llave */
$('#abre').innerHTML=ABRE.map(a=>`<div><dt>${a[0]}</dt><dd><span>${a[1]}</span></dd></div>`).join('');const dv=$$('#abre>div');
const marca=p=>{LL.p=p;const n=Math.min(ABRE.length-1,Math.floor(p*ABRE.length));dv.forEach((d,i)=>d.classList.toggle('on',i===n))};marca(0);
ScrollTrigger.create({trigger:'#llave',start:'top 60%',once:true,onEnter:()=>{try{llave=crearLlave($('#objeto'))}catch(e){console.error(e)}}});
ScrollTrigger.create({trigger:'#llave',start:'top top',end:'bottom bottom',onUpdate:s=>marca(s.progress)});

/* el año: cuatro puertas que se abren una tras otra */
$('#hojas').innerHTML=ANO.map(a=>`<article class="hoja"><img src="img/${a.id}.webp" alt="" loading="lazy"><div><span>${a.m}</span><b>${a.l}</b><p>${a.p}</p></div></article>`).join('');
const hj=$$('.hoja');ScrollTrigger.matchMedia({'(min-width:821px)':()=>{const abre=p=>{const x=p*(ANO.length-1);hj.forEach((h,i)=>{const c=suave(cl(1-Math.abs(x-i)));h.style.flexGrow=.5+c*4.4;const o=cl((c-.6)/.4);h.querySelector('p').style.opacity=h.querySelector('b').style.opacity=o;h.querySelector('img').style.transform=`translateX(calc(-50% + ${(x-i)*-46}px)) scale(${1.12-.1*c})`})};abre(0);
 ScrollTrigger.create({trigger:'#ano',start:'top top',end:'bottom bottom',scrub:true,onUpdate:s=>abre(cl((s.progress-.06)/.84))});return()=>hj.forEach(h=>{h.style.flexGrow='';h.querySelector('p').style.opacity=h.querySelector('b').style.opacity='';h.querySelector('img').style.transform=''})}});

/* tapa */
let yA=0;const tapa=$('.tapa');const pt=()=>{const y=scrollY;if(Math.abs(y-yA)>5){tapa.classList.toggle('fuera',y>yA&&y>innerHeight*.5);yA=y}tapa.classList.toggle('con',y>innerHeight*.5);const a=$('#ano').getBoundingClientRect();tapa.classList.toggle('oscura',y<innerHeight*.5||(a.top<40&&a.bottom>40))};addEventListener('scroll',pt,{passive:true});pt();

/* solicitud */
$('#forma').onsubmit=e=>{e.preventDefault();const f=e.target,x=[f.nombre,f.ciudad,f.contacto].filter(i=>{const m=!i.value.trim();i.setAttribute('aria-invalid',m);return m});
 if(x.length){$('#estado').textContent='Please add '+x.map(i=>({nombre:'your name',ciudad:'your city',contacto:'an email or phone number'})[i.name]).join(', ')+'.';x[0].focus();return}
 const v=n=>f[n].value.trim(),t=`Membership application\n${v('nombre')}, ${v('ciudad')}\n${v('contacto')}${v('presenta')?`\nReferred by: ${v('presenta')}`:''}${v('noventa')?`\nIn twenty years: ${v('noventa')}`:''}`;
 if(CONFIG.whatsapp){open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`,'_blank','noopener');$('#estado').textContent='WhatsApp is open with your application ready to send.'}
 else $('#estado').textContent=`Your application is ready but has not been sent. The club’s contact line is not connected yet.\n\n${t}`};
document.fonts.ready.then(()=>{parte();recorre(st.progress);ScrollTrigger.refresh()});let rz,an=innerWidth;addEventListener('resize',()=>{if(innerWidth===an)return;an=innerWidth;clearTimeout(rz);rz=setTimeout(()=>{parte();const v=viva;viva=-1;salas.forEach(s=>gsap.set(s,{autoAlpha:0}));recorre(st.progress)},200)});
