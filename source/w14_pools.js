/* ---------- the pools ---------- */
/* Six rooms of white tile and still water, 24 m each. They are laid end to end for as long as you keep going, like the hallways.
   The first one stands where the way in is; the other five are built far away and moved into place by the game */
const PQ=24,PDZ=400,WTR=-.16,WT=0xffffff,CST=0xc4c8c4;
/* a bent surface, lit at every corner. f(u,v) gives the place, which way it faces, and the pattern */
function sheet(m,nu,nv,f,t=0xffffff,o={}){m=mm(m);const c=f(.5,.5),b=batch(par(cur),m,o.sg!==undefined?o.sg:seg2(par(cur),c.p[0],c.p[2])),st=b.p.length/3,col=hex(t),q=o.f||fin(m,t);for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const e=f(i/nu,j/nv);vert(b,e.p,e.n,e.t||[0,0],col,q)}
 const h=1e-3,a=f(.5+h,.5).p,d=f(.5,.5+h).p,A=a.map((v,i)=>v-c.p[i]),B=d.map((v,i)=>v-c.p[i]),k=(A[1]*B[2]-A[2]*B[1])*c.n[0]+(A[2]*B[0]-A[0]*B[2])*c.n[1]+(A[0]*B[1]-A[1]*B[0])*c.n[2]>0;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const e=st+i*(nv+1)+j,l=e+nv+1;k?b.i.push(e,l,l+1,e,l+1,e+1):b.i.push(e,l+1,l,e,e+1,l+1)}}
/* the tools for one room. u: how far in, z: along the wall */
function room_(p){const ox=-26-PQ*p,dz=p?PDZ:0,KL=[1.75,2.2,1.85,1.05,1.05,4.3][p],S=TS.wtile,o={p,X:u=>ox-u,Z:z=>z+dz};
 o.b=(m,u0,y0,z0,u1,y1,z1,t=WT,q={})=>{const f=q.skip?{...q,skip:q.skip.map(s=>s[0]=='x'?'x'+(s[1]=='+'?'-':'+'):s)}:q;box(m,ox-u1,y0,z0+dz,ox-u0,y1,z1+dz,t,f)};
 o.g=(m,g,u,y,z,t=WT,q={})=>geo(m,g,ox-u,y,z+dz,t,q);o.l=(u,y,z,c,r,i)=>lamp(ox-u,y,z+dz,c,r*(p==4?1:1.12),i*KL);o.sol=(u0,y0,z0,u1,y1,z1)=>solid(ox-u1,y0,z0+dz,ox-u0,y1,z1+dz);
 o.t=(m,P,r,t,q={})=>tube(m,P.map(a=>[ox-a[0],a[1],a[2]+dz]),r,t,{sg:P.length>30?p:undefined,...q});
 /* floor and water: a slab with its top at y. what lies under water shimmers */
 o.f=(u0,z0,u1,z1,y,t=WT)=>{if(y>WTR){o.b('wtile',u0,WTR-.12,z0,u1,y,z1,t);o.b('wpool',u0,-3.4,z0,u1,WTR-.12,z1,t,{skip:['y+','y-']})}else o.b('wpool',u0,Math.min(-3.4,y-.4),z0,u1,y,z1,t,{skip:['y-']})};
 o.c=(u0,z0,u1,z1,y,t=0xf6f8f6,q={})=>o.b(q.m||'plain',u0,y,z0,u1,y+.3,z1,t,{skip:['y+','x+','x-','z+','z-']});
 /* a wall with openings. ax 'u': it stands across your way, 'z': along it */
 o.w=(ax,at,a0,a1,y0,y1,hs=[],t=WT,q={})=>{const m=q.m||'wtilc',th=q.th||.15,bx=(a,b,c,d)=>{if(b-a<.005||d-c<.005)return;ax=='u'?o.b(m,at-th,c,a,at+th,d,b,t):o.b(m,a,c,at-th,b,d,at+th,t)};
  const P=(a,y,d)=>ax=='u'?[ox-at-d,y,a+dz]:[ox-a,y,at+d+dz],N=(a,y,d)=>ax=='u'?[-d,y,a]:[-a,y,d],uv=(a,y)=>[a/S,y/S];let a=a0;
  for(const h of[...hs].sort((i,j)=>i.a-j.a)){const r=h.w/2,l=h.a-r,e=h.a+r,B=h.y===undefined?y0:h.y,top=h.r?B+h.w:h.arch?B+h.h:B+h.h;bx(a,l,y0,y1);bx(l,e,y0,B);bx(l,e,top,y1);a=e;
   const cor=(sy,cy)=>{for(const s of[-1,1])for(const d of[-1,1])sheet(m,8,2,(u,v)=>{const g=u*HP,c=Math.cos(g),n=Math.sin(g),k=Math.max(c,n),A=h.a+s*r*(c+(c/k-c)*v),Y=cy+sy*r*(n+(n/k-n)*v);return{p:P(A,Y,d*th),n:N(0,0,d),t:uv(A,Y)}},t);sheet(m,22,1,(u,v)=>{const g=u*PI,A=h.a+Math.cos(g)*r,Y=cy+sy*Math.sin(g)*r;return{p:P(A,Y,(v*2-1)*th),n:N(-Math.cos(g),-sy*Math.sin(g),0),t:[g*r/S,v*th*2/S]}},t);
     /* so that nobody walks through the corners */for(const s of[-1,1])for(const f of[.92,.72]){const A=h.a+s*r*f,Y=cy+sy*r*Math.sqrt(1-f*f);ax=='u'?o.sol(at-th,sy>0?Y:cy-r,Math.min(A,h.a+s*r),at+th,sy>0?cy+r:Y,Math.max(A,h.a+s*r)):o.sol(Math.min(A,h.a+s*r),sy>0?Y:cy-r,at-th,Math.max(A,h.a+s*r),sy>0?cy+r:Y,at+th)}};
   if(h.r){cor(1,B+r);cor(-1,B+r)}else if(h.arch)cor(1,B+h.h-r)}
  bx(a,a1,y0,y1)};
 /* a round light set into the ceiling */
 o.d=(u,y,z,r,on=1,i=.6,R_=6,c=0xf4fffc)=>{o.g('plain',torG(r+.03,.035,6,40),u,y-.005,z,0xdfe6e4,{r:[HP,0,0]});o.g(on?'glow':'plain',cylG(r,r,.03,40),u,y+.005,z,on?0xf6fffc:0xaab4b2);if(on)o.l(u,y-.32,z,c,R_,i)};
 /* a lamp under water, in the wall of the pool */
 o.uw=(u,z,s,ax='u',y=-.75,i=.55,c=0x8ff0e6,R_=6.5)=>{const e=ax=='u'?[0,0,HP]:[HP,0,0];o.g('plain',cylG(.19,.19,.05,24),u,y,z,CST,{r:e});o.g('glow',cylG(.15,.15,.06,24),u+(ax=='u'?s*.012:0),y,z+(ax=='u'?0:s*.012),0xd8fff8,{r:e});o.l(u+(ax=='u'?s*.6:0),y+.05,z+(ax=='u'?0:s*.6),c,R_,i)};
 /* steps down into the water, the full width. dir: which way they go down */
 o.st=(ax,a0,a1,s,dir,n,y,run=.32,rise=.17)=>{for(let k=0;k<n;k++){const p=s+dir*run*k,q=p+dir*run,l=Math.min(p,q),h=Math.max(p,q),Y=y-rise*(k+1);ax=='u'?o.f(l,a0,h,a1,Y):o.f(a0,l,a1,h,Y);/* the edge of every step is a darker tile, so that you can see it */const e=[l,h][dir>0?1:0]-(dir>0?.05:0);ax=='u'?o.b('wpool',e,Y-.02,a0,e+.05,Y+.003,a1,0x5aa8a8,air):o.b('wpool',a0,Y-.02,e,a1,Y+.003,e+.05,0x5aa8a8,air)}};
 /* steps up: closed underneath, a darker edge on each */
 o.up=(ax,a0,a1,s,dir,n,y,run=.3,rise=.17,t=WT)=>{for(let k=0;k<n;k++){const p=s+dir*run*k,q=p+dir*run,l=Math.min(p,q),h=Math.max(p,q),Y=y+rise*(k+1);ax=='u'?o.b('wtile',l,y,a0,h,Y,a1,t):o.b('wtile',a0,y,l,a1,Y,h,t);const e=dir>0?l:h-.05;ax=='u'?o.b('wtile',e,Y-.03,a0,e+.05,Y+.003,a1,0x6fb4b2,air):o.b('wtile',a0,Y-.03,e,a1,Y+.003,e+.05,0x6fb4b2,air)}};
 /* a round steel rail. P: the points along its top */
 o.r=(P,posts=1)=>{o.t('plain',P,.021,CST,{n:8});if(posts)for(let i=0;i<P.length;i++){const a=P[i];if(a[3])o.t('plain',[[a[0],a[3]-1,a[2]],[a[0],a[1],a[2]]],.018,CST,{n:7})}};
 /* the ladder every pool has */
 o.lad=(u,z,s,ax='u')=>{const q=(d,y,e)=>ax=='u'?[u+s*d,y,z+e]:[u+e,y,z+s*d];for(const e of[-.25,.25])o.t('plain',[q(-.55,0,e),q(-.55,.62,e),q(-.42,.8,e),q(-.12,.8,e),q(.06,.62,e),q(.07,-1.15,e)],.021,CST,{n:8});for(let k=0;k<3;k++){const c=q(.07,-.32-k*.29,0);o.g('plain',ax=='u'?boxG(.08,.025,.5):boxG(.5,.025,.08),c[0],c[1],c[2],CST)}};
 /* depth, painted on the edge */
 o.mk=(u,z,ry,s)=>{print_h(paper('dpt'+s,120,44,(g,w,h)=>{fill(g,'#eef4f2',w,h);g.fillStyle='#20505a';g.textAlign='center';fit(g,s,w/2,34,w-14,34)}),ox-u,.004,z+dz,ry+PI,.42,.15)};
 o.end=(at,H,t)=>{o.w('u',at,-30,14,-.4,H,[{a:-6,w:4.4,h:3.9,arch:1,y:-.4}],t);/* the ground of the archway */o.f(at<12?0:at-.15,-8.2,at<12?at+.15:24,-3.8,0)};

 /* a niche behind an opening: back, sides, top and sill */
 o.nic=(ax,at,s,a,w,h,y,d,t=DKT,f=WT)=>{const l=a-w/2-.05,e=a+w/2+.05,z0=Math.min(at,at+s*d),z1=Math.max(at,at+s*d),B=(a0,y0,c0,a1,y1,c1,q)=>ax=='u'?o.b('wtile',c0,y0,a0,c1,y1,a1,q,air):o.b('wtile',a0,y0,c0,a1,y1,c1,q,air);B(l,y-.05,Math.min(at+s*d,at+s*(d+.05)),e,y+h+.1,Math.max(at+s*d,at+s*(d+.05)),t);B(l-.05,y-.05,z0,l,y+h+.1,z1,f);B(e,y-.05,z0,e+.05,y+h+.1,z1,f);B(l,y+h+.02,z0,e,y+h+.1,z1,f);B(l,y-.05,z0,e,y,z1,f)};
 /* a drain, with its grate */
 o.dr=(u,y,z)=>{o.g('plain',cylG(.085,.085,.006,20),u,y+.003,z,CST);for(let k=-2;k<3;k++)o.g('plain',boxG(.012,.003,.11-.02*Math.abs(k)),u+k*.026,y+.0072,z,0x2a3230)};
 return o}
const DKT=0x4f8a88;
/* a round wall with openings: hs are [from, to, bottom, top] in angle and height. s: 1 it is seen from inside, -1 from outside */
function cwall(o,uc,zc,r,a0,a1,y0,y1,hs,m,t,s=1,sol=1){const S=TS.wtile,seg_=(a,b,c,d)=>{if(b-a<1e-3||d-c<1e-3)return;const nu=Math.max(1,Math.ceil((b-a)*r/.55)),nv=Math.max(1,Math.ceil((d-c)/.8));sheet(m,nu,nv,(u,v)=>{const g=a+(b-a)*u,y=c+(d-c)*v;return{p:[o.X(uc+Math.sin(g)*r),y,o.Z(zc+Math.cos(g)*r)],n:[s*Math.sin(g),0,-s*Math.cos(g)],t:[g*r/S,y/S]}},t);
  if(sol){const n=Math.max(1,Math.ceil((b-a)*r/.45));for(let i=0;i<n;i++){const g=a+(b-a)*(i+.5)/n,U=uc+Math.sin(g)*(r+s*.16),W=zc+Math.cos(g)*(r+s*.16);o.sol(U-.19,c,W-.19,U+.19,d,W+.19)}}};
 let a=a0;for(const h of[...hs].sort((i,j)=>i[0]-j[0])){seg_(a,h[0],y0,y1);seg_(h[0],h[1],y0,h[2]);seg_(h[0],h[1],h[3],y1);a=h[1]}seg_(a,a1,y0,y1)}
/* a flat ring or disc */
const ring=(o,uc,zc,r0,r1,y,m,t,up=1,n=56)=>sheet(m,n,Math.max(1,Math.ceil((r1-r0)/.7)),(u,v)=>{const g=u*2*PI,r=r0+(r1-r0)*v,U=uc+Math.sin(g)*r,W=zc+Math.cos(g)*r;return{p:[o.X(U),y,o.Z(W)],n:[0,up,0],t:[U/TS.wtile,W/TS.wtile]}},t);
/* solid ground under a ring, cut into small squares */
const rsol=(o,uc,zc,r0,r1,y0,y1,q=.4)=>{for(let u=-r1;u<r1;u+=q){let st=null;for(let z=-r1;z<=r1+q;z+=q){const r=Math.hypot(u+q/2,z+q/2),i=r>=r0&&r<=r1&&z<r1;if(i&&st===null)st=z;if(!i&&st!==null){o.sol(uc+u,y0,zc+st,uc+u+q,y1,zc+z);st=null}}}};
const cyl_=(o,uc,zc,r,y0,y1,m,t,s=-1,n=0)=>{const S=TS.wtile;sheet(m,n||Math.max(12,Math.ceil(r*14)),Math.max(1,Math.ceil((y1-y0)/.7)),(u,v)=>{const g=u*2*PI,y=y0+(y1-y0)*v;return{p:[o.X(uc+Math.sin(g)*r),y,o.Z(zc+Math.cos(g)*r)],n:[s*Math.sin(g),0,-s*Math.cos(g)],t:[Math.round(2*PI*r/.1)*.1*u/S,y/S]}},t)};
const wchair=(o,u,y,z,ry)=>{/* a white plastic chair */const c=on_(o.X(u),y,o.Z(z),ry),W=0xf4f4ee,f={f:[.35,0]};c.g(rbG(.44,.035,.42,.015),0,.43,0,W,f);for(let k=0;k<5;k++)c.g(boxG(.045,.4,.016),-.16+k*.08,.68,-.215-.0*k,W,{...f,r:[-.12,0,0]});c.g(rbG(.44,.07,.03,.012),0,.885,-.245,W,f);for(const e of[-.2,.2]){for(const d of[-.18,.18])c.g(cylG(.02,.026,.43,8),e*1.04,.215,d,W,f);c.g(rbG(.05,.025,.38,.01),e*1.08,.66,-.02,W,f);c.g(cylG(.017,.02,.24,7),e*1.08,.54,.14,W,f)}};
function pools(){cur='water';const MINT=0xb4e4d0,BUT=0xf6e6a4,PNK=0xf6cbc2,SKY_=0xb4d6ee,DK=0x4f8a88,A6={a:-6,w:4.4,h:3.5,arch:1};
 /* ===== 0: the way in ===== */
 {const o=room_(0);wallX('wtile',-26,-30,14,0,5.4,[[-12,0]],3.1);o.f(.15,-17,9.85,5,0);o.c(.15,-17,9.85,5,3.1);o.w('z',-17,.15,9.85,0,3.1,[],WT,{m:'wtile'});o.w('z',5,.15,9.85,0,3.1,[],WT,{m:'wtile'});o.w('u',10,-17,5,0,4.5,[{...A6,y:0}],WT,{m:'wtile'});
  o.b('wtile',.15,1.2,-16.85,9.85,1.3,-16.845,0x7fc0bc,air);o.b('wtile',.15,1.2,4.845,9.85,1.3,4.85,0x7fc0bc,air);
  for(const u of[2.4,5,7.6])for(const z of[-15,-12,-9,-6,-3,0,3])o.d(u,3.1,z,.3,!(u==5&&z==-15||u==2.4&&z==3),.42,5);
  /* a front desk with its shutter down */
  o.b('wtile',2.6,0,3.7,7.4,1.02,4.85,MINT);o.g('plain',rbG(5,.045,1.24,.015),5,1.045,4.26,0xe8ece8,{f:[.25,0]});for(let k=0;k<17;k++)o.g('plain',boxG(4.7,.108,.03),5,1.13+k*.115,4.6,0xc2c8c6,{f:[.4,.6]});for(const e of[2.62,7.38])o.b('plain',e-.04,1.06,4.54,e+.04,3.1,4.66,0xaab2b0,air);
  {const s=on_(o.X(5),0,4.57,PI);s.p(paper('shw',330,120,(g,w,h)=>{fill(g,'#f2f6f4',w,h);g.fillStyle='#20505a';g.textAlign='center';fit(g,'Please shower',w/2,54,w-40,44);fit(g,'before entering the water',w/2,94,w-40,30)}),0,2.1,.03,1.1,.4)}
  /* lockers, one left open, and a bench */
  for(let k=0;k<12;k++){const u=1.1+k*.62,op=k==7;o.sol(u-.31,0,-16.85,u+.31,1.9,-16.35);o.g('plain',boxG(.6,1.86,.46),u,.96,-16.6,0xb9d6d0,{f:[.5,0]});if(op){o.g('plain',boxG(.54,1.76,.02),u,.96,-16.362,0x26302f);o.g('plain',boxG(.02,1.76,.54),u+.29,.96,-16.08,0xb9d6d0,{f:[.5,0]})}else{o.g('plain',boxG(.555,1.78,.018),u,.96,-16.36,0xc4ded8,{f:[.45,0]});for(let q=0;q<4;q++)o.g('plain',boxG(.3,.012,.006),u,1.62+q*.035,-16.348,0x5a7470);o.g('plain',boxG(.03,.09,.02),u+.2,1.0,-16.345,CST)}}
  o.sol(1.4,0,-14.75,6.6,.44,-14.35);o.g('plain',rbG(5.2,.05,.36,.015),4,.42,-14.55,0xd8c49a,{f:[.4,0]});for(const u of[1.8,4,6.2])o.g('plain',boxG(.06,.4,.3),u,.2,-14.55,0xc4c8c4);clock_(o.X(9.84),2.3,-12,HP,.2);
  /* a towel somebody folded */o.g('plain',rbG(.34,.07,.24,.02),5.4,.48,-14.55,0xf2efe6,{cloth:1});
  /* the first pool: a straight path with water on both sides */
  o.f(10.15,-17,12,5,0);o.f(12,-7.4,24,-4.6,0);o.f(22.2,-17,24,-7.4,0);o.f(22.2,-4.6,24,5,0);for(const[a,b,s]of[[-17,-7.4,1],[-4.6,5,-1]]){o.st('u',a,b,12,1,7,0);o.f(14.24,a,22.2,b,-1.32);for(const u of[16,20])o.uw(u,s>0?-7.42:-4.58,-s,'z');o.uw(22.18,(a+b)/2,-1);o.lad(22.2,s>0?-15:3,-1)}
  o.w('z',-17.15,10,24,-1.6,4.5);o.w('z',5.15,10,24,-1.6,4.5);o.c(10,-17,24,5,4.5);o.end(23.85,4.5);o.mk(11.8,-12,HP,'3 FT');o.mk(11.8,1,HP,'3 FT');o.mk(22.4,-12,-HP,'4 FT');o.mk(22.4,1,-HP,'4 FT');
  for(const z of[-14,-10,-2,2])for(const u of[13,17,21])o.b('glow',u-.7,4.485,z-.7,u+.7,4.51,z+.7,0xf4fffc,{air:1,skip:['y+']}),o.l(u,4.15,z,0xf2fffb,7,.62);for(const u of[12.4,16,19.6])for(const z of[-7.1,-4.9]){o.b('wtile',u-.17,0,z-.17,u+.17,4.5,z+.17)}
  for(const[u,z]of[[3,-9],[7.4,-1.2],[23,-12],[23,0]])o.dr(u,0,z);o.l(25.4,2,-6,0xf2fffb,7,.5)}
 /* ===== 1: columns, standing in a hand's depth of water ===== */
 {const o=room_(1),H=3.9;o.end(.15,H);o.end(23.85,H);o.w('z',-29.85,.3,23.7,-.4,H,[-26,-22,-18].map((q,i)=>({a:4+i*8,w:2.4,h:2.7,arch:1,y:-.28})));o.w('z',13.85,.3,23.7,-.4,H,[0,1,2].map(i=>({a:4+i*8,w:2.4,h:2.7,arch:1,y:-.28})));o.f(.3,-30,23.7,14,-.28);o.c(.15,-30,23.85,14,H);
  /* the niches at both sides are only a step deep */for(const[z,s]of[[-30,-1],[14,1]])for(let i=0;i<3;i++){const u=4+i*8;o.nic('z',z-s*.02,s,u,2.4,2.7,-.28,.7);o.sol(u-1.2,-.3,Math.min(z-s*.2,z+s*.7),u+1.2,2.4,Math.max(z-s*.2,z+s*.7))}
  for(const[a,b,c]of[[.3,.65,-.14],[23.35,23.7,-.14]])o.f(a,-8.2,b,-3.8,c);
  for(let i=0;i<6;i++)for(let j=0;j<11;j++){const u=2+i*4,z=-28+j*4,r=.36;o.sol(u-.33,-.3,z-.33,u+.33,H,z+.33);cyl_(o,u,z,r,-.28,H,'wtilc',WT,-1,20);cyl_(o,u,z,r+.05,-.28,-.1,'wtile',0x7fc0bc,-1,20)}
  for(let i=0;i<5;i++)for(let j=0;j<11;j++){const u=4+i*4,z=-26+j*4;if((i+j)%2||j>9)continue;o.d(u,H,z,.62,!((i*7+j*3)%11==4),.62,6.4)}
  o.l(-1.4,2,-6,0xf2fffb,7,.5);wchair(o,20.1,-.28,-16.1,2.2);
  /* a beach ball. nobody else has been here */{const R_=.21,C=[0xd8483a,0xf6f4ee,0x3f8fd0,0xf6f4ee,0xf2c23a,0xf6f4ee];for(let k=0;k<6;k++)o.g('plain',new T.SphereGeometry(R_,5,16,k*PI/3,PI/3),8.3,-.02,-14.4,C[k],{r:[.5,.3,.7],f:[.22,0]})}}
 /* ===== 2: the round room, with a gallery and the stairs that go up to it ===== */
 {const o=room_(2),uc=12,zc=-6,R1=10,G_=3.4,H=7.4,aa=Math.asin(2.2/R1),bb=(u,w)=>[Math.asin((u-w/2-uc)/R1),Math.asin((u+w/2-uc)/R1)];
  o.end(.15,4.4);o.end(23.85,4.4);
  /* short passages from both ends to the round wall */for(const s of[0,1]){const a=s?21.6:.3,b=s?23.7:2.4;o.f(s?22.1:a,-8.2,s?b:1.9,-3.8,-.003);for(const z of[-8.35,-3.65])o.w('z',z,a,b,0,3.6);o.c(a,-8.5,b,-3.5,3.1)}
  const D1=bb(14.4,2.2),D2=bb(9.6,2.2),q=[PI-1e-9];
  const holes=[[HP-aa,HP+aa,0,3.1],[-HP-aa,-HP+aa,0,3.1],[...D1,0,2.5],[...D2,G_,G_+2.4],[PI-D1[1],PI-D1[0],0,2.5],[PI-D2[1],PI-D2[0],G_,G_+2.4]];
  cwall(o,uc,zc,R1,-HP-.6,PI*1.5-.6,0,H,holes.map(h=>{let[a,b,c,d]=h;if(a<-HP-.6+1e-6){a+=2*PI;b+=2*PI}return[a,b,c,d]}),'wtilc',WT);
  /* the walk around the water, seven round steps, and the bottom */
  ring(o,uc,zc,5.9,R1+.35,0,'wtile',WT);rsol(o,uc,zc,5.9,R1+.5,-.5,0);for(let k=0;k<7;k++){const r=5.9-k*.36,y=-.17*(k+1);cyl_(o,uc,zc,r,y,y+.17,y+.17>WTR+.05?'wtile':'wpool',k==0?0x7fc0bc:WT,1,64);ring(o,uc,zc,r-.36,r,y,'wpool',WT);ring(o,uc,zc,r-.36,r-.31,y+.003,'wpool',0x5aa8a8);rsol(o,uc,zc,r-.36,r,y-.5,y,.3)}
  ring(o,uc,zc,.9,3.38,-1.3,'wpool',WT);cyl_(o,uc,zc,3.38,-1.3,-1.19,'wpool',WT,1,48);rsol(o,uc,zc,0,3.5,-1.8,-1.3);
  /* a small round island, and one chair on it */cyl_(o,uc,zc,.95,-1.3,.1,'wpool',WT,-1,36);ring(o,uc,zc,0,.95,.1,'wtile',WT,1,36);rsol(o,uc,zc,0,.95,-1.3,.1,.25);wchair(o,uc,.1,zc,-HP);
  for(let k=0;k<8;k++){const g=k*PI/4+.39,r=3.36;o.g('glow',cylG(.1,.1,.03,18),uc+Math.sin(g)*r,-1.24,zc+Math.cos(g)*r,0xd8fff8,{r:[0,0,0]});if(k%2)o.l(uc+Math.sin(g)*2.4,-.7,zc+Math.cos(g)*2.4,0x8ff0e6,5,.42)}
  /* the gallery */const g0=7.5;ring(o,uc,zc,g0,R1+.35,G_,'wtile',WT);ring(o,uc,zc,g0,R1+.05,G_-.28,'plain',0xf4f7f5,-1);cyl_(o,uc,zc,g0,G_-.28,G_+.95,'wtilc',WT,1,84);cyl_(o,uc,zc,g0+.12,G_,G_+.95,'wtile',WT,-1,84);ring(o,uc,zc,g0-.03,g0+.15,G_+.955,'wtile',0x7fc0bc,1,84);rsol(o,uc,zc,g0,R1+.5,G_-.28,G_);rsol(o,uc,zc,g0,g0+.2,G_,G_+.95,.2);
  for(let k=0;k<12;k++){const g=(k+.5)*PI/6,u=uc+Math.sin(g)*(g0+.22),z=zc+Math.cos(g)*(g0+.22);cyl_(o,u,z,.17,0,G_-.28,'wtilc',WT,-1,14);o.sol(u-.15,0,z-.15,u+.15,G_,z+.15);const a=k*PI/6,U=uc+Math.sin(a)*8.8,Zq=zc+Math.cos(a)*8.8;o.d(U,G_-.28,Zq,.13,k!=5,.26,3.8);if(k%2)o.d(uc+Math.sin(a)*8.9,H,zc+Math.cos(a)*8.9,.2,k!=9,.3,4.5)}
  for(const a of[.5,2.1,3.7,5.3])o.dr(uc+Math.sin(a)*8.6,0,zc+Math.cos(a)*8.6);/* the ceiling opens into a wide round light. it is only a lamp */ring(o,uc,zc,4.3,R1+.05,H,'plain',0xf6f8f6,-1);cyl_(o,uc,zc,4.3,H,H+1.1,'plain',0xf8faf8,1,64);o.g('glow',cylG(4.32,4.32,.03,64),uc,H+1.1,zc,0xf4fffc);for(let k=0;k<6;k++){const g=k*PI/3;o.l(uc+Math.sin(g)*2.4,H+.7,zc+Math.cos(g)*2.4,0xf4fffc,13,.62)}
  /* the two stairs. in at the bottom, up ten steps, turn on the landing, up ten more, and out onto the gallery */
  for(const s of[1,-1]){const Zs=z=>zc+s*z,W=(a,z0,z1,y0,y1,t)=>o.b('wtilc',a-.12,y0,Math.min(Zs(z0),Zs(z1)),a+.12,y1,Math.max(Zs(z0),Zs(z1)),t);const za=10.2,z1=11.8,z2=14.8,z3=16.8;
   o.f(13.2,Math.min(Zs(9.5),Zs(z1)),15.6,Math.max(Zs(9.5),Zs(z1)),-.003);o.up('z',13.2,15.6,Zs(z1),s,10,0);
   o.b('wtile',8.4,1.4,Math.min(Zs(z2),Zs(z3)),15.6,1.7,Math.max(Zs(z2),Zs(z3)));o.up('z',8.4,10.8,Zs(z2),-s,10,1.7);o.b('wtile',8.4,0,Math.min(Zs(z1),Zs(z2)),10.8,1.7,Math.max(Zs(z1),Zs(z2)),WT,{hide:1});
   o.b('wtile',8.4,G_-.3,Math.min(Zs(9.5),Zs(z1)),10.8,G_-.003,Math.max(Zs(9.5),Zs(z1)));
   W(12,za,z2,0,6.2,WT);W(8.28,za,z3,0,6.2,WT);W(15.72,za,z3,0,6.2,WT);W(11.02,za,z2,0,6.2,WT);o.b('wtilc',10.9,0,Math.min(Zs(z2-.12),Zs(z2)),13.12,6.2,Math.max(Zs(z2-.12),Zs(z2)));W(13.0,za,z2,0,6.2,WT);o.w('z',Zs(z3)+s*.12,8.2,15.8,0,6.2);o.c(8.2,Math.min(Zs(za),Zs(z3)),15.8,Math.max(Zs(za),Zs(z3)),6.2);
   /* rails on both sides, a little past the first and the last step */
   for(const u of[13.24,15.56])o.r([[u,.9,Zs(z1-.32)],[u,1.02,Zs(z1)],[u,2.62,Zs(z2-.1)],[u,2.62,Zs(z2+.25)]].map(a=>[a[0]+(u<14?.06:-.06),a[1],a[2]]),0);for(const u of[8.44,10.76])o.r([[u,2.62,Zs(z2+.32)],[u,2.74,Zs(z2)],[u,4.32,Zs(z1+.1)],[u,4.32,Zs(z1-.25)]].map(a=>[a[0]+(u<9?.06:-.06),a[1],a[2]]),0);
   o.d(14.4,6.2,Zs(12.4),.24,1,.5,6.5);o.d(9.6,6.2,Zs(12.4),.24,s>0,.5,6.5);o.d(12,6.2,Zs(15.2),.24,1,.42,5.5);
   /* the wall is round and the stairwell is square: the gap between them */for(const[u0,u1,y0,y1]of[[13.2,15.6,0,2.5],[8.4,10.8,G_,G_+2.4]]){const w=(a,b)=>Zs(Math.sqrt(R1*R1-(a-uc)**2)-.05);for(const[a,b]of[[u0,-1],[u1,1]])o.b('wtilc',a-.06,y0,Math.min(w(a),Zs(za+.05)),a+.06,y1,Math.max(w(a),Zs(za+.05)));o.b('wtilc',u0,y1,Math.min(w((u0+u1)/2),Zs(za+.05)),u1,y1+.1,Math.max(w((u0+u1)/2),Zs(za+.05)));}
   o.w('z',Zs(za)-0,8.4,15.6,0,6.2,s>0?[{a:14.4,w:2.2,h:2.5,y:0},{a:9.6,w:2.2,h:2.4,y:G_}]:[{a:14.4,w:2.2,h:2.5,y:0},{a:9.6,w:2.2,h:2.4,y:G_}],WT,{th:.08})}}
 /* ===== 3: the great pool ===== */
 {const o=room_(3),H=10.5,V_=[{a:-6,w:4.4,h:3.9,arch:1,y:-.4}];for(const at of[.15,23.85]){o.w('u',at,-30,14,-.4,H,[...V_,...[-24,-16,4].map(a=>({a,w:3,h:4.4,arch:1,y:5}))]);o.f(at<12?0:at-.15,-8.2,at<12?at+.15:24,-3.8,0);/* high dark openings that nobody could reach */for(const a of[-24,-16,4]){const s=at<12?-1:1;o.nic('u',at+s*.13,s,a,3,4.4,5,.7)}}
  for(const z of[-29.85,13.85])o.w('z',z,.3,23.7,-.4,H,[4,12,20].map(a=>({a,w:3,h:4.4,arch:1,y:5})));for(const[z,s]of[[-29.85,-1],[13.85,1]])for(const a of[4,12,20])o.nic('z',z+s*.13,s,a,3,4.4,5,.7);
  o.f(.3,-29.7,3.6,13.7,0);o.f(20.4,-29.7,23.7,13.7,0);o.f(3.6,-29.7,20.4,-26,0);o.f(3.6,10,20.4,13.7,0);
  /* steps as wide as the room on both sides, then it gets deep */o.st('u',-14,2,3.6,1,8,0,.4);o.st('u',-14,2,20.4,-1,8,0,.4);for(const[a,b]of[[3.6,6.8],[17.2,20.4]])for(const[c,d]of[[-14.3,-14],[2,2.3]])o.f(a,c,b,d,0);o.f(3.6,-26,20.4,10,-3.2);
  for(const z of[-22,-10,-2,7]){if(z<-14||z>2){o.uw(3.62,z,1,'u',-1.1,.8,0x7feae0,10);o.uw(20.38,z,-1,'u',-1.1,.8,0x7feae0,10)}else{o.uw(6.82,z,1,'u',-1.9,.7,0x7feae0,9);o.uw(17.18,z,-1,'u',-1.9,.7,0x7feae0,9)}}for(const u of[8,16]){o.uw(u,-25.98,1,'z',-1.1,.8,0x7feae0,10);o.uw(u,9.98,-1,'z',-1.1,.8,0x7feae0,10)}
  o.mk(3.4,-20,HP,'10 FT');o.mk(3.4,-6,HP,'3 FT');o.mk(20.6,-20,-HP,'10 FT');o.mk(20.6,6,-HP,'10 FT');o.mk(12,-26.2,0,'10 FT');o.mk(12,10.2,PI,'10 FT');for(const[u,z]of[[2,-22],[2,6],[22,-14],[22,2],[12,-28],[12,12]])o.dr(u,0,z);o.lad(3.6,-18,1);o.lad(20.4,6,-1);o.lad(12,10,-1,'z');
  o.c(.15,-30,23.85,14,H);for(let i=0;i<5;i++)for(let j=0;j<9;j++){const u=3.6+i*4.2,z=-27.4+j*4.85,on=!((i*5+j*3)%13==6);o.b('plain',u-1.3,H-.02,z-1.3,u+1.3,H,z+1.3,0xdfe6e4,air);o.b(on?'glow':'plain',u-1.15,H-.03,z-1.15,u+1.15,H-.018,z+1.15,on?0xf4fffc:0xb4bebc,air);if(on)o.l(u,H-.6,z,0xf4fffc,15,.62)}
  /* the slide comes out of the wall up there and ends in the water. there are no stairs, because it does not start in here */
  {const P=new T.CatmullRomCurve3([[24.4,7.6,9.2],[21.4,7.1,9],[17,6.2,6.6],[15.6,5.2,2],[18,4.2,-1],[20.4,3.3,1.6],[17.6,2.3,5.4],[13,1.3,4.6],[10.6,.35,.6],[10.2,-.35,-1.6]].map(a=>V3(...a))),q=P.getPoints(110).map(v=>[v.x,v.y,v.z]);force=[.16,0];o.t('plain',q,.62,0xe9f4f0,{n:20});for(let i=0;i<q.length;i+=11){const d=P.getTangent(i/110),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V3(0,0,1),V3(-d.x,d.y,d.z)));o.g('plain',torG(.635,.035,6,26),...q[i],0xc4d8d4,{r:[e.x,e.y,e.z]})}force=null;for(const i of[16,30,44,60,74,88]){const a=q[i];o.t('plain',[[a[0],-3.2,a[2]],[a[0],a[1]-.6,a[2]]],.07,0xe4ecea,{n:10})}o.g('plain',torG(.66,.07,8,30),23.68,7.45,9.17,0xc4d8d4,{r:[0,HP,0]});o.sol(9.7,-3.2,-2.2,11.2,.4,-.6)}
  o.l(-1.4,2,-6,0xf2fffb,7,.5)}
 /* ===== 4: the dark one ===== */
 {const o=room_(4),H=3.7,D=0x6f9c98,E_=0x5a8884;o.end(.15,H,D);o.end(23.85,H,D);for(const z of[-29.85,13.85])o.w('z',z,.3,23.7,-1.6,H,[],D);o.c(.15,-30,23.85,14,H,0x9fb4b0);o.f(.3,-7.4,23.7,-4.6,0,D);for(const[a,b]of[[.3,1.6],[22.4,23.7]]){o.f(a,-29.7,b,-7.4,0,D);o.f(a,-4.6,b,13.7,0,D)}
  for(const[a,b,s]of[[-29.7,-7.4,1],[-4.6,13.7,-1]]){o.st('z',9.6,14.4,s>0?-7.4:-4.6,-s,7,0);const e=s>0?-9.64:-2.36;o.f(1.6,a,9.6,b,-1.32,E_);o.f(14.4,a,22.4,b,-1.32,E_);o.f(9.6,s>0?a:e,14.4,s>0?e:b,-1.32,E_);
   for(const u of[5,19])o.uw(u,s>0?-7.42:-4.58,-s,'z',-.8,.62,0x6fe8dc,7);o.uw(1.62,s>0?-20:6,1,'u',-.8,.62,0x6fe8dc,7.5);o.uw(22.38,s>0?-16:10,-1,'u',-.8,.62,0x6fe8dc,7.5);if(s>0)o.uw(12,-29.68,1,'z',-.8,.55,0x6fe8dc,7);
   for(let i=0;i<5;i++)for(let j=0;j<(s>0?5:4);j++){const u=4+i*4,z=s>0?-11-j*4.2:-1+j*4.2;if(i==2&&j==0)continue;o.b('wtilc',u-.26,-1.32,z-.26,u+.26,H,z+.26,D)}
   for(const u of[9.75,14.25])o.r([[u,.92,s>0?-7.1:-4.9],[u,.92,s>0?-7.5:-4.5],[u,-.2,s>0?-9.7:-2.3],[u,-.42,s>0?-9.95:-2.05]],0)}
  /* one light still works, at the far end */o.d(21.4,H,-6,.3,1,.34,6,0xfff0d0);o.d(3,H,-6,.3,0);o.d(9,H,-6,.3,0);o.d(15,H,-6,.3,0);o.mk(1.4,-14,HP,'4 FT');o.mk(22.6,2,-HP,'4 FT')}
 /* ===== 5: small rooms ===== */
 {const o=room_(5),us=[0,8,16,24],zs=[-30,-21,-12,0,7,14],Hh=[[3.1,2.9,4,2.9,3.1],[2.8,3.4,4,3.1,2.8],[3.1,2.9,4,2.9,3.1]],TN=[[WT,PNK,WT,MINT,SKY_],[BUT,WT,WT,BUT,WT],[SKY_,MINT,WT,PNK,WT]],FL=[[-.28,0,0,0,-.28],[0,-.28,0,-.28,0],[-.28,0,0,0,0]],dark=(i,j)=>i==1&&j==4||i==2&&j==0;
  o.end(.15,4.2);o.end(23.85,4.2);
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){const a=us[i]+(i?.15:.3),b=us[i+1]-(i<2?.15:.3),c=zs[j]+.15,d=zs[j+1]-.15,y=FL[i][j],h=Hh[i][j],mu=(a+b)/2,mz=(c+d)/2,k=i*5+j;o.c(a-.15,c-.15,b+.15,d+.15,h);
   if(k==1||k==8||k==14){/* a small square pool sunk in the floor, with steps on one side */const x0=mu-1.7,x1=mu+1.7,z0=mz-1.7,z1=mz+1.7;o.f(a,c,x0,d,y);o.f(x1,c,b,d,y);o.f(x0,c,x1,z0,y);o.f(x0,z1,x1,d,y);o.st('u',z0,z1,x0,1,7,y,.26);o.f(x0+1.82,z0,x1,z1,y-1.3);o.uw(x1-.02,mz,-1,'u',y-.7,.55,0x8ff0e6,5);for(const z of[z0+.12,z1-.12])o.r([[x0-.3,y+.9,z],[x0,y+.9,z],[x0+1.7,y-.2,z],[x0+1.9,y-.28,z]],0)}
   else if(k==5||k==13){/* up three steps to a raised bath */o.f(a,c,b,d,y);const z0=j?d-3:c,z1=j?d:c+3,s=j?1:-1,e=j?z0:z1;o.up('z',a,b,e-s*.9,s,3,y,.3);o.b('wtile',a,y,Math.min(e,e+s*.5),b,y+.51,Math.max(e,e+s*.5));o.b('wtile',a,y,z0,a+.6,y+.51,z1);o.b('wtile',b-.6,y,z0,b,y+.51,z1);o.b('wtile',a+.6,y,j?z1-.4:z0,b-.6,y+.51,j?z1:z0+.4);o.b('wpool',a+.6,y-.3,Math.min(e+s*.5,j?z1-.4:z0+.4),b-.6,y-.1,Math.max(e+s*.5,j?z1-.4:z0+.4),WT,{top:1})}
   else o.f(a,c,b,d,y);
   if(k==3||k==11||k==6){/* a tiled bench along one wall */o.b('wtile',a,y,c,a+.45,y+.45,d,TN[i][j]);o.b('wtile',a,y+.44,c,a+.47,y+.455,d,0x7fc0bc,air)}
   const on=!dark(i,j);o.d(mu,h,mz,j==2?.6:.42,on,j==2?.62:.55,6.2,k%4==1?0xfff2dc:0xf4fffc)}
  /* walls: across, then along. every room can be reached, and there is always another way round */
  const f=(a,b)=>Math.max(-.4,a,b)-(Math.max(a,b)>-.1?0:0),dA=[[{w:2,h:2.4,arch:1},{w:3,r:1,y:.5},{w:4.4,h:3.5,arch:1},{w:1.4,h:2.2},{w:2.4,h:2.6,arch:1}],[{w:1.4,h:2.2},{w:2,h:2.4,arch:1},{w:4.4,h:3.5,arch:1},{w:2.2,r:1,y:.5},{w:1.4,h:2.2}]];
  for(let i=0;i<2;i++)for(let j=0;j<5;j++){const q=dA[i][j],a=j==2?-6:(zs[j]+zs[j+1])/2+(j==4?1.4:0),t=TN[i][j]==WT?TN[i+1][j]:TN[i][j],b=Math.max(FL[i][j],FL[i+1][j]);o.w('u',us[i+1],zs[j]+(j?.0:.15),zs[j+1],-.4,4.2,[{...q,a,y:q.y===undefined?b:b+q.y}],t,{m:'wtile'})}
  const dB=[[{w:1.6,h:2.3},{w:2.4,h:2.7,arch:1},{w:1.4,h:2.2},{w:2,h:2.4,arch:1}],[{w:2,h:2.4,arch:1},{w:1.6,h:2.3},{w:2.4,h:2.7,arch:1},{w:1.4,h:2.2}],[{w:1.4,h:2.2},{w:2.4,h:2.7,arch:1},{w:1.6,h:2.3},{w:2.2,r:1,y:.5}]];
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const q=dB[i][j],mu=(us[i]+us[i+1])/2+(j%2?1.9:-1.9),t=TN[i][j]==WT?TN[i][j+1]:TN[i][j],b=Math.max(FL[i][j],FL[i][j+1]);o.w('z',zs[j+1],us[i]+(i?0:.3),us[i+1]-(i<2?0:.3),-.4,4.2,[{...q,a:mu,y:q.y===undefined?b:b+q.y}],t,{m:'wtile'})}
  /* what somebody left: two towels, and a pair of slippers by the water */
  {const u=.56,z=3.2;for(let k=0;k<2;k++)o.g('plain',rbG(.36,.075,.27,.025),u,0+.49+k*.078,z+k*.02,[0xf4f1e8,0x9ac4c8][k],{cloth:1,r:[0,.08-k*.14,0]});for(const e of[-.07,.07]){o.g('plain',rbG(.1,.022,.26,.01),14.6+e,-.12,2.1,0x3a6fae,{r:[0,.2+e,0],f:[.6,0]})}}
  o.dr(12,.0,-16.5);o.dr(4,.0,-25.5+4.2);o.dr(20,0,-25.4);
  for(const z of[-29.85,13.85])o.w('z',z,.3,23.7,-.4,4.2,[],WT,{m:'wtile'});wchair(o,21.8,0,10.6,-2.2);o.l(25.4,2,-6,0xf2fffb,7,.5)}}
