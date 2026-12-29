import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
N="V6jwrhELTameIoMZ1qOx" # anlatıcı: Dede Hasan
USTA="QAABwpMjK3YR9pYW5FDO"; CIRAK="C8MZBDZCotBm4GnHKHTy"
L=[(USTA,"[angry] Yine geç kaldın!"),
(N,"Çarşının en iyi saatçisi, çırağını her sabah azarlardı."),
(N,"Çırak, ertesi gün koşarak geldi."),(USTA,"[annoyed] On dakika geç!"),
(N,"Sonraki gün, yevmiyesini kesti."),(USTA,"[sternly] Geç gelene para yok."),
(N,"Üçüncü gün, kapıyı gösterdi."),(USTA,"[shouting] Bir daha gelme!"),
(N,"Geç kalan çırak değildi. Yanlış olan, ustanın saatiydi."),
(USTA,"[softly, regretful] Neden söylemedin, evladım?"),
(CIRAK,"[softly] Utanırsınız diye, ustam."),
(N,"Çarşının en iyi saatçisi, o günden sonra önce kendi saatine baktı.")]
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
FX=[("tiktak","many old clocks ticking together in a quiet clockmaker shop",5.0),("kos","child running footsteps on cobblestone street, fast",3.0),("carsi","small town bazaar in the morning, soft distant voices, sparrows",5.0),("can","old town clock tower bell striking, two slow deep bongs",4.5),("cam","finger tapping twice on glass of a clock",0.8),("kurma","winding an old clock with a key, soft ratchet clicks",2.0),("guvercin","pigeons flapping wings taking off",1.6)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
