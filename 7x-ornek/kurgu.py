import subprocess as sp,numpy as np,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
K,P=sys.argv[1],sys.argv[2]; SR=48000; D=10.9
F=ImageFont.truetype('/mnt/skills/examples/canvas-design/canvas-fonts/InstrumentSans-Regular.ttf',58); H=ImageFont.truetype('/mnt/skills/examples/canvas-design/canvas-fonts/InstrumentSans-Regular.ttf',34)
A=[(0,1.6,'Kapını her gün açıyorsun.'),(1.84,3.5,'Peki içinde ne oluyor?'),(3.84,5.15,'Anahtarın dişleri,'),(5.2,7.05,'pimleri tek tek kaldırır.'),(7.36,9.25,'Hepsi aynı hizaya gelince,'),(9.34,10.75,'kilit döner.')]
inp=['-framerate','30','-i',K+'/%04d.jpg']; fc=['[0:v]unsharp=5:5:.3,format=yuv420p[k]']; son='k'
for i,(a,b,t) in enumerate(A):
    im=Image.new('RGBA',(1080,1920)); g=Image.new('RGBA',im.size); ImageDraw.Draw(g).text((540,1500),t,font=F,fill=(0,0,0,170),anchor='mm',stroke_width=2,stroke_fill=(0,0,0,170)); im.alpha_composite(g.filter(ImageFilter.GaussianBlur(7))); ImageDraw.Draw(im).text((540,1500),t,font=F,fill='#f0ebe0',anchor='mm'); im.save(f'{P}/y{i}.png')
    inp+=['-i',f'{P}/y{i}.png']; fc.append(f"[{son}][{i+1}:v]overlay=enable='between(t,{a},{b})'[o{i}]"); son=f'o{i}'
im=Image.new('RGBA',(1080,1920)); ImageDraw.Draw(im).text((541,1621),'@birivayetstudio',font=H,fill=(0,0,0,130),anchor='mm'); ImageDraw.Draw(im).text((540,1620),'@birivayetstudio',font=H,fill=(240,235,224,205),anchor='mm'); im.save(P+'/ad.png')
inp+=['-i',P+'/ad.png']; fc.append(f'[{son}][{len(A)+1}:v]overlay[ad]'); son='ad'
s=np.frombuffer(sp.run(['ffmpeg','-v','error','-i','ses-ham.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32); m=np.zeros(int(D*SR)); m[:len(s)]+=s
r=np.random.default_rng(2)
def tik(t,fs,sure,k,g=.3):   # metal tık: sönümlü kısmi sesler + gürültü
    q=np.arange(int(sure*SR))/SR; w=sum(np.sin(2*np.pi*f*q+r.random()*6)*np.exp(-q*(28+f/160))/(j+1) for j,f in enumerate(fs))+g*r.normal(size=len(q))*np.exp(-q*260); i=int(t*SR); w=w[:len(m)-i]; m[i:i+len(w)]+=k*w
for t in (.42,.66,.88,1.1,1.36): tik(t,(3100+r.random()*500,5200,7400),.12,.035)
tik(1.98,(420,1150,2300),.35,.05,.6)
for t in (4.05,4.6,5.1,5.62,6.05,6.4,6.85): tik(t,(2300+r.random()*300,4100,6300),.16,.06)
tik(7.5,(1320,1980,2640),1.3,.03,0); tik(9.45,(900,2100),.1,.06); tik(9.8,(210,480,1300),.4,.16,.8); tik(9.86,(160,390),.5,.09,.5)
m/=max(1,abs(m).max()/.95); m.astype(np.float32).tofile(P+'/s.raw')
sp.run(['ffmpeg','-y','-loglevel','error']+inp+['-f','f32le','-ar',str(SR),'-ac','1','-i',P+'/s.raw','-filter_complex',';'.join(fc),'-map',f'[{son}]','-map',f'{len(A)+2}:a','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-ac','2','-t',str(D),'-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','kilit-ornek.mp4'],check=True)
