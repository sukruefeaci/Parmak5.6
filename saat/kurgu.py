# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=48.0; BAS=[.1,1.95,7,10.6,12.8,15.8,17.9,20.4,29.4,35.6,38.5,42.3]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    a=np.abs(x); r=np.sqrt(np.mean(x[a>.06*a.max()]**2)); x*={0:.115,7:.115}.get(i,.13)/r
    koy(np.tanh(x*1.05)/1.05,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
def yatak(n,a,b,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); L=int((b-a)*SR); x=np.tile(x,L//len(x)+1)[:L]; q=np.arange(L)/SR; koy(x*np.minimum(1,np.minimum(q,q[::-1])/.35),a,p)
yatak('tiktak',0,6.8,.1); fx('cam',.15,.12); yatak('carsi',6.6,10.3,.09); fx('kos',6.8,.13); yatak('tiktak',10.1,17.8,.09); fx('cam',10.35,.16); fx('altin',14.1,.17)
yatak('carsi',17.6,25.5,.07); fx('adim',21.6,.1); fx('can',22.95,.32); fx('guvercin',23.2,.12); yatak('tiktak',25.3,34.2,.1); yatak('carsi',34.1,42.1,.07); fx('saril',40.9,.14); yatak('tiktak',41.9,48,.08); fx('kurma',43.1,.13)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0, [45, 52, 57, 60]), (1.9, [41, 53, 57, 60]), (4.2, [43, 50, 59, 62]), (6.7, [48, 55, 64, 67]), (8.5, [43, 55, 62, 65]), (10.2, [45, 52, 57, 60]), (12.5, [38, 50, 57, 65]), (15.2, [45, 52, 57, 60]), (17.7, [41, 53, 57, 60]), (20.2, [40, 52, 56, 59]), (23, [45, 52, 57, 60]), (25.4, [41, 53, 60, 65]), (27.1, [43, 55, 62, 65]), (28.9, [45, 52, 57, 60]), (31.4, [38, 50, 57, 65]), (34.2, [41, 53, 60, 65]), (36.4, [43, 55, 62, 67]), (38.4, [48, 55, 64, 67]), (40.7, [41, 53, 60, 69]), (42, [48, 55, 64, 67]), (44.2, [45, 52, 60, 64]), (46.2, [43, 55, 62, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(72, 1.9), (74, 4.2), (79, 6.7), (77, 8.5), (72, 10.2), (69, 12.5), (72, 15.2), (69, 17.7), (71, 20.2), (77, 25.4), (74, 27.1), (72, 28.9), (69, 31.4), (77, 34.2), (79, 36.4), (84, 38.4), (81, 40.7), (79, 42), (76, 44.2), (74, 46.2)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','bozuk-saat.mp4'],check=True)
