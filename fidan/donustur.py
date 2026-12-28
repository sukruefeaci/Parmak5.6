k=open('../agiz/karakter.js').read()
def r(a,b,n=1):
    global k; assert a in k,a[:70]; k=k.replace(a,b,n)
i=k.index('export function damatBas');j=k.index('export function kucuk') if k.index('export function kucuk')>i else len(k)
k=k[:i]+k[i:j].replace("'#2f2533'","(p.sac||'#2f2533')").replace("'#5b4a60'","(p.sac2||'#5b4a60')")+k[j:]
i=k.index('export function ayakta');a,k=k[:i],k[i:]
r("T=bb?SY:","T=bb?(p.yas===0?SK:SY):")
r("for(const s of[-1,1]){sekil(g,h=>{h.moveTo(s*3,.6)","if(!p.otur)for(const s of[-1,1]){sekil(g,h=>{h.moveTo(s*3,.6)")
r("const a=p.sol||","if(p.otur)for(const s of[-1,1]){sekil(g,h=>{h.moveTo(s*5,12.6);h.lineTo(s*22,12.6);h.bezierCurveTo(s*23,19,s*16,21,s*6,21);h.closePath()},bb?'#7a4a34':'#fbeed7',{golge:2});kol(g,[[s*8,48],[s*12.5,45],[s*12.5,23]],15,J)}\nconst a=p.sol||")
k=a+k+r"""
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
"""
open('karakter.js','w').write(k)
