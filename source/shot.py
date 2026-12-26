import sys,http.server,threading,functools
from playwright.sync_api import sync_playwright
def serve(d,port):
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a):pass
        def copyfile(s,a,b):
            try:super().copyfile(a,b)
            except Exception:pass
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=d));threading.Thread(target=s.serve_forever,daemon=True).start()
def page(p,w,h,**k):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':w,'height':h},**k)
    pg.on('console',lambda m:print('C',m.text[:900][:900]) if m.type in('error',) and 'ERR_' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:300],(e.stack or '')[:500]));return b,pg
