# does anything change while it is on screen? how many mannequins ever move?
import sys,json
from shot import *
serve('site',8199);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b,pg=page(pw,900,500);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:500]))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8199/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());go(1);window.R0=__mw.ren.render;__mw.ren.render=()=>{};0")
    pg.evaluate("""window.T_=(name,x,y,z,sec,walk)=>{const M=__mw,S=M.S,C=M.cr,V=THREE,cam=M.cam;Object.assign(S,{x,y,z,yaw:0,pitch:0,hx:0,hz:0,vy:0,ride:-1});go(10,30);
     const fr=new V.Frustum(),pm=new V.Matrix4(),sp=new V.Sphere();const st=new Map(),ms=new Map(),mm=new Set(),mset=new Set(),kinds={};let nomv=0,bad=[],n=0,mbad=0,br=0,live=0,inview=0;
     let yaw=0,tgt=0,wait=0,seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
     for(let i=0;i<sec*25;i++){if(--wait<=0){tgt=yaw+(rnd()-.5)*5.4;wait=20+rnd()*50}const d=Math.max(-.16,Math.min(.16,tgt-yaw));yaw+=d;S.yaw=yaw;
      if(walk&&i%2==0){const a=yaw,nx=S.x-Math.sin(a)*.09,nz=S.z-Math.cos(a)*.09;if(!M.blocked(nx,nz,S.y))S.x=nx,S.z=nz}
      /* what was on screen before this step, and still is after it */
      pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);const was=new Set();for(const it of C.MV.act){const sm=!it.T.c&&!it.T.s;sp.center.set(it.x,it.y+(sm?.08:.35),it.z);sp.radius=sm?.08:.2;if(fr.intersectsSphere(sp)&&Math.hypot(it.x-cam.position.x,it.z-cam.position.z)<it.T.far-1)was.add(it)}
      const mw=new Set();for(const m of M.mann)if(M.unseen&&m.zn==M.zone){sp.center.set(m.x,m.y+.95,m.z);sp.radius=.3;if(fr.intersectsSphere(sp)&&!M.unseen(m.x,m.y,m.z,1,m.zn))mw.add(m)}
      const pre=new Map();for(const it of C.MV.act)pre.set(it,[it.x,it.y,it.z,it.r,it.alt,it.on]);const mp=new Map();for(const m of M.mann)mp.set(m,[m.x,m.z,m.r,m.k]);
      const lx=S.x,ol=S.loop;go(1,40);if(Math.abs(S.x-lx)>3)continue;
      for(const[it,p]of pre){const c=Math.hypot(it.x-p[0],it.z-p[2])>.004||Math.abs(it.r-p[3])>.004||it.alt!=p[4]||it.on!=p[5];if(!c)continue;if(it.g=='train')continue;if(it.w){live++;continue}n++;kinds[it.k]=(kinds[it.k]||0)+1;if(was.has(it)&&!it.w)bad.push(it.k+' '+i+' '+[it.x-p[0],it.z-p[2],it.r-p[3]].map(v=>v.toFixed(2)))}
      for(const[m,p]of mp){if(m.zn!=M.zone)continue;if(m.x!=p[0]||m.z!=p[1]||m.r!=p[2]||m.k!=p[3]){mm.add(m);if(!m.mv)nomv++;pm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(pm);sp.center.set(p[0],m.y+.95,p[1]);sp.radius=.3;if(mw.has(m)&&fr.intersectsSphere(sp)&&!M.unseen(p[0],m.y,p[1],1,m.zn)){mbad++;bad.push('M'+m.kd+' '+i+' '+[m.x-p[0],m.z-p[1],m.r-p[2],m.k-p[3],m.y].map(v=>v.toFixed(2)))}}if(Math.hypot(m.x-S.x,m.z-S.z)<25&&m.x<3900)mset.add(m)}}
     return JSON.stringify({name,zone:M.zone,items:C.MV.act.length,changes:n,kinds,live,onscreen:bad.length,ex:bad.slice(0,4),mannequinsNear:mset.size,moved:mm.size,ofAll:M.mann.filter(m=>m.zn==M.zone).length,movers:M.mann.filter(m=>m.zn==M.zone&&m.mv).length,nonMoverMoves:nomv,mOnScreen:mbad,at:[S.x,S.y,S.z].map(v=>+v.toFixed(1))})};0""")
    if len(sys.argv)>1 and sys.argv[1]=='pics':
        pg.evaluate("__mw.Q.lvl=2;__mw.size();0")
        for n,x,y,z,s_,w,yaw in[('toy store',-17.6,0,18.5,40,0,2.4),('food court',50,0,-1,45,0,-1.2),('offices',-34,6,36,50,1,None),('bright',0,0,52,40,0,3.6),('main hall',-7,0,10,50,1,None),('wind',-30,0,70,1,0,0)]:
            print(pg.evaluate("([n,x,y,z,s,w])=>T_(n,x,y,z,s,w)",[n,x,y,z,s_,w]))
            for k in range(3):
                pg.evaluate("([yaw,k])=>{const S=__mw.S,a=(yaw===null?S.yaw:yaw)+k*2.1;for(let i=0;i<40;i++){S.yaw=a+3.14;S.pitch=-.05;go(1,40)}for(let i=0;i<4;i++){S.yaw=a;go(1,40)}__mw.ren.render=window.R0;go(2,30);__mw.ren.render=()=>{}}",[yaw,k]);pg.screenshot(path=f"s_mv_{n.replace(' ','')}{k}.png")
        sys.exit()
    L=[('toy store',-17.6,0,18.5,90,0),('main hall',-7,0,10,80,1),('food court',50,0,-1,90,0),('food walking',60,0,-1,60,1),('offices',-34,6,36,90,1),('brightwell tables',0,0,50,60,0),('hollis',-28,0,100,90,1),('dept',4,0,-75,90,1),('winding',0,0,0,0,0)]
    for n,x,y,z,s,w in[l for l in L if len(sys.argv)<2 or l[0] in sys.argv[1:]]:
        if s:print(pg.evaluate("([n,x,y,z,s,w])=>T_(n,x,y,z,s,w)",[n,x,y,z,s,w]))
