# ortak zaman planı araçları: replik başlangıçları, plan kesmeleri, altyazı ve dudak verisi
import json
import os
B_=os.environ.get('BOLUM','2'); SES=f'../ses{B_}/'; SEN=json.load(open(f'../senaryo{B_}.json')); RENK=dict(ELIF='#ffc95c',RIZA='#8fd8e0',TAHSILDAR='#ff6f61',DEDE='#b6e07a',AYSE='#e0b3e6',MEMUR='#ffd34d',GENC='#8fe0e8')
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
    p=[[w for w in x if (w['w'] if isinstance(w,dict) else w)!='…'] if isinstance(x,list) else x for x in p]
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

def bitir():
    json.dump(dict(sure=round(T,2),rep=[A[i] for i in sorted(A)],kesme=K),open(f'zaman{B_}.json','w'),ensure_ascii=False); print('süre',round(T,1)); print(K)
def son(): return T
