"""how smooth is it: speed along the winding hall, sliding along curved walls, and how long each frame takes before the graphics card"""
import sys
from shot import *
D=sys.argv[1] if len(sys.argv)>1 else 'site';PORT=int(sys.argv[2]) if len(sys.argv)>2 else 8240
serve(D,PORT);js=open('/home/claude/v3/node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,760,480);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=16.667)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto(f'http://127.0.0.1:{PORT}/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;__mw.Q.lvl=0;__mw.size();go(1);__mw.begin(__mw.fresh());go(2);__mw.cr.evT=1e9;window.rr=__mw.ren.render.bind(__mw.ren);__mw.ren.render=()=>{}")
    print('ride',pg.evaluate("""()=>{const m=__mw,S=m.S,p=__wind.pts,N=p.length/3,out={};
      const drive=(u,bias,name)=>{let i=40;Object.assign(S,{x:p[i*3]+u*Math.cos(p[i*3+2]),z:p[i*3+1]-u*Math.sin(p[i*3+2]),y:0,yaw:p[i*3+2]+Math.PI,hx:0,hz:0,vy:0,ride:-1});go(3);m.K.KeyW=1;const V=[],J=[],RO=[];let pc=null,pv=null,pa=null,last=i,stuck=0,t=0,y=S.yaw;
        for(let k=0;k<60*45&&i<N-60;k++){let b=1e9,bi=i;for(let j=Math.max(0,i-4);j<Math.min(N,i+40);j++){const d=(p[j*3]-S.x)**2+(p[j*3+1]-S.z)**2;if(d<b){b=d;bi=j}}i=bi;const q=Math.min(N-1,i+10),a=p[q*3+2],tx=p[q*3]+u*Math.cos(a),tz=p[q*3+1]-u*Math.sin(a);let w=Math.atan2(-(tx-S.x),-(tz-S.z))+bias,dy=Math.atan2(Math.sin(w-S.yaw),Math.cos(w-S.yaw));S.yaw+=Math.max(-2.4,Math.min(2.4,dy*4))/60;go(1);t+=1/60;
          const c=m.cam.position;if(pc&&k>150){const v=[c.x-pc[0],c.y-pc[1],c.z-pc[2]].map(q=>q*60);V.push(Math.hypot(v[0],v[2]));if(pv){const A=v.map((q,j)=>(q-pv[j])*60);if(pa)J.push(Math.hypot(...A.map((q,j)=>(q-pa[j])*60)));pa=A}pv=v}pc=[c.x,c.y,c.z];RO.push(m.cam.rotation.z)}
        m.K.KeyW=0;V.sort((a,b)=>a-b);const rms=Math.sqrt(J.reduce((a,b)=>a+b*b,0)/J.length);J.sort((a,b)=>a-b);out[name]={end:[S.x.toFixed(1),S.z.toFixed(1)].join(),metres:Math.round((i-40)/2),secs:+t.toFixed(1),slow5pc:+V[V.length*.05|0].toFixed(2),median:+V[V.length>>1].toFixed(2),jerk:Math.round(rms),jerk99:Math.round(J[J.length*.99|0]),roll:+(Math.max(...RO)-Math.min(...RO)).toFixed(3)}};
      drive(0,0,'middle');drive(2.2,0,'right side');drive(0,.3,'leaning on left wall');drive(0,-.3,'leaning on right wall');return out}"""))
    print('code time per frame, ms',pg.evaluate("""()=>{const m=__mw,S=m.S,o={};for(const[n,x,y,z,yaw]of[['hall',-2.6,0,53,-.06],['wind',-80,0,46,1],['dept',1.3,0,-70,0],['third',11,24,-42,1.57],['pools',-50,0,-5,1.5]]){Object.assign(S,{x,y,z,yaw,hx:0,hz:0,vy:0});go(30);const T=[];for(let i=0;i<120;i++){S.yaw+=.02;const a=performance.now();go(1);T.push(performance.now()-a)}T.sort((a,b)=>a-b);o[n]=[+T[60].toFixed(1),+T[114].toFixed(1),+T[119].toFixed(1)]}return o}"""))
