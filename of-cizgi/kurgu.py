import subprocess as sp,sys,re
from PIL import Image,ImageDraw,ImageFont,ImageFilter
K,P=sys.argv[1:3]; Y='/mnt/skills/examples/canvas-design/canvas-fonts/'
f=lambda n,b:ImageFont.truetype(Y+n+'.ttf',b); A,B=f('InstrumentSans-Regular',66),f('LibreBaskerville-Regular',74)
def yaz(ad,sat):
    im=Image.new('RGBA',(1080,1920)); g=Image.new('RGBA',im.size)
    for t,fo,y,al in sat: ImageDraw.Draw(g).text((540,y),t,font=fo,fill=(45,18,30,235),anchor='mm')
    b=g.filter(ImageFilter.GaussianBlur(5)); im.alpha_composite(g.filter(ImageFilter.GaussianBlur(22))); im.alpha_composite(b); im.alpha_composite(b)
    for t,fo,y,al in sat: ImageDraw.Draw(im).text((540,y),t,font=fo,fill=(240,235,224,al),anchor='mm')
    im.save(f'{P}/{ad}.png')
L=[(.25,1.9,[('Annen kapıyı açtı.',A,1575,255)]),(2.15,3.8,[('“Yemek yedin mi?”',A,1575,255)]),(4.3,5.45,[('“Öf.”',A,1575,255)]),(5.7,7.25,[('İki harf.',A,1575,255)]),(8.2,10.4,[('“Onlara ‘öf’',B,330,255),('bile deme.”',B,440,255),('İsrâ Suresi, 23',f('InstrumentSans-Regular',36),550,225)])]
yaz('ad',[('@birivayetstudio',f('InstrumentSans-Regular',36),1680,245)])
import numpy as np
z=np.zeros((1920,1080,4),np.uint8); z[...,:3]=(38,16,34); q=np.clip((np.arange(1920)-1230)/330,0,1); z[...,3]=(175*q*q*(3-2*q))[:,None]; z=Image.fromarray(z); z.alpha_composite(Image.open(P+'/ad.png')); z.save(P+'/ad.png')
inp=['-framerate','30','-i',K+'/%04d.jpg','-i',P+'/ad.png']; fc=['[0:v][1:v]overlay[o]']; s='o'
for i,(a,b,x) in enumerate(L):
    yaz(f'y{i}',x); inp+=['-loop','1','-t','10','-r','30','-i',f'{P}/y{i}.png']; d=.6 if i==4 else .2
    fc.append(f"[{i+2}:v]format=rgba,fade=in:st={a}:d={d}:alpha=1,fade=out:st={b-.2}:d=0.2:alpha=1[t{i}];[{s}][t{i}]overlay=enable='between(t,{a},{b})'[p{i}]"); s=f'p{i}'
fc.append(f'[{s}]format=yuv420p[v]')
sp.run(['ffmpeg','-y','-loglevel','error']+inp+['-filter_complex',';'.join(fc),'-map','[v]','-an','-t','10','-c:v','libx264','-crf','18','-preset','veryfast','-movflags','+faststart','of-cizgi-ornek.mp4'],check=True)
