import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
V="V6jwrhELTameIoMZ1qOx"
L=["Baban secdeye gitti... Kalkmadı.",
"Çünkü sen, sırtındaydın.",
"Dört yaşındaydın. Onu at sanıyordun. O, sen inene kadar bekledi.",
"Bunu Peygamberimizden öğrenmişti. Torunu sırtına binince, secdeyi uzatmış, “Acele ettirmek istemedim” demişti.",
"Yıllar geçti. Baban yine secdeye gitti. Bu kez, kalkamadı.",
"Sırtında sen yoktun artık. Yıllar vardı.",
"“Acele etme baba. Ben beklerim.”"]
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
FX=[("gulus","happy toddler giggling softly, cute, close, one child",2.0),("kumas","soft cloth rustle, person kneeling down on a rug",1.5),("saat","quiet wall clock ticking slowly in a silent room",4.0),("gece","calm summer night crickets, very soft ambience",6.0),("sabah","early morning birds chirping softly, distant, peaceful",5.0)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
