# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=34.5; BAS=[.3,5.3,8.7,12.3,15.8,24.6,28.9]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    koy(x,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
fx('kagit',.05,.12); fx('kagit',3.4,.1); fx('gul',7.1,.17); fx('saat',11.6,.06); fx('koy',17.85,.2)
fx('kapak',19.25,.2); fx('altin',20.55,.2); fx('altin',21.4,.14); fx('altin',22.2,.14); fx('saat',20.2,.05); fx('kagit',32.3,.14)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0, [48, 55, 64, 67]), (2.4, [45, 52, 60, 64]), (5, [41, 53, 60, 65]), (6.8, [43, 55, 62, 67]), (8.5, [45, 52, 57, 60]), (10.3, [43, 50, 59, 62]), (12.1, [38, 50, 57, 65]), (13.8, [45, 52, 57, 60]), (15.5, [41, 53, 60, 65]), (17.4, [43, 55, 62, 65]), (20.5, [48, 55, 64, 67]), (22.1, [45, 52, 60, 64]), (23.2, [41, 53, 60, 69]), (24.6, [43, 55, 62, 71]), (26.5, [41, 53, 60, 65]), (28.7, [48, 55, 64, 67]), (30.6, [45, 52, 60, 64]), (32.3, [43, 55, 62, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0), (72, 2.4), (77, 5), (74, 6.8), (72, 8.5), (71, 10.3), (69, 12.1), (72, 13.8), (77, 15.5), (74, 17.4), (79, 20.5), (76, 21.4), (84, 22.1), (81, 23.2), (79, 24.6), (77, 26.5), (76, 28.7), (72, 30.6), (74, 32.3)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','bos-zarf.mp4'],check=True)
