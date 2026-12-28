# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=37.0; BAS=[.4,5.2,11.7,18.7,27]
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
fx('yaprak',0,.05); fx('saksi',6.55,.2); fx('teneke',12.6,.16); fx('bocek',14.4,.06); fx('su',15.5,.15)
fx('yaprak',18.5,.09); fx('catla',23.3,.2); fx('yaprak',24.4,.08); fx('cay',28.1,.14); fx('yaprak',30.2,.07)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0.1, [48, 55, 64, 67]), (2.6, [41, 53, 60, 65]), (3.7, [45, 52, 60, 64]), (5.1, [48, 55, 64, 67]), (6.9, [43, 55, 62, 65]), (8.4, [45, 52, 57, 60]), (10, [41, 48, 57, 60]), (11.6, [48, 55, 64, 67]), (13.1, [43, 55, 62, 67]), (14.4, [41, 53, 60, 65]), (16.4, [43, 55, 62, 65]), (18.5, [48, 55, 64, 72]), (20.2, [45, 52, 57, 60]), (21.7, [38, 50, 57, 65]), (23.2, [41, 53, 60, 65]), (25, [43, 55, 62, 71]), (26.8, [48, 55, 64, 67]), (28.9, [41, 53, 60, 69]), (30.6, [43, 55, 62, 71]), (32.2, [45, 52, 60, 64]), (33.6, [41, 53, 60, 65]), (35, [48, 55, 64, 72])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0.1), (77, 2.6), (72, 3.7), (76, 5.1), (74, 6.9), (72, 8.4), (69, 10), (76, 11.6), (79, 13.1), (81, 14.4), (79, 16.4), (84, 18.5), (72, 20.2), (74, 21.7), (77, 23.2), (79, 25), (76, 26.8), (81, 28.9), (79, 30.6), (76, 32.2), (77, 33.6), (84, 35)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.8)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','iki-fidan.mp4'],check=True)
