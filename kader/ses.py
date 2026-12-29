import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
N="V6jwrhELTameIoMZ1qOx" # anlatıcı: Dede Hasan
COCUK="C8MZBDZCotBm4GnHKHTy"; NINE="5Sv4oz4UmgctrUXTqWne"; USTA="j82ax9yhzfYwq9lDvRWL"; GENC="rSuyucEH95GpZEfLV0AM"
L=[(N,"Dede, hayatının en kötü gününü her yıl kutlardı."),
(COCUK,"[curious] Dede, kötü gün kutlanır mı?"),
(N,"O gün önce işinden oldu."),(USTA,"[firmly] Yarın gelme artık."),
(N,"Sonra yağmura tutuldu."),
(N,"Sonra da eve giden son otobüsü kaçırdı."),(GENC,"[shouting] Dur! Bekle!"),
(GENC,"[sighs] Neden hep ben?"),
(N,"O gün otobüsü kaçırmadı. Kaderine yetişti."),
(N,"Olur ki, bir şey sizin için hayırlı iken, siz onu hoş görmezsiniz... Allah bilir, siz bilmezsiniz."),
(NINE,"[laughs softly] İyi ki kaçırmışız."),
(N,"Dede, o kötü günü her yıl kutlardı.")]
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
FX=[("kibrit","match strike and small candle flame lighting, close",1.4),("atolye","small carpenter workshop ambience, hand saw on wood, distant hammer",4.0),("ruzgar","strong wind gust with rain, umbrella flipping inside out",2.5),("otobus","old bus engine starting and driving away on a wet road",5.0),("kosma","running footsteps splashing on wet street",3.0),("semsiye","rain drops drumming softly on an umbrella",5.0),("bilet","small paper ticket placed on a wooden table, soft",0.8)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
