# 2. bölüm sesi: python3 ses2.py cikti.wav [olc]
TELEFON={5,13}; KAPI={18}; YANKI={0,4,10,11}
def YAGMUR(K,D): return [(0,.32),(K['kart'],.32),(K['selam'],.4),(K['selam']+.4,.9),(K['yok']+1,.8),(K['hesap'],.3),(K['cek'],.14),(K['ani'],.14),(K['ani']+.2,.02),(K['kapi'],.08),(D-3,.03),(D,0)]
exec(open('sesortak.py').read())
def tok(b,k):
    q=Q(.3); ekle(np.sin(2*np.pi*(92*q+1.2*(1-np.exp(-q*60))))*np.exp(-q*24)+filt(gur(len(q)),150,1100)*np.exp(-q*55)*.6,b,k)
def gicirti(b,s,k,f=210): q=Q(s); f_=f*(1+.25*np.sin(q*3.1)+.06*np.sin(q*23)); ekle(filt(np.sign(np.sin(2*np.pi*np.cumsum(f_)/SR))*(np.sin(2*np.pi*17*q)>-.2),300,2600)*np.sin(np.pi*q/s),b,k,.3)
# imza, pazarlık
ciz(.55,2.5,.2); kum(.02,.5); kum(3.0,.6); kum(K['damla'],.35); yukselen(K['gider']+2.4,K['kart']-K['gider']-2.4,.22); kum(K['kart'],.8)
for b in np.arange(K['panik'],K['gider'],.8): kalp(b,.33)
q=Q(K['kapat']-K['tel']+.4); ekle(filt(gur(len(q)),1200,5000)*(.6+.4*np.sin(q*19)),K['tel'],.03)
kum(K['kapat'],.45); tik(K['ikili'],K['zorunda'],.05); kum(K['ikili']+.55,.8)
for b in np.arange(K['sure'],K['ikili'],.86): kalp(b,.3)
tik(K['kural'],K['burada'],.05); esinti(K['saatler'],1.2,.25,300,3000); can(K['burada']-.1,.35)
esinti(K['selam']-.15,1,.3,200,1400); cingirak(K['yok']+.3,.75); kum(K['yok']+.28,.9); q=Q(1.4); ekle(filt(gur(len(q)),30,400)*np.exp(-q*2.5),K['yok']+.28,1.0)
tik(K['hesap'],K['dede'],.06); kalp(K['hesap']+.4,.35); kalp(K['hesap']+1.4,.35); kalp(K['hesap']+2.4,.35)
# telefon
q=Q(K['ne']-K['fisilti']); ekle(filt(gur(len(q)),1200,5000)*(.6+.4*np.sin(q*19)),K['fisilti'],.03)
for o in (.15,.55,.95): q=Q(.2); ekle(np.sin(2*np.pi*440*q)*np.minimum(q*200,1)*np.minimum((.2-q)*200,1),K['bitti']+o,.1)
# raflar
for n in range(3): tok(R[15]['bas']+R[15]['kel'][n]['s']-.1,.22)
u=K['cek']+.55; q=Q(1.9); ekle(filt(gur(len(q)),50,700)*(.7+.3*np.sin(2*np.pi*13*q))*np.minimum(q*8,1)*np.minimum((1.9-q)*8,1),u,.75); gicirti(u,1.8,.07,150); kum(u+1.9,.7)
for i in range(9): q=Q(.25); ekle(np.sin(2*np.pi*(2600+i*211)*q)*np.exp(-q*30),u+.1+i*.19,.022,rg.uniform(-.8,.8))
esinti(K['ani']-.3,.8,.22,500,5000); esinti(K['kapi']-.3,.6,.2,400,4000)
# kapı
for o in (.75,1.2,1.65): tok(K['kapi']+o,1.15); kum(K['kapi']+o,.2,.6)
for b in np.arange(K['kapi']+2.1,K['ses'],.7): kalp(b,.4)
for o in (.05,.45,.85): q=Q(.25); ekle(filt(gur(len(q)),120,800)*np.sin(np.pi*q/.25),K['ses']+o,.12)
for b in np.arange(K['goz'],K['kol'],.58): kalp(b,.42)
gicirti(K['kol']+.35,.65,.05,420); tok(K['kol']+1.02,.45); gicirti(K['kol']+1.15,.8,.1,170); yukselen(K['kol']-.3,2.2,.42); kum(K['son'],.95,3.4)
# müzik
bolge(0,K['kart'],[(26,38,45,51),(25,37,44,50)],.017,4); bolge(K['kart'],K['tel'],[Dm],.022,2.5); bolge(K['tel'],K['sure'],[(27,39,45,52)],.018,3.5)
bolge(K['sure'],K['selam'],[Dm,Bb,Gm,Am],.014,4,1.0,.036); bolge(K['selam'],K['hesap'],[(26,38,45,51),(24,36,43,51)],.018,4); bolge(K['hesap'],K['dede'],[Gm],.013,4)
bolge(K['dede'],K['bitti'],[Bb,Ff,Gm,Dm],.016,3.4,.85,.036); bolge(K['say'],K['tozu'],[(26,38,44,50),(27,39,45,51)],.016,3.5); bolge(K['tozu'],K['ani'],[Dm],.012,4)
bolge(K['ani'],K['kapi'],[Bb,Ff,Cc],.018,2.4,.4,.036); bolge(K['kapi']+2,K['kol'],[(25,37,43,50),(26,38,44,51)],.017,4); bolge(K['kol'],K['son'],[(28,40,46,53)],.022,3); bolge(K['son'],D,[(26,38,45,53)],.024,3.4)
bitis()
