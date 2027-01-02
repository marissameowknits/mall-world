"""skate through every kind of place at full picture; look for black, broken or frozen spots"""
import random,io,sys
import numpy as np
from PIL import Image
from shot import *
port=8300+random.randrange(300);serve('site',port);js=open('node_modules/three/build/three.min.js').read()
lvl=int(sys.argv[1]) if len(sys.argv)>1 else 1
with sync_playwright() as p:
    errs=[];b,pg=page(p,480,300,device_scale_factor=1);pg.on('pageerror',lambda e:errs.append(str(e)[:200]));pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' or 'INVALID' in m.text or 'feedback' in m.text.lower() else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=16.667)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto(f'http://127.0.0.1:{port}/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate(f"__mw.Q.lvl={lvl};__mw.size();go(3);__mw.begin(__mw.fresh());go(2);document.getElementById('hud').style.opacity=0")
    sheet=Image.new('RGB',(480*4,300*4));k=0
    for n,x,y,z,yaw in[('hall',-7.5,0,30,0),('up',-11,6,20,0),('wind',-44,0,80,.9),('dept',1.3,0,-71,0),('hollis',-24.6,0,112,3.14),('weldon',-124,0,2,1.57),('bright',1,0,262,3.14),('food',40,0,-6,-1.57),('office',-46,6,30,1.5),('halls',40,0,30,-1.5),('pool',-40,0,-5,1.5),('third',11,24,-30,3.1),('beach',31.5,6,28.5,.1),('cine',46,6,-6,-1.5),('river',13,0,90,3),('toys',-17.6,0,18.5,1.5)]:
        pg.evaluate(f"()=>{{Object.assign(__mw.S,{{x:{x},y:{y},z:{z},yaw:{yaw},pitch:-.1,hx:0,hz:0,vy:0,ride:-1}});__mw.K.KeyW=1;for(let i=0;i<26;i++){{__mw.S.yaw+=Math.sin(i*.3)*.02;go(1)}}}}")
        a=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');sheet.paste(a,((k%4)*480,(k//4)*300));k+=1
        q=pg.evaluate("""()=>{const m=__mw,t=m.rts['h0'],w=t.width,h=t.height,b=new Uint16Array(w*h*4);m.ren.readRenderTargetPixels(t,0,0,w,h,b);let bad=0;for(let i=0;i<b.length;i++)if(((b[i]>>10)&31)==31)bad++;return bad}""");v=np.asarray(a,float).mean();print(n,'broken points',q,'brightness',round(float(v),1),flush=True)
    sheet.save(f'/tmp/tour{lvl}.png');print('errors',errs[:6])
