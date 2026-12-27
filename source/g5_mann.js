/* ---------- the mannequins in the department store ---------- */
/* They only move while you are not looking. Every time one leaves your view it takes a new pose, turns, and shifts a little.
   A few on your floor do more than that: they come after you, and stop when they are close. */
const MP=[{},L_poses('hip'),{3:[-1.35,0,.1],4:[-.25,0,0],5:[.1,0,-.05],6:[-.5,0,0],2:[-.05,.1,0]},{3:[0,0,.05],5:[-.3,0,-1.6],6:[-.9,0,-.5],2:[0,.2,0]},
 /* pointing */{5:[-1.52,0,-.04],6:[-.04,0,0],2:[0,-.12,0],3:[.12,0,.05],4:[-.15,0,0]},
 /* hands over the face */{3:[-1.06,-0.3,-0.4],4:[-2.13,-0.05,-0.39],5:[-1.06,0.3,0.4],6:[-2.13,0.05,0.39],2:[.3,0,0],1:[.08,0,0]},
 /* leaning towards you */{1:[.42,0,0],2:[-.38,0,0],3:[-.36,0,.12],4:[-.3,0,0],5:[-.36,0,-.12],6:[-.3,0,0]},
 /* head on one side */{2:[.04,0,.4],1:[0,0,.05],3:[0,0,.06],5:[0,0,-.06]},
 /* head down */{1:[.26,0,0],2:[.62,0,0],3:[-.26,0,.05],5:[-.26,0,-.05]},
 /* both arms out */{3:[-1.42,0,.12],4:[-.12,0,0],5:[-1.42,0,-.12],6:[-.12,0,0],2:[-.08,0,0]},
 /* arms up */{3:[-2.6,0,.22],4:[-.3,0,0],5:[-2.6,0,-.22],6:[-.3,0,0],2:[-.28,0,0]},
 /* looking back over the shoulder */{0:[0,.25,0],1:[0,.35,0],2:[0,.85,0],3:[.1,0,.05],5:[-.15,0,-.05]}],mg=[];
function L_poses(n){return{hip:{5:[.35,0,-.62],6:[-.9,.9,.9],0:[0,0,.05],1:[0,.1,-.05],2:[0,-.3,.05]}}[n]}
/* bodies: two bare ones, then dressed. each pose is worked out the first time it is needed */
const MB=['mann0','mann1','hoodie','dress','jacket','coat'],mGeo=(b,k)=>{const a=mg[b]=mg[b]||[];if(a[k])return a[k];if(b==2||b==4)hem(MB[b],b==2?.875:.86);const o=L_.bake(MB[b],MP[k]),q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(o.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));q.setAttribute('pid',o.id);q.setIndex(o.i);return a[k]=q};
/* give a shirt a straight bottom edge: every triangle that crosses that height is cut in two along it */
const hemmed={},hem=(n,H)=>{if(hemmed[n])return;hemmed[n]=1;const g=L_.geo(n),A=g.attributes,I=g.index.array,V=[],key={},ix=[],get=i=>({p:[A.position.getX(i),A.position.getY(i),A.position.getZ(i)],n:[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],c:A.pid.array[i],s:[0,1,2,3].map(k=>A.skinIndex.getComponent(i,k)),w:[0,1,2,3].map(k=>A.skinWeight.getComponent(i,k))}),put=(v,id)=>{if(id!==undefined&&key[id]!==undefined)return key[id];V.push(v);if(id!==undefined)key[id]=V.length-1;return V.length-1},mid=(a,b)=>{const t=(H-a.p[1])/(b.p[1]-a.p[1]),m=(q,r)=>q.map((v,k)=>v+(r[k]-v)*t),q=t<.5?a:b;return{p:m(a.p,b.p),n:m(a.n,b.n),c:q.c,s:q.s,w:q.w}};
 for(let i=0;i<I.length;i+=3){const id=[I[i],I[i+1],I[i+2]],v=id.map(get),body=v.every(q=>Math.abs(q.p[0])<.215&&q.p[1]>.6&&q.p[1]<1.1&&(q.c==1||q.c==2||q.c==5));if(!body){ix.push(...v.map((q,k)=>put(q,id[k]+'o')));continue}const up=q=>({...q,c:q.c==5&&q.p[1]>.97?5:1}),dn=q=>({...q,c:2}),S_=v.map(q=>q.p[1]>=H),c=S_.filter(Boolean).length;if(c==3){ix.push(...v.map((q,k)=>put(up(q),id[k]+'u'+(q.c==5&&q.p[1]>.97?5:1))));continue}if(c==0){ix.push(...v.map((q,k)=>put(dn(q),id[k]+'d')));continue}
  /* the one corner on its own side comes first */const a=S_.indexOf(c==1),b=(a+1)%3,d=(a+2)%3,x=mid(v[a],v[b]),y=mid(v[a],v[d]),F=c==1?up:dn,E=c==1?dn:up;ix.push(put(F(v[a])),put(F(x)),put(F(y)),put(E(x)),put(E(v[b])),put(E(v[d])),put(E(x)),put(E(v[d])),put(E(y)))}
 const f=(k,z)=>new Float32Array(V.flatMap(v=>v[k]));g.setAttribute('position',new T.BufferAttribute(f('p'),3));g.setAttribute('normal',new T.BufferAttribute(f('n'),3));g.setAttribute('pid',new T.BufferAttribute(new Uint8Array(V.map(v=>v.c)),1));g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(V.flatMap(v=>v.s)),4));g.setAttribute('skinWeight',new T.BufferAttribute(f('w'),4));g.setIndex(ix)};
const MWEAR={hollis:[0xd8cfc2,[0x7a2f34,0x3a4a5a,0xcfc2ae,0x2a2c34,0x8a6a4a,0x5a6a5a],[0x2a2c34,0x5a4a3e,0x8a8478]],weldon:[0xe2dcd2,[0xb5382c,0x24508a,0xe8b04a,0x2f7a58,0xc87a8a,0xf0ece2],[0x2c4a78,0x3a3e48,0x8a6a3a]]};
const mS=new T.Sphere(new T.Vector3(),1.12);let mi=0;
/* where they may not stand: escalators, doorways, and the way in. one test for each place */
const MAV={dept:(x,z)=>Math.abs(x)<3.2&&z<-70.2&&z>-90.4||Math.abs(x)<5&&z>-63};
/* once you have left they line up inside the way in */
const MDOOR={dept:[[-3.4,-63.5],[-1.2,-63.35],[1.1,-63.5],[3.3,-63.4]]};
const mZone=()=>{for(const z in MAV)if(z==zoneNow)return z;for(const z in MAV)if(G[z].visible)return z;return''};
/* true when no part of something standing there could be on screen */
const unseen=(x,y,z,occ=1,zn='dept')=>{if(!G[zn].visible||!S)return true;const P=cam.position;mS.center.set(x,y+.95,z);if(!fr_.intersectsSphere(mS))return true;if(!occ)return false;const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1,a=-dz/d*.5,b=dx/d*.5;for(const h of[.35,1.1,1.75])for(const e of[-1,0,1])if(los(P.x,P.y,P.z,x+a*e,y+h,z+b*e))return false;return true};
const mFree=(m,x,z,gap=2.3)=>{const B=Z[m.zn].b;if(x<B[0]+.5||x>B[2]-.5||z<B[1]+.5||z>B[3]-.5)return false;if(MAV[m.zn](x,z)||Math.hypot(x-S.x,z-S.z)<gap&&Math.abs(m.y-S.y)<2)return false;const f=floorAt(x,z,m.y+.2);if(Math.abs(f-m.y)>.06||blocked(x,z,m.y,.42))return false;for(const o of mann)if(o!=m&&o.zn==m.zn&&Math.abs(o.y-m.y)<1&&Math.hypot(o.x-x,o.z-z)<.95)return false;return true};
const mPut=m=>{m.n++;m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()},mPose=(m,k)=>{m.k=k;m.m.geometry=mGeo(m.b,k)};
function shuffle(m){mPose(m,(m.k+1+(R()*(MP.length-1)|0))%MP.length);const near=Math.abs(m.y-S.y)<2,q=Math.atan2(S.x-m.x,S.z-m.z);
 for(let i=0;i<16;i++){const a=near&&R()<.6?q+(R()-.5)*1.2:R()*6.283,r=.7+R()*2.8,x=m.x+Math.sin(a)*r,z=m.z+Math.cos(a)*r;if(Math.hypot(x-m.hx,z-m.hz)<8.5&&mFree(m,x,z)&&unseen(x,m.y,z,1,m.zn)){m.x=x;m.z=z;break}}
 m.r=near&&R()<.7?Math.atan2(S.x-m.x,S.z-m.z)+(R()-.5)*.3:R()*6.283;mPut(m)}
/* ---- the ones that come after you ---- */
/* how close each may get: one right behind you, the others further back */
const CH={n:4,stop:[1.45,2.5,3.3,4.3],hop:[1.7,3.4],wait:[1.1,2.4],cell:.8},chase=[];let cKey='',cG=null,cAt=-1e9;
/* open floor of this storey, cut into squares */
function cGrid(zn,y){const b=Z[zn].b,c=CH.cell,w=Math.ceil((b[2]-b[0])/c),h=Math.ceil((b[3]-b[1])/c),ok=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=b[0]+(i+.5)*c,z=b[1]+(j+.5)*c;ok[j*w+i]=!MAV[zn](x,z)&&Math.abs(floorAt(x,z,y+.2)-y)<.06&&!blocked(x,z,y,.36)?1:0}return{b,c,w,h,ok,d:new Int16Array(w*h),q:new Int32Array(w*h)}}
/* steps from every square to where you are (or to the nearest way in, if you have left) */
function cFlow(){const g=cG,{b,c,w,h,ok,d,q}=g;d.fill(-1);const pi=Math.max(0,Math.min(w-1,Math.floor((S.x-b[0])/c))),pj=Math.max(0,Math.min(h-1,Math.floor((S.z-b[1])/c)));let s=-1,bd=1e9;for(let j=Math.max(0,pj-5);j<Math.min(h,pj+6);j++)for(let i=Math.max(0,pi-5);i<Math.min(w,pi+6);i++)if(ok[j*w+i]){const e=(i-pi)**2+(j-pj)**2;if(e<bd){bd=e;s=j*w+i}}if(s<0)return false;let a=0,n=0;q[n++]=s;d[s]=0;while(a<n){const p=q[a++],i=p%w,v=d[p]+1;for(const t of[i?p-1:-1,i<w-1?p+1:-1,p-w,p+w])if(t>=0&&t<w*h&&ok[t]&&d[t]<0){d[t]=v;q[n++]=t}}return true}
function cPick(zn,y){chase.length=0;cG=cGrid(zn,y);cAt=-1e9;const L=mann.filter(m=>m.zn==zn&&Math.abs(m.y-y)<1).map(m=>[Math.hypot(m.x-S.x,m.z-S.z)+R()*9+(Math.hypot(m.x-S.x,m.z-S.z)<5?20:0),m]).sort((a,b)=>a[0]-b[0]);for(const[,m]of L.slice(0,CH.n)){m.t=R()*2;chase.push(m)}}
/* one unseen move: along the clear way, never onto a spot you could see, and always facing you after it */
const cGap=(m,x,z)=>{const D=Math.hypot(x-S.x,z-S.z);let c=0;for(const o of chase)if(o!=m&&Math.hypot(o.x-S.x,o.z-S.z)<D+.9)c++;return D>=CH.stop[c]},cOK=(m,x,z)=>cGap(m,x,z)&&mFree(m,x,z,1.4)&&unseen(x,m.y,z,1,m.zn);
function advance(m){if(tt-cAt>.35){if(!cFlow())return;cAt=tt}const g=cG,{b,c,w,d}=g,i0=Math.floor((m.x-b[0])/c),j0=Math.floor((m.z-b[1])/c),D0=Math.hypot(m.x-S.x,m.z-S.z);let went=0;
 if(zoneNow!=m.zn&&D0<30)for(const[x,z]of MDOOR[m.zn]||[]){if(m.at==x){went=1;break}if(Math.hypot(x-m.x,z-m.z)<7&&mFree(m,x,z)&&unseen(x,m.y,z,1,m.zn)){m.x=x;m.z=z;went=1;m.at=x;break}}else m.at=null;
 if(!went&&D0>CH.stop[0]+.35){let p=-1,bv=1e9;for(let j=Math.max(0,j0-1);j<=j0+1;j++)for(let i=Math.max(0,i0-1);i<=i0+1;i++)if(i<w&&j<g.h&&d[j*w+i]>=0&&d[j*w+i]<bv){bv=d[j*w+i];p=j*w+i}if(p>=0){const L=[],n=Math.ceil((CH.hop[0]+R()*(CH.hop[1]-CH.hop[0]))/c)+1,at=u=>[b[0]+(u%w+.5)*c,b[1]+((u/w|0)+.5)*c];let o=[m.x,m.z];const add=u=>{const q=at(u);L.push([(o[0]+q[0])/2,(o[1]+q[1])/2],q);o=q};add(p);for(let k=0;k<n&&d[p]>0;k++){let t=p;const i=p%w,dg=[i?p-1:-1,i<w-1?p+1:-1,p-w,p+w,i?p-w-1:-1,i<w-1?p-w+1:-1,i?p+w-1:-1,i<w-1?p+w+1:-1];for(const u of dg)if(u>=0&&u<d.length&&d[u]>=0&&d[u]<d[t])t=u;if(t==p)break;p=t;add(p)}
   for(const q of L.reverse()){const x=q[0]+(R()-.5)*.2,z=q[1]+(R()-.5)*.2;if(Math.hypot(x-S.x,z-S.z)<D0-.25&&cOK(m,x,z)){m.x=x;m.z=z;went=1;break}}}
  /* the way is in your view: come round behind you instead */
  if(!went&&D0<6.5)for(let k=0;k<14;k++){const a=S.yaw+(R()-.5)*2.4,r=1.5+R()*2.6,x=S.x+Math.sin(a)*r,z=S.z+Math.cos(a)*r;if(r<D0-.2&&Math.hypot(x-m.x,z-m.z)<4.6&&cOK(m,x,z)){m.x=x;m.z=z;break}}}
 const D=Math.hypot(m.x-S.x,m.z-S.z),set=D<3.2?[6,9,7,5]:D<9?[6,4,7,9,8]:[0,2,4,7,11];let k=set[R()*set.length|0];if(k==m.k)k=set[(set.indexOf(k)+1)%set.length];mPose(m,k);m.r=Math.atan2(S.x-m.x,S.z-m.z)+(k==11?-.5:0);mPut(m)}
function mannStep(dt=0){if(!S||mode=='title')return;const zn=mZone(),y=S.y>3.4?6:0,key=zn&&zn==zoneNow?zn+y:cKey;if(key!=cKey){cKey=key;if(key)cPick(zn,y)}
 const n=mann.length;for(let i=0;i<n;i++){const m=mann[i],turn=i%6==mi,ch=chase.includes(m);/* what stands behind a pillar is checked a few at a time */if(!G[m.zn].visible&&!m.seen&&!(ch&&Math.hypot(m.x-S.x,m.z-S.z)<48))continue;if(unseen(m.x,m.y,m.z,0,m.zn)||m.hid){if(m.hid&&turn)m.hid=unseen(m.x,m.y,m.z,1,m.zn);if(m.seen&&unseen(m.x,m.y,m.z,1,m.zn)){m.seen=0;if(ch){advance(m);m.t=CH.wait[0]+R()*(CH.wait[1]-CH.wait[0])}else shuffle(m)}else if(ch&&!m.seen&&dt&&(m.t-=dt)<0){m.t=CH.wait[0]+R()*(CH.wait[1]-CH.wait[0]);if(unseen(m.x,m.y,m.z,1,m.zn)&&Math.abs(m.y-S.y)<2.5&&Math.hypot(m.x-S.x,m.z-S.z)>CH.stop[0]+.3)advance(m)}}else{m.seen=1;if(turn)m.hid=unseen(m.x,m.y,m.z,1,m.zn)}}mi=(mi+1)%6}
/* skating into one turns you aside instead of stopping you dead */
function mBump(m){const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d>=.62||d<.01)return;bump(m.x,m.z,.62);const nx=dx/d,nz=dz/d,v=S.hx*nx+S.hz*nz;if(v<0){const t=S.hx*-nz+S.hz*nx>=0?1:-1,k=Math.min(2.2,-v);S.hx+=-v*nx-nz*t*k*.5;S.hz+=-v*nz+nx*t*k*.5}}
