# things that turn up in front of you: where do they end up, how often, and does looking back ever show nothing?
from shot import *
serve('site',8202);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b,pg=page(pw,900,500);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:500]))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8202/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());go(1);__mw.ren.render=()=>{};0")
    for n,x,y,z,k in[('main hall',-7,0,10,40),('upstairs',-11,6,20,40),('toy store',-17.6,0,18.5,40),('food',60,0,-1,40),('offices',-60,6,36,40),('winding',-60,0,-20,40),('hollis',-28,0,100,30),('dept',4,0,-75,30)]:
        print(n,pg.evaluate("""([x,y,z,k])=>{const M=__mw,S=M.S,C=M.cr;Object.assign(S,{x,y,z,pitch:0,hx:0,hz:0,vy:0,ride:-1});if(n_=(M.zone=='wind')){}go(10);const w=self.__wind.pts;if(z==-20){let i=(w.length/3*.45|0);S.x=w[i*3];S.z=w[i*3+1];go(20)}let thing=0,mann=0,none=0;const D={},P=[];
         for(let q=0;q<k;q++){const a=q*1.3;for(let i=0;i<30;i++){S.yaw=a;go(1)}const L=new Map(C.MV.act.concat(C.MV.L).map(i=>[i,i.b])),t0=new Map(M.mann.map(m=>[m,m.co]));for(let i=0;i<10;i++){S.yaw=a+i*.32;go(1)}for(let i=0;i<20;i++)go(1);const nb=C.MV.act.concat(C.MV.L).filter(i=>i.b&&i.b!=L.get(i)),nm=M.mann.filter(m=>m.co&&!t0.get(m));if(nb.length){thing++;const i=nb[0];D[i.k]=(D[i.k]||0)+1;P.push([i.x,i.y,i.z].map(v=>+v.toFixed(1)).join());}else if(nm.length)mann++;else none++;for(let i=0;i<10;i++){S.yaw=a+3.2-i*.32;go(1)}}
         return JSON.stringify({zone:M.zone,at:[S.x.toFixed(0),S.z.toFixed(0)],thing,mann,none,D,P:P.slice(0,9)})}""",[x,y,z,k]))
