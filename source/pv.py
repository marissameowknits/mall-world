"""look into the pool rooms: pv.py name:piece:u:y:z:yaw:pitch ..."""
from shot import *
import sys
serve('site',8196);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    W,H=(900,560);b,pg=page(p,W,H);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:500]) if m.type=='error' else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8196/index.html')
    try:pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    except Exception:print(errs[:3]);sys.exit()
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=2;__mw.size();__mw.cr.evT=1e9;go(2)")
    T=[1,2,4,3,5,1,4,2,5,3]
    for a in sys.argv[1:]:
        n,q,u,y,z,w,t=a.split(':');q=int(q);u=float(u)
        # first step into the pools, then jump to the step where that room stands
        if q==0:x=-26-u;wl=0
        else:k=next(i+1 for i,v in enumerate(T) if v==q and i>=1) if q!=1 else 6;wl=k-2;x=-26-48-u;
        pg.evaluate(f"()=>{{const S=__mw.S;if(__mw.zone!='water'){{Object.assign(S,{{x:-30,y:0,z:-6,wl:0,hx:0,hz:0,vy:0}});go(2)}}Object.assign(S,{{x:{x},y:{y},z:{z},yaw:{w},pitch:{t},wl:{wl},hx:0,hz:0,vy:0}});go(1,1);Object.assign(S,{{x:{x},y:{y},z:{z},wl:{wl},hx:0,hz:0,vy:0}});go(7,30)}}")
        if n.startswith('m'):print('STAND',pg.evaluate("""()=>{const m=__mw,S=m.S,q=m.mann.filter(q=>q.zn=='water');const o=[];q.forEach((a,i)=>{for(let t=0;t<400;t++){const D=4+i*3+Math.random()*5,w=S.yaw+(Math.random()-.5)*.9,x=S.x-Math.sin(w)*D,z=S.z-Math.cos(w)*D,y=m.cr.poolFloor(x,z,S.y+.3);if(y<-1.4||y>.2||m.blocked(x,z,y,.4))continue;a.x=x;a.y=y;a.z=z;a.r=Math.atan2(S.x-x,S.z-z);a.co=1;a.seen=1;m.pose(a,[0,7][i%2]);a.m.position.set(x,y,z);a.m.rotation.y=a.r;a.m.updateMatrixWorld();o.push([x.toFixed(1),y.toFixed(2),z.toFixed(1)]);break}});go(2,1);return o}"""))
        pg.screenshot(path=f's_{n}.png');print(n,pg.evaluate("[__mw.zone,__mw.S.x.toFixed(1),__mw.S.y.toFixed(2),__mw.S.wl,__mw.ren.info.render.calls,__mw.ren.info.render.triangles]"),flush=True)
    print('errors',errs[:3]);b.close()
