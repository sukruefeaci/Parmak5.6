import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
N="V6jwrhELTameIoMZ1qOx" # anlatıcı: Dede Hasan
ANNE="5Sv4oz4UmgctrUXTqWne"; KOMSU="9u6Mj3aHb83me7Jy6dpl"; BAKKAL="L0ScJe8qeJXJA6XKP7cK"; OGUL="Os5s4UKK6gp713qIj6Q6"
L=[(N,"Yalnız yaşayan bir anne, her akşam sofraya iki tabak koyardı."),
(N,"Önce komşusu fark etti."),(KOMSU,"[curious] Misafiri var herhalde."),
(N,"Sonra bakkal."),(BAKKAL,"[sighs] Yaşlandı, karıştırıyor."),
(N,"Sonunda oğlunu aradılar."),(KOMSU,"[worried] Annen artık unutuyor, evladım."),
(N,"Oğlu, yıllar sonra ilk kez o eve geldi."),
(OGUL,"[softly] Anne... Kime bu tabak?"),
(N,"Annesi unutmamıştı. Unutan, oğluydu."),
(ANNE,"[warmly] Otur oğlum, soğumasın."),
(N,"Anne, o akşam da sofraya iki tabak koydu.")]
def u(i):
    V,yz=L[i]
    b={"text":yz,"model_id":"eleven_v4","language_code":"tr","voice_settings":{"stability":0.5,"similarity_boost":0.8}}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"xi-api-key":"x","content-type":"application/json"})
    d=json.load(urllib.request.urlopen(r,timeout=80)); open(f'ses/{i}.mp3','wb').write(base64.b64decode(d['audio_base64'])); a=d['alignment']; W=[];w=None
    for c,x,y in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
        if c.isspace(): w=None; continue
        if w is None: w=[c,x,y]; W.append(w)
        else: w[0]+=c; w[2]=y
    json.dump(W,open(f'ses/{i}.json','w'),ensure_ascii=False); return W
def fx(a):
    n,t,s=a; r=urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128",json.dumps({"text":t,"duration_seconds":s,"prompt_influence":.6}).encode(),{"xi-api-key":"x","content-type":"application/json"})
    try: open(f'ses/{n}.mp3','wb').write(urllib.request.urlopen(r,timeout=80).read()); return n+' ok'
    except urllib.error.HTTPError as e: return n+str(e.read()[:200])
FX=[("tabak","ceramic plate placed gently on a wooden dinner table, single soft clink",1.0),("gece","quiet village street at night, crickets, far away dog",5.0),("bakkal","small old grocery shop, door bell jingles softly, quiet room",3.0),("sehir","muffled city traffic at night heard from inside an office",5.0),("yagmur","gentle rain on a stone street at night",6.0),("kapi","old wooden house door creaks open slowly",1.6),("kagitac","old paper unfolding softly, close",1.0),("kasik","cozy dinner, spoon touching a ceramic bowl softly",2.0)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
