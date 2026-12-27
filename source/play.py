from shot import *
serve('site',8140);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,760,480);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8140/index.html');pg.wait_for_function('window.__mw',timeout=60000,polling=200)
    pg.evaluate("window.__fast=1;__mw.Q.lvl=0;__mw.size();go(1);__mw.begin(__mw.fresh());go(1)")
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
    print('wind',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];Object.assign(S,{x:-9.6,y:0,z:57,yaw:3.14,vy:0,hx:0,hz:0,ride:-1,sk:true});go(2);const w=JSON.parse(JSON.stringify(window.__wind)),p=w.pts;const near=(x,z,k)=>{let b=1e9,j=0;for(let i=0;i<p.length/3;i++){const d=(p[i*3]-x)**2+(p[i*3+1]-z)**2;if(d<b){b=d;j=i}}return j};
      let t=0,maxd=0,stuck=0,px=S.x,pz=S.z;const side=[2.4,-2.4];while(S.lap<3&&t<260){let zz=S.z;while(zz>w.z1+w.L)zz-=w.L;const j=Math.min(p.length/3-1,near(S.x,zz)+8),a=p[j*3+2],u=2.3,X=p[j*3]+u*Math.cos(a),Zz=p[j*3+1]-u*Math.sin(a);S.yaw=Math.atan2(-(X-S.x),-(Zz-zz));m.K.KeyW=1;m.step(.03);t+=.03;if(Math.hypot(S.x-px,S.z-pz)<.02)stuck++;px=S.x;pz=S.z}
      o.push('laps '+S.lap+' in '+t.toFixed(0)+'s, stuck steps '+stuck,m.zone);
      const lap=S.lap;t=0;while(m.zone=='wind'&&t<120||S.z>60.2){let zz=S.z,k=0;while(zz>w.z1+w.L+3){zz-=w.L;k++}const j=Math.max(0,near(S.x,zz)-8),a=p[j*3+2],u=2.3,X=j?p[j*3]+u*Math.cos(a):-9.6,Zz=j?p[j*3+1]-u*Math.sin(a):57;S.yaw=Math.atan2(-(X-S.x),-(Zz-zz));m.step(.03);t+=.03;if(t>120)break}m.K.KeyW=0;o.push('home in '+t.toFixed(0)+'s',S.x.toFixed(1)+','+S.z.toFixed(1),m.zone);
      /* walls hold, open stores can be entered */
      let leak=0,n=0,inside=0;for(let i=4;i<p.length/3-60;i+=3){const a=p[i*3+2];for(const u of[-7.4,7.4,-6.9,6.9]){n++;const X=p[i*3]+u*Math.cos(a),Zz=p[i*3+1]-u*Math.sin(a);if(!m.blocked(X,Zz,0))inside++}for(const u of[-24,24]){const X=p[i*3]+u*Math.cos(a),Zz=p[i*3+1]-u*Math.sin(a);if(Zz>61&&X<-6&&!m.blocked(X,Zz,0))leak++}}o.push('points behind the store line that are open '+inside+' of '+n+', leaks '+leak);return o}"""))
    pg.wait_for_timeout(700)
    print('win',pg.evaluate("()=>{const m=__mw;m.begin(m.fresh());m.S.got=Object.keys(m.items);m.S.x=0;m.S.z=59;go(4);return [m.mode,document.getElementById('es').textContent]}"))
    pg.set_viewport_size({'width':390,'height':760})
    pg.evaluate("document.body.classList.add('touch');__mw.Q.lvl=1;__mw.size();__mw.begin(__mw.fresh());__mw.S.seen=['con','food','dept','river'];__mw.S.got=['dept'];__mw.ride[0].u=.52;go(1,1);const p=__mw.ride[0].g.position;Object.assign(__mw.S,{x:p.x-3.2,z:p.z,yaw:.5,pitch:-.05,y:0});go(4)");pg.screenshot(path='s_p1.png')
    pg.evaluate("Object.assign(__mw.S,{x:5,z:-63,yaw:.12,pitch:.05,y:0});go(4)");pg.screenshot(path='s_p2.png')
    pg.evaluate("__mw.openMap()");pg.screenshot(path='s_p3.png');pg.evaluate("__mw.openMap()")
    pg.evaluate("__mw.Q.lvl=0;__mw.size();Object.assign(__mw.S,{x:-9,z:30,yaw:.1,pitch:0,y:0});go(3)");pg.screenshot(path='s_p4.png')
