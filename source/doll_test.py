"""the doll store and the posters: nothing may change while it is on screen, and it must change when it is not"""
from shot import *
serve('site',8171);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,506);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8171/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();__mw.cr.evT=1e9;go(3);__mw.ren.render=()=>{}")
    pg.evaluate("""()=>{const m=__mw,D=m.cr.DOL,T=m.cam.position.constructor;window.F=[-0.7323,0.681,-94.7325,-40.9871];window.L2=(a,b)=>[F[2]+F[0]*(a-14)-F[1]*b,F[3]+F[1]*(a-14)+F[0]*b];
      /* own check of what is on screen: corners of a small box, put through the camera */
      window.on=(x,y,z,r)=>{for(const a of[0,-1,1])for(const b of[0,-1,1])for(const c of[0,-1,1]){const v=new T(x+a*r,y+b*r,z+c*r).project(m.cam);if(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1&&v.z>-1)return true}return false};
      window.run=(A,n,wob,y0)=>{const S=m.S;let h=null,v0=null,ch=0,bad=0,w0=null,wv=0,wc=0,wb=0,my0=null,myc=0,myb=0,myv=0;const pc=m.cr.pics;let ps=null,pv0=null,pch=0,pbad=0;for(let i=0;i<n;i++){const t=i/n*(A.length-1),k=Math.min(A.length-2,t|0),f=t-k;S.x=A[k][0]+(A[k+1][0]-A[k][0])*f;S.y=y0||0;S.z=A[k][1]+(A[k+1][1]-A[k][1])*f;S.yaw=A[k][2]+(A[k+1][2]-A[k][2])*f+wob*Math.sin(i*.047);S.pitch=-.1+.25*Math.sin(i*.031);S.hx=S.hz=0;S.vy=0;go(1,16);m.cam.updateMatrixWorld();
        const v=D.L.map(d=>d.m.visible&&on(d.x,d.y+.06*d.sc,d.z,.05*d.sc)),c=D.L.map(d=>d.q);if(h)c.forEach((q,j)=>{if(Math.abs(q-h[j])>1e-6){ch++;if(v[j]&&v0[j])bad++}});h=c;v0=v;
        const wp=[D.w.position.x,D.w.position.z,D.w.rotation.y,D.at,D.wh.rotation.y],V=D.w.visible&&on(D.w.position.x,D.w.position.y+.45,D.w.position.z,.3);if(w0&&wp.some((q,j)=>Math.abs(q-w0[j])>1e-6)){wc++;if(V&&wv)wb++}w0=wp;wv=V;
        const mp=[D.y.position.x,D.y.position.z],mv=on(D.y.position.x,D.y.position.y+.08,D.y.position.z,.05);if(my0&&mp.some((q,j)=>Math.abs(q-my0[j])>1e-6)){myc++;if(mv&&myv)myb++}my0=mp;myv=mv;
        const s=pc.map(q=>q.s),pv=pc.map(q=>q.m.visible&&on(q.p.x,q.p.y,q.p.z,.3));if(ps)s.forEach((q,j)=>{if(q!=ps[j]){pch++;if(pv[j]&&pv0[j])pbad++}});ps=s;pv0=pv}
        return{heads:ch,headsOnScreen:bad,bigDoll:wc,bigDollOnScreen:wb,at:D.at,tiny:myc,tinyOnScreen:myb,posters:pch,postersOnScreen:pbad}}}""")
    print('dolls',pg.evaluate("()=>[D=__mw.cr.DOL,0]&&[__mw.cr.DOL.L.length,__mw.cr.DOL.W.length,__mw.cr.pics.length]"))
    print('in the store',pg.evaluate("()=>{const p=(a,b,w)=>[...L2(a,b),w];return run([p(12,0,2.4),p(16.6,.6,2.4),p(17,2,0),p(19.6,1.6,-1),p(19.8,-3.4,2),p(16.6,-2,3),p(12,0,2.4)],2600,1.9)}"),flush=True)
    print('looking about in one place',pg.evaluate("()=>{const p=(a,b,w)=>[...L2(a,b),w];return run([p(17,1.6,0),p(17,1.6,6.28)],1500,.8)}"),flush=True)
    print('facing you after you turn back',pg.evaluate("""()=>{const m=__mw,D=m.cr.DOL,S=m.S,[x,z]=L2(17,1.6);Object.assign(S,{x,z,y:0,pitch:0});for(const w of[0,1.57,3.14,4.71]){S.yaw=w;go(90,16)}m.cam.updateMatrixWorld();let f=0,n=0;for(const d of D.L){const a=Math.atan2(x-d.x,z-d.z),e=Math.abs(Math.atan2(Math.sin(a-d.r-d.q),Math.cos(a-d.r-d.q)));n++;if(e<.25)f++}return[f,n]}"""))
    print('winding hall',pg.evaluate("()=>{const p=__wind.pts,A=[];for(let i=0;i<p.length/3;i+=8)A.push([p[i*3],p[i*3+1],p[i*3+2]+Math.PI]);return run(A,3000,1.7)}"))
    print('main hall',pg.evaluate("()=>run([[-11,-50,3.1],[-11,50,3.1],[11,50,0],[11,-50,0]],3000,1.6)"));print('upstairs',pg.evaluate("()=>run([[-11,-50,3.1],[-11,50,3.1],[11,50,0],[11,-50,0]],3000,1.6,6)"))
    print('reach',pg.evaluate("""()=>{const m=__mw,o={};const flood=(s,G,y)=>{const seen=new Set(),q=[s],k=(x,z)=>Math.round(x*4)+','+Math.round(z*4);seen.add(k(...s));while(q.length&&seen.size<9000){const[x,z]=q.pop();for(const[dx,dz]of[[.25,0],[-.25,0],[0,.25],[0,-.25]]){const X=x+dx,Z=z+dz,K=k(X,Z);if(seen.has(K)||Math.hypot(X-s[0],Z-s[1])>13||m.blocked(X,Z,y))continue;seen.add(K);q.push([X,Z])}}return G.map(g=>{let b=9;for(const h of seen){const[a,c]=h.split(',');b=Math.min(b,Math.hypot(a/4-g[0],c/4-g[1]))}return+b.toFixed(2)})};
      Object.assign(m.S,{x:L2(12,0)[0],z:L2(12,0)[1],y:0});go(2,16);o.dolls=flood(L2(12,0),[L2(17,2),L2(19.8,1),L2(19.6,-3.6),L2(16.4,-4.4),L2(18.9,3.2)],0);return o}"""))
    print('errors',errs[:5])
