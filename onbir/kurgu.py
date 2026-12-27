# On Bir Saniye: kurgu, ses, altyazı. kullanım: python3 kurgu.py <iş klasörü>
import subprocess as sp,sys,json,numpy as np,glob,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
sys.path.insert(0,'../anne'); from yazi import harf,yum,kare,SER,SAN,F,KREM
P=sys.argv[1]; SR=48000
f=lambda s,w=0:ImageFont.truetype(F+SAN,s)
# kaynak, başlangıç, bitiş, büyütme, renk
PL=[('A',0,3.4,1,''),('klip1',.5,1.9,1,'eq=gamma=.95'),('klip1',3.2,4.75,1.12,'eq=gamma=.95'),('klip1',4.75,8.0,1,'eq=gamma=1.13:saturation=1.04'),('klip2',.3,9.3,1,'eq=gamma=1.06'),('klip4',.1,1.65,1,'eq=gamma=1.1'),('klip3',1.4,4.7,1,'eq=gamma=1.04'),('klip5',.5,7.5,1,'eq=gamma=1.13:saturation=1.04'),('B',0,3.6,1,'')]
bas=[];t=0
for p in PL: bas.append(t); t+=p[2]-p[1]
D=t; g=lambda i,s:bas[i]+s-PL[i][1]
# --- arama ekranı
bg=Image.open('genc1.jpg').resize((1080,1920)).filter(ImageFilter.GaussianBlur(60)).point(lambda v:int(v*.55)); av=Image.open('baba1.jpg'); W,H=av.size; av=av.crop((int(W*.2),int(H*.05),int(W*.8),int(H*.05)+int(W*.6))).resize((380,380)); m=Image.new('L',(760,760)); ImageDraw.Draw(m).ellipse((4,4,756,756),fill=255); m=m.resize((380,380))
def ekran(ust,say,bitti,ad):
    im=bg.copy(); d=ImageDraw.Draw(im); im.paste(av,(350,400),m)
    d.text((540,880),'Babam',font=f(104,600),fill='#ffffff',anchor='mm'); d.text((540,985),ust,font=f(42),fill='#b8c4d0',anchor='mm'); d.text((540,1160),say,font=f(170,600),fill='#ff6a5a' if bitti else '#ffffff',anchor='mm')
    d.ellipse((465,1290,615,1440),fill='#5a2a2c' if bitti else '#e5372c'); d.rounded_rectangle((502,1353,578,1377),14,fill='#ffffff'); im.save(f'{P}/{ad}.png')
ekran('sesli arama','00.09',0,'e0'); ekran('sesli arama','00.10',0,'e1'); ekran('sesli arama','00.11',0,'e2'); ekran('arama sona erdi','00.11',1,'e3')
open(P+'/e.txt','w').write(''.join(f"file '{P}/e{i}.png'\nduration {s}\n" for i,s in enumerate((.75,.95,.95,.75)))+f"file '{P}/e3.png'\n")
sp.run(f'ffmpeg -y -loglevel error -f concat -safe 0 -i {P}/e.txt -vf "fps=24,scale=2160:-1,zoompan=z=\'1+0.0006*on\':x=\'iw/2-iw/zoom/2\':y=\'ih/2-ih/zoom/2\':d=1:s=1080x1920:fps=24" -t 3.4 -pix_fmt yuv420p -crf 14 {P}/A.mp4',shell=True,check=True)
# --- üst katmanlar
KAT=[]
def kat(ad,a,b,ciz):
    im=Image.new('RGBA',(1080,1920)); ciz(im,ImageDraw.Draw(im)); im.save(f'{P}/{ad}.png'); KAT.append((ad,a,b))
def alt(ad,a,b,s,yan=0,y=1490):
    k=Image.new('RGB',(1080,1920)); [harf(k,540,y+n*70,l,SAN,54,.5,1,(255,255,255)) for n,l in enumerate(s.split('|'))]; k=k.convert('L'); im=Image.new('RGBA',k.size)
    g_=Image.new('RGBA',k.size); g_.putalpha(k.filter(ImageFilter.GaussianBlur(5)).point(lambda v:min(150,v*2))); im.alpha_composite(g_); u=Image.new('RGBA',k.size,(245,242,235,255)); u.putalpha(k); im.alpha_composite(u); im.save(f'{P}/{ad}.png'); KAT.append((ad,a,b))
def hap(ad,a,b,s,v=0):
    def c(im,d):
        d.rounded_rectangle((330,150,750,240),45,fill=(10,12,16,150)); d.ellipse((364,186,382,204),fill='#5fbf83'); d.text((404,195),'Babam',font=f(38),fill='#f5f2eb',anchor='lm'); d.text((716,195),s,font=f(38 if s[0].isdigit() else 32),fill='#f5f2eb' if v or not s[0].isdigit() else '#cfcbc2',anchor='rm')
    kat(ad,a,b,c)
V1=.08; V2=g(3,5.64)+.25; V3=g(4,.3)+.45
alt('s0',V1,3.35,'Babam benimle en fazla|on bir saniye konuşur.',0,1545); 
alt('s1',g(1,.7),g(1,1.9),'İyi misin?',1); alt('s2',g(2,3.5),g(2,4.72),'İyi.',1); alt('s3',g(3,4.78),g(3,5.8),'Annene veriyorum.',1)
alt('s4',V2,V2+2.45,'Yıllarca beni|merak etmediğini sandım.'); alt('s5',V3,V3+3.15,'Bir gün annem|telefonu kapatmayı unuttu.')
alt('s6',g(4,4.65),g(4,5.85),'Sesi kısıktı.',1); alt('s7',g(4,5.9),g(4,7.1),'Üşütmüş mü?',1); alt('s8',g(4,7.15),g(4,8.55),'Montu var mı, sordun mu?',1)
hap('h0',g(4,8.6),bas[5]-.02,'aranıyor…'); alt('s9',g(5,.4),g(5,1.6),'Annene veriyorum.',1); alt('s10',g(6,1.7),g(6,2.9),'Yok baba.'); alt('s11',g(6,3.4),g(6,4.65),'Seni aradım.')
x=bas[7]; hap('h1',x+.5,x+1.7,'00.08'); hap('h2',x+1.7,x+2.7,'00.09'); hap('h3',x+2.7,x+3.7,'00.10'); hap('h4',x+3.7,x+4.8,'00.11'); hap('h5',x+4.8,bas[8]-.02,'00.12',1)
# --- filigran: altyazının hemen üstünde, kırpılamaz
def fil(ad,a,b,y):
    k=Image.new('RGB',(1080,1920)); harf(k,540,y,'@birivayetstudio',SAN,32,5,1,(255,255,255)); u=Image.new('RGBA',k.size,(255,255,255,255)); u.putalpha(k.convert('L').point(lambda v:int(v*.5))); u.save(f'{P}/{ad}.png'); KAT.append((ad,a,b))
fil('f0',0,bas[1]-.03,1710); fil('f1',bas[1]-.02,bas[8]-.02,1395)
# --- kapanış: siyah ekran yok, son karenin bulanığı
sp.run(f'ffmpeg -y -loglevel error -ss 7.45 -i klip5.mp4 -frames:v 1 {P}/son.png',shell=True,check=True)
z0=Image.open(P+'/son.png').convert('RGB').resize((270,480)); nt=z0.resize((1080,1920),Image.LANCZOS); bl=z0.filter(ImageFilter.GaussianBlur(14)).resize((1080,1920),Image.BICUBIC).point(lambda v:int(v*.36+30))
for n in range(90):
    q=n/24; im=Image.blend(nt,bl,yum((q+.1)/.6)); al=lambda b:yum((q-b)/.7)
    harf(im,540,800,'ON BİR SANİYE',SER,42,14,al(.1)*.8); harf(im,540,930,'Bugün anneni değil,',SER,66,1,al(.6)); harf(im,540,1034,'onu ara.',SER,66,1,al(1.2)); harf(im,540,1230,'@birivayetstudio',SAN,34,5,al(1.2)*.65); im.save(kare(P+'/Bk',n))
sp.run(f"ffmpeg -y -loglevel error -r 24 -i {P}/Bk/%03d.png -pix_fmt yuv420p -crf 12 -preset veryfast {P}/B.mp4",shell=True,check=True)
# --- ses
def oku(d,a=0,b=None):
    c=['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(b-a)] if b else [])+['-i',d,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-']; return np.frombuffer(sp.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
N=int(D*SR); mix=np.zeros((N+SR*4,2))
def ek(s,t,k=1): i=int(t*SR); s=s[:len(mix)-i]; mix[i:i+len(s)]+=s*k
def rms(a): return np.sqrt((a**2).mean())+1e-9
def seviye(a,h=.085): e=np.abs(a).mean(1); on=e>e.max()*.08; return a*h/rms(a[on])
for i,p in enumerate(PL):
    if p[0] in 'AB': continue
    s=oku(p[0]+'.mp4',p[1],p[2]+.12); n=int(.05*SR); s[:n]*=np.linspace(0,1,n)[:,None]; z=int(.12*SR); s[-z:]*=np.linspace(1,0,z)[:,None]
    k=.075/np.percentile(np.sqrt(np.convolve((s**2).mean(1),np.ones(4800)/4800,'same')),97) if i not in(7,) else 1.0
    print(p[0],'kazanç',round(float(k),2)); ek(s,bas[i],min(k,5))
for d,t in (('00.mp3',V1),('01.mp3',V2),('02.mp3',V3)): ek(seviye(oku(d)),t)
rng=np.random.default_rng(3); T=lambda s:np.arange(int(s*SR))/SR
def bip(t,s,f0,k): q=T(s); e=np.minimum(1,np.minimum(q/.01,(s-q)/.01)); ek((np.sin(2*np.pi*f0*q)*e)[:,None]*[1,1],t,k)
for i in range(3): bip(2.68+i*.2,.11,450,.045)
bip(g(4,8.55),bas[5]-g(4,8.55),450,.035)
muz=np.zeros((N+SR*4,2))
def piy(m,t,k=.05,s=5):
    q=T(s); f0=440*2**((m-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.5 for h in range(1,8)); w*=np.minimum(q/.006,1)*np.minimum((s-q)/.5,1); i=int(t*SR); w=w[:len(muz)-i]; pan=(m-60)/60; muz[i:i+len(w)]+=k*w[:,None]*[1-pan,1+pan]
for t,ns in ((.3,(45,)),(1.6,(64,)),(3.5,(41,60)),(5.2,(64,)),(7.0,(48,67)),(8.3,(64,)),(9.7,(43,62)),(11.0,(67,)),(12.3,(59,))): [piy(m,t) for m in ns]
x=bas[7]
for t,ns in ((x-1.1,(64,)),(x+.2,(41,60)),(x+1.5,(67,)),(x+2.7,(48,64)),(x+4.8,(53,69,76)),(bas[8]+.1,(48,64)),(bas[8]+1.2,(72,))): [piy(m,t,.065,5) for m in ns]
r=T(2.2); ir=rng.normal(size=(len(r),2))*np.exp(-r*2.6)[:,None]; ir/=np.sqrt((ir**2).sum(0)); L=len(muz)+len(ir)
yan=np.fft.irfft(np.fft.rfft(muz,L,0)*np.fft.rfft(ir,L,0),L,0)[:len(muz)]; mix+=muz+.45*yan
mix=mix[:N]; z=int(.7*SR); mix[-z:]*=np.linspace(1,0,z)[:,None]; mix/=max(1,np.abs(mix).max()/.95); (mix.astype(np.float32)).tofile(P+'/ses.raw')
# --- birleştirme
inp=[];fc=[]
for i,p in enumerate(PL):
    inp+=['-ss',str(p[1]),'-t',f'{p[2]-p[1]:.3f}','-i',f'{P}/{p[0]}.mp4' if p[0] in 'AB' else p[0]+'.mp4']
    z=p[3]; fc.append(f"[{i}:v]"+(f"scale={int(1080*z/2)*2}:{int(1920*z/2)*2}:flags=lanczos,crop=1080:1920:(iw-1080)/2:(ih-1920)*0.25,unsharp=5:5:0.5,{p[4]}," if p[0]!='A' and p[0]!='B' else 'eq=gamma=1.08,' if p[0]=='B' else '')+f"setsar=1,fps=24,format=yuv420p,setpts=PTS-STARTPTS[v{i}]")
n=len(PL); fc.append(''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1[k]'); fc.append(f"[k]noise=alls=2:allf=t,eq=gamma=1.1[u]"); son='u'
for j,(ad,a,b) in enumerate(KAT): inp+=['-i',f'{P}/{ad}.png']; fc.append(f"[{son}][{n+j}:v]overlay=enable='between(t,{a:.3f},{b:.3f})'[o{j}]"); son=f'o{j}'
inp+=['-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/ses.raw']
sp.run(['ffmpeg','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map',f'[{son}]','-map',f'{n+len(KAT)}:a','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-t',f'{D:.3f}','-c:v','libx264','-crf','20','-maxrate','11M','-bufsize','16M','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','on-bir-saniye.mp4'],check=True); print('süre',D,bas)
