import * as THREE from 'three'
import { Q } from '../data.js'

// Imperative Three.js scene. React talks to it through the returned API.
export function createScene(canvas){
const S={mode:'intro',i:0,ans:[]};
let raf;
/* ---------- THREE ---------- */
let ok=true,ren;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,100);
try{ren=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2))}catch(e){ok=false;canvas.style.display='none'}
scene.add(new THREE.AmbientLight(0xffffff,.45));
const key=new THREE.DirectionalLight(0xfff0d0,1.1);key.position.set(3,5,6);scene.add(key);
const rim=new THREE.PointLight(0x9be07a,1.6,20);rim.position.set(-4,2,-3);scene.add(rim);

if(ok){ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.9;
 const pm=new THREE.PMREMGenerator(ren),E=new THREE.Scene();E.background=new THREE.Color(0x1d2c18);
 [[0xffffff,6,[0,6,3],[8,.2,3]],[0xfff1d6,4,[6,1,2],[.2,6,4]],[0xbfe8c0,3,[-6,1,1],[.2,5,4]],[0xffffff,2,[0,-4,5],[6,.2,2]]].forEach(([c,i,p,s])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(...s),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i)}));m.position.set(...p);E.add(m)});
 scene.environment=pm.fromScene(E,.04).texture}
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
for(let i=0;i<160;i++){const y=-1.3+Math.random()*2.6,a=Math.random()*6.283,r=.012+Math.random()*.02,m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),dm);m.scale.set(r,r*(Math.random()<.25?3.5:1),r);m.position.set(Math.cos(a)*(R(y)+.004),y,Math.sin(a)*(R(y)+.004));m.renderOrder=4;D.add(m)}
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
const liq=new THREE.Mesh(lg,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.4,transparent:true,opacity:.74,depthWrite:false,clearcoat:.4,envMapIntensity:.35}));liq.renderOrder=1;D.add(liq);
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
for(let i=0;i<16;i++){const a=Math.random()*6.28,r=.25+Math.random()*(RI(1.12)-.4),x=Math.cos(a)*r,z=Math.sin(a)*r,m=new THREE.Mesh(rc(.07+Math.random()*.06),crM);m.position.set(x,1.12+.3*Math.sqrt(1-(r/RI(1.12))**2)+nf(x,z)+.03,z);m.rotation.set(Math.random()*3,Math.random()*3,0);D.add(m)}
const gl=new Float32Array(90);for(let i=0;i<30;i++){const a=Math.random()*6.28,r=.2+Math.random()*1.1;gl.set([Math.cos(a)*r,1.5+Math.random()*1.1,Math.sin(a)*r],i*3)}
const glG=new THREE.BufferGeometry();glG.setAttribute('position',new THREE.BufferAttribute(gl,3));
const glit=new THREE.Points(glG,new THREE.PointsMaterial({size:.08,color:0xfff1b8,map:dot,alphaTest:.05,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));D.add(glit);
const bits=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(rc(.24+Math.random()*.12),new THREE.MeshPhysicalMaterial({roughness:.35,clearcoat:.8,envMapIntensity:.4}));m.userData={a:Math.random()*6.28,r:.1+Math.random()*.5,y:-1.35+Math.random()*1.1,p:Math.random()*6};D.add(m);bits.push(m)}
const stc=document.createElement('canvas');stc.width=stc.height=128;{const x=stc.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(64,64,62,0,6.3);x.fill();x.fillStyle='#ececec';x.beginPath();x.arc(64,64,52,0,6.3);x.fill();x.strokeStyle='#fffc';x.lineWidth=3;for(let i=0;i<10;i++){x.beginPath();x.moveTo(64,64);x.lineTo(64+Math.cos(i*.628)*48,64+Math.sin(i*.628)*48);x.stroke()}x.fillStyle='#9a9a9a';for(let i=0;i<14;i++){x.beginPath();x.arc(64+Math.cos(i*1.9)*30,64+Math.sin(i*1.9)*30,2.5,0,6.3);x.fill()}}
const stT=new THREE.CanvasTexture(stc),slices=[];
for(let i=0;i<9;i++){const y=-1.25+Math.random()*1.4,a=i/9*6.283+Math.random()*.5,rr=RI(y)-.03,m=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshBasicMaterial({map:stT,side:THREE.DoubleSide,transparent:true,toneMapped:false}));m.position.set(Math.cos(a)*rr,y,Math.sin(a)*rr);m.rotation.set(0,Math.PI/2-a,Math.random()*6);m.renderOrder=2;D.add(m);slices.push(m)}
const strawG=new THREE.LatheGeometry([[0,-.26],[.07,-.22],[.15,-.1],[.2,.06],[.19,.17],[.1,.24],[0,.25]].map(([a,b])=>V(a,b)),24),blueG=new THREE.SphereGeometry(.17,32,20),lemG=new THREE.CylinderGeometry(.26,.26,.05,48),mangoG=rc(.3);
const sdc=document.createElement('canvas');sdc.width=sdc.height=128;{const x=sdc.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#ffe3a0';for(let i=0;i<40;i++){x.beginPath();x.ellipse(Math.random()*128,Math.random()*128,2,4,0,0,6.3);x.fill()}}
const seedT=new THREE.CanvasTexture(sdc);let lemT=null;
function setBits(k){if(k==3&&!lemT)lemT=new THREE.CanvasTexture(lc);const gs=[strawG,mangoG,blueG,lemG],ms=[seedT,null,null,lemT];bits.forEach(m=>{m.geometry=gs[k];m.material.map=ms[k];m.material.needsUpdate=true})}
setBits(0);
const bb=new Float32Array(120);for(let i=0;i<40;i++){const a=Math.random()*6.28,r=Math.random()*.7;bb.set([Math.cos(a)*r,-1.35+Math.random()*2,Math.sin(a)*r],i*3)}
const bubG=new THREE.BufferGeometry();bubG.setAttribute('position',new THREE.BufferAttribute(bb,3));D.add(new THREE.Points(bubG,new THREE.PointsMaterial({size:.07,color:0xffffff,map:dot,alphaTest:.05,transparent:true,opacity:.55,depthWrite:false})));
/* ice + pearls */
function rc(s){const g=new THREE.BoxGeometry(s,s,s,12,12,12),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.lerp(v.clone().normalize().multiplyScalar(s*.62),.45);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
const ice=[],pearls=[];
const iceM=new THREE.MeshPhysicalMaterial({color:0xeaf8ff,transparent:true,opacity:.62,emissive:0x2a4a5c,roughness:.05,clearcoat:1,envMapIntensity:1.5,depthWrite:false});
for(let i=0;i<14;i++){const m=new THREE.Mesh(rc(.34+Math.random()*.16),iceM);m.renderOrder=2;m.userData={a:Math.random()*6.28,r:Math.random()*.45,y:-.5+Math.random()*1.1,p:Math.random()*6};D.add(m);ice.push(m)}
const pM=new THREE.MeshPhysicalMaterial({color:0x1a1320,roughness:.25,clearcoat:1,envMapIntensity:1.2});
for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.1,48,32),pM);const a=Math.random()*6.28,r=Math.random()*.55;m.position.set(Math.cos(a)*r,-1.35+Math.random()*.4,Math.sin(a)*r);D.add(m);pearls.push(m)}
/* striped straw */
const sc=document.createElement('canvas');sc.width=16;sc.height=128;const sx=sc.getContext('2d');sx.fillStyle='#fff';sx.fillRect(0,0,16,128);sx.fillStyle='#d83a3a';
for(let i=-16;i<128;i+=32){sx.beginPath();sx.moveTo(0,i);sx.lineTo(16,i+10);sx.lineTo(16,i+26);sx.lineTo(0,i+16);sx.fill()}
const stx=new THREE.CanvasTexture(sc);stx.wrapS=stx.wrapT=THREE.RepeatWrapping;stx.repeat.set(1,5);
const straw=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,3.4,20),new THREE.MeshStandardMaterial({map:stx,roughness:.35}));straw.position.set(.1,.5,0);straw.rotation.z=-.1;D.add(straw);
/* garnish */
const G={};
G.flag=new THREE.Group();{const fc=document.createElement('canvas');fc.width=256;fc.height=160;const x=fc.getContext('2d');
 x.fillStyle='#2f6fb5';x.fillRect(0,0,256,160);x.fillStyle='#fff';x.fillRect(0,64,256,32);x.fillStyle='#e8c24a';x.fillRect(0,56,256,8);x.fillRect(0,96,256,8);
 x.fillStyle='#fff';x.beginPath();x.arc(60,80,34,0,6.3);x.fill();x.fillStyle='#3f9a4a';x.beginPath();x.ellipse(60,80,22,12,-.6,0,6.3);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(42,92);x.lineTo(78,68);x.stroke();
 for(let i=0;i<256;i+=4){x.fillStyle='#0001';x.fillRect(i,0,1,160)}
 const p=new THREE.Mesh(new THREE.CylinderGeometry(.014,.018,1.3,16),new THREE.MeshStandardMaterial({color:0xe9e4d8,metalness:.6,roughness:.3}));p.position.y=.65;
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.04,24,16),new THREE.MeshStandardMaterial({color:0xe8c24a,metalness:.9,roughness:.2}));ball.position.y=1.32;
 const fg2=new THREE.PlaneGeometry(.7,.42,28,12),f=new THREE.Mesh(fg2,new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(fc),side:THREE.DoubleSide,roughness:.7}));f.position.set(.37,1.08,0);
 f.userData.b=fg2.attributes.position.array.slice();G.flag.add(p,ball,f);G.flag.position.set(-.3,1.3,0);G.flag.userData.f=f}
const lc=document.createElement('canvas');lc.width=lc.height=128;{const x=lc.getContext('2d');x.fillStyle='#f5d442';x.beginPath();x.arc(64,64,64,0,6.3);x.fill();x.fillStyle='#fff6c9';x.beginPath();x.arc(64,64,56,0,6.3);x.fill();x.fillStyle='#f7e26a';for(let i=0;i<8;i++){x.beginPath();x.moveTo(64,64);x.arc(64,64,50,i*.785+.05,i*.785+.74);x.fill()}}
G.lemon=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.1,64),[new THREE.MeshStandardMaterial({color:0xf5d442,roughness:.5}),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(lc)}),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(lc)})]);G.lemon.rotation.set(1.5708,0,.35);G.lemon.position.set(1.0,1.6,0);
G.mint=new THREE.Group();for(let i=0;i<10;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.22,32,16),new THREE.MeshStandardMaterial({color:0x3fa34d,roughness:.5}));l.scale.set(1,.25,.6);l.position.set(Math.cos(i*1.1)*.25,1.5+i*.05,Math.sin(i*1.1)*.25);l.rotation.set(.3,i,.2);G.mint.add(l)}
G.berry=new THREE.Group();[[0,0,0,.26],[.3,-.05,.12,.2],[-.22,-.02,.2,.18]].forEach(([x,y,z,r],i)=>{const b=new THREE.Mesh(new THREE.SphereGeometry(r,64,40),new THREE.MeshPhysicalMaterial({color:i?0x3b4fa8:0xc4163c,roughness:.3,clearcoat:1,envMapIntensity:.8}));b.position.set(x,y,z);const c=new THREE.Mesh(new THREE.ConeGeometry(r*.5,r*.35,8),new THREE.MeshStandardMaterial({color:0x2f7a35}));c.position.set(x,y+r*.95,z);G.berry.add(b,c)});G.berry.position.set(.55,1.65,.25);
for(const k in G){G[k].visible=false;G[k].userData.s=0;D.add(G[k])}
/* matcha mound: dense smooth mesh, top at y=0 */
const mg=new THREE.SphereGeometry(2.7,128,72),mp=mg.attributes.position,mcol=new Float32Array(mp.count*3);let tp=-9;
const nz=(x,y,z)=>Math.sin(x*3.1+y*1.7)*Math.cos(z*2.9-y)+.5*Math.sin(x*7.3+z*5.1)+.06*Math.sin(x*15+z*13+y*9);
for(let i=0;i<mp.count;i++){let x=mp.getX(i),y=mp.getY(i),z=mp.getZ(i);const k=1+.035*nz(x,y,z);x*=1.15*k;z*=1.15*k;y=(y>0?y*.85:y*.4)*k;mp.setXYZ(i,x,y,z);tp=Math.max(tp,y)}
const grain=[];
for(let i=0;i<mp.count;i++){const y=mp.getY(i)-tp;mp.setY(i,y);const sh=.5+.5*nz(mp.getX(i)*.7,y,mp.getZ(i)*.7);mcol.set([.1+.06*sh,.22+.1*sh,.06+.04*sh],i*3);if(y>-1.1&&Math.random()<.06)grain.push(mp.getX(i)+(Math.random()-.5)*.08,y+.02,mp.getZ(i)+(Math.random()-.5)*.08)}
mg.setAttribute('color',new THREE.BufferAttribute(mcol,3));mg.computeVertexNormals();
const mound=new THREE.Mesh(mg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.25}));mound.position.y=-1.62;D.add(mound);

const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(grain,3));
mound.add(new THREE.Points(gg,new THREE.PointsMaterial({size:.04,color:0xa5cf6a,map:dot,alphaTest:.05,transparent:true,opacity:.7})));
const nI=0,im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0x5f8f3a,roughness:1}),nI),o3=new THREE.Object3D();
for(let i=0;i<nI;i++){const s=.012+Math.random()*.035;o3.position.set(grain[i*3],grain[i*3+1],grain[i*3+2]);o3.scale.set(s,s*.7,s);o3.rotation.set(Math.random()*3,Math.random()*3,0);o3.updateMatrix();im.setMatrixAt(i,o3.matrix)}
mound.add(im);
/* dust */
const N=900,dp=new Float32Array(N*3);for(let i=0;i<N*3;i++)dp[i]=(Math.random()-.5)*14;
const dG=new THREE.BufferGeometry();dG.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dust=new THREE.Points(dG,new THREE.PointsMaterial({size:.07,map:dot,alphaTest:.02,color:0xbfe3a0,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(dust);
/* confetti */
const CN=160,cp=new Float32Array(CN*3).fill(999),cc=new Float32Array(CN*3),cv=[],pal=[0xf3ead6,0xb7e08a,0xe0607e,0xf6a93b,0xffd1dc].map(h=>new THREE.Color(h));
for(let i=0;i<CN;i++){const c=pal[i%5];cc.set([c.r,c.g,c.b],i*3);cv.push([0,0,0,0])}
const cG=new THREE.BufferGeometry();cG.setAttribute('position',new THREE.BufferAttribute(cp,3));cG.setAttribute('color',new THREE.BufferAttribute(cc,3));
const conf=new THREE.Points(cG,new THREE.PointsMaterial({size:.16,map:dot,alphaTest:.05,vertexColors:true}));scene.add(conf);
function burst(){for(let i=0;i<CN;i++){const a=Math.random()*6.28,s=.04+Math.random()*.1;cp.set([D.position.x,D.position.y+1.5,0],i*3);cv[i]=[Math.cos(a)*s,.06+Math.random()*.12,Math.sin(a)*s*.6,1]}}
/* ingredient cards */
function tex(e){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#f8f1de');g.addColorStop(1,'#e2d4b4');x.fillStyle=g;x.beginPath();x.moveTo(60,10);x.arcTo(246,10,246,246,56);x.arcTo(246,246,10,246,56);x.arcTo(10,246,10,10,56);x.arcTo(10,10,246,10,56);x.fill();x.strokeStyle='#fff9';x.lineWidth=3;x.stroke();
 const sh=(b,o)=>{x.shadowColor='#0007';x.shadowBlur=b;x.shadowOffsetY=o},nosh=()=>{x.shadowColor='transparent'},ball=(cx,cy,r,a,b)=>{const q=x.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.beginPath();x.arc(cx,cy,r,0,6.3);x.fill()},
 leaf=(cx,cy,rx,ry,rot,a,b)=>{x.save();x.translate(cx,cy);x.rotate(rot);const q=x.createLinearGradient(-rx,0,rx,0);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.beginPath();x.ellipse(0,0,rx,ry,0,0,6.3);x.fill();x.strokeStyle='#d8f5c0aa';x.lineWidth=2;x.beginPath();x.moveTo(-rx,0);x.lineTo(rx,0);for(let i=-2;i<=2;i++){x.moveTo(i*rx*.3,0);x.lineTo(i*rx*.3+rx*.2,ry*.7);x.moveTo(i*rx*.3,0);x.lineTo(i*rx*.3+rx*.2,-ry*.7)}x.stroke();x.restore()};
 const A={
 '🫐':()=>{[[92,160,38],[164,150,40],[128,98,44]].forEach(([cx,cy,r])=>{sh(14,8);ball(cx,cy,r,'#8fa0f0','#1e2a74');nosh();x.fillStyle='#0d1445aa';x.beginPath();x.arc(cx,cy-r*.45,r*.18,0,6.3);x.fill();x.strokeStyle='#ffffff55';x.lineWidth=2;x.beginPath();x.arc(cx,cy,r*.7,3.5,4.6);x.stroke()})},
 '🍓':()=>{sh(14,8);const q=x.createRadialGradient(100,110,10,128,130,90);q.addColorStop(0,'#ff7a8a');q.addColorStop(1,'#a80f2c');x.fillStyle=q;x.beginPath();x.moveTo(128,212);x.bezierCurveTo(58,172,50,102,84,84);x.bezierCurveTo(110,72,146,72,172,84);x.bezierCurveTo(206,102,198,172,128,212);x.fill();nosh();x.fillStyle='#ffe9a0';for(let i=0;i<18;i++){const a=i*2.4,r=14+(i%6)*7;x.beginPath();x.ellipse(128+Math.cos(a)*r*.9,140+Math.sin(a)*r*.8,2.6,4,0,0,6.3);x.fill()}x.fillStyle='#ffffff40';x.beginPath();x.ellipse(98,106,14,24,.5,0,6.3);x.fill();for(let i=0;i<6;i++)leaf(128+Math.cos(i*1.05)*22,82+Math.sin(i*1.05)*8,24,9,i*1.05,'#6cc46e','#1f7a33');x.strokeStyle='#2c7a35';x.lineWidth=6;x.beginPath();x.moveTo(128,80);x.lineTo(132,56);x.stroke()},
 '🌿':()=>{sh(12,6);x.strokeStyle='#2c7a35';x.lineWidth=5;x.beginPath();x.moveTo(128,220);x.lineTo(128,130);x.stroke();leaf(128,96,58,32,-1.2,'#6fcf78','#1f7a33');leaf(94,150,50,26,-2.5,'#5fbf6a','#237a35');leaf(162,150,50,26,.5,'#5fbf6a','#237a35')},
 '🍋':()=>{sh(14,8);ball(128,128,82,'#ffe066','#d9a800');nosh();x.fillStyle='#fff6cf';x.beginPath();x.arc(128,128,72,0,6.3);x.fill();for(let i=0;i<8;i++){const a=i*.785+.08,q=x.createRadialGradient(128,128,10,128,128,64);q.addColorStop(0,'#fff09a');q.addColorStop(1,'#f4c820');x.fillStyle=q;x.beginPath();x.moveTo(128,128);x.arc(128,128,63,a,a+.66);x.closePath();x.fill()}x.fillStyle='#fffbe0';for(let i=0;i<14;i++){x.beginPath();x.arc(128+Math.cos(i*.9)*(20+(i%4)*10),128+Math.sin(i*.9)*(20+(i%4)*10),2,0,6.3);x.fill()}},
 '🥭':()=>{sh(14,8);const cube=(cx,cy,s)=>{x.fillStyle='#ffd86b';x.beginPath();x.moveTo(cx,cy-s);x.lineTo(cx+s*.87,cy-s*.5);x.lineTo(cx,cy);x.lineTo(cx-s*.87,cy-s*.5);x.fill();x.fillStyle='#f7a41c';x.beginPath();x.moveTo(cx-s*.87,cy-s*.5);x.lineTo(cx,cy);x.lineTo(cx,cy+s);x.lineTo(cx-s*.87,cy+s*.5);x.fill();x.fillStyle='#d98310';x.beginPath();x.moveTo(cx+s*.87,cy-s*.5);x.lineTo(cx,cy);x.lineTo(cx,cy+s);x.lineTo(cx+s*.87,cy+s*.5);x.fill()};cube(128,96,46);cube(88,150,42);cube(168,150,44)},
 '🍵':()=>{sh(14,8);let q=x.createLinearGradient(0,120,0,200);q.addColorStop(0,'#5a6d4a');q.addColorStop(1,'#2e3b26');x.fillStyle=q;x.beginPath();x.moveTo(44,120);x.bezierCurveTo(48,205,208,205,212,120);x.closePath();x.fill();nosh();x.fillStyle='#7a9068';x.beginPath();x.ellipse(128,120,84,26,0,0,6.3);x.fill();q=x.createLinearGradient(0,100,0,140);q.addColorStop(0,'#b4de88');q.addColorStop(1,'#6fa84a');x.fillStyle=q;x.beginPath();x.ellipse(128,122,74,19,0,0,6.3);x.fill();x.strokeStyle='#e0f3c4';x.lineWidth=3;x.beginPath();x.ellipse(128,122,40,9,0,0.3,4.6);x.stroke()}};
 (A[e]||(()=>{sh(14,6);x.font='128px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,128,138)}))();return new THREE.CanvasTexture(c)}
const TC={},tx=e=>TC[e]||(TC[e]=tex(e)),INTRO=['🫐','🍓','🌿','🍋','🥭','🍵','🍵'];
const EM=[['🍵','🌿','🌾','☁️'],['🍓','🥭','🫐','🍋'],['🍮','🍯','🟤','🍇'],['🧀','🌸','🍫','🍃'],['🪵','🌱','🍫','🧂'],['🚩','🍋','🌿','🫐'],['🧊','⚫','❄️','💎']];
const cards=INTRO.map((e,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx(e),transparent:true,toneMapped:false}));s.material.rotation=(i%2?.2:-.2);scene.add(s);return s});
function setCards(){cards.forEach((c,i)=>{if(S.ans[i]!==undefined)c.material.map=tx(EM[i][S.ans[i]])})}

const col={p:new THREE.Color(0xe0607e),m:new THREE.Color(0x9ccf7c),f:new THREE.Color(0xd9efc0),d:new THREE.Color(0xe8a24a)};
const tgt={p:new THREE.Color(0xe0607e),m:new THREE.Color(0x9ccf7c),f:new THREE.Color(0xd9efc0),d:new THREE.Color(0xe8a24a)};
let iceN=7,bitsN=22,pearlN=0,garn=null,bump=0,mx=0,my=0,dwT=1;
const modes={intro:{y:1.15,s:.9,ms:1,co:1},quiz:{y:1.5,s:.68,ms:.7,co:.2},result:{y:1.45,s:.72,ms:.8,co:0}};
function apply(){
  if(S.mode==='intro')return;
  tgt.p.set(0xb7c99a);tgt.m.set(0xa9d18b);tgt.f.set(0xe7f0d6);dwT=0;bitsN=0;spice.visible=false;iceN=4;pearlN=0;garn=null;
  S.ans.forEach((a,qi)=>{const v=Q[qi][1][a][2];
    if(qi==0)tgt.m.set(v);if(qi==1)tgt.p.set(v);if(qi==2){tgt.d.set(v);dwT=1}
    if(qi==3)tgt.f.set(v);if(qi==4){spM.color.set(v);spice.visible=true}
    if(qi==1){bitsN=22;setBits(a)}if(qi==5)garn=v;if(qi==6){iceN=v[0];pearlN=v[1]}});setCards();S.vis=S.ans.map(()=>1);
}
function resize(){const w=innerWidth,h=innerHeight;if(ok)ren.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w/h<.8?14:10.5;cam.updateProjectionMatrix()}
window.addEventListener('resize',resize);resize();
const onMove=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;document.body.style.setProperty('--mx',(mx+.5)*100+'%');document.body.style.setProperty('--my',(my+.5)*100+'%')};window.addEventListener('pointermove',onMove);
const clock=new THREE.Clock();let spin=0,scv=.9,wob=0;
function dropY(o,vis){const u=o.userData;if(vis&&!o.visible){u.off=1.8+Math.random();u.vel=0}o.visible=vis;if(u.off>0||u.vel){u.vel-=.012;u.off+=u.vel;if(u.off<0){u.off=0;u.vel=Math.abs(u.vel)>.012?-u.vel*.4:0}}return u.off||0}
const flies=[],SN=80,spp=new Float32Array(SN*3).fill(999),spv=[];for(let i=0;i<SN;i++)spv.push([0,0,0,0]);
const spGg=new THREE.BufferGeometry();spGg.setAttribute('position',new THREE.BufferAttribute(spp,3));
const spPM=new THREE.PointsMaterial({size:.14,map:dot,alphaTest:.05,transparent:true,color:0xffffff});scene.add(new THREE.Points(spGg,spPM));
function splash(c){spPM.color.set(c);const ty=D.position.y+1.5*scv;for(let i=0;i<SN;i++){const a=Math.random()*6.283,s=.02+Math.random()*.05;spp.set([D.position.x+Math.cos(a)*.3,ty,Math.sin(a)*.15],i*3);spv[i]=[Math.cos(a)*s,.05+Math.random()*.07,Math.sin(a)*s*.5,1]}}
function colorFor(qi,ai){const v=Q[qi][1][ai][2];return typeof v==='number'?v:(qi===5?0xf5e9a0:0xcfeaff)}
function launch(qi,ai,cb){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx(EM[qi][ai]),transparent:true,toneMapped:false}));scene.add(s);const side=Math.random()<.5?-1:1;flies.push({s,cb,qi,ai,t0:clock.getElapsedTime(),sx:side*cam.position.z*.344*cam.aspect*.9,sy:D.position.y+1.2})}
function frame(){
  raf=requestAnimationFrame(frame);const t=clock.getElapsedTime(),m=modes[S.mode];
  D.position.y+=(m.y-D.position.y)*.06;
  scv+=(m.s*(1+bump*.12)-scv)*.12;const sw=wob*Math.sin(t*18);D.scale.set(scv*(1-.04*sw),scv*(1+.06*sw),scv*(1-.04*sw));bump*=.92;wob*=.95;
  spin+=S.mode==='result'?.025:.006+bump*.2;D.rotation.y=spin+mx*.6;D.rotation.x=my*.12;D.position.x+=(mx*.4-D.position.x)*.05;
  mound.scale.setScalar(mound.scale.x+(m.ms-mound.scale.x)*.06);
  for(const c in col)col[c].lerp(tgt[c],.08);
  dw.v+=(dwT-dw.v)*.05;paint();mFoam.color.copy(col.f);
  ice.forEach((o,i)=>{const u=o.userData,dy=dropY(o,i<iceN);u.a+=.004;o.position.set(Math.cos(u.a)*u.r,u.y+Math.sin(t*1.2+u.p)*.05+dy,Math.sin(u.a)*u.r);o.rotation.x=t*.3+u.p;o.rotation.y=t*.4});
  pearls.forEach(o=>{const u=o.userData;if(u.by===undefined)u.by=o.position.y;o.position.y=u.by+dropY(o,pearlN>0)});
  bits.forEach((o,i)=>{const u=o.userData,dy=dropY(o,i<bitsN);o.material.color.copy(col.p).offsetHSL(0,0,(i%3-1)*.05);o.material.emissive.copy(col.p).multiplyScalar(.3);o.position.set(Math.cos(u.a)*u.r,u.y+Math.sin(t+u.p)*.04+dy,Math.sin(u.a)*u.r);o.rotation.set(t*.2+u.p,t*.3,0)});
  const bq=bubG.attributes.position;for(let i=0;i<40;i++){let y=bq.getY(i)+.008+(i%5)*.001;if(y>.7)y=-1.35;bq.setY(i,y)}bq.needsUpdate=true;
  for(const k2 in G){const g=G[k2],on=garn===k2;if(on)g.visible=true;g.userData.s+=((on?1:0)-g.userData.s)*.12;g.scale.setScalar(Math.max(g.userData.s,.001));if(!on&&g.userData.s<.02)g.visible=false;if(k2==='flag'){const f=g.userData.f,pa=f.geometry.attributes.position,b=f.userData.b;for(let j=0;j<pa.count;j++){const x0=b[j*3]+.35;pa.setZ(j,b[j*3+2]+Math.sin(x0*9-t*6)*.1*x0);pa.setY(j,b[j*3+1]+Math.sin(x0*7-t*5)*.02*x0)}pa.needsUpdate=true;f.geometry.computeVertexNormals()}}
  straw.rotation.z=-.1+Math.sin(t*1.5)*.015;glit.rotation.y=t*.3;
  for(let k=flies.length-1;k>=0;k--){const f=flies[k],p=(t-f.t0)/.8;if(p>=1){scene.remove(f.s);flies.splice(k,1);f.cb();splash(colorFor(f.qi,f.ai));wob=1;bump=1;continue}const u=p*p*(3-2*p),ex=D.position.x,ey=D.position.y+1.6*scv,cx=(f.sx+ex)/2,cy=Math.max(f.sy,ey)+2.2,w=1-u;f.s.position.set(w*w*f.sx+2*w*u*cx+u*u*ex,w*w*f.sy+2*w*u*cy+u*u*ey,1.2);const sz=.95*(1-.7*u);f.s.scale.set(sz,sz,1);f.s.material.rotation=u*5*(f.sx>0?1:-1)}
  const sq=spGg.attributes.position;for(let i=0;i<SN;i++){const v=spv[i];if(v[3]>0){v[1]-=.006;v[3]-=.02;sq.setXYZ(i,sq.getX(i)+v[0],sq.getY(i)+v[1],sq.getZ(i)+v[2]);if(v[3]<=0)sq.setXYZ(i,999,0,0)}}sq.needsUpdate=true;glit.material.opacity=.5+.4*Math.sin(t*3);
  slices.forEach((o,i)=>{o.visible=i<bitsN*.4;o.material.color.copy(col.p).lerp(tmpc.set(1,1,1),.2)});
  const hw=cam.position.z*.344*cam.aspect,rx=Math.min(3.6,hw*.88);
  cards.forEach((c,i)=>{const a=t*.3+i*.898,want=S.mode==='intro'?(i<6?1:0):(S.vis&&S.vis[i]?.95:0);c.material.opacity+=(want-c.material.opacity)*.08;
    const Rr=S.mode==='intro'?1:1.3;if(S.mode==='intro'){const sd=i<3?-1:1,xs=[.4,.7,1][i%3];c.position.set(sd*xs*rx*1.05,D.position.y+1.0-xs*xs*1.9+Math.sin(t+i)*.1,-1.2)}else c.position.set(Math.cos(a)*rx*Rr,D.position.y+Math.sin(a*1.4)*1.2+.3,-2+Math.sin(a)*.9);
    const s=(S.mode==='intro'?1.7:.9)*(cam.aspect<.8?.55:1)*(S.mode==='intro'?1:1+Math.sin(a)*.12);c.scale.set(s,s,1);c.visible=c.material.opacity>.01});
  const p=dG.attributes.position;for(let i=0;i<N;i++){let y=p.getY(i)+.006+Math.sin(t+i)*.0007;if(y>7)y=-7;p.setY(i,y);p.setX(i,p.getX(i)+Math.sin(t*.5+i)*.0015)}p.needsUpdate=true;
  const q=cG.attributes.position;for(let i=0;i<CN;i++){const v=cv[i];if(v[3]>0){v[1]-=.004;v[3]-=.008;q.setXYZ(i,q.getX(i)+v[0],q.getY(i)+v[1],q.getZ(i)+v[2]);if(v[3]<=0)q.setXYZ(i,999,0,0)}}q.needsUpdate=true;
  rim.position.x=-4+Math.sin(t*.7)*2;
  if(ok)ren.render(scene,cam);
}
frame();


return {
  start(){S.mode='quiz';S.ans=[];apply();bump=.8},
  reset(){S.mode='quiz';S.ans=[];apply()},
  setAnswers(a){S.ans=a.slice()},
  apply(){apply()},
  launch(qi,ai,cb){launch(qi,ai,cb)},
  back(a){S.ans=a.slice();apply()},
  finish(){S.mode='result';burst();setTimeout(burst,500)},
  dispose(){cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',onMove);if(ok)ren.dispose()}
}
}
