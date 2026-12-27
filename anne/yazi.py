# sinema yazıları: harf aralıklı film başlığı, sade altyazı, kapanış kartı, kapak
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import os
F='/mnt/skills/examples/canvas-design/canvas-fonts/'; SER='LibreBaskerville-Regular.ttf'; SAN='InstrumentSans-Regular.ttf'; KREM=(240,235,224)
def harf(im,x,y,t,fn,s,tr,al=1,c=KREM):   # 2x çizim: hareket pürüzsüz
    f=ImageFont.truetype(F+fn,s*2); w=sum(f.getlength(h)+tr*2 for h in t)-tr*2; X=x*2-w/2; k=Image.new('L',(2160,s*5)); d=ImageDraw.Draw(k)
    for h in t: d.text((X,s*3),h,font=f,fill=255,anchor='ls'); X+=f.getlength(h)+tr*2
    k=k.resize((1080,s*5//2),Image.LANCZOS).point(lambda v:int(v*al)); im.paste(Image.new('RGB',k.size,c),(0,int(y-s*1.5)),k)
yum=lambda a:(lambda z:z*z*(3-2*z))(max(0,min(1,a)))
def kare(ad,n): os.makedirs(ad,exist_ok=True); return f'{ad}/{n:03d}.png'
def acilis(ilk,ad,n=55):
    src=Image.open(ilk).convert('RGB').resize((1080,1920),Image.LANCZOS); kc=src.resize((540,960))
    for i in range(n):
        t=i/24; k=yum((t-1.45)/.8); r=16*(1-k)
        im=src.copy() if r<.05 else kc.filter(ImageFilter.GaussianBlur(r)).resize((1080,1920),Image.BICUBIC)
        L=.50+.50*k; T=34*(1-k); im=im.point(lambda v:int(v*L+T)); al=yum((t+.12)/.45)*(1-yum((t-1.35)/.5))
        harf(im,540,950,'ANNE NEDİR?',SER,88,17+4*t,al); harf(im,540,1056,'@birivayetstudio',SAN,34,5,al*.75); im.save(kare(ad,i))
def kapanis(son,ad,n=94):   # siyah ekran yok: son karenin bulanığı tam kareyi doldurur (kenarlık algılanmasın)
    z0=Image.open(son).convert('RGB').resize((270,480)); nt=z0.resize((1080,1920),Image.LANCZOS); bl=z0.filter(ImageFilter.GaussianBlur(14)).resize((1080,1920),Image.BICUBIC).point(lambda v:int(v*.34+30))
    for i in range(n):
        t=i/24; im=Image.blend(nt,bl,yum((t+.1)/.6)); a=lambda b:yum((t-b)/.7)
        harf(im,540,800,'ANNE',SER,46,18,a(.1)*.8); harf(im,540,930,'Korkudan titrerken',SER,66,1,a(.6)); harf(im,540,1034,'“korkma” diyen kişi.',SER,66,1,a(1.2)); harf(im,540,1230,'@birivayetstudio',SAN,34,5,a(1.2)*.65); im.save(kare(ad,i))
def kapak(src,ad):
    im=Image.open(src).convert('RGB').resize((1080,1920)); g=Image.new('L',(1,1920)); [g.putpixel((0,y),int(225*yum((y-950)/550))) for y in range(1920)]
    im.paste(Image.new('RGB',im.size,(6,7,9)),(0,0),g.resize(im.size)); harf(im,540,1330,'ANNE NEDİR?',SER,92,18); harf(im,540,1430,'KISA FİLM',SAN,34,14,.75); im.save(ad)
