# bölümün zaman planı: replik başlangıçları, plan kesmeleri, altyazı ve dudak verisi
import json
SES='../ses/'; SEN=json.load(open('../senaryo.json')); RENK=dict(ELIF='#ffc95c',RIZA='#8fd8e0',TAHSILDAR='#ff6f61',DEDE='#b6e07a')
A={}
def oku(i):
    a=json.load(open(f'{SES}{i:02d}.json')); ic=False; h=[]
    for x,y,z in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
        if x=='[': ic=True
        elif x==']': ic=False
        elif not ic and not (x==' ' and not h): h.append(dict(c=x,s=round(y,3),e=round(z,3)))
    k=[]; w=None
    for q in h:
        if q['c'].isspace(): w=None; continue
        if w is None: w=dict(w='',s=q['s'],e=q['e']); k.append(w)
        w['w']+=q['c']; w['e']=q['e']
    p=[[]]
    for q in k:
        p[-1].append(q)
        if q['w'][-1] in '.?!' or len(p[-1])>=4: p.append([])
    p=[x for x in p if x]
    for j in range(len(p)-1,0,-1):
        if len(p[j])==1 and p[j-1][-1]['w'][-1] not in '.?!': p[j-1]+=p.pop(j)
    A[i]=dict(id=i,harf=h,kel=k,parca=[x for x in p if x],renk=RENK[SEN[i][0]])
for i in range(len(SEN)): oku(i)
def kel(i,n): return A[i]['bas']+A[i]['kel'][n]['s']
K={}; T=0.0
def koy(i,ara=.3):
    global T
    T+=ara; A[i]['bas']=round(T,3); A[i]['son']=round(T+A[i]['harf'][-1]['e'],3); T=A[i]['son']
def kes(ad,t=None): K[ad]=round(T if t is None else t,3)
def bekle(s):
    global T
    T+=s
kes('h_sayfa'); koy(25,.35); kes('h_elif',kel(25,5)-.35); koy(26,.35); kes('h_golge',A[26]['bas']+.1); bekle(.45)
kes('kart'); bekle(1.9)
kes('sokak'); koy(0,.4); kes('telefon',kel(0,4)-.12); kes('can',T+.25); T+=1.15; kes('giris'); bekle(1.7)
kes('kapattik'); koy(1,.15); kes('borc',T+.15); koy(2,.3); kes('alay',T+.2); koy(3,.4); bekle(.5); kes('ciddi'); koy(4,.4); kes('defter',T+.2); bekle(3.1)
kes('gormedim'); koy(5,.2); kes('gorme',T+.12); koy(6,.3); kes('oku',T+.3); koy(7,.55); kes('lirasi',kel(7,12)-.12); kes('omur',T+.25); koy(8,.65); kes('nasil',T+.15); koy(9,.25)
kes('on_sene',T+.2); koy(10,.45); kes('hastane',kel(10,4)-.1); kes('eski',kel(10,8)-.15); kes('eski2',kel(10,14)-.2); kes('sabah',kel(10,20)-.25); kes('su',T+.35); koy(11,.5)
kes('dugun_g',T+.2); koy(12,.5); kes('dugun',kel(12,0)+.55); kes('bebek',kel(12,3)-.15); kes('deger',kel(12,6)-.15); koy(13,.75); kes('saat1',T+.35); bekle(1.5)
kes('dur',T); koy(14,.15); kes('benziyor',T+.1); koy(15,.35); bekle(.75); kes('karart'); bekle(.95); kes('amca'); koy(16,.25); kes('bos',T+.1); bekle(2.5)
kes('odendi'); bekle(2.5); kes('yaz'); koy(17,.9); bekle(.3); kes('yasim'); koy(18,.2); kes('saat2',T+.3); bekle(2.5); kes('kapida'); bekle(.5); koy(19,1.0); kes('kapattik2',T+.2); koy(20,.35)
kes('biliyorum',T+.2); koy(21,.5); kes('pesin',T+.3); koy(22,.65); kes('yazsak',T+.45); koy(23,.75); kes('dedeniz',T+.3); koy(24,.6); kes('oldu',T+.4); koy(27,.6); kes('borclu',T+.35); koy(28,.6); kes('sayfa3',kel(28,2)-.2)
kes('cal',T+.45); bekle(3.0); kes('yuz',T); bekle(1.5); kes('acildi'); koy(29,.9); kes('dinle',A[29]['bas']+.7); kes('kalem',kel(29,3)+.1); bekle(1.9); kes('son'); bekle(3.6)
json.dump(dict(sure=round(T,2),rep=[A[i] for i in sorted(A)],kesme=K),open('zaman.json','w'),ensure_ascii=False)
if __name__=='__main__':
    print('süre',round(T,1)); print(K)
