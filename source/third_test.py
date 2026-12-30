# floor 3: where can you go, and can you get out of it?
from shot import *
serve('site',8217);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b,pg=page(pw,500,300);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:500]))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8217/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());go(1);__mw.ren.render=()=>{};0")
    print(pg.evaluate("""()=>{const M=__mw,S=M.S;Object.assign(S,{x:12,y:24,z:-42});go(3);const q=.25,seen=new Map(),st=[[12,-42,24]],K=(x,z)=>Math.round(x/q)+','+Math.round(z/q);seen.set(K(12,-42),24);let lo=99,x0=99,x1=-99,z0=99,z1=-99,fall=[];while(st.length){const[x,z,y]=st.pop();for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q]]){const X=x+a,Z=z+b,k=K(X,Z);if(seen.has(k))continue;if(M.blocked(X,Z,y))continue;const f=M.floorAt(X,Z,y);if(f<22){fall.push([X,Z,f]);continue}if(Math.abs(f-y)>.45)continue;seen.set(k,f);st.push([X,Z,f]);lo=Math.min(lo,f);x0=Math.min(x0,X);x1=Math.max(x1,X);z0=Math.min(z0,Z);z1=Math.max(z1,Z)}}
     const at=(x,z)=>seen.has(K(x,z));const P={eastLift:[12,-42],westLift:[-12,54],pit:[0,37],farNorth:[5,-56],farSouth:[5,56],room1:[2,-22],room3:[2,-6],room6:[2,18],storeW0:[-18,-52],storeE3:[18,-18],narrowIn:[-23,0],narrowEnd:[-22.75,36],wayBack:[-20,42]};
     return JSON.stringify({area:Math.round(seen.size*q*q),lowest:lo,x:[x0,x1],z:[z0,z1],falls:fall.length,ex:fall.slice(0,3),reach:Object.fromEntries(Object.entries(P).map(([k,v])=>[k,at(...v)]))})}"""))
    # skate all over it for four minutes
    print(pg.evaluate("""()=>{const M=__mw,S=M.S;let seed=9,bad=[],stuck=0,d=0;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;Object.assign(S,{x:8,y:24,z:-27,hx:0,hz:0,vy:0});M.K.KeyW=1;let px=S.x,pz=S.z;for(let i=0;i<6000;i++){if(i%38==0)S.yaw+=(rnd()-.5)*2.6;if(rnd()<.01)M.K.Space=1;else M.K.Space=0;go(1,40);d+=Math.hypot(S.x-px,S.z-pz);px=S.x;pz=S.z;if(S.y<23.3||S.y>26||Math.abs(S.x)>26||Math.abs(S.z)>58||M.zone!='third')bad.push([i,S.x.toFixed(1),S.y.toFixed(1),S.z.toFixed(1),M.zone]);if(M.blocked(S.x,S.z,S.y,.2))stuck++}M.K.KeyW=0;return JSON.stringify({metres:Math.round(d),bad:bad.length,ex:bad.slice(0,4),stuck})}"""))
