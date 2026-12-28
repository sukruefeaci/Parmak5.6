# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,json,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
K,P=sys.argv[1:3]; SR=48000; D=45.5; BAS=[.5,4.9,7.9,14.1,23.1,30.0,36.2]; ARA=(2.04,.55)  # ilk cümlede 'Kalkmadı'dan önce uzun es
Y='/mnt/skills/examples/canvas-design/canvas-fonts/'; f=lambda n,b:ImageFont.truetype(Y+n+'.ttf',b); A,B,C=f('InstrumentSans-Regular',62),f('LibreBaskerville-Regular',70),f('InstrumentSans-Regular',36)
G=[json.load(open(f'ses/{i}.json')) for i in range(7)]
for w in G[0]:
    if w[1]>ARA[0]: w[1]+=ARA[1]; w[2]+=ARA[1]
# altyazı: (parça, ilk kelime, son kelime, yazı)
S=[(0,0,2,'Baban secdeye gitti.'),(0,3,3,'Kalkmadı.'),(1,0,2,'Çünkü sen sırtındaydın.'),(2,0,1,'Dört yaşındaydın.'),(2,2,4,'Onu at sanıyordun.'),(2,5,9,'O, sen inene kadar bekledi.'),(3,0,2,'Bunu Peygamberimizden|öğrenmişti.'),(3,3,7,'Torunu sırtına binince|secdeyi uzatmış.'),(4,0,1,'Yıllar geçti.'),(4,2,5,'Baban yine secdeye gitti.'),(4,6,8,'Bu kez kalkamadı.'),(5,0,3,'Sırtında sen yoktun artık.'),(5,4,5,'Yıllar vardı.'),(6,0,2,'“Acele etme baba.”'),(6,3,4,'“Ben beklerim.”')]
R=[]
for i,a,b,y in S:
    s=BAS[i]+G[i][a][1]; e=BAS[i]+G[i][b][2]+.35; R.append([s-.05,e,[(t,A,1575+(j-(y.count('|')))*78,255) for j,t in enumerate(y.split('|'))]])
for a,b in zip(R,R[1:]): a[1]=min(a[1],b[0]-.02)
LB=lambda b:f('LibreBaskerville-Regular',b)
R+=[[19.75,22.95,[('“Acele ettirmek',LB(64),1385,255),('istemedim.”',LB(64),1480,255),('Hz. Muhammed (s.a.v.)  ·  Nesâî, Tatbîk, 82',C,1580,235)]],[40.4,46,[('O seni bekledi.',LB(58),1495,255),('Şimdi sıra sende.',LB(58),1585,255)]]]
def yaz(L):
    im=Image.new('RGBA',(1080,1920)); g=Image.new('RGBA',im.size)
    for t,fo,y,al in L: assert ImageDraw.Draw(g).textlength(t,font=fo)<960,t; ImageDraw.Draw(g).text((540,y),t,font=fo,fill=(45,18,30,235),anchor='mm')
    b=g.filter(ImageFilter.GaussianBlur(5)); im.alpha_composite(g.filter(ImageFilter.GaussianBlur(24))); im.alpha_composite(b); im.alpha_composite(b)
    for t,fo,y,al in L: ImageDraw.Draw(im).text((540,y),t,font=fo,fill=(240,235,224,al),anchor='mm')
    return im
def pm(im): a=np.asarray(im).astype(np.float32); return a[...,:3]*a[...,3:]/255,a[...,3:]/255
q=np.clip((np.arange(1920)-1210)/330,0,1); z=np.zeros((1920,1080,4),np.uint8); z[...,:3]=(38,16,34); z[...,3]=(170*q*q*(3-2*q))[:,None]; Z=Image.fromarray(z); Z.alpha_composite(yaz([('@birivayetstudio',C,1680,235)])); ZC,ZA=pm(Z)
W=[(a,b,*pm(yaz(L)),(.6 if n>=15 else .15)) for n,(a,b,L) in enumerate(R)]
def kare(i):
    t=i/30; a=np.asarray(Image.open(f'{K}/{i:04d}.jpg')).astype(np.float32); a=a*(1-ZA)+ZC
    for s,e,c,al,d in W:
        k=min(1,max(0,(t-s)/d),max(0,(e-t)/.15)) if s<=t<=e else 0
        if k>0: a=a*(1-al*k)+c*k
    return a.clip(0,255).astype(np.uint8).tobytes()
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    if i==0: q=int(ARA[0]*SR); x=np.concatenate([x[:q],np.zeros(int(ARA[1]*SR),np.float32),x[q:]])
    koy(x,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
fx('kumas',.3,.12); fx('saat',2.3,.1); fx('gulus',6.75,.2); fx('gulus',10.0,.1); fx('gece',16.3,.05); fx('sabah',23.6,.06); fx('kumas',24.7,.12); fx('kumas',34.0,.12); fx('sabah',39.8,.07)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(4.7,[48,55,64,67]),(7.4,[41,53,60,65]),(9.6,[48,55,64,67]),(11.9,[43,55,62,67]),(14.1,[45,52,60,64]),(16.8,[41,48,57,60]),(19.7,[48,55,60,64]),(23.0,[43,50,59,62]),(25.0,[45,52,57,60]),(27.6,[41,48,57,60]),(30.0,[45,52,57,60]),(32.2,[38,50,57,65]),(34.4,[43,50,59,65]),(36.2,[48,55,64,67]),(38.4,[41,53,60,69]),(40.4,[43,55,62,71]),(42.8,[48,55,64,72])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76,4.7),(79,5.9),(77,7.4),(76,9.6),(74,11.9),(72,14.1),(76,19.7),(74,21.4),(72,30.0),(74,32.2),(76,36.2),(77,38.4),(79,40.4),(77,41.6),(76,42.8),(84,44.0)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*1.25; son*=np.minimum(1,(D-np.arange(N)/SR)/.8)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
if len(sys.argv)>3: sys.exit()
o=sp.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','uzun-secde.mp4'],stdin=sp.PIPE)
with ThreadPoolExecutor(4) as p:
    for i in range(0,int(D*30),40):
        for b in p.map(kare,range(i,min(i+40,int(D*30)))): o.stdin.write(b)
o.stdin.close(); assert o.wait()==0
