k=open('../secde/karakter.js').read()
open('karakter.js','w').write(k+r"""
// AYAKTA: tip 'baba' (dede) | 'ogul'; 0 = zemin, boy yaklaşık 140
export function ayakta(g,p){const bb=p.tip==='baba',T=bb?SY:'#f3c8a4',M=bb?'#6d8f9c':'#eaa92f',J=bb?PNT:'#35517c',n=p.nefes||0
if(p.baston){const[x,y]=p.sol[2];cz(g,h=>{h.moveTo(x-1,1);h.lineTo(x-1,y+4);h.quadraticCurveTo(x-1,y+9,x+5,y+8)},4.2);cz(g,h=>{h.moveTo(x-1,1);h.lineTo(x-1,y+4);h.quadraticCurveTo(x-1,y+9,x+5,y+8)},2.5,'#9a5a38')}
for(const s of[-1,1]){sekil(g,h=>{h.moveTo(s*3,.6);h.lineTo(s*19,.6);h.bezierCurveTo(s*20,7,s*13,9,s*4,9);h.closePath()},bb?'#7a4a34':'#fbeed7',{golge:2});kol(g,[[s*9.5,48],[s*9.5,11]],14,J)}
g.fillStyle=J;g.fillRect(-9,40,18,8)
sekil(g,h=>{h.moveTo(-9,102+n);h.bezierCurveTo(-23,101+n,-23,86,-21,70);h.lineTo(-20,45);h.quadraticCurveTo(0,40,20,45);h.lineTo(21,70);h.bezierCurveTo(23,86,23,101+n,9,102+n);h.closePath()},M,{golge:9,ic:h=>{if(!bb){h.fillStyle='#fbeed7';h.fillRect(-26,69,52,4.4);h.fillStyle='#c8553d';h.fillRect(-26,75.4,52,2.2)}else{h.strokeStyle='rgba(30,30,60,.4)';h.lineWidth=.8;h.beginPath();h.moveTo(0,104);h.lineTo(0,40);h.stroke();h.fillStyle='#fbf1dc';for(const y of[89,78,67,56]){h.beginPath();h.arc(2.4,y,1.1,0,7);h.fill()}}}})
const a=p.sol||[[-19,94],[-30,72],[-22,54]],b=p.sag||[[19,94],[30,72],[22,54]],kl=(q,R,yon)=>{kol(g,[[q[0][0],q[0][1]+n],q[1],q[2]],10,M);elC(g,q[2][0],q[2][1],R,T,yon,1.05)}
sekil(g,el(0,101+n,7.6,4),bb?'#5c7c88':'#d8951f',{golge:2});if(p.arka)kl(b,p.sagR??-1.2,-1)
bb?babaBas(g,{yas:1,...p},101+n):kivirBas(g,{sakal:1,gA:4,gB:4.7,enX:.95,enY:1.05,...p},101+n)
if(!p.solYok)kl(a,p.solR??-1.9,1);if(!p.arka&&!p.sagYok)kl(b,p.sagR??1.9,-1)}
export const elCiz=(g,x,y,r,yas,yon=1)=>elC(g,x,y,r,yas?SY:'#f3c8a4',yon,1.05)
""")
