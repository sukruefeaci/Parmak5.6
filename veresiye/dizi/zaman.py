# ses zamanlarından plan ve altyazı verisi
import json
BAS=[0.45,7.35,9.05,13.0,19.15]; SES='../ses/'; RENK={'E':'#ffc95c','R':'#8fd8e0'}; KIM='EERER'
rep=[]
for i,b in enumerate(BAS):
    a=json.load(open(f'{SES}{i:02d}.json')); c=a['characters']; s=a['character_start_times_seconds']; e=a['character_end_times_seconds']; ic=False; h=[]
    for x,y,z in zip(c,s,e):
        if x=='[': ic=True
        elif x==']': ic=False
        elif not ic: h.append(dict(c=x,s=round(y,3),e=round(z,3)))
    k=[]; w=None
    for q in h:
        if q['c'].isspace(): w=None; continue
        if w is None: w=dict(w='',s=q['s'],e=q['e']); k.append(w)
        w['w']+=q['c']; w['e']=q['e']
    p=[[]]
    for q in k:
        p[-1].append(q)
        if q['w'][-1] in '.?!' or len(p[-1])>=4: p.append([])
    rep.append(dict(bas=b,son=round(b+h[-1]['e'],2),renk=RENK[KIM[i]],harf=h,parca=[x for x in p if x]))
yarin=next(q['s'] for q in rep[0]['parca'][1])
json.dump(dict(sure=27.0,rep=rep,kesme=[0,round(BAS[0]+yarin-.12,2),4.45,5.35,7.2,8.95,12.85,18.35,22.55]),open('zaman.json','w'),ensure_ascii=False)
print([ (r['bas'],r['son'],[[w['w'] for w in p] for p in r['parca']]) for r in rep], yarin)
