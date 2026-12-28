# of-cizgi'deki karakter ve odadan bu filmin dosyalarını kurar
s=open('../of-cizgi/karakter.js').read()
def r(a,b,n=1):
    global s; assert s.count(a)>=1,a[:70]; s=s.replace(a,b)
r("const sekil=","export const sekil="); 
# anne: kafa ayrı işlev, kollar serbest
r("export function anne(g,p){const T='#f1c39c',S='#2f8f86',S2='#247169',H='#cc5a3f',n=p.nefes||0","const T1='#f1c39c',H1='#cc5a3f'\nexport function anne(g,p){const T=T1,H=H1,n=p.nefes||0,a1=p.sol||[[-15,119],[-25,98],p.tabak===0?[-6,93]:[-13,95]],a2=p.sag||[[15,119],[26,99],p.tabak===0?[6,92]:[14,95]],ty=q=>q.map((v,i)=>i===0?[v[0],v[1]+n]:v)")
r("kol(g,[[-15,119+n],[-25,98],[-13,95]],9.4,H)","kol(g,ty(a1),9.4,H)")
r("kol(g,[[15,119+n],[26,99],[14,95]],9.4,H);elC(g,10,95.5+n*.6,P*.97,T,1,1.05);elC(g,-14.5,95.5+n*.6,.1,T,1,1.05)","kol(g,ty(a2),9.4,H);elC(g,a2[2][0]-4,a2[2][1]+.5+n*.6,p.sagR??P*.97,T,1,1.05);elC(g,a1[2][0]-1.5,a1[2][1]+.5+n*.6,p.solR??.1,T,1,1.05)")
r("// baş\ng.save();g.translate(p.bas||0,126+n);","anneBas(g,p,126+n)}\nexport function anneBas(g,p,yy){const T=p.yas?'#efc6a4':T1,S=p.yas?'#5f9a94':'#2f8f86',S2=p.yas?'#457a75':'#247169'\ng.save();g.translate(p.bas||0,yy);")
r("h.fillStyle='#6a4230';h.beginPath();h.moveTo(-17,33)","h.fillStyle=p.yas?'#d5cdc8':'#6a4230';h.beginPath();h.moveTo(-17,33)")
r("1.5,'#4b2c22');cz(g,h=>{h.moveTo(x+s*11.4,13+y);h.lineTo(x+s*13,12.2+y)},.5)}","1.5,p.yas?'#a39892':'#4b2c22');if(!p.genc)cz(g,h=>{h.moveTo(x+s*11.4,13+y);h.lineTo(x+s*13,12.2+y)},.5);if(p.yas){cz(g,h=>{h.moveTo(x+s*11,15.4+y);h.lineTo(x+s*13,16+y);h.moveTo(x+s*4,7.4+y);h.quadraticCurveTo(x+s*7,6.6+y,x+s*9.4,8+y);h.moveTo(x+s*6.6,5.4+y);h.quadraticCurveTo(x+s*8.4,2.4+y,x+s*6.8,-.4+y)},.5,'#8c5a4a');cz(g,h=>h.ellipse(x+s*6.4,14.2+y,5.7,6.1,0,0,2*P),.95,'#8a5528')}if(p.yasG>0&&s<0){g.fillStyle='rgba(150,215,255,.95)';g.beginPath();g.ellipse(x+s*7.4,8.6+y-(s>0?p.yasG*4:0),1,1.5*Math.min(1,p.yasG*3),0,0,7);g.fill()}}if(p.yas){cz(g,h=>{h.moveTo(x-1.2,14.4+y);h.quadraticCurveTo(x,15.4+y,x+1.2,14.4+y)},.95,'#8a5528');cz(g,h=>{h.moveTo(x-5,26.6+y);h.quadraticCurveTo(x,27.6+y,x+5,26.6+y)},.45,'#8c5a4a')}")
# çocuk: kafa ayrı işlev
r("g.save();g.translate(p.bas||0,33+n);g.rotate(p.egik||0)\nfor(const s of[-1,1])sekil(g,el(s*17","kivirBas(g,p,33+n)\n@@\nfor(const s of[-1,1])sekil(g,el(s*17")
i=s.index("@@"); j=s.index("\nconst ty=(p.tel||0)"); kafa=s[i+2:j]; s=s[:i]+s[j+1:]
kafa=kafa.replace("4.7,5.7,","p.gA||4.7,p.gB||5.7,").replace("h.globalCompositeOperation='source-over'}","h.globalCompositeOperation='source-over'}if(p.sakal){h.fillStyle='rgba(95,58,44,.24)';h.beginPath();h.moveTo(-20,14);h.quadraticCurveTo(-13,9.5,-8,8);h.quadraticCurveTo(x,9.4+y,8,8);h.quadraticCurveTo(13,9.5,20,14);h.lineTo(20,-6);h.lineTo(-20,-6);h.fill()}")
s+="""
export function kivirBas(g,p,yy){const T='#f3c8a4',x=p.lx||0,y=p.ly||0,s0=p.olcek||1
g.save();g.translate(p.bas||0,yy);g.rotate(p.egik||0);g.scale(s0*(p.enX||1),s0*(p.enY||1))"""+kafa+"""}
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
"""
open('karakter.js','w').write(s)
f=open('../of-cizgi/film.js').read()
a=f.index("// karakter düzlemleri"); oda=f[:a].replace("import {anne,cocuk,tabakCiz,tuval} from './karakter.js'","import {anne,anneBas,cocuk,kucuk,ogul,yasli,kus,kolTabak,tabakCiz,tuval,sekil} from './karakter.js'")
open('film.js','w').write(oda+open('sahne.js.txt').read())
