from shot import *
serve('site',8166);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,480,270);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8166/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();go(1);window.rr=__mw.ren.render;window.norender=v=>{__mw.ren.render=v?()=>{}:rr.bind(__mw.ren)};norender(1)")
    pg.evaluate("""()=>{window.WL=(s,a,b)=>{const[ix,iz,mx,mz]={h:[0,1,-30.23,98.98],w:[-1,0,-109.1,3.73]}[s];return[mx+ix*(a-14)-iz*b,mz+iz*(a-14)+ix*b]}}""")
    # flood fill from the loop into each store, half metre steps
    for s in 'hw':
        print(s,'reach',pg.evaluate("""(s)=>{const m=__mw,k=s=='h'?'hollis':'weldon',b=m.Z[k].b,q=[[...WL(s,5,0),0]],seen=new Set(),c={g:0,u:0,out:0,void:0};let zs={};while(q.length){const[x,z,y]=q.pop();const ins=x>b[0]&&x<b[2]&&z>b[1]&&z<b[3];if(!ins&&Math.hypot(x-q0[0],z-q0[1])>14)continue;ins?(y>5?c.u++:y<.3?c.g++:0):c.out++;for(const[dx,dz]of[[.4,0],[-.4,0],[0,.4],[0,-.4]]){const X=x+dx,Q=z+dz;for(const up of[0,.5]){if(m.blocked(X,Q,y+up))continue;const f=m.floorAt(X,Q,y+up);if(f<-1){c.void++;c.at=[X,Q,y];break}const K=Math.round(X*5)+','+Math.round(Q*5)+','+Math.round(f*2);if(!seen.has(K)){seen.add(K);q.push([X,Q,f])}break}}}return c}""".replace("q0[0]","WL(s,5,0)[0]").replace("q0[1]","WL(s,5,0)[1]"),s))
        # through the door, up one escalator, down the other, back out
        wp={'h':[[5,0],[16,0],[21,0],[25.2,1.5],[26.2,1.28],[36,1.28],[40.5,1.28],[42,-1],[40.3,-1.28],[30,-1.28],[25.4,-1.28],[24,0],[16,0],[5,0]],
            'w':[[5,0],[16,0],[21,0],[24,8],[36.2,8.6],[36.2,7],[36.2,0],[36.2,-7.2],[33.6,-8],[33.6,-6.6],[33.6,0],[33.6,7.6],[24,8.4],[24,0],[16,0],[5,0]]}[s]
        print('walk',pg.evaluate("""([s,wp])=>{const m=__mw,S=m.S,o=[];const a=WL(s,...wp[0]);Object.assign(S,{x:a[0],z:a[1],y:0,hx:0,hz:0,vy:0,ride:-1,sk:false});go(2);let t=0;for(const w of wp){const[X,Q]=WL(s,...w);let k=0;while(Math.hypot(X-S.x,Q-S.z)>.55&&k++<700){S.yaw=Math.atan2(-(X-S.x),-(Q-S.z));m.K.KeyW=1;go(1,20);t+=.02}m.K.KeyW=0;o.push((k>=700?'STUCK ':'')+w.join('/')+' y'+S.y.toFixed(1)+' '+m.zone)}return[t.toFixed(0)+'s',o]}""",[s,wp]))
    print('steps move',pg.evaluate("()=>__mw.world(.1)||1"),'errors',errs[:4])
