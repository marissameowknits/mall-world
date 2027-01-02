"""being carried back a piece in a place that never ends must not show, and moving things must not smear"""
import sys,random,io
import numpy as np
from PIL import Image
from shot import *
port=8300+random.randrange(300);serve('site',port);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,640,360,device_scale_factor=1);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("let sd=7;Math.random=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=16.667)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto(f'http://127.0.0.1:{port}/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("__mw.Q.lvl=2;__mw.size();go(1);__mw.begin(__mw.fresh());go(1);__mw.cr.evT=1e9;document.getElementById('hud').style.opacity=0")
    im=lambda:np.asarray(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'),float)
    for n,x,y,z,yaw,key in(('hallways',95.6,0,30,-1.5708,'hl'),('offices',-87.6,6,36,1.5708,'ol'),('pools',-95.6,0,-6,1.5708,'wl'),('food court',67.6,0,-6,-1.5708,'loop'),("Brightwell's door",1.3,0,57.4,3.1416,None)):
        pg.evaluate(f"()=>{{const m=__mw;Object.assign(m.S,{{x:{x},y:{y},z:{z},yaw:{yaw},pitch:-.05,hx:{-7*np.sin(yaw)},hz:{-7*np.cos(yaw)},vy:0,ride:-1}});m.K.KeyW=1;window.__fast=1;go(2);window.__fast=0}}")
        last=None;D=[];hop=-1
        for i in range(36):
            k0=pg.evaluate(f"[__mw.S.{key or 'z'},__mw.S.x]");pg.evaluate("go(1)");k1=pg.evaluate(f"[__mw.S.{key or 'z'},__mw.S.x]")
            if i>7:
                a=im();
                if last is not None:D.append(round(float(np.abs(a-last).mean()),2))
                last=a
                if (abs(k1[0]-k0[0])>50 if key is None else k1[0]!=k0[0]) and D:hop=len(D)-1
        pg.evaluate("__mw.K.KeyW=0");print(n,'moved back at',hop,'change between pictures',D)
