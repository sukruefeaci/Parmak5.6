import subprocess as sp,sys,re
from PIL import Image,ImageDraw,ImageFont,ImageFilter
K,P=sys.argv[1:3]; Y='/mnt/skills/examples/canvas-design/canvas-fonts/'
f=lambda n,b:ImageFont.truetype(Y+n+'.ttf',b); A,B=f('InstrumentSans-Regular',54),f('LibreBaskerville-Regular',74)
def yaz(ad,sat):
    im=Image.new('RGBA',(1080,1920)); g=Image.new('RGBA',im.size)
    for t,fo,y,al in sat: ImageDraw.Draw(g).text((540,y),t,font=fo,fill=(0,0,0,190),anchor='mm')
    im.alpha_composite(g.filter(ImageFilter.GaussianBlur(6)))
    for t,fo,y,al in sat: ImageDraw.Draw(im).text((540,y),t,font=fo,fill=(240,235,224,al),anchor='mm')
    im.save(f'{P}/{ad}.png')
L=[(.15,1.15,[('Annen kapıyı açtı.',A,1560,255)]),(1.3,2.45,[('“Yemek yedin mi?”',A,1560,255)]),(2.65,3.75,[('“Öf.”',A,1560,255)]),(5.2,7.0,[('Sen o an unuttun.',A,860,255)]),(7.7,10.4,[('“Onlara ‘öf’',B,800,255),('bile deme.”',B,910,255),('İsrâ Suresi, 23',f('InstrumentSans-Regular',36),1030,215)])]
yaz('ad',[('@birivayetstudio',f('InstrumentSans-Regular',34),1665,195)])
inp=['-framerate','30','-i',K+'/%04d.jpg','-i',P+'/ad.png']; fc=['[0:v][1:v]overlay[o]']; s='o'
for i,(a,b,x) in enumerate(L):
    yaz(f'y{i}',x); inp+=['-loop','1','-t','10','-r','30','-i',f'{P}/y{i}.png']; d=.6 if i==4 else .2
    fc.append(f"[{i+2}:v]format=rgba,fade=in:st={a}:d={d}:alpha=1,fade=out:st={b-.2}:d=0.2:alpha=1[t{i}];[{s}][t{i}]overlay=enable='between(t,{a},{b})'[p{i}]"); s=f'p{i}'
fc.append(f'[{s}]noise=alls=5:allf=t,format=yuv420p[v]')
sp.run(['ffmpeg','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[v]','-an','-t','10','-c:v','libx264','-crf','18','-preset','veryfast','-movflags','+faststart','of-demek-ornek.mp4'],check=True)
