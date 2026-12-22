# konuşma + tamamı kodla üretilen ortam, efekt ve müzik
import json, subprocess, sys, wave
import numpy as np
SR=44100; Z=json.load(open('zaman.json')); K=Z['kesme']; D=Z['sure']; N=int(D*SR); t=np.arange(N)/SR; rg=np.random.default_rng(4); R=Z['rep']
def filt(x,lo,hi):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4)),len(x))
def env(p): x,y=zip(*p); return np.interp(t,x,y)
def Q(s): return np.arange(int(s*SR))/SR
def gur(n): return rg.standard_normal(n)
out=np.zeros((N,2)); muz=np.zeros((N,2)); say=np.zeros(N); eko=np.zeros(N)
def ekle(x,b,k=1,pan=0,h=None):
    h=out if h is None else h; b=int(b*SR); n=min(len(x),N-b)
    if n>0: h[b:b+n,0]+=x[:n]*k*(1-pan*.5); h[b:b+n,1]+=x[:n]*k*(1+pan*.5)
KIS={25:1.05,26:1.1}
for r in R:
    i=r['id']; a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'../ses/{i:02d}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).astype(float)
    if i==29: a=filt(a,420,2900); a=np.tanh(a/np.abs(a).max()*3)*.5+filt(gur(len(a)),900,3000)*.02
    v=a[np.abs(a)>.02*np.abs(a).max()/.5]; a=a/np.sqrt(np.mean(v**2))*.15*KIS.get(i,1); b=int(r['bas']*SR); n=min(len(a),N-b); say[b:b+n]+=a[:n]
    if i in (10,12,19,21,22,24,28):
        for d,k in ((.11,.2),(.23,.12),(.37,.08)) if i>=19 else ((.15,.14),(.31,.09)): q=b+int(d*SR); m=min(len(a),N-q); eko[q:q+m]+=a[:m]*k
duck=1-.5*np.clip(filt(np.abs(say),0,3)*14,0,1)
# yağmur
g=env([(0,.35),(K['kart']-.02,.35),(K['kart']+.02,0),(K['sokak']-.1,0),(K['sokak']+.05,1),(K['telefon'],1),(K['telefon']+.06,.32),(K['giris'],.32),(K['giris']+.3,.85),(K['kapattik'],.75),(K['borc'],.32),(K['hastane'],.3),(K['hastane']+.1,.05),(K['su'],.05),(K['su']+.1,.3),(K['dugun'],.3),(K['dugun']+.1,0),(K['deger'],0),(K['deger']+.1,.3),(K['karart'],.3),(K['bos'],.35),(K['bos']+.05,.9),(K['odendi'],.8),(K['odendi']+.2,.25),(K['kapida']-.05,.25),(K['kapida'],1),(K['kapattik2'],.85),(K['kapattik2']+.1,.35),(K['kalem'],.3),(K['kalem']+.5,.12),(K['son'],0),(D,0)])
for c in (0,1):
    d=np.zeros(N); p=rg.integers(0,N-900,int(56*D)); d[p]=rg.random(len(p))*1.2; out[:,c]+=(filt(gur(N),500,7000)*.05+filt(gur(N),90,500)*.05+filt(d,1500,6000)*.35)*g*duck
def zil(f,s): q=Q(s); return sum(a*np.sin(2*np.pi*f*m*q)*np.exp(-q*d) for m,a,d in [(1,.5,3.2),(2.01,.35,4.5),(2.76,.3,6),(4.07,.2,8),(5.4,.12,11)])*np.minimum(q*900,1)
def cingirak(b,s=1):
    for k,(o,v) in enumerate([(0,.2),(.17,.13),(.36,.15),(.55,.08),(.75,.05)]): ekle(zil((1480+(k%2)*46)*s,1.8),b+o,v,.2)
def kum(b,k,s=2.8): q=Q(s); ekle(np.sin(2*np.pi*(46*q+30*(1-np.exp(-q*9))/9))*np.exp(-q*1.8)+filt(gur(len(q)),60,500)*np.exp(-q*9)*.7,b,k)
def esinti(b,s,k,lo=250,hi=2600): q=Q(s); ekle(filt(gur(len(q)),lo,hi)*np.sin(np.pi*q/s)**2,b,k)
def yukselen(b,s,k): q=Q(s); ekle((filt(gur(len(q)),400,5000)*.5+np.sin(2*np.pi*(110*q+130*q**2/s))*.25)*(q/s)**2.5,b,k)
def kalp(b,k):
    for o,v in ((0,1),(.24,.7)): q=Q(.35); ekle(np.sin(2*np.pi*(44*q+4*(1-np.exp(-q*30))))*np.exp(-q*13),b+o,k*v)
def ciz(b,s,k=.16):
    q=Q(s); x=filt(gur(len(q)),1800,7500)*np.clip(np.sin(2*np.pi*5.3*q)+np.sin(2*np.pi*8.1*q+1)*.6+.2,0,1.4); ekle(x*np.minimum(q*20,1)*np.minimum((s-q)*20,1),b,k,.2)
def tik(a,b,k=.05):
    for j,s in enumerate(np.arange(a,b,1.0)): q=Q(.05); ekle(np.sin(2*np.pi*(2300 if j%2 else 1900)*q)*np.exp(-q*150),s,k,-.3)
def can(b,k): q=Q(4.5); ekle(sum(a*np.sin(2*np.pi*f*q)*np.exp(-q*d) for f,a,d in [(131,.5,.8),(262,.3,1.1),(311,.25,1.4),(393,.18,1.8),(524,.12,2.4),(786,.06,4)])*np.minimum(q*400,1),b,k)
# kanca
ciz(.15,2.1,.2); kum(0,.5); kum(K['h_golge']+.95,.55); yukselen(K['h_elif']+.2,K['kart']-K['h_elif']-.2,.28); kum(K['kart'],.8)
for b in np.arange(2.3,7.8,.86): kalp(b,.4)
# ana sahne
cingirak(K['can']-.05); esinti(K['giris']-.15,.9,.3,200,1400)
for o in (.35,.95): q=Q(.2); ekle(np.sin(2*np.pi*70*q)*np.exp(-q*28)+filt(gur(len(q)),200,900)*np.exp(-q*45)*.4,K['giris']+o,.32)
tik(K['kapattik']+.3,K['defter']+2.5); esinti(K['defter']-.05,1,.4); kum(K['defter']+.72,.6); tik(K['gormedim'],K['hastane'],.045); esinti(K['oku']-.1,.5,.3,900,5000); kum(K['omur']+.6,.3)
for a in ('hastane','eski','sabah','dugun','bebek'): esinti(K[a]-.3,.8,.2,500,5000)
for b in np.arange(K['hastane']+.2,K['eski'],.84): q=Q(.12); ekle(np.sin(2*np.pi*960*q)*np.minimum(q*200,1)*np.minimum((.12-q)*200,1),b,.045)
ciz(K['eski2']+.1,2.1,.12)
for b,f in ((.3,3100),(.55,3500),(.8,3000),(1.9,3300),(2.15,3700)): q=Q(.13); ekle(np.sin(2*np.pi*(f*q+500*np.sin(q*60)/60))*np.sin(np.pi*q/.13)**2,K['sabah']+b,.035,.5)
for b in np.arange(K['dugun']+.1,K['bebek']-.1,.23): q=Q(.1); ekle(filt(gur(len(q)),900,3500)*np.exp(-q*50),b,.05,rg.uniform(-1,1))
tik(K['su'],K['karart'],.05)
for k_ in ('saat1','saat2'): q=Q(.3); ekle(np.sin(2*np.pi*180*q)*np.exp(-q*30)+filt(gur(len(q)),800,4000)*np.exp(-q*70),K[k_]+.45,.35)
# ışık titremesi, karanlık
q=Q(1.0); ekle(np.sign(np.sin(2*np.pi*100*q))*(np.sin(q*40)>.1)*.3,K['karart']-.85,.1); kum(K['karart'],.75); esinti(K['karart'],1.4,.35,80,700)
for b in np.arange(K['amca']+.1,K['odendi'],.95): kalp(b,.32)
q=Q(.6); ekle(filt(gur(len(q)),900,6000)*np.minimum(q*30,1)*np.exp(-((q-.3)/.22)**2),K['odendi']+.35,.3); kum(K['odendi']+1.38,.6,1.2); q=Q(.12); ekle(filt(gur(len(q)),200,3000)*np.exp(-q*40),K['odendi']+1.4,.8)
ciz(K['yaz']+.5,2.3,.2); kum(K['yaz']+2.75,.45)
for b in np.arange(K['yaz']+.2,K['saat2'],.74): kalp(b,.42)
for o in (.75,1.75): can(K['saat2']+o,.5)
yukselen(K['saat2']+.3,2.2,.3); cingirak(K['kapida']-.35,.75)
for o,v in ((.35,1),(.62,.7)): q=Q(.18); ekle(filt(gur(len(q)),800,9000)*np.exp(-q*30),K['kapida']+o,.18*v)
q=Q(4.5); ekle(filt(gur(len(q)),30,260)*np.minimum(q*3,1)*np.exp(-q*.9),K['kapida']+.5,1.1); kum(K['kapida'],.7)
tik(K['kapattik2'],K['cal'],.04)
for b in np.arange(K['yazsak'],K['cal']-.3,.92): kalp(b,.3)
kum(K['pesin']+.6,.35); esinti(K['dedeniz']+.6,.6,.2,500,3000); kum(K['sayfa3'],.6)
# telefon: titreşim + zil
def zilses(b,s,k):
    for o in np.arange(0,s-.1,.2):
        q=Q(.19); f=(880,1109,1319,1109)[int(round(o/.2))%4]; ekle(sum(np.sin(2*np.pi*f*h*q)/h**2 for h in (1,2,3))*np.exp(-q*9)*np.minimum(q*300,1),b+o,k)
for b in (K['cal']+.05,K['cal']+1.55,K['yuz']+.1): zilses(b,1.1,.13); q=Q(1.0); ekle((np.sign(np.sin(2*np.pi*78*q))*.5+filt(gur(len(q)),100,900)*.5)*np.minimum(q*20,1)*np.minimum((1-q)*20,1),b,.13)
q=Q(.1); ekle(np.sin(2*np.pi*620*q)*np.sin(np.pi*q/.1),K['acildi']+.35,.2)
q=Q(K['kalem']-K['acildi']+1.6); ekle(filt(gur(len(q)),1200,5000)*(.6+.4*np.sin(q*19)),K['acildi']+.35,.035)
for b in np.arange(K['acildi'],K['son']-.2,.62): kalp(b,.45)
yukselen(K['dinle']-.4,K['kalem']+1.05-K['dinle']+.4,.4); q=Q(.5); ekle(np.sin(2*np.pi*(300*q+260*(1-np.exp(-q*30))/30*8))*np.exp(-q*14),K['kalem']+1.05,.4); kum(K['son'],.95,3.4)
# müzik
def nota(m): return 440*2**((m-69)/12)
def pad(m,b,s,k):
    q=Q(s); e=np.minimum(q/1.2,1)*np.minimum((s-q)/1.2,1)
    for c,dt in ((-1,.997),(1,1.003)): ekle(sum(np.sin(2*np.pi*nota(m)*dt*h*q+h)/h**1.8 for h in (1,2,3,4))*e,b,k,c,muz)
def piy(m,b,k=.05): q=Q(2.6); ekle(sum(np.sin(2*np.pi*nota(m)*h*(1+.0004*h*h)*q)*np.exp(-q*(1.5+h*.9))/h**1.3 for h in range(1,7))*np.minimum(q*500,1),b,k,rg.uniform(-.4,.4),muz)
def bolge(a,b,ak,k,adim,mel=None,pk=.045):
    T=a;j=0
    while T<b-.6:
        s=min(adim+1.0,b-T+.6); A=ak[j%len(ak)]
        for m in A: pad(m,T,s,k)
        if mel:
            for n in range(int(adim/mel)):
                if T+n*mel<b-.2: piy(A[(n*2+j)%len(A)]+12+(12 if n%4==3 else 0),T+n*mel,pk)
        T+=adim;j+=1
Dm,Bb,Am,Gm,Cc,Ff=(38,50,57,65),(34,46,53,62),(33,45,52,61),(31,43,58,62),(36,48,55,64),(29,41,57,60)
bolge(0,K['kart'],[(26,38,45,51),(25,37,44,50)],.016,4); bolge(K['kart'],K['sokak'],[Dm],.022,2.5)
bolge(K['sokak'],K['defter'],[Dm,Bb,Cc,Am],.013,5.5,1.375,.04); bolge(K['defter'],K['on_sene'],[(38,50,57,64),(37,49,56,64)],.013,5)
bolge(K['on_sene'],K['su'],[Bb,Ff,Cc,Dm],.017,3.4,.425,.034); bolge(K['su'],K['dugun_g'],[Gm],.012,4.4); bolge(K['dugun_g'],K['saat1'],[Bb,Cc,Ff],.018,3,.375,.036); bolge(K['dur'],K['karart'],[Gm,Dm],.014,3.6,.9,.035)
bolge(K['amca'],K['kapida'],[(26,38,44,50),(25,37,44,51)],.018,4); bolge(K['kapida'],K['cal'],[(26,38,45,51),(25,37,43,50),(24,36,43,51)],.017,5); bolge(K['cal'],K['son'],[(27,39,45,52),(28,40,46,53)],.02,3.5); bolge(K['son'],D,[(26,38,45,53)],.024,3.4)
out+=muz*duck[:,None]
# fısıltılı replikler: fon, konuşmanın en az 13 dB altında kalsın
fon=filt(out.mean(1),250,4500); sz=filt(say,250,4500); kis=[(0,1)]
for r in sorted(R,key=lambda r:r['bas']):
    a,b=int(r['bas']*SR),int(r['son']*SR); g=min(1,max(.25,10**((20*np.log10(np.std(sz[a:b])/np.std(fon[a:b]))-13)/20))); kis+=[(max(kis[-1][0]+.001,r['bas']-.15),kis[-1][1] if r['bas']-kis[-1][0]<.3 else 1),(r['bas']+.02,g),(r['son'],g),(r['son']+.25,1)]
out*=env(kis)[:,None]
if 'olc' in sys.argv:
    fon=filt(out.mean(1),250,4500); sz=filt(say,250,4500)
    for r in R: a,b=int(r['bas']*SR),int(r['son']*SR); print(r['id'],round(r['bas'],1),'fark dB',round(20*np.log10(np.std(sz[a:b])/np.std(fon[a:b])),1))
out+=say[:,None]
for d,k in ((.031,.1),(.053,.07),(.089,.05)): n=int(d*SR); eko[n:]+=say[:-n]*k
out+=eko[:,None]; out*=env([(0,0),(.08,1),(D-.9,1),(D,0)])[:,None]; out=np.tanh(out*1.25); out*=.92/np.abs(out).max()
with wave.open(sys.argv[1],'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out*32767).astype('<i2').tobytes())
print('ses tamam')
