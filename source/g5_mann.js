/* ---------- the mannequins in the department store ---------- */
/* They only move while you are not looking. Every time one leaves your view it takes a new pose, turns, and shifts a little.
   And each time you turn back, one of them, never the same one twice running, is facing you and caught in the middle of a step towards you. */
const MP=[{},L_poses('hip'),{3:[-1.35,0,.1],4:[-.25,0,0],5:[.1,0,-.05],6:[-.5,0,0],2:[-.05,.1,0]},{3:[0,0,.05],5:[-.3,0,-1.6],6:[-.9,0,-.5],2:[0,.2,0]},
 /* pointing */{5:[-1.52,0,-.04],6:[-.04,0,0],2:[0,-.12,0],3:[.12,0,.05],4:[-.15,0,0]},
 /* hands over the face */{3:[-1.06,-0.3,-0.4],4:[-2.13,-0.05,-0.39],5:[-1.06,0.3,0.4],6:[-2.13,0.05,0.39],2:[.3,0,0],1:[.08,0,0]},
 /* leaning towards you */{1:[.42,0,0],2:[-.38,0,0],3:[-.36,0,.12],4:[-.3,0,0],5:[-.36,0,-.12],6:[-.3,0,0]},
 /* head on one side */{2:[.04,0,.4],1:[0,0,.05],3:[0,0,.06],5:[0,0,-.06]},
 /* head down */{1:[.26,0,0],2:[.62,0,0],3:[-.26,0,.05],5:[-.26,0,-.05]},
 /* both arms out */{3:[-1.42,0,.12],4:[-.12,0,0],5:[-1.42,0,-.12],6:[-.12,0,0],2:[-.08,0,0]},
 /* arms up */{3:[-2.6,0,.22],4:[-.3,0,0],5:[-2.6,0,-.22],6:[-.3,0,0],2:[-.28,0,0]},
 /* looking back over the shoulder */{0:[0,.25,0],1:[0,.35,0],2:[0,.85,0],3:[.1,0,.05],5:[-.15,0,-.05]}],NP=MP.length,mg=[];
/* walking towards you, caught mid-step: one foot forward, then the other. only the one that is coming uses these */
{const w=q=>{const f=[[-.52,0,.02],[.14,0,0],[.2,0,0]],b=[[.36,0,.02],[.38,0,0],[-.2,0,0]],[L,Rr]=q?[f,b]:[b,f],m=([a,c,d])=>[a,-c,-d];return{0:[.02,q?-.09:.09,0],1:[.1,q?.16:-.16,0],2:[-.09,q?-.07:.07,0],3:[q?.42:-.5,0,.07],4:[q?-.18:-.5,0,0],5:[q?-.5:.42,0,-.07],6:[q?-.5:-.18,0,0],7:L[0],8:L[1],9:L[2],10:m(Rr[0]),11:m(Rr[1]),12:m(Rr[2]),y:-.068}};MP.push(w(1),w(0))}
function L_poses(n){return{hip:{5:[.35,0,-.62],6:[-.9,.9,.9],0:[0,0,.05],1:[0,.1,-.05],2:[0,-.3,.05]}}[n]}
/* bodies: two bare ones, then dressed. each pose is worked out the first time it is needed */
const MB=['mann0','mann1','hoodie','dress','jacket','coat'],mGeo=(b,k)=>{const a=mg[b]=mg[b]||[];if(a[k])return a[k];if(b==2||b==4)hem(MB[b],b==2?.875:.86);if(b<2)feet(MB[b]);const o=L_.bake(MB[b],MP[k]),q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(o.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));q.setAttribute('pid',o.id);/* a walking one has stepped off its stand */if(k>=NP&&b<2){const I=o.i.array,A=o.id.array,x=[];for(let i=0;i<I.length;i+=3)if(A[I[i]]!=5&&A[I[i+1]]!=5&&A[I[i+2]]!=5)x.push(I[i],I[i+1],I[i+2]);q.setIndex(x)}else q.setIndex(o.i);return a[k]=q};
/* give a shirt a straight bottom edge: every triangle that crosses that height is cut in two along it */
const hemmed={},hem=(n,H)=>{if(hemmed[n])return;hemmed[n]=1;const g=L_.geo(n),A=g.attributes,I=g.index.array,V=[],key={},ix=[],get=i=>({p:[A.position.getX(i),A.position.getY(i),A.position.getZ(i)],n:[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],c:A.pid.array[i],s:[0,1,2,3].map(k=>A.skinIndex.getComponent(i,k)),w:[0,1,2,3].map(k=>A.skinWeight.getComponent(i,k))}),put=(v,id)=>{if(id!==undefined&&key[id]!==undefined)return key[id];V.push(v);if(id!==undefined)key[id]=V.length-1;return V.length-1},mid=(a,b)=>{const t=(H-a.p[1])/(b.p[1]-a.p[1]),m=(q,r)=>q.map((v,k)=>v+(r[k]-v)*t),q=t<.5?a:b;return{p:m(a.p,b.p),n:m(a.n,b.n),c:q.c,s:q.s,w:q.w}};
 for(let i=0;i<I.length;i+=3){const id=[I[i],I[i+1],I[i+2]],v=id.map(get),body=v.every(q=>Math.abs(q.p[0])<.215&&q.p[1]>.6&&q.p[1]<1.1&&(q.c==1||q.c==2||q.c==5));if(!body){ix.push(...v.map((q,k)=>put(q,id[k]+'o')));continue}const up=q=>({...q,c:q.c==5&&q.p[1]>.97?5:1}),dn=q=>({...q,c:2}),S_=v.map(q=>q.p[1]>=H),c=S_.filter(Boolean).length;if(c==3){ix.push(...v.map((q,k)=>put(up(q),id[k]+'u'+(q.c==5&&q.p[1]>.97?5:1))));continue}if(c==0){ix.push(...v.map((q,k)=>put(dn(q),id[k]+'d')));continue}
  /* the one corner on its own side comes first */const a=S_.indexOf(c==1),b=(a+1)%3,d=(a+2)%3,x=mid(v[a],v[b]),y=mid(v[a],v[d]),F=c==1?up:dn,E=c==1?dn:up;ix.push(put(F(v[a])),put(F(x)),put(F(y)),put(E(x)),put(E(v[b])),put(E(v[d])),put(E(x)),put(E(v[d])),put(E(y)))}
 const f=(k,z)=>new Float32Array(V.flatMap(v=>v[k]));g.setAttribute('position',new T.BufferAttribute(f('p'),3));g.setAttribute('normal',new T.BufferAttribute(f('n'),3));g.setAttribute('pid',new T.BufferAttribute(new Uint8Array(V.map(v=>v.c)),1));g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(V.flatMap(v=>v.s)),4));g.setAttribute('skinWeight',new T.BufferAttribute(f('w'),4));g.setIndex(ix)};
/* the bare ones were made to stand still: let their feet go with their own ankles, so that they can take a step */
const feet=n=>{if(hemmed[n])return;hemmed[n]=1;const A=L_.geo(n).attributes,J=A.skinIndex.array,P=A.position;for(let i=0;i<P.count;i++)if(P.getY(i)<.32&&A.pid.array[i]!=5)for(let k=0;k<4;k++)if(J[i*4+k]==0)J[i*4+k]=P.getX(i)>0?9:12};
const MWEAR={hollis:[0xd8cfc2,[0x7a2f34,0x3a4a5a,0xcfc2ae,0x2a2c34,0x8a6a4a,0x5a6a5a],[0x2a2c34,0x5a4a3e,0x8a8478]],weldon:[0xe2dcd2,[0xb5382c,0x24508a,0xe8b04a,0x2f7a58,0xc87a8a,0xf0ece2],[0x2c4a78,0x3a3e48,0x8a6a3a]]};
const mS=new T.Sphere(new T.Vector3(),1.12);let mi=0;
/* where they may not stand: escalators, doorways, and the way in. one test for each place */
const MAV={dept:(x,z)=>Math.abs(x)<3.2&&z<-70.2&&z>-90.4||Math.abs(x)<5&&z>-63};
/* true when no part of something standing there could be on screen */
const inMir=(x,y,z)=>{const P=cam.position;for(const m of mirOn)if(m){const n=m.n,d=(x-m.p.x)*n.x+(z-m.p.z)*n.z;if(d<0)continue;const X=x-2*d*n.x,Zz=z-2*d*n.z,f=(P.x-m.p.x)*n.x+(P.z-m.p.z)*n.z,t=f/(f+d),qx=P.x+(X-P.x)*t-m.p.x,qz=P.z+(Zz-P.z)*t-m.p.z;if(Math.abs(qx*n.z-qz*n.x)<m.w/2+.45*(1-t)+.02)return true}return false};
const unseen=(x,y,z,occ=1,zn='dept')=>{if(!G[zn].visible||!S)return true;if(inMir(x,y,z))return false;const P=cam.position;mS.center.set(x,y+.95,z);if(!fr_.intersectsSphere(mS))return true;if(!occ)return false;const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1,a=-dz/d*.5,b=dx/d*.5;for(const h of[.35,1.1,1.75])for(const e of[-1,0,1])if(los(P.x,P.y,P.z,x+a*e,y+h,z+b*e))return false;return true};
const mFree=(m,x,z,gap=2.3)=>{const B=Z[m.zn].b;if(x<B[0]+.5||x>B[2]-.5||z<B[1]+.5||z>B[3]-.5)return false;if(MAV[m.zn](x,z)||Math.hypot(x-S.x,z-S.z)<gap&&Math.abs(m.y-S.y)<2)return false;const f=floorAt(x,z,m.y+.2);if(Math.abs(f-m.y)>.06||blocked(x,z,m.y,.42))return false;for(const o of mann)if(o!=m&&o.zn==m.zn&&Math.abs(o.y-m.y)<1&&Math.hypot(o.x-x,o.z-z)<.95)return false;return true};
const mPut=m=>{m.n++;m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()},mPose=(m,k)=>{m.k=k;m.m.geometry=mGeo(m.b,k)};
/* an ordinary move: another pose, another spot near its own, turned any way but towards you */
function shuffle(m){mPose(m,(Math.min(m.k,NP-1)+1+(R()*(NP-1)|0))%NP);const away=Math.hypot(m.x-m.hx,m.z-m.hz)>6.5;
 for(let i=0;i<18;i++){const a=R()*6.283,r=away?R()*3:.7+R()*2.8,x=(away?m.hx:m.x)+Math.sin(a)*r,z=(away?m.hz:m.z)+Math.cos(a)*r;if(Math.hypot(x-m.hx,z-m.hz)<6.5&&mFree(m,x,z)&&unseen(x,m.y,z,1,m.zn)){m.x=x;m.z=z;break}}
 const q=Math.atan2(S.x-m.x,S.z-m.z);m.r=q+(R()<.5?1:-1)*(.95+R()*2.1);m.co=0;mPut(m)}
/* ---- the one that is coming ---- */
/* where it stands when you turn back: near to far, in metres, and never closer than stop */
const CM={near:3.8,far:9,stop:2.9,drop:17};let lastC=null,ay=0,ap=0,still=0,oy=0,op_=0,held=1,due=[],ox=0,oz=0;
const dAng=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b))),clearTo=(x,y,z)=>{const P=cam.position;return los(P.x,P.y,P.z,x,y+1.5,z)&&los(P.x,P.y,P.z,x,y+.9,z)};
/* pick a clear spot in the middle of what you were just looking at, then the nearest mannequin you cannot see, and set it walking at you */
function bring(yaw,half,far=0){for(let i=0;i<12;i++){const a=yaw+(R()-.5)*2*half,D=CM.near+R()*(R()+far*.5)*(CM.far-CM.near)*1.1,x=S.x-Math.sin(a)*D,z=S.z-Math.cos(a)*D;if(!unseen(x,S.y,z,0,zoneNow)||!clearTo(x,S.y,z))continue;let b=null,bv=1e9;for(const m of mann){if(m==lastC||m.co||m.zn!=zoneNow||Math.abs(m.y-S.y)>1)continue;const d=Math.hypot(m.x-x,m.z-z)+(m.cw===undefined?0:16*Math.exp((m.cw-tt)/25));if(d<bv&&unseen(m.x,m.y,m.z,1,m.zn)&&mFree(m,x,z,CM.stop)){bv=d;b=m}}if(!b)continue;b.x=x;b.z=z;b.co=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,NP+(R()*2|0));b.r=Math.atan2(S.x-x,S.z-z);mPut(b);return true}return false}
function mannStep(dt=0){if(!S||mode=='title')return;const n=mann.length;
 for(let i=0;i<n;i++){const m=mann[i],turn=i%6==mi;/* what stands behind a pillar is checked a few at a time */if(!G[m.zn].visible&&!m.seen)continue;if(unseen(m.x,m.y,m.z,0,m.zn)||m.hid){if(m.hid&&turn)m.hid=unseen(m.x,m.y,m.z,1,m.zn);if(m.seen&&unseen(m.x,m.y,m.z,1,m.zn)){m.seen=0;shuffle(m)}}else{m.seen=1;if(turn)m.hid=unseen(m.x,m.y,m.z,1,m.zn)}}mi=(mi+1)%6;if(!dt)return;
 /* ay, ap: where you were looking. once that has left the view, somebody there starts walking */
 const w=(dAng(S.yaw,oy)+Math.abs(S.pitch-op_))/dt,jump=Math.hypot(S.x-ox,S.z-oz)>3;oy=S.yaw;op_=S.pitch;ox=S.x;oz=S.z;const vh=cam.fov*Math.PI/360,hh=Math.atan(Math.tan(vh)*cam.aspect),gone=dAng(S.yaw,ay)>hh||Math.abs(S.pitch-ap)>vh+.12;still=w<.5?still+dt:0;
 if(jump||!MAV[zoneNow]){ay=S.yaw;ap=S.pitch;held=1;due.length=0}else if(gone){if(held&&!due.some(d=>dAng(d.y,ay)<.5))due.push({y:ay,t:0});if(due.length>2)due.shift();ay=S.yaw;ap=S.pitch;held=w<1.1}else if(still>.2){ay=S.yaw;ap=S.pitch;held=1}
 /* one for each view you left, unless one is already waiting there */
 for(let i=due.length-1;i>=0;i--){const d=due[i];d.t+=dt;const k=Math.min(1,d.t/.8);if(d.t>3||d.t>.15&&dAng(S.yaw,d.y)<.15&&Math.abs(S.pitch-ap)<.15||mann.some(m=>m.co&&!m.seen&&dAng(Math.atan2(S.x-m.x,S.z-m.z),d.y)<1.7)||bring(d.y,Math.min(.4,hh*(.55+.25*k)),k))due.splice(i,1)}
 /* still out of sight: keep it turned to you, and let it go if you have moved on */
 for(const m of mann)if(!m.co&&!m.seen&&m.zn==zoneNow&&R()<.03&&Math.hypot(m.x-m.hx,m.z-m.hz)>6.5&&unseen(m.x,m.y,m.z,1,m.zn))shuffle(m);/* and the last ones wander back to their own departments */
 for(const m of mann)if(m.co&&!m.seen&&unseen(m.x,m.y,m.z,1,m.zn)){const D=Math.hypot(m.x-S.x,m.z-S.z);if(m.zn!=zoneNow||Math.abs(m.y-S.y)>1||D>CM.drop||D<2)shuffle(m);else{const r=Math.atan2(S.x-m.x,S.z-m.z);if(dAng(r,m.r)>.05){m.r=r;m.m.rotation.y=r;m.m.updateMatrixWorld()}}}}
/* skating into one turns you aside instead of stopping you dead */
function mBump(m){const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d>=.62||d<.01)return;bump(m.x,m.z,.62);const nx=dx/d,nz=dz/d,v=S.hx*nx+S.hz*nz;if(v<0){const t=S.hx*-nz+S.hz*nx>=0?1:-1,k=Math.min(2.2,-v);S.hx+=-v*nx-nz*t*k*.5;S.hz+=-v*nz+nx*t*k*.5}}
