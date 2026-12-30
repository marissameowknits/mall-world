"""mannequins everywhere: nothing may change on screen, and after looking away one of them has turned to you"""
from shot import *
import json,sys
serve('site',8163);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,506);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8163/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();go(3)")
    pg.evaluate("""()=>{const m=__mw;window.vis=q=>{return !m.unseen(q.x,q.y,q.z,q.fr?0:1,q.zn)&&(q.fr?q.m.visible:true)};
      window.snap=()=>m.mann.map(q=>[q.x,q.z,q.r,q.k,q.mi]);window.standV=()=>m.stands.map(s=>[s.o.visible,s.o.position.x,s.o.position.z]);
      /* walk a path while looking about, count changes on screen */
      window.walk=(pts,n,wob)=>{const S=m.S;let a=null,v0=null,st=null,sv0=null,ch=0,bad=0,sb=0,w=[];for(let i=0;i<n;i++){const t=i/n*(pts.length-1),k=Math.min(pts.length-2,t|0),f=t-k,P=pts[k],R=pts[k+1];S.x=P[0]+(R[0]-P[0])*f;S.y=P[1];S.z=P[2]+(R[2]-P[2])*f;S.yaw=P[3]+(R[3]-P[3])*f+wob*Math.sin(i*.055);S.hx=S.hz=0;S.vy=0;S.pitch=-.05;go(1,16);const c=snap(),v=m.mann.map(vis);if(a)c.forEach((q,j)=>{if(q.some((e,u)=>Math.abs(e-a[j][u])>1e-6)){ch++;if(v[j]&&v0[j]){bad++;w.push([i,j,m.mann[j].zn,m.mann[j].kd,m.mann[j].sh])}}});const s2=standV(),sv=m.stands.map(s=>s.o.visible&&!m.unseen(s.o.position.x,s.o.position.y,s.o.position.z,1,s.zn));if(st)s2.forEach((q,j)=>{if(q[0]!=st[j][0]&&(sv[j]||sv0[j])||q[0]&&(q[1]!=st[j][1])&&sv[j]&&sv0[j]){sb++;w.push(['stand',i,j])}});a=c;v0=v;st=s2;sv0=sv}return{zone:m.zone,changes:ch,onScreen:bad,stands:sb,where:w.slice(0,5)}};
      /* look at a place, turn right round, look again: who faces you now? */
      window.glance=(n)=>{const S=m.S,y0=S.yaw,o=[];for(let k=0;k<n;k++){for(let i=0;i<24;i++){S.yaw=y0+Math.sin((i+1)/24*Math.PI/2)*3.0;go(1,16)}go(6,16);for(let i=0;i<24;i++){S.yaw=y0+3.0*(1-Math.sin((i+1)/24*Math.PI/2));go(1,16)}S.yaw=y0;go(12,16);let f=0,seen=0,gl=0,near=99,stay=0;for(const q of m.mann)if(vis(q)){const d=Math.hypot(q.x-S.x,q.z-S.z);if(d>20||q.zn!=m.zone||Math.abs(q.y-S.y)>1.5)continue;seen++;const e=Math.atan2(S.x-q.x,S.z-q.z),g=Math.abs(Math.atan2(Math.sin(e-q.r),Math.cos(e-q.r)));if(q.co){f++;near=Math.min(near,+d.toFixed(1));if(q.gl)gl++}}o.push([seen,f,gl,near])}return JSON.stringify(o)}}""")
    W=lambda n,pts,k=700,w=.9:print(n,pg.evaluate("([p,k,w])=>walk(p,k,w)",[pts,k,w]),flush=True)
    quick='quick' in sys.argv
    W0=W
    W=(lambda *a,**k:None) if quick else W0
    W('main hall, west side',[[-11,0,-56,1.57],[-11,0,-20,1.57]]);W('main hall, east side',[[11,0,-40,-1.57],[11,0,48,-1.57]]);W('upstairs',[[11,6,-57,-1.57],[11,6,50,-1.57]])
    W('in and out of a clothes store',[[-11,0,-54,1.57],[-15.4,0,-54,1.57],[-18.2,0,-54.6,1.2],[-18,0,-53,-1.2],[-15,0,-54,-1.57],[-11,0,-54,-1.57]],900,1.2)
    W("Vesper's",[[0,0,-63.5,0],[-6,0,-74,1],[6,0,-86,-2],[0,0,-64,0]],1200,1.4)
    sp=pg.evaluate("""()=>{const o=[];for(const s of [...new Set(__mw.mann.filter(q=>q.zn=='wind').map(q=>q.sh))]){const f=__mw.mann.find(q=>q.sh==s).fr;o.push([s,f])}return o}""")
    for s,f in ([] if quick else sp):
        w=lambda a,b:(f[2]+f[0]*(a-14)-f[1]*b,f[3]+f[1]*(a-14)+f[0]*b);import math;y=math.atan2(-f[0],-f[1]);A=w(10.5,-5);B=w(10.5,5);r=pg.evaluate("([p,k,w])=>walk(p,k,w)",[[[A[0],0,A[1],y],[B[0],0,B[1],y]],260,1.3]);print('winding store',s,r['zone'],r['changes'],r['onScreen'],r['where'])
    G=lambda n,x,y,z,yaw,k=5:print(n,pg.evaluate("([x,y,z,w,k])=>{Object.assign(__mw.S,{x,y,z,yaw:w,pitch:-.03,hx:0,hz:0,vy:0});go(12,16);return glance(k)}",[x,y,z,yaw,k]),flush=True)
    print('looks: [in view, facing you, at the glass, nearest]')
    G('hall in front of Marlowe',-9.8,0,-54,1.57,6);G('hall, Denim',9.8,0,-30,-1.57,6);G('inside Marlowe looking in',-15.3,0,-54,1.4,6);G('inside Marlowe looking out',-19.6,0,-54.4,-1.57,6);G('inside Sleepwear',15.3,6,-54,-1.5,6);G("Vesper's",0,0,-64,0,6)
    for s,f in sp[-3:]:
        w=lambda a,b:(f[2]+f[0]*(a-14)-f[1]*b,f[3]+f[1]*(a-14)+f[0]*b);A=w(9.8,0);G(f'winding {s}',A[0],0,A[1],math.atan2(-f[0],-f[1]),5)
    print('errors',errs[:5])
