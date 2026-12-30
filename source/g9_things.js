/* ---------- chairs, sofas, strollers and toys ---------- */
/* None of them moves while you can see it. When you look back a chair may be turned to you, or a little further out than it was. Furniture never leaves its own spot.
   Toys stay in their store, and only do anything while you are in there with them. A few are still moving when you look back, as if somebody had only just let go of them */
/* r: half its size, for hiding and for walking around it. w: half its width, for long ones. far: how far off it is drawn. p: how likely it is to change when it leaves your view */
const MVT={food:{r:.34,far:46,p:.2,c:1,lod:'foodF'},gball:{r:.03,far:9,p:0},can:{r:.05,far:9,p:0},cafe:{r:.32,far:40,p:.24,c:1},ochair:{r:.4,far:48,p:.34,c:1},chairL:{r:.42,far:44,p:.3,c:1},lounge:{r:.48,far:42,p:.34,c:1},stroll:{r:.5,far:42,p:.4,c:1},sofaL:{r:.52,w:.62,far:46,p:.16,s:1},sofaS:{r:.52,w:.3,far:46,p:.2,s:1},low:{r:.4,w:.3,far:36,p:.12,s:1},
 teddy:{r:.2,far:26,p:.75},ball:{r:.13,far:30,p:.4},robot:{r:.14,far:18,p:.9},block:{r:.12,far:24,p:.5},top:{r:.12,far:18,p:.8},loco:{r:.09,far:16,p:0},wagon:{r:.08,far:16,p:0},jackC:{r:.2,far:22,p:.5,alt:'jackO'},rockh:{r:.5,far:36,p:.5},trike:{r:.42,far:38,p:.5},rideh:{r:.7,far:44,p:.4}};
const MV={L:[],by:{},act:[],M:[],n:0,t:0,go:null,tr:0,sh:null},mvD=[],YX='YXZ';
/* one place where a thing can stand. bx, bz: where it belongs. dx, dz, r: where it is */
const mvNew=(d,bx,bz)=>({d,k:d[0],T:MVT[d[0]],zn:d[5],sh:d[6],s:d[7],c:d[8],g:d[9],sx:d[10]||1,by:d[2],y:d[2],bx,bz,dx:0,dz:0,x:bx,z:bz,r:d[4],hr:d[4],rx:0,rz:0,seen:0,h:9,v:0,on:1,lt:0,L:new Float32Array(9),X:new T.Matrix4(),dirty:1,vis:0,alt:0,a:0});
function mvInit(J){const n={};/* gumballs and cans, still inside their machines */for(const u of J.spots.use||[]){if(u[0]=='gum')for(let k=0;k<4;k++)J.spots.mv.push(['gball',u[1],u[2],u[3],0,u[5],0,1,[0xe8604a,0x3fc0b0,0xf0c040,0xf088b0,0xf4f0ea][(k*2+u[7].g)%5],'use',1]);if(u[0]=='vend')for(let k=0;k<2;k++)J.spots.mv.push(['can',u[1],u[2],u[3],0,u[5],0,1,u[7].same?0xf0ede2:[0xd8503a,0x1f8f88][k],'use',1])}(J.spots.mv||[]).forEach((d,i)=>{if(!dynE['m_'+d[0]])return;const it=mvNew(d,d[1],d[3]);it.i=i;if(d[9]=='use')it.on=0;const lp=LP[it.zn];if(lp){it.p=Math.floor((d[1]-lp.o)*lp.s/lp.L);(MV.lp=MV.lp||{})[it.zn]=(MV.lp[it.zn]||[]).concat([it])}else MV.L.push(it);const c=lp?lp.k:1;for(const k of[it.k,it.T.alt,it.T.lod])if(k){const id=k+'|'+it.zn;n[id]=(n[id]||0)+c}});
 for(const id in n){const[k,zn]=id.split('|'),e=dynE['m_'+k],mt=dynMat();mt.defines.INSL=1;const m=thing('m_'+k,mt,n[id]);m.geometry=m.geometry.clone();m.geometry.boundingSphere=new T.Sphere(V3(0,0,0),1e4);for(const a of['iT','iS','iB','iC']){const q=new T.InstancedBufferAttribute(new Float32Array(n[id]*3),3);q.setUsage(T.DynamicDrawUsage);m.geometry.setAttribute(a,q)}m.count=0;m.matrixAutoUpdate=false;m.userData.z=zn;setQ(m,{...e,z:'dyn'});m.onBeforeRender=(f=>function(...a){f.apply(this,a);U.uPm.value=pMode(zn)})(m.onBeforeRender);G[zn].add(m);MV.by[id]=m;m.fl=0}
 for(const zn of new Set(Object.keys(n).map(i=>i.split('|')[1]))){const c=Object.keys(n).filter(i=>i.endsWith('|'+zn)).reduce((a,i)=>a+n[i],0),m=new T.InstancedMesh(shadowG,shadowM,c);m.count=0;m.frustumCulled=false;m.matrixAutoUpdate=false;m.renderOrder=1;m.onBeforeRender=()=>{U.uPm.value=pMode(zn)};G[zn].add(m);MV.by['sh|'+zn]=m}
 /* the food court repeats every 24 m: which chair stands one piece further on */
 const F=MV.L.filter(i=>i.zn=='food'),K=i=>Math.round(i.bz*10)+'|'+Math.round(i.hr*10),M=new Map(F.map(i=>[Math.round(i.bx*10)+'|'+K(i),i]));for(const i of F){i.nx=M.get(Math.round((i.bx+24)*10)+'|'+K(i));if(i.nx)i.nx.pv=i}
 movedFx.push((zn,dx)=>{if(zn!='food')return;const s=new Map(F.map(i=>[i,[i.dx,i.dz,i.r,i.seen,i.h,i.v,i.on]])),h=i=>[0,0,i.hr,0,9,0,1];for(const i of F){const f=dx<0?i.nx:i.pv;[i.dx,i.dz,i.r,i.seen,i.h,i.v,i.on]=f?s.get(f):h(i);i.dirty=1}});
 for(const i of MV.L)if(i.g&&i.g!='use'){const id=i.g+i.zn+(i.g=='bear'?'':i.sh);(MV.gr=MV.gr||{})[id]=(MV.gr[id]||[]).concat([i]);i.G=MV.gr[id];i.q=i.G.length-1}
 for(const k in MV.gr){const g=MV.gr[k];if(g[0].g=='tower'){MV.tw=g;g.n=4;g.forEach((b,i)=>b.on=i<4?1:0)}if(g[0].g=='train')MV.tn=(MV.tn||[]).concat([g])}
 for(const i of MV.L)if(i.k=='top'){i.rz=1.05;i.y=i.by+.055}}
/* offices never end, so theirs are made as you get to them and forgotten behind you */
const mvLp={};function mvFill(){const A=MV.act;A.length=0;const P=cam.position;for(const it of MV.L)if(G[it.zn].visible&&it.on){const D=Math.abs(it.x-P.x)+Math.abs(it.z-P.z);if(D<it.T.far*1.42)A.push(it)}
 for(const zn in MV.lp||{}){if(!G[zn].visible)continue;const q=LP[zn],n0=lpN(zn),S_=mvLp[zn]=mvLp[zn]||new Map();if(S_.n!==n0){S_.n=n0;for(const k of S_.keys())if((k>>10)<n0-1||(k>>10)>n0+q.k+1)S_.delete(k)}
  for(let k=0;k<q.k;k++){const n=n0+k,p=q.T(n);for(const b of MV.lp[zn])if(b.p==p){const id=n*1024+b.i%1024;let it=S_.get(id);if(!it){it=mvNew(b.d,b.bx,b.bz);S_.set(id,it)}const x=b.bx+(k-p)*q.L*q.s;if(x!=it.bx||it.x!=x+it.dx){it.bx=x;it.x=x+it.dx;it.dirty=1}if(Math.abs(it.x-P.x)<it.T.far*1.42)A.push(it)}}}}
const mvSet=it=>{it.x=it.bx+it.dx;it.z=it.bz+it.dz;const s=it.s;it.X.compose(_p.set(it.x,it.y,it.z),_q.setFromEuler(_e.set(it.rx,it.r,it.rz,YX)),_s.set(s*it.sx,s,s));_s.set(1,1,1);it.dirty=0};
const mvLit=it=>{const p=probe(it.x,it.y+.5,it.z,it.zn),L=it.L;L[0]=p.t.x;L[1]=p.t.y;L[2]=p.t.z;L[3]=p.s.x;L[4]=p.s.y;L[5]=p.s.z;L[6]=p.b.x;L[7]=p.b.y;L[8]=p.b.z;it.lt=1};
/* could any of it be on screen, here or in a mirror? */
const mvR=it=>(it.T.r+(it.T.w||0)*it.sx)*it.s*1.25+(it.T.c||it.T.s?.5:.12);
const mvOn=(it,x=it.x,z=it.z)=>{if(!G[it.zn].visible)return false;const o=G[it.zn].position;mS2.center.set(x+o.x,it.y+(it.T.c||it.T.s?.45:.15),z+o.z);mS2.radius=mvR(it);if(fr_.intersectsSphere(mS2))return true;return inMir(x,it.y,z)};
const mvGap=(it,x,z,r)=>{for(const o of MV.act)if(o!=it&&o.zn==it.zn&&Math.abs(o.y-it.y)<.9&&Math.hypot(o.x-x,o.z-z)<r+(o.T.r+(o.T.w||0)*.6)*.8)return false;return true};
const mvFree=(it,x,z,r)=>!blocked(x,z,it.y,r)&&Math.abs(floorAt(x,z,it.y+.2)-it.y)<.06&&Math.hypot(x-S.x,z-S.z)>r+.85&&mvGap(it,x,z,r)&&!mann.some(m=>m.zn==it.zn&&Math.abs(m.y-it.y)<1&&Math.hypot(m.x-x,m.z-z)<r+.45);
const mvFace=it=>Math.atan2(S.x-it.x,S.z-it.z);
/* toys: only in the store that you are standing in */
const TOY={teddy:1,ball:1,robot:1,block:1,top:1,jackC:1,rockh:1,trike:1,rideh:1,loco:1,wagon:1},toyOk=it=>!TOY[it.k]||!!(mvSh&&it.sh==mvSh.id);
const mvHome=it=>{it.dx=it.dz=0;it.r=it.hr;it.y=it.by;it.dirty=1;it.b=0};
/* it has just left your view */
function mvTurn(it){if(!toyOk(it))return;const T_=it.T,near=Math.hypot(it.x-S.x,it.z-S.z),g=it.g;it.v++;it.b=0;
 if(g=='tower'){/* somebody goes on building */if(it.q||MV.tw.some(b=>b.on&&!b.h))return;const n=MV.tw.n;MV.tw.n=n>=13?(R()<.5?2:13):n+1+(R()<.3?1:0);MV.tw.n=Math.min(13,MV.tw.n);MV.tw.forEach((b,i)=>{b.on=i<MV.tw.n?1:0;b.dx=(R()-.5)*.02;b.dz=(R()-.5)*.02;b.r=b.hr+(R()-.5)*.3;b.dirty=1});return}
 if(R()>T_.p*(near>18?.4:1)*(it.dx||it.dz?1.6:1))return;
 if(T_.c){/* a seat: turned to you, perhaps pulled out a little. or back in its place as if nothing had happened */
  if(it.v>1&&(it.dx||it.dz||it.r!=it.hr)&&R()<.38){if(!mvOn(it,it.bx,it.bz)&&mvFree(it,it.bx,it.bz,.05)||!it.dx&&!it.dz)mvHome(it);return}
  if(!it.dx&&!it.dz)for(let i=0;i<4;i++){const d=.14+R()*.36,a=it.hr+Math.PI+(R()-.5)*.9,x=it.bx+Math.sin(a)*d,z=it.bz+Math.cos(a)*d;if(mvFree(it,x,z,T_.r*.6)&&!mvOn(it,x,z)){it.dx=x-it.bx;it.dz=z-it.bz;break}}
  it.x=it.bx+it.dx;it.z=it.bz+it.dz;it.r=mvFace(it)+(R()-.5)*.24;it.dirty=1;return}
 if(T_.s){/* too big to turn around: a few inches, a few degrees */const k=it.dx||it.dz?0:1;if(!k){mvHome(it);return}const a=R()*6.283,d=.08+R()*.17,x=it.bx+Math.sin(a)*d,z=it.bz+Math.cos(a)*d;if(blocked(x,z,it.y,T_.r))return;it.dx=x-it.bx;it.dz=z-it.bz;const w=dSg(mvFace(it),it.hr);it.r=it.hr+Math.sign(w)*(.07+R()*.16);it.dirty=1;return}
 if(it.k=='teddy'){if(it.v>1&&R()<.12){mvHome(it);return}it.r=mvFace(it)+(R()-.5)*.16;it.dirty=1;return}
 if(it.k=='robot'){/* all of them take a step */if(it.q!=undefined&&it!=it.G[0])return;const G_=it.G;if(G_.some(b=>!b.h))return;const s=G_[0].st=(G_[0].st||0)+1;for(const b of G_){if(s>9){b.dx=b.dz=0;b.r=b.hr;b.dirty=1;continue}const x=b.x+Math.sin(b.r)*.24,z=b.z+Math.cos(b.r)*.24;if(mvIn(x,z)&&!blocked(x,z,b.y,.1)&&Math.hypot(x-S.x,z-S.z)>.8&&mvGap(b,x,z,.05)){b.dx=x-b.bx;b.dz=z-b.bz}b.x=b.bx+b.dx;b.z=b.bz+b.dz;b.r=b.r+Math.max(-.7,Math.min(.7,dSg(mvFace(b),b.r)));b.dirty=1}if(s>9)G_[0].st=0;return}
 if(it.g=='loose'){for(let i=0;i<8;i++){const x=it.bx+(R()-.5)*1.3,z=it.bz+(R()-.5)*1.1;if(mvFree(it,x,z,.1)&&!mvOn(it,x,z)){it.dx=x-it.bx;it.dz=z-it.bz;it.r=R()*6.283;it.dirty=1;break}}return}
 if(it.k=='ball'){for(let i=0;i<10;i++){const x=it.bx+(R()-.5)*2.2,z=it.bz+(R()-.5)*2.2;if(mvFree(it,x,z,.14)&&!mvOn(it,x,z)){it.dx=x-it.bx;it.dz=z-it.bz;it.dirty=1;it.a=1;break}}return}
 if(it.k=='jackC'){it.alt^=1;it.r=it.alt?mvFace(it):it.hr;it.dirty=1;return}
 if(it.k=='rockh'||it.k=='rideh'||it.k=='top')it.a=1;
 if(it.k=='rockh'||it.k=='trike'){it.r=mvFace(it)+(R()-.5)*.3;it.dirty=1}}
/* the ones that are still moving when you look back: it.a says that somebody has touched it, it.w how much of the movement is left */
function mvLive(it,dt,vis){const k=it.k;if(k=='loco'||k=='wagon')return;
 if(it.a&&vis){it.a=0;it.w=1;it.ph=R()*6;if(k=='ball'){const a=mvFace(it)+(R()-.5)*1.1,v=.55+R()*.5;it.vx=Math.sin(a)*v;it.vz=Math.cos(a)*v}}
 if(!it.w)return;if(calm){it.w=0;if(k=='top'){it.rz=1.05;it.y=it.by+.055}else{it.rx=it.rz=0}it.dirty=1;return}
 it.ph+=dt;if(k=='rockh'||k=='rideh'){it.w*=Math.exp(-dt*(k=='rideh'?.16:.2));it.rx=Math.sin(it.ph*(k=='rideh'?2.9:3.3))*.2*it.w*(k=='rideh'?.4:1);if(it.w<.03){it.w=0;it.rx=0}}
 else if(k=='top'){it.w-=dt/11;const f=Math.max(0,1-it.w);it.r+=dt*26*Math.max(0,it.w);const q=it.w<.3?(.3-it.w)/.3:0,l=.03+q*q*.9+f*.05;it.rx=Math.sin(it.ph*6.2)*l;it.rz=Math.cos(it.ph*6.2)*l;it.y=it.by+.05*q*q;if(it.w<=0){it.w=0;it.rx=0;it.rz=1.05;it.y=it.by+.055}}
 else if(k=='ball'){const v=Math.hypot(it.vx,it.vz),n=Math.max(0,v-dt*.16),u=v?n/v:0;it.vx*=u;it.vz*=u;if(n<.02){it.w=0;return}const x=it.x+it.vx*dt,z=it.z+it.vz*dt,g=it.sh&&GT.find(g=>g.id==it.sh),out=(a,b)=>g?gLoc(g,a,b)[0]<14.75:false,/* it does not roll out of the store */bx_=blocked(x,it.z,it.y-.1,.13)||out(x,it.z),bz_=blocked(it.x,z,it.y-.1,.13)||out(it.x,z);if(bx_)it.vx*=-.45;else it.dx+=it.vx*dt;if(bz_)it.vz*=-.45;else it.dz+=it.vz*dt;it.r=Math.atan2(it.vx,it.vz);it.rx+=n*dt/.12}
 it.dirty=1}
/* you skate around them. a ball rolls away */
function mvHit(it){const T_=it.T;if(it.g=='use'||US.on)return;if(Math.abs(it.y-S.y)>1||S.ride>=0)return;let x=it.x,z=it.z,R_=(T_.r*it.s)+.3;const dx=S.x-x,dz=S.z-z;if(Math.abs(dx)>2.6||Math.abs(dz)>2.6)return;if(T_.w){const c=Math.cos(it.r),s=-Math.sin(it.r),u=Math.max(-T_.w*it.sx,Math.min(T_.w*it.sx,dx*c+dz*s));x+=c*u;z+=s*u}
 if(it.k=='ball'){const d=Math.hypot(dx,dz);if(d<.42&&d>.01){const v=Math.max(.8,Math.hypot(S.hx,S.hz)*.9);it.vx=-dx/d*v;it.vz=-dz/d*v;it.w=1;it.ph=it.ph||0}return}
 if(it.k=='block'||it.k=='robot'||it.k=='top'||it.k=='loco'||it.k=='wagon'||it.k=='rideh'||it.y-S.y>.5)return;mBump({x,z},R_)}
/* a train on a small table. it slows down when you come near, and stands still when you bend over it */
function mvTrain(dt){for(const g of MV.tn||[]){const b=g[0],d=Math.hypot(S.x-b.bx,S.z-b.bz),near=d<26&&G[b.zn].visible;if(!near)continue;const v=calm||!toyOk(b)?0:.34*Math.max(0,Math.min(1,(d-1.5)/1.4));g.v=(g.v||0)+(v-(g.v||0))*Math.min(1,dt*2);g.u=(g.u||0)+g.v*dt;g.forEach((it,i)=>{const s=(g.u-(i?.105+.128*(i-1)+.02:0))/.455,a=-s,X=Math.cos(a)*.56,Z_=Math.sin(a)*.33,tx=Math.sin(a)*.56,tz=-Math.cos(a)*.33;it.dx=X;it.dz=Z_;it.r=Math.atan2(tx,tz);it.dirty=1})}}
/* where it may be put: in the hall itself, or inside the store that you are in. never behind a wall */
let mvSh=null;const mvShop=()=>{mvSh=null;if(zoneNow=='con'||zoneNow=='wind')for(const g of GT){if(Math.abs(S.y-g.y)>1)continue;const[a,b]=gLoc(g,S.x,S.z);if(a>14.2&&a<22&&Math.abs(b)<5.6)mvSh=g}};
const mvIn=(x,z)=>{if(zoneNow!='con'&&zoneNow!='wind')return true;if(mvSh){const[a,b]=gLoc(mvSh,x,z);return a>14.8&&a<21.4&&Math.abs(b)<5}if(zoneNow=='con')return Math.abs(x)<13.2&&z>-58&&z<58;wloc(x,z);return Math.abs(WX.u)<5.1};
/* in the toy store: the view you have just turned back to has a toy in it that was somewhere else. never furniture */
function mvBring(yaw,half,far=0){mvShop();if(!mvSh)return false;let b=null,bv=1e9;const wide=mvSh?1:0,ok=it=>it.zn==zoneNow&&toyOk(it)&&(it.k=='teddy'||it.k=='trike'||it.k=='rockh')&&Math.abs(it.y-S.y)<1.2&&it.h>.2&&!it.b&&!(wide&&it.sh!=mvSh.id)&&(it.by-Math.round(it.by/6)*6<.4);
 for(const it of MV.act){if(!ok(it))continue;const d=Math.hypot(it.x-S.x,it.z-S.z)+R()*9+(it==MV.last?30:0)+(it.k=='food'||it.k=='cafe'?0:-3);if(d<bv){bv=d;b=it}}
 if(!b)return false;const sy=b.y,ny=Math.round(S.y/6)*6;if(Math.abs(ny-S.y)>.3)return false;
 for(let i=0;i<22;i++){const n0=wide?1.7:3.2,n1=wide?4.4:zoneNow=='con'||zoneNow=='wind'||zoneNow=='office'?13:8,D=n0+R()*(n1-n0),a=yaw+(R()-.5)*2*half,x=S.x-Math.sin(a)*D,z=S.z-Math.cos(a)*D;b.y=ny;if(!mvIn(x,z)||mvOn(b,x,z)||!mvFree(b,x,z,b.T.r*b.s+.06)||!clearTo(x,S.y,z)){b.y=sy;continue}
  b.dx=x-b.bx;b.dz=z-b.bz;b.x=x;b.z=z;b.r=mvFace(b)+(R()<.8?0:Math.PI);b.b=1;b.bt=tt;b.seen=0;b.dirty=1;if(b.k=='rockh')b.a=1;MV.last=b;return true}
 b.y=sy;return false}
function mvStep(dt){if(!S)return;mvShop();const P=cam.position;mvFill();if(dt)mvTrain(dt);for(const id in MV.by)MV.by[id].count=0;let li=0;MV.t=(MV.t+1)%997;
 for(let q=0;q<MV.act.length;q++){const it=MV.act[q];if(it.dirty){mvSet(it);if(it.w===undefined||!it.w)it.lt=0}
  const d=Math.hypot(it.x-P.x,it.z-P.z,(it.y-P.y)*.6),vis=d<it.T.far&&mvOn(it);
  if(dt){if(vis){if(d<24)it.seen=1;it.h=0}else{it.h+=dt;if(it.seen&&it.h>.22){it.seen=0;mvTurn(it)}else if(it.b&&it.h>1&&(d>26||tt-it.bt>70)&&(!mvOn(it,it.bx,it.bz)))mvHome(it)}mvLive(it,dt,vis);mvHit(it);if(it.dirty)mvSet(it)}
  it.vis=vis;if(!vis)continue;if(!it.lt||(q+MV.t)%40==0&&li<16){if(it.lt)li++;mvLit(it)}
  const m=MV.by[(it.alt?it.T.alt:it.T.lod&&d>[5,9,15][Q.lvl]?it.T.lod:it.k)+'|'+it.zn],i=m.count++,g=m.geometry.attributes,L=it.L,c=it.c,hot=it.zn=='wind'||it.sh?1.12:1;m.setMatrixAt(i,it.X);g.iT.setXYZ(i,L[0]*hot,L[1]*hot,L[2]*hot);g.iS.setXYZ(i,L[3]*hot,L[4]*hot,L[5]*hot);g.iB.setXYZ(i,L[6],L[7],L[8]);g.iC.setXYZ(i,(c>>16)/255,(c>>8&255)/255,(c&255)/255);
  if(it.k!='loco'&&it.k!='wagon'&&it.k!='rideh'&&d<26&&it.y-Math.floor(it.y/6+.01)*6<.4){const h=MV.by['sh|'+it.zn],w=(it.T.r*2.1+.12)*it.s,l=(it.T.r+(it.T.w||0)*it.sx)*2.1*it.s+.12;h.setMatrixAt(h.count++,_m.compose(_p.set(it.x,(it.k=='ball'?it.y-.12*it.s:it.y)+.016,it.z),_q.setFromEuler(_e.set(0,it.r,0,YX)),_s.set(l,1,w)))}}
 _s.set(1,1,1);for(const id in MV.by){const m=MV.by[id];m.visible=m.count>0;if(!m.count)continue;m.instanceMatrix.needsUpdate=true;if(m.geometry.attributes.iT)for(const a of['iT','iS','iB','iC'])m.geometry.attributes[a].needsUpdate=true}}
