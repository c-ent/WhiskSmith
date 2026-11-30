import * as THREE from 'three'
import { Q } from '../data.js'

// Imperative Three.js scene. React talks to it through the returned API.
export function createScene(canvas, options = {}){
const S={mode:'intro',i:0,ans:[]};
let raf=null, reducedMotion = Boolean(options.reducedMotion);
const isMobile = typeof window !== 'undefined' && (
  window.matchMedia?.('(pointer: coarse)')?.matches ||
  window.innerWidth < 768 ||
  (typeof navigator !== 'undefined' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4)
);
/* ---------- THREE ---------- */
let ok=true,ren;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);
try{ren=new THREE.WebGLRenderer({canvas:canvas,antialias:!isMobile||devicePixelRatio<=1.5,alpha:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio,isMobile?1.5:2))}catch{ok=false;canvas.style.display='none'}
	if(!ok)return {webgl:false,setReducedMotion(){},snapshot(){return null},start(){},reset(){},setAnswers(){},apply(){},launch(_qi,_ai,cb){cb?.()},back(){},finish(){},dispose(){}};
scene.add(new THREE.AmbientLight(0xffffff,.34));
const key=new THREE.DirectionalLight(0xfff0d0,1.15);key.position.set(3,5,6);scene.add(key);
const rim=new THREE.PointLight(0xf5d6a7,1.5,20);rim.position.set(-4,2,-3);scene.add(rim);

if(ok){ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.9;
 const pm=new THREE.PMREMGenerator(ren),E=new THREE.Scene();E.background=new THREE.Color(0x211915);
 [[0xffffff,6,[0,6,3],[8,.2,3]],[0xfff1d6,4,[6,1,2],[.2,6,4]],[0xe8d5c4,3,[-6,1,1],[.2,5,4]],[0xffffff,2,[0,-4,5],[6,.2,2]]].forEach(([c,i,p,s])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...s),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(...p);E.add(m)});
 scene.environment=pm.fromScene(E,.04).texture;pm.dispose();E.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();o.material.dispose()}})}
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.6,'#fff');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
const ntSize=isMobile?128:256;
const NT=(()=>{const c=document.createElement('canvas');c.width=c.height=ntSize;const x=c.getContext('2d'),d=x.createImageData(ntSize,ntSize);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,6);return t})();
const D=new THREE.Group();scene.add(D);
const R=y=>.8+(y+1.6)/3.2*.22,RI=y=>R(y)-.05,V=(x,y)=>new THREE.Vector2(x,y);
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
/* glass: thick-walled lathe */
const glassSteps=isMobile?20:32;
const gp=[V(0,-1.68),V(R(-1.6)-.06,-1.68),V(R(-1.6),-1.6)];
for(let i=0;i<=glassSteps;i++){const y=-1.6+3.2*i/glassSteps;gp.push(V(R(y),y))}
gp.push(V(R(1.6)-.025,1.63),V(RI(1.6),1.6));
for(let i=glassSteps;i>=0;i--){const y=-1.45+3.05*i/glassSteps;gp.push(V(RI(y),y))}
gp.push(V(0,-1.45));
const glass=new THREE.Mesh(new THREE.LatheGeometry(gp,isMobile?72:128),new THREE.MeshPhysicalMaterial({color:0xeaf6ee,roughness:.04,transparent:true,opacity:.14,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.2,side:THREE.DoubleSide,depthWrite:false}));glass.renderOrder=3;D.add(glass);
const dm=new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.38,roughness:0,clearcoat:1,envMapIntensity:2.2,depthWrite:false});
const dropCount=isMobile?70:120;
const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),dm,dropCount);
drops.renderOrder=4;
{const o3=new THREE.Object3D();for(let i=0;i<dropCount;i++){const y=-1.3+Math.random()*2.6,a=Math.random()*6.283,r=.012+Math.random()*.02;o3.scale.set(r,r*(Math.random()<.25?3.5:1),r);o3.position.set(Math.cos(a)*(R(y)+.004),y,Math.sin(a)*(R(y)+.004));o3.updateMatrix();drops.setMatrixAt(i,o3.matrix)}drops.instanceMatrix.needsUpdate=true}
D.add(drops);
const shc=document.createElement('canvas');shc.width=shc.height=64;{const x=shc.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,64,64)}
const shd=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shc),transparent:true,depthWrite:false}));shd.rotation.x=-Math.PI/2;shd.position.y=-1.605;D.add(shd);
const rgM=new THREE.MeshPhysicalMaterial({color:0xeaf6ee,transparent:true,opacity:.45,roughness:.1,clearcoat:1,envMapIntensity:1.5,depthWrite:false});
[[1.6,R(1.6)+.012,.035],[-1.55,R(-1.55)+.006,.03],[-1.3,R(-1.3)+.004,.014],[-1.1,R(-1.1)+.004,.014]].forEach(([y,r,tb])=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,tb,isMobile?10:14,isMobile?64:128),rgM);t.rotation.x=Math.PI/2;t.position.y=y;t.renderOrder=4;D.add(t)});
/* liquid: one smooth body, layers blended in vertex colors */
const LY0=-1.44,LY1=.74,LN=isMobile?48:72,lp=[V(0,LY0)];
for(let i=0;i<=LN;i++){const y=LY0+(LY1-LY0)*i/LN;lp.push(V(RI(y)-.012,y))}
lp.push(V(RI(LY1)*.6,LY1+.01),V(0,LY1+.02));
const lg=new THREE.LatheGeometry(lp,isMobile?64:96);
const lCount=lg.attributes.position.count;
lg.setAttribute('color',new THREE.BufferAttribute(new Float32Array(lCount*3),3));
const liq=new THREE.Mesh(lg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.38,transparent:true,opacity:.82,depthWrite:false,clearcoat:.4,envMapIntensity:.22}));liq.renderOrder=1;D.add(liq);
const tmpc=new THREE.Color(),dw={v:1},MILK=new THREE.Color(0xf6f0e2);
const lY=new Float32Array(lCount),lS1=new Float32Array(lCount),lS2=new Float32Array(lCount),lS3=new Float32Array(lCount),lS4=new Float32Array(lCount);
{const P=lg.attributes.position;for(let i=0;i<lCount;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(z,x),w=Math.sin(a*3)*.09+Math.sin(a*7)*.04,n1=Math.sin(a*2+y*3.1)*.5+Math.sin(a*5-y*4.3)*.3+Math.sin(a*9+y*7+1)*.2,vn=sm(.15,.75,Math.sin(a*3+y*5.5+n1*2)),ww=w+n1*.12,L=.3+.5*(.5+.5*Math.sin(a*5+1.3))*(.5+.5*Math.sin(a*11+2));lY[i]=y;lS1[i]=sm(-.95+ww,-.7+ww,y);lS2[i]=vn*(1-sm(-.55,-.1,y))*.85*sm(-.85,-.6,y);lS3[i]=sm(-.25+ww,.05+ww,y);lS4[i]=sm(LY1-L-.05,LY1-L+.03,y)*.9}}
let paintDirty=true;
function paint(){const C=lg.attributes.color;
 for(let i=0;i<lCount;i++){
  tmpc.copy(col.p).lerp(MILK,lS1[i]);
  tmpc.lerp(col.p,lS2[i]);
  tmpc.lerp(col.m,lS3[i]);
  tmpc.lerp(col.d,lS4[i]*dw.v);C.setXYZ(i,tmpc.r,tmpc.g,tmpc.b)}C.needsUpdate=true;paintDirty=false}
/* foam: bumpy dome */
const nf=(x,z)=>.04*Math.sin(x*9)*Math.cos(z*9)+.02*Math.sin(x*21+z*17)+.012*Math.sin(x*43+z*37);
const fp=[V(0,.7),V(RI(.7)-.005,.7)];
for(let i=1;i<=8;i++){const y=.7+.42*i/8;fp.push(V(RI(y)-.005,y))}
const domeSteps=isMobile?20:32;
for(let j=1;j<=domeSteps;j++){const an=j/domeSteps*Math.PI/2;fp.push(V(RI(1.12)*Math.cos(an),1.12+.3*Math.sin(an)))}
const fg=new THREE.LatheGeometry(fp,isMobile?64:112),fq=fg.attributes.position;
for(let i=0;i<fq.count;i++){const y=fq.getY(i);if(y>1.1)fq.setY(i,y+nf(fq.getX(i),fq.getZ(i))*Math.min(1,(y-1.1)/.15))}
fg.computeVertexNormals();
const mFoam=new THREE.MeshStandardMaterial({color:0xd9efc0,roughness:.85,envMapIntensity:.5,bumpMap:NT,bumpScale:1.2});
const foam=new THREE.Mesh(fg,mFoam);D.add(foam);
const sp=new Float32Array(170*3),Rt=RI(1.12)-.03;
for(let i=0;i<170;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*Rt,x=Math.cos(a)*r,z=Math.sin(a)*r;sp.set([x,1.12+.3*Math.sqrt(1-(r/RI(1.12))**2)+nf(x,z)+.015,z],i*3)}
const spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.BufferAttribute(sp,3));
const spM=new THREE.PointsMaterial({size:.09,color:0x3d6a2a,map:dot,alphaTest:.05});const spice=new THREE.Points(spG,spM);D.add(spice);
const hp=[];for(let i=0;i<=80;i++){const t=i/80,a=t*Math.PI*7,r=.3*(1-t)**.8+.04;hp.push(new THREE.Vector3(Math.cos(a)*r,1.38+t*.62,Math.sin(a)*r))}
const swirl=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp),isMobile?140:240,.085,isMobile?10:16),mFoam);D.add(swirl);
const crM=new THREE.MeshStandardMaterial({color:0xc79a62,roughness:.8});
const crumbs=new THREE.Group();D.add(crumbs);
const crumbGeo=rc(1,isMobile?3:5);
for(let i=0;i<16;i++){const a=Math.random()*6.28,r=.25+Math.random()*(RI(1.12)-.4),x=Math.cos(a)*r,z=Math.sin(a)*r,m=new THREE.Mesh(crumbGeo,crM);m.scale.setScalar(.07+Math.random()*.06);m.position.set(x,1.12+.3*Math.sqrt(1-(r/RI(1.12))**2)+nf(x,z)+.03,z);m.rotation.set(Math.random()*3,Math.random()*3,0);crumbs.add(m)}
const gl=new Float32Array(90);for(let i=0;i<30;i++){const a=Math.random()*6.28,r=.2+Math.random()*1.1;gl.set([Math.cos(a)*r,1.5+Math.random()*1.1,Math.sin(a)*r],i*3)}
const glG=new THREE.BufferGeometry();glG.setAttribute('position',new THREE.BufferAttribute(gl,3));
const glit=new THREE.Points(glG,new THREE.PointsMaterial({size:.08,color:0xfff1b8,map:dot,alphaTest:.05,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));D.add(glit);
const bits=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(crumbGeo,new THREE.MeshPhysicalMaterial({roughness:.35,clearcoat:.8,envMapIntensity:.4}));m.userData={a:Math.random()*6.28,r:.1+Math.random()*.5,y:-1.35+Math.random()*1.1,p:Math.random()*6};D.add(m);bits.push(m)}
const stc=document.createElement('canvas');stc.width=stc.height=128;{const x=stc.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(64,64,62,0,6.3);x.fill();x.fillStyle='#ececec';x.beginPath();x.arc(64,64,52,0,6.3);x.fill();x.strokeStyle='#fffc';x.lineWidth=3;for(let i=0;i<10;i++){x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(i*.628)*48,64+Math.sin(i*.628)*48);x.stroke()}x.fillStyle='#9a9a9a';for(let i=0;i<14;i++){x.beginPath();x.arc(64+Math.cos(i*1.9)*30,64+Math.sin(i*1.9)*30,2.5,0,6.3);x.fill()}}
const stT=new THREE.CanvasTexture(stc),slices=[];stT.colorSpace=THREE.SRGBColorSpace;
const sliceGeo=new THREE.CircleGeometry(.24,isMobile?18:28);
for(let i=0;i<9;i++){const y=-1.25+Math.random()*1.4,a=i/9*6.283+Math.random()*.5,rr=RI(y)-.03,m=new THREE.Mesh(sliceGeo,new THREE.MeshBasicMaterial({map:stT,side:THREE.DoubleSide,transparent:true,toneMapped:false}));m.position.set(Math.cos(a)*rr,y,Math.sin(a)*rr);m.rotation.set(0,Math.PI/2-a,Math.random()*6);m.renderOrder=2;D.add(m);slices.push(m)}
const strawG=new THREE.LatheGeometry([[0,-.26],[.07,-.22],[.15,-.1],[.2,.06],[.19,.17],[.1,.24],[0,.25]].map(([a,b])=>V(a,b)),isMobile?16:24),blueG=new THREE.SphereGeometry(.17,isMobile?18:28,isMobile?12:18),lemG=new THREE.CylinderGeometry(.26,.26,.05,isMobile?24:40),mangoG=rc(.3,isMobile?4:6);
const sdc=document.createElement('canvas');sdc.width=sdc.height=128;{const x=sdc.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#ffe3a0';for(let i=0;i<40;i++){x.beginPath();x.ellipse(Math.random()*128,Math.random()*128,2,4,0,0,6.3);x.fill()}}
const seedT=new THREE.CanvasTexture(sdc);seedT.colorSpace=THREE.SRGBColorSpace;let lemT=null;
function setBits(k){if(k==3&&!lemT){lemT=new THREE.CanvasTexture(lc);lemT.colorSpace=THREE.SRGBColorSpace}const gs=[strawG,mangoG,blueG,lemG],ms=[seedT,null,null,lemT];bits.forEach(m=>{m.geometry=gs[k];m.material.map=ms[k];m.material.needsUpdate=true})}
setBits(0);
const bb=new Float32Array(120);for(let i=0;i<40;i++){const a=Math.random()*6.28,r=Math.random()*.7;bb.set([Math.cos(a)*r,-1.35+Math.random()*2,Math.sin(a)*r],i*3)}
const bubG=new THREE.BufferGeometry();bubG.setAttribute('position',new THREE.BufferAttribute(bb,3));const bub=new THREE.Points(bubG,new THREE.PointsMaterial({size:.07,color:0xffffff,map:dot,alphaTest:.05,transparent:true,opacity:.55,depthWrite:false}));D.add(bub);
/* ice + pearls */
function rc(s,seg=isMobile?4:6){const g=new THREE.BoxGeometry(s,s,s,seg,seg,seg),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.lerp(v.clone().normalize().multiplyScalar(s*.62),.45);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
const ice=[],pearls=[];
const iceGeo=rc(1,isMobile?4:6);
const iceM=new THREE.MeshPhysicalMaterial({color:0xeaf8ff,transparent:true,opacity:.48,emissive:0x162836,roughness:.05,clearcoat:1,envMapIntensity:1.1,depthWrite:false});
for(let i=0;i<14;i++){const m=new THREE.Mesh(iceGeo,iceM);m.scale.setScalar(.34+Math.random()*.16);m.renderOrder=2;m.userData={a:Math.random()*6.28,r:Math.random()*.45,y:-.5+Math.random()*1.1,p:Math.random()*6};D.add(m);ice.push(m)}
const pM=new THREE.MeshPhysicalMaterial({color:0x1a1320,roughness:.25,clearcoat:1,envMapIntensity:1.2});
const pearlGeo=new THREE.SphereGeometry(.1,isMobile?14:24,isMobile?10:16);
for(let i=0;i<30;i++){const m=new THREE.Mesh(pearlGeo,pM);const a=Math.random()*6.28,r=Math.random()*.55;m.position.set(Math.cos(a)*r,-1.35+Math.random()*.4,Math.sin(a)*r);D.add(m);pearls.push(m)}
/* striped straw */
function makeStrawTexture(a,b){
  const c=document.createElement('canvas');c.width=16;c.height=128;const x=c.getContext('2d');
  const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1,5);
  const paint=(ca,cb)=>{x.fillStyle=ca;x.fillRect(0,0,16,128);x.fillStyle=cb;for(let i=-16;i<128;i+=32){x.beginPath();x.moveTo(0,i);x.lineTo(16,i+10);x.lineTo(16,i+26);x.lineTo(0,i+16);x.fill()}tx.needsUpdate=true};
  paint(a,b);
  return {tx,paint};
}
const {tx:stx,paint:setStraw}=makeStrawTexture('#fff','#d83a3a');
const strawGeo=new THREE.CylinderGeometry(.055,.055,3.4,20);
const straw=new THREE.Mesh(strawGeo,new THREE.MeshStandardMaterial({map:stx,roughness:.35}));straw.position.set(.1,.5,0);straw.rotation.z=-.1;D.add(straw);
/* garnish */
const G={};
G.flag=new THREE.Group();{const fc=document.createElement('canvas');fc.width=256;fc.height=160;const x=fc.getContext('2d');
 x.fillStyle='#2f6fb5';x.fillRect(0,0,256,160);x.fillStyle='#fff';x.fillRect(0,64,256,32);x.fillStyle='#e8c24a';x.fillRect(0,56,256,8);x.fillRect(0,96,256,8);
 x.fillStyle='#fff';x.beginPath();x.arc(60,80,34,0,6.3);x.fill();x.fillStyle='#3f9a4a';x.beginPath();x.ellipse(60,80,22,12,-.6,0,6.3);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(42,92);x.lineTo(78,68);x.stroke();
 for(let i=0;i<256;i+=4){x.fillStyle='#0001';x.fillRect(i,0,1,160)}
 const p=new THREE.Mesh(new THREE.CylinderGeometry(.014,.018,1.3,16),new THREE.MeshStandardMaterial({color:0xe9e4d8,metalness:.6,roughness:.3}));p.position.y=.65;
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.04,24,16),new THREE.MeshStandardMaterial({color:0xe8c24a,metalness:.9,roughness:.2}));ball.position.y=1.32;
 const fg2=new THREE.PlaneGeometry(.7,.42,28,12),ftx=new THREE.CanvasTexture(fc);ftx.colorSpace=THREE.SRGBColorSpace;const f=new THREE.Mesh(fg2,new THREE.MeshStandardMaterial({map:ftx,side:THREE.DoubleSide,roughness:.7}));f.position.set(.37,1.08,0);
 f.userData.b=fg2.attributes.position.array.slice();G.flag.add(p,ball,f);G.flag.position.set(-.3,1.3,0);G.flag.userData.f=f}
const lc=document.createElement('canvas');lc.width=lc.height=128;{const x=lc.getContext('2d');x.fillStyle='#f5d442';x.beginPath();x.arc(64,64,64,0,6.3);x.fill();x.fillStyle='#fff6c9';x.beginPath();x.arc(64,64,56,0,6.3);x.fill();x.fillStyle='#f7e26a';for(let i=0;i<8;i++){x.beginPath();x.moveTo(64,64);x.arc(64,64,50,i*.785+.05,i*.785+.74);x.fill()}}
const ltx=new THREE.CanvasTexture(lc);ltx.colorSpace=THREE.SRGBColorSpace;
G.lemon=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.1,64),[new THREE.MeshStandardMaterial({color:0xf5d442,roughness:.5}),new THREE.MeshStandardMaterial({map:ltx}),new THREE.MeshStandardMaterial({map:ltx})]);G.lemon.rotation.set(1.5708,0,.35);G.lemon.position.set(1.0,1.6,0);
G.mint=new THREE.Group();for(let i=0;i<10;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.22,32,16),new THREE.MeshStandardMaterial({color:0x3fa34d,roughness:.5}));l.scale.set(1,.25,.6);l.position.set(Math.cos(i*1.1)*.25,1.5+i*.05,Math.sin(i*1.1)*.25);l.rotation.set(.3,i,.2);G.mint.add(l)}
G.berry=new THREE.Group();{
  const sb=new THREE.Group();
  const sMesh=new THREE.Mesh(strawG,new THREE.MeshPhysicalMaterial({color:0xc81d38,map:seedT,roughness:.52,clearcoat:.25,envMapIntensity:.45}));
  sMesh.scale.setScalar(1.25);sb.add(sMesh);
  const leafM=new THREE.MeshStandardMaterial({color:0x3b8a3e,roughness:.65});
  for(let i=0;i<5;i++){const a=i*1.256,lf=new THREE.Mesh(new THREE.SphereGeometry(.09,16,10),leafM);lf.scale.set(1.3,.22,.65);lf.position.set(Math.cos(a)*.1,.29,Math.sin(a)*.1);lf.rotation.set(0,-a,.25);sb.add(lf)}
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.018,.025,.12,10),leafM);stem.position.y=.34;sb.add(stem);
  sb.rotation.set(.18,0,-.28);G.berry.add(sb);
  const bbM=new THREE.MeshPhysicalMaterial({color:0x3b4d88,roughness:.78,clearcoat:.08,envMapIntensity:.3});
  const crnM=new THREE.MeshStandardMaterial({color:0x1b254a,roughness:.9});
  [[.28,-.06,.14,.14],[-.23,-.04,.18,.13]].forEach(([x,y,z,r])=>{
    const b=new THREE.Mesh(new THREE.SphereGeometry(r,32,20),bbM);b.scale.set(1,.84,1);b.position.set(x,y,z);
    const cr=new THREE.Mesh(new THREE.TorusGeometry(r*.26,r*.09,8,10),crnM);cr.rotation.x=Math.PI/2;cr.position.set(x,y+r*.8,z);
    G.berry.add(b,cr);
  });
}G.berry.position.set(.52,1.56,.22);
for(const k in G){G[k].visible=false;G[k].userData.s=0;D.add(G[k])}
/* base mound: sculpted roasted-cocoa & mineral stone plinth, top at y=0 */
const plinthSize=isMobile?256:512;
const {plinthMap,plinthBump,plinthRough}=(()=>{
  const cMap=document.createElement('canvas'),cBump=document.createElement('canvas'),cRough=document.createElement('canvas');
  cMap.width=cMap.height=cBump.width=cBump.height=cRough.width=cRough.height=plinthSize;
  const xm=cMap.getContext('2d'),xb=cBump.getContext('2d'),xr=cRough.getContext('2d');
  xm.fillStyle='#e8ddd4';xm.fillRect(0,0,plinthSize,plinthSize);
  xb.fillStyle='#808080';xb.fillRect(0,0,plinthSize,plinthSize);
  xr.fillStyle='#e2e2e2';xr.fillRect(0,0,plinthSize,plinthSize);
  // Layered mineral strata & fine stone pores
  for(let i=0;i<plinthSize*14;i++){
    const px=Math.random()*plinthSize,py=Math.random()*plinthSize,r=.5+Math.random()*2.2;
    const dark=Math.random()<.55;
    xm.fillStyle=dark?'rgba(42,26,20,.18)':'rgba(255,244,230,.16)';
    xm.beginPath();xm.arc(px,py,r,0,6.283);xm.fill();
    xb.fillStyle=dark?'rgba(30,30,30,.32)':'rgba(235,235,235,.26)';
    xb.beginPath();xb.arc(px,py,r*1.1,0,6.283);xb.fill();
  }
  // Terrazzo / roasted cocoa & mica flecks
  for(let i=0;i<plinthSize*1.2;i++){
    const px=Math.random()*plinthSize,py=Math.random()*plinthSize,rx=1.2+Math.random()*3.8,ry=.8+Math.random()*2.6,ang=Math.random()*3.14;
    const kind=Math.random();
    xm.fillStyle=kind<.45?'rgba(62,38,28,.45)':kind<.82?'rgba(238,205,168,.38)':'rgba(210,164,112,.42)';
    xm.beginPath();xm.ellipse(px,py,rx,ry,ang,0,6.283);xm.fill();
    xb.fillStyle=kind<.45?'rgba(45,45,45,.45)':'rgba(230,230,230,.45)';
    xb.beginPath();xb.ellipse(px,py,rx,ry,ang,0,6.283);xb.fill();
    xr.fillStyle=kind>.8?'rgba(105,105,105,.65)':'rgba(220,220,220,.45)';
    xr.beginPath();xr.ellipse(px,py,rx,ry,ang,0,6.283);xr.fill();
  }
  // Subtle horizontal sedimentary striations
  for(let i=0;i<36;i++){
    const py=Math.random()*plinthSize,h=1+Math.random()*2.5;
    xm.fillStyle=i%2===0?'rgba(36,22,16,.1)':'rgba(255,236,214,.08)';
    xm.fillRect(0,py,plinthSize,h);
    xb.fillStyle=i%2===0?'rgba(55,55,55,.18)':'rgba(205,205,205,.15)';
    xb.fillRect(0,py,plinthSize,h);
  }
  const prep=(canvas,isColor)=>{const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,3);if(isColor)t.colorSpace=THREE.SRGBColorSpace;return t};
  return {plinthMap:prep(cMap,true),plinthBump:prep(cBump,false),plinthRough:prep(cRough,false)};
})();
const mg=new THREE.SphereGeometry(2.7,isMobile?72:128,isMobile?48:84),mp=mg.attributes.position,mcol=new Float32Array(mp.count*3);
const nz=(x,y,z)=>{
  const f1=Math.sin(x*2.6+y*1.5)*Math.cos(z*2.4-y);
  const f2=.52*Math.sin(x*6.7+z*5.3+y*2.1);
  const f3=.24*(1-Math.abs(Math.sin(x*11.5-z*9.7+y*4.3))); // crisp ridged facets
  const f4=.11*Math.sin(x*19.3+z*17.1+y*11.7);
  const f5=.05*Math.cos(x*31.1-z*27.4+y*19.2);
  return f1+f2+f3+f4+f5;
};
let centerTop=-9;
for(let i=0;i<mp.count;i++){
  let x=mp.getX(i),y=mp.getY(i),z=mp.getZ(i);
  const rXZ=Math.hypot(x,z);
  const nVal=nz(x,y,z);
  // Sculpted stepped/chiseled side profile + flattened coaster plateau under the glass
  const plateau=y>0?1-sm(.65,1.45,rXZ):0;
  const k=1+(.052*(1-.78*plateau))*nVal;
  x*=1.16*k;z*=1.16*k;
  let sy=(y>0?y*.78:y*.42)*k;
  if(y>0){
    // Flatten the top seating area gently so it reads as a carved plinth, not a bread loaf
    const flatY=2.12;
    sy=sy*(1-.58*plateau)+flatY*(.58*plateau);
    // Subtle stepped terrace ring around the outer shoulder
    const terrace=sm(1.35,2.2,rXZ)*(1-sm(2.2,2.95,rXZ));
    sy-=.08*terrace*(.5+.5*Math.sin(rXZ*5.5+nVal*1.8));
  }
  mp.setXYZ(i,x,sy,z);
  if(Math.hypot(x,z)<.95)centerTop=Math.max(centerTop,sy);
}
if(centerTop<-8)centerTop=2.12;
const grain=[];
for(let i=0;i<mp.count;i++){
  const x=mp.getX(i),y=mp.getY(i)-centerTop,z=mp.getZ(i);
  mp.setY(i,y);
  const rXZ=Math.hypot(x,z);
  const n1=nz(x*.8,y,z*.8);
  const ridge=sm(-.4,.9,n1);
  const depthAO=sm(-1.75,-.08,y);
  const rimGlow=sm(.88,1.55,rXZ)*(1-sm(1.6,2.6,rXZ));
  // Rich espresso-to-roasted-cocoa-stone palette with crevice AO & warm ridge highlights
  const rCol=.11+.13*depthAO+.08*ridge+.035*rimGlow;
  const gCol=.075+.085*depthAO+.052*ridge+.022*rimGlow;
  const bCol=.065+.065*depthAO+.038*ridge+.014*rimGlow;
  mcol.set([rCol,gCol,bCol],i*3);
  if(y>-1.05&&y<.03&&rXZ>.88&&Math.random()<.11){
    grain.push(x+(Math.random()-.5)*.07,y+.022,z+(Math.random()-.5)*.07);
  }
}
mg.setAttribute('color',new THREE.BufferAttribute(mcol,3));mg.computeVertexNormals();
const mound=new THREE.Mesh(mg,new THREE.MeshStandardMaterial({
  vertexColors:true,
  map:plinthMap,
  bumpMap:plinthBump,
  bumpScale:.85,
  roughnessMap:plinthRough,
  roughness:.92,
  metalness:.04,
  envMapIntensity:.32
}));mound.position.y=-1.62;D.add(mound);

const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(grain,3));
mound.add(new THREE.Points(gg,new THREE.PointsMaterial({size:.038,color:0xe8c49a,map:dot,alphaTest:.05,transparent:true,opacity:.7})));
/* flanking showcase drinks for the intro screen */
function createSideDrink({side,phase,spinDir,puree,base,drizzle,foamColor,spiceColor,crumbColor,strawColors,pearlsCount,iceCount,garnishKey}){
  const grp=new THREE.Group();
  const sGlass=new THREE.Mesh(glass.geometry,glass.material);sGlass.renderOrder=3;grp.add(sGlass);
  const sShd=new THREE.Mesh(shd.geometry,shd.material);sShd.rotation.x=-Math.PI/2;sShd.position.y=-1.605;grp.add(sShd);
  [[1.6,R(1.6)+.012,.035],[-1.55,R(-1.55)+.006,.03]].forEach(([y,r,tb])=>{
    const tMesh=new THREE.Mesh(new THREE.TorusGeometry(r,tb,isMobile?8:12,isMobile?48:80),rgM);
    tMesh.rotation.x=Math.PI/2;tMesh.position.y=y;tMesh.renderOrder=4;grp.add(tMesh);
  });
  const sLiqGeo=lg.clone();
  const sColAttr=new THREE.BufferAttribute(new Float32Array(lCount*3),3);
  const cP=new THREE.Color(puree),cM=new THREE.Color(base),cD=new THREE.Color(drizzle),cTmp=new THREE.Color();
  for(let i=0;i<lCount;i++){
    cTmp.copy(cP).lerp(MILK,lS1[i]).lerp(cP,lS2[i]).lerp(cM,lS3[i]).lerp(cD,lS4[i]);
    sColAttr.setXYZ(i,cTmp.r,cTmp.g,cTmp.b);
  }
  sLiqGeo.setAttribute('color',sColAttr);
  const sLiq=new THREE.Mesh(sLiqGeo,liq.material);sLiq.renderOrder=1;grp.add(sLiq);
  const sFoamMat=new THREE.MeshStandardMaterial({color:foamColor,roughness:.85,envMapIntensity:.5,bumpMap:NT,bumpScale:1.2});
  grp.add(new THREE.Mesh(fg,sFoamMat));
  grp.add(new THREE.Mesh(swirl.geometry,sFoamMat));
  if(spiceColor!==null){
    grp.add(new THREE.Points(spG,new THREE.PointsMaterial({size:.09,color:spiceColor,map:dot,alphaTest:.05})));
  }
  if(crumbColor!==null){
    const sCrumbMat=new THREE.MeshStandardMaterial({color:crumbColor,roughness:.8});
    for(let i=0;i<12;i++){
      const a=Math.random()*6.28,r=.25+Math.random()*(RI(1.12)-.4),x=Math.cos(a)*r,z=Math.sin(a)*r;
      const cm=new THREE.Mesh(crumbGeo,sCrumbMat);
      cm.scale.setScalar(.07+Math.random()*.05);
      cm.position.set(x,1.12+.3*Math.sqrt(1-(r/RI(1.12))**2)+nf(x,z)+.03,z);
      cm.rotation.set(Math.random()*3,Math.random()*3,0);
      grp.add(cm);
    }
  }
  for(let i=0;i<iceCount;i++){
    const ic=new THREE.Mesh(iceGeo,iceM);
    const a=Math.random()*6.28,r=Math.random()*.45;
    ic.scale.setScalar(.34+Math.random()*.14);
    ic.position.set(Math.cos(a)*r,-.45+Math.random()*1.0,Math.sin(a)*r);
    ic.rotation.set(Math.random()*3,Math.random()*3,0);
    ic.renderOrder=2;grp.add(ic);
  }
  for(let i=0;i<pearlsCount;i++){
    const pr=new THREE.Mesh(pearlGeo,pM);
    const a=Math.random()*6.28,r=Math.random()*.55;
    pr.position.set(Math.cos(a)*r,-1.35+Math.random()*.4,Math.sin(a)*r);
    grp.add(pr);
  }
  const {tx:sStx}=makeStrawTexture(strawColors[0],strawColors[1]);
  const sStraw=new THREE.Mesh(strawGeo,new THREE.MeshStandardMaterial({map:sStx,roughness:.35}));
  sStraw.position.set(.1,.5,0);sStraw.rotation.z=-.1;grp.add(sStraw);
  if(garnishKey&&G[garnishKey]){
    const gClone=G[garnishKey].clone();
    gClone.visible=true;gClone.scale.setScalar(1);
    grp.add(gClone);
  }
  const sMound=new THREE.Mesh(mg,mound.material);
  sMound.position.y=-1.62;sMound.scale.setScalar(.86);grp.add(sMound);
  grp.position.set(side*2.55,.92,-1.15);
  grp.scale.setScalar(.68);
  scene.add(grp);
  return {group:grp,straw:sStraw,side,phase,spinDir,scaleVal:.68};
}
const sideDrinks=[
  createSideDrink({
    side:-1,phase:1.4,spinDir:-1,
    puree:0x5b6bd0,base:0xa882c8,drizzle:0xd9487a,
    foamColor:0xffd1dc,spiceColor:0xffffff,crumbColor:null,
    strawColors:['#fff0f5','#d9487a'],pearlsCount:24,iceCount:4,garnishKey:'berry'
  }),
  createSideDrink({
    side:1,phase:3.1,spinDir:1,
    puree:0xf6a93b,base:0xc68b59,drizzle:0xffc94d,
    foamColor:0xfff4dc,spiceColor:0x9c5a32,crumbColor:0xe8b85a,
    strawColors:['#f8e4a0','#c99732'],pearlsCount:0,iceCount:8,garnishKey:'lemon'
  })
];
/* dust */
const N=isMobile?240:600,dp=new Float32Array(N*3);for(let i=0;i<N*3;i++)dp[i]=(Math.random()-.5)*14;
const dG=new THREE.BufferGeometry();dG.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dust=new THREE.Points(dG,new THREE.PointsMaterial({size:.07,map:dot,alphaTest:.02,color:0xf3ead6,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
/* confetti */
const CN=isMobile?28:42,cp=new Float32Array(CN*3).fill(999),cc=new Float32Array(CN*3),cv=[],pal=[0xf3ead6,0xb7e08a,0xe0607e,0xf6a93b,0xffd1dc].map(h=>new THREE.Color(h));
for(let i=0;i<CN;i++){const c=pal[i%5];cc.set([c.r,c.g,c.b],i*3);cv.push([0,0,0,0])}
const cG=new THREE.BufferGeometry();cG.setAttribute('position',new THREE.BufferAttribute(cp,3));cG.setAttribute('color',new THREE.BufferAttribute(cc,3));
const conf=new THREE.Points(cG,new THREE.PointsMaterial({size:.09,map:dot,alphaTest:.05,transparent:true,opacity:.78,depthWrite:false,vertexColors:true}));conf.visible=false;scene.add(conf);
let confettiActive=false;
function burst(){confettiActive=true;conf.visible=true;for(let i=0;i<CN;i++){const a=Math.random()*6.28,s=.018+Math.random()*.045;cp.set([D.position.x,D.position.y+1.45,0],i*3);cv[i]=[Math.cos(a)*s,.035+Math.random()*.06,Math.sin(a)*s*.5,1]}}
const col={p:new THREE.Color(0xe0607e),m:new THREE.Color(0x9ccf7c),f:new THREE.Color(0xfff4dc),d:new THREE.Color(0xe8a24a)};
const tgt={p:new THREE.Color(0xe0607e),m:new THREE.Color(0x9ccf7c),f:new THREE.Color(0xfff4dc),d:new THREE.Color(0xe8a24a)};
let iceN=7,bitsN=22,pearlN=0,garn=null,bump=0,mx=0,my=0,dwT=1;
let liqOn=true,foamOn=true,swirlOn=true,liqFill=1,foamS=1,swirlS=1;
const modes={intro:{y:1.15,s:.9,ms:1,co:1},quiz:{y:1.5,s:.68,ms:.7,co:.2},result:{y:1.45,s:.72,ms:.8,co:0}};
function apply(){
  if(S.mode==='intro')return;
  tgt.p.set(0xf6f0e2);tgt.m.set(0xc68b59);tgt.f.set(0xfff4dc);
  dwT=0;bitsN=0;spice.visible=false;iceN=0;pearlN=0;garn=null;
  liqOn=false;foamOn=false;swirlOn=false;
  crumbs.visible=false;glit.visible=false;bub.visible=false;straw.visible=false;
  S.ans.forEach((a,qi)=>{const v=Q[qi][1][a][2];
    if(qi==0){liqOn=true;tgt.m.set(v);tgt.p.set(0xf6f0e2)}
    if(qi==1){tgt.p.set(v);bitsN=22;setBits(a)}
    if(qi==2){tgt.d.set(v);dwT=1}
    if(qi==3){foamOn=true;tgt.f.set(v)}
    if(qi==4){spM.color.set(v);spice.visible=true}
    if(qi==5)garn=v;
    if(qi==6){iceN=v[0];pearlN=v[1]}
    if(qi==7){swirlOn=v[0];if(v[1]!==null){crM.color.set(v[1]);crumbs.visible=true}}
    if(qi==8){bub.visible=v[0];if(v[1]!==null){glit.material.color.set(v[1]);glit.visible=true}}
    if(qi==9){setStraw(v[0],v[1]);straw.visible=true}});
  drops.visible=liqOn;
}
let disposed=false;
function scheduleFrame(){if(raf===null&&!disposed&&!document.hidden)raf=requestAnimationFrame(frame)}
function requestRender(){if(reducedMotion){scheduleFrame()}else{scheduleFrame()}}
function resize(){const w=innerWidth,h=innerHeight;if(ok)ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.8?14:10.5;cam.updateProjectionMatrix();if(reducedMotion)requestRender()}
window.addEventListener('resize',resize);resize();
const onMove=e=>{if(reducedMotion||(e.pointerType&&e.pointerType!=='mouse')){mx=0;my=0;return}mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};window.addEventListener('pointermove',onMove,{passive:true});
const onVisibility=()=>{if(document.hidden){if(raf!==null){cancelAnimationFrame(raf);raf=null}}else{scheduleFrame()}};document.addEventListener('visibilitychange',onVisibility);
const onContextLost=e=>{e.preventDefault();if(raf!==null){cancelAnimationFrame(raf);raf=null}options.onContextLost?.()};canvas.addEventListener('webglcontextlost',onContextLost);
const clock=new THREE.Clock();let spin=0,scv=.9,wob=0,finishTimer=null;
function dropY(o,vis){const u=o.userData;if(vis&&!o.visible){u.off=1.8+Math.random();u.vel=0}o.visible=vis;if(u.off>0||u.vel){u.vel-=.012;u.off+=u.vel;if(u.off<0){u.off=0;u.vel=Math.abs(u.vel)>.012?-u.vel*.4:0}}return u.off||0}
const SN=isMobile?48:80,spp=new Float32Array(SN*3).fill(999),spv=[];for(let i=0;i<SN;i++)spv.push([0,0,0,0]);
const spGg=new THREE.BufferGeometry();spGg.setAttribute('position',new THREE.BufferAttribute(spp,3));
const spPM=new THREE.PointsMaterial({size:.14,map:dot,alphaTest:.05,transparent:true,color:0xffffff});
const splashPts=new THREE.Points(spGg,spPM);splashPts.visible=false;scene.add(splashPts);
let splashActive=false;
function splash(c){splashActive=true;splashPts.visible=true;spPM.color.set(c);const ty=D.position.y+1.5*scv;for(let i=0;i<SN;i++){const a=Math.random()*6.283,s=.02+Math.random()*.05;spp.set([D.position.x+Math.cos(a)*.3,ty,Math.sin(a)*.15],i*3);spv[i]=[Math.cos(a)*s,.05+Math.random()*.07,Math.sin(a)*s*.5,1]}}
function colorFor(qi,ai){const v=Q[qi][1][ai][2];if(typeof v==='number')return v;if(Array.isArray(v)&&v[1]!==null&&typeof v[1]!=='boolean')return v[1];return qi===5?0xf5e9a0:0xcfeaff}
function launch(qi,ai,cb){cb?.();if(reducedMotion){requestRender();return}splash(colorFor(qi,ai));wob=1;bump=1;requestRender()}
function frame(){
  raf=null;
  if(disposed||document.hidden)return;
  if(!reducedMotion)raf=requestAnimationFrame(frame);
  const t=clock.getElapsedTime(),m=modes[S.mode],k=reducedMotion?1:null;
  const portraitQuiz=cam.aspect<.8&&S.mode==='quiz';
  D.position.y+=((m.y+(portraitQuiz?.62:0))-D.position.y)*(k||.06);
  scv+=((m.s*(portraitQuiz?.92:1))*(1+bump*.12)-scv)*(k||.12);const sw=reducedMotion?0:wob*Math.sin(t*18);D.scale.set(scv*(1-.04*sw),scv*(1+.06*sw),scv*(1-.04*sw));bump=reducedMotion?0:bump*.92;wob=reducedMotion?0:wob*.95;
  if(!reducedMotion)spin+=S.mode==='result'?.025:.006+bump*.2;
  D.rotation.y=reducedMotion?0.25:spin+mx*.6;D.rotation.x=reducedMotion?0:my*.12;D.position.x+=((reducedMotion?0:mx*.4)-D.position.x)*(k||.05);
  mound.scale.setScalar(mound.scale.x+(m.ms-mound.scale.x)*(k||.06));
  const introActive=S.mode==='intro',narrow=cam.aspect<.8;
  sideDrinks.forEach(sd=>{
    const tgtS=introActive?(narrow?.52:.68):0.001;
    sd.scaleVal+=(tgtS-sd.scaleVal)*(k||.1);
    sd.group.visible=sd.scaleVal>.02;
    if(!sd.group.visible)return;
    const tgtX=sd.side*(narrow?1.72:2.55)+(reducedMotion?0:mx*.28);
    const tgtY=(narrow?.96:.92)+(reducedMotion?0:Math.sin(t*1.1+sd.phase)*.04);
    const tgtZ=narrow?-1.45:-1.15;
    sd.group.position.x+=(tgtX-sd.group.position.x)*(k||.06);
    sd.group.position.y+=(tgtY-sd.group.position.y)*(k||.06);
    sd.group.position.z+=(tgtZ-sd.group.position.z)*(k||.06);
    sd.group.scale.setScalar(sd.scaleVal);
    sd.group.rotation.y=reducedMotion?sd.side*-.25:spin*.85*sd.spinDir+sd.phase+mx*.45;
    sd.group.rotation.x=reducedMotion?0:my*.09;
    sd.straw.rotation.z=-.1+(reducedMotion?0:Math.sin(t*1.5+sd.phase)*.015);
  });
  const lerpK=k||.08;
  for(const c in col){
    const cur=col[c],tg=tgt[c];
    if(Math.abs(cur.r-tg.r)+Math.abs(cur.g-tg.g)+Math.abs(cur.b-tg.b)>1e-4){cur.lerp(tg,lerpK);paintDirty=true}
  }
  const dwNext=dw.v+(dwT-dw.v)*(k||.05);
  if(Math.abs(dwNext-dw.v)>1e-4){dw.v=dwNext;paintDirty=true}
  if(paintDirty)paint();
  mFoam.color.copy(col.f);
  liqFill+=((liqOn?1:0)-liqFill)*(k||.12);liq.visible=liqFill>.01;liq.scale.set(1,Math.max(liqFill,.001),1);liq.position.y=LY0*(1-Math.max(liqFill,.001));
  foamS+=((foamOn?1:0)-foamS)*(k||.14);foam.visible=foamS>.01;foam.scale.setScalar(Math.max(foamS,.001));
  swirlS+=((swirlOn?1:0)-swirlS)*(k||.14);swirl.visible=swirlS>.01;swirl.scale.setScalar(Math.max(swirlS,.001));
  ice.forEach((o,i)=>{const u=o.userData,dy=reducedMotion?0:dropY(o,i<iceN);o.visible=i<iceN;if(!o.visible)return;if(!reducedMotion)u.a+=.004;o.position.set(Math.cos(u.a)*u.r,u.y+(reducedMotion?0:Math.sin(t*1.2+u.p)*.05)+dy,Math.sin(u.a)*u.r);o.rotation.x=reducedMotion?u.p:t*.3+u.p;o.rotation.y=reducedMotion?u.p:t*.4});
  pearls.forEach(o=>{const u=o.userData;if(u.by===undefined)u.by=o.position.y;const dy=reducedMotion?0:dropY(o,pearlN>0);o.visible=pearlN>0;if(o.visible)o.position.y=u.by+dy});
  bits.forEach((o,i)=>{const u=o.userData,dy=reducedMotion?0:dropY(o,i<bitsN);o.visible=i<bitsN;if(!o.visible)return;o.material.color.copy(col.p).offsetHSL(0,0,(i%3-1)*.05);o.material.emissive.copy(col.p).multiplyScalar(.1);o.position.set(Math.cos(u.a)*u.r,u.y+(reducedMotion?0:Math.sin(t+u.p)*.04)+dy,Math.sin(u.a)*u.r);o.rotation.set(reducedMotion?u.p:t*.2+u.p,reducedMotion?0:t*.3,0)});
  if(bub.visible&&!reducedMotion){const bq=bubG.attributes.position;for(let i=0;i<40;i++){let y=bq.getY(i)+.008+(i%5)*.001;if(y>.7)y=-1.35;bq.setY(i,y)}bq.needsUpdate=true;}
  for(const k2 in G){const g=G[k2],on=garn===k2;if(on)g.visible=true;g.userData.s+=((on?1:0)-g.userData.s)*(k||.12);g.scale.setScalar(Math.max(g.userData.s,.001));if(!on&&g.userData.s<.02)g.visible=false;if(k2==='flag'&&g.visible&&!reducedMotion){const f=g.userData.f,pa=f.geometry.attributes.position,b=f.userData.b;for(let j=0;j<pa.count;j++){const x0=b[j*3]+.35;pa.setZ(j,b[j*3+2]+Math.sin(x0*9-t*6)*.1*x0);pa.setY(j,b[j*3+1]+Math.sin(x0*7-t*5)*.02*x0)}pa.needsUpdate=true;f.geometry.computeVertexNormals()}}
  straw.rotation.z=-.1+(reducedMotion?0:Math.sin(t*1.5)*.015);if(glit.visible&&!reducedMotion)glit.rotation.y=t*.3;
  if(splashActive){let any=false;const sq=spGg.attributes.position;for(let i=0;i<SN;i++){const v=spv[i];if(v[3]>0){any=true;v[1]-=.006;v[3]-=.02;sq.setXYZ(i,sq.getX(i)+v[0],sq.getY(i)+v[1],sq.getZ(i)+v[2]);if(v[3]<=0)sq.setXYZ(i,999,0,0)}}sq.needsUpdate=true;if(!any){splashActive=false;splashPts.visible=false}}
  if(glit.visible)glit.material.opacity=reducedMotion?.75:.5+.4*Math.sin(t*3);
  slices.forEach((o,i)=>{o.visible=i<bitsN*.4;if(o.visible)o.material.color.copy(col.p).lerp(tmpc.set(1,1,1),.04)});
  if(!reducedMotion){dust.rotation.y=t*.04;dust.position.y=Math.sin(t*.3)*.15}
  if(confettiActive){let any=false;const q=cG.attributes.position;for(let i=0;i<CN;i++){const v=cv[i];if(v[3]>0){any=true;v[1]-=.004;v[3]-=.008;q.setXYZ(i,q.getX(i)+v[0],q.getY(i)+v[1],q.getZ(i)+v[2]);if(v[3]<=0)q.setXYZ(i,999,0,0)}}q.needsUpdate=true;if(!any){confettiActive=false;conf.visible=false}}
  rim.position.x=-4+(reducedMotion?0:Math.sin(t*.7)*2);
  if(ok)ren.render(scene,cam);
}
scheduleFrame();


return {
  webgl:ok,
  setReducedMotion(val){reducedMotion=Boolean(val);if(reducedMotion){mx=0;my=0}requestRender()},
  snapshot(){
    if(!ok)return null;
    const prevSize=new THREE.Vector2();
    ren.getSize(prevSize);
    const prevPR=ren.getPixelRatio();
    const prevAspect=cam.aspect;
    const prevPos=cam.position.clone();
    try{
      ren.setPixelRatio(1);
      ren.setSize(900,900,false);
      cam.aspect=1;
      cam.position.set(D.position.x,D.position.y-.05,6.2);
      cam.updateProjectionMatrix();
      ren.render(scene,cam);
      return canvas.toDataURL('image/png');
    }catch{
      return null;
    }finally{
      ren.setPixelRatio(prevPR);
      ren.setSize(prevSize.x,prevSize.y,false);
      cam.aspect=prevAspect;
      cam.position.copy(prevPos);
      cam.updateProjectionMatrix();
      ren.render(scene,cam);
    }
  },
  start(){if(finishTimer!==null){clearTimeout(finishTimer);finishTimer=null}S.mode='quiz';S.ans=[];apply();liqFill=0;foamS=0;swirlS=0;bump=reducedMotion?0:.8;requestRender()},
  reset(){if(finishTimer!==null){clearTimeout(finishTimer);finishTimer=null}S.mode='quiz';S.ans=[];apply();liqFill=0;foamS=0;swirlS=0;requestRender()},
  setAnswers(a){S.ans=a.slice()},
  apply(){apply();requestRender()},
  launch(qi,ai,cb){launch(qi,ai,cb)},
  back(a){S.ans=a.slice();apply();requestRender()},
  finish(){S.mode='result';if(!reducedMotion)burst();requestRender()},
  dispose(){
    disposed=true;
    if(raf!==null){cancelAnimationFrame(raf);raf=null}
    if(finishTimer!==null)clearTimeout(finishTimer);
    window.removeEventListener('resize',resize);
    window.removeEventListener('pointermove',onMove);
    document.removeEventListener('visibilitychange',onVisibility);
    canvas.removeEventListener('webglcontextlost',onContextLost);
    scene.traverse(o=>{
      if(o instanceof THREE.Mesh || o instanceof THREE.Sprite || o instanceof THREE.Points){
        o.geometry?.dispose();
        const materials=Array.isArray(o.material)?o.material:[o.material];
        materials.forEach(m=>{m.map?.dispose();m.bumpMap?.dispose();m.roughnessMap?.dispose();m.dispose()});
      }
    });
    scene.environment?.dispose?.();
    if(ok)ren.dispose()
  }
}
}
