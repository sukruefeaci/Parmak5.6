# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=47.5; BAS=[.5,5,10.2,17.6,22.2,29.2,36]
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
fx('kahve',0,.07); fx('kahve',4.7,.09); fx('gulme',7.65,.2); fx('kanat',1.4,.16); fx('kanat',2.9,.1)
fx('kanat',10.4,.12); fx('kanat',13.4,.13); fx('buyuk',18.1,.24); fx('ruzgar',17.3,.08); fx('ruzgar',20.6,.07); fx('buyuk',27.2,.2); fx('ruzgar',29.4,.06)
fx('kanat',38.4,.14); fx('kanat',39.6,.11); fx('zil',42.0,.16)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0.2, [48, 55, 64, 67]), (2.7, [45, 52, 60, 64]), (4.8, [48, 55, 64, 67]), (7.4, [41, 53, 60, 65]), (9.9, [45, 52, 57, 60]), (12.4, [43, 50, 59, 62]), (14.4, [41, 48, 57, 60]), (17.2, [38, 50, 57, 65]), (20.3, [45, 52, 57, 60]), (22.1, [41, 48, 57, 60]), (24.7, [43, 50, 59, 62]), (27.3, [38, 50, 57, 65]), (29.1, [45, 52, 60, 64]), (31.8, [41, 53, 60, 65]), (34.3, [43, 55, 62, 65]), (36.8, [45, 52, 60, 64]), (39.1, [48, 55, 64, 67]), (40.7, [41, 53, 60, 69]), (42.3, [48, 55, 64, 72]), (44.7, [43, 55, 62, 71]), (46, [48, 55, 64, 72])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0.2), (74, 2.7), (76, 4.8), (79, 6), (72, 17.2), (71, 20.3), (72, 22.1), (74, 24.7), (72, 29.1), (76, 31.8), (74, 34.3), (76, 36.8), (79, 39.1), (81, 40.7), (79, 42.3), (76, 43.5), (74, 44.7), (72, 46)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.8)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','agiz-belasi.mp4'],check=True)
