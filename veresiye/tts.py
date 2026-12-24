import json,base64,urllib.request,sys,os,subprocess
V={"ELIF":"yLicw52DLpAN2Snhr13z","RIZA":"V6jwrhELTameIoMZ1qOx","TAHSILDAR":"GYYjvYBUewPSDNmt60NS","DEDE":"0DihkedLJYKoWg7H1u4d","AYSE":"5Sv4oz4UmgctrUXTqWne","MEMUR":"j82ax9yhzfYwq9lDvRWL","GENC":"UtI8LSMMDNx2i47tnKLQ"}
B=os.environ.get("BOLUM","1"); B="" if B=="1" else B; SES="ses"+B
L=json.load(open(f'senaryo{B}.json')); only=[int(x) for x in sys.argv[1:]] or range(len(L))
for i in only:
    s,t=L[i]
    b={"text":t,"model_id":"eleven_v4","language_code":"tr","voice_settings":{"stability":0.5,"similarity_boost":0.8}}
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{V[s]}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"xi-api-key":"x","content-type":"application/json"})
    try: d=json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: print(i,e.code,e.read()[:300]); break
    open(f'{SES}/{i:02d}.mp3','wb').write(base64.b64decode(d['audio_base64'])); a=d['alignment']
    json.dump(a,open(f'{SES}/{i:02d}.json','w'),ensure_ascii=False)
    dur=subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{SES}/{i:02d}.mp3']).decode().strip()
    print(i,s,dur,''.join(a['characters'])[:60],a['character_start_times_seconds'][:3],flush=True)
