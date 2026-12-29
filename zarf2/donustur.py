import re
k=open('../zarf/karakter.js').read()
i=k.index('export function ayakta');j=k.index('export const elCiz');a,d,b=k[:i],k[i:j],k[j:]
def r(x,y):
    global d; assert x in d,x[:60]; d=d.replace(x,y,1)
r("n=p.nefes||0\n","n=p.nefes||0,L=s=>p.adim==null?0:Math.max(0,Math.sin(p.adim+(s>0?Math.PI:0)))*8*(p.adimG??1)\n")
r("if(!p.otur)for(const s of[-1,1]){sekil","if(!p.otur)for(const s of[-1,1]){const l=L(s);g.save();g.translate(0,l);sekil")
r(";kol(g,[[s*9.5,48],[s*9.5,11]],14,J)}",";g.restore();kol(g,[[s*9.5,48],[s*9.5,11+l]],14,J)}")
r("g.fillStyle=J;g.fillRect(-9,40,18,8)","g.fillStyle=J;g.fillRect(-9,40,18,8);g.save();g.translate(0,46+(p.adim==null?0:Math.abs(Math.cos(p.adim))*1.6*(p.adimG??1)));g.rotate(-(p.yan||0));g.scale(1+.02*(p.cok||0),1-.05*(p.cok||0));g.translate(0,-46)")
z=d.rindex("kl(b,p.sagR??1.9,-1)}");d=d[:z]+"kl(b,p.sagR??1.9,-1);p.on&&p.on(g);g.restore()}"+d[z+len("kl(b,p.sagR??1.9,-1)}"):]
k=a+d+b
# kıvırcık başa gözyaşı
i=k.index('export function kivirBas');j=k.index('export function damatBas');h=k[i:j]
x="if(p.ufle>0)";assert x in h
h=h.replace(x,"if(p.yasG>0){g.fillStyle='rgba(150,215,255,.95)';for(const s of p.yas2?[-1,1]:[-1]){g.beginPath();g.ellipse(x+s*8.4,8.6+y-p.yasG*4,1.1,1.7*Math.min(1,p.yasG*3),0,0,7);g.fill()}}"+x,1)
k=k[:i]+h+k[j:]+"\nexport const kolCiz=(g,q,w,c)=>kol(g,q,w,c)\n"
open('karakter.js','w').write(k)
