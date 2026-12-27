from shot import *
import numpy as np
from PIL import Image
serve('site',8151);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,760,480);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else None)
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8151/index.html');pg.wait_for_function('window.__mw',timeout=60000,polling=200)
    pg.evaluate("window.__fast=1;__mw.Q.lvl=2;__mw.size();go(1);__mw.begin(__mw.fresh());document.getElementById('msg').style.display=document.getElementById('zone').style.display='none'")
    P="(()=>{const w=__wind,i=Math.round((66-w.S0)/.5);return [w.pts[i*3],w.pts[i*3+1]+w.L,w.pts[i*3+2]+Math.PI,w.L]})()"
    x,z,a,L=pg.evaluate(P)
    for d in(0,3.14):
        for k,zz in((0,z-.05),(1,z-.05-L)):
            pg.evaluate(f"()=>{{Object.assign(__mw.S,{{x:{x},y:0,z:{zz},yaw:{a+d},pitch:.02,hx:0,hz:0,vy:0,lap:0}});go(16)}}");pg.screenshot(path=f's_q{int(d)}{k}.png')
        A,B=[np.asarray(Image.open(f's_q{int(d)}{k}.png').convert('RGB'),float) for k in(0,1)];print('looking',('on','back')[d>0],'mean difference',round(abs(A-B).mean(),2),'max of blurred',round(np.asarray(Image.fromarray(abs(A-B).max(2).astype(np.uint8)).resize((76,48),Image.BOX)).max(),1))
    pg.evaluate("__mw.S.seen=Object.keys(__mw.Z);__mw.openMap()");pg.screenshot(path='s_q3.png');pg.evaluate("__mw.openMap()")
    pg.set_viewport_size({'width':390,'height':760})
    for lv in(1,0):
        for n,s,off in(('entry',-50,0),('straight',-15,0),('lit',30,0),('court',70,0),('dark',95,0),('lit copy',30,1)):
            print(lv,n,pg.evaluate(f"()=>{{const w=__wind,i=Math.round(({s}-w.S0)/.5),m=__mw;m.Q.lvl={lv};m.size();Object.assign(m.S,{{x:w.pts[i*3],y:0,z:w.pts[i*3+1]+{off}*w.L,yaw:w.pts[i*3+2]+Math.PI,pitch:0}});go(12);const r=m.ren,o=[],f=r.render;r.render=function(...a){{const t=r.info.render.triangles,c=r.info.render.calls;f.apply(r,a);const dt=r.info.render.triangles-t;if(dt>50)o.push(Math.round(dt/1000)+'k/'+(r.info.render.calls-c))}};go(1);r.render=f;return o}}"))
