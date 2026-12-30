import json,base64,urllib.request
from concurrent.futures import ThreadPoolExecutor
N="V6jwrhELTameIoMZ1qOx" # anlatıcı: Dede Hasan
OGL="Bg85OXt1PWGCE6YXm8Ni"; ANA="5Sv4oz4UmgctrUXTqWne"
L=[(N,"Bu adam, annesini dağa bırakmaya götürüyor."),
(N,"Ona bakmaktan yorulmuştu."),
(ANA,"[softly, tender] Üşüdün mü, oğlum?"),
(N,"Kadın, geçtikleri her dala kırmızı bir ip bağladı."),
(OGL,"[annoyed] Boşuna bağlama, anne! Geri dönemezsin."),
(N,"Hava kararınca, annesini bir ağacın altına bıraktı."),
(OGL,"[coldly] Beni bekleme."),
(N,"Ama dönerken, yolunu kaybetti."),
(N,"O ipler, annenin dönüş yolu değildi. Oğlununkiydi."),
(OGL,"[crying] Anne! Affet beni."),
(ANA,"[softly, tender] Üşümüşsün, oğlum."),
(N,"Bu adam, annesini evine götürüyor.")]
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
FX=[("ruzgar","cold winter wind blowing through a pine forest, steady",8.0),("kar","slow heavy footsteps crunching in deep snow",5.0),("firtina","strong snowstorm wind howling at night in mountains",8.0),("kurt","single distant wolf howl at night",3.0),("ipses","wool yarn being pulled and tied, soft fabric rustle",1.5),("koskar","man running through deep snow, panting",4.0),("kus","gentle winter morning birds in forest",6.0),("diz","person dropping to knees in snow, soft thump",1.0)]
with ThreadPoolExecutor(4) as p:
    for i,W in enumerate(p.map(u,range(len(L)))): print(i,[(w[0],round(w[1],2),round(w[2],2)) for w in W])
    print(list(p.map(fx,FX)))
