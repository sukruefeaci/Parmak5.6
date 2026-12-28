import sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
Y='/mnt/skills/examples/canvas-design/canvas-fonts/'; im=Image.open(sys.argv[1]).convert('RGBA')
q=np.clip((np.arange(1920)-1050)/420,0,1); z=np.zeros((1920,1080,4),np.uint8); z[...,:3]=(38,16,34); z[...,3]=(225*q*q*(3-2*q))[:,None]; im.alpha_composite(Image.fromarray(z)); d=ImageDraw.Draw(im); f=lambda n,b:ImageFont.truetype(Y+n+'.ttf',b)
d.text((540,1290),'Anneye “öf”',font=f('LibreBaskerville-Regular',116),fill='#f0ebe0',anchor='mm'); d.text((540,1430),'demek',font=f('LibreBaskerville-Regular',116),fill='#f0ebe0',anchor='mm'); d.text((540,1555),'@birivayetstudio',font=f('InstrumentSans-Regular',38),fill='#d8cfc4',anchor='mm'); im.convert('RGB').save('kapak.png')
