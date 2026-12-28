import re
k=open('../dort-cumle/karakter.js').read()
def r(a,b,n=None):
    global k; assert a in k,a[:70]; k=k.replace(a,b) if n is None else k.replace(a,b,n)
# renk seçenekleri
r("const T=T1,H=H1,n=p.nefes||0,a1","const T=T1,H=p.H||H1,n=p.nefes||0,a1")
r("S=p.yas?'#5f9a94':'#2f8f86',S2=p.yas?'#457a75':'#247169'","S=p.S||(p.yas?'#5f9a94':'#2f8f86'),S2=p.S2||(p.yas?'#457a75':'#247169')")
i=k.index("export function babaBas"); a,b=k[:i],k[i:]
b=b.replace("B=p.yas?'#e9e3dc':'#4a2c20'","B=p.B||(p.yas?'#e9e3dc':'#4a2c20')",1)
s="sekil(g,h=>{h.moveTo(-17.8,14)"; assert s in b; b=b.replace(s,"if(!p.biyik)"+s,1)
s="sekil(g,el(x*1.15,2.4+y*.7,5,2.5"; assert s in b
b=b.replace(s,"if(p.biyik)sekil(g,h=>{h.moveTo(x*1.2,8.4+y);h.bezierCurveTo(x-6,10.5+y,x-10,7+y,x-11,3.6+y);h.quadraticCurveTo(x-5,6.4+y,x*1.2,5.6+y);h.quadraticCurveTo(x+5,6.4+y,x+11,3.6+y);h.bezierCurveTo(x+10,7+y,x+6,10.5+y,x*1.2,8.4+y);h.closePath()},B,{golge:2,cizgi:.8});else "+s,1)
s="takke(g,h=>{h.moveTo(-17.8,23)"; assert s in b
b=b.replace(s,"if(p.kasket){sekil(g,h=>{h.moveTo(-19,23);h.bezierCurveTo(-23,41,22,43,20,23);h.quadraticCurveTo(0,28,-19,23);h.closePath()},p.kasket,{golge:6});sekil(g,h=>{h.moveTo(-15,24.4);h.quadraticCurveTo(0,29,15,24.4);h.quadraticCurveTo(0,17.6,-15,24.4);h.closePath()},p.kasket,{golge:2})}else "+s,1)
k=a+b
r("M=bb?'#6d8f9c':'#eaa92f',J=bb?PNT:'#35517c',n=p.nefes||0\nif(p.baston)","M=p.M||(bb?'#6d8f9c':'#eaa92f'),J=bb?PNT:'#35517c',n=p.nefes||0\nif(p.baston)")
r("if(!bb){h.fillStyle='#fbeed7';h.fillRect(-26,69","if(p.duz){}else if(!bb){h.fillStyle='#fbeed7';h.fillRect(-26,69")
r("bb?'#5c7c88':'#d8951f',{golge:2});if(p.arka)","p.M2||(bb?'#5c7c88':'#d8951f'),{golge:2});if(p.arka)")
r("bb?babaBas(g,{yas:1,...p},101+n):kivirBas","bb?babaBas(g,{yas:1,...p},101+n):p.tip==='damat'?damatBas(g,{gA:4,gB:4.7,enX:.95,enY:1.05,...p},101+n):kivirBas")
# damadın başı: düz saç, ince bıyık
i=k.index("export function kivirBas");j=k.index("const isaretEl"); d=k[i:j].replace("kivirBas","damatBas")
u=d.index("const B=[[");v=d.index("\n",u)
d=d[:u]+"sekil(g,h=>{h.moveTo(-17.6,15);h.bezierCurveTo(-23,40,-8,43,3,41);h.bezierCurveTo(20,42,21,28,17.6,15);h.bezierCurveTo(16.4,22,15,25,12,27.6);h.quadraticCurveTo(-2,24.6,-9,30);h.quadraticCurveTo(-16,26,-17.6,15);h.closePath()},'#2f2533',{golge:4});cz(g,h=>{h.moveTo(-6,38);h.quadraticCurveTo(4,39.6,11,35.6)},.8,'#5b4a60')"+d[v:]
d=d.replace("agiz(g,x*1.15,4+y*.7,3.2,p)","agiz(g,x*1.15,3+y*.7,3.2,p);sekil(g,h=>{h.moveTo(x-6.4,5.2+y);h.quadraticCurveTo(x,9+y,x+6.4,5.2+y);h.quadraticCurveTo(x,6.4+y,x-6.4,5.2+y);h.closePath()},'#2f2533',{golge:0,cizgi:.5})")
k=k[:j]+d+k[j:]
k+=r"""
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
"""
open('karakter.js','w').write(k)
