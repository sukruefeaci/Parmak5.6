import json,base64,urllib.request,sys
t="Kapını her gün açıyorsun. Peki içinde ne oluyor? Anahtarın dişleri, pimleri tek tek kaldırır. Hepsi aynı hizaya gelince, kilit döner."
b={"text":t,"model_id":"eleven_v4","language_code":"tr","voice_settings":{"stability":0.5,"similarity_boost":0.8}}
r=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/UtI8LSMMDNx2i47tnKLQ/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{"xi-api-key":"x","content-type":"application/json"})
d=json.load(urllib.request.urlopen(r)); open('ses-ham.mp3','wb').write(base64.b64decode(d['audio_base64'])); a=d['alignment']; w='';s=0
for c,x,y in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
    if c==' ': print(w,round(s,2),round(e,2)); w=''
    else:
        if not w: s=x
        w+=c; e=y
print(w,round(s,2),round(e,2))
