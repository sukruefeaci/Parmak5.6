import * as T from './lib/three.js'
const W=1080,H=1920,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),S=new T.Scene(),C=new T.PerspectiveCamera(30,W/H,.1,200)
R.setPixelRatio(1);R.setSize(W,H);document.body.append(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),es=(t,a,b)=>{let k=cl((t-a)/(b-a));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k,V=(...a)=>new T.Vector3(...a)
// stüdyo yansıması
{const e=new T.Scene();e.background=new T.Color(0x0c0e12);const p=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}
p(10,4,0,9,5,0xfff1dc,7);p(3,10,-9,2,5,0xbfd6ff,4);p(9,9,10,1,1,0xffe6c8,3.2);p(14,2,0,-7,6,0x8899aa,1.2);p(9,9,2,4,13,0xfff4e4,2.2);p(4,12,7,2,11,0xffe9cc,2.4)
S.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture}
// fırçalanmış metal dokusu
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647
function firca(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#8a8a8a';g.fillRect(0,0,512,512);for(let i=0;i<2600;i++){const v=90+rnd()*110|0;g.fillStyle=`rgba(${v},${v},${v},.22)`;g.fillRect(rnd()*512-120,rnd()*512,60+rnd()*300,1)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.25,.25);t.anisotropy=8;return t}
const fr=firca(),metal=(color,r,o={})=>new T.MeshStandardMaterial({color,metalness:1,roughness:r,roughnessMap:fr,bumpMap:fr,bumpScale:.25,...o})
const nikel=metal(0xb9bec6,.62),nikelKoyu=metal(0x767c86,.8),pirinc=metal(0xd9a441,.62),pirincKoyu=metal(0x8f6726,.8),celik=metal(0xdfe6ee,.42),bakir=metal(0xd2653a,.5),yay=metal(0xcfd6de,.45),anahtarM=metal(0xd5d9de,.5)
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const ext=(s,d,b=.03)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:72})
const poly=a=>new T.Shape(a.map(p=>new T.Vector2(...p)))
const rr=(x,y,w,h,r)=>{const s=new T.Shape();s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,1.5*Math.PI);return s}
// --- anahtar profili (yerel x: -2.75 uç, 2.5 omuz)
const PX=[-2.2,-1.3,-.4,.5,1.4],HH=[.12,-.22,.02,-.36,-.08],UST=.24,KP=[[-2.78,-.62],[-2.42,HH[0]]]
PX.forEach((x,i)=>{KP.push([x-.11,HH[i]],[x+.11,HH[i]]);if(i<4)KP.push([x+.45,Math.min(UST,Math.max(HH[i],HH[i+1])+.2)])});KP.push([1.85,UST],[2.5,UST])
const prof=x=>{if(x<KP[0][0])return -9;for(let i=1;i<KP.length;i++)if(x<=KP[i][0]){const[a,b]=KP[i-1],[c,d]=KP[i];return c===a?d:mix(b,d,(x-a)/(c-a))}return UST}
function anahtar(){const g=new T.Group(),b=new T.Shape();b.moveTo(-2.78,-.62);KP.slice(1).forEach(p=>b.lineTo(...p));b.lineTo(2.5,.5);b.lineTo(2.85,.5);b.lineTo(2.85,-.95);b.lineTo(2.5,-.95);b.lineTo(2.5,-.74);b.lineTo(-2.6,-.74);add(g,ext(b,.16,.025),anahtarM,0,0,-.08)
add(g,new T.BoxGeometry(5,.07,.03),nikelKoyu,-.1,-.5,.108)
const s=new T.Shape();s.absellipse(4.35,-.22,1.62,1.42,0,Math.PI*2);const h=new T.Path();h.absellipse(5.15,-.22,.36,.36,0,Math.PI*2,true);s.holes.push(h);add(g,ext(s,.2,.06),anahtarM,0,0,-.1);const s2=new T.Shape();s2.absellipse(4.05,-.22,.72,.88,0,Math.PI*2);add(g,ext(s2,.02,.02),nikelKoyu,0,0,.15);return g}
// --- kesit kilit
const K=new T.Group();S.add(K);const X0=-3,X1=2.2,SW=.3
const ustGovde=()=>{const a=[[X0,1.02],[X0,3.4],[X1,3.4],[X1,1.02]];[...PX].reverse().forEach(x=>a.push([x+SW,1.02],[x+SW,3.12],[x-SW,3.12],[x-SW,1.02]));return poly(a)}
add(K,ext(ustGovde(),.3,.012),nikel,0,0,-.31);add(K,new T.BoxGeometry(X1-X0,2.38,1.1),nikelKoyu,(X0+X1)/2,2.21,-.87)
add(K,ext(poly([[X0,-1.75],[X0,-1.02],[X1,-1.02],[X1,-1.75]]),1.4,.012),nikel,0,0,-1.41)
const ustTapa=()=>{const a=[[X0,.3],[X0,.985],[PX[0]-SW,.985]];const o=[[X0,.3],[X0,.985]];PX.forEach(x=>o.push([x-SW,.985],[x-SW,.3001],[x+SW,.3001],[x+SW,.985]));o.push([X1+.12,.985],[X1+.12,.3]);return o}
{const o=ustTapa();let prev=X0;[...PX,null].forEach(x=>{const e=x===null?X1+.12:x-SW;add(K,ext(poly([[prev,.3],[prev,.985],[e,.985],[e,.3]]),.3,.01),pirinc,0,0,-.31);if(x!==null)prev=x+SW})}
add(K,ext(poly([[X0,-.985],[X0,-.8],[X1+.12,-.8],[X1+.12,-.985]]),.3,.01),pirinc,0,0,-.31)
{const g=new T.CylinderGeometry(.985,.985,X1-X0+.12,64,1,true,Math.PI/2,Math.PI);const o=add(K,g,pirincKoyu,(X0+X1+.12)/2,0,-.16);o.rotation.z=Math.PI/2;add(K,new T.BoxGeometry(X1-X0+.1,1.94,.04),pirincKoyu,(X0+X1+.12)/2,0,-.3)}
const pimG=L=>{const p=[[0,0],[.07,0],[.235,.17],[.24,.2],[.24,L-.03],[.215,L-.004],[0,L-.004]];return new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),40)}
const DL=.85,surG=new T.LatheGeometry([[0,.004],[.215,.004],[.24,.03],[.24,DL-.06],[.2,DL],[0,DL]].map(a=>new T.Vector2(...a)),40)
class Helis extends T.Curve{getPoint(t){const a=t*Math.PI*2*7;return V(Math.cos(a)*.17,t,Math.sin(a)*.17)}}
const pim=PX.map((x,i)=>{const L=1-HH[i];return{x,L,a:add(K,pimG(L),bakir,x,0,-.02),b:add(K,surG,celik,x,0,-.02),s:add(K,new T.TubeGeometry(new Helis,260,.028,8),yay,x,0,-.02)}})
const hiza=new T.Mesh(new T.PlaneGeometry(X1-X0,.035),new T.MeshBasicMaterial({color:0xffe2a0,transparent:true,toneMapped:false}));hiza.position.set((X0+X1)/2,1.002,.262);K.add(hiza)
const isik=new T.PointLight(0xffc873,0,6,1.6);isik.position.set(-.4,1,1.4);K.add(isik)
// ön kapak: açılırken kalkan yarım gövde
const kapak=new T.Group();K.add(kapak);add(kapak,ext(rr(X0,-1.75,X1-X0,5.15,.12),1.1,.05),nikel,0,0,.34);
const kA=anahtar();K.add(kA);const zemin=add(K,new T.PlaneGeometry(60,60),new T.MeshStandardMaterial({color:0x1b222c,roughness:.95,metalness:0}),0,0,-3.2)
// --- dış sahne: kapı
const D=new T.Group();S.add(D);const kapi=new T.Group();kapi.position.set(-9,0,0);D.add(kapi);const ic=new T.Group();ic.position.x=9;kapi.add(ic)
const wt=await new T.TextureLoader().loadAsync('wood_table_001.jpg');wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.colorSpace=T.SRGBColorSpace;wt.anisotropy=8;wt.center.set(.5,.5);wt.rotation=0;wt.repeat.set(.09,.09)
const ahsap=new T.MeshStandardMaterial({color:0xffffff,map:wt,bumpMap:wt,bumpScale:1.2,roughness:.6})
add(ic,ext(rr(-9,-16,12.6,32,.05),1,.06),ahsap,0,0,-1.07)
const plaka=rr(-1.75,-3.2,3.5,11.2,.5);add(ic,ext(plaka,.14,.06),pirinc,0,0,.05)
for(const y of[-2.6,7.4]){const v=add(ic,new T.CylinderGeometry(.22,.24,.12,32),pirincKoyu,0,y,.28);v.rotation.x=Math.PI/2;add(ic,new T.BoxGeometry(.34,.05,.03),nikelKoyu,0,y,.345).rotation.z=.6}
{const m=add(ic,new T.CylinderGeometry(.62,.7,.9,48),pirinc,0,5,.6);m.rotation.x=Math.PI/2;const c=new T.CatmullRomCurve3([V(0,5,1),V(0,5,1.45),V(-.5,5,1.75),V(-1.6,5.02,1.8),V(-3.4,4.95,1.78),V(-4.9,4.8,1.7)]);add(ic,new T.TubeGeometry(c,80,.36,24),pirinc);add(ic,new T.SphereGeometry(.36,32,20),pirinc,-4.9,4.8,1.7)}
{const h=add(ic,new T.TorusGeometry(1.2,.12,20,72),nikel,0,0,.27)}
const don=new T.Group();ic.add(don);don.position.z=.3;{const f=new T.Shape();f.absarc(0,0,1.1,0,Math.PI*2);const k=new T.Path();k.moveTo(-.13,-.8);k.lineTo(-.13,.3);k.lineTo(.13,.3);k.lineTo(.13,-.8);f.holes.push(k);add(don,ext(f,.1,.03),nikel,0,0,-.05);add(don,new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:0x050505}),0,0,-.045)}
const kB=anahtar();kB.rotation.y=-Math.PI/2;don.add(kB)
{const c=document.createElement('canvas');c.width=256;c.height=8;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,256,0);q.addColorStop(0,'rgba(255,190,110,0)');q.addColorStop(.5,'rgba(255,205,135,.85)');q.addColorStop(1,'rgba(255,190,110,0)');x.fillStyle=q;x.fillRect(0,0,256,8);D.userData.h=new T.Mesh(new T.PlaneGeometry(1,40),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false,toneMapped:false}));D.userData.h.position.set(3.6,0,.2);D.add(D.userData.h)}
const wk=wt.clone();wk.repeat.set(.27,2.9);wk.needsUpdate=true;const kasa=add(D,new T.BoxGeometry(3,34,1.4),new T.MeshStandardMaterial({color:0xd9c0aa,map:wk,roughness:.7}),5.3,0,-.55)
const arka=new T.Mesh(new T.PlaneGeometry(40,60),new T.MeshBasicMaterial({color:0xffcf8a}));arka.position.set(0,0,-9);D.add(arka);const huzme=new T.PointLight(0xffc27a,0,40,1.2);huzme.position.set(3,1,-3);D.add(huzme)
// --- ışık
const key=new T.DirectionalLight(0xfff0dc,2.6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-9,right:9,top:10,bottom:-8,near:1,far:45});key.shadow.bias=-.0004;key.shadow.normalBias=.02;key.shadow.radius=5;S.add(key,key.target);const rim=new T.DirectionalLight(0x9dbdff,1.1);rim.position.set(-9,3,5);S.add(rim);S.add(new T.HemisphereLight(0xcfdcf0,0x2a2622,.45))
// --- anahtarın kilide giriş çizelgesi: pimlere tek tek oturur
const GR=[[3.55,6.1],[4.05,4.75],[4.6,3.85],[5.1,2.95],[5.62,2.05],[6.05,1.15],[6.4,.5],[6.85,0]]
const kx=t=>{if(t<=GR[0][0])return GR[0][1];for(let i=1;i<GR.length;i++)if(t<GR[i][0])return mix(GR[i-1][1],GR[i][1],es(t,GR[i-1][0],GR[i][0])*.65+.35*(t-GR[i-1][0])/(GR[i][0]-GR[i-1][0]));return 0}
const cam=(p,q,f)=>{C.position.set(...p);C.lookAt(...q);C.fov=f;C.updateProjectionMatrix()}
const m3=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k))
window.frame=t=>{const dis=t<1.68||t>=9.24;D.visible=dis;K.visible=!dis;S.background=new T.Color(dis?0x15110e:0x10151c)
key.position.set(...(dis?[6,11,13]:[4,9,12]));S.environmentIntensity=dis?1.15:.95
if(dis){const son=t>=9.24,g=son?0:mix(4.6,0,es(t,.05,1.45));kB.position.z=g+.1;const r=es(t,9.3,9.82);don.rotation.z=-r*Math.PI/2;const o=es(t,9.75,10.75);kapi.rotation.y=o*.42;huzme.intensity=0;D.userData.h.visible=o>0;D.userData.h.scale.x=.01+o*5;D.userData.h.material.opacity=o*.8;arka.visible=son
if(!son)cam(m3([9.5,4.2,16],[8,3.2,13],es(t,0,1.7)),m3([-.3,1.2,2.4],[-.1,.5,1.8],es(t,0,1.7)),40);else cam(m3([7.4,3.2,14],[5.4,3.4,20],es(t,9.4,10.9)),m3([0,.4,1.6],[1.2,1.2,0],es(t,9.4,10.9)),40)}
else{const q=es(t,2.0,3.2);kapak.position.set(0,q*7.5,q*3.2);kapak.rotation.x=-q*.5;kapak.visible=q<.999;const X=kx(t);kA.position.x=X
pim.forEach((p,i)=>{let y=-.56;for(const d of[-.06,0,.06])y=Math.max(y,prof(p.x+d-X));if(X===0)y=HH[i];p.a.position.y=y;const u=y+p.L;p.b.position.y=u;p.s.position.y=u+DL;p.s.scale.y=3.1-u-DL})
const h=es(t,7.35,8.5);hiza.visible=h>0;hiza.scale.x=Math.max(.001,h);hiza.position.x=X1-(X1-X0)*h/2;hiza.material.opacity=.95;isik.intensity=h*9
if(t<3.5)cam(m3([4.6,3.6,17],[2.4,2.5,15.4],es(t,1.68,3.5)),m3([0,.2,0],[0,.2,0],es(t,1.68,3.5)),41)
else if(t<7.2)cam(m3([2.4,2.5,15.4],[.6,1.8,12.6],es(t,3.5,6.6)),m3([0,.2,0],[-.25,.3,0],es(t,3.5,6.6)),41)
else cam(m3([.6,1.8,12.6],[-1.5,1.7,10.7],es(t,7.2,9.2)),m3([-.25,.3,0],[-.4,.55,0],es(t,7.2,9.2)),41)}
R.render(S,C);return R.domElement.toDataURL('image/jpeg',.93).split(',')[1]}
window.ready=true
