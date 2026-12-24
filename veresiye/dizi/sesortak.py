# ortak ses araçları (bölüm betikleri exec ile alır): TELEFON=telefon filtreli replikler, KAPI=kapı arkası replikler, YANKI=yankılılar, YAGMUR=zarf
import os, json, subprocess, sys, wave
import numpy as np
B_=os.environ.get('BOLUM','2'); SR=44100; Z=json.load(open(f'zaman{B_}.json')); K=Z['kesme']; D=Z['sure']; N=int(D*SR); t=np.arange(N)/SR; rg=np.random.default_rng(4); R=Z['rep']
def filt(x,lo,hi):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4)),len(x))
def env(p): x,y=zip(*p); return np.interp(t,x,y)
def Q(s): return np.arange(int(s*SR))/SR
def gur(n): return rg.standard_normal(n)
out=np.zeros((N,2)); muz=np.zeros((N,2)); say=np.zeros(N); eko=np.zeros(N)
def ekle(x,b,k=1,pan=0,h=None):
    h=out if h is None else h; b=int(b*SR); n=min(len(x),N-b)
    if n>0: h[b:b+n,0]+=x[:n]*k*(1-pan*.5); h[b:b+n,1]+=x[:n]*k*(1+pan*.5)
KIS={}; BASL,SONL=globals().get('BASL',.08),globals().get('SONL',.9)
for r in R:
    i=r['id']; a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'../ses{B_}/{i:02d}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).astype(float)
    if i in TELEFON: a=filt(a,420,2900); a=np.tanh(a/np.abs(a).max()*3)*.5+filt(gur(len(a)),900,3000)*.02
    if i in KAPI: a=filt(a,90,900)
    v=a[np.abs(a)>.02*np.abs(a).max()/.5]; a=a/np.sqrt(np.mean(v**2))*.15*KIS.get(i,1); b=int(r['bas']*SR); n=min(len(a),N-b); say[b:b+n]+=a[:n]
    if i in YANKI:
        for d,k in ((.11,.2),(.23,.12),(.37,.08)): q=b+int(d*SR); m=min(len(a),N-q); eko[q:q+m]+=a[:m]*k
duck=1-.5*np.clip(filt(np.abs(say),0,3)*14,0,1)
# yağmur
g=env(YAGMUR(K,D))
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
# telefon: titreşim + zil
def zilses(b,s,k):
    for o in np.arange(0,s-.1,.2):
        q=Q(.19); f=(880,1109,1319,1109)[int(round(o/.2))%4]; ekle(sum(np.sin(2*np.pi*f*h*q)/h**2 for h in (1,2,3))*np.exp(-q*9)*np.minimum(q*300,1),b+o,k)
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
def bitis():
    global out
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
    out+=eko[:,None]; out*=env([(0,0),(BASL,1),(D-SONL,1),(D,0)])[:,None]; out=np.tanh(out*1.25); out*=.92/np.abs(out).max()
    with wave.open(sys.argv[1],'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out*32767).astype('<i2').tobytes())
    print('ses tamam')
