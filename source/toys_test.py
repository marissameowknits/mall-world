# toys: never outside their store, and never different while you are out in the mall
from shot import *
serve('site',8205);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b,pg=page(pw,900,500);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:500]))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8205/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());go(1);__mw.ren.render=()=>{};0")
    for n,x,y,z,sec in[('hall by the toy store',-9,0,18,120),('main hall',7,0,-20,60),('coin horse',-10,0,36,60),('upstairs',-11,6,20,60),('inside the toy store',-15.7,0,17.75,120),('hall again',-10,0,17,90)]:
        print(n,pg.evaluate("""([x,y,z,sec])=>{const M=__mw,S=M.S,L=M.cr.MV.L,TY=['teddy','ball','robot','block','top','jackC','rockh','trike','rideh','loco'];Object.assign(S,{x,y,z,pitch:0,hx:0,hz:0,vy:0,ride:-1});go(12);const T=L.filter(i=>TY.includes(i.k)),key=i=>[i.x.toFixed(3),i.z.toFixed(3),i.r.toFixed(3),i.rx.toFixed(3),i.alt,i.on].join();let p=new Map(T.map(i=>[i,key(i)])),ch={},outside=0;
         for(let q=0;q<sec*25;q++){S.yaw=Math.floor(q/40)*2.2+(q%40<14?(q%40)*.157:2.2);go(1);for(const i of T){const k=key(i);if(k!=p.get(i)){ch[i.k]=(ch[i.k]||0)+1;p.set(i,k)}if(i.k!='rideh'&&(Math.abs(i.x)<14.2||Math.abs(i.z-18)>5.7))outside++}}return JSON.stringify({ch,outside,furniture:L.filter(i=>i.b).map(i=>i.k)})}""",[x,y,z,sec]))
