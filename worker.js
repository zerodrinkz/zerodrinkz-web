const HTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ZeroDrinkz — Bebidas funcionales sin azúcar</title>
<meta name="description" content="Siete sabores naturales, cero culpa. Bebidas funcionales sin azúcar añadida.">
<style>
:root{--neon:#00ffb3;--bg:#05090a;--txt:#eafff7;--dim:#8aa39b;--card:#0d1512;--line:#1c2b26}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--txt);font-family:'Inter',system-ui,sans-serif;overflow-x:hidden}
nav{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:1.1rem 6%;background:rgba(5,9,10,.7);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.3rem}
.logo span{color:var(--neon)}
.nav-links{display:flex;gap:1.8rem}
.nav-links a{color:var(--dim);text-decoration:none;font-size:.9rem;transition:.2s}
.nav-links a:hover{color:var(--neon)}
.mute-btn{position:fixed;top:5rem;right:1.5rem;z-index:60;width:46px;height:46px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--txt);font-size:1.2rem;cursor:pointer;transition:.2s}
.mute-btn:hover{border-color:var(--neon)}
#scene{position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:1}
#gl{width:100%;height:100%;display:block}
.scene-hint{position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);color:var(--dim);font-size:.8rem;z-index:5;pointer-events:none}
.hero-content{position:relative;z-index:10;padding:0 6%;margin-top:26vh;pointer-events:none}
.hero-content a,.hero-content button{pointer-events:auto}
.hero-eyebrow{color:var(--neon);font-size:.85rem;letter-spacing:.15em;text-transform:uppercase;margin-bottom:1rem}
.hero-title{font-family:'Syne',sans-serif;font-size:clamp(2.4rem,7vw,5.5rem);line-height:1.02;font-weight:800}
.hero-title span{color:var(--neon)}
.hero-sub{max-width:420px;color:var(--dim);margin-top:1.4rem;line-height:1.6}
.hero-cta{display:flex;gap:.8rem;margin-top:2rem}
.btn{padding:.85rem 1.6rem;border-radius:12px;text-decoration:none;font-weight:700;font-family:'Syne',sans-serif;font-size:.9rem;transition:.2s}
.btn-primary{background:var(--neon);color:#00120a}
.btn-primary:hover{filter:brightness(1.1);transform:translateY(-2px)}
.btn-ghost{border:1px solid var(--line);color:var(--txt)}
.btn-ghost:hover{border-color:var(--neon);color:var(--neon)}
.catalogo{position:relative;z-index:10;padding:7rem 6% 6rem;background:linear-gradient(180deg,transparent,#05090a 15%)}
.sec-head h2{font-family:'Syne',sans-serif;font-size:clamp(1.8rem,4vw,3rem);margin-bottom:.6rem}
.sec-head h2 span{color:var(--neon)}
.sec-head p{color:var(--dim);margin-bottom:2.5rem}
.cat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1.2rem}
.detail{position:fixed;top:0;right:0;height:100vh;width:400px;max-width:92vw;background:rgba(13,21,18,.97);backdrop-filter:blur(20px);border-left:1px solid var(--line);padding:2.5rem 2rem;z-index:100;transform:translateX(105%);transition:transform .4s cubic-bezier(.22,1,.36,1);overflow-y:auto}
.detail.open{transform:translateX(0)}
.detail .close{position:absolute;top:1.2rem;right:1.2rem;background:none;border:0;color:var(--dim);font-size:1.4rem;cursor:pointer}
.detail .close:hover{color:#fff}
</style>
<script type="importmap">
{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}
</script>
</head>
<body>
<nav>
  <div class="logo">Zero<span>Drinkz</span></div>
  <div class="nav-links">
    <a href="#catalogo">Sabores</a>
    <a href="#vip">Zona VIP</a>
    <a href="#contacto">Contacto</a>
  </div>
</nav>

<button class="mute-btn" id="muteBtn" aria-label="Silenciar sonido">🔊</button>

<div id="scene">
  <canvas id="gl"></canvas>
  <div class="scene-hint">Arrastra para girar · Toca una botella</div>
</div>

<div class="hero-content">
  <div class="hero-eyebrow">Bebidas funcionales · Sin azúcar añadida</div>
  <h1 class="hero-title">Refresca tu<br><span>momento</span>.</h1>
  <p class="hero-sub">Siete sabores naturales, cero culpa. Elige tu favorito y descúbrelo en 3D.</p>
  <div class="hero-cta">
    <a href="#catalogo" class="btn btn-primary">Ver sabores</a>
    <a href="#vip" class="btn btn-ghost">Zona VIP</a>
  </div>
</div>

<section class="catalogo" id="catalogo">
  <div class="sec-head">
    <h2>Nuestros <span>sabores</span></h2>
    <p>Toca una botella en la escena o explora la colección completa.</p>
  </div>
  <div class="cat-grid" id="catGrid"></div>
</section>

<section class="vip" id="vip">
  <div class="vip-inner">
    <h2>Zona <span>VIP</span> para negocios</h2>
    <p class="lead">Precios por volumen, recetas a la medida y stock prioritario.</p>
    <div class="vip-grid">
      <div class="vip-card"><div class="num">01</div><h3>Precios por volumen</h3><p>Tarifas escalonadas desde paquetes de 24 unidades.</p></div>
      <div class="vip-card"><div class="num">02</div><h3>Stock prioritario</h3><p>Reserva de producción y entregas programadas.</p></div>
      <div class="vip-card"><div class="num">03</div><h3>Marca a la medida</h3><p>Etiquetas personalizadas y recetas exclusivas.</p></div>
    </div>
    <form class="vip-form" id="vipForm">
      <input type="email" id="vipEmail" placeholder="Tu correo de contacto" required>
      <button type="submit">Solicitar acceso</button>
    </form>
    <p class="vip-note">Te contactaremos con la lista de precios mayorista.</p>
  </div>
</section>

<footer id="contacto">
  <div class="foot-brand">Zero<span>Drinkz</span></div>
  <div class="foot-links">
    <a href="#catalogo">Sabores</a>
    <a href="#vip">Zona VIP</a>
    <a href="#" id="waLink">WhatsApp</a>
    <a href="#" id="igLink">Instagram</a>
  </div>
  <div class="foot-copy">© 2026 ZeroDrinkz. Todos los derechos reservados.</div>
</footer>

<aside class="detail" id="detail">
  <button class="close" id="detailClose" aria-label="Cerrar">✕</button>
  <div id="detailBody"></div>
</aside>

<div class="toast" id="toast"></div>

<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

let scene, camera, renderer, clock;
let bottleGroup, bottles = [], raycaster, pointer;
let selected = null, hovered = null;
let ringAngle = 0, targetRingAngle = 0;
let isDragging = false, dragStartX = 0, dragStartAngle = 0;
const RADIUS = 4.6, DPR_MAX = 2;
const ASSET_BASE = 'https://raw.githubusercontent.com/zerodrinkz/zerodrinkzassets/main/';
function asset(n){ return ASSET_BASE + n; }

const SABORES = [
  { slug:'jamaica-limon', nombre:'Jamaica Limón', tagline:'Flor de Jamaica y limón fresco', color:0xE30B2D, colorCss:'#E30B2D', precio:2.50, estado:'activo', notas:'Ácido, floral, intenso', kcal:4, vol:350, desc:'Infusión de flor de Jamaica con toque cítrico. Sin azúcar añadida.' },
  { slug:'te-verde-con-limon', nombre:'Té Verde con Limón', tagline:'Té verde y limón natural', color:0x7CB342, colorCss:'#7CB342', precio:2.50, estado:'activo', notas:'Herbal, limpio', kcal:3, vol:350, desc:'Té verde premium con limón. Antioxidantes naturales.' },
  { slug:'papelon-con-limon', nombre:'Papelón con Limón', tagline:'Dulzura de panela y limón', color:0xFFB74D, colorCss:'#FFB74D', precio:2.50, estado:'activo', notas:'Dulce, terroso', kcal:38, vol:350, desc:'El clásico papelón venezolano con limón.' },
  { slug:'curcuma-limon', nombre:'Cúrcuma Limón', tagline:'Cúrcuma dorada y limón', color:0xFFC107, colorCss:'#FFC107', precio:2.50, estado:'activo', notas:'Especiado, cálido', kcal:5, vol:350, desc:'Cúrcuma con pimienta negra y limón.' },
  { slug:'enamorada', nombre:'Enamorada', tagline:'Jamaica, piña y especias', color:0xD81B60, colorCss:'#D81B60', precio:2.50, estado:'activo', notas:'Floral, tropical', kcal:5, vol:350, desc:'Jamaica, piña, canela y clavo. Receta exclusiva.' },
  { slug:'tamarindo-limon', nombre:'Tamarindo Limón', tagline:'Tamarindo y limón intenso', color:0xA0522D, colorCss:'#A0522D', precio:2.50, estado:'activo', notas:'Ácido, dulce', kcal:22, vol:350, desc:'Tamarindo natural con panela y limón.' },
  { slug:'cold-brew-cafe-frio', nombre:'Cold Brew Café Frío', tagline:'Café frío de especialidad', color:0x3E2723, colorCss:'#3E2723', precio:null, estado:'proximamente', notas:'Café, tostado', kcal:3, vol:350, desc:'Cold brew de especialidad. Próximamente.' }
];
const Sound = (() => {
  let ctx=null, muted=false;
  function ensure(){ if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}} if(ctx&&ctx.state==='suspended')ctx.resume(); return ctx; }
  function blip(f,d,t,g){ if(muted)return; const c=ensure(); if(!c)return; const o=c.createOscillator(),gn=c.createGain(); o.type=t||'sine'; o.frequency.value=f; gn.gain.setValueAtTime(0,c.currentTime); gn.gain.linearRampToValueAtTime(g||0.08,c.currentTime+0.01); gn.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+d); o.connect(gn).connect(c.destination); o.start(); o.stop(c.currentTime+d); }
  return { hover(){blip(520,0.06,'sine',0.03);}, click(){blip(680,0.09,'triangle',0.07);blip(1020,0.12,'sine',0.04);}, open(){blip(440,0.1,'sine',0.05);}, flip(){blip(300,0.08,'sawtooth',0.04);}, toggle(){muted=!muted;return muted;} };
})();

function initThree(canvas){
  scene=new THREE.Scene(); scene.fog=new THREE.FogExp2(0x05090a,0.035);
  camera=new THREE.PerspectiveCamera(42,canvas.clientWidth/canvas.clientHeight,0.1,100); camera.position.set(0,0.4,11);
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true}); renderer.setPixelRatio(Math.min(window.devicePixelRatio,DPR_MAX)); renderer.setSize(canvas.clientWidth,canvas.clientHeight,false); renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.outputColorSpace=THREE.SRGBColorSpace;
  clock=new THREE.Clock();
  scene.add(new THREE.HemisphereLight(0xbffff0,0x0a1512,0.9));
  const key=new THREE.DirectionalLight(0xffffff,2.2); key.position.set(5,8,6); scene.add(key);
  const rim=new THREE.DirectionalLight(0x00ffb3,1.6); rim.position.set(-6,3,-5); scene.add(rim);
  const fill=new THREE.PointLight(0x88ffdd,1.2,20); fill.position.set(0,-2,4); scene.add(fill);
  bottleGroup=new THREE.Group(); scene.add(bottleGroup);
  raycaster=new THREE.Raycaster(); pointer=new THREE.Vector2();
  const texLoader=new THREE.TextureLoader(); texLoader.crossOrigin='anonymous';
  const dropsTex=texLoader.load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/waterdudv.jpg',(t)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,3);});
  const glassMat=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0.08,transmission:0.92,thickness:0.6,ior:1.45,clearcoat:1,normalMap:dropsTex,normalScale:new THREE.Vector2(0.15,0.15),transparent:true});
  const draco=new DRACOLoader(); draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
  const gltfLoader=new GLTFLoader(); gltfLoader.setDRACOLoader(draco);
  gltfLoader.load(asset('botella-v2.glb'),(gltf)=>{
    const base=gltf.scene;
    const box=new THREE.Box3().setFromObject(base); const size=box.getSize(new THREE.Vector3());
    base.scale.setScalar(2.6/Math.max(size.x,size.y,size.z));
    let liquidMesh=null; base.traverse(o=>{ if(o.isMesh&&/liquid|liq|juice|bebida/i.test(o.name)) liquidMesh=o; });
    const N=SABORES.length;
    for(let i=0;i<N;i++){
      const sabor=SABORES[i], angle=(i/N)*Math.PI*2;
      const bottle=base.clone(true);
      bottle.traverse(o=>{ if(o.isMesh){o.material=glassMat.clone();} });
      const liquidMat=new THREE.MeshPhysicalMaterial({color:new THREE.Color(sabor.color),roughness:0.15,transmission:0.55,thickness:1.2,ior:1.33,attenuationColor:new THREE.Color(sabor.color),attenuationDistance:0.8,transparent:true,opacity:0.92});
      let liquid;
      if(liquidMesh){ liquid=liquidMesh.clone(true); liquid.traverse(o=>{if(o.isMesh)o.material=liquidMat;}); }
      else { liquid=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.32,1.9,24),liquidMat); liquid.position.y=-0.1; }
      bottle.add(liquid);
      bottle.position.set(Math.cos(angle)*RADIUS,0,Math.sin(angle)*RADIUS);
      bottle.lookAt(0,0,0); bottle.rotateY(Math.PI);
      bottle.userData={sabor,index:i,baseAngle:angle,flipped:false};
      bottleGroup.add(bottle); bottles.push(bottle);
    }
  },undefined,(err)=>console.error('GLB',err));
}

function pickAt(cx,cy){ const c=renderer.domElement, r=c.getBoundingClientRect(); pointer.x=((cx-r.left)/r.width)*2-1; pointer.y=-((cy-r.top)/r.height)*2+1; raycaster.setFromCamera(pointer,camera); const h=raycaster.intersectObjects(bottles,true); if(!h.length)return null; let o=h[0].object; while(o&&!o.userData.sabor)o=o.parent; return o||null; }
function onPointerDown(e){ isDragging=true; dragStartX=e.clientX; dragStartAngle=targetRingAngle; Sound.click(); }
function onPointerMove(e){ if(isDragging){ targetRingAngle=dragStartAngle+(e.clientX-dragStartX)*0.008; return; } const b=pickAt(e.clientX,e.clientY); if(b!==hovered){ hovered=b; renderer.domElement.style.cursor=b?'pointer':'grab'; if(b)Sound.hover(); } }
function onPointerUp(e){ if(!isDragging)return; isDragging=false; if(Math.abs(e.clientX-dragStartX)<6){ const b=pickAt(e.clientX,e.clientY); if(b)selectBottle(b); } }
function selectBottle(b){ if(selected===b){ b.userData.flipped=!b.userData.flipped; b.userData.flipTarget=b.userData.flipped?Math.PI:0; Sound.flip(); return; } selected=b; targetRingAngle=-b.userData.baseAngle; openDetail(b.userData.sabor); Sound.open(); }
function deselect(){ selected=null; document.getElementById('detail').classList.remove('open'); }

function openDetail(s){
  const body=document.getElementById('detailBody'); const soon=s.estado==='proximamente';
  body.innerHTML=`${soon?'<span class="badge-soon">Próximamente</span>':''}<div class="flavorname" style="color:${s.colorCss};font-family:Syne,sans-serif;font-size:1.6rem;font-weight:800">${s.nombre}</div><div style="color:var(--dim);margin-bottom:1rem">${s.tagline}</div><div id="detailDots" style="display:flex;gap:.5rem;margin:1rem 0"></div><p style="color:var(--dim);line-height:1.6">${s.desc}</p><div style="font-size:1.8rem;font-weight:800;color:var(--neon);margin:1rem 0">${soon?'<small style="font-size:.8rem;color:var(--dim)">Precio al lanzamiento</small>':'$'+s.precio.toFixed(2)+' <small style="font-size:.8rem;color:var(--dim)">/ 350ml</small>'}</div><div style="border-top:1px solid var(--line);padding-top:1rem;color:var(--dim);font-size:.85rem;line-height:1.7"><div><b style="color:var(--txt)">Notas:</b> ${s.notas}</div><div><b style="color:var(--txt)">Calorías:</b> ${s.kcal} kcal</div></div><div style="margin-top:1.2rem"><button id="addCartBtn" style="width:100%;background:${soon?'#333':'var(--neon)'};color:${soon?'#777':'#00120a'};border:0;border-radius:12px;padding:.9rem;font-weight:800;font-family:Syne,sans-serif;cursor:${soon?'not-allowed':'pointer'}">${soon?'Avísame':'Añadir al pedido'}</button></div>`;
  document.getElementById('detail').classList.add('open');
  const dots=body.querySelector('#detailDots');
  SABORES.forEach(x=>{ const d=document.createElement('button'); d.style.cssText=`width:14px;height:14px;border-radius:50%;border:2px solid ${x.colorCss};background:${x.slug===s.slug?x.colorCss:'transparent'};cursor:pointer`; d.onclick=()=>{ const b=bottles.find(y=>y.userData.sabor.slug===x.slug); if(b)selectBottle(b); }; dots.appendChild(d); });
  const btn=body.querySelector('#addCartBtn');
  if(btn){ btn.onclick=()=>{ if(soon){showToast('Te avisaremos 🍹');}else{addToCart(s);} }; }
}

let cart=[];
function addToCart(s){ const e=cart.find(x=>x.slug===s.slug); if(e)e.qty++; else cart.push({slug:s.slug,nombre:s.nombre,precio:s.precio,qty:1}); Sound.click(); showToast(s.nombre+' añadido ✓'); }
let toastTimer=null;
function showToast(m){ const t=document.getElementById('toast'); if(!t)return; t.textContent=m; t.classList.add('show'); if(!t.style.cssText.includes('fixed')){t.style.cssText='position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(120px);background:var(--neon);color:#00120a;padding:.9rem 1.6rem;border-radius:12px;font-weight:700;z-index:999;transition:transform .35s;box-shadow:0 10px 40px rgba(0,255,179,.35)';} t.style.transform='translateX(-50%) translateY(0)'; clearTimeout(toastTimer); toastTimer=setTimeout(()=>{t.classList.remove('show');t.style.transform='translateX(-50%) translateY(120px)';},2600); }

function buildCatalog(){ const grid=document.getElementById('catGrid'); if(!grid)return; grid.innerHTML=''; SABORES.forEach(s=>{ const soon=s.estado==='proximamente'; const card=document.createElement('div'); card.style.cssText='background:var(--card);border:1px solid var(--line);border-radius:20px;padding:1.6rem;cursor:pointer;transition:.3s;position:relative'; card.innerHTML=`<div style="width:100%;aspect-ratio:1;border-radius:16px;background:linear-gradient(135deg,${s.colorCss}33,${s.colorCss}08);display:flex;align-items:center;justify-content:center;margin-bottom:1rem"><div style="width:42%;height:78%;background:linear-gradient(180deg,${s.colorCss}dd,${s.colorCss}88);border-radius:40% 40% 30% 30%/18% 18% 22% 22%;box-shadow:inset 0 -10px 20px rgba(0,0,0,.3)"></div></div>${soon?'<span style="position:absolute;top:1rem;right:1rem;background:#3a2a00;color:#ffce54;font-size:.7rem;padding:.25rem .6rem;border-radius:20px">Próximamente</span>':''}<h3 style="font-family:Syne,sans-serif;font-size:1.15rem">${s.nombre}</h3><p style="color:var(--dim);font-size:.85rem;margin:.3rem 0 .8rem">${s.tagline}</p><div style="display:flex;justify-content:space-between"><span style="font-weight:800;color:${soon?'var(--dim)':'var(--neon)'}">${soon?'—':'$'+s.precio.toFixed(2)}</span><span style="font-size:.8rem;color:var(--dim)">350 ml</span></div>`; card.onclick=()=>{ const b=bottles.find(x=>x.userData.sabor.slug===s.slug); if(b){selectBottle(b);} }; grid.appendChild(card); }); }

function initVipForm(){ const f=document.getElementById('vipForm'); if(!f)return; f.onsubmit=(e)=>{ e.preventDefault(); showToast('¡Bienvenido a la Zona VIP! ✅'); f.reset(); }; }
function initFooter(){ const wa=document.getElementById('waLink'),ig=document.getElementById('igLink'); if(wa)wa.href='https://wa.me/?text='+encodeURIComponent('Hola ZeroDrinkz'); if(ig)ig.href='https://instagram.com/zerodrinkz'; }

let running=true, visible=true;
function animate(){ requestAnimationFrame(animate); if(!running||!visible)return; const t=clock.getElapsedTime(); const dt=Math.min(clock.getDelta(),0.05); ringAngle+=(targetRingAngle-ringAngle)*Math.min(1,dt*6); bottleGroup.rotation.y=ringAngle; bottles.forEach((b,i)=>{ b.position.y=Math.sin(t*1.2+i)*0.06; if(b.userData.flipTarget!==undefined){ b.rotation.y+=(b.userData.flipTarget-b.rotation.y)*Math.min(1,dt*5); } const ts=(b===selected)?1.12:1; b.scale.x+=(ts-b.scale.x)*Math.min(1,dt*6); b.scale.y=b.scale.z=b.scale.x; }); renderer.render(scene,camera); }

function onResize(){ if(!renderer)return; const c=renderer.domElement; camera.aspect=c.clientWidth/c.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(c.clientWidth,c.clientHeight,false); }

function initMute(){ const b=document.getElementById('muteBtn'); if(b)b.onclick=()=>{ const m=Sound.toggle(); b.textContent=m?'🔇':'🔊'; }; }

function initVisibility(){ document.addEventListener('visibilitychange',()=>{ visible=!document.hidden; }); const s=document.getElementById('scene'); if(s&&'IntersectionObserver' in window){ new IntersectionObserver(es=>{es.forEach(e=>{running=e.isIntersecting;});},{threshold:0.05}).observe(s); } }

function initClient(){
  buildCatalog(); initVipForm(); initFooter(); initMute();
  const canvas=document.getElementById('gl'); if(!canvas)return;
  initThree(canvas);
  canvas.style.cursor='grab';
  canvas.addEventListener('pointerdown',onPointerDown);
  canvas.addEventListener('pointermove',onPointerMove);
  canvas.addEventListener('pointerup',onPointerUp);
  canvas.addEventListener('pointercancel',onPointerUp);
  document.getElementById('detailClose').onclick=deselect;
  window.addEventListener('resize',onResize);
  initVisibility(); animate();
}
initClient();
</script>
</body>
</html>`;
