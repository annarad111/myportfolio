import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

export function mountMultiverse(host, onReady, onError){
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(35,1,.1,80);
 camera.position.set(6,4.2,10.8);camera.lookAt(0,.35,0);
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65));renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35;
 host.appendChild(renderer.domElement);
 scene.add(new T.HemisphereLight(0xc9d2ff,0x514065,2.4));
 const key=new T.DirectionalLight(0xffe6c6,3.8);key.position.set(3,6,5);scene.add(key);
 const rim=new T.PointLight(0x9e7bff,38,18);rim.position.set(-4,3,-3);scene.add(rim);
 const cyan=new T.PointLight(0x46c9ff,18,14);cyan.position.set(4,1,-1);scene.add(cyan);
 const world=new T.Group();scene.add(world);
 const metal=new T.MeshStandardMaterial({color:0x252a44,metalness:.65,roughness:.36});
 const glow=new T.MeshBasicMaterial({color:0x9ddfff,transparent:true,opacity:.8});
 const lime=new T.MeshBasicMaterial({color:0xc6fa75,transparent:true,opacity:.85});
 const floating=[], mixers=[];let disposed=false, visible=true, frame=0, last=performance.now(), elapsed=0, pointerX=0,pointerY=0;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 function platform(radius,x,y,z){
  const g=new T.Group();g.position.set(x,y,z);world.add(g);
  const base=new T.Mesh(new T.CylinderGeometry(radius,radius*.79,.19,64),metal);g.add(base);
  const ring=new T.Mesh(new T.TorusGeometry(radius*.95,.018,8,90),glow);ring.rotation.x=Math.PI/2;ring.position.y=.12;g.add(ring);
  const inner=new T.Mesh(new T.TorusGeometry(radius*.72,.009,6,64),lime);inner.rotation.x=Math.PI/2;inner.position.y=.115;g.add(inner);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const light=new T.Mesh(new T.BoxGeometry(.07,.025,.13),lime);light.position.set(Math.cos(a)*radius*.84,.11,Math.sin(a)*radius*.84);light.rotation.y=-a;g.add(light);}
  floating.push({g,y,phase:x*.8});return g;
 }
 const main=platform(1.7,0,-.55,0), left=platform(.54,-2.05,-.8,.65), right=platform(.53,1.85,-.75,1.15);
 const loader=new GLTFLoader();
 function disposeObject(obj){obj.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose();}}});}
 async function load(name,parent,size,clipName){
  const gltf=await loader.loadAsync('/multiverse/'+name+'.glb');
  if(disposed){disposeObject(gltf.scene);return;}
  const model=gltf.scene;model.updateMatrixWorld(true);const box=new T.Box3().setFromObject(model),dimensions=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
  const scale=size/Math.max(dimensions.x,dimensions.y,dimensions.z);const pivot=new T.Group();pivot.scale.setScalar(scale);model.position.sub(new T.Vector3(center.x,box.min.y,center.z));pivot.add(model);pivot.position.y=.12;parent.add(pivot);
  if(gltf.animations.length){const mixer=new T.AnimationMixer(model);const clip=gltf.animations.find(a=>a.name===clipName)||gltf.animations[0];mixer.clipAction(clip).play();mixers.push(mixer);}
 }
 load('christmas-cottage',main,2.9).then(()=>{if(!disposed)onReady();}).catch(()=>{if(!disposed)onError();});
 load('character',left,.95,'Idle_11').catch(()=>{});load('marzipan',right,.68,'cat_shuijiao').catch(()=>{});
 function panel(x,y,z,rot,title,subtitle,kind){
  const g=new T.Group();g.position.set(x,y,z);g.rotation.y=rot;world.add(g);floating.push({g,y,phase:x});
  const c=document.createElement('canvas');c.width=768;c.height=460;const ctx=c.getContext('2d');
  ctx.fillStyle='#18233be8';ctx.fillRect(0,0,768,460);ctx.strokeStyle='#89bce5';ctx.lineWidth=3;ctx.strokeRect(3,3,762,454);
  ctx.fillStyle='#b9defa';ctx.font='22px monospace';ctx.fillText('/// '+subtitle,35,48);ctx.fillStyle='#edf6ff';ctx.font='bold 54px Arial';ctx.fillText(title,35,122);
  ctx.strokeStyle='#6984aa';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(40,185+i*58);ctx.lineTo(725,185+i*58);ctx.stroke();}
  if(kind==='chart'){[.3,.58,.43,.75,.66,.9].forEach((v,i)=>{ctx.fillStyle=i%2?'#8b7be8':'#a7e6bf';ctx.fillRect(62+i*106,405-v*238,55,v*238);});}
  else {for(let i=0;i<3;i++){ctx.fillStyle=['#a8cbe0','#b1a1ee','#c6fa75'][i];ctx.globalAlpha=.75;ctx.fillRect(45+i*235,180,210,140);ctx.globalAlpha=1;ctx.fillStyle='#a1b3d3';ctx.fillRect(45+i*235,345,145,8);}}
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const mesh=new T.Mesh(new T.PlaneGeometry(1.85,1.1),new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.88,side:T.DoubleSide,depthWrite:false}));g.add(mesh);
 }
 panel(-2.2,1.05,-.4,.36,'AURORA','INTELLIGENT SYSTEMS','chart');
 panel(2.15,1.45,-.5,-.35,'WONDER','CREATIVE TECHNOLOGY','tiles');
 for(let i=0;i<3;i++){const r=new T.Mesh(new T.TorusGeometry(2.55+i*.25,.008,5,120),new T.MeshBasicMaterial({color:i===1?0xc6fa75:0x9a8bdf,transparent:true,opacity:.17}));r.rotation.set(Math.PI/2+.24*i,0,.2*i);r.position.y=-.7+i*.06;world.add(r);}
 const pos=[];for(let i=0;i<150;i++){const a=i*2.39996,r=2.6+(i%17)*.13;pos.push(Math.sin(a)*r,-1.7+(i%29)*.14,Math.cos(a)*r);}
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));const stars=new T.Points(geometry,new T.PointsMaterial({color:0xc5d5ff,size:.027,transparent:true,opacity:.65}));scene.add(stars);
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.position.set(6,4.2,10.8);if(camera.aspect<.9)camera.position.multiplyScalar(.9/camera.aspect);camera.lookAt(0,.35,0);camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.render(scene,camera);}
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=performance.now();},{threshold:.01});io.observe(host);
 function move(e){const r=host.getBoundingClientRect();pointerX=(e.clientX-r.left)/r.width-.5;pointerY=(e.clientY-r.top)/r.height-.5;}
 function leave(){pointerX=pointerY=0;}host.addEventListener('pointermove',move);host.addEventListener('pointerleave',leave);
 function tick(now){if(disposed)return;frame=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;if(!visible||document.hidden)return;
 if(!motion.matches){elapsed+=dt;world.rotation.y+=(pointerX*.22-world.rotation.y)*.035;world.rotation.x+=(-pointerY*.09-world.rotation.x)*.035;floating.forEach(o=>o.g.position.y=o.y+Math.sin(elapsed*.65+o.phase)*.055);main.rotation.y=Math.sin(elapsed*.17)*.12;stars.rotation.y=elapsed*.018;mixers.forEach(m=>m.update(dt));}
 renderer.render(scene,camera);}
 frame=requestAnimationFrame(tick);
 return ()=>{disposed=true;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',leave);mixers.forEach(m=>m.stopAllAction());disposeObject(scene);renderer.dispose();renderer.domElement.remove();};
}
