# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=40.0; BAS=[.15,2.4,6.2,7.15,10.3,11.45,15.3,16.75,20.1,27.95,30.95,35.1]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    a=np.abs(x); r=np.sqrt(np.mean(x[a>.06*a.max()]**2)); x*={0:.13,3:.12,5:.1,7:.125,9:.11}.get(i,.13)/r
    koy(np.tanh(x*1.05)/1.05,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
def yatak(n,a,b,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); L=int((b-a)*SR); x=np.tile(x,L//len(x)+1)[:L]; q=np.arange(L)/SR; koy(x*np.minimum(1,np.minimum(q,q[::-1])/.35),a,p)
fx('kagit',.0,.12); fx('gul',.35,.13); fx('kagit',2.2,.08); fx('gul',8.7,.12); yatak('mutfak',10.0,13.6,.07); fx('saat',12.6,.07); yatak('avlu',15.0,19.95,.09); fx('adim',18.4,.13)
yatak('dugun',19.7,23.6,.1); yatak('dugun',27.2,35.0,.045); fx('koy',22.7,.2); fx('kapak',23.45,.2); fx('altin',24.85,.2); fx('altin',25.6,.14); fx('altin',26.35,.14); fx('saril',29.75,.16); fx('kagit',36.3,.1); fx('kagit',38.5,.13)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0, [48, 55, 64, 67]), (2.3, [45, 52, 60, 64]), (4.3, [41, 53, 60, 65]), (5.95, [43, 55, 62, 67]), (8, [45, 52, 57, 60]), (10.1, [43, 50, 59, 62]), (12.2, [38, 50, 57, 65]), (13.7, [41, 53, 57, 60]), (15.05, [45, 52, 57, 60]), (17.2, [41, 53, 60, 65]), (18.6, [43, 55, 62, 65]), (19.85, [48, 55, 64, 67]), (21.8, [43, 55, 62, 71]), (23.55, [45, 52, 60, 64]), (25.4, [41, 53, 60, 69]), (27.25, [43, 55, 62, 71]), (29.3, [41, 53, 60, 65]), (31.1, [43, 55, 64, 67]), (33, [45, 52, 60, 64]), (34.8, [48, 55, 64, 67]), (36.7, [45, 52, 60, 64]), (38.3, [43, 55, 62, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0), (72, 2.3), (77, 4.3), (74, 5.95), (72, 8), (71, 10.1), (69, 12.2), (72, 13.7), (72, 15.05), (77, 17.2), (74, 18.6), (79, 19.85), (74, 21.8), (76, 24.85), (79, 25.6), (84, 26.35), (83, 27.25), (81, 29.3), (79, 31.1), (76, 33), (79, 34.8), (72, 36.7), (74, 38.3)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','bos-zarf.mp4'],check=True)
