# python3 kurgu.py <kareler> <geçici>
import subprocess as sp,sys,numpy as np
K,P=sys.argv[1:3]; SR=48000; D=46.0; BAS=[.05,3.4,5.8,8.2,12.4,15.8,20,22.4,29.2,34.4,38.3,42]
# ---- ses
N=int(D*SR); oku=lambda p:np.frombuffer(sp.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
sz=np.zeros(N); m=np.zeros((N,2))
def koy(x,t,k): i=int(t*SR); x=x[:N-i]; sz[i:i+len(x)]+=k*x
for i,b in enumerate(BAS):
    x=oku(f'ses/{i}.mp3')
    a=np.abs(x); r=np.sqrt(np.mean(x[a>.06*a.max()]**2)); x*={}.get(i,.13)/r
    koy(np.tanh(x*1.05)/1.05,b,1)
konus=np.convolve(np.abs(sz),np.ones(SR//4)/(SR//4),'same')
def fx(n,t,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); w=np.minimum(1,np.arange(len(x))[::-1]/(SR*.15)); koy(x*w,t,p)
def yatak(n,a,b,p):
    x=oku(f'ses/{n}.mp3'); x/=abs(x).max(); L=int((b-a)*SR); x=np.tile(x,L//len(x)+1)[:L]; q=np.arange(L)/SR; koy(x*np.minimum(1,np.minimum(q,q[::-1])/.35),a,p)
yatak('ruzgar',0,22.3,.09); yatak('kar',0,8.1,.11); fx('ipses',9.0,.2); yatak('kar',10.6,12.3,.1); fx('ipses',10.7,.1); fx('diz',16.0,.2); yatak('kar',21.0,22.2,.13)
yatak('firtina',22.0,29.3,.17); fx('kurt',23.6,.1); fx('ipses',26.5,.18); yatak('ruzgar',29.0,41.8,.06); fx('koskar',33.4,.2); fx('diz',36.1,.22); fx('saril',40.7,.16); yatak('kus',41.6,46,.09); yatak('kar',41.7,46,.08)
def piy(n,t,k=.05,s=5):
    q=np.arange(int(s*SR))/SR; f0=440*2**((n-69)/12); w=sum(np.sin(2*np.pi*f0*h*np.sqrt(1+.0004*h*h)*q)*np.exp(-q*(.7+.55*h))/h**1.6 for h in range(1,8)); w*=np.minimum(q/.008,1)*np.minimum((s-q)/.6,1); i=int(t*SR); w=w[:N-i]; p=(n-60)/60
    if len(w): m[i:i+len(w)]+=k*w[:,None]*[1-p,1+p]
hz=[(0, [45, 52, 57, 60]), (3.2, [41, 53, 57, 60]), (5.6, [43, 55, 62, 65]), (8.1, [45, 52, 57, 60]), (10.6, [41, 53, 57, 60]), (12.3, [40, 52, 56, 59]), (15.6, [38, 50, 57, 65]), (19.4, [40, 52, 56, 59]), (22.2, [45, 52, 57, 60]), (25.6, [41, 53, 57, 60]), (27.4, [43, 55, 62, 67]), (29.1, [41, 53, 60, 65]), (32.1, [45, 52, 60, 64]), (33.5, [43, 55, 62, 65]), (35.3, [48, 55, 64, 67]), (38.1, [41, 53, 60, 69]), (40.3, [43, 55, 62, 67]), (41.7, [48, 55, 64, 67]), (44, [41, 53, 60, 65])]
for n,(t,a) in enumerate(hz):
    son=n+1<len(hz) and hz[n+1][0] or D
    for j in range(int((son-t)/.6)+1):
        if t+j*.6<son-.1 or j==0: piy([a[0],a[1],a[2],a[3],a[2],a[1]][j%6],t+j*.6,.055 if j==0 else .034)
for n,t in [(76, 0), (72, 3.2), (74, 5.6), (72, 8.1), (69, 10.6), (71, 12.3), (69, 15.6), (68, 19.4), (72, 25.6), (79, 27.4), (77, 29.1), (76, 32.1), (79, 35.3), (81, 38.1), (83, 40.3), (84, 41.7), (81, 44)]: piy(n,t,.04)
h=np.random.default_rng(3).normal(size=int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.6)
def yank(x): L=len(x)+len(h); return np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L)[:len(x)]
y=np.stack([yank(m[:,0]),yank(m[:,1])],1); m=m+y/abs(y).max()*abs(m).max()*.35
duck=1-.45*np.clip(konus/.05,0,1); son=sz[:,None]+m*duck[:,None]*.95; son*=np.minimum(1,(D-np.arange(N)/SR)/.2)[:,None]; son/=max(1,abs(son).max()/.97); son.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',K+'/%04d.jpg','-f','f32le','-ar',str(SR),'-ac','2','-i',P+'/s.raw','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','48000','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','18','-preset','veryfast','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart','kirmizi-ip.mp4'],check=True)
