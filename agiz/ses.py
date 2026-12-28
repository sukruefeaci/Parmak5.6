import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
V="V6jwrhELTameIoMZ1qOx"
L=["Ağzından bir cümle çıktı. Bir daha geri dönmedi.",
"“Bizim damat beceriksiz” dedin. Güldünüz, geçti.",
"Cümle geçmedi. Komşuya uğradı, büyüdü. Akrabaya uğradı, bir daha büyüdü.",
"Akşam, kızının penceresine kondu.",
"O bayram, iki sandalye boş kaldı. Sen sebebini hiç bilmedin.",
"Peygamberimiz, “Ya hayır söylesin, ya da sussun.” buyurdu.",
"“Damadım, hakkını helal et.” dedin. O da uçtu. O da yerini buldu."]
def u(i):
    b={"text":L[i],"model_id":"eleven_v4","language_code":"tr","voice_settings":{"stability":0.5,"similarity_boost":0.8}}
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
FX=[("kanat","small bird wings flapping quickly, taking off, close",1.5),("buyuk","large bird wings heavy slow flaps, low whoosh",2.0),("kahve","small turkish tea house ambience, quiet murmur of old men, tea glasses clinking",5.0),("gulme","two old men chuckling together warmly, short",2.0),("zil","simple home doorbell ding dong, soft",1.5),("ruzgar","quiet evening wind outside window, soft",4.0)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
