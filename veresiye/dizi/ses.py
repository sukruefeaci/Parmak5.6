# konuşma + kodla üretilen yağmur, çıngırak, tik tak, müzik
import json, subprocess, sys, wave
import numpy as np
SR=44100; Z=json.load(open('zaman.json')); N=int(Z['sure']*SR); t=np.arange(N)/SR; rg=np.random.default_rng(4); K=Z['kesme']
def filt(x,lo,hi):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(F*(1/(1+(lo/np.maximum(f,1))**4))*(1/(1+(f/hi)**4)),len(x))
def env(p): x,y=zip(*p); return np.interp(t,x,y)
out=np.zeros((N,2)); say=np.zeros(N)
for i,r in enumerate(Z['rep']):
    a=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f'../ses/{i:02d}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).astype(float); a=a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.15; b=int(r['bas']*SR); n=min(len(a),N-b); say[b:b+n]+=a[:n]
duck=1-.45*np.clip(filt(np.abs(say),0,3)*14,0,1)
ic,dis=K[1],K[3]
g=env([(0,1),(ic-.02,1),(ic+.05,.32),(dis-.4,.32),(dis,.8),(dis+1.6,.75),(dis+1.9,.3),(Z['sure'],.25)])
for c in (0,1):
    n=rg.standard_normal(N); y=filt(n,500,7000)*.05+filt(rg.standard_normal(N),90,500)*.05; d=np.zeros(N); p=rg.integers(0,N-900,1500); d[p]=rg.random(1500)*1.2; d=filt(d,1500,6000); out[:,c]+=(y+d*.35)*g*duck
def ekle(x,b,k=1,pan=0):
    b=int(b*SR); n=min(len(x),N-b); out[b:b+n,0]+=x[:n]*k*(1-pan*.5); out[b:b+n,1]+=x[:n]*k*(1+pan*.5)
def zil(f,s): q=np.arange(int(s*SR))/SR; return sum(a*np.sin(2*np.pi*f*m*q)*np.exp(-q*d) for m,a,d in [(1,.5,3.2),(2.01,.35,4.5),(2.76,.3,6),(4.07,.2,8),(5.4,.12,11)])*np.minimum(q*900,1)
for k,(o,v) in enumerate([(0,.2),(.17,.13),(.36,.15),(.55,.08),(.75,.05)]): ekle(zil(1480+(k%2)*46,1.8),K[2]-.05+o,v,.2)
q=np.arange(int(.9*SR))/SR; ekle(np.sin(2*np.pi*(95+60*np.sin(q*3))*q*1.0)*filt(rg.standard_normal(len(q)),200,1400)*np.sin(np.pi*q/.9)**2,K[3]-.15,.5,.3)
for o in (.35,.95): x=np.arange(int(.2*SR))/SR; ekle(np.sin(2*np.pi*70*x)*np.exp(-x*28)+filt(rg.standard_normal(len(x)),200,900)*np.exp(-x*45)*.4,K[3]+o,.32)
for s in np.arange(K[4]+.3,K[8]+3.4,1.0): x=np.arange(int(.05*SR))/SR; ekle(np.sin(2*np.pi*(2300 if int(s)%2 else 1900)*x)*np.exp(-x*150),s,.05,-.3)
q=np.arange(int(1.0*SR))/SR; ekle(filt(rg.standard_normal(len(q)),250,2600)*np.sin(np.pi*np.clip(q/.8,0,1))**2,K[8]-.05,.4)
q=np.arange(int(2.8*SR))/SR; ekle((np.sin(2*np.pi*(48*q+26*(1-np.exp(-q*9))/9))*np.exp(-q*1.7)+filt(rg.standard_normal(len(q)),60,500)*np.exp(-q*9)*.7),K[8]+.72,.62)
# müzik: re minör pad + seyrek piyano
def nota(m): return 440*2**((m-69)/12)
def pad(m,b,s,k):
    x=np.arange(int(s*SR))/SR; e=np.minimum(x/1.4,1)*np.minimum((s-x)/1.4,1)
    for c,dt in ((-1,.997),(1,1.003)): ekle(sum(np.sin(2*np.pi*nota(m)*dt*h*x+h)/h**1.8 for h in (1,2,3,4))*e,b,k,c)
for b,s,ak in [(0,7.4,(38,50,57,65)),(6.2,7.2,(34,46,53,62)),(12.2,7,(36,48,55,64)),(18,5.4,(33,45,52,61)),(22.3,4.7,(38,50,57,65,69))]:
    for m in ak: pad(m,b,min(s,Z['sure']-b),.014 if b<18 else .02)
def piy(m,b,k): x=np.arange(int(2.6*SR))/SR; ekle(sum(np.sin(2*np.pi*nota(m)*h*(1+.0004*h*h)*x)*np.exp(-x*(1.5+h*.9))/h**1.3 for h in range(1,7))*np.minimum(x*500,1),b,k,rg.uniform(-.4,.4))
for b,m in [(.1,74),(1.3,69),(2.6,65),(5.5,62),(6.2,69),(8.9,74),(10.6,72),(12.6,70),(14.2,67),(16.6,72),(18.5,61),(20.2,64),(21.9,61),(23.3,62),(23.33,50),(24.2,69),(25,74),(25.6,77)]: piy(m,b,.045)
w=int(.03*SR); out*=duck[:,None]**.4; out+=say[:,None]
eko=np.zeros(N); 
for d,k in ((.031,.12),(.053,.09),(.089,.06)): n=int(d*SR); eko[n:]+=say[:-n]*k
out+=eko[:,None]; out*=env([(0,0),(.25,1),(Z['sure']-.6,1),(Z['sure'],0)])[:,None]; out=np.tanh(out*1.25); out*=.92/np.abs(out).max()
with wave.open(sys.argv[1],'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out*32767).astype('<i2').tobytes())
print('ses tamam',np.sqrt(np.mean(out**2)))
