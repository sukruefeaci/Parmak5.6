# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,json,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
K,P=sys.argv[1:3]; SR=48000; D=45.5; BAS=[.5,6.0,12.7,24.6,31.0,37.6]
Y='/mnt/skills/examples/canvas-design/canvas-fonts/'; f=lambda n,b:ImageFont.truetype(Y+n+'.ttf',b); A,B,C=f('InstrumentSans-Regular',62),f('LibreBaskerville-Regular',70),f('InstrumentSans-Regular',36)
G=[json.load(open(f'ses/{i}.json')) for i in range(6)]
# altyazı: (parça, ilk kelime, son kelime, yazı)
S=[(0,0,4,'Annen “yemek yedin mi?” dedi.'),(0,5,7,'Sen “öf” dedin.'),(1,0,1,'İki harf.'),(1,2,3,'Sen unuttun.'),(1,4,8,'O, kapının arkasında|biraz bekledi.'),(2,0,1,'Üç yaşındaydın.'),(2,2,5,'“Anne, bu ne?” dedin.'),(2,6,7,'“Kuş” dedi.'),(2,8,10,'Kırk kere sordun.'),(2,11,14,'Kırk kere “kuş” dedi.'),(2,15,18,'Bir kere “öf” demedi.'),(3,0,2,'Şimdi o soruyor:'),(3,3,6,'“Oğlum, yemek yedin mi?”'),(3,7,10,'Az önce de sormuştu.'),(4,0,0,'Allah buyurdu:'),(5,0,1,'“Yemedim anne.”'),(5,2,4,'“Beraber yiyelim mi?”')]
R=[]
for i,a,b,y in S:
    s=BAS[i]+G[i][a][1]; e=BAS[i]+G[i][b][2]+.35; R.append([s-.05,e,[(t,A,1575+(j-(y.count('|')))*78,255) for j,t in enumerate(y.split('|'))]])
for a,b in zip(R,R[1:]): a[1]=min(a[1],b[0]-.02)
R[14][1]=31.75
R+=[[24.35,26.0,[('Yıllar sonra',f('LibreBaskerville-Regular',52),1465,240)]],[31.85,36.8,[('“Yanında yaşlanırlarsa,',f('LibreBaskerville-Regular',64),1385,255),('onlara ‘öf’ bile deme.”',f('LibreBaskerville-Regular',64),1480,255),('İsrâ Suresi, 23. ayetten',C,1575,230)]],[41.1,46,[('Bugün sana aynı şeyi sorarsa,',f('LibreBaskerville-Regular',50),1445,255),('ilk kez soruyormuş gibi',f('LibreBaskerville-Regular',50),1520,255),('cevap ver.',f('LibreBaskerville-Regular',50),1595,255)]]]
def yaz(L):
    im=Image.new('RGBA',(1080,1920)); g=Image.new('RGBA',im.size)
    for t,fo,y,al in L: assert ImageDraw.Draw(g).textlength(t,font=fo)<960,t; ImageDraw.Draw(g).text((540,y),t,font=fo,fill=(45,18,30,235),anchor='mm')
    b=g.filter(ImageFilter.GaussianBlur(5)); im.alpha_composite(g.filter(ImageFilter.GaussianBlur(24))); im.alpha_composite(b); im.alpha_composite(b)
    for t,fo,y,al in L: ImageDraw.Draw(im).text((540,y),t,font=fo,fill=(240,235,224,al),anchor='mm')
    return im
def pm(im): a=np.asarray(im).astype(np.float32); return a[...,:3]*a[...,3:]/255,a[...,3:]/255
q=np.clip((np.arange(1920)-1210)/330,0,1); z=np.zeros((1920,1080,4),np.uint8); z[...,:3]=(38,16,34); z[...,3]=(170*q*q*(3-2*q))[:,None]; Z=Image.fromarray(z); Z.alpha_composite(yaz([('@birivayetstudio',C,1680,235)])); ZC,ZA=pm(Z)
W=[(a,b,*pm(yaz(L)),(.6 if n>=17 else .15)) for n,(a,b,L) in enumerate(R)]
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
for i,b in enumerate(BAS): koy(oku(f'ses/{i}.mp3'),b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
fx('kapi_ac',0,.16); fx('tabak',7.72,.13); fx('kapi_kapa',8.72,.2); fx('kus',11.95,.16); fx('kus',24.0,.11); fx('kus',42.6,.09); fx('kasik',41.6,.14)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(5.6,[45,52,57,60]),(8.8,[41,48,57,60]),(12.0,[48,55,64,67]),(14.4,[43,55,62,67]),(16.8,[45,57,60,64]),(19.2,[41,53,60,65]),(21.4,[43,55,59,62]),(24.1,[45,52,60,64]),(27.0,[41,48,57,60]),(31.0,[38,50,57,65]),(33.6,[43,50,59,65]),(36.6,[48,55,64,67]),(39.0,[41,53,60,69]),(41.2,[43,55,62,71]),(43.2,[48,55,64,72])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76,12.0),(79,13.2),(76,14.4),(74,15.6),(72,16.8),(76,19.2),(74,21.4),(72,22.6),(72,36.6),(76,37.8),(77,39.0),(76,40.2),(79,41.2),(77,42.4),(76,43.2),(84,44.2)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*1.25; son*=np.minimum(1,(D-np.arange(N)/SR)/.8)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
if len(sys.argv)>3: sys.exit()
o=sp.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','anneye-of-demek.mp4'],stdin=sp.PIPE)
with ThreadPoolExecutor(4) as p:
    for i in range(0,int(D*30),40):
        for b in p.map(kare,range(i,min(i+40,int(D*30)))): o.stdin.write(b)
o.stdin.close(); assert o.wait()==0
