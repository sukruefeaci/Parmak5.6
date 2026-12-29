# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=45.0; BAS=[.15,4.95,7.2,9.7,11.2,14.5,16.9,20.5,25.3,33,38.2,41.2]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    a=np.abs(x); r=np.sqrt(np.mean(x[a>.06*a.max()]**2)); x*={4:.125}.get(i,.13)/r
    if i==6: # telefondan gelen ses
        X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=(1/(1+(380/np.maximum(f,1))**4))*(1/(1+(f/3300)**6)); x=np.fft.irfft(X,len(x)); x*=.115/np.sqrt(np.mean(x[np.abs(x)>.06*np.abs(x).max()]**2))
    koy(np.tanh(x*1.05)/1.05,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
def yatak(n,a,b,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); L=int((b-a)*SR); x=np.tile(x,L//len(x)+1)[:L]; q=np.arange(L)/SR; koy(x*np.minimum(1,np.minimum(q,q[::-1])/.35),a,p)
fx('tabak',.05,.2); yatak('saat',.3,4.8,.05); yatak('gece',4.6,9.6,.09); fx('bakkal',9.45,.12); fx('adim',11.6,.07); yatak('sehir',14.2,20.3,.07); yatak('yagmur',20.2,24.6,.16); fx('adim',20.4,.12); yatak('yagmur',24.4,41,.028)
fx('kapi',24.3,.12); fx('tabak',28.75,.16); fx('kagitac',29.6,.14); yatak('saat',28.6,32.8,.05); fx('saril',37.35,.16); fx('tabak',43.85,.2); fx('kasik',41.1,.05)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0, [45, 52, 57, 60]), (2.4, [41, 53, 57, 60]), (4.75, [43, 50, 59, 62]), (7.1, [45, 52, 57, 60]), (9.5, [41, 53, 60, 65]), (11.9, [43, 50, 59, 62]), (14.25, [38, 50, 57, 65]), (16.8, [45, 52, 57, 60]), (18.7, [40, 52, 56, 59]), (20.3, [45, 52, 57, 60]), (22.4, [41, 53, 60, 65]), (24.4, [48, 55, 64, 67]), (26.5, [43, 55, 62, 65]), (28.4, [45, 52, 57, 60]), (29.8, [41, 53, 60, 69]), (31.2, [43, 55, 62, 71]), (32.6, [48, 55, 64, 67]), (34.8, [45, 52, 60, 64]), (37, [41, 53, 60, 65]), (39, [43, 55, 62, 71]), (41, [48, 55, 64, 67]), (43, [43, 55, 62, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0), (72, 2.4), (74, 4.75), (72, 7.1), (77, 9.5), (74, 11.9), (69, 14.25), (72, 16.8), (71, 18.7), (76, 20.3), (77, 22.4), (79, 24.4), (74, 26.5), (76, 28.4), (81, 29.8), (83, 31.2), (84, 32.6), (76, 34.8), (81, 37), (79, 39), (79, 41), (74, 43)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','fazladan-tabak.mp4'],check=True)
