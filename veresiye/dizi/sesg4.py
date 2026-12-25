TELEFON=KAPI=YANKI=set(); BASL,SONL=.01,.05
def YAGMUR(K,D): return [(0,0),(D,0)]
exec(open('sesortak.py').read())
def surt(b,s,k): q=Q(s); ekle(filt(gur(len(q)),1500,7000)*np.sin(np.pi*q/s),b,k)
q=t; vz=(np.sin(2*np.pi*100*q)+.5*np.sin(2*np.pi*200*q))*.006; out+=vz[:,None]
for i in range(7): q=Q(.05); ekle(np.sin(2*np.pi*(2100 if i%2 else 1750)*q)*np.exp(-q*130),i+.02,.09,-.3)
surt(.02,.4,.5); surt(6.5,.35,.35)
# düğme, sıra zili ve geri giden sayının düşen notası
def ding(b,m,k=.3): q=Q(1.0); ekle(sum(np.sin(2*np.pi*nota(m)*h*q)*np.exp(-q*d)/h for h,d in ((1,4),(2,7),(3,11))),b,k,.2)
for b in (3.0,5.1):
    q=Q(.12); ekle(filt(gur(len(q)),300,3500)*np.exp(-q*70)+np.sin(2*np.pi*150*q)*np.exp(-q*40),b,.8)
    ding(b+.1,79); ding(b+.38,72)
for i,m in enumerate((58,57,56,55)): q=Q(.5 if i==3 else .16); ekle((np.sin(2*np.pi*nota(m)*q)+.5*np.sin(4*np.pi*nota(m)*q)+.3*np.sin(6*np.pi*nota(m)*q))*np.minimum(q*50,1)*np.exp(-q*3)*np.minimum((q[-1]-q)*30,1),5.75+i*.16,.2)
# müzik: neşeli bekleme müziği, düğmeyle birden kesilir
def org(m,b,s,k): q=Q(s); ekle((np.sin(2*np.pi*nota(m)*q)+.35*np.sin(4*np.pi*nota(m)*q))*np.minimum(q*60,1)*np.minimum((s-q)*30,1),b,k,.2,muz)
ez=[72,76,79,76,77,74,71,74,72,76,79,84,81,77,74,71]
for i in range(19):
    b=i*.25; org(ez[i%16],b,.22,.05)
    if i%2==0: org([48,55,53,55][(i//2)%4],b,.2,.07)
muz[int(3.0*SR):]=0
bitis()
