# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=50.0; BAS=[.15,4.35,7.15,9.5,11.75,14.85,18,21,31,34.9,43,46.3]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    a=np.abs(x); r=np.sqrt(np.mean(x[a>.06*a.max()]**2)); x*={6:.115}.get(i,.13)/r
    koy(np.tanh(x*1.05)/1.05,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
def yatak(n,a,b,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); L=int((b-a)*SR); x=np.tile(x,L//len(x)+1)[:L]; q=np.arange(L)/SR; koy(x*np.minimum(1,np.minimum(q,q[::-1])/.35),a,p)
fx('kibrit',.0,.1); yatak('atolye',6.9,11.7,.07); yatak('yagmur',11.5,25.5,.13); fx('ruzgar',12.5,.16); yatak('otobus',14.7,20.0,.17); fx('kosma',15.0,.1); fx('kosma',17.2,.08)
yatak('semsiye',24.0,34.9,.1); fx('bilet',27.35,.22); yatak('gece',34.6,43.1,.05); fx('kibrit',46.75,.09)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0, [48, 55, 64, 67]), (2.2, [45, 52, 60, 64]), (4.2, [41, 53, 60, 65]), (7, [45, 52, 57, 60]), (9.3, [43, 50, 59, 62]), (11.6, [38, 50, 57, 65]), (14.7, [45, 52, 57, 60]), (17, [41, 53, 57, 60]), (20.2, [40, 52, 56, 59]), (22.6, [45, 52, 57, 60]), (24.1, [41, 53, 60, 65]), (25.4, [43, 55, 62, 65]), (27.4, [48, 55, 64, 67]), (29, [41, 53, 60, 69]), (30.6, [43, 55, 62, 71]), (32.9, [48, 55, 64, 67]), (34.7, [45, 52, 60, 64]), (36.8, [41, 53, 60, 65]), (38.9, [43, 55, 62, 67]), (40.4, [45, 52, 60, 64]), (43, [41, 53, 60, 65]), (44.6, [43, 55, 62, 71]), (46.1, [48, 55, 64, 67]), (48.2, [43, 55, 62, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0), (72, 2.2), (77, 4.2), (72, 7), (74, 9.3), (69, 11.6), (72, 14.7), (69, 17), (71, 20.2), (72, 22.6), (77, 24.1), (79, 25.4), (84, 27.4), (81, 29), (83, 30.6), (84, 32.9), (76, 34.7), (77, 36.8), (79, 38.9), (81, 40.4), (81, 43), (79, 44.6), (76, 46.1), (74, 48.2)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','en-kotu-gun.mp4'],check=True)
