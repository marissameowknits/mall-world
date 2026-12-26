from shot import *
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def do_POST(s):
        open('out/'+s.path.split('/')[-1],'wb').write(s.rfile.read(int(s.headers['content-length'])));s.send_response(200);s.end_headers()
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8124),H);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b,pg=page(p,400,300);pg.goto('http://127.0.0.1:8124/build.html');pg.wait_for_function('window.res',timeout=280000);print(pg.evaluate('window.res'))
