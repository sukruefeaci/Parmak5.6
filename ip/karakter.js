// 2D çizgi karakterler. Birim: cm, y yukarı. Her çizim zamana ve poza bağlıdır.
const K='#2b1b36',O=.95,P=Math.PI
export const tuval=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
export const sekil=(g,yol,renk,o={})=>{g.save();g.beginPath();yol(g);g.fillStyle=renk;g.fill();if(o.golge!==0){g.save();g.clip();g.beginPath();yol(g);g.lineWidth=o.golge||5;g.strokeStyle='rgba(60,20,70,.17)';g.translate(o.gx??1.6,o.gy??1.6);g.stroke();g.restore()}if(o.ic){g.save();g.clip();o.ic(g);g.restore()}if(o.cizgi!==0){g.beginPath();yol(g);g.lineWidth=o.cizgi||O;g.strokeStyle=K;g.lineJoin='round';g.stroke()}g.restore()}
const el=(x,y,a,b,r=0)=>g=>g.ellipse(x,y,a,b,r,0,2*P)
const kol=(g,p,w,renk)=>{g.lineCap='round';g.lineJoin='round';for(const[l,c]of[[w+2*O,K],[w,renk]]){g.beginPath();g.moveTo(...p[0]);p.length===3?g.quadraticCurveTo(...p[1],...p[2]):g.lineTo(...p[1]);g.lineWidth=l;g.strokeStyle=c;g.stroke()}}
const cz=(g,f,w=O,c=K)=>{g.beginPath();f(g);g.lineWidth=w;g.lineCap='round';g.strokeStyle=c;g.stroke()}
const elC=(g,x,y,r,ten,yon=1,s=1)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(yon*s,s);for(const[a,b,c]of[[3.2,2.2,.15],[4,.6,0],[3.8,-1,-.12],[2.9,-2.4,-.25]])sekil(g,el(a,b,2.3,1.05,c),ten,{golge:0,cizgi:.7});sekil(g,el(0,0,3.3,3.1),ten,{golge:2,cizgi:.7});g.beginPath();g.ellipse(.9,0,2.6,2.2,0,0,2*P);g.fillStyle=ten;g.fill();sekil(g,el(.6,2.9,2.2,1.05,.75),ten,{golge:0,cizgi:.7});g.restore()}
// göz: kapak 0 açık – 1 kapalı; bx,by bakış
function goz(g,x,y,a,b,{kapak=0,alt=0,bx=0,by=0,ten,egim=0}){g.save();g.beginPath();g.ellipse(x,y,a,b,0,0,2*P);g.fillStyle='#fffdf8';g.fill();g.clip();const ix=x+bx*a*.42,iy=y+by*b*.4;g.fillStyle='#5b3222';g.beginPath();g.ellipse(ix,iy,a*.66,b*.66,0,0,2*P);g.fill();g.fillStyle='#1d0f1c';g.beginPath();g.ellipse(ix,iy,a*.4,b*.43,0,0,2*P);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(ix+a*.24,iy+b*.28,a*.19,b*.17,0,0,2*P);g.fill();
const ky=y+b-1.62*b*kapak;g.fillStyle=ten;g.save();g.translate(x,ky);g.rotate(egim);g.fillRect(-2*a,0,4*a,3*b);g.strokeStyle=K;g.lineWidth=1.15;g.beginPath();g.moveTo(-2*a,0);g.quadraticCurveTo(0,.8,2*a,0);g.stroke();g.restore();if(alt>0){g.fillRect(x-2*a,y-b-1,4*a,2*b*alt+1);g.lineWidth=.7;g.strokeStyle=K;g.beginPath();g.moveTo(x-2*a,y-b+2*b*alt);g.lineTo(x+2*a,y-b+2*b*alt);g.stroke()}g.restore();cz(g,h=>h.ellipse(x,y,a,b,0,0,2*P),.75)}
function agiz(g,x,y,w,{gul=0,ac=0,yuv=0}){if(yuv>.05){sekil(g,el(x,y,1.2+1.3*yuv,1+1.7*yuv),'#7a2333',{golge:0,cizgi:.8});return}
if(ac>.06){sekil(g,h=>{h.moveTo(x-w,y+gul*1.2);h.quadraticCurveTo(x,y+gul*.2+.4,x+w,y+gul*1.2);h.quadraticCurveTo(x+w*.6,y-5.4*ac,x,y-5.6*ac);h.quadraticCurveTo(x-w*.6,y-5.4*ac,x-w,y+gul*1.2)},'#7a2333',{golge:0,cizgi:.85,ic:h=>{h.fillStyle='#e4707a';h.beginPath();h.ellipse(x,y-5.6*ac,w*.7,2.3*ac,0,0,2*P);h.fill();h.fillStyle='#fff';h.fillRect(x-w,y-.4,2*w,1.2)}})}
else cz(g,h=>{h.moveTo(x-w,y+gul*1.5);h.quadraticCurveTo(x,y-gul*2,x+w,y+gul*1.5)},1.05)}
export function tabakCiz(g,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);sekil(g,h=>{h.moveTo(-13,2);h.quadraticCurveTo(-8,-3.2,0,-3.2);h.quadraticCurveTo(8,-3.2,13,2);h.closePath()},'#fbf3e4',{golge:3});sekil(g,h=>{h.moveTo(-9.5,2);h.bezierCurveTo(-8,9.5,8,9.5,9.5,2);h.closePath()},'#f3e2b8',{golge:3,ic:h=>{h.fillStyle='#d2573a';h.beginPath();h.ellipse(0,7.6,8,3,0,0,2*P);h.fill();h.fillStyle='#5f9a48';for(const[a,b]of[[-3,6.2],[2.4,6.8],[5.6,5]]){h.beginPath();h.ellipse(a,b,1.1,.7,.5,0,2*P);h.fill()}}});sekil(g,el(0,2,13,1.7),'#fffaf0',{golge:0});sekil(g,h=>{h.moveTo(-9.3,2.4);h.bezierCurveTo(-8,9.5,8,9.5,9.3,2.4);h.quadraticCurveTo(0,.8,-9.3,2.4)},'#f3e2b8',{golge:0,cizgi:.7,ic:h=>{h.fillStyle='#d2573a';h.beginPath();h.ellipse(-.5,8,7.6,3.2,0,0,2*P);h.fill();h.fillStyle='#5f9a48';for(const[a,b]of[[-3.4,6.4],[2.2,6.6],[5.2,5.2]]){h.beginPath();h.ellipse(a,b,1.1,.7,.5,0,2*P);h.fill()}}});g.restore()}
// ANNE: ayakta, 160 cm. p:{bas,egik,lx,ly,kapak,gul,ac,kas,nefes,tabak}
const T1='#f1c39c',H1='#cc5a3f'
export function anne(g,p){const T=T1,H=p.H||H1,n=p.nefes||0,a1=p.sol||[[-15,119],[-25,98],p.tabak===0?[-6,93]:[-13,95]],a2=p.sag||[[15,119],[26,99],p.tabak===0?[6,92]:[14,95]],ty=q=>q.map((v,i)=>i===0?[v[0],v[1]+n]:v)
for(const s of[-1,1])sekil(g,el(s*7.5,3,6.2,3.4),'#e8b04a',{gy:1});for(const s of[-1,1])sekil(g,h=>h.rect(s*7-3,5,6,16),'#8b6b8e',{golge:2})
sekil(g,h=>{h.moveTo(-15,84);h.bezierCurveTo(-21,60,-23,35,-22,17);h.quadraticCurveTo(0,12,22,17);h.bezierCurveTo(23,35,21,60,15,84);h.closePath()},'#5d4a86',{golge:9,ic:h=>{h.strokeStyle='rgba(40,20,60,.28)';h.lineWidth=.8;for(const x of[-11,-3,6,14]){h.beginPath();h.moveTo(x*.6,74);h.quadraticCurveTo(x,45,x*1.2,16);h.stroke()}}})
kol(g,ty(a1),9.4,H)
sekil(g,h=>{h.moveTo(-9,127+n);h.bezierCurveTo(-19,126+n,-19,112,-18,96);h.lineTo(-19,74);h.quadraticCurveTo(0,69,19,74);h.lineTo(18,96);h.bezierCurveTo(19,112,19,126+n,9,127+n);h.closePath()},H,{golge:9,ic:h=>{h.fillStyle='#fbeed7';h.beginPath();h.moveTo(-6,130);h.lineTo(-4,66);h.lineTo(5,66);h.lineTo(7,130);h.fill();h.strokeStyle=K;h.lineWidth=.8;h.beginPath();h.moveTo(-6,130);h.lineTo(-4,66);h.moveTo(7,130);h.lineTo(5,66);h.stroke();h.fillStyle='#f0c25a';for(const y of[108,98,88]){h.beginPath();h.arc(-6.8,y,1,0,7);h.fill()}}})
if(p.tabak!==0){tabakCiz(g,-2,99+n*.6,1.12)}
kol(g,ty(a2),9.4,H);elC(g,a2[2][0]-4,a2[2][1]+.5+n*.6,p.sagR??P*.97,T,1,1.05);elC(g,a1[2][0]-1.5,a1[2][1]+.5+n*.6,p.solR??.1,T,1,1.05)
anneBas(g,p,126+n)}
export function anneBas(g,p,yy){const T=p.yas?'#efc6a4':T1,S=p.S||(p.yas?'#5f9a94':'#2f8f86'),S2=p.S2||(p.yas?'#457a75':'#247169')
g.save();g.translate(p.bas||0,yy);g.rotate(p.egik||0);const x=(p.lx||0),y=(p.ly||0)
sekil(g,h=>{h.moveTo(-13,-2);h.bezierCurveTo(-23,8,-24,38,0,39);h.bezierCurveTo(24,38,23,8,13,-2);h.quadraticCurveTo(0,-13,-13,-2)},S,{golge:8,ic:h=>{h.fillStyle='#f6dfae';for(let i=0;i<9;i++)for(let j=0;j<9;j++){const a=-24+i*6+(j%2)*3,b=-10+j*6;h.beginPath();h.arc(a,b,.85,0,7);h.fill()}}})
sekil(g,h=>{h.moveTo(-9+x*.4,1);h.bezierCurveTo(-16+x*.5,7,-17+x*.4,30,x*.5,31);h.bezierCurveTo(17+x*.4,30,16+x*.5,7,9+x*.4,1);h.quadraticCurveTo(x*.6,-4,-9+x*.4,1)},T,{golge:4,gx:-1.2,gy:-1.8,ic:h=>{h.fillStyle=p.yas?'#d5cdc8':'#6a4230';h.beginPath();h.moveTo(-17,33);h.lineTo(17,33);h.lineTo(14+x*.4,25);h.quadraticCurveTo(x*.6+2,30.5,-14+x*.4,25);h.fill();h.fillStyle='rgba(235,110,95,.33)';for(const s of[-1,1]){h.beginPath();h.ellipse(x+s*9,8+y*.5,3.4,2.2,0,0,7);h.fill()}}})
for(const s of[-1,1]){goz(g,x+s*6.4,14.5+y,3.9,5,{...p,ten:T,egim:-s*(p.uz||0)*.22});cz(g,h=>{const k=p.kas||0,u=p.uz||0;h.moveTo(x+s*2.8,22.2+y+k+u*2);h.quadraticCurveTo(x+s*6.5,24.2+y+k+u*.4,x+s*10.6,21.8+y+k-u*1.3)},1.5,p.yas?'#a39892':'#4b2c22');if(!p.genc)cz(g,h=>{h.moveTo(x+s*11.4,13+y);h.lineTo(x+s*13,12.2+y)},.5);if(p.yas){cz(g,h=>{h.moveTo(x+s*11,15.4+y);h.lineTo(x+s*13,16+y);h.moveTo(x+s*4,7.4+y);h.quadraticCurveTo(x+s*7,6.6+y,x+s*9.4,8+y);h.moveTo(x+s*6.6,5.4+y);h.quadraticCurveTo(x+s*8.4,2.4+y,x+s*6.8,-.4+y)},.5,'#8c5a4a');cz(g,h=>h.ellipse(x+s*6.4,14.2+y,5.7,6.1,0,0,2*P),.95,'#8a5528')}if(p.yasG>0&&s<0){g.fillStyle='rgba(150,215,255,.95)';g.beginPath();g.ellipse(x+s*7.4,8.6+y-(s>0?p.yasG*4:0),1,1.5*Math.min(1,p.yasG*3),0,0,7);g.fill()}}if(p.yas){cz(g,h=>{h.moveTo(x-1.2,14.4+y);h.quadraticCurveTo(x,15.4+y,x+1.2,14.4+y)},.95,'#8a5528');cz(g,h=>{h.moveTo(x-5,26.6+y);h.quadraticCurveTo(x,27.6+y,x+5,26.6+y)},.45,'#8c5a4a')}
cz(g,h=>{h.moveTo(x*1.35-.8,10.4+y);h.quadraticCurveTo(x*1.35+1.6,8.3+y,x*1.35-1,8+y)},.85);agiz(g,x*1.15,4+y*.7,4.2,p);cz(g,h=>{h.moveTo(-11,-3);h.quadraticCurveTo(0,-9,11,-3)},.8,S2)
sekil(g,h=>{h.moveTo(-3,-6);h.quadraticCurveTo(-10,-15,-6,-21);h.quadraticCurveTo(0,-17,1,-8);h.closePath()},S,{golge:3});sekil(g,h=>{h.moveTo(3,-6);h.quadraticCurveTo(10,-13,8,-18);h.quadraticCurveTo(2,-16,-1,-8);h.closePath()},S,{golge:3});sekil(g,el(0,-6.4,3.4,2.7),S,{golge:2});g.restore()}
// ÇOCUK: bağdaş kurmuş, elinde telefon; 0 = yatak yüzeyi
export function cocuk(g,p){const T='#f3c8a4',M='#eaa92f',J='#3f6a9e',n=p.nefes||0,x=p.lx||0,y=p.ly||0
for(const s of[-1,1]){kol(g,[[s*9,8],[s*31,9],[s*15,4]],10,J);sekil(g,el(-s*9,3.4,6.6,3.5,s*.12),'#f7efe2',{golge:2,ic:h=>{h.fillStyle='#d9573f';h.fillRect(-s*9-1,0,2.2,9)}})}
sekil(g,h=>{h.moveTo(-8,35+n);h.bezierCurveTo(-17,34+n,-17,20,-16,7);h.quadraticCurveTo(0,3,16,7);h.bezierCurveTo(17,20,17,34+n,8,35+n);h.closePath()},M,{golge:7,ic:h=>{h.fillStyle='#fbeed7';h.fillRect(-20,17,40,3.6);h.fillStyle='#c8553d';h.fillRect(-20,21.8,40,1.7)}})
kivirBas(g,p,33+n)
const ty=(p.tel||0);kol(g,[[-14,28+n],[-23,13],[-7,14+ty]],8.4,M);kol(g,[[14,28+n],[23,13],[7,14+ty]],8.4,M);sekil(g,h=>h.roundRect(-4.6,9.5+ty,9.2,15.5,1.6),'#2c2f45',{golge:3,ic:h=>{h.fillStyle='#5f668c';h.beginPath();h.arc(-2,22.2+ty,1.2,0,7);h.fill()}});elC(g,-6.2,14+ty,.25,T,1,.9);elC(g,6.2,14+ty,P-.25,T,-1,.9)}

export function kivirBas(g,p,yy){const T='#f3c8a4',x=p.lx||0,y=p.ly||0,s0=p.olcek||1
g.save();g.translate(p.bas||0,yy);g.rotate(p.egik||0);g.scale(s0*(p.enX||1),s0*(p.enY||1))
for(const s of[-1,1])sekil(g,el(s*17+x*-.4,14+y*.3,3.4,4.4),T,{golge:2})
sekil(g,h=>{h.moveTo(0,0);h.bezierCurveTo(-16,0,-19,12,-17,21);h.bezierCurveTo(-14,35,14,35,17,21);h.bezierCurveTo(19,12,16,0,0,0)},T,{golge:6,ic:h=>{if(p.isik){const r=h.createRadialGradient(0,-6,2,0,-4,24);r.addColorStop(0,`rgba(120,175,235,${.5*p.isik})`);r.addColorStop(1,'rgba(120,175,235,0)');h.globalCompositeOperation='screen';h.fillStyle=r;h.fillRect(-20,-6,40,40);h.globalCompositeOperation='source-over'}if(p.sakal){h.fillStyle='rgba(95,58,44,.24)';h.beginPath();h.moveTo(-20,14);h.quadraticCurveTo(-13,9.5,-8,8);h.quadraticCurveTo(x,9.4+y,8,8);h.quadraticCurveTo(13,9.5,20,14);h.lineTo(20,-6);h.lineTo(-20,-6);h.fill()}h.fillStyle='rgba(235,110,95,.36)';for(const s of[-1,1]){h.beginPath();h.ellipse(x+s*(11+(p.sis||0)),7.5+y*.5,3.3+(p.sis||0),2.3+(p.sis||0),0,0,7);h.fill()}}})
// kıvırcık saç
const B=[[-17,21,5],[-15.5,27,5.8],[-9,32,6.6],[-1,34,7],[7.5,32.5,6.6],[14.5,27.5,6],[17,21,4.8],[-10,26.5,5],[-3,28,5],[4.5,28,5],[10.5,26,4.6]];g.fillStyle=K;for(const[a,b,r]of B){g.beginPath();g.arc(a,b,r+O*.8,0,7);g.fill()}g.fillStyle='#5a3426';for(const[a,b,r]of B){g.beginPath();g.arc(a,b,r,0,7);g.fill()}for(const[a,b,r]of B.slice(1,9))cz(g,h=>h.arc(a-.6,b+.4,r*.5,.6,3.6),.7,'#8a5a3d')
for(const s of[-1,1]){goz(g,x+s*7,13.5+y,p.gA||4.7,p.gB||5.7,{...p,ten:T,egim:s*(p.uz||0)*.1});cz(g,h=>{const k=(p.kas||0)+(s>0?(p.kas2||0):0);h.moveTo(x+s*3,21.6+y+k-(p.kiz||0));h.quadraticCurveTo(x+s*7,23.6+y+k,x+s*11.4,21.8+y+k)},1.7,'#3e231a')}
cz(g,h=>{h.moveTo(x*1.3-1,8.6+y);h.quadraticCurveTo(x*1.3+.8,7.2+y,x*1.3+1.6,8.8+y)},.85);agiz(g,x*1.15,4+y*.7,3.2,p)
if(p.yasG>0){g.fillStyle='rgba(150,215,255,.95)';for(const s of p.yas2?[-1,1]:[-1]){g.beginPath();g.ellipse(x+s*8.4,8.6+y-p.yasG*4,1.1,1.7*Math.min(1,p.yasG*3),0,0,7);g.fill()}}if(p.ufle>0){for(const[a,b,r]of[[0,0,2.6],[4,1.5,2],[7.4,-.4,1.4]]){g.globalAlpha=Math.min(1,2.4*p.ufle*(1.15-p.ufle));sekil(g,el(x+6+a+p.ufle*9,1.5+b+p.ufle*2.5,r*(.6+p.ufle),r*(.55+p.ufle*.9)),'#fff',{golge:0,cizgi:.6})}g.globalAlpha=1}g.restore()}
export function damatBas(g,p,yy){const T='#f3c8a4',x=p.lx||0,y=p.ly||0,s0=p.olcek||1
g.save();g.translate(p.bas||0,yy);g.rotate(p.egik||0);g.scale(s0*(p.enX||1),s0*(p.enY||1))
for(const s of[-1,1])sekil(g,el(s*17+x*-.4,14+y*.3,3.4,4.4),T,{golge:2})
sekil(g,h=>{h.moveTo(0,0);h.bezierCurveTo(-16,0,-19,12,-17,21);h.bezierCurveTo(-14,35,14,35,17,21);h.bezierCurveTo(19,12,16,0,0,0)},T,{golge:6,ic:h=>{if(p.isik){const r=h.createRadialGradient(0,-6,2,0,-4,24);r.addColorStop(0,`rgba(120,175,235,${.5*p.isik})`);r.addColorStop(1,'rgba(120,175,235,0)');h.globalCompositeOperation='screen';h.fillStyle=r;h.fillRect(-20,-6,40,40);h.globalCompositeOperation='source-over'}if(p.sakal){h.fillStyle='rgba(95,58,44,.24)';h.beginPath();h.moveTo(-20,14);h.quadraticCurveTo(-13,9.5,-8,8);h.quadraticCurveTo(x,9.4+y,8,8);h.quadraticCurveTo(13,9.5,20,14);h.lineTo(20,-6);h.lineTo(-20,-6);h.fill()}h.fillStyle='rgba(235,110,95,.36)';for(const s of[-1,1]){h.beginPath();h.ellipse(x+s*(11+(p.sis||0)),7.5+y*.5,3.3+(p.sis||0),2.3+(p.sis||0),0,0,7);h.fill()}}})
// kıvırcık saç
sekil(g,h=>{h.moveTo(-17.6,15);h.bezierCurveTo(-23,40,-8,43,3,41);h.bezierCurveTo(20,42,21,28,17.6,15);h.bezierCurveTo(16.4,22,15,25,12,27.6);h.quadraticCurveTo(-2,24.6,-9,30);h.quadraticCurveTo(-16,26,-17.6,15);h.closePath()},(p.sac||'#2f2533'),{golge:4});cz(g,h=>{h.moveTo(-6,38);h.quadraticCurveTo(4,39.6,11,35.6)},.8,(p.sac2||'#5b4a60'))
for(const s of[-1,1]){goz(g,x+s*7,13.5+y,p.gA||4.7,p.gB||5.7,{...p,ten:T,egim:s*(p.uz||0)*.1});cz(g,h=>{const k=(p.kas||0)+(s>0?(p.kas2||0):0);h.moveTo(x+s*3,21.6+y+k-(p.kiz||0));h.quadraticCurveTo(x+s*7,23.6+y+k,x+s*11.4,21.8+y+k)},1.7,'#3e231a')}
cz(g,h=>{h.moveTo(x*1.3-1,8.6+y);h.quadraticCurveTo(x*1.3+.8,7.2+y,x*1.3+1.6,8.8+y)},.85);agiz(g,x*1.15,3+y*.7,3.2,p);if(!p.cocuk)sekil(g,h=>{h.moveTo(x-6.4,5.2+y);h.quadraticCurveTo(x,9+y,x+6.4,5.2+y);h.quadraticCurveTo(x,6.4+y,x-6.4,5.2+y);h.closePath()},(p.sac||'#2f2533'),{golge:0,cizgi:.5})
if(p.ufle>0){for(const[a,b,r]of[[0,0,2.6],[4,1.5,2],[7.4,-.4,1.4]]){g.globalAlpha=Math.min(1,2.4*p.ufle*(1.15-p.ufle));sekil(g,el(x+6+a+p.ufle*9,1.5+b+p.ufle*2.5,r*(.6+p.ufle),r*(.55+p.ufle*.9)),'#fff',{golge:0,cizgi:.6})}g.globalAlpha=1}g.restore()}
const isaretEl=(g,x,y,r,T)=>{g.save();g.translate(x,y);g.rotate(r);sekil(g,el(4.6,.7,3.6,1.1,0),T,{golge:0,cizgi:.7});sekil(g,el(0,0,3.1,2.9),T,{golge:2,cizgi:.7});for(const k of[-.6,-1.9])cz(g,h=>{h.moveTo(.8,k);h.lineTo(2.6,k)},.6);g.restore()}
// KÜÇÜK (3 yaş): ayakta, 0 = bastığı yer
export function kucuk(g,p){const T='#f3c8a4',n=p.nefes||0,q=p.isaret||0
for(const s of[-1,1]){sekil(g,el(s*6,2.4,5.2,2.7),'#d9573f',{golge:2});kol(g,[[s*5.6,20],[s*5.8,6]],8.4,'#3f6a9e')}
kol(g,[[-10,36+n],[-18,28],[-13,20]],7,'#fbeed7');elC(g,-12.5,19,-1.3,T,1,.8)
sekil(g,h=>{h.moveTo(-6,42+n);h.bezierCurveTo(-13,41,-13,30,-13,17);h.quadraticCurveTo(0,12,13,17);h.bezierCurveTo(13,30,13,41,6,42+n);h.closePath()},'#fbeed7',{golge:6,ic:h=>{h.fillStyle='#eaa92f';h.beginPath();h.moveTo(-9,33);h.lineTo(9,33);h.lineTo(14,24);h.lineTo(14,8);h.lineTo(-14,8);h.lineTo(-14,24);h.fill();h.strokeStyle=K;h.lineWidth=.7;h.beginPath();h.moveTo(-14,24);h.lineTo(-9,33);h.lineTo(9,33);h.lineTo(14,24);h.stroke();h.fillStyle='#d9573f';h.beginPath();h.arc(0,24,3,0,7);h.fill()}})
for(const s of[-1,1])cz(g,h=>{h.moveTo(s*7,33);h.lineTo(s*6,42)},2.2,'#c98a1f')
const ex=mix2(13,25,q),ey=mix2(20,46,q);kol(g,[[10,36+n],[mix2(18,20,q),mix2(28,34,q)],[ex,ey]],7,'#fbeed7');q>.4?isaretEl(g,ex+1,ey+1,.55,T):elC(g,ex-.5,ey-1,-1.8,T,-1,.8)
kivirBas(g,{olcek:.86,gA:5.1,gB:6.2,...p},40+n)}
const mix2=(a,b,k)=>a+(b-a)*k
const kase=(g,x,y)=>tabakCiz(g,x,y)
// OTURAN YETİŞKİN: 0 = zemin, oturma yüksekliği 44
export function ogul(g,p){const T='#f3c8a4',M='#eaa92f',J='#35517c',n=p.nefes||0,tel=p.tel??0
for(const s of[-1,1]){sekil(g,el(s*15,3.6,7.4,3.8),'#fbeed7',{golge:2});kol(g,[[s*13,44],[s*15,24],[s*15,9]],13,J)}
sekil(g,h=>{h.moveTo(-9,100+n);h.bezierCurveTo(-23,99+n,-23,84,-21,68);h.lineTo(-20,44);h.quadraticCurveTo(0,39,20,44);h.lineTo(21,68);h.bezierCurveTo(23,84,23,99+n,9,100+n);h.closePath()},M,{golge:9,ic:h=>{h.fillStyle='#fbeed7';h.fillRect(-26,70,52,4.6);h.fillStyle='#c8553d';h.fillRect(-26,76.6,52,2.2)}})
for(const s of[-1,1])sekil(g,el(s*13,45,10,8.6),J,{golge:5})
sekil(g,el(0,99+n,7.6,4),'#d8951f',{golge:2})
kivirBas(g,{sakal:1,gA:4,gB:4.7,enX:.95,enY:1.05,...p},99+n)
const a=p.sol||[[-19,92],[-30,70],[-8,63]],b=p.sag||[[19,92],[30,70],[8,63]];kol(g,[[a[0][0],a[0][1]+n],a[1],a[2]],10,M);kol(g,[[b[0][0],b[0][1]+n],b[1],b[2]],10,M)
if(tel>0){g.save();g.translate(0,58-(1-tel)*13);g.rotate((1-tel)*.5);sekil(g,h=>h.roundRect(-5,0,10,17,1.7),'#2c2f45',{golge:3,ic:h=>{h.fillStyle='#5f668c';h.beginPath();h.arc(-2.3,14,1.2,0,7);h.fill()}});g.restore()}
elC(g,a[2][0]+1,a[2][1],p.solR??.25,T,1,1);elC(g,b[2][0]-1,b[2][1],p.sagR??P-.25,T,-1,1)}
export function yasli(g,p){const T='#efc6a4',H='#a8566a',n=p.nefes||0,tt=p.titre||0
for(const s of[-1,1]){sekil(g,el(s*8,3.4,6.6,3.6),'#c99a4a',{golge:2});kol(g,[[s*8,18],[s*8,8]],7,'#8b6b8e')}
sekil(g,h=>{h.moveTo(-17,62);h.bezierCurveTo(-27,56,-27,46,-25,38);h.lineTo(-22,13);h.quadraticCurveTo(0,8,22,13);h.lineTo(25,38);h.bezierCurveTo(27,46,27,56,17,62);h.closePath()},'#5d4a86',{golge:9,ic:h=>{h.strokeStyle='rgba(40,20,60,.28)';h.lineWidth=.8;for(const x of[-14,-5,5,14]){h.beginPath();h.moveTo(x*.8,44);h.quadraticCurveTo(x*1.1,30,x*1.1,12);h.stroke()}}})
sekil(g,h=>{h.moveTo(-9,96+n);h.bezierCurveTo(-21,94+n,-21,80,-19,68);h.lineTo(-20,50);h.quadraticCurveTo(0,45,20,50);h.lineTo(19,68);h.bezierCurveTo(21,80,21,94+n,9,96+n);h.closePath()},H,{golge:9,ic:h=>{h.fillStyle='#fbeed7';h.beginPath();h.moveTo(-6,98);h.lineTo(-4,44);h.lineTo(5,44);h.lineTo(7,98);h.fill();h.strokeStyle=K;h.lineWidth=.8;h.beginPath();h.moveTo(-6,98);h.lineTo(-4,44);h.moveTo(7,98);h.lineTo(5,44);h.stroke()}})
kol(g,[[-17,88+n],[-28,68],[-7,57]],9.4,H);kol(g,[[17,88+n],[28,68],[7,57]],9.4,H);elC(g,5+tt*.5,57+tt*.3,P*.94,T,1,1.05);elC(g,-4+tt*.4,55.5-tt*.4,.12,T,1,1.05);if(p.yakin)for(const[a,b]of[[-6,57],[-3.4,57.6]])cz(g,h=>{h.moveTo(a+tt*.4,b);h.quadraticCurveTo(a+1+tt*.4,b-1.2,a+.6+tt*.4,b-2.6)},.4,'#b07a63')
anneBas(g,{yas:1,...p},94+n)}
// KUŞ: serçe
export function kus(g,p){const z=p.zip||0,b=p.bak||0;g.save();g.translate(0,z*3);for(const s of[-1.2,1.4])cz(g,h=>{h.moveTo(s,2.6);h.lineTo(s+.2,-z*1.4)},.6,'#a8572c');sekil(g,h=>{h.moveTo(-4,6);h.lineTo(-11,9.5);h.lineTo(-10.4,6.6);h.lineTo(-4,3.6);h.closePath()},'#7a4a30',{golge:1.4,cizgi:.6});sekil(g,h=>{h.moveTo(-5.4,6);h.bezierCurveTo(-5,1.2,4,1,5.6,6);h.bezierCurveTo(7.4,12.8,1,14.6,-1.4,11.4);h.bezierCurveTo(-3,9,-5.6,9,-5.4,6)},'#b9764a',{golge:2.4,cizgi:.6,ic:h=>{h.fillStyle='#fbe7cb';h.beginPath();h.ellipse(3,3.6,4.6,3.6,.3,0,7);h.fill()}});sekil(g,el(-1.6,5.8,3.5,2.1,-.35-(p.kanat||0)),'#8b5434',{golge:1,cizgi:.5});const bx=2.6+b*.7;g.fillStyle='#fff';g.beginPath();g.arc(bx,10,1.35,0,7);g.fill();g.fillStyle='#1d0f1c';g.beginPath();g.arc(bx+.25,10,p.kirp?.2:.95,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(bx+.6,10.4,.3,0,7);g.fill();const o=p.ot||0;sekil(g,h=>{h.moveTo(5.4+b*.5,10.4);h.lineTo(8.8+b*.6,9.8+o*.9);h.lineTo(5.6+b*.5,9);h.closePath()},'#f0a83c',{golge:0,cizgi:.45});g.restore()}
export function kolTabak(g,p){if(p.tabak)tabakCiz(g,0,0);kol(g,[[-60,36],[-34,20],[-15,5]],9.4,H1);elC(g,-13,3.4,-.25,T1,1,1.05)}
export function kasikEl(g,p){sekil(g,el(9,2,3,1.5,.2),'#d9dde6',{golge:1,cizgi:.6});cz(g,h=>{h.moveTo(0,0);h.lineTo(7,1.6)},1.9);cz(g,h=>{h.moveTo(0,0);h.lineTo(7,1.6)},1,'#d9dde6')}

// ---- UZUN SECDE karakterleri
const SK='#f1c39c',SY='#efc6a4',PNT='#4a4668',mx=(a,b,k)=>a+(b-a)*k,mv=(a,b,k)=>[mx(a[0],b[0],k),mx(a[1],b[1],k)]
const takke=(g,y)=>sekil(g,y,'#fbf1dc',{golge:5,ic:h=>{h.strokeStyle='#d9b77c';h.lineWidth=.8;for(const r of[25.8,28.2]){h.beginPath();h.moveTo(-20,r);h.quadraticCurveTo(2,r+4.6,24,r);h.stroke()}h.fillStyle='#d9b77c';for(let i=-4;i<6;i++){h.beginPath();h.arc(i*4.4+1,32.4-Math.abs(i-.5)*.3,.7,0,7);h.fill()}}})
// yandan baş: 0 = boyun, yüz sağa bakar
function basYan(g,p){const T=p.yas?SY:SK,B=p.yas?'#e9e3dc':'#4a2c20',a=p.goz||0
kol(g,[[-4,-5],[0,8]],12,T);sekil(g,el(21,15,3.4,3),T,{golge:0})
sekil(g,el(4,18,17,17.4),T,{golge:6,ic:h=>{h.fillStyle=T;h.fillRect(16,12.6,6,5);h.fillStyle=B;h.beginPath();h.moveTo(-16,30);h.lineTo(1,28);h.quadraticCurveTo(1,20,0,9);h.quadraticCurveTo(-5,3,-9,0);h.lineTo(-16,0);h.fill();h.fillStyle='rgba(235,110,95,.4)';h.beginPath();h.ellipse(12,11.6,3.8,2.4,0,0,7);h.fill()}})
sekil(g,h=>{h.moveTo(-2,17);h.bezierCurveTo(-3,5,3,-4,13,-3.4);h.bezierCurveTo(20,-3,21.4,4,19.4,9.8);h.quadraticCurveTo(14,11.4,9.6,8.6);h.quadraticCurveTo(4,9,2,17);h.closePath()},B,{golge:3})
sekil(g,el(16.6,5.4,3.2,1.9,.1),p.yas?'#dba68c':'#e0a184',{golge:0,cizgi:.01});cz(g,h=>{const k=p.gul||0;h.moveTo(13.6,5.4+k*1.4);h.quadraticCurveTo(16.5,5.2-k*1.6,19.4,5.6+k*1.2)},1)
sekil(g,el(-1.4,16.4,3.7,4.7),T,{golge:2});cz(g,h=>{h.moveTo(-2.4,18.6);h.quadraticCurveTo(.4,17.6,-1.6,14.4)},.6)
if(a>.08)goz(g,12.6,17,3.3,4.2,{kapak:1-a,ten:T,bx:p.bx??-.6,by:p.by??.2});else cz(g,h=>{h.moveTo(9.4,17);h.quadraticCurveTo(12.8,(p.sik?18.6:13.6),16,16.8)},1.25)
cz(g,h=>{const k=p.kas||0;h.moveTo(8.8,22+k);h.quadraticCurveTo(13,24+k,17,21.8+k-(p.sik||0)*1.6)},1.7,p.yas?'#b7aca4':'#3a2118');if(p.yas||p.sik)cz(g,h=>{h.moveTo(6.6,18);h.lineTo(4.6,19);h.moveTo(6.6,16.2);h.lineTo(4.6,15.8)},.55,'#8c5a4a')
takke(g,h=>{h.moveTo(-13.6,24);h.bezierCurveTo(-13,41,19,42,21,23.4);h.quadraticCurveTo(4,28,-13.6,24);h.closePath()})}
const elYan=(g,x,y,T)=>{sekil(g,h=>{h.moveTo(x-5,y-2);h.quadraticCurveTo(x-5,y+3.6,x+1,y+3);h.lineTo(x+8,y+.6);h.quadraticCurveTo(x+9.6,y-1.8,x+7,y-2.2);h.closePath()},T,{golge:1.5,cizgi:.75});cz(g,h=>{h.moveTo(x+2,y+.2);h.lineTo(x+6.6,y-.8)},.55)}
// yandan namaz: e=0 dizde oturur, e=1 secde. 0 = diz hizası, zemin
export function namaz(g,p){const e=p.e,y=p.yas,T=y?SY:SK,F=y?'#6d8f9c':'#3f8fa8',F2=y?'#5c7c88':'#357d94',n=p.nefes||0,H=mv([-36,25],[-14,45],e),a=mx(1.42,-.33,e)+n*.004,co=Math.cos(a),si=Math.sin(a),L=(u,v)=>[H[0]+u*co-v*si,H[1]+u*si+v*co],Kz=[4,8]
const om=L(43,0),d=[mx(-4,25,e),mx(23,4.6,e)],di=[mx(-24,11,e),mx(38,20,e)]
kol(g,[om,[di[0]+6,di[1]+1],[d[0]+6,d[1]+1.6]],9,F2);elYan(g,d[0]+8,d[1]+1.8,T)
sekil(g,el(-59,7,4.6,7.4,.25),'#e9dcc6',{golge:2});kol(g,[[Kz[0]+3,Kz[1]+1],[-50,8]],13,'#3e3a59');kol(g,[H,Kz],18,PNT);kol(g,[Kz,[-52,7]],13,PNT);g.save();g.beginPath();g.arc(H[0],H[1],8.4,0,7);g.arc(Kz[0]-1,Kz[1],6,0,7);g.fillStyle=PNT;g.fill();g.restore()
const N=L(50,0);g.save();g.translate(...N);g.rotate(-mx(.06,1.9,e)-(p.egik||0));basYan(g,p);g.restore()
g.save();g.translate(...H);g.rotate(a);sekil(g,h=>{h.moveTo(-13,-7);h.bezierCurveTo(-18,15,4,17,26,16+n*.5);h.bezierCurveTo(44,15.5,53,10,53.5,3);h.bezierCurveTo(54,-7,45,-13,30,-12.4);h.bezierCurveTo(14,-12,0,-15,-13,-7)},F,{golge:8,ic:h=>{if(y){h.strokeStyle='rgba(30,40,60,.25)';h.lineWidth=.9;for(const x of[-4,4,12,20,28,36]){h.beginPath();h.moveTo(x,20);h.quadraticCurveTo(x+4,0,x,-18);h.stroke()}}}});g.restore()
if(p.binici)p.binici(g,[H[0]+15*co-14*si,H[1]+15*si+14*co],a)
kol(g,[om,di,d],10,F);elYan(g,d[0]+1,d[1]-1.4,T)}
// sırttaki çocuk: 0 = oturduğu yer
export function binici(g,p){const T='#f3c8a4',n=p.nefes||0,q=p.kol||0,w='#fbeed7'
const kl=(x0,k)=>{const h=[mx(x0>0?21:-15,x0>0?22:-23,k),mx(8,33,k)];kol(g,[[x0,20+n],[x0>0?21:-19,mx(12,18,k)],h],7,w);elC(g,h[0],h[1],mx(-1.2,1.3,k),T,x0>0?1:-1,.8)}
kl(-9,p.kol2??q)
sekil(g,h=>{h.moveTo(-6,26+n);h.bezierCurveTo(-13,25,-13,14,-13,0);h.quadraticCurveTo(0,-5,13,0);h.bezierCurveTo(13,14,13,25,6,26+n);h.closePath()},w,{golge:6,ic:h=>{h.fillStyle='#eaa92f';h.beginPath();h.moveTo(-9,17);h.lineTo(9,17);h.lineTo(14,8);h.lineTo(14,-8);h.lineTo(-14,-8);h.lineTo(-14,8);h.fill();h.strokeStyle=K;h.lineWidth=.7;h.beginPath();h.moveTo(-14,8);h.lineTo(-9,17);h.lineTo(9,17);h.lineTo(14,8);h.stroke();h.fillStyle='#d9573f';h.beginPath();h.arc(0,8,3,0,7);h.fill()}})
for(const s of[-1,1])cz(g,h=>{h.moveTo(s*7,17);h.lineTo(s*6,26)},2.2,'#c98a1f')
const b=p.bacak||0;kol(g,[[2,2],[15,1],[13+b*3,-16+b*3]],9,'#3f6a9e');sekil(g,el(16+b*4,-18+b*4,5.2,3.1,-.1+b*.3),'#d9573f',{golge:2})
kivirBas(g,{olcek:.86,gA:5.1,gB:6.2,...p},24+n);kl(9,q)}
// babanın önden başı
export function babaBas(g,p,yy){const T=p.yas?SY:SK,B=p.B||(p.yas?'#e9e3dc':'#4a2c20'),x=p.lx||0,y=p.ly||0;g.save();g.translate(p.bas||0,yy);g.rotate(p.egik||0)
for(const s of[-1,1])sekil(g,el(s*17+x*-.4,14+y*.3,3.4,4.4),T,{golge:2})
sekil(g,h=>{h.moveTo(0,-1);h.bezierCurveTo(-16,-1,-19,12,-17,21);h.bezierCurveTo(-14,36,14,36,17,21);h.bezierCurveTo(19,12,16,-1,0,-1)},T,{golge:6})
if(!p.biyik)sekil(g,h=>{h.moveTo(-17.8,14);h.quadraticCurveTo(-14,7.6,-8+x*.6,6.4+y*.6);h.quadraticCurveTo(x*1.1,9.4+y*.8,8+x*.6,6.4+y*.6);h.quadraticCurveTo(14,7.6,17.8,14);h.bezierCurveTo(18.6,2,10,-6,0,-6);h.bezierCurveTo(-10,-6,-18.6,2,-17.8,14);h.closePath()},B,{golge:4})
g.fillStyle='rgba(235,110,95,.36)';for(const s of[-1,1]){g.beginPath();g.ellipse(x+s*11,9.6+y*.5,3,1.9,0,0,7);g.fill()}
if(p.biyik)sekil(g,h=>{h.moveTo(x*1.2,8.4+y);h.bezierCurveTo(x-6,10.5+y,x-10,7+y,x-11,3.6+y);h.quadraticCurveTo(x-5,6.4+y,x*1.2,5.6+y);h.quadraticCurveTo(x+5,6.4+y,x+11,3.6+y);h.bezierCurveTo(x+10,7+y,x+6,10.5+y,x*1.2,8.4+y);h.closePath()},B,{golge:2,cizgi:.8});else sekil(g,el(x*1.15,2.4+y*.7,5,2.5+(p.ac||0)*1.4),p.yas?'#e2b096':'#d99a7c',{golge:0,cizgi:.01});agiz(g,x*1.15,2.8+y*.7,3.4,p)
for(const s of[-1,1]){goz(g,x+s*7,14.8+y,4.1,4.9,{...p,ten:T,egim:-s*(p.uz||0)*.2});cz(g,h=>{const k=p.kas||0,u=p.uz||0;h.moveTo(x+s*3,20.6+y+k+u*1.4);h.quadraticCurveTo(x+s*7,22.4+y+k,x+s*11.2,20.4+y+k-u)},1.7,p.yas?'#b7aca4':'#3a2118');if(p.yas)cz(g,h=>{h.moveTo(x+s*12,15.6+y);h.lineTo(x+s*14,16.6+y);h.moveTo(x+s*12,13.8+y);h.lineTo(x+s*14,13.4+y);h.moveTo(x+s*4.4,8.6+y);h.quadraticCurveTo(x+s*7,7.8+y,x+s*9.4,9+y)},.55,'#8c5a4a')}
if(p.yasG>0){g.fillStyle='rgba(150,215,255,.95)';g.beginPath();g.ellipse(x-8,9.4+y-p.yasG*3,1,1.5*Math.min(1,p.yasG*3),0,0,7);g.fill()}
cz(g,h=>{h.moveTo(x*1.35-1.6,11+y);h.quadraticCurveTo(x*1.35+.4,8.6+y,x*1.35+1.8,11+y)},1)
if(p.kasket){sekil(g,h=>{h.moveTo(-19,23);h.bezierCurveTo(-23,41,22,43,20,23);h.quadraticCurveTo(0,28,-19,23);h.closePath()},p.kasket,{golge:6});sekil(g,h=>{h.moveTo(-15,24.4);h.quadraticCurveTo(0,29,15,24.4);h.quadraticCurveTo(0,17.6,-15,24.4);h.closePath()},p.kasket,{golge:2})}else takke(g,h=>{h.moveTo(-17.8,23);h.bezierCurveTo(-17,43,17,43,17.8,23);h.quadraticCurveTo(0,28,-17.8,23);h.closePath()});g.restore()}
// önden, dizleri üstünde oturan: tip 'baba' | 'ogul'
export function diz(g,p){const bb=p.tip==='baba',T=bb?(p.yas?SY:SK):'#f3c8a4',M=bb?(p.yas?'#6d8f9c':'#3f8fa8'):'#eaa92f',J=bb?PNT:'#35517c',n=p.nefes||0
sekil(g,h=>{h.moveTo(-9,63+n);h.bezierCurveTo(-23,62+n,-23,47,-21,31);h.lineTo(-20,12);h.quadraticCurveTo(0,6,20,12);h.lineTo(21,31);h.bezierCurveTo(23,47,23,62+n,9,63+n);h.closePath()},M,{golge:9,ic:h=>{if(!bb){h.fillStyle='#fbeed7';h.fillRect(-26,30,52,4.4);h.fillStyle='#c8553d';h.fillRect(-26,36.4,52,2.2)}else{h.strokeStyle='rgba(30,30,60,.4)';h.lineWidth=.8;h.beginPath();h.moveTo(0,64);h.lineTo(0,8);h.stroke();h.fillStyle='#fbf1dc';for(const y of[50,40,30]){h.beginPath();h.arc(2.4,y,1.1,0,7);h.fill()}}}})
for(const s of[-1,1])sekil(g,h=>{h.moveTo(s*2,17);h.bezierCurveTo(s*12,23,s*30,19,s*32,9);h.bezierCurveTo(s*33,1,s*24,.6,s*16,.8);h.bezierCurveTo(s*6,.8,s*1,3,s*1,9);h.closePath()},J,{golge:6})
if(p.kucak)p.kucak(g)
const a=p.sol||[[-19,55],[-30,34],[-17,20]],b=p.sag||[[19,55],[30,34],[17,20]],bas=()=>{sekil(g,el(0,62+n,7.6,4),bb?(p.yas?'#5c7c88':'#357d94'):'#d8951f',{golge:2});bb?babaBas(g,p,62+n):kivirBas(g,{sakal:1,gA:4,gB:4.7,enX:.95,enY:1.05,...p},62+n)}
bas();const kl=(q,R,yon)=>{kol(g,[[q[0][0],q[0][1]+n],q[1],q[2]],10,M);if(p.dua){g.save();g.translate(q[2][0],q[2][1]);g.rotate(yon*.16);sekil(g,h=>{h.moveTo(-3.6,-3);h.lineTo(-3.8,5);for(const x of[-3.8,-1.9,0,1.9]){h.lineTo(x,9.6);h.quadraticCurveTo(x+.95,11.6,x+1.9,9.6)}h.lineTo(3.8,5);h.lineTo(3.6,-3);h.closePath()},T,{golge:2,cizgi:.75});cz(g,h=>{for(const x of[-1.9,0,1.9]){h.moveTo(x,5);h.lineTo(x,9)}h.moveTo(-2.6,1.6);h.quadraticCurveTo(0,3,2.6,1.4)},.5,'#b07a63');g.restore()}else elC(g,q[2][0],q[2][1],R,T,yon,1.05)}
kl(a,p.solR??-.9,1);kl(b,p.sagR??.9,-1)}

// AYAKTA: tip 'baba' (dede) | 'ogul'; 0 = zemin, boy yaklaşık 140
export function ayakta(g,p){const bb=p.tip==='baba',T=bb?(p.yas===0?SK:SY):'#f3c8a4',M=p.M||(bb?'#6d8f9c':'#eaa92f'),J=bb?PNT:'#35517c',n=p.nefes||0,L=s=>p.adim==null?0:Math.max(0,Math.sin(p.adim+(s>0?Math.PI:0)))*8*(p.adimG??1)
if(p.baston){const[x,y]=p.sol[2];cz(g,h=>{h.moveTo(x-1,1);h.lineTo(x-1,y+4);h.quadraticCurveTo(x-1,y+9,x+5,y+8)},4.2);cz(g,h=>{h.moveTo(x-1,1);h.lineTo(x-1,y+4);h.quadraticCurveTo(x-1,y+9,x+5,y+8)},2.5,'#9a5a38')}
if(!p.otur)for(const s of[-1,1]){const l=L(s);g.save();g.translate(0,l);sekil(g,h=>{h.moveTo(s*3,.6);h.lineTo(s*19,.6);h.bezierCurveTo(s*20,7,s*13,9,s*4,9);h.closePath()},bb?'#7a4a34':'#fbeed7',{golge:2});g.restore();kol(g,[[s*9.5,48],[s*9.5,11+l]],14,J)}
g.fillStyle=J;g.fillRect(-9,40,18,8);g.save();g.translate(0,46+(p.adim==null?0:Math.abs(Math.cos(p.adim))*1.6*(p.adimG??1)));g.rotate(-(p.yan||0));g.scale(1+.02*(p.cok||0),1-.05*(p.cok||0));g.translate(0,-46)
sekil(g,h=>{h.moveTo(-9,102+n);h.bezierCurveTo(-23,101+n,-23,86,-21,70);h.lineTo(-20,45);h.quadraticCurveTo(0,40,20,45);h.lineTo(21,70);h.bezierCurveTo(23,86,23,101+n,9,102+n);h.closePath()},M,{golge:9,ic:h=>{if(p.duz){}else if(!bb){h.fillStyle='#fbeed7';h.fillRect(-26,69,52,4.4);h.fillStyle='#c8553d';h.fillRect(-26,75.4,52,2.2)}else{h.strokeStyle='rgba(30,30,60,.4)';h.lineWidth=.8;h.beginPath();h.moveTo(0,104);h.lineTo(0,40);h.stroke();h.fillStyle='#fbf1dc';for(const y of[89,78,67,56]){h.beginPath();h.arc(2.4,y,1.1,0,7);h.fill()}}}})
if(p.otur)for(const s of[-1,1]){sekil(g,h=>{h.moveTo(s*5,12.6);h.lineTo(s*22,12.6);h.bezierCurveTo(s*23,19,s*16,21,s*6,21);h.closePath()},bb?'#7a4a34':'#fbeed7',{golge:2});kol(g,[[s*8,48],[s*12.5,45],[s*12.5,23]],15,J)}
const a=p.sol||[[-19,94],[-30,72],[-22,54]],b=p.sag||[[19,94],[30,72],[22,54]],kl=(q,R,yon)=>{kol(g,[[q[0][0],q[0][1]+n],q[1],q[2]],10,M);elC(g,q[2][0],q[2][1],R,T,yon,1.05)}
sekil(g,el(0,101+n,7.6,4),p.M2||(bb?'#5c7c88':'#d8951f'),{golge:2});if(p.arka)kl(b,p.sagR??-1.2,-1)
bb?babaBas(g,{yas:1,...p},101+n):p.tip==='damat'?damatBas(g,{gA:4,gB:4.7,enX:.95,enY:1.05,...p},101+n):kivirBas(g,{sakal:1,gA:4,gB:4.7,enX:.95,enY:1.05,...p},101+n)
if(!p.solYok)kl(a,p.solR??-1.9,1);if(!p.arka&&!p.sagYok)kl(b,p.sagR??1.9,-1);p.on&&p.on(g);g.restore()}
export const elCiz=(g,x,y,r,yas,yon=1)=>elC(g,x,y,r,yas?SY:'#f3c8a4',yon,1.05)

// SÖZ KUŞU: 0 = ayak, yüzü sağa; uc 0 konmuş – 1 uçuyor
export function sozKus(g,p){const A=p.ak?'#fffaf0':'#2d2438',B=p.ak?'#e9dfce':'#463a56',G=p.ak?'#c9b79c':'#5f5174',u=p.uc??1,f=p.faz||0,kn=Math.sin(f)
g.save();g.translate(0,u*Math.sin(f+1.4)*1.2);if(u<.6)for(const s of[-1.6,1.8])cz(g,h=>{h.moveTo(s,3);h.lineTo(s+.3,-.3);h.lineTo(s+2,-.4)},.8,'#d98a3a')
const kan=(o,s)=>{g.save();g.translate(-.5,9.4);g.rotate(mx(-.42,o+kn*.95,u));g.scale(1,s);sekil(g,h=>{const l=mx(9.5,17,u);h.moveTo(2.4,-1.6);h.bezierCurveTo(1,4.6,-l*.5,mx(3.4,6.4,u),-l,mx(.4,3.4,u));h.quadraticCurveTo(-l*.78,1,-l*.8,-.6);h.quadraticCurveTo(-l*.55,-.6,-l*.52,-2.4);h.quadraticCurveTo(-l*.25,-2.2,-l*.2,-3.6);h.quadraticCurveTo(1,-4,2.4,-1.6);h.closePath()},B,{golge:1.6,cizgi:.7});g.restore()}
if(u>.3)kan(-.55,-1)
sekil(g,h=>{h.moveTo(-6,9);h.lineTo(-17,12.4);h.lineTo(-14.6,9.2);h.lineTo(-17.4,7);h.lineTo(-5,5);h.closePath()},B,{golge:1.4,cizgi:.7})
sekil(g,h=>{h.moveTo(-8,8);h.bezierCurveTo(-7,1,4,.4,7.4,6);h.bezierCurveTo(9.4,9,13,11,11.6,15.6);h.bezierCurveTo(10,20.4,3,20,1.6,15);h.bezierCurveTo(0,12,-7,13,-8,8)},A,{golge:3,cizgi:.75,ic:h=>{h.fillStyle=G;h.globalAlpha=.5;h.beginPath();h.ellipse(5,4.6,6,3.6,.5,0,7);h.fill()}})
g.fillStyle='#fff';g.strokeStyle=K;g.lineWidth=.5;g.beginPath();g.arc(7.2,15.2,2.3,0,7);g.fill();g.stroke();g.fillStyle='#1d0f1c';g.beginPath();g.arc(7.9+(p.bak||0),15.1,1.25,0,7);g.fill();if(!p.ak)cz(g,h=>{h.moveTo(4.6,18.2);h.lineTo(9.6,16.6)},1.2,K)
const o=p.ot||0;sekil(g,h=>{h.moveTo(11,16.4);h.lineTo(16.6,14.6+o*1.6);h.lineTo(11.4,13.4);h.closePath()},'#f0a83c',{golge:0,cizgi:.6});if(o>.2)sekil(g,h=>{h.moveTo(11.4,13.8);h.lineTo(15.6,13-o*1.6);h.lineTo(10.6,12);h.closePath()},'#d98a3a',{golge:0,cizgi:.6})
kan(.35,1);g.restore()}
export const cayBardak=(g,x,y,s=1)=>{g.save();g.translate(x,y);g.scale(s,s);sekil(g,el(0,.6,6,1.5),'#fbf3e4',{golge:0,cizgi:.7});sekil(g,h=>{h.moveTo(-3.4,11);h.quadraticCurveTo(-1.4,6.6,-3.2,1.6);h.quadraticCurveTo(0,.4,3.2,1.6);h.quadraticCurveTo(1.4,6.6,3.4,11);h.closePath()},'#b8452a',{golge:1.4,cizgi:.7,ic:h=>{h.fillStyle='rgba(255,250,235,.75)';h.fillRect(-4,9.2,8,3)}});g.restore()}
export const sandalye=(g,x,y)=>{g.save();g.translate(x,y);for(const s of[-1,1])sekil(g,h=>h.roundRect(s*15-2,0,4,70,2),'#9a5a38',{golge:1.4});for(const b of[60,46,32])sekil(g,h=>h.roundRect(-15,b,30,7,3),'#b87346',{golge:1.6});g.restore()}

// ---- FİDAN: 0 = toprak yüzeyi; u 0 fidan – 1 koca ağaç; kuru 0–1
const rk=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mx(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('')
const yaprak=(g,x,y,r,b,renk)=>{g.save();g.translate(x,y);g.rotate(r);sekil(g,h=>{h.moveTo(0,0);h.bezierCurveTo(b*.25,b*.42,b*.75,b*.36,b,0);h.bezierCurveTo(b*.75,-b*.3,b*.25,-b*.34,0,0);h.closePath()},renk,{golge:1,cizgi:.7});cz(g,h=>{h.moveTo(1,0);h.lineTo(b*.72,0)},.45);g.restore()}
export function fidan(g,p={}){const q=p.kuru||0,t=p.t||0,s=Math.sin(t*1.7)*(1-q)*.8,H=mx(36,29,q),ux=mx(1,15,q)+s,uy=H,cx=mx(-1.5,-3,q),cy=mx(18,30,q),P=k=>[2*k*(1-k)*cx+k*k*ux,2*k*(1-k)*cy+k*k*uy]
const yol=h=>{h.moveTo(0,-1);h.quadraticCurveTo(cx,cy,ux,uy)};g.lineCap='round';cz(g,yol,3.1);cz(g,yol,1.7,rk('#8a5a38','#8d7457',q))
const L=[[.34,1,12],[.42,-1,12.5],[.58,1,13],[.66,-1,13],[.82,1,12],[.88,-1,11.5],[1,0,12]]
L.forEach(([k,y,b],i)=>{if(q>.75&&i%3===1&&!p.tam)return;const[x,z]=P(k),dik=y===0?1.45:y>0?.55:Math.PI-.55,sar=y===0?-1.1:y>0?-1.25:Math.PI+1.25;yaprak(g,x,z,mx(dik,sar,q)+.07*Math.sin(t*2+i)*(1-q),b*mx(1,.82,q),rk(i%2?'#5fae5a':'#74c265',i%2?'#a8794a':'#bb8c54',Math.min(1,q*1.25)))})}
export function kuruDal(g){const d=(L,w)=>{const f=h=>L.forEach((n,i)=>i?h.lineTo(...n):h.moveTo(...n));g.lineCap=g.lineJoin='round';cz(g,f,w+1.5);cz(g,f,w,'#8d7457')};d([[0,0],[-1.5,16],[2,30],[-1,46]],2.4);d([[-1.2,15],[-10,24],[-12,33]],1.5);d([[1.4,27],[11,35],[13,43]],1.5);d([[.6,37],[-7,43]],1.1);yaprak(g,13,43,-1.35,9,'#a8794a')}
const TAC=[[-58,150,38],[58,152,38],[-34,182,42],[36,184,42],[0,206,42],[-76,176,30],[76,178,30],[0,164,46],[-28,140,30],[30,140,30]]
export function agac(g,u,t=0){const H=mx(34,150,u),w=mx(1.6,11,u);if(u<.5){g.save();g.scale(mx(1,1.5,u*2),mx(1,2.2,u*2));fidan(g,{t});g.restore()}
if(u>.06){sekil(g,h=>{h.moveTo(-w*1.35,-2);h.bezierCurveTo(-w*.8,H*.3,-w*.75,H*.5,-w*.8,H);h.lineTo(w*.8,H);h.bezierCurveTo(w*.75,H*.5,w*.8,H*.3,w*1.35,-2);h.closePath()},'#9a6540',{golge:mx(1,6,u),cizgi:mx(.7,1.1,u)});if(u>.6)for(const s of[-1,1]){const f=h=>{h.moveTo(s*5,H*.62);h.quadraticCurveTo(s*22,H*.78,s*36,H)};cz(g,f,9.4);cz(g,f,7,'#9a6540')}
const c=Math.pow(Math.min(1,(u-.06)/.94),.8),B=TAC.map(([x,y,r],i)=>[x*c+Math.sin(t*.9+i)*1.2*c,H+(y-150)*c,Math.max(.1,r*c*(1+.012*Math.sin(t*1.3+i*2)))])
g.fillStyle=K;for(const[x,y,r]of B){g.beginPath();g.arc(x,y,r+1.1,0,7);g.fill()}
g.fillStyle='#4f9c52';for(const[x,y,r]of B){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
g.fillStyle='#6bb95f';for(const[x,y,r]of B){g.beginPath();g.arc(x-r*.1,y+r*.17,r*.78,0,7);g.fill()}
g.fillStyle='#8bd074';for(const[x,y,r]of B.slice(2,8)){g.beginPath();g.arc(x-r*.24,y+r*.36,r*.36,0,7);g.fill()}
g.lineCap='round';B.forEach(([x,y,r],i)=>{for(const[a,b]of[[.3,-.35],[-.4,-.2]])cz(g,h=>{h.arc(x+a*r,y+b*r,r*.13,Math.PI*1.1,Math.PI*1.9,false)},.8*c+.1,'#3a7f45')})}}
const toprak=(g,x,y,a)=>sekil(g,el(x,y,a,a*.2),'#6b4530',{golge:1,cizgi:.8})
export const TB=33,SB=46
export function poset(g){toprak(g,0,17,8.6);sekil(g,h=>{h.moveTo(-9,17);h.quadraticCurveTo(0,13.6,9,17);h.lineTo(7.4,.6);h.quadraticCurveTo(0,-1.2,-7.4,.6);h.closePath()},'#4a4058',{golge:3,cizgi:.9})}
export function teneke(g,pt=0){toprak(g,0,TB,15);sekil(g,h=>{h.moveTo(-15.4,TB);h.quadraticCurveTo(0,TB-5.4,15.4,TB);h.lineTo(15,1);h.quadraticCurveTo(0,-2.6,-15,1);h.closePath()},'#d8b13f',{golge:5,ic:h=>{h.fillStyle='#c64a36';h.fillRect(-16,8,32,14);h.fillStyle='#f7ecd2';h.beginPath();h.ellipse(0,15,7,5,0,0,7);h.fill();h.fillStyle='#7d9a45';h.beginPath();h.ellipse(-1.4,15,2.6,3.4,.5,0,7);h.fill();h.strokeStyle='rgba(80,40,20,.45)';h.lineWidth=.8;for(const y of[4.6,25.4]){h.beginPath();h.moveTo(-16,y);h.quadraticCurveTo(0,y-3.6,16,y);h.stroke()}h.fillStyle='rgba(140,70,30,.4)';for(const[x,y,a]of[[-11,3,3],[10,27,3.4],[12,6,2]]){h.beginPath();h.arc(x,y,a,0,7);h.fill()}}})
if(pt>0){for(const[a,b,o]of[[-7,9,3.4],[8,12,2.8]])sekil(g,h=>{h.moveTo(a-o*pt,TB-4.4);h.lineTo(a-o*.3,TB-13);h.lineTo(a-o*.7,TB-17);h.lineTo(a,b);h.lineTo(a+o*.5,TB-15);h.lineTo(a+o*.2,TB-11);h.lineTo(a+o*pt,TB-4.6);h.closePath()},'#6b4530',{golge:0,cizgi:.8});for(const s of[-1,1]){const f=h=>{h.moveTo(s*9,17);h.quadraticCurveTo(s*(9+10*pt),17,s*(10+12*pt),1);h.quadraticCurveTo(s*(12+14*pt),-1,s*(12+20*pt),-1.6)};g.lineCap='round';cz(g,f,5.4*pt);cz(g,f,3.8*pt,'#9a6540')}}}
export function saksi(g,toz=0){sekil(g,el(0,2.4,17,4),'#c99a3a',{golge:1.4});toprak(g,0,SB,20);sekil(g,h=>{h.moveTo(-24,SB+1);h.quadraticCurveTo(0,SB-7,24,SB+1);h.lineTo(23,SB-7);h.lineTo(19.6,SB-8);h.bezierCurveTo(30,30,20,12,10,8);h.lineTo(14,3);h.quadraticCurveTo(0,0,-14,3);h.lineTo(-10,8);h.bezierCurveTo(-20,12,-30,30,-19.6,SB-8);h.lineTo(-23,SB-7);h.closePath()},'#fbf6ee',{golge:6,ic:h=>{h.fillStyle='#e0b04a';h.fillRect(-26,SB-14.4,52,6);h.fillRect(-26,9,52,3);h.strokeStyle='#e0b04a';h.lineWidth=1.8;for(const s of[-1,1]){h.beginPath();h.moveTo(0,17);h.bezierCurveTo(s*4,26,s*16,29,s*13,21);h.bezierCurveTo(s*11,16,s*6,20,s*9,23);h.stroke()}h.fillStyle='#c9566a';h.beginPath();h.arc(0,24,3,0,7);h.fill()}})
for(const s of[-1,1]){const f=h=>{h.moveTo(s*22,33);h.bezierCurveTo(s*34,37,s*32,20,s*20,20)};g.lineCap='round';cz(g,f,3.6);cz(g,f,2.2,'#e0b04a')}
if(!toz)for(const[x,y,a]of[[17,42,3],[-13,30,2.2]]){g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?a*.28:a,q=i*Math.PI/4;g[i?'lineTo':'moveTo'](x+r*Math.sin(q),y+r*Math.cos(q))}g.fill()}
else{g.strokeStyle='rgba(120,100,90,.55)';g.lineWidth=.6;for(const f of[[-23,41,-6,46,3],[23,41,8,46,3]]){for(let i=0;i<f[4];i++){g.beginPath();g.moveTo(f[0],f[1]-i*3);g.quadraticCurveTo((f[0]+f[2])/2,f[1]-i*2,f[2]*(1-i*.18),f[3]+3+i);g.stroke()}}g.strokeStyle='#8f7f78';g.lineWidth=.9;g.beginPath();g.moveTo(-6,31);g.lineTo(-3,26);g.lineTo(-6,21);g.lineTo(-3,15);g.stroke()}}
// sulama kabı: 0 = kulp eli, ağzı sağa
export function kova(g,r=0){g.save();g.rotate(r);const f=h=>{h.moveTo(8,-12);h.lineTo(23,3)};g.lineCap='round';cz(g,f,5);cz(g,f,3.4,'#5a9bb0');sekil(g,h=>{h.moveTo(20,5.6);h.lineTo(26,-.4);h.lineTo(27.6,3.4);h.lineTo(24,7);h.closePath()},'#4a8295',{golge:0,cizgi:.8});sekil(g,h=>{h.moveTo(-8,-4);h.lineTo(9,-4);h.lineTo(10.6,-20);h.quadraticCurveTo(1,-22.4,-9.6,-20);h.closePath()},'#6db0c4',{golge:3,cizgi:1});const q=h=>{h.moveTo(-7,-5);h.quadraticCurveTo(0,5,8,-5)};cz(g,q,3);cz(g,q,1.7,'#4a8295');g.restore()}
export const bank=(g,x,a)=>{g.save();g.translate(x,0);for(const s of[-1,1])sekil(g,h=>h.roundRect(s*(a/2-9)-3,0,6,32,1),'#7a4a34',{golge:1.6});for(const y of[50,62])sekil(g,h=>h.roundRect(-a/2,y,a,8,2),'#b87346',{golge:2});sekil(g,h=>h.roundRect(-a/2-2,30,a+4,6,2),'#c98450',{golge:2});g.restore()}

// ---- ZARF: 0 = orta, kapağı yukarıda
export function zarf(g,p={}){const a=p.ac??1;if(a>0)sekil(g,h=>{h.moveTo(-14,9);h.lineTo(0,9+11*a);h.lineTo(14,9);h.closePath()},'#f3e3c4',{golge:1.4,cizgi:.9})
sekil(g,h=>h.roundRect(-14,-9,28,18,1),'#fffaf0',{golge:2.4,cizgi:.9});if(a>0){g.fillStyle='#8c7560';g.beginPath();g.moveTo(-13,8.6);g.lineTo(13,8.6);g.lineTo(0,3.4);g.fill()}
g.strokeStyle='rgba(120,90,70,.6)';g.lineWidth=.7;g.beginPath();g.moveTo(-13.6,-8.6);g.lineTo(0,1.6);g.lineTo(13.6,-8.6);g.stroke();if(!(a>0)){g.beginPath();g.moveTo(-13.6,8.6);g.lineTo(0,-2);g.lineTo(13.6,8.6);g.stroke();g.fillStyle='#c9473a';g.beginPath();g.arc(0,-1,2.2,0,7);g.fill()}}
export function kutu(g){sekil(g,h=>h.roundRect(-24,0,48,20,2.4),'#b8443a',{golge:4,ic:h=>{h.fillStyle='#e8c877';h.fillRect(-26,3.4,52,1.6);h.fillStyle='#f3e3c4';h.beginPath();h.ellipse(0,10.6,11,5.6,0,0,7);h.fill();h.fillStyle='#c98a45';for(const x of[-4.6,0,4.6]){h.beginPath();h.arc(x,10.6,2.5,0,7);h.fill()}h.fillStyle='rgba(110,60,40,.45)';for(const[x,y,r]of[[-19,14,2.4],[20,6,2],[16,15,1.3]]){h.beginPath();h.arc(x,y,r,0,7);h.fill()}}});sekil(g,h=>h.roundRect(-25.4,17,50.8,6.4,2),'#cf5a4c',{golge:1.8})}

export const kolCiz=(g,q,w,c)=>kol(g,q,w,c)
