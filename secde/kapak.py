import sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
Y='/mnt/skills/examples/canvas-design/canvas-fonts/'; o=Image.open(sys.argv[1]).convert('RGBA'); im=Image.new('RGBA',o.size,(60,24,40,255)); im.paste(o,(0,-300))
q=np.clip((np.arange(1920)-1130)/330,0,1); z=np.zeros((1920,1080,4),np.uint8); z[...,:3]=(38,16,34); z[...,3]=(255*q*q*(3-2*q))[:,None]; im.alpha_composite(Image.fromarray(z)); d=ImageDraw.Draw(im); f=lambda n,b:ImageFont.truetype(Y+n+'.ttf',b)
d.text((540,1390),'Baban secdeden',font=f('LibreBaskerville-Regular',104),fill='#f0ebe0',anchor='mm'); d.text((540,1515),'kalkmadı',font=f('LibreBaskerville-Regular',104),fill='#f0ebe0',anchor='mm'); d.text((540,1630),'@birivayetstudio',font=f('InstrumentSans-Regular',38),fill='#d8cfc4',anchor='mm'); im.convert('RGB').save('kapak.png')
