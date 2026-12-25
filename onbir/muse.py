import json,urllib.request,urllib.error,time,sys,base64
H={"Authorization":"Bearer x","Content-Type":"application/json"}
u=lambda f:("data:image/jpeg;base64," if f.endswith('jpg') else "data:audio/mpeg;base64,")+base64.b64encode(open(f,'rb').read()).decode()
def call(p,d=None):
    r=urllib.request.Request("https://api.meta.ai/v1/"+p,data=json.dumps(d).encode() if d else None,headers=H)
    try: return json.load(urllib.request.urlopen(r,timeout=120))
    except urllib.error.HTTPError as e: print(e.code,e.read()[:900].decode()); raise SystemExit(1)
ad,sure,*ref=sys.argv[1:]
d=dict(model="muse-video-2.0",prompt=open(ad+'.txt').read(),duration=int(sure),ratio="9:16",resolution="720p")
im=[{"image_url":u(f)} for f in ref if f.endswith('jpg')]; au=[{"audio_url":u(f)} for f in ref if f.endswith('mp3')]
if im: d["reference_images"]=im
if au: d["reference_audios"]=au
j=call("videos",d); print(ad,j['id'],flush=True)
for _ in range(34):
    time.sleep(12); j=call("videos/"+j['id'])
    if j['status'] in('completed','failed'): break
print(ad,j['status'],j.get('error'),j.get('usage'))
if j['status']=='completed': open(ad+'.mp4','wb').write(urllib.request.urlopen(urllib.request.Request(f"https://api.meta.ai/v1/videos/{j['id']}/content",headers=H),timeout=120).read())
