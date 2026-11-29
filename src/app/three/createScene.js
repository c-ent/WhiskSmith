import * as THREE from 'three'
import { Q } from '../data.js'
import { createIngredientTexture } from './ingredientIcons.js'

// Imperative Three.js scene. React talks to it through the returned API.
export function createScene(canvas, options = {}){
const S={mode:'intro',i:0,ans:[]};
let raf, reducedMotion = Boolean(options.reducedMotion);
/* ---------- THREE ---------- */
let ok=true,ren;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);
try{ren=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2))}catch{ok=false;canvas.style.display='none'}
	if(!ok)return {webgl:false,setReducedMotion(){},snapshot(){return null},start(){},reset(){},setAnswers(){},apply(){},launch(_qi,_ai,cb){cb?.()},back(){},finish(){},dispose(){}};
scene.add(new THREE.AmbientLight(0xffffff,.34));
const key=new THREE.DirectionalLight(0xfff0d0,1.15);key.position.set(3,5,6);scene.add(key);
const rim=new THREE.PointLight(0xf5d6a7,1.5,20);rim.position.set(-4,2,-3);scene.add(rim);

if(ok){ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.9;
 const pm=new THREE.PMREMGenerator(ren),E=new THREE.Scene();E.background=new THREE.Color(0x211915);
 [[0xffffff,6,[0,6,3],[8,.2,3]],[0xfff1d6,4,[6,1,2],[.2,6,4]],[0xe8d5c4,3,[-6,1,1],[.2,5,4]],[0xffffff,2,[0,-4,5],[6,.2,2]]].forEach(([c,i,p,s])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...s),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(...p);E.add(m)});
 scene.environment=pm.fromScene(E,.04).texture;pm.dispose();E.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();o.material.dispose()}})}
const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.6,'#fff');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})();
const NT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(10,6);return t})();
const D=new THREE.Group();scene.add(D);
const R=y=>.8+(y+1.6)/3.2*.22,RI=y=>R(y)-.05,V=(x,y)=>new THREE.Vector2(x,y);
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
/* glass: thick-walled lathe */
const gp=[V(0,-1.68),V(R(-1.6)-.06,-1.68),V(R(-1.6),-1.6)];
for(let i=0;i<=40;i++){const y=-1.6+3.2*i/40;gp.push(V(R(y),y))}
gp.push(V(R(1.6)-.025,1.63),V(RI(1.6),1.6));
for(let i=40;i>=0;i--){const y=-1.45+3.05*i/40;gp.push(V(RI(y),y))}
gp.push(V(0,-1.45));
const glass=new THREE.Mesh(new THREE.LatheGeometry(gp,160),new THREE.MeshPhysicalMaterial({color:0xeaf6ee,roughness:.04,transparent:true,opacity:.14,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.2,side:THREE.DoubleSide,depthWrite:false}));glass.renderOrder=3;D.add(glass);
const dm=new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.38,roughness:0,clearcoat:1,envMapIntensity:2.2,depthWrite:false});
const drops=new THREE.Group();D.add(drops);
for(let i=0;i<160;i++){const y=-1.3+Math.random()*2.6,a=Math.random()*6.283,r=.012+Math.random()*.02,m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),dm);m.scale.set(r,r*(Math.random()<.25?3.5:1),r);m.position.set(Math.cos(a)*(R(y)+.004),y,Math.sin(a)*(R(y)+.004));m.renderOrder=4;drops.add(m)}
const shc=document.createElement('canvas');shc.width=shc.height=64;{const x=shc.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#000c');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,64,64)}
const shd=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shc),transparent:true,depthWrite:false}));shd.rotation.x=-Math.PI/2;shd.position.y=-1.605;D.add(shd);
const rgM=new THREE.MeshPhysicalMaterial({color:0xeaf6ee,transparent:true,opacity:.45,roughness:.1,clearcoat:1,envMapIntensity:1.5,depthWrite:false});
[[1.6,R(1.6)+.012,.035],[-1.55,R(-1.55)+.006,.03],[-1.3,R(-1.3)+.004,.014],[-1.1,R(-1.1)+.004,.014]].forEach(([y,r,tb])=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,tb,16,160),rgM);t.rotation.x=Math.PI/2;t.position.y=y;t.renderOrder=4;D.add(t)});
/* liquid: one smooth body, layers blended in vertex colors */
const LY0=-1.44,LY1=.74,LN=96,lp=[V(0,LY0)];
for(let i=0;i<=LN;i++){const y=LY0+(LY1-LY0)*i/LN;lp.push(V(RI(y)-.012,y))}
lp.push(V(RI(LY1)*.6,LY1+.01),V(0,LY1+.02));
const lg=new THREE.LatheGeometry(lp,128);
lg.setAttribute('color',new THREE.BufferAttribute(new Float32Array(lg.attributes.position.count*3),3));
const liq=new THREE.Mesh(lg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.38,transparent:true,opacity:.82,depthWrite:false,clearcoat:.4,envMapIntensity:.22}));liq.renderOrder=1;D.add(liq);
const tmpc=new THREE.Color(),dw={v:1},MILK=new THREE.Color(0xf6f0e2);
function paint(){const P=lg.attributes.position,C=lg.attributes.color;
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(z,x),w=Math.sin(a*3)*.09+Math.sin(a*7)*.04;
  const n1=Math.sin(a*2+y*3.1)*.5+Math.sin(a*5-y*4.3)*.3+Math.sin(a*9+y*7+1)*.2,vn=sm(.15,.75,Math.sin(a*3+y*5.5+n1*2)),ww=w+n1*.12;
  tmpc.copy(col.p).lerp(MILK,sm(-.95+ww,-.7+ww,y));
  tmpc.lerp(col.p,vn*(1-sm(-.55,-.1,y))*.85*sm(-.85,-.6,y));
  tmpc.lerp(col.m,sm(-.25+ww,.05+ww,y));
  const L=.3+.5*(.5+.5*Math.sin(a*5+1.3))*(.5+.5*Math.sin(a*11+2));
  tmpc.lerp(col.d,sm(LY1-L-.05,LY1-L+.03,y)*dw.v*.9);C.setXYZ(i,tmpc.r,tmpc.g,tmpc.b)}C.needsUpdate=true}
/* foam: bumpy dome */
const nf=(x,z)=>.04*Math.sin(x*9)*Math.cos(z*9)+.02*Math.sin(x*21+z*17)+.012*Math.sin(x*43+z*37);
const fp=[V(0,.7),V(RI(.7)-.005,.7)];
for(let i=1;i<=10;i++){const y=.7+.42*i/10;fp.push(V(RI(y)-.005,y))}
for(let j=1;j<=40;j++){const an=j/40*Math.PI/2;fp.push(V(RI(1.12)*Math.cos(an),1.12+.3*Math.sin(an)))}
const fg=new THREE.LatheGeometry(fp,160),fq=fg.attributes.position;
for(let i=0;i<fq.count;i++){const y=fq.getY(i);if(y>1.1)fq.setY(i,y+nf(fq.getX(i),fq.getZ(i))*Math.min(1,(y-1.1)/.15))}
fg.computeVertexNormals();
const mFoam=new THREE.MeshStandardMaterial({color:0xd9efc0,roughness:.85,envMapIntensity:.5,bumpMap:NT,bumpScale:1.2});
const foam=new THREE.Mesh(fg,mFoam);D.add(foam);
const sp=new Float32Array(170*3),Rt=RI(1.12)-.03;
for(let i=0;i<170;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*Rt,x=Math.cos(a)*r,z=Math.sin(a)*r;sp.set([x,1.12+.3*Math.sqrt(1-(r/RI(1.12))**2)+nf(x,z)+.015,z],i*3)}
const spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.BufferAttribute(sp,3));
const spM=new THREE.PointsMaterial({size:.09,color:0x3d6a2a,map:dot,alphaTest:.05});const spice=new THREE.Points(spG,spM);D.add(spice);
const hp=[];for(let i=0;i<=100;i++){const t=i/100,a=t*Math.PI*7,r=.3*(1-t)**.8+.04;hp.push(new THREE.Vector3(Math.cos(a)*r,1.38+t*.62,Math.sin(a)*r))}
const swirl=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp),500,.085,24),mFoam);D.add(swirl);
const crM=new THREE.MeshStandardMaterial({color:0xc79a62,roughness:.8});
const crumbs=new THREE.Group();D.add(crumbs);
for(let i=0;i<16;i++){const a=Math.random()*6.28,r=.25+Math.random()*(RI(1.12)-.4),x=Math.cos(a)*r,z=Math.sin(a)*r,m=new THREE.Mesh(rc(.07+Math.random()*.06),crM);m.position.set(x,1.12+.3*Math.sqrt(1-(r/RI(1.12))**2)+nf(x,z)+.03,z);m.rotation.set(Math.random()*3,Math.random()*3,0);crumbs.add(m)}
const gl=new Float32Array(90);for(let i=0;i<30;i++){const a=Math.random()*6.28,r=.2+Math.random()*1.1;gl.set([Math.cos(a)*r,1.5+Math.random()*1.1,Math.sin(a)*r],i*3)}
const glG=new THREE.BufferGeometry();glG.setAttribute('position',new THREE.BufferAttribute(gl,3));
const glit=new THREE.Points(glG,new THREE.PointsMaterial({size:.08,color:0xfff1b8,map:dot,alphaTest:.05,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));D.add(glit);
const bits=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(rc(.24+Math.random()*.12),new THREE.MeshPhysicalMaterial({roughness:.35,clearcoat:.8,envMapIntensity:.4}));m.userData={a:Math.random()*6.28,r:.1+Math.random()*.5,y:-1.35+Math.random()*1.1,p:Math.random()*6};D.add(m);bits.push(m)}
const stc=document.createElement('canvas');stc.width=stc.height=128;{const x=stc.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(64,64,62,0,6.3);x.fill();x.fillStyle='#ececec';x.beginPath();x.arc(64,64,52,0,6.3);x.fill();x.strokeStyle='#fffc';x.lineWidth=3;for(let i=0;i<10;i++){x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(i*.628)*48,64+Math.sin(i*.628)*48);x.stroke()}x.fillStyle='#9a9a9a';for(let i=0;i<14;i++){x.beginPath();x.arc(64+Math.cos(i*1.9)*30,64+Math.sin(i*1.9)*30,2.5,0,6.3);x.fill()}}
const stT=new THREE.CanvasTexture(stc),slices=[];stT.colorSpace=THREE.SRGBColorSpace;
for(let i=0;i<9;i++){const y=-1.25+Math.random()*1.4,a=i/9*6.283+Math.random()*.5,rr=RI(y)-.03,m=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({map:stT,side:THREE.DoubleSide,transparent:true,toneMapped:false}));m.position.set(Math.cos(a)*rr,y,Math.sin(a)*rr);m.rotation.set(0,Math.PI/2-a,Math.random()*6);m.renderOrder=2;D.add(m);slices.push(m)}
const strawG=new THREE.LatheGeometry([[0,-.26],[.07,-.22],[.15,-.1],[.2,.06],[.19,.17],[.1,.24],[0,.25]].map(([a,b])=>V(a,b)),24),blueG=new THREE.SphereGeometry(.17,32,20),lemG=new THREE.CylinderGeometry(.26,.26,.05,48),mangoG=rc(.3);
const sdc=document.createElement('canvas');sdc.width=sdc.height=128;{const x=sdc.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#ffe3a0';for(let i=0;i<40;i++){x.beginPath();x.ellipse(Math.random()*128,Math.random()*128,2,4,0,0,6.3);x.fill()}}
const seedT=new THREE.CanvasTexture(sdc);seedT.colorSpace=THREE.SRGBColorSpace;let lemT=null;
function setBits(k){if(k==3&&!lemT){lemT=new THREE.CanvasTexture(lc);lemT.colorSpace=THREE.SRGBColorSpace}const gs=[strawG,mangoG,blueG,lemG],ms=[seedT,null,null,lemT];bits.forEach(m=>{m.geometry=gs[k];m.material.map=ms[k];m.material.needsUpdate=true})}
setBits(0);
const bb=new Float32Array(120);for(let i=0;i<40;i++){const a=Math.random()*6.28,r=Math.random()*.7;bb.set([Math.cos(a)*r,-1.35+Math.random()*2,Math.sin(a)*r],i*3)}
const bubG=new THREE.BufferGeometry();bubG.setAttribute('position',new THREE.BufferAttribute(bb,3));const bub=new THREE.Points(bubG,new THREE.PointsMaterial({size:.07,color:0xffffff,map:dot,alphaTest:.05,transparent:true,opacity:.55,depthWrite:false}));D.add(bub);
/* ice + pearls */
function rc(s){const g=new THREE.BoxGeometry(s,s,s,12,12,12),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.lerp(v.clone().normalize().multiplyScalar(s*.62),.45);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
const ice=[],pearls=[];
const iceM=new THREE.MeshPhysicalMaterial({color:0xeaf8ff,transparent:true,opacity:.48,emissive:0x162836,roughness:.05,clearcoat:1,envMapIntensity:1.1,depthWrite:false});
for(let i=0;i<14;i++){const m=new THREE.Mesh(rc(.34+Math.random()*.16),iceM);m.renderOrder=2;m.userData={a:Math.random()*6.28,r:Math.random()*.45,y:-.5+Math.random()*1.1,p:Math.random()*6};D.add(m);ice.push(m)}
const pM=new THREE.MeshPhysicalMaterial({color:0x1a1320,roughness:.25,clearcoat:1,envMapIntensity:1.2});
for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.1,48,32),pM);const a=Math.random()*6.28,r=Math.random()*.55;m.position.set(Math.cos(a)*r,-1.35+Math.random()*.4,Math.sin(a)*r);D.add(m);pearls.push(m)}
/* striped straw */
const sc=document.createElement('canvas');sc.width=16;sc.height=128;const sx=sc.getContext('2d');
const stx=new THREE.CanvasTexture(sc);stx.colorSpace=THREE.SRGBColorSpace;stx.wrapS=stx.wrapT=THREE.RepeatWrapping;stx.repeat.set(1,5);
function setStraw(a,b){sx.fillStyle=a;sx.fillRect(0,0,16,128);sx.fillStyle=b;for(let i=-16;i<128;i+=32){sx.beginPath();sx.moveTo(0,i);sx.lineTo(16,i+10);sx.lineTo(16,i+26);sx.lineTo(0,i+16);sx.fill()}stx.needsUpdate=true}
setStraw('#fff','#d83a3a');
const straw=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,3.4,20),new THREE.MeshStandardMaterial({map:stx,roughness:.35}));straw.position.set(.1,.5,0);straw.rotation.z=-.1;D.add(straw);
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
/* base mound: warm roasted cocoa/stone plinth, top at y=0 */
const mg=new THREE.SphereGeometry(2.7,128,72),mp=mg.attributes.position,mcol=new Float32Array(mp.count*3);let tp=-9;
const nz=(x,y,z)=>Math.sin(x*3.1+y*1.7)*Math.cos(z*2.9-y)+.5*Math.sin(x*7.3+z*5.1)+.06*Math.sin(x*15+z*13+y*9);
for(let i=0;i<mp.count;i++){let x=mp.getX(i),y=mp.getY(i),z=mp.getZ(i);const k=1+.035*nz(x,y,z);x*=1.15*k;z*=1.15*k;y=(y>0?y*.85:y*.4)*k;mp.setXYZ(i,x,y,z);tp=Math.max(tp,y)}
const grain=[];
for(let i=0;i<mp.count;i++){const y=mp.getY(i)-tp;mp.setY(i,y);const sh=.5+.5*nz(mp.getX(i)*.7,y,mp.getZ(i)*.7);mcol.set([.16+.08*sh,.11+.06*sh,.09+.05*sh],i*3);if(y>-1.1&&Math.random()<.06)grain.push(mp.getX(i)+(Math.random()-.5)*.08,y+.02,mp.getZ(i)+(Math.random()-.5)*.08)}
mg.setAttribute('color',new THREE.BufferAttribute(mcol,3));mg.computeVertexNormals();
const mound=new THREE.Mesh(mg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.25}));mound.position.y=-1.62;D.add(mound);

const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(grain,3));
mound.add(new THREE.Points(gg,new THREE.PointsMaterial({size:.04,color:0xe8c49a,map:dot,alphaTest:.05,transparent:true,opacity:.65})));
const nI=0,im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0x7a5943,roughness:1}),nI),o3=new THREE.Object3D();
for(let i=0;i<nI;i++){const s=.012+Math.random()*.035;o3.position.set(grain[i*3],grain[i*3+1],grain[i*3+2]);o3.scale.set(s,s*.7,s);o3.rotation.set(Math.random()*3,Math.random()*3,0);o3.updateMatrix();im.setMatrixAt(i,o3.matrix)}
mound.add(im);
/* dust */
const N=900,dp=new Float32Array(N*3);for(let i=0;i<N*3;i++)dp[i]=(Math.random()-.5)*14;
const dG=new THREE.BufferGeometry();dG.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dust=new THREE.Points(dG,new THREE.PointsMaterial({size:.07,map:dot,alphaTest:.02,color:0xf3ead6,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
/* confetti */
const CN=160,cp=new Float32Array(CN*3).fill(999),cc=new Float32Array(CN*3),cv=[],pal=[0xf3ead6,0xb7e08a,0xe0607e,0xf6a93b,0xffd1dc].map(h=>new THREE.Color(h));
for(let i=0;i<CN;i++){const c=pal[i%5];cc.set([c.r,c.g,c.b],i*3);cv.push([0,0,0,0])}
const cG=new THREE.BufferGeometry();cG.setAttribute('position',new THREE.BufferAttribute(cp,3));cG.setAttribute('color',new THREE.BufferAttribute(cc,3));
const conf=new THREE.Points(cG,new THREE.PointsMaterial({size:.16,map:dot,alphaTest:.05,vertexColors:true}));scene.add(conf);
function burst(){for(let i=0;i<CN;i++){const a=Math.random()*6.28,s=.04+Math.random()*.1;cp.set([D.position.x,D.position.y+1.5,0],i*3);cv[i]=[Math.cos(a)*s,.06+Math.random()*.12,Math.sin(a)*s*.6,1]}}
/* ingredient medallions */
const TC={},tx=e=>TC[e]||(TC[e]=createIngredientTexture(THREE,e));
const INTRO=['🫐','🍓','🌿','🍋','🥭','🍵','☕','🍦','✨','🥤'];
const EM=[['🍵','☕','🫖','🧋'],['🍓','🥭','🫐','🍋'],['🍮','🍯','🟤','🍇'],['🧀','🌸','🍫','🍃'],['🪵','🌱','🍫','🧂'],['🚩','🍋','🌿','🫐'],['🧊','⚫','❄️','💎'],['🍦','☁️','🍪','🍯'],['🫧','✨','🌸','🪩'],['🥤','🎋','🍓','🌟']];
const medGlassGeo=new THREE.CylinderGeometry(.48,.48,.04,48);medGlassGeo.rotateX(Math.PI/2);
const medRimGeo=new THREE.TorusGeometry(.485,.015,12,48);
const medFaceGeo=new THREE.CircleGeometry(.455,48);
function makeMedallion(symbol){
  const g=new THREE.Group();
  const glassM=new THREE.MeshPhysicalMaterial({color:0x2a1f1a,roughness:.2,metalness:.06,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.5,transparent:true,opacity:0,depthWrite:false});
  const rimM=new THREE.MeshPhysicalMaterial({color:0xe6cfa8,roughness:.25,metalness:.55,clearcoat:1,envMapIntensity:1.4,transparent:true,opacity:0,depthWrite:false});
  const faceM=new THREE.MeshStandardMaterial({map:tx(symbol),roughness:.32,metalness:.05,transparent:true,opacity:0,depthWrite:false});
  const disc=new THREE.Mesh(medGlassGeo,glassM);
  const rimRing=new THREE.Mesh(medRimGeo,rimM);
  const front=new THREE.Mesh(medFaceGeo,faceM);front.position.z=.024;
  const back=new THREE.Mesh(medFaceGeo,faceM);back.position.z=-.024;back.rotation.y=Math.PI;
  g.add(disc,rimRing,front,back);
  g.userData={
    opacity:0,
    setOpacity(a){this.opacity=a;glassM.opacity=a*.62;rimM.opacity=a*.72;faceM.opacity=a},
    setSymbol(sym){faceM.map=tx(sym);faceM.needsUpdate=true}
  };
  scene.add(g);
  return g;
}
const cards=INTRO.map((e,i)=>{const m=makeMedallion(e);m.rotation.z=(i%2?.16:-.16);return m});
function setCards(){cards.forEach((c,i)=>{if(S.ans[i]!==undefined)c.userData.setSymbol(EM[i][S.ans[i]])})}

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
  setCards();S.vis=S.ans.map(()=>1);
}
function resize(){const w=innerWidth,h=innerHeight;if(ok)ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.8?14:10.5;cam.updateProjectionMatrix()}
window.addEventListener('resize',resize);resize();
const onMove=e=>{if(reducedMotion){mx=0;my=0;return}mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};window.addEventListener('pointermove',onMove);
const onContextLost=e=>{e.preventDefault();cancelAnimationFrame(raf);options.onContextLost?.()};canvas.addEventListener('webglcontextlost',onContextLost);
const clock=new THREE.Clock();let spin=0,scv=.9,wob=0,finishTimer=null;
function dropY(o,vis){const u=o.userData;if(vis&&!o.visible){u.off=1.8+Math.random();u.vel=0}o.visible=vis;if(u.off>0||u.vel){u.vel-=.012;u.off+=u.vel;if(u.off<0){u.off=0;u.vel=Math.abs(u.vel)>.012?-u.vel*.4:0}}return u.off||0}
const flies=[],SN=80,spp=new Float32Array(SN*3).fill(999),spv=[];for(let i=0;i<SN;i++)spv.push([0,0,0,0]);
const spGg=new THREE.BufferGeometry();spGg.setAttribute('position',new THREE.BufferAttribute(spp,3));
const spPM=new THREE.PointsMaterial({size:.14,map:dot,alphaTest:.05,transparent:true,color:0xffffff});scene.add(new THREE.Points(spGg,spPM));
function splash(c){spPM.color.set(c);const ty=D.position.y+1.5*scv;for(let i=0;i<SN;i++){const a=Math.random()*6.283,s=.02+Math.random()*.05;spp.set([D.position.x+Math.cos(a)*.3,ty,Math.sin(a)*.15],i*3);spv[i]=[Math.cos(a)*s,.05+Math.random()*.07,Math.sin(a)*s*.5,1]}}
function colorFor(qi,ai){const v=Q[qi][1][ai][2];if(typeof v==='number')return v;if(Array.isArray(v)&&v[1]!==null&&typeof v[1]!=='boolean')return v[1];return qi===5?0xf5e9a0:0xcfeaff}
function launch(qi,ai,cb){if(reducedMotion){cb?.();return}const s=makeMedallion(EM[qi][ai]);s.userData.setOpacity(.95);const side=Math.random()<.5?-1:1;flies.push({s,cb,qi,ai,t0:clock.getElapsedTime(),sx:side*cam.position.z*.344*cam.aspect*.9,sy:D.position.y+1.2})}
function frame(){
  raf=requestAnimationFrame(frame);const t=clock.getElapsedTime(),m=modes[S.mode],k=reducedMotion?1:null;
  D.position.y+=(m.y-D.position.y)*(k||.06);
  scv+=(m.s*(1+bump*.12)-scv)*(k||.12);const sw=reducedMotion?0:wob*Math.sin(t*18);D.scale.set(scv*(1-.04*sw),scv*(1+.06*sw),scv*(1-.04*sw));bump=reducedMotion?0:bump*.92;wob=reducedMotion?0:wob*.95;
  if(!reducedMotion)spin+=S.mode==='result'?.025:.006+bump*.2;
  D.rotation.y=reducedMotion?0.25:spin+mx*.6;D.rotation.x=reducedMotion?0:my*.12;D.position.x+=((reducedMotion?0:mx*.4)-D.position.x)*(k||.05);
  mound.scale.setScalar(mound.scale.x+(m.ms-mound.scale.x)*(k||.06));
  for(const c in col)col[c].lerp(tgt[c],k||.08);
  dw.v+=(dwT-dw.v)*(k||.05);paint();mFoam.color.copy(col.f);
  liqFill+=((liqOn?1:0)-liqFill)*(k||.12);liq.visible=liqFill>.01;liq.scale.set(1,Math.max(liqFill,.001),1);liq.position.y=LY0*(1-Math.max(liqFill,.001));
  foamS+=((foamOn?1:0)-foamS)*(k||.14);foam.visible=foamS>.01;foam.scale.setScalar(Math.max(foamS,.001));
  swirlS+=((swirlOn?1:0)-swirlS)*(k||.14);swirl.visible=swirlS>.01;swirl.scale.setScalar(Math.max(swirlS,.001));
  ice.forEach((o,i)=>{const u=o.userData,dy=reducedMotion?0:dropY(o,i<iceN);o.visible=i<iceN;if(!reducedMotion)u.a+=.004;o.position.set(Math.cos(u.a)*u.r,u.y+(reducedMotion?0:Math.sin(t*1.2+u.p)*.05)+dy,Math.sin(u.a)*u.r);o.rotation.x=reducedMotion?u.p:t*.3+u.p;o.rotation.y=reducedMotion?u.p:t*.4});
  pearls.forEach(o=>{const u=o.userData;if(u.by===undefined)u.by=o.position.y;const dy=reducedMotion?0:dropY(o,pearlN>0);o.visible=pearlN>0;o.position.y=u.by+dy});
  bits.forEach((o,i)=>{const u=o.userData,dy=reducedMotion?0:dropY(o,i<bitsN);o.visible=i<bitsN;o.material.color.copy(col.p).offsetHSL(0,0,(i%3-1)*.05);o.material.emissive.copy(col.p).multiplyScalar(.1);o.position.set(Math.cos(u.a)*u.r,u.y+(reducedMotion?0:Math.sin(t+u.p)*.04)+dy,Math.sin(u.a)*u.r);o.rotation.set(reducedMotion?u.p:t*.2+u.p,reducedMotion?0:t*.3,0)});
  if(!reducedMotion){const bq=bubG.attributes.position;for(let i=0;i<40;i++){let y=bq.getY(i)+.008+(i%5)*.001;if(y>.7)y=-1.35;bq.setY(i,y)}bq.needsUpdate=true;}
  for(const k2 in G){const g=G[k2],on=garn===k2;if(on)g.visible=true;g.userData.s+=((on?1:0)-g.userData.s)*(k||.12);g.scale.setScalar(Math.max(g.userData.s,.001));if(!on&&g.userData.s<.02)g.visible=false;if(k2==='flag'&&!reducedMotion){const f=g.userData.f,pa=f.geometry.attributes.position,b=f.userData.b;for(let j=0;j<pa.count;j++){const x0=b[j*3]+.35;pa.setZ(j,b[j*3+2]+Math.sin(x0*9-t*6)*.1*x0);pa.setY(j,b[j*3+1]+Math.sin(x0*7-t*5)*.02*x0)}pa.needsUpdate=true;f.geometry.computeVertexNormals()}}
  straw.rotation.z=-.1+(reducedMotion?0:Math.sin(t*1.5)*.015);if(!reducedMotion)glit.rotation.y=t*.3;
  for(let k=flies.length-1;k>=0;k--){const f=flies[k],p=(t-f.t0)/.8;if(p>=1){scene.remove(f.s);f.s.traverse(o=>{if(o instanceof THREE.Mesh){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose())}});flies.splice(k,1);f.cb();splash(colorFor(f.qi,f.ai));wob=1;bump=1;continue}const u=p*p*(3-2*p),ex=D.position.x,ey=D.position.y+1.6*scv,cx=(f.sx+ex)/2,cy=Math.max(f.sy,ey)+2.2,w=1-u;f.s.position.set(w*w*f.sx+2*w*u*cx+u*u*ex,w*w*f.sy+2*w*u*cy+u*u*ey,1.2);const sz=.95*(1-.7*u);f.s.scale.setScalar(sz);f.s.rotation.set(u*2.4,u*3.6,u*5*(f.sx>0?1:-1))}
  const sq=spGg.attributes.position;for(let i=0;i<SN;i++){const v=spv[i];if(v[3]>0){v[1]-=.006;v[3]-=.02;sq.setXYZ(i,sq.getX(i)+v[0],sq.getY(i)+v[1],sq.getZ(i)+v[2]);if(v[3]<=0)sq.setXYZ(i,999,0,0)}}sq.needsUpdate=true;glit.material.opacity=reducedMotion?.75:.5+.4*Math.sin(t*3);
  slices.forEach((o,i)=>{o.visible=i<bitsN*.4;o.material.color.copy(col.p).lerp(tmpc.set(1,1,1),.04)});
  const hw=cam.position.z*.344*cam.aspect,rx=Math.min(3.6,hw*.88);
  cards.forEach((c,i)=>{const a=(reducedMotion?0:t*.24)+i*(6.283/cards.length),want=S.mode==='intro'?(i<6?.92:0):(S.vis&&S.vis[i]?.88:0),cur=c.userData.opacity,next=cur+(want-cur)*(k||.08);c.userData.setOpacity(next);
    const Rr=S.mode==='intro'?1:1.34;if(S.mode==='intro'){const sd=i<3?-1:1,xs=[.42,.74,1.04][i%3];c.position.set(sd*xs*rx*1.05,D.position.y+1.0-xs*xs*1.85+(reducedMotion?0:Math.sin(t+i)*.1),-1.2);c.rotation.set(reducedMotion?0:Math.sin(t*.7+i)*.12,reducedMotion?(sd*-.22):Math.cos(t*.6+i)*.26-sd*.18,(i%2?.14:-.14))}else{c.position.set(Math.cos(a)*rx*Rr,D.position.y+Math.sin(a*1.3+i*.4)*1.15+.32,-2.2+Math.sin(a)*.95);c.rotation.set(reducedMotion?0:Math.sin(t*.5+i)*.15,reducedMotion?0:Math.sin(a)*.35,(i%2?.12:-.12))}
    const s=(S.mode==='intro'?1.35:.82)*(cam.aspect<.8?.58:1)*(S.mode==='intro'?1:1+Math.sin(a)*.1);c.scale.setScalar(s);c.visible=next>.01});
  if(!reducedMotion){const p=dG.attributes.position;for(let i=0;i<N;i++){let y=p.getY(i)+.006+Math.sin(t+i)*.0007;if(y>7)y=-7;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(t*.5+i)*.0015)}p.needsUpdate=true;}
  const q=cG.attributes.position;for(let i=0;i<CN;i++){const v=cv[i];if(v[3]>0){v[1]-=.004;v[3]-=.008;q.setXYZ(i,q.getX(i)+v[0],q.getY(i)+v[1],q.getZ(i)+v[2]);if(v[3]<=0)q.setXYZ(i,999,0,0)}}q.needsUpdate=true;
  rim.position.x=-4+(reducedMotion?0:Math.sin(t*.7)*2);
  if(ok)ren.render(scene,cam);
}
frame();


return {
  webgl:ok,
  setReducedMotion(val){reducedMotion=Boolean(val);if(reducedMotion){mx=0;my=0}},
  snapshot(){if(!ok)return null;try{ren.render(scene,cam);return canvas.toDataURL('image/png')}catch{return null}},
  start(){if(finishTimer!==null){clearTimeout(finishTimer);finishTimer=null}S.mode='quiz';S.ans=[];apply();liqFill=0;foamS=0;swirlS=0;bump=reducedMotion?0:.8},
  reset(){if(finishTimer!==null){clearTimeout(finishTimer);finishTimer=null}S.mode='quiz';S.ans=[];apply();liqFill=0;foamS=0;swirlS=0},
  setAnswers(a){S.ans=a.slice()},
  apply(){apply()},
  launch(qi,ai,cb){launch(qi,ai,cb)},
  back(a){S.ans=a.slice();apply()},
  finish(){S.mode='result';if(!reducedMotion){burst();finishTimer=setTimeout(burst,500)}},
  dispose(){
    cancelAnimationFrame(raf);
    if(finishTimer!==null)clearTimeout(finishTimer);
    window.removeEventListener('resize',resize);
    window.removeEventListener('pointermove',onMove);
    canvas.removeEventListener('webglcontextlost',onContextLost);
    scene.traverse(o=>{
      if(o instanceof THREE.Mesh || o instanceof THREE.Sprite || o instanceof THREE.Points){
        o.geometry?.dispose();
        const materials=Array.isArray(o.material)?o.material:[o.material];
        materials.forEach(m=>{m.map?.dispose();m.dispose()});
      }
    });
    Object.values(TC).forEach(t=>t.dispose());
    scene.environment?.dispose?.();
    if(ok)ren.dispose()
  }
}
}
