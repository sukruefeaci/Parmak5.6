# python3 kapak.py <kare>
import sys
from PIL import Image,ImageDraw,ImageFont
im=Image.open(sys.argv[1]).convert('RGB'); d=ImageDraw.Draw(im); f=lambda b:ImageFont.truetype('LibreBaskerville-Regular.ttf',b)
im.paste(im.crop((4,100,5,640)).resize((1080,540)),(0,100)); d=ImageDraw.Draw(im)
for i,(y,b,r) in enumerate([('Çocuğunu senden',92,'#3a1f33'),('uzaklaştıran',92,'#3a1f33'),('4 cümle',128,'#b0432c')]): d.text((540,[290,410,560][i]),y,font=f(b),fill=r,anchor='mm')
im.save('kapak.png')
