TELEFON=KAPI=YANKI=set(); BASL,SONL=.01,.05
def YAGMUR(K,D): return [(0,0),(D,0)]
exec(open('sesortak.py').read())
def ton(b,m,s,k,d=3): q=Q(s); ekle(sum(np.sin(2*np.pi*nota(m)*h*q)/h**1.3 for h in (1,2,3,4))*np.minimum(q*80,1)*np.exp(-q*d)*np.minimum((s-q)*30,1),b,k)
def vurus(b,k=.7): q=Q(.6); ekle(np.sin(2*np.pi*(55+60*np.exp(-q*25))*q)*np.exp(-q*8)+filt(gur(len(q)),100,2500)*np.exp(-q*28)*.6,b,k)
def kay(b,s,k): q=Q(s); ekle(filt(gur(len(q)),900,6500)*np.sin(np.pi*q/s)**2,b,k)
# alarm, deklanşörler, haber jeneriği, horlama
for i in range(3):
    for o in (0,.09): q=Q(.07); ekle(np.sign(np.sin(2*np.pi*1950*q))*np.minimum(q*200,1)*np.minimum((.07-q)*200,1),.02+i*.26+o,.13)
for f in (.25,.62,1.7,1.85,2.4,3.0,3.55,3.75,4.5,5.25,5.45,6.0):
    for o in (0,.055): q=Q(.05); ekle(filt(gur(len(q)),1500,9000)*np.exp(-q*110),f+o,.38)
for i in range(4): q=Q(.11); ekle(np.sin(2*np.pi*(128+6*(i%2))*q+2*np.sin(2*np.pi*17*q))*np.sin(np.pi*q/.11),.98+i*.145,.2)
for z,ms in ((1.6,(57,64,69)),(3.4,(56,63,68)),(5.2,(53,60,65))):
    kay(z-.12,.25,.35); vurus(z+.05)
    for m in ms: ton(z+.05,m,.8,.1)
for i in range(14): q=Q(.05); ekle(np.sin(2*np.pi*(880 if i%4 else 1175)*q)*np.exp(-q*70),1.95+i*.25,.05,.3) if 1.95+i*.25<5 else None
q=Q(.3); ekle(np.sin(2*np.pi*80*q)*np.exp(-q*20)+filt(gur(len(q)),100,900)*np.exp(-q*30)*.6,4.42,.8)
q=Q(.8); ekle(filt(gur(len(q)),90,700)*(.5+.5*np.sign(np.sin(2*np.pi*27*q)))*np.sin(np.pi*q/.8)**2,5.75,.9)
bitis()
