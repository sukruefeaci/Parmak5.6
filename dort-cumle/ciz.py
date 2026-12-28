# python ciz.py <çıktı> <işçi> [önizleme saniyeleri]
import sys,base64,threading,http.server,functools,os
from multiprocessing import Process
N=1275
def isci(k,n,out,z):
    from playwright.sync_api import sync_playwright
    class L(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a): pass
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(L,directory='..')); threading.Thread(target=sv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(); g=b.new_page(); g.on('console',lambda m:m.type in('error','warning') and 'GPU stall' not in m.text and print(m.text[:300])); g.on('pageerror',lambda e:print(e)); g.goto(f'http://127.0.0.1:{sv.server_port}/dort-cumle/index.html'); g.wait_for_function('window.ready===true',timeout=25000)
        for i in z[k::n]: open(f'{out}/{i:04d}.jpg','wb').write(base64.b64decode(g.evaluate('t=>window.frame(t)',i/30)))
        b.close()
if __name__=='__main__':
    os.makedirs(sys.argv[1],exist_ok=True); n=int(sys.argv[2]); z=[round(float(x)*30) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else list(range(N)); P=[Process(target=isci,args=(k,n,sys.argv[1],z)) for k in range(n)]; [x.start() for x in P]; [x.join() for x in P]
