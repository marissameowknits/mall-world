# furniture: how far does any piece ever get from where it belongs?
from shot import *
serve('site',8206);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b,pg=page(pw,900,500);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:500]))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8206/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());go(1);__mw.ren.render=()=>{};0")
    for n,x,y,z,sec in[('main hall',-7,0,10,120),('upstairs',-11,6,20,60),('cafe tables',0,0,50,90),('food court',60,0,-1,120),('offices',-60,6,36,120),('hollis',-28,0,100,60),('winding hall',-90,0,54,90),('toy store',-15.7,0,17.75,90)]:
        print(n,pg.evaluate("""([x,y,z,sec])=>{const M=__mw,S=M.S,C=M.cr,TY=/teddy|ball|robot|block|top|jackC|rockh|trike|rideh|loco|wagon/;Object.assign(S,{x,y,z,pitch:0,hx:0,hz:0,vy:0,ride:-1});go(12);let far=0,who='',turned=new Set(),popped=0;for(let q=0;q<sec*25;q++){S.yaw=Math.floor(q/40)*2.2+(q%40<14?(q%40)*.157:2.2);go(1);for(const i of C.MV.act){if(TY.test(i.k))continue;const d=Math.hypot(i.dx,i.dz);if(d>far){far=d;who=i.k}if(i.b)popped++;if(Math.abs(i.r-i.hr)>.02)turned.add(i)}}return JSON.stringify({zone:M.zone,farthest:+far.toFixed(2),who,popped,turnedInPlace:turned.size})}""",[x,y,z,sec]))
