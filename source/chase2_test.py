from shot import *
import sys
serve('site',8167);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,506);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8167/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("""()=>{window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();go(1);window.rr=__mw.ren.render;window.norender=v=>{__mw.ren.render=v?()=>{}:rr.bind(__mw.ren)};window.WL=(s,a,b)=>{const[ix,iz,mx,mz]={h:[0,1,-30.23,98.98],w:[-1,0,-109.1,3.73]}[s];return[mx+ix*(a-14)-iz*b,mz+iz*(a-14)+ix*b]}}""")
    n=0
    for s,y in(('h',0),('h',6),('w',0),('w',6)):
        pg.evaluate("norender(1);__mw.Q.lvl=0;__mw.size()")
        print(s,y,'back turned',pg.evaluate("""([s,y])=>{const m=__mw,S=m.S,a=WL(s,24,-4),c=WL(s,18,-4);Object.assign(S,{x:a[0],z:a[1],y,vy:0,hx:0,hz:0,ride:-1,yaw:Math.atan2(-(c[0]-a[0]),-(c[1]-a[1]))});go(3,16);const D=()=>m.chase.map(q=>+Math.hypot(q.x-S.x,q.z-S.z).toFixed(1)).sort((a,b)=>a-b).join(' '),o=[m.zone+' '+m.chase.length,D()];for(let i=0;i<4;i++){go(150,40);o.push(D())}return o}""",[s,y]))
        pg.evaluate("norender(0);__mw.Q.lvl=2;__mw.size();(()=>{const S=__mw.S;for(let i=0;i<20;i++){S.yaw+=.157;go(1,16)}})()");n+=1;pg.screenshot(path=f's_b{n}.png')
        pg.evaluate("norender(1);__mw.Q.lvl=0;__mw.size()")
        print('  moves while watched',pg.evaluate("""([s,y])=>{const m=__mw,S=m.S;let bad=0,ch=0,mn=9;const snap=()=>m.mann.map(q=>[q.x,q.z,q.r,q.k]);let a=snap();const wp=[[24,-9],[42,-9],[42,9],[24,9]].map(q=>WL(s,...q));let w=0,stuck=0;S.sk=true;for(let i=0;i<1700;i++){const t=wp[w%4],dx=t[0]-S.x,dz=t[1]-S.z;if(Math.hypot(dx,dz)<1.4)w++;S.yaw=Math.atan2(-dx,-dz)+(i%240>170?3.0:0)+Math.sin(i*.05)*.3;m.K.KeyW=i%240>170?0:1;const x0=S.x,z0=S.z;go(1,16);if(m.K.KeyW&&Math.hypot(S.x-x0,S.z-z0)<.004)stuck++;const bb=snap();bb.forEach((q,k)=>{if(q.some((e,j)=>e!=a[k][j])){ch++;const p=m.mann[k];if(!m.unseen(p.x,p.y,p.z,1,p.zn))bad++}});m.chase.forEach(q=>mn=Math.min(mn,Math.hypot(q.x-S.x,q.z-S.z)));a=bb}m.K.KeyW=0;return{changes:ch,onScreen:bad,corners:w,stuck,closest:+mn.toFixed(2),y:S.y}}""",[s,y]))
    for s in 'hw':
        print(s,'after you leave',pg.evaluate("""(s)=>{const m=__mw,S=m.S;let a=WL(s,21,0);Object.assign(S,{x:a[0],z:a[1],y:0,hx:0,hz:0,yaw:s=='h'?3.14:1.57});go(4,16);a=WL(s,9,0);Object.assign(S,{x:a[0],z:a[1],yaw:s=='h'?0:-1.57});go(500,40);const k=s=='h'?[0,1,-30.23,98.98]:[-1,0,-109.1,3.73];return m.zone+' '+m.chase.map(q=>(14+k[0]*(q.x-k[2])+k[1]*(q.z-k[3])).toFixed(1)+','+(-k[1]*(q.x-k[2])+k[0]*(q.z-k[3])).toFixed(1)).join(' | ')}""",s))
        pg.evaluate("norender(0);__mw.Q.lvl=2;__mw.size();(()=>{const S=__mw.S;for(let i=0;i<20;i++){S.yaw+=.157;go(1,16)}})();go(2,16)");n+=1;pg.screenshot(path=f's_b{n}.png');pg.evaluate("norender(1);__mw.Q.lvl=0;__mw.size()")
    print('errors',errs[:4])
import cv2,numpy as np
a=[cv2.imread(f's_b{i}.png') for i in range(1,7)];cv2.imwrite('sheet.png',np.vstack([np.hstack(a[i:i+2]) for i in(0,2,4)]))
