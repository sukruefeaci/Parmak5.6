import * as T from '../7x-ornek/scene/lib/three.js'
const W=1080,H=1920,R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),S=new T.Scene(),C=new T.PerspectiveCamera(40,W/H,.05,40)
R.setPixelRatio(1);R.setSize(W,H);document.body.append(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15
const cl=x=>Math.max(0,Math.min(1,x)),es=(t,a,b)=>{const k=cl((t-a)/(b-a));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k,m3=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),V=(...a)=>new T.Vector3(...a)
S.background=new T.Color(0x0d1420)
const wt=await new T.TextureLoader().loadAsync('ahsap.jpg');const ah=(u,v,rot=0)=>{const t=wt.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.repeat.set(u,v);t.rotation=rot;t.needsUpdate=true;return t}
const M=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.85,...o})
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o},box=(p,m,x,y,z,a,b,c)=>add(p,new T.BoxGeometry(a,b,c),m,x,y,z)
const duvar=M(0x8d96a3),beyaz=M(0xcfc8bc,{roughness:.6}),zem=M(0xb99a7c,{map:ah(3,3,Math.PI/2),roughness:.5})
// oda: duvarda 0.94 x 2.1 kapı boşluğu
const BX=.47,BY=2.1;{const w=new T.Shape([[-4,0],[-BX,0],[-BX,BY],[BX,BY],[BX,0],[4,0],[4,2.9],[-4,2.9]].map(a=>new T.Vector2(...a)));add(S,new T.ExtrudeGeometry(w,{depth:.16,bevelEnabled:false}),duvar,0,0,-.16)}box(S,M(0x6b7380),0,2.85,2.5,8,.1,5.4)
box(S,zem,0,-.05,2.4,8,.1,5.2);box(S,zem,0,-.05,-1.4,8,.1,2.8)
for(const s of[-1,1]){box(S,beyaz,s*(BX+.05),BY/2+.03,.012,.1,BY+.06,.05);box(S,beyaz,s*(2.2+BX/2),.06,.012,3.4,.12,.03)}box(S,beyaz,0,BY+.05,.014,2*BX+.2,.1,.05)
// koridor
const kor=M(0xf0d3a4);box(S,kor,0,1.4,-2.7,8,2.8,.1);{box(S,M(0x5a3d28),.2,1.6,-2.63,.46,.6,.03);box(S,M(0xe9dcc2),.2,1.6,-2.61,.36,.5,.02)}
// kapı kanadı (menteşe solda, odaya açılır)
const kapi=new T.Group();kapi.position.set(-BX,0,-.02);S.add(kapi);const kap=M(new T.Color(2.3,2.0,1.75),{map:ah(.5,1.1),roughness:.55}),DW=2*BX-.012,D0=.03;box(kapi,kap,DW/2+.006,(BY+D0)/2,0,DW,BY-D0-.004,.04)
for(const[y,h]of[[.55,.72],[1.5,.86]])for(const z of[.022,-.022]){box(kapi,M(new T.Color(1.9,1.65,1.45),{map:ah(.4,.6)}),DW/2,y,z,DW-.3,h,.012);box(kapi,kap,DW/2,y,z*1.25,DW-.38,h-.08,.012)}
const pr=M(0xcaa35a,{metalness:.8,roughness:.35});for(const s of[-1,1]){const g=add(kapi,new T.CylinderGeometry(.026,.026,.02,24),pr,DW-.07,1.02,s*.03);g.rotation.x=Math.PI/2;const k=add(kapi,new T.CapsuleGeometry(.011,.1,6,12),pr,DW-.12,1.02,s*.07);k.rotation.z=Math.PI/2;const n=add(kapi,new T.CylinderGeometry(.01,.01,.05,12),pr,DW-.07,1.02,s*.05);n.rotation.x=Math.PI/2}
// anne: ışığa karşı silüet, elinde tabak
const A=new T.Group();S.add(A);A.position.set(.03,0,-.4);A.rotation.y=-.62;const kum=M(0x4a3340),kum2=M(0x6b4a4e),ten=M(0x5a3c30),hir=M(0x54424c)
const lt=(p,m,z=.68)=>{const o=add(A,new T.LatheGeometry(new T.SplineCurve(p.map(q=>new T.Vector2(...q))).getPoints(60),56),m);o.scale.z=z;return o}
lt([[0,.3],[.2,.3],[.205,.45],[.19,.7],[.175,.88],[.14,1.0],[.13,1.02]],kum,.74)
lt([[0,.8],[.182,.8],[.186,.88],[.158,1.02],[.162,1.14],[.17,1.25],[.13,1.33],[.055,1.37],[.045,1.42],[0,1.43]],hir,.66)
for(const q of[-1,1]){const f=add(A,new T.CapsuleGeometry(.036,.13,8,16),kum2,q*.075,.036,.045);f.rotation.x=Math.PI/2;add(A,new T.CylinderGeometry(.05,.033,.3,18),ten,q*.075,.2,0);add(A,new T.TubeGeometry(new T.CatmullRomCurve3([V(q*.135,1.285,0),V(q*.185,1.12,-.02),V(q*.18,1.0,.06),V(q*.1,.99,.22)]),30,.038,16),hir);add(A,new T.SphereGeometry(.045,20,14),hir,q*.135,1.28,0);const h=add(A,new T.SphereGeometry(.03,18,14),ten,q*.095,.99,.25);h.scale.set(.8,.7,1.5)}
{const p=add(A,new T.LatheGeometry([[0,0],[.07,.002],[.12,.028],[.122,.032],[.07,.01],[0,.008]].map(q=>new T.Vector2(...q)),48),M(0xe8dfd0,{roughness:.4,side:2}),0,1.005,.31);const f=add(A,new T.SphereGeometry(.07,24,16),M(0xc07a3c),0,1.012,.31);f.scale.y=.45}
const bas=new T.Group();bas.position.set(0,1.42,0);A.add(bas);{const e=(m,x,y,z,a,b,c,rx=0)=>{const o=add(bas,new T.SphereGeometry(1,40,28),m,x,y,z);o.scale.set(a,b,c);o.rotation.x=rx};e(kum2,0,.125,-.014,.085,.108,.1,-.25);e(ten,0,.105,.03,.062,.085,.066);e(ten,0,.1,.097,.011,.018,.016,-.4);e(ten,0,.045,.07,.024,.02,.022);e(kum2,0,.035,-.03,.066,.07,.07);e(kum2,0,.02,-.095,.045,.06,.03,.5)}
const YT=new T.Group()
// oda eşyası: yatak, yorgan, telefon, halı, çerçeve
{const g=new T.PlaneGeometry(1.7,2.2,170,220);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),k=Math.max(0,(Math.abs(x)-.68)/.17),k2=Math.max(0,(-z-.95)/.15);p.setY(i,.018*Math.sin(x*5+z*3+Math.sin(z*4))+.011*Math.sin(z*9-x*7)+.006*Math.sin(x*21+z*9)-.34*Math.min(1,k*k+k2*k2))}g.computeVertexNormals();S.add(YT);add(YT,g,M(0x71809a,{roughness:.95}),.95,.56,2.55);box(YT,M(0x6d4b34),.95,.2,2.55,1.55,.4,2.1)}
const tel=new T.Group();tel.position.set(.52,.635,2.02);tel.rotation.set(-.02,.5,.03);YT.add(tel);box(tel,M(0x101114,{roughness:.3}),0,0,0,.075,.009,.155)
{const c=document.createElement('canvas');c.width=256;c.height=540;const g=c.getContext('2d');g.fillStyle='#dfe9f7';g.fillRect(0,0,256,540);['#8fb0dd','#c3a7d8','#9fcfc0'].forEach((k,i)=>{g.fillStyle='#fff';g.fillRect(12,16+i*176,232,162);g.fillStyle=k;g.fillRect(20,56+i*176,216,112);g.beginPath();g.arc(36,36+i*176,11,0,7);g.fill()});const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const e=new T.Mesh(new T.PlaneGeometry(.069,.147),new T.MeshBasicMaterial({map:x}));e.rotation.x=-Math.PI/2;e.position.y=.0052;tel.add(e)}
const tl=new T.PointLight(0x8fb8ff,.16,1.6,1.8);tl.position.set(.52,.8,2.02);S.add(tl)
{const h=add(S,new T.CylinderGeometry(.62,.62,.012,64),M(0x7d4b46,{roughness:1}),-.75,.006,1.55);h.castShadow=false}
box(S,M(0x3a2a20),-1.02,1.55,.012,.42,.54,.025);box(S,M(0xb9b2a4),-1.02,1.55,.026,.33,.45,.01);box(S,beyaz,.78,1.15,.006,.085,.085,.014)
// ışıklar
S.add(new T.HemisphereLight(0x9db2d2,0x4a4038,1.15));const ay=new T.SpotLight(0xb4caf0,26,12,.46,.95,1.6);ay.position.set(3.4,2.6,4.6);ay.target.position.set(-1.15,1.75,0);ay.castShadow=true;ay.shadow.mapSize.set(1024,1024);ay.shadow.bias=-.0006;ay.shadow.normalBias=.03;S.add(ay,ay.target)
{const c=M(0);const w=new T.Group();w.position.copy(ay.position).lerp(ay.target.position,.2);w.lookAt(ay.target.position);S.add(w);for(const a of[[0,0,.03,1.6],[0,.05,1.6,.03]])box(w,c,a[0],a[1],0,a[2],a[3],.01)}
const kl=new T.SpotLight(0xffc27c,60,12,.85,.5,1.5);kl.position.set(.25,2.35,-2.3);kl.target.position.set(0,.2,1.2);kl.castShadow=true;kl.shadow.mapSize.set(2048,2048);kl.shadow.bias=-.0004;kl.shadow.normalBias=.02;kl.shadow.radius=4;S.add(kl,kl.target)
const kp=new T.PointLight(0xffcf94,6,4,1.4);kp.position.set(-.9,2.2,-1.6);S.add(kp)
// kapı altı ışığı: ayak gölgeleri zemine uzanır
const U={k:{value:0},ax:{value:0}},alt=new T.Mesh(new T.PlaneGeometry(2.6,1.5).rotateX(-Math.PI/2).translate(0,.004,.75),new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform float k,ax;float ayak(float c){float s=.012+p.z*.16;float w=.05+p.z*.05;float x=p.x-ax-(c)*(1.+p.z*.35);return smoothstep(-w-s,-w+s,x)*(1.-smoothstep(w-s,w+s,x));}
void main(){float z=max(p.z,0.);float s=.01+z*.35;float en=smoothstep(-.46-z*.25-s,-.46-z*.25+s,p.x)*(1.-smoothstep(.46+z*.25-s,.46+z*.25+s,p.x));float i=(exp(-z*3.2)*.75+exp(-z*16.)*1.1)*en*smoothstep(1.5,.6,z);i*=1.-.93*max(ayak(-.1),ayak(.1));gl_FragColor=vec4(vec3(1.,.66,.33)*i*k,1.);}`}));S.add(alt)
const cam=(p,q,f)=>{C.position.set(...p);C.lookAt(...q);C.fov=f;C.updateProjectionMatrix()}
window.frame=t=>{const a=mix(.5,1.32,es(t,-.35,.95))*(1-es(t,3.75,4.85));kapi.rotation.y=-a
const eg=es(t,2.95,3.7);bas.rotation.x=eg*.42;A.position.x=.03+.006*Math.sin(t*1.7);A.position.y=0
const kapali=t>=4.85;const git=es(t,7.0,8.5);A.visible=!kapali;kl.visible=!kapali;YT.visible=t<5.05;U.k.value=es(t,4.55,4.9);U.ax.value=.02+.01*Math.sin(t*1.5)+git*1.7;alt.visible=t>4.5
if(t<5.05)cam(m3([.12,1.2,4.45],[.06,1.22,3.75],es(t,0,5.05)),m3([.0,1.0,0],[0,1.08,0],es(t,0,5.05)),46)
else cam(m3([.5,.42,2.7],[.16,.46,2.15],es(t,5.05,10)),m3([.02,.62,0],[0,.62,0],es(t,5.05,10)),50)
R.render(S,C);return R.domElement.toDataURL('image/jpeg',.96).split(',')[1]}
window.ready=true
