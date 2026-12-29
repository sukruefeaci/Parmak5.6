import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
N="V6jwrhELTameIoMZ1qOx" # anlatıcı: Dede Hasan
COCUK="C8MZBDZCotBm4GnHKHTy"; ANNE="9u6Mj3aHb83me7Jy6dpl"; BABA="Bg85OXt1PWGCE6YXm8Ni"; TORUN="9q3uhh453wT9R7x3sW1i"
L=[(COCUK,"[surprised] Dede, bunun içi boş!"),
(N,"Dede, bayramda torununa boş bir zarf verdi."),
(N,"İlk yıl..."),(ANNE,"[laughs softly] Unutmuştur canım."),
(N,"İkinci yıl..."),(BABA,"[whispers] Cimri işte, cimri."),
(N,"Üçüncü yıl..."),(TORUN,"[annoyed] İstemiyorum dede."),
(N,"Düğün günü, dede eski bir kutu getirdi."),
(TORUN,"[crying, voice breaking] Dedem..."),
(N,"Zarf boş değildi. Dolması zaman istiyordu."),
(N,"Yıllar sonra, o da torununa bir zarf uzattı.")]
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
FX=[("mutfak","quiet home kitchen, kettle simmering softly, a spoon stirring in a tea glass",4.0),("avlu","quiet village courtyard, sparrows chirping, light breeze",5.0),("adim","slow footsteps of one person walking on stone, four steps",2.5),("dugun","distant murmur of guests at a small outdoor wedding in the evening, warm, soft",6.0),("saril","soft cloth rustle of two people hugging",1.2)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
