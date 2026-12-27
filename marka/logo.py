# Bi Rivayet: film tarzı logo (profil 1080x1080 + yatay saydam)
from PIL import Image,ImageDraw,ImageFont
import sys
F='/mnt/skills/examples/canvas-design/canvas-fonts/'; S=2
def harf(d,x,y,t,fn,s,tr,c):
    f=ImageFont.truetype(F+fn,s*S); w=sum(f.getlength(h)+tr*S for h in t)-tr*S; X=x*S-w/2
    for h in t: d.text((X,y*S),h,font=f,fill=c,anchor='ls'); X+=f.getlength(h)+tr*S
def profil(bg,c,ad):
    im=Image.new('RGB',(1080*S,1080*S),bg); d=ImageDraw.Draw(im)
    harf(d,540,580,'Bi',SER,350,0,c); harf(d,540,775,'RİVAYET',SER,142,12,c)
    im.resize((1080,1080),Image.LANCZOS).save(ad)
SER='LibreBaskerville-Regular.ttf'; SAN='InstrumentSans-Regular.ttf'
profil('#0a0b0e','#f0ebe0','marka/logo-koyu.png'); profil('#f0ebe0','#14151a','marka/logo-acik.png')
im=Image.new('RGBA',(1600*S,420*S),(240,235,224,0)); d=ImageDraw.Draw(im); harf(d,800,230,'Bİ RİVAYET',SER,150,22,(240,235,224,255)); harf(d,800,330,'KISA FİLM',SAN,44,16,(240,235,224,190)); im.resize((1600,420),Image.LANCZOS).save('marka/logo-yatay-saydam.png')
