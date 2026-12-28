from shot import *
import cv2,numpy as np
serve('site',8173);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,506);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8173/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("""()=>{window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();go(1);window.rr=__mw.ren.render;window.norender=v=>{__mw.ren.render=v?()=>{}:rr.bind(__mw.ren)};
     window.WL=(s,a,b)=>{if(s=='v')return[a,b];const[ix,iz,mx,mz]={h:[0,1,-30.23,98.98],w:[-1,0,-109.1,3.73]}[s];return[mx+ix*(a-14)-iz*b,mz+iz*(a-14)+ix*b]};
     window.glance=(turn,hold)=>{const m=__mw,S=m.S,n=Math.round(turn/.16);let moved=0;const snap=()=>m.mann.map(q=>[q.x,q.z,q.r,q.k].join());let a=snap();const f=(n2,dt)=>{for(let i=0;i<n2;i++){go(1,dt);const c=snap();c.forEach((v,k)=>{const q=m.mann[k];if(v!=a[k]&&!m.unseen(q.x,q.y,q.z,1,q.zn))moved++});a=c}};
      f(40,16);const y0=S.yaw,d=Math.random()<.5?1:-1;for(let i=1;i<=n;i++){S.yaw=y0+d*turn*i/n;f(1,16)}f(Math.round(hold/.016),16);for(let i=n-1;i>=0;i--){S.yaw=y0+d*turn*i/n;f(1,16)}f(3,16);
      const vis=m.mann.filter(q=>q.zn==m.zone&&Math.abs(q.y-S.y)<1&&!m.unseen(q.x,q.y,q.z,1,q.zn)),fa=q=>{const r=Math.atan2(S.x-q.x,S.z-q.z)-q.r;return Math.abs(Math.atan2(Math.sin(r),Math.cos(r)))},walk=vis.filter(q=>q.k>=12),w=walk[0];
      return{see:vis.length,walking:walk.length,facingYou:vis.filter(q=>fa(q)<.35).length,who:w?m.mann.indexOf(w):-1,far:w?+Math.hypot(w.x-S.x,w.z-S.z).toFixed(1):0,nearest:+Math.min(...vis.map(q=>Math.hypot(q.x-S.x,q.z-S.z))).toFixed(1),movedOnScreen:moved}}}""")
    n=0
    for s,a,bb,la,lb,y in(('v',2,-93,-24,-93,6),('v',-10,-64,-9,-90,0),('h',19,2,40,-6,0),('h',24,-9,42,-10,6),('w',20,0,40,2,0),('w',24,9,42,6,6)):
        pg.evaluate("norender(1);__mw.Q.lvl=0;__mw.size()")
        pg.evaluate("([s,a,b,la,lb,y])=>{const S=__mw.S,p=WL(s,a,b),q=WL(s,la,lb);Object.assign(S,{x:p[0],z:p[1],y,vy:0,hx:0,hz:0,ride:-1,pitch:-.03,yaw:Math.atan2(-(q[0]-p[0]),-(q[1]-p[1]))});go(60,16)}",[s,a,bb,la,lb,y])
        R=[pg.evaluate("([t,h])=>glance(t,h)",[t,h]) for t,h in((3.1,.5),(3.1,2),(2.0,.2),(3.1,.1),(2.4,1),(3.1,4),(1.7,.3),(3.1,1))]
        print(s,y);[print('   ',r) for r in R]
        pg.evaluate("norender(0);__mw.Q.lvl=2;__mw.size();go(2,1)");n+=1;pg.screenshot(path=f's_b{n}.png')
        if s=='h' and not y:
            pg.set_viewport_size({'width':390,'height':760});pg.evaluate('norender(1);__mw.Q.lvl=0;__mw.size();go(60,16)');[print('  phone',pg.evaluate('([t,h])=>glance(t,h)',[t,h])) for t,h in((3.1,.5),(1.2,.4),(2,1),(3.1,2),(1,.3))];pg.evaluate('norender(0);__mw.Q.lvl=1;__mw.size();go(2,1)');pg.screenshot(path='s_ph.png');pg.set_viewport_size({'width':900,'height':506})
    pg.evaluate("norender(1);__mw.Q.lvl=0;__mw.size()")
    print('skating about',pg.evaluate("""()=>{const m=__mw,S=m.S;let bad=0,ch=0,mn=99,behind=0,t=0,fh=0;const p0=WL('h',24,-9);Object.assign(S,{x:p0[0],z:p0[1],y:0,sk:true});go(3,16);const snap=()=>m.mann.map(q=>[q.x,q.z,q.r,q.k]);let a=snap();const wp=[[24,-9],[42,-9],[42,9],[24,9]].map(q=>WL('h',...q));let w=0;for(let i=0;i<3000;i++){const q=wp[w%4],dx=q[0]-S.x,dz=q[1]-S.z;if(Math.hypot(dx,dz)<1.4)w++;S.yaw=Math.atan2(-dx,-dz)+(i%240>170?3.0:0);m.K.KeyW=i%240>170?0:1;go(1,16);const c=snap();c.forEach((v,k)=>{if(v.some((e,j)=>e!=a[k][j])){ch++;const q=m.mann[k];if(!m.unseen(q.x,q.y,q.z,1,q.zn))bad++}});a=c;const near=m.mann.filter(q=>q.zn=='hollis'&&q.y==0);near.forEach(q=>{fh=Math.max(fh,Math.hypot(q.x-q.hx,q.z-q.hz))});}m.K.KeyW=0;return{changes:ch,onScreen:bad,corners:w,furthestFromItsOwnSpot:+fh.toFixed(1)}}"""))
    print('after leaving',pg.evaluate("()=>{const m=__mw,S=m.S;let a=WL('h',9,0);Object.assign(S,{x:a[0],z:a[1],y:0,yaw:0,hx:0,hz:0});go(400,40);return m.mann.filter(q=>q.zn=='hollis'&&q.y==0).filter(q=>q.z<107).length+' near the door, walking: '+m.mann.filter(q=>q.k>=12).length}"),errs[:4])
a=[cv2.imread(f's_b{i}.png') for i in range(1,7)];cv2.imwrite('sheet.png',np.vstack([np.hstack(a[i:i+2]) for i in(0,2,4)]))
