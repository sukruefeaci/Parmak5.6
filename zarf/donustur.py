k=open('../fidan/karakter.js').read()+r"""
// ---- ZARF: 0 = orta, kapağı yukarıda
export function zarf(g,p={}){const a=p.ac??1;if(a>0)sekil(g,h=>{h.moveTo(-14,9);h.lineTo(0,9+11*a);h.lineTo(14,9);h.closePath()},'#f3e3c4',{golge:1.4,cizgi:.9})
sekil(g,h=>h.roundRect(-14,-9,28,18,1),'#fffaf0',{golge:2.4,cizgi:.9});if(a>0){g.fillStyle='#8c7560';g.beginPath();g.moveTo(-13,8.6);g.lineTo(13,8.6);g.lineTo(0,3.4);g.fill()}
g.strokeStyle='rgba(120,90,70,.6)';g.lineWidth=.7;g.beginPath();g.moveTo(-13.6,-8.6);g.lineTo(0,1.6);g.lineTo(13.6,-8.6);g.stroke();if(!(a>0)){g.beginPath();g.moveTo(-13.6,8.6);g.lineTo(0,-2);g.lineTo(13.6,8.6);g.stroke();g.fillStyle='#c9473a';g.beginPath();g.arc(0,-1,2.2,0,7);g.fill()}}
export function kutu(g){sekil(g,h=>h.roundRect(-24,0,48,20,2.4),'#b8443a',{golge:4,ic:h=>{h.fillStyle='#e8c877';h.fillRect(-26,3.4,52,1.6);h.fillStyle='#f3e3c4';h.beginPath();h.ellipse(0,10.6,11,5.6,0,0,7);h.fill();h.fillStyle='#c98a45';for(const x of[-4.6,0,4.6]){h.beginPath();h.arc(x,10.6,2.5,0,7);h.fill()}h.fillStyle='rgba(110,60,40,.45)';for(const[x,y,r]of[[-19,14,2.4],[20,6,2],[16,15,1.3]]){h.beginPath();h.arc(x,y,r,0,7);h.fill()}}});sekil(g,h=>h.roundRect(-25.4,17,50.8,6.4,2),'#cf5a4c',{golge:1.8})}
"""
open('karakter.js','w').write(k)
