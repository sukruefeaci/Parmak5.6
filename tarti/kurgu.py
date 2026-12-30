# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=46.2; BAS=[.05,1.4,6.4,8.9,12.2,14.7,17.5,28.4,32.7,35.4,41.4]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    a=np.abs(x); r=np.sqrt(np.mean(x[a>.06*a.max()]**2)); x*={0:.14,4:.12}.get(i,.13)/r
    koy(np.tanh(x*1.05)/1.05,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
def yatak(n,a,b,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); L=int((b-a)*SR); x=np.tile(x,L//len(x)+1)[:L]; q=np.arange(L)/SR; koy(x*np.minimum(1,np.minimum(q,q[::-1])/.35),a,p)
yatak('carsi',0,46.2,.055); fx('vur',.0,.42); fx('kefe',.25,.12); fx('ugultu',3.75,.16); fx('gicir',6.2,.1); fx('vur',6.55,.16); yatak('ugultu',9.6,12.2,.09); fx('vur',15.72,.28)
fx('ekmek',22.88,.24); fx('gicir',22.95,.14); fx('ekmek',23.72,.18); fx('kefe',23.75,.18); fx('kefe',25.1,.1); fx('demir',26.2,.34); fx('gicir',26.3,.18); fx('ugultu',27.0,.17); fx('saril',34.7,.1); fx('ekmek',42.95,.14); fx('kefe',43.1,.12); fx('altin',44.0,.08)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(1.4, [45, 52, 57, 60]), (3.7, [41, 53, 57, 60]), (6.2, [38, 50, 57, 65]), (8.8, [45, 52, 57, 60]), (10.8, [41, 53, 57, 60]), (13.3, [40, 52, 56, 59]), (17.3, [45, 52, 57, 60]), (19.7, [41, 53, 60, 65]), (22.1, [40, 52, 56, 59]), (23.9, [41, 53, 57, 60]), (26.3, [40, 52, 56, 59]), (28.2, [45, 52, 57, 60]), (30.4, [41, 53, 60, 65]), (32.4, [43, 55, 62, 65]), (35.2, [48, 55, 64, 67]), (37.7, [41, 53, 60, 69]), (39.6, [43, 55, 62, 67]), (41.2, [48, 55, 64, 67]), (43.4, [45, 52, 60, 64]), (45, [43, 55, 62, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(72, 1.4), (69, 3.7), (74, 6.2), (72, 8.8), (69, 10.8), (71, 13.3), (76, 17.3), (77, 19.7), (71, 22.1), (76, 28.2), (77, 30.4), (79, 32.4), (84, 35.2), (81, 37.7), (79, 39.6), (79, 41.2), (76, 43.4), (74, 45)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','eksik-tarti.mp4'],check=True)
