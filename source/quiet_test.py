"""the quiet places outside the stores: nothing may change on screen, and after looking away one of them has turned to you"""
from shot import *
import json,sys
serve('site',8164);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,506);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8164/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();__mw.cr.evT=1e9;go(3);__mw.ren.render=()=>{}")
    pg.evaluate("""()=>{const m=__mw;window.vis=q=>{return !m.unseen(q.x,q.y,q.z,q.fr?0:1,q.zn)&&(q.fr?q.m.visible:true)};
      window.snap=()=>m.mann.map(q=>[q.x,q.z,q.r,q.k,q.mi]);window.standV=()=>m.stands.map(s=>[s.o.visible,s.o.position.x,s.o.position.z]);
      /* walk a path while looking about, count changes on screen */
      window.walk=(pts,n,wob)=>{const S=m.S;let a=null,v0=null,st=null,sv0=null,ch=0,bad=0,sb=0,w=[];for(let i=0;i<n;i++){const t=i/n*(pts.length-1),k=Math.min(pts.length-2,t|0),f=t-k,P=pts[k],R=pts[k+1];S.x=P[0]+(R[0]-P[0])*f;S.y=P[1];S.z=P[2]+(R[2]-P[2])*f;S.yaw=P[3]+(R[3]-P[3])*f+wob*Math.sin(i*.055);S.hx=S.hz=0;S.vy=0;S.pitch=-.05;go(1,16);const c=snap(),v=m.mann.map(vis);if(a)c.forEach((q,j)=>{if(q.some((e,u)=>Math.abs(e-a[j][u])>1e-6)){ch++;if(v[j]&&v0[j]){bad++;w.push([i,j,m.mann[j].zn,m.mann[j].kd,m.mann[j].sh])}}});const s2=standV(),sv=m.stands.map(s=>s.o.visible&&!m.unseen(s.o.position.x,s.o.position.y,s.o.position.z,1,s.zn));if(st)s2.forEach((q,j)=>{if(q[0]!=st[j][0]&&(sv[j]||sv0[j])||q[0]&&(q[1]!=st[j][1])&&sv[j]&&sv0[j]){sb++;w.push(['stand',i,j])}});a=c;v0=v;st=s2;sv0=sv}return{zone:m.zone,changes:ch,onScreen:bad,stands:sb,where:w.slice(0,5)}};
      /* look at a place, turn right round, look again: who faces you now? */
      window.glance=(n)=>{const S=m.S,y0=S.yaw,o=[];for(let k=0;k<n;k++){for(let i=0;i<24;i++){S.yaw=y0+Math.sin((i+1)/24*Math.PI/2)*3.0;go(1,16)}go(6,16);for(let i=0;i<24;i++){S.yaw=y0+3.0*(1-Math.sin((i+1)/24*Math.PI/2));go(1,16)}S.yaw=y0;go(12,16);let f=0,seen=0,gl=0,near=99,stay=0;for(const q of m.mann)if(vis(q)){const d=Math.hypot(q.x-S.x,q.z-S.z);if(d>20||q.zn!=m.zone||Math.abs(q.y-S.y)>(q.kd==4?6:1.5))continue;seen++;const e=Math.atan2(S.x-q.x,S.z-q.z),g=Math.abs(Math.atan2(Math.sin(e-q.r),Math.cos(e-q.r)));if(q.co){f++;near=Math.min(near,+d.toFixed(1));if(q.gl)gl++}}o.push([seen,f,gl,near])}return JSON.stringify(o)}}""")
    W=lambda n,pts,k=700,w=.9:print(n,pg.evaluate("([p,k,w])=>walk(p,k,w)",[pts,k,w]),flush=True)
    import math
    W('food court',[[29,0,-6,-1.57],[60,0,-6,-1.57]],900,1.2);W('food court, second row',[[31,0,-14.8,-1.57],[52,0,-14.8,-1.57]],900,1.4)
    W('cinema, up the aisle',[[44,6.3,-7.7,-1.57],[62,6.5,-7.7,-1.57],[44,6.5,-7.7,-1.57]],900,1.5);W('cinema lobby',[[30,6,-20,-1.57],[35,6,8,-1.57]],500,1.3)
    W('offices',[[-30,6,33,1.57],[-86,6,36,1.57]],1100,1.3);W('hallways',[[36,0,30,-1.57],[80,0,30,-1.57]],1000,1.6)
    W('pools',[[-29,0,-6,1.57],[-49,0,-6,1.57],[-73,-.28,-6,1.57],[-85,0,2.6,1.57],[-96,0,-6,1.57]],1400,1.6);W('beach',[[30,6,30,-1.57],[47,6,30,-1.57]],700,1.4);W('upstairs benches',[[7.5,6,-44,3.1],[7.5,6,46,3.1]],900,1.4)
    G=lambda n,x,y,z,yaw,k=8:print(n,pg.evaluate("([x,y,z,w,k])=>{Object.assign(__mw.S,{x,y,z,yaw:w,pitch:-.03,hx:0,hz:0,vy:0});go(40,40);return glance(k)}",[x,y,z,yaw,k]),flush=True)
    print('looks: [in view, facing you, at the glass, nearest]')
    G('food court',33,0,-6,-1.4);G('cinema from the front',45,6,-7.7,-1.57);G('cinema from the back',62,14,-7.7,1.57);G('offices',-52,6,36,1.57);G('hallway',40,0,30,-1.57,12);G('pools, first room',-38,0,-6,1.57,10);G('upstairs bench',7.5,6,-10,-.6,6);G('by the photo set',-1.4,1.7,-32,2.2,8)
    print('canal riders',pg.evaluate("""()=>{const m=__mw,r=m.cr.riders;let bad=0,ch=0,g=r.map(q=>q.m.geometry);Object.assign(m.S,{x:-3.4,y:0,z:10,yaw:-.6});for(let i=0;i<1500;i++){m.S.yaw=-.6+1.5*Math.sin(i*.04);go(1,40);r.forEach((q,j)=>{if(q.m.geometry!=g[j]){ch++;const p=m.ride[q.i].g.position,w=m.ride[q.i].g.rotation.y;if(!m.unseen(p.x-Math.sin(w)*.5,p.y,p.z-Math.cos(w)*.5,0,'con'))bad++;g[j]=q.m.geometry}})}return{changes:ch,onScreen:bad}}"""))
    print('paintings',pg.evaluate("""()=>{const m=__mw;let ch=0,s=m.cr.pics.map(q=>q.s),bad=0;Object.assign(m.S,{x:-14,y:0,z:-42,yaw:1.57,pitch:.1});for(let i=0;i<600;i++){m.S.yaw=1.57+1.9*Math.sin(i*.05);go(1,16);m.cr.pics.forEach((q,j)=>{if(q.s!=s[j]){ch++;if(q.seen)bad++;s[j]=q.s}})}return{changes:ch,onScreen:bad}}"""))
    print('power cut',pg.evaluate("""()=>{const m=__mw;Object.assign(m.S,{x:-2,y:0,z:-72,yaw:.3,pitch:0});m.cr.evT=0;const o=[];let k=0;go(8,16);const a=m.mann.filter(q=>q.zn=='dept').map(q=>q.r+q.x+q.k);let dark=[];for(let i=0;i<200;i++){go(1,16);const p=m.cr.pw;if(i%12==0)o.push(+p.toFixed(2));const b=m.mann.filter(q=>q.zn=='dept').map(q=>q.r+q.x+q.k);if(b.some((v,j)=>v!=a[j])){dark.push(+p.toFixed(3));b.forEach((v,j)=>a[j]=v)}}m.cr.evT=1e9;return{light:o,turnedAtLight:dark.slice(0,3)}}"""))
    print('errors',errs[:5])
