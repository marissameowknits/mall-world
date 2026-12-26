import sys,json
from shot import *
serve('site',8130)
js=open('node_modules/three/build/three.min.js').read()
views=json.loads(sys.argv[1]);W,H=(int(v) for v in(sys.argv[2] if len(sys.argv)>2 else '700x440').split('x'));pre=sys.argv[3] if len(sys.argv)>3 else ''
with sync_playwright() as p:
    b,pg=page(p,W,H)
    sn=set()
    def cw(m):
        t=m.text[:1200]
        if m.type=='warning' and 'GPU stall' not in t and 'deprecated' not in t and t not in sn and len(sn)<8:sn.add(t);print('W',t)
    pg.on('console',cw)
    pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8130/index.html',wait_until='domcontentloaded')
    try:pg.wait_for_function('window.__mw||document.getElementById("play").textContent=="Not loaded"',timeout=60000,polling=200)
    except Exception as e:print('timeout',pg.evaluate('document.getElementById("play").textContent'))
    if not pg.evaluate('!!window.__mw'):sys.exit()
    pg.evaluate("__mw.Q.lvl=2;__mw.size()")
    pg.evaluate("window.__fast=1;go(1)");pg.screenshot(path=f's_{pre}title.png')
    pg.evaluate("__mw.begin(__mw.fresh(true));document.getElementById('msg').style.display=document.getElementById('zone').style.display='none'")
    if pre=='x':pg.evaluate(open('x.js').read())
    for v in views:
        n,x,y,z,yaw,pit=v[:6]
        pg.evaluate(f"()=>{{Object.assign(__mw.S,{{x:{x},y:{y},z:{z},yaw:{yaw},pitch:{pit},hx:0,hz:0,vy:0}});{v[6] if len(v)>6 else ''};__mw.K.zz=1;go({v[7] if len(v)>7 else 3})}}")
        pg.screenshot(path=f's_{n}.png');print(n,pg.evaluate("[__mw.zone,__mw.S.y.toFixed(2),__mw.ren.info.render.calls,__mw.ren.info.render.triangles]"),flush=True)
