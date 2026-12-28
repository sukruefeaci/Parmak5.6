import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
V="V6jwrhELTameIoMZ1qOx"
L=["İki baba, aynı gün, aynı fidandan aldı. Biri kurudu.",
"Birincisi ona en pahalı saksıyı aldı. Ama sulamaya hiç vakti olmadı.",
"İkincisinin eski bir tenekesi vardı. Ama her akşam yanına oturdu, suyunu verdi.",
"Yıllar geçti. Pahalı saksıda kuru bir dal kaldı. Teneke, koca ağaca dar geldi.",
"Çocuk da fidan gibidir. Saksısına değil, suyuna bakar."]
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
FX=[("su","gentle water pouring from a small watering can onto soil, close",2.5),("yaprak","leaves of a big tree rustling in a soft summer breeze, a few birds",6.0),("saksi","heavy ceramic pot placed down on stone, single soft thud",1.0),("teneke","small empty tin can set down on stone, light metallic clink",1.0),("bocek","quiet summer evening crickets in a garden, soft",5.0),("catla","metal can creaking and popping open, short",1.2),("cay","tea glass and small spoon clinking gently, short",1.0)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
