"""left thumb steers, a flick of the right thumb glides on, a slow phone gets fewer pixels without a break"""
import random
from shot import *
port=8300+random.randrange(300);serve('site',port);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    errs=[];b,pg=page(p,390,760,device_scale_factor=3,has_touch=True,is_mobile=True);pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('console',lambda m:errs.append(m.text[:200]) if m.type in('error','warning') else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=16.667)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto(f'http://127.0.0.1:{port}/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("go(2);__mw.begin(__mw.fresh());go(2);__mw.cr.evT=1e9;window.rr=__mw.ren.render;__mw.ren.render=()=>{};window.pe=(t,id,x,y)=>document.getElementById('c').dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:'touch',clientX:x,clientY:y,bubbles:true}))")
    print('left thumb',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];for(const[n,dx,dy]of[['ahead',0,-46],['ahead and right',33,-33],['ahead, a little left',-14,-44],['right only',46,0]]){Object.assign(S,{x:-7.5,y:0,z:24,yaw:0,pitch:0,hx:0,hz:0,vy:0,ride:-1});go(2);pe('pointerdown',5,100,600);pe('pointermove',5,100+dx,600+dy);let r=0;for(let i=0;i<90;i++){go(1);r=Math.max(r,Math.abs(m.cam.rotation.z))}o.push([n,'turned '+(S.yaw*57.3).toFixed(0)+' deg','speed '+Math.hypot(S.hx,S.hz).toFixed(1),'lean '+(r*57.3).toFixed(1)]);pe('pointerup',5,100+dx,600+dy);go(120)}return o}"""))
    print('right thumb flick',pg.evaluate("""()=>{const m=__mw,S=m.S;Object.assign(S,{yaw:0});go(30);const y0=S.yaw;pe('pointerdown',6,300,400);for(let i=1;i<=8;i++){pe('pointermove',6,300-i*9,400);go(1)}const a=S.yaw-y0;pe('pointerup',6,228,400);go(60);const c=S.yaw-y0;return['turned by the thumb '+(a*57.3).toFixed(0),'after letting go '+(c*57.3).toFixed(0)]}"""))
    print('held still, then let go',pg.evaluate("""()=>{const m=__mw,S=m.S;const y0=S.yaw;pe('pointerdown',6,300,400);for(let i=1;i<=8;i++){pe('pointermove',6,300-i*9,400);go(1)}go(30);const a=S.yaw;pe('pointerup',6,228,400);go(60);return['moved on by '+((S.yaw-a)*57.3).toFixed(1)]}"""))
    pg.evaluate("()=>{__mw.ren.render=rr}")
    for i in range(3):
        pg.evaluate("()=>{const r=__mw.ren.render;__mw.ren.render=()=>{};go(220,34);__mw.ren.render=r;go(2,34)}");print('slow phone',pg.evaluate("[__mw.Q.lvl,__mw.Q.k,__mw.rts.main.width,__mw.rts.main.height,document.getElementById('c').width]"))
        pg.screenshot(path=f'/tmp/slow{i}.png')
    print('errors',errs[:5])
