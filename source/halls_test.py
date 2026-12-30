from shot import *
serve('site',8183);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,560);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8183/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=2;__mw.size();go(1);window.rr=__mw.ren.render;window.norender=v=>{__mw.ren.render=v?()=>{}:rr.bind(__mw.ren)};norender(1)")
    # every piece can be crossed, and nothing falls through the floor
    print('flood',pg.evaluate("""()=>{const m=__mw,S=m.S;Object.assign(S,{x:30,y:0,z:30,hl:0});const q=[[30,30]],seen=new Set(),c=[0,0,0,0,0,0,0,0];let voids=0;while(q.length){const[x,z]=q.pop();const p=Math.floor((x-26)/24);if(x<26.2||x>145)continue;c[p]++;for(const[dx,dz]of[[.4,0],[-.4,0],[0,.4],[0,-.4]]){const X=x+dx,Q=z+dz;if(m.blocked(X,Q,0))continue;if(m.floorAt(X,Q,0)<-1){voids++;continue}const K=Math.round(X*5)+','+Math.round(Q*5);if(!seen.has(K)){seen.add(K);q.push([X,Q])}}}return{perPiece:c,voids}}"""))
    # a long walk in, following the hallway, then back out
    W="""(dir)=>{const m=__mw,S=m.S,o=[];const way={0:[[12,30],[24,30]],1:[[12,30],[24,30]],2:[[3,30],[7.2,30],[7.2,42],[14.4,42],[14.4,49.2],[19.8,49.2],[19.8,30],[24,30]],3:[[12,30],[24,30]],4:[[3,30],[12,30],[24,30]]};const HT=n=>n<=0?0:[1,2,3,1,2,4,3,2][(n-1)%8];let t=0,stuck=0,dist=0;
     const seq=[];if(dir>0){Object.assign(S,{x:28,y:0,z:30,hx:0,hz:0,vy:0,hl:0});go(2)}
     const goal=(n,p)=>{const pos=n-(S.hl||0);return[26+pos*24+p[0],p[1]]};
     const N=26,run=(n,pts)=>{for(const p of pts){let k=0;while(k++<500){const g=goal(n(),p),dx=g[0]-S.x,dz=g[1]-S.z;if(Math.hypot(dx,dz)<.9)break;S.yaw=Math.atan2(-dx,-dz);m.K.KeyW=1;const a=S.x,b=S.z,h=S.hl;go(1,20);t+=.02;if(h==S.hl){const q=Math.hypot(S.x-a,S.z-b);dist+=q;if(q<.01)stuck++}}if(k>=500){o.push('stuck near piece '+n()+' '+p+' at '+[S.x.toFixed(1),S.z.toFixed(1),S.hl]);return false}}return true};
     if(dir>0){for(let n=0;n<N;n++){seq.push(HT(n));if(!run(()=>n,way[HT(n)]))break}}
     else{S.hx=S.hz=0;S.x=96;let lim=60;while(lim-->0){const cur=Math.floor((S.x-26)/24)+(S.hl||0);if(S.x<30&&!S.hl)break;const w=way[HT(cur)].slice().reverse().slice(1).concat([[-1.4,30]]);const h0=S.hl;let c=cur;const id=()=>{return Math.floor((S.x-26-0)/24)+(S.hl||0)};let base=cur,hl0=S.hl,x0=S.x;/* follow the piece you are in even when the count is shortened */
        let off=cur-(S.hl||0),last=S.hl,ok=true;for(const p of w){let k=0;while(k++<500){if(S.hl!=last){off+=S.hl>last?-1:1;last=S.hl}const g=[26+off*24+p[0],p[1]],dx=g[0]-S.x,dz=g[1]-S.z;if(Math.hypot(dx,dz)<.9)break;S.yaw=Math.atan2(-dx,-dz);m.K.KeyW=1;go(1,20);t+=.02}if(k>=500){o.push('stuck back at '+[S.x.toFixed(1),S.z.toFixed(1),S.hl,cur,HT(cur),p]);ok=false;break}}if(!ok)break;seq.push(cur)}}
     m.K.KeyW=0;return{time:t.toFixed(0),dist:dist.toFixed(0),stuck,seq:seq.join(''),end:[S.x.toFixed(1),S.z.toFixed(1),S.hl,m.zone],notes:o}}"""
    print('in',pg.evaluate(W,1));print('back',pg.evaluate(W,-1))
    # the picture must not change when you are moved back a piece
    import numpy as np;from PIL import Image
    pg.evaluate("norender(0)")
    for i,(x,hl) in enumerate(((97.9,3),(73.9,4),(97.9,4),(73.9,5))):
        pg.evaluate(f"Object.assign(__mw.S,{{x:{x},y:0,z:30,yaw:-1.55,pitch:0,hx:0,hz:0,hl:{hl}}});go(1,1)");pg.evaluate(f"Object.assign(__mw.S,{{x:{x},hl:{hl}}});go(1,1)")
        r=pg.evaluate("[__mw.S.x.toFixed(1),__mw.S.hl]");pg.screenshot(path=f's_j{i}.png');print(r)
    a=[np.asarray(Image.open(f's_j{i}.png').convert('RGB'),float) for i in range(4)];print('jump difference',[round(float(np.abs(a[i][60:]-a[i+1][60:]).mean()),2) for i in(0,2)])
    pg.evaluate("norender(1)")
    print('office',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];Object.assign(S,{x:-31,y:6,z:35,hx:0,hz:0,vy:0,ol:0,hl:0,yaw:Math.PI/2});m.cr.evT=1e9;go(3);let mx=0,minY=9,stuck=0,off=0;const go_=(d,n)=>{for(let k=0;k<n;k++){const dz=36-S.z;S.yaw=d>0?Math.PI/2:-Math.PI/2;S.z+=dz*.1;m.K.KeyW=1;const a=S.x,l=S.ol;go(1,25);const mv=(a-S.x)+20*(S.ol-l);if(Math.abs(mv)<.005)stuck++;off+=mv;minY=Math.min(minY,S.y);if(d<0&&S.x>-30&&!S.ol)break}};go_(1,3600);const a=[off.toFixed(0),S.x.toFixed(1),S.ol,m.zone];go_(-1,9000);m.K.KeyW=0;return{in_:a,back:[off.toFixed(0),S.x.toFixed(1),S.ol,m.zone],minY,stuck}}"""))
    pg.evaluate("norender(0);for(const q of __mw.mann)if(q.zn=='office'){q.x=q.hx=4000;q.z=4000;q.st=undefined;q.kd=9;q.m.position.set(4000,6,4000)}")
    for i,(x,hl) in enumerate(((-89.9,3),(-69.9,4))):
        pg.evaluate(f"Object.assign(__mw.S,{{x:{x},y:6,z:36,yaw:1.5,pitch:0,hx:0,hz:0,ol:{hl}}});go(1,1);Object.assign(__mw.S,{{x:{x},ol:{hl}}});go(6,1)");print(pg.evaluate("[__mw.S.x.toFixed(1),__mw.S.ol,__mw.zone]"));pg.screenshot(path=f's_k{i}.png')
    a=[np.asarray(Image.open(f's_k{i}.png').convert('RGB'),float) for i in range(2)];print('office jump difference',round(float(np.abs(a[0][60:]-a[1][60:]).mean()),2))
    print('errors',errs[:3])
