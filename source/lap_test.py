"""each time around: nothing may change while it is on screen; every lap can be played; no gate shuts you in"""
from shot import *
serve('site',8173);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,900,506);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8173/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=0;__mw.size();__mw.cr.evT=1e9;go(3);__mw.ren.render=()=>{}")
    pg.evaluate("""()=>{const m=__mw,T=m.cam.position.constructor;window.on=(x,y,z,r,h=0)=>{for(const a of[0,-1,1])for(const b of[0,-1,1])for(const c of[0,-1,1]){const v=new T(x+a*r,y+b*(h||r),z+c*r).project(m.cam);if(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1&&v.z>-1)return true}return false};
      /* can this spot be seen at all, or is there a wall in between */
      window.walk=(A,n,wob,y0)=>{const S=m.S,C=m.cr.CR,L=m.cr.SIL.filter(Boolean),G=m.cr.GT;let c0=null,v0,l0,lv0,g0,gv0;const o={crowd:0,crowdOn:0,paper:0,paperOn:0,gates:0,gatesOn:0,where:[]};for(let i=0;i<n;i++){const t=i/n*(A.length-1),k=Math.min(A.length-2,t|0),f=t-k;S.x=A[k][0]+(A[k+1][0]-A[k][0])*f;S.y=y0||0;S.z=A[k][1]+(A[k+1][1]-A[k][1])*f;S.yaw=A[k][2]+(A[k+1][2]-A[k][2])*f+wob*Math.sin(i*.047);S.pitch=-.03+.15*Math.sin(i*.031);S.hx=S.hz=0;S.vy=0;go(1,16);m.cam.updateMatrixWorld();
        const c=C.map(q=>[q.on,q.x,q.z,q.r,q.k]),v=C.map(q=>q.on&&q.m.visible&&q.m.parent.visible&&!m.unseen(q.x,q.y,q.z,1,q.zn));if(c0)c.forEach((q,j)=>{if(q.some((e,u)=>e!=c0[j][u])){o.crowd++;if(v[j]&&v0[j]||v[j]&&!c0[j][0]&&v0[j]){o.crowdOn++;o.where.push([C[j].t,i,+C[j].x.toFixed(1),+C[j].z.toFixed(1)])}}});c0=c;v0=v;
        const l=L.map(s=>s.P.map(q=>q.k)),lv=L.map(s=>s.P.map(q=>q.m.parent.visible&&(S.x-q.x)*s.n[0]+(S.z-q.z)*s.n[1]>.02&&Math.hypot(S.x-q.x,S.z-q.z)<40&&on(q.x,s.y,q.z,.2,1.2)));if(l0)l.forEach((s,j)=>s.forEach((q,u)=>{if(q!=l0[j][u]){o.paper++;if(lv[j][u]&&lv0[j][u])o.paperOn++}}));l0=l;lv0=lv;
        const g=G.map(q=>q.on),gv=G.map(q=>Math.abs(q.y-S.y)<4&&Math.hypot(S.x-q.x,S.z-q.z)<45&&(q.id>=3500?m.zone=='wind':m.zone=='con')&&on(q.x,q.y+2,q.z,.8,1.6));if(g0)g.forEach((q,j)=>{if(q!=g0[j]){o.gates++;if(gv[j]&&gv0[j])o.gatesOn++}});g0=g;gv0=gv}
        o.on=C.filter(c=>c.on).length;o.shut=G.filter(g=>g.on).length;o.where=o.where.slice(0,4);return o}}""")
    hall=[[-11,-50,3.1],[-7.5,50,3.1],[7.5,33,0],[7.5,-50,0]];up=[[-11,-50,3.1],[-11,50,3.1],[11,50,0],[11,-50,0]]
    for l in range(0,8):
        pg.evaluate("l=>{__mw.cr.lap=l}",l);r=pg.evaluate("([a,y])=>walk(a,2200,1.6,y)",[hall,0]);print('lap',l,'wrong',pg.evaluate('__mw.cr.lapD'),r,flush=True)
        if l in(3,5):print('   upstairs',pg.evaluate("([a,y])=>walk(a,1800,1.6,y)",[up,6]),flush=True)
    print('winding hall',pg.evaluate("()=>{__mw.cr.lap=3;const p=__wind.pts,A=[];for(let i=0;i<p.length/3;i+=8)A.push([p[i*3],p[i*3+1],p[i*3+2]+Math.PI]);return walk(A,3600,1.7)}"),flush=True)
    # does the count go up by itself
    print('counting',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];m.cr.lap=0;for(let k=0;k<3;k++){Object.assign(S,{x:-80,z:46,y:0});go(500,40);Object.assign(S,{x:-9,z:40,y:0});go(60,40);o.push([m.cr.lap,m.cr.lapD,m.zone])}return o}"""))
    # the lights behind you: they must only go out where you are not looking
    print('lights behind',pg.evaluate("""()=>{const m=__mw,S=m.S,p=__wind.pts,T=m.cr.TL;m.cr.lap=1;let s=20,n=0,bad=0,prev=0;for(let i=0;i<9000;i++){s+=.075;if(s>430)s=20;const k=Math.round(s*2),a=p[k*3+2];Object.assign(S,{x:p[k*3],z:p[k*3+1],y:0,yaw:a+Math.PI+.5*Math.sin(i*.02),pitch:0,hx:Math.sin(a)*4.6,hz:Math.cos(a)*4.6});go(1,16);if(T.on&&!prev){n++;m.cam.updateMatrixWorld();if(T.b.some(b=>on(b.x,1,b.z,3,1)))bad++}prev=T.on}return{times:n,whileLooking:bad}}"""))
    # every lap: can you still get from one end of the hall to the other, and out again
    print('stuck in a store',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];for(const g of m.cr.GT){m.cr.lap=0;Object.assign(S,{x:-80,z:46,y:0});go(20,30);for(const q of m.cr.GT)q.on=0;const w=(a,b)=>[g.f[2]+g.f[0]*(a-14)-g.f[1]*b,g.f[3]+g.f[1]*(a-14)+g.f[0]*b],[x,z]=w(15.6,0);Object.assign(S,{x,z,y:g.y,yaw:Math.atan2(g.f[0],g.f[1])+Math.PI,hx:0,hz:0});go(6,30);m.cr.lap=5;go(60,30);S.yaw+=3.1;go(60,30);if(g.on)o.push(g.id)}return o}"""))
    print('stopped escalators',pg.evaluate("""()=>{const m=__mw,S=m.S,o=[];m.cr.lap=2;for(const[x,z,yaw,y]of[[-6.46,-12,0,0],[-3.9,-12,0,0],[6.46,12,Math.PI,0],[3.9,12,Math.PI,0],[-6.46,-28,Math.PI,6],[3.9,28,0,6]]){Object.assign(S,{x,z,y,yaw,hx:0,hz:0,vy:0,ride:-1});go(3,16);for(let i=0;i<420;i++){m.K.KeyW=1;m.step(.03)}m.K.KeyW=0;o.push([+S.y.toFixed(2),+S.x.toFixed(1),+S.z.toFixed(1)])}return o}"""))
    print('errors',errs[:4])
