# python3 kapak.py <kare>
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFont
im=Image.open(sys.argv[1]).convert('RGBA'); q=np.clip((np.arange(1920)-1080)/250,0,1); z=np.zeros((1920,1080,4),np.uint8); z[...,:3]=(56,28,40); z[...,3]=(255*q*q*(3-2*q))[:,None]; im.alpha_composite(Image.fromarray(z)); d=ImageDraw.Draw(im)
d.text((540,1440),'Fazladan Tabak',font=ImageFont.truetype('LibreBaskerville-Regular.ttf',118),fill='#f7f0e2',anchor='mm'); d.text((540,1600),'@birivayetstudio',font=ImageFont.truetype('InstrumentSans-Regular.ttf',42),fill='#e6dccb',anchor='mm'); im.convert('RGB').save('kapak.png')
