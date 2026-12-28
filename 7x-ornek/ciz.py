# kareleri paralel çizer: python ciz.py <çıktı> <işçi sayısı>
import sys,base64,threading,http.server,functools,os
from multiprocessing import Process
N=327
def isci(k,n,out):
    from playwright.sync_api import sync_playwright
    class L(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a): pass
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(L,directory='scene')); threading.Thread(target=sv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(); g=b.new_page(); g.goto(f'http://127.0.0.1:{sv.server_port}/'); g.wait_for_function('window.ready===true',timeout=60000)
        for i in range(k,N,n):
            f=f'{out}/{i:04d}.jpg'
            if not os.path.exists(f): open(f,'wb').write(base64.b64decode(g.evaluate('t=>window.frame(t)',i/30)))
        b.close()
if __name__=='__main__':
    os.makedirs(sys.argv[1],exist_ok=True); n=int(sys.argv[2]); P=[Process(target=isci,args=(k,n,sys.argv[1])) for k in range(n)]; [x.start() for x in P]; [x.join() for x in P]
