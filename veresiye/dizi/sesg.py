TELEFON=KAPI=YANKI=set(); BASL,SONL=.01,.05
def YAGMUR(K,D): return [(0,0),(D,0)]
exec(open('sesortak.py').read())
def surt(b,s,k): q=Q(s); ekle(filt(gur(len(q)),1500,7000)*np.sin(np.pi*q/s),b,k)
q=t; vz=(np.sin(2*np.pi*100*q)+.5*np.sin(2*np.pi*200*q))*.006; out+=vz[:,None]
for i in range(7): q=Q(.05); ekle(np.sin(2*np.pi*(2100 if i%2 else 1750)*q)*np.exp(-q*130),i+.02,.09,-.3)
surt(.02,.4,.5); surt(.75,.35,.35)
# kepenk: hızlanan metal takırtı ve çarpma
z=3.55; i=0
while z<4.72: q=Q(.07); ekle(filt(gur(len(q)),700,6000)*np.exp(-q*60)+np.sin(2*np.pi*(820+(i%3)*90)*q)*np.exp(-q*70)*.5,z,.32); z+=.085-.03*((z-3.55)/1.2); i+=1
q=Q(.8); ekle(filt(gur(len(q)),60,3500)*np.exp(-q*22)+sum(np.sin(2*np.pi*f*q+f)*np.exp(-q*d)*.22 for f,d in ((180,7),(431,9),(767,11),(1220,14)))+np.sin(2*np.pi*58*q)*np.exp(-q*12),4.74,1.25)
for o in (.35,.62,.9): q=Q(.2); ekle(np.sin(2*np.pi*(640+o*80)*q)*np.exp(-q*26),4.75+o,.08,.2)
surt(5.72,.4,.5); q=Q(.4); ekle(np.sin(2*np.pi*95*q)*np.exp(-q*18)+filt(gur(len(q)),150,4000)*np.exp(-q*36),5.5,.8)
for o in (.0,.16,.32,.48): q=Q(.5); ekle(sum(np.sin(2*np.pi*f*q)*np.exp(-q*d) for f,d in ((2900,9),(5600,12))),6.35+o,.06,.4)
# müzik: neşeli bekleme müziği, kepenkle birden kesilir
def org(m,b,s,k): q=Q(s); ekle((np.sin(2*np.pi*nota(m)*q)+.35*np.sin(4*np.pi*nota(m)*q))*np.minimum(q*60,1)*np.minimum((s-q)*30,1),b,k,.2,muz)
ez=[72,76,79,76,77,74,71,74,72,76,79,84,81,77,74,71]
for i in range(19):
    b=i*.25; org(ez[i%16],b,.22,.05)
    if i%2==0: org([48,55,53,55][(i//2)%4],b,.2,.07)
muz[int(4.74*SR):]=0
bitis()
