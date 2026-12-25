# Anne Nedir?: kurgu, ses, altyazı. kullanım: python3 kurgu.py <iş klasörü>
import subprocess as sp,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
P=sys.argv[1]; SR=48000; FN='/mnt/skills/examples/canvas-design/canvas-fonts/Outfit-Bold.ttf'
f=lambda s:ImageFont.truetype(FN,s)
C1=float(sys.argv[2]); C2=float(sys.argv[3])   # klip2 kesmeleri: anne->görevli, görevli->çocuk
PL=[('A',0,2.3),('klip1',.35,10.9),('klip2',0,C1-.02),('klip2',C1+.05,C2-.06),('klip2',6.45,8.9),('klip3',.1,7.6),('B',0,3.4)]
bas=[];t=0
for p in PL: bas.append(t); t+=p[2]-p[1]
D=t; g=lambda i,s:bas[i]+s-PL[i][1]
# açılış ve kapanış zemini
sp.run(f'ffmpeg -y -loglevel error -ss 0.35 -i klip1.mp4 -frames:v 1 {P}/ilk.png',shell=True,check=True)
bg=Image.open(P+'/ilk.png').convert('RGB').resize((1080,1920)).filter(ImageFilter.GaussianBlur(26)).point(lambda v:int(v*.62)); bg.save(P+'/A.png'); Image.new('RGB',(1080,1920),'#08090c').save(P+'/B.png')
for a,s in (('A',2.3),('B',3.4)):
    sp.run(f"ffmpeg -y -loglevel error -loop 1 -i {P}/{a}.png -vf \"scale=2160:-1,zoompan=z='1+0.0008*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=1080x1920:fps=24\" -t {s} -r 24 -pix_fmt yuv420p -crf 14 -preset veryfast {P}/{a}.mp4",shell=True,check=True)
KAT=[]
def yaz(ad,a,b,L,golge=1):   # L: (x,y,metin,boy,renk,hiza)
    im=Image.new('RGBA',(1080,1920)); s=Image.new('RGBA',im.size); q=ImageDraw.Draw(s)
    if golge:
        for x,y,m,h,r,an in L: q.text((x,y),m,font=f(h),fill=(0,0,0,235),anchor=an,stroke_width=7,stroke_fill=(0,0,0,235))
        im.alpha_composite(s.filter(ImageFilter.GaussianBlur(8)))
    ust=Image.new('RGBA',im.size); d=ImageDraw.Draw(ust)
    for x,y,m,h,r,an in L: d.text((x,y),m,font=f(h),fill=r,anchor=an)
    im.alpha_composite(ust); im.save(f'{P}/{ad}.png'); KAT.append((ad,a,b))
yaz('t',0,bas[1]-.02,[(540,850,'Anne',250,'#ffffff','mm'),(540,1070,'Nedir?',170,'#f2b632','mm')])
alt=lambda ad,a,b,m,r='#ffffff':yaz(ad,a,b,[(540,1470,m,60,r,'mm')])
K='#ffd873'
alt('s0',g(1,.7),g(1,2.1),'Annen nasıl biri?'); alt('s1',g(1,3.55),g(1,4.75),'Çok uzun.',K); alt('s2',g(1,4.95),g(1,6.25),'Çok güçlü.',K); alt('s3',g(1,6.4),g(1,8.55),'Hiçbir şeyden korkmaz.',K)
alt('s4',g(4,7.2),g(4,8.6),'Demiştim.',K); alt('s5',g(5,3.15),g(5,4.4),'Korkma.'); alt('s6',g(5,4.6),g(5,6.1),'Ben buradayım.')
x=bas[6]
yaz('b0',x+.25,x+.8,[(110,760,'Anne:',150,'#f2b632','lm')],0)
yaz('b1',x+.8,D,[(110,760,'Anne:',150,'#f2b632','lm'),(110,930,'Korkudan titrerken',84,'#ffffff','lm'),(110,1040,'“korkma” diyen kişi.',84,'#ffffff','lm')],0)
yaz('f0',0,bas[1]-.02,[(540,1290,'@birivayetstudio',44,(255,255,255,170),'mm')]); yaz('f1',bas[1],x-.02,[(540,1385,'@birivayetstudio',40,(255,255,255,130),'mm')],0); yaz('f2',x+.25,D,[(110,1190,'@birivayetstudio',44,(255,255,255,170),'lm')],0)
# --- ses
def oku(d,a=0,b=None):
    c=['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(b-a)] if b else [])+['-i',d,'-vn','-ac','2','-ar',str(SR),'-f','f32le','-']; return np.frombuffer(sp.run(c,capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
N=int(D*SR); mix=np.zeros((N+SR*4,2)); muz=np.zeros((N+SR*4,2)); GA={}
for i,p in enumerate(PL):
    if len(p[0])==1: continue
    if p[0] not in GA:
        h=oku(p[0]+'.mp4'); GA[p[0]]=min(5,.085/np.percentile(np.sqrt(np.convolve((h**2).mean(1),np.ones(4800)/4800,'same')),97)); print(p[0],'kazanç',round(float(GA[p[0]]),2))
    s=oku(p[0]+'.mp4',p[1],p[2]+.12); n=int(.05*SR); s[:n]*=np.linspace(0,1,n)[:,None]; z=int(.12*SR); s[-z:]*=np.linspace(1,0,z)[:,None]; j=int(bas[i]*SR); s=s[:len(mix)-j]; mix[j:j+len(s)]+=s*GA[p[0]]
T=lambda s:np.arange(int(s*SR))/SR; rng=np.random.default_rng(3)
def piy(m,t,k=.06,s=5):
    q=T(s); f0=440*2**((m-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.5 for h in range(1,8)); w*=np.minimum(q/.006,1)*np.minimum((s-q)/.5,1); i=int(t*SR); w=w[:len(muz)-i]; pan=(m-60)/60; muz[i:i+len(w)]+=k*w[:,None]*[1-pan,1+pan]
for t,ns,k in ((.05,(48,64,67),.07),(1.15,(72,),.05),(g(1,8.9),(45,60),.05),(g(1,10.1),(64,),.045)): [piy(m,t,k) for m in ns]
y=bas[5]
for t,ns in ((y+.1,(41,57,60)),(y+1.5,(67,)),(y+2.6,(43,59)),(y+5.6,(64,)),(y+6.6,(62,)),(x+.25,(48,55,64)),(x+.8,(72,)),(x+1.9,(76,))): [piy(m,t,.065) for m in ns]
r=T(2.2); ir=rng.normal(size=(len(r),2))*np.exp(-r*2.6)[:,None]; ir/=np.sqrt((ir**2).sum(0)); L=len(muz)+len(ir)
mix+=muz+.45*np.fft.irfft(np.fft.rfft(muz,L,0)*np.fft.rfft(ir,L,0),L,0)[:len(muz)]
mix=mix[:N]; z=int(.6*SR); mix[-z:]*=np.linspace(1,0,z)[:,None]; mix/=max(1,np.abs(mix).max()/.95); mix.astype(np.float32).tofile(P+'/ses.raw')
# --- birleştirme
inp=[];fc=[]
for i,p in enumerate(PL):
    tek=len(p[0])==1; inp+=['-ss',str(p[1]),'-t',f'{p[2]-p[1]:.3f}','-i',f'{P}/{p[0]}.mp4' if tek else p[0]+'.mp4']
    fc.append(f"[{i}:v]"+('' if tek else 'scale=1080:1920:flags=lanczos,unsharp=5:5:0.5,eq=gamma=1.13:saturation=1.03,')+f"setsar=1,fps=24,format=yuv420p,setpts=PTS-STARTPTS[v{i}]")
n=len(PL); fc.append(''.join(f'[v{i}]' for i in range(n))+f'concat=n={n}:v=1[k]'); fc.append("[k]noise=alls=2:allf=t,vignette=PI/9[u]"); son='u'
for j,(ad,a,b) in enumerate(KAT): inp+=['-i',f'{P}/{ad}.png']; fc.append(f"[{son}][{n+j}:v]overlay=enable='between(t,{a:.3f},{b:.3f})'[o{j}]"); son=f'o{j}'
fc.append(f"[{son}]fade=out:st={D-.45:.2f}:d=0.45[z]"); inp+=['-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/ses.raw']
sp.run(['ffmpeg','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[z]','-map',f'{n+len(KAT)}:a','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-t',f'{D:.3f}','-c:v','libx264','-crf','20','-maxrate','11M','-bufsize','16M','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','anne-nedir.mp4'],check=True); print('süre',D,bas)
