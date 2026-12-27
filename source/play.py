from shot import *
serve('site',8140);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,760,480);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8140/index.html');pg.wait_for_function('window.__mw',timeout=60000,polling=200)
    pg.evaluate("window.__fast=1;__mw.Q.lvl=0;__mw.size();go(1);__mw.begin(__mw.fresh(true));go(1)")
    print('reach',pg.evaluate("""()=>{const m=__mw;const seen=new Set(),q=[[-2.5,53,0]];const key=(x,z,y)=>x+','+z+','+Math.round(y*2);let n=0;const hit={};
     while(q.length&&n++<900000){const[x,z,y]=q.pop();for(const k in m.items){if(k=='food')continue;const p=m.items[k].position;if(Math.hypot(p.x-x,p.z-z)<1.5&&Math.abs(p.y-y-1.1)<1.8)hit[k]=1}
      for(const l of m.lifts)if(x>Math.min(l[0],l[1])&&x<Math.max(l[0],l[1])&&z>l[3]&&z<l[4]&&Math.abs(y-l[2])<1)hit['lift'+l[0]+','+l[2]]=1;if(z>58.9&&Math.abs(x)<7)hit.exit=1;if(x>65&&z<0&&z>-12)hit.foodhall=1;if(z<-90)hit.deptfloor=1;
      for(const[dx,dz]of[[.5,0],[-.5,0],[0,.5],[0,-.5]]){const X=x+dx,Zz=z+dz;for(const up of [0,1.1]){if(m.blocked(X,Zz,y+up))continue;const f=m.floorAt(X,Zz,y+up);if(f<-50)continue;const k=key(X,Zz,f);if(!seen.has(k)){seen.add(k);q.push([X,Zz,f])}break}}}
     return [n,hit]}"""))
    print('dept',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];Object.assign(S,{x:1.3,y:0,z:-70,vy:0,hx:0,hz:0,yaw:0});go(2);const walk=(X,Z,n=900)=>{for(let k=0;k<n;k++){const dx=X-S.x,dz=Z-S.z,d=Math.hypot(dx,dz);if(d<.7)break;S.yaw=Math.atan2(-dx,-dz);m.K.KeyW=1;m.step(.016)}m.K.KeyW=0;o.push([S.x.toFixed(1),S.y.toFixed(1),S.z.toFixed(1)].join(','))};walk(1.3,-73);walk(1.3,-87.6);walk(-3,-93);walk(-12.5,-93);walk(-15.2,-94.4);return [o,S.got]}"""))
    print('food',pg.evaluate("""()=>{const m=__mw,S=m.S;Object.assign(S,{x:29,y:0,z:-6,yaw:-1.5708,vy:0,hx:0,hz:0});go(2);m.K.KeyW=1;let t=0,k=0;while(!S.got.includes('food')&&t<60){m.step(.03);t+=.03;if(++k%25==0)go(1,1)}m.K.KeyW=0;return[t.toFixed(1),S.loop,S.x.toFixed(1),S.got]}"""))
    print('hops',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];S.loop=0;for(const u of [.15,.31,.42,.56,.62,.75,.85]){m.ride[0].u=u;m.world(.001);const p=m.ride[0].g.position;Object.assign(S,{x:p.x-2,z:p.z,y:0,vy:0,ride:-1});go(1,1);m.act();const r=S.ride;for(let i=0;i<20;i++)m.step(.016);const y=S.y.toFixed(2);m.act();for(let i=0;i<75;i++)m.step(.016);o.push([u,'ride'+r,y,S.x.toFixed(1),S.z.toFixed(1),S.y.toFixed(1)].join(' '))}return o}"""))
    print('esc',pg.evaluate("""()=>{const m=__mw,S=m.S;Object.assign(S,{x:3.9,y:0,z:13.1,yaw:3.1416,vy:0,hx:0,hz:0,ride:-1});go(1,1);m.K.KeyW=1;for(let k=0;k<220;k++)m.step(.016);m.K.KeyW=0;return[S.x.toFixed(1),S.y.toFixed(1),S.z.toFixed(1)]}"""))
    print('glide',pg.evaluate("()=>{const m=__mw,S=m.S;Object.assign(S,{x:-7.5,y:0,z:24,yaw:0,hx:0,hz:0,vy:0,sk:true});go(1,1);m.K.KeyW=1;for(let i=0;i<120;i++)m.step(.016);const v=Math.hypot(S.hx,S.hz);m.K.KeyW=0;const z=S.z;for(let i=0;i<120;i++)m.step(.016);return[v.toFixed(1),(z-S.z).toFixed(1)]}"))
    print('walker',pg.evaluate("""()=>{const m=__mw;m.begin(Object.assign(m.fresh(false),{got:['cine'],x:-9,z:0}));let seen=0;for(let i=0;i<1500&&m.mode=='play';i++){m.step(.04);if(m.fw.visible)seen++;if(i%300==0)go(1,1)}return[seen,m.mode,m.S.luc.toFixed(0)]}"""))
    pg.wait_for_timeout(700)
    print('win',pg.evaluate("()=>{const m=__mw;m.begin(m.fresh(false));m.S.got=Object.keys(m.items);m.S.x=0;m.S.z=59;go(4);return [m.mode,document.getElementById('es').textContent]}"))
    pg.set_viewport_size({'width':390,'height':760})
    pg.evaluate("document.body.classList.add('touch');__mw.Q.lvl=1;__mw.size();__mw.begin(__mw.fresh(false));__mw.S.seen=['con','food','dept','river'];__mw.S.got=['dept'];__mw.ride[0].u=.52;go(1,1);const p=__mw.ride[0].g.position;Object.assign(__mw.S,{x:p.x-3.2,z:p.z,yaw:.5,pitch:-.05,y:0});go(4)");pg.screenshot(path='s_p1.png')
    pg.evaluate("Object.assign(__mw.S,{x:5,z:-63,yaw:.12,pitch:.05,y:0});go(4)");pg.screenshot(path='s_p2.png')
    pg.evaluate("__mw.openMap()");pg.screenshot(path='s_p3.png');pg.evaluate("__mw.openMap()")
    pg.evaluate("__mw.Q.lvl=0;__mw.size();Object.assign(__mw.S,{x:-9,z:30,yaw:.1,pitch:0,y:0});go(3)");pg.screenshot(path='s_p4.png')
