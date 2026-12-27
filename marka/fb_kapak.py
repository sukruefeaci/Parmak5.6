# Facebook kapağı: 1640x924; bilgisayar ortadaki 1640x624'ü, telefon tamamını gösterir
from PIL import Image,ImageDraw,ImageFont
F='/mnt/skills/examples/canvas-design/canvas-fonts/'; S=2; f=lambda n,s:ImageFont.truetype(F+n,s*S)
k=Image.open('veresiye/marka/sade/logo-koyu.png').convert('RGB'); im=Image.new('RGB',(1640*S,924*S),k.getpixel((5,5)))
l=Image.open('veresiye/marka/sade/logo-saydam.png').convert('RGBA'); l=l.crop(l.getbbox()); h=300*S; l=l.resize((int(l.width*h/l.height),h),Image.LANCZOS)
im.paste(l,((im.width-l.width)//2,232*S),l); d=ImageDraw.Draw(im)
d.text((820*S,622*S),'Söyleyemediklerimizin 30 saniyelik filmi.',font=f('Outfit-Regular.ttf',42),fill='#b9b5ac',anchor='mm')
im.resize((1640,924),Image.LANCZOS).save('marka/fb-kapak.png')
