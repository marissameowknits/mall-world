"""pictures of the new figures: creep.py <name> ..."""
from shot import *
import json,sys
serve('site',8171);js=open('node_modules/three/build/three.min.js').read()
SEAT="""(n,a,b,look)=>{const m=__mw,S=m.S,fx=-Math.sin(S.yaw),fz=-Math.cos(S.yaw),L=m.mann.filter(q=>q.zn==m.zone&&q.kd==4);let c=m.cr.seats[m.zone].filter(s=>{const dx=s[0]-S.x,dz=s[2]-S.z,f=dx*fx+dz*fz,r=Math.abs(dx*fz-dz*fx);return f>a&&f<b&&r<f*.55});let i=0;const st=Math.max(1,Math.floor(c.length/n));for(let k=0;k<n&&k*st<c.length&&i<L.length;k++){const s=c[k*st],q=L[i++];q.x=s[0];q.y=s[1];q.z=s[2];q.r=s[3];q.st=1;q.seen=1;const l=m.cr.lookAt(q);m.pose(q,k==look&&l>=0?l:k%3==0?m.cr.SLP+k%3:m.cr.STH+3-(k%2)*2);q.m.position.set(q.x,q.y,q.z);q.m.rotation.y=q.r;q.m.updateMatrixWorld()}return [c.length,i]}"""
MIR="""(tw)=>{const m=__mw,o=m.mirs.filter(q=>q.zn==m.zone).sort((a,b)=>0)[0];return m.mirs.map((q,i)=>[i,q.p.x,q.p.y,q.p.z,q.n.x,q.n.z,q.w,q.h,q.zn]).filter(q=>q[6]*q[7]>1.2).slice(0,60)}"""
SH={
 'food':[(33,0,0,-1.3,-.12),f"({SEAT})(5,3,13,1)"],
 'food2':[(30.5,0,-14.6,-1.0,-.2),f"({SEAT})(3,1.6,6,0)"],
 'cine':[(45.5,6,-7.7,-1.57,.12),f"({SEAT})(8,4,16,2)"],
 'office':[(-50,6,31,1.35,-.1),f"({SEAT})(4,3,12,1)"],
 'bench':[(6.5,6,-5,-1.2,-.15),f"({SEAT})(2,1,9,0)"],
 'beach':[(44,6,24.5,1.6,-.15),f"({SEAT})(2,1,14,0)"],
}
with sync_playwright() as p:
    b,pg=page(p,800,500);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8171/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());__mw.Q.lvl=2;__mw.size();__mw.cr.evT=1e9;go(3)")
    at=lambda x,y,z,w,t=-.05,n=8:pg.evaluate("([x,y,z,w,t,n])=>{Object.assign(__mw.S,{x,y,z,yaw:w,pitch:t,hx:0,hz:0,vy:0});go(n)}",[x,y,z,w,t,n])
    if 'mirs' in sys.argv:
        for q in pg.evaluate(MIR):print([round(v,2) if isinstance(v,(int,float)) else v for v in q])
    for n in sys.argv[1:]:
        if n in SH:at(*SH[n][0]);print(n,pg.evaluate(SH[n][1]));pg.evaluate("go(2,1)");pg.screenshot(path=f's_{n}.png')
        if n.startswith('mir:'):
            print(n,end=' ')
            _,i,tw,d=n.split(':');R_=pg.evaluate("""([i,tw,d])=>{const m=__mw,o=m.mirs[i];Object.assign(m.S,{x:o.p.x+o.n.x*d,y:m.zone=='x'?0:(o.p.y>6?6:0),z:o.p.z+o.n.z*d,yaw:Math.atan2(o.n.x,o.n.z),pitch:-.05,hx:0,hz:0,vy:0});go(6);for(const q of m.mirOn)if(q)q.tw=0;const a=Math.random;let k=0;m.cr.twist.t=-99;if(tw)m.cr.twist(o,[1,.1,.4,.5][tw]);go(3,16);return[m.mirOn.map(q=>q&&q.tw),m.zone]}""",[int(i),int(tw),float(d)]);print(R_);pg.screenshot(path=f's_m{i}_{tw}.png')
        if n=='down':at(-2.6,0,40,0,-1.05);pg.evaluate("Object.assign(__mw.S,{hz:-3,on:true});go(6,30)");pg.screenshot(path='s_down.png')
        if n=='hall':
            at(52,0,30,-1.57,-.02,20);pg.evaluate("__mw.cr.evT=0;go(2,16)");print(pg.evaluate("JSON.stringify(__mw.cr.ev)"))
            for k in range(6):pg.evaluate("go(1,1);for(let i=0;i<22;i++)go(1,45)");pg.screenshot(path=f's_hall{k}.png');print(k,pg.evaluate("[__mw.cr.ev&&__mw.cr.ev.t,__mw.U.uDk.value.x,__mw.U.uDk.value.z]"))
            pg.evaluate("__mw.cr.evT=1e9")
        if n=='rider':
            at(3.2,0,20,.3);print(pg.evaluate("""()=>{const m=__mw,r=m.cr.riders[0],b=m.ride[r.i];const g=b.g;return[b.u,g.position.x,g.position.y,g.position.z,g.rotation.y]}"""));pg.evaluate("""()=>{const m=__mw,r=m.cr.riders[0],g=m.ride[r.i].g.position,q=m.ride[r.i].g.rotation.y;Object.assign(m.S,{x:g.x+4.6,y:g.y>-1?0:0,z:g.z+2.4,yaw:1.1,pitch:-.12});go(6,1)}""");pg.screenshot(path='s_rider.png');print(pg.evaluate("[__mw.zone,__mw.S.x,__mw.S.y,__mw.S.z]"))
        if n=='filmt':
            at(52,7.5,-7.7,1.57,.2,6);pg.evaluate("go(4,30)");pg.wait_for_timeout(6000)
            for k in range(4):
                pg.wait_for_timeout(2500 if k else 6500);pg.evaluate("__mw.cr.evT=1e9;go(3,20)");pg.screenshot(path=f's_film{k}.png')
            print('film',pg.evaluate("[__mw.cr.FM.st,__mw.cr.FM.v&&__mw.cr.FM.v.currentTime,__mw.cr.FM.v&&__mw.cr.FM.v.currentSrc.slice(0,20),__mw.cr.FM.live]"))
            pg.evaluate("__mw.cr.FM.v.currentTime=66.6");pg.wait_for_timeout(2500);pg.evaluate("go(12,60)");pg.screenshot(path='s_film4.png');print(pg.evaluate("[__mw.cr.FM.live,__mw.cr.FM.v.paused,__mw.cr.ghost.visible]"))
        if n=='pic':
            q=pg.evaluate("__mw.cr.pics.map(q=>[q.p.x,q.p.y,q.p.z,q.m.rotation.y,q.zn,q.k])");print(len(q),q[:3])
            import math
            for i,j in enumerate((1,3,14)):
                x,y,z,r,zn,k=q[j];pg.evaluate("([j,s])=>{const q=__mw.cr.pics[j];q.s=s;q.m.geometry=__mw.cr.picG[q.k+s*4]}",[j,i%2]);at(x+math.sin(r)*2.6,6 if y>6 else 0,z+math.cos(r)*2.6,r,.18,6);pg.screenshot(path=f's_pic{i}.png')
        if n=='twist':
            at(37.5,0,-14.8,1.2,-.12);pg.evaluate("""()=>{const m=__mw,S=m.S,L=m.mann.filter(q=>q.zn=='food'&&q.kd==4&&q.b);const c=m.cr.seats.food.map(s=>[s,Math.hypot(s[0]-S.x,s[2]-S.z)]).filter(([s,d])=>d>2&&d<8&&s[0]<S.x).sort((a,b)=>a[1]-b[1]);let i=0;for(const[s]of c){const q=L[i];if(!q)break;q.x=s[0];q.y=0;q.z=s[2];q.r=s[3];q.st=1;q.seen=1;q.co=1;const l=m.cr.lookAt(q);if(l<0)continue;m.pose(q,l);q.m.position.set(q.x,q.y,q.z);q.m.rotation.y=q.r;q.m.updateMatrixWorld();i++}}""");pg.evaluate("go(2,1)");pg.screenshot(path='s_twist.png')
        if n=='live':
            at(48.6,6.8,-7.7,1.57,.32,12);pg.evaluate("__mw.cr.evT=1e9;go(12,40)");pg.screenshot(path='s_live.png')
        if n=='mannq':
            at(-1,0,-68,0,-.12,10);pg.screenshot(path='s_mannq.png')
        if n=='h2':at(40,0,30,-1.57,-.04,10);pg.screenshot(path='s_h2b.png')
    print('errors',errs[:5]);b.close()
