TELEFON=KAPI=YANKI=set(); BASL,SONL=.01,.05
def YAGMUR(K,D): return [(0,0),(D,0)]
exec(open('sesortak.py').read())
def ton(b,m,s,k,d=3): q=Q(s); ekle(sum(np.sin(2*np.pi*nota(m)*h*q)/h**1.3 for h in (1,2,3,4))*np.minimum(q*80,1)*np.exp(-q*d)*np.minimum((s-q)*30,1),b,k)
def vurus(b,k=.7): q=Q(.6); ekle(np.sin(2*np.pi*(55+60*np.exp(-q*25))*q)*np.exp(-q*8)+filt(gur(len(q)),100,2500)*np.exp(-q*28)*.6,b,k)
def kay(b,s,k): q=Q(s); ekle(filt(gur(len(q)),900,6500)*np.sin(np.pi*q/s)**2,b,k)
# hava durumu müziği, gök gürültüsü, şemsiye, yağmur
ez=[67,71,74,79,78,74,71,74,66,69,74,78,76,74,69,71]
for i in range(34):
    z=i*.125
    if z<4.0: ton(z,ez[i%16],.18,.045,9)
    if z<4.0 and i%4==0: ton(z,[43,50,42,50][(i//4)%4],.35,.13,5)
def gok(b,k): q=Q(1.3); ekle(filt(gur(len(q)),35,320)*np.exp(-q*3)*np.minimum(q*40,1)*(1+.6*np.sin(2*np.pi*7*q)),b,k); q=Q(.12); ekle(filt(gur(len(q)),1500,7000)*np.exp(-q*40),b,k*.3)
gok(1.29,.9); gok(2.58,1.1); kay(1.5,.8,.2); kay(3.0,1.0,.3)
gok(4.08,1.9); vurus(4.1,.9)
for m in (50,56,62): ton(4.1,m,.9,.12)
for i in range(3): q=Q(.16); ekle(np.sin(2*np.pi*(960 if i%2 else 760)*q)*np.sin(np.pi*q/.16),4.3+i*.18,.1)
q=Q(.16); ekle(filt(gur(len(q)),200,3500)*np.sin(np.pi*q/.16),4.92,.9); vurus(5.02,.35)
q=Q(1.75); ekle(filt(gur(len(q)),1200,8000)*np.minimum(q*5,1)*np.minimum((1.75-q)*4,1),4.95,.22)
for i in range(16): q=Q(.03); ekle(np.sin(2*np.pi*(500+90*(i*7%5))*q)*np.exp(-q*130),5.1+i*.097,.12,.3*(-1)**i)
bitis()
