import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
N="V6jwrhELTameIoMZ1qOx" # anlatıcı: Dede Hasan
FIR="L0ScJe8qeJXJA6XKP7cK"; TEY="5Sv4oz4UmgctrUXTqWne"
L=[(FIR,"[shouting] Hırsız!"),
(N,"Fırıncı, yaşlı yağcı kadına çarşının ortasında böyle bağırdı."),
(FIR,"[angry] Bu yağ, yüz gram eksik!"),
(N,"Yetmedi, bütün çarşıyı başına topladı."),
(FIR,"[shouting] Bu kadından yağ almayın!"),
(FIR,"[angry] Söyle! Neyle tartıyorsun bunu?"),
(TEY,"[softly, calm] Benim kilom yok, evladım. Senden aldığım ekmekle tartıyorum."),
(N,"Eksik olan yağ değildi. Fırıncının ekmeğiydi."),
(FIR,"[ashamed, quietly] Hakkını helal et, teyze."),
(TEY,"[softly] Yalnız benden değil, evladım. O ekmeği yiyen herkesten iste."),
(N,"Çarşının ortasında aradığı hırsızı, kendi terazisinde buldu.")]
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
FX=[("vur","fist slamming hard on a wooden table, metal scale rattling",1.5),("carsi","busy old bazaar crowd murmur, distant voices",6.0),("ugultu","crowd gasping in surprise, short shocked murmur",2.0),("kefe","old brass balance scale pans clinking and settling",2.0),("demir","heavy iron weight placed on a metal pan, clunk",1.0),("gicir","slow metal creak of an old balance scale tilting",2.0),("ekmek","crusty bread loaf put down on a metal plate, soft thud",0.8)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
