# "Kayıtlara geçti" 1 sesi
TELEFON=set(); KAPI=set(); YANKI=set(); BASL,SONL=.01,.03
def YAGMUR(K,D): return [(0,0),(D,0)]
exec(open('sesortak.py').read())
def pop(b,k): q=Q(.25); ekle(np.sin(2*np.pi*(70*q+160*(1-np.exp(-q*40))/40))*np.exp(-q*22)+filt(gur(len(q)),200,2500)*np.exp(-q*40)*.5,b,k)
def kapi(b,k): pop(b,k); esinti(b,.45,k*.35,200,1800); q=Q(.5); ekle(sum(np.sin(2*np.pi*f*q+f)*np.exp(-q*d) for f,d in ((2100,9),(2900,12),(3700,14)))*.12,b+.18,k)
def carp(b,k): q=Q(.35); ekle(np.sin(2*np.pi*75*q)*np.exp(-q*20)+filt(gur(len(q)),80,900)*np.exp(-q*32)*.8,b,k); q=Q(.6); ekle(sum(np.sin(2*np.pi*f*q)*np.exp(-q*d) for f,d in ((1900,8),(2600,10),(3300,12)))*.1,b+.03,k)
# dolap uğultusu ve cırcır böceği
q=t; ugul=(np.sin(2*np.pi*50*q)+.6*np.sin(2*np.pi*100*q)+.35*np.sin(2*np.pi*150*q))*.012; acik=env([(0,.6),(.4,1),(K['kapan']+.7,1),(K['kapan']+.8,.4),(D-.3,.4),(D,.6)])
for c in (0,1): out[:,c]+=ugul*acik*duck
for b in np.arange(.2,D-.3,1.45): 
    for o in range(3): q=Q(.045); ekle(np.sin(2*np.pi*4300*q)*np.sin(np.pi*q/.045)**2,b+o*.075,.012,.6)
kapi(.03,.55); tikb=.42; q=Q(.06); ekle(np.sin(2*np.pi*3200*q)*np.exp(-q*120),tikb,.12)
kapi(K['acti'],.36); kum(K['bakti'],.25,.6); carp(K['kapatti']+.22,.48)
for i in range(4): q=Q(.13); ekle(filt(gur(len(q)),1800,7500)*np.sin(np.pi*q/.13),K['dort']+.12,.0 if i<3 else .3,.2)
esinti(K['kasik']-.02,.35,.35,900,6000); q=Q(1.1); ekle(sum(np.sin(2*np.pi*f*q)*np.exp(-q*d) for f,d in ((2637,5),(5310,7),(7900,10)))*.4,K['kasik']+.24,.22,.4)
v=kv=R[4]['bas']+R[4]['kel'][1]['s']; esinti(v-.25,.27,.4,400,4000); kum(v,.9,.9); q=Q(.4); ekle(np.sin(2*np.pi*95*q)*np.exp(-q*16)+filt(gur(len(q)),150,4500)*np.exp(-q*36),v,1.15)
carp(K['kapan']+.72,.7); esinti(K['kapan']+1.15,.4,.15,500,3000)
# müzik: yürüyen kontrbas + kuru pizzicato, kaşıkta susar
def bas(m,b,k=.13): q=Q(.42); ekle(sum(np.sin(2*np.pi*nota(m)*h*q)/h**1.4 for h in (1,2,3,4))*np.exp(-q*8)*np.minimum(q*300,1),b,k,-.15,muz)
def piz(m,b,k=.06): q=Q(.3); ekle(sum(np.sin(2*np.pi*nota(m)*h*q)/h**1.2 for h in (1,2,3,4,5))*np.exp(-q*17)*np.minimum(q*600,1),b,k,.35,muz)
vur=D/40; yur=[38,45,41,45,37,45,40,44]; mel={2:62,3:65,6:61,10:62,11:69,14:68,18:65,19:62,22:64,23:61}
for i in range(40):
    b=i*vur
    if K['memur2']+.1<b<v: continue
    if i%2==0: bas(yur[(i//2)%8],b)
    if i%24 in mel: piz(mel[i%24],b)
piz(50,v+.75,.09); piz(38,v+.95,.1)
bitis()
