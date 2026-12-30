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
 /* looking back over the shoulder */{0:[0,.25,0],1:[0,.35,0],2:[0,.85,0],3:[.1,0,.05],5:[-.15,0,-.05]}],NS=MP.length,mg={};
/* standing at the glass: both hands on it, or only the face */
const GLS=MP.length;MP.push({1:[.06,0,0],2:[.06,0,0],3:[-1.0,.1,.16],4:[-1.35,-.25,.1],5:[-1.06,-.1,-.16],6:[-1.28,.25,-.1]},{1:[.10,0,0],2:[.10,.0,.16],3:[.05,0,.03],5:[.05,0,-.03]});const NP=MP.length;
/* walking towards you, caught mid-step: one foot forward, then the other. only the one that is coming uses these */
{const w=q=>{const f=[[-.52,0,.02],[.14,0,0],[.2,0,0]],b=[[.36,0,.02],[.38,0,0],[-.2,0,0]],[L,Rr]=q?[f,b]:[b,f],m=([a,c,d])=>[a,-c,-d];return{0:[.02,q?-.09:.09,0],1:[.1,q?.16:-.16,0],2:[-.09,q?-.07:.07,0],3:[q?.42:-.5,0,.07],4:[q?-.18:-.5,0,0],5:[q?-.5:.42,0,-.07],6:[q?-.5:-.18,0,0],7:L[0],8:L[1],9:L[2],10:m(Rr[0]),11:m(Rr[1]),12:m(Rr[2]),y:-.068}};MP.push(w(1),w(0));
 /* arms out for you, head to one side; and bent low */MP.push({...w(1),1:[.16,.05,0],2:[-.12,0,.34],3:[-1.28,-.1,.02],4:[-.32,0,0],5:[-1.12,.1,-.02],6:[-.5,0,0]},{...w(0),0:[.12,.05,0],1:[.5,-.1,0],2:[-.62,.05,.12],3:[.12,0,.16],4:[-.5,0,0],5:[.02,0,-.16],6:[-.62,0,0]})}
function L_poses(n){return{hip:{5:[.35,0,-.62],6:[-.9,.9,.9],0:[0,0,.05],1:[0,.1,-.05],2:[0,-.3,.05]}}[n]}
/* bodies: a bare one, five dressed ones and two under dust sheets. each pose is worked out the first time it is needed, at three levels of detail */
const MB=['mann0','mann1','hoodie','dress','jacket','coat','sheet','sheet2'],mIx={};
/* pieces that can be missing: 1 head, 2 left arm, 4 right arm, 8 left hand, 16 right hand. a piece that is gone shows the socket it plugs into */
const mGone=(q,mi)=>q>0?(q==1?mi&1:q==2?mi&2:q==3?mi&4:q==4?mi&10:mi&20):q<0?!(mi&(1<<(-q-1))):0;
const mGeo=(b,k,l=0,mi=0)=>{const id=b+'|'+k+'|'+l+'|'+mi;if(mg[id])return mg[id];const n=MB[b]+(l?'_'+l:''),at=b+'|'+k+'|'+l+'|0';let q;
 if(mi)q=mGeo(b,k,l,0);else{q=new T.BufferGeometry();let p=MP[k];if(b>5){const h=p[2]||[0,0,0];p=k>=NP?{...p,0:[0,0,0],1:[0,0,0],2:[h[0]*.7,h[1]*.7,h[2]+.12],3:0,4:0,5:0,6:0,y:0}:{2:h.map(v=>v*.7)}}else if(k>=NP)p={...p,y:p.y-.0115};const o=L_.bake(n,p),g=L_.geo(n).attributes;if(k>=NP){/* the lower foot rests on the floor */let y=9;for(let i=1;i<o.p.length;i+=3)if(g.pid.array[(i-1)/3]!=6&&o.p[i]<y)y=o.p[i];for(let i=1;i<o.p.length;i+=3)o.p[i]-=y-.002}q.setAttribute('position',new T.Float32BufferAttribute(o.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(o.n,3));q.setAttribute('pid',g.pid);q.setAttribute('uv',g.uv);q.setAttribute('u2',g.u2)}
 /* a walking one has stepped off its stand */const w=k>=NP?1:0,ii=b+'|'+l+'|'+mi+'|'+w;if(!mIx[ii]){const g=L_.geo(n),I=g.index.array,A=g.attributes.pid.array,Q_=g.part,x=[];for(let i=0;i<I.length;i+=3){const v=I[i];if(w&&A[v]==6||mGone(Q_[v],mi))continue;x.push(v,I[i+1],I[i+2])}mIx[ii]=new T.BufferAttribute(new Uint16Array(x),1)}
 if(mi){const g=new T.BufferGeometry();for(const e in q.attributes)g.setAttribute(e,q.attributes[e]);q=g}q.setIndex(mIx[ii]);q.boundingSphere=new T.Sphere(V3(0,.95,0),1.35);return mg[id]=q};
/* what they wear. colours: skin, top, bottom, ribs or shirt, shoes, belt or tie, stand, metal and laces. cloth: pattern, repeat in metres, weave, strength, for top, bottom and belt */
const PT={plain:0,tartan:1,stripe:2,dot:3,pin:4,tweed:5,floral:6,denim:7},wear=(b,top,bot,rib,shoe,acc,met,f={})=>({b,pal:[0xe6ded0,top,bot,rib,shoe,acc,0x8f9294,met],...f});
const KN=1,DN=[7,.004,0,1];
const OUT={
 casual:[wear(2,0x24344e,0x3c5474,0x24344e,0xd8d4c8,0,0xf2efe6,{bt:DN}),wear(3,0xe8dcc2,0x8a2a2c,0xe8dcc2,0x3a2418,0,0xb8a060,{tp:[0,1,KN,1],bt:[1,.15,0,1],c2:[0,0x14281e]}),wear(2,0x7a2a30,0x23262c,0x7a2a30,0x1c1c1e,0,0xf2efe6,{bt:DN}),wear(3,0x9a4a28,0x4a3c30,0x9a4a28,0x24180f,0,0xb8a060,{tp:[0,1,KN,1],bt:[5,.02,0,1],c2:[0,0x8a7a62]}),wear(2,0x8a8c8e,0x54708e,0x8a8c8e,0x8a2024,0,0xf2efe6,{bt:DN}),wear(3,0x2a4a48,0xb89a68,0x2a4a48,0x3a2418,0,0xb8a060,{tp:[0,1,KN,1],bt:[1,.11,0,1],c2:[0,0x4a2a20]})],
 ladies:[wear(1,0x1f2f4a,0,0,0x16120f,0x5a3420,0xc8b070,{tp:[6,.085,0,1],c2:[0xd8a0a8]}),wear(5,0xb08a58,0x7a2a2c,0,0x2a1c12,0x8a6438,0xc8b070,{tp:[0,1,2,1],bt:[1,.09,0,1],c2:[0,0xe0d4b8]}),wear(3,0xc88a92,0x3a3c42,0xc88a92,0x1c1816,0,0xb8a060,{tp:[0,1,KN,1],bt:[4,.03,0,1],c2:[0,0x9a9a9c]}),wear(1,0x9a2028,0,0,0x1a1210,0x1a1210,0xc8b070,{tp:[3,.045,0,1],c2:[0xf0e8d8]}),wear(5,0x1e1e22,0xb8b0a4,0,0x141212,0x1e1e22,0xb0b0b0,{tp:[0,1,2,1]}),wear(1,0xc89a3a,0,0,0x3a2418,0x3a2418,0xc8b070,{tp:[6,.07,0,1],c2:[0xf4ead0]})],
 mens:[wear(4,0x23304a,0x6a6862,0xeceae2,0x2c1a10,0x8a2028,0xc0a860,{tp:[0,1,2,1],ac:[2,.028,1,1],c2:[0,0,0xd8c8a0]}),wear(4,0x7a6448,0x3c3026,0xdce4ec,0x3a2214,0x2f4a3a,0xc0a860,{tp:[5,.022,2,1],c2:[0x3e2e20,0,0]}),wear(4,0x34363a,0x34363a,0xe8e4dc,0x141212,0x24406a,0xb8b8b8,{tp:[4,.026,2,1],bt:[4,.026,2,1],ac:[3,.022,1,1],c2:[0x8a8c90,0x8a8c90,0xd8d4c8]}),wear(2,0x4a5a3a,0x3c5474,0x4a5a3a,0x4a3020,0,0xe8e2d2,{bt:DN}),wear(4,0x5a1f28,0x1c1c20,0xeceae2,0x141212,0xb08a38,0xc0a860,{tp:[0,1,2,1],ac:[2,.02,1,1],c2:[0,0,0x3a1a18]})],
 denim:[wear(2,0xd8d2c4,0x34506e,0xd8d2c4,0x8a5a34,0,0xf2efe6,{bt:DN}),wear(2,0x1c2a3a,0x6a8098,0x1c2a3a,0xe4e0d6,0,0xf2efe6,{bt:DN}),wear(2,0xb07a2a,0x26323e,0xb07a2a,0x1c1a18,0,0xf2efe6,{bt:DN})],
 coats:[wear(5,0xb8905c,0x24344a,0,0x2a1c12,0x8a6438,0xc8b070,{tp:[0,1,2,1],bt:[2,.03,0,1],c2:[0,0xd8d0c0]}),wear(5,0x7a1c22,0xe0d8c8,0,0x141212,0x5a1418,0xb0b0b0,{tp:[0,1,2,1]}),wear(5,0x5a5c60,0x8a2a2c,0,0x1c1816,0x4a4c50,0xb0b0b0,{tp:[5,.026,2,1],bt:[1,.09,0,1],c2:[0x26282c,0x1c241e]}),wear(4,0x3e4a3a,0x5a4c38,0xe4dcc8,0x3a2214,0x7a4a20,0xc0a860,{tp:[1,.12,2,1],ac:[0,1,0,1],c2:[0x2a2018,0,0]})],
 night:[wear(1,0xe4e6ea,0,0,0xd8d4cc,0xc8d0da,0xd8d8d8,{tp:[0,1,0,1]}),wear(1,0xc8d6e4,0,0,0xd8d4cc,0xf0ece4,0xd8d8d8,{tp:[2,.04,0,.5],c2:[0xf4f4f2]}),wear(1,0xecd8d4,0,0,0xd8d4cc,0xf4ece6,0xd8d8d8,{tp:[6,.06,0,.6],c2:[0xb87a80]})],
 bridal:[wear(1,0xf4f0e8,0,0,0xf0ece4,0xe8e0d0,0xd8c48a),wear(4,0x141416,0x141416,0xf2efe8,0x0c0c0e,0x141416,0xc8c8c8,{tp:[0,1,2,1]}),wear(1,0xf0e6d6,0,0,0xf0ece4,0xd8c8a8,0xd8c48a,{tp:[6,.05,0,.22],c2:[0xffffff]})]};
const bareM=c=>({b:0,pal:[c,0,0,0,0,0,0x7a7c7e,0x7a7c7e]}),shM=b=>({b,pal:[0xc8c0b0,0xded9cc,0,0,0,0,0x7a7c7e,0]});
const mannMat=(o,wr=.3,skin=0)=>{const pal=o.pal.slice();if(skin)pal[0]=skin;const m=dynMat({pal}),u=m.uniforms,v=(a,d)=>new T.Vector4(...(a||d)),c=(o.c2||[]).map(q=>V3((q>>16)/255,(q>>8&255)/255,(q&255)/255));m.defines.MTX=1;u.tMn={value:TXR['mn_'+MB[o.b]]};u.uFb={value:[v(o.tp,[0,1,0,1]),v(o.bt,[0,1,0,1]),v(o.ac,[0,1,0,1])]};u.uP2={value:[0,1,2].map(i=>c[i]||V3(.8,.8,.8))};u.uRib={value:o.b==2||o.b==3?1:0};u.uWear={value:wr};return m};
const mS=new T.Sphere(new T.Vector3(),1.12);let mi=0;
/* where they may not stand: escalators, doorways, and the way in. one test for each place */
const MAV={dept:(x,z)=>Math.abs(x)<3.2&&z<-70.2&&z>-90.4||Math.abs(x)<5&&z>-63};
/* true when no part of something standing there could be on screen */
const inMir=(x,y,z)=>{const P=cam.position;for(const m of mirOn)if(m){const n=m.n,d=(x-m.p.x)*n.x+(z-m.p.z)*n.z;if(d<0)continue;const X=x-2*d*n.x,Zz=z-2*d*n.z,f=(P.x-m.p.x)*n.x+(P.z-m.p.z)*n.z,t=f/(f+d),qx=P.x+(X-P.x)*t-m.p.x,qz=P.z+(Zz-P.z)*t-m.p.z;if(Math.abs(qx*n.z-qz*n.x)<m.w/2+.45*(1-t)+.02)return true}return false};
const unseen=(x,y,z,occ=1,zn='dept')=>{if(!G[zn].visible||!S)return true;const oz=G[zn].position.z;if(oz){mS.center.set(x,y+.95,z+oz);return!fr_.intersectsSphere(mS)}if(inMir(x,y,z))return false;const P=cam.position;mS.center.set(x,y+.95,z);if(!fr_.intersectsSphere(mS))return true;if(!occ)return false;const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1,a=-dz/d*.5,b=dx/d*.5;for(const h of[.35,1.1,1.75])for(const e of[-1,0,1])if(los(P.x,P.y,P.z,x+a*e,y+h,z+b*e))return false;return true};
/* a: how deep inside its own store a spot is, b: how far along it. the store front is at 14 */
const mLoc=(m,x,z)=>{const f=m.fr;return[14+f[0]*(x-f[2])+f[1]*(z-f[3]),-f[1]*(x-f[2])+f[0]*(z-f[3])]};
const mFree=(m,x,z,gap=2.3)=>{const B=Z[m.zn].b;if(m.fr){const[a,b]=mLoc(m,x,z);if(a<14.95||a>21.6||Math.abs(b)>5.1)return false}if(x<B[0]+.5||x>B[2]-.5||z<B[1]+.5||z>B[3]-.5)return false;if(MAV[m.zn](x,z)||Math.hypot(x-S.x,z-S.z)<gap&&Math.abs(m.y-S.y)<2)return false;const f=floorAt(x,z,m.y+.2);if(Math.abs(f-m.y)>.06||blocked(x,z,m.y,.42))return false;for(const o of mann)if(o!=m&&o.zn==m.zn&&Math.abs(o.y-m.y)<1&&Math.hypot(o.x-x,o.z-z)<.95)return false;return true};
const mFar=(m,l)=>mGeo(m.b,m.k,l,m.mi);
const mPut=m=>{m.n++;m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()},mPose=(m,k)=>{m.k=k;m.m.geometry=mGeo(m.b,k,0,m.mi)};
/* an ordinary move: another pose, another spot near its own, turned any way but towards you */
const mHid=m=>unseen(m.x,m.y,m.z,m.fr?0:1,m.zn),pickP=m=>{const P=m.ps,n=P?P.length:NS;for(let i=0;i<6;i++){const k=P?P[R()*n|0]:R()*n|0;if(k!=m.k)return k}return 0};
function shuffle(m){m.co=0;m.gl=0;
 /* now and then a head is gone, and later it is back */if(m.b<6&&m.loose&&R()<.2){m.mi^=1;if(!(m.mi&1)&&m.mi0&1)m.mi=m.mi0&~1}
 mPose(m,pickP(m));const q=Math.atan2(S.x-m.x,S.z-m.z);
 if(m.kd!==undefined&&m.kd!=1){/* in a window, on a step or behind the counter: it keeps its place */if(unseen(m.hx,m.y,m.hz,0,m.zn)){m.x=m.hx;m.z=m.hz}const h=m.kd==0?m.hr:m.r;m.r=m.kd==0?(R()<.3?h+Math.PI+(R()-.5)*1.2:h+(R()<.5?-1:1)*(.5+R()*1.5)):m.hr+(R()-.5)*(m.kd==3?1.1:5.2);mPut(m);return}
 const away=Math.hypot(m.x-m.hx,m.z-m.hz)>m.rg;
 for(let i=0;i<18;i++){const a=R()*6.283,r=away?R()*3:.7+R()*(m.fr?1.7:2.8),x=(away?m.hx:m.x)+Math.sin(a)*r,z=(away?m.hz:m.z)+Math.cos(a)*r;if(Math.hypot(x-m.hx,z-m.hz)<m.rg&&mFree(m,x,z)&&unseen(x,m.y,z,m.fr?0:1,m.zn)){m.x=x;m.z=z;break}}
 m.r=Math.atan2(S.x-m.x,S.z-m.z)+(R()<.5?1:-1)*(.95+R()*2.1);mPut(m)}
/* the empty stands of the ones that have stepped down. each stays until you are not looking */
const stands=[];const leave=m=>{if(m.b>5)return;const s=stands.find(s=>!s.m);if(!s)return;s.m=m;s.o.position.set(m.x,m.y,m.z);s.o.rotation.y=m.r;s.o.visible=true;s.zn=m.zn;s.o.updateMatrixWorld();G[m.zn].add(s.o)};
const standInit=()=>{const g=L_.geo('mann0_1'),I=g.index.array,A=g.attributes.pid.array,x=[];for(let i=0;i<I.length;i+=3)if(A[I[i]]==6)x.push(I[i],I[i+1],I[i+2]);const q=new T.BufferGeometry();for(const k of['position','normal','pid','uv','u2'])q.setAttribute(k,g.attributes[k]);q.setIndex(x);q.boundingSphere=new T.Sphere(V3(0,.2,0),.5);for(let i=0;i<4;i++){const s={o:new T.Mesh(q,mannMat(bareM(0xb9ab98))),m:null,zn:'dept'};s.o.visible=false;s.o.matrixAutoUpdate=false;s.o.onBeforeRender=()=>{U.uPm.value=pMode(s.zn)};stands.push(s)}};
/* ---- the one that is coming ---- */
/* where it stands when you turn back: near to far, in metres, and never closer than stop */
const CM={near:3.8,far:9,stop:2.9,drop:17},CSh={near:2.3,far:5.6,stop:1.75};let lastC=null,ay=0,ap=0,still=0,oy=0,op_=0,held=1,due=[],ox=0,oz=0;
const dAng=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b))),clearTo=(x,y,z)=>{const P=cam.position;return los(P.x,P.y,P.z,x,y+1.5,z)&&los(P.x,P.y,P.z,x,y+.9,z)};
/* the store you are standing in, if any. in the open halls it is the store windows that count */
const inShop=()=>{for(const m of mann)if(m.fr&&m.zn==zoneNow&&Math.abs(m.y0-S.y)<1){const[a,b]=mLoc(m,S.x,S.z);if(a>14.2&&a<22&&Math.abs(b)<5.6)return m.sh}return 0};let shNow=0,stay=0,lastZ='';
const mine=m=>m.zn==zoneNow&&(m.fr?m.sh==shNow&&m.kd==1:!shNow)&&Math.abs(m.y-S.y)<=1;
/* pick a clear spot in the middle of what you were just looking at, then the nearest mannequin you cannot see, and set it walking at you.
   the longer you stay in one store, the nearer it dares to be */
function bring(yaw,half,far=0){if(!MAV[zoneNow]||(zoneNow=='con'||zoneNow=='wind')&&!shNow)return glass(yaw,half);const C=shNow?CSh:CM,nr=Math.max(C.near*(shNow?.8:.62),C.near-stay*.016),st=Math.max(C.stop*(shNow?.85:.66),C.stop-stay*.012);
 for(let i=0;i<(shNow?34:14);i++){const a=yaw+(R()-.5)*2*half*(shNow?1.5:1),D=nr+R()*(R()+far*.5)*(C.far-nr)*1.1,x=S.x-Math.sin(a)*D,z=S.z-Math.cos(a)*D;if(!unseen(x,S.y,z,0,zoneNow)||!clearTo(x,S.y,z))continue;let b=null,bv=1e9;for(const m of mann){if(m==lastC||m.co||!mine(m))continue;const d=Math.hypot(m.x-x,m.z-z)+(m.cw===undefined?0:16*Math.exp((m.cw-tt)/25));if(d<bv&&mHid(m)&&mFree(m,x,z,st)){bv=d;b=m}}if(!b)continue;leave(b);b.x=x;b.z=z;b.co=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,NP+(R()*(MP.length-NP)|0));b.r=Math.atan2(S.x-x,S.z-z);mPut(b);return true}
 /* no room between the racks: the nearest one turns to you where it stands */if(shNow){let b=null,bv=1e9;for(const m of mann){if(m.co||!mine(m)||!mHid(m))continue;const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d<1.3||dAng(Math.atan2(dx,dz),yaw)>half*1.9)continue;const v=d+(m==lastC?20:0);if(v<bv){bv=v;b=m}}if(b){b.co=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,[0,7,6,NP][R()*4|0]);b.r=Math.atan2(S.x-b.x,S.z-b.z);mPut(b);return true}return glass(yaw,half)}return false}
/* one that keeps its place has turned to you instead. in a window it may have come right up to the glass */
function glass(yaw,half){let b=null,bv=1e9;for(const m of mann){if(!m.fr||m==lastC||m.co||m.zn!=zoneNow||(shNow?m.sh!=shNow||m.kd==0||m.kd==1:m.kd!=0&&m.kd!=3))continue;const dx=S.x-m.hx,dz=S.z-m.hz,d=Math.hypot(dx,dz)+Math.abs(m.y-S.y)*2;if(d>19||dAng(Math.atan2(dx,dz),yaw)>half+.28)continue;if(m.kd==0&&dAng(Math.atan2(dx,dz),m.hr)>1.25)continue;const v=d+(m.cw===undefined?0:16*Math.exp((m.cw-tt)/25));if(v<bv&&mHid(m)){bv=v;b=m}}if(!b)return false;
 const w=Math.atan2(S.x-b.hx,S.z-b.hz);if(!unseen(b.hx,b.y,b.hz,0,b.zn))return false;const gx=b.hx-b.fr[0]*.4,gz=b.hz-b.fr[1]*.4;b.co=1;b.seen=0;b.cw=tt;lastC=b;b.x=b.hx;b.z=b.hz;if(b.kd==0&&b.b<6&&R()<.6&&unseen(gx,b.y,gz,0,b.zn)){b.gl=1;b.x=gx;b.z=gz;mPose(b,R()<.62?GLS:GLS+1);b.r=b.hr+Math.max(-.3,Math.min(.3,dSg(w,b.hr)))}else{mPose(b,b.kd==3?0:[0,7,8,6][R()*4|0]);b.r=w}mPut(b);return true}
const dSg=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function mannStep(dt=0){if(!S||mode=='title')return;const n=mann.length;
 for(let i=0;i<n;i++){const m=mann[i],turn=i%6==mi;/* what stands behind a pillar is checked a few at a time */if(!G[m.zn].visible&&!m.seen)continue;if(unseen(m.x,m.y,m.z,0,m.zn)||m.hid){if(m.hid&&turn)m.hid=mHid(m);if(m.seen&&mHid(m)){m.seen=0;shuffle(m)}}else{m.seen=1;if(turn&&!m.fr)m.hid=mHid(m)}}mi=(mi+1)%6;for(const q of stands)if(q.m&&(!q.m.co||q.m.zn!=q.zn)&&unseen(q.o.position.x,q.o.position.y,q.o.position.z,1,q.zn)){q.m=null;q.o.visible=false}if(!dt)return;if(!mi)shNow=zoneNow=='con'||zoneNow=='wind'?inShop():0;{const k=zoneNow+shNow;stay=k==lastZ?stay+dt:0;lastZ=k}
 /* ay, ap: where you were looking. once that has left the view, somebody there starts walking */
 const w=(dAng(S.yaw,oy)+Math.abs(S.pitch-op_))/dt,jump=Math.hypot(S.x-ox,S.z-oz)>3;oy=S.yaw;op_=S.pitch;ox=S.x;oz=S.z;const vh=cam.fov*Math.PI/360,hh=Math.atan(Math.tan(vh)*cam.aspect),gone=dAng(S.yaw,ay)>hh||Math.abs(S.pitch-ap)>vh+.12;still=w<.5?still+dt:0;
 if(jump||!MAV[zoneNow]){ay=S.yaw;ap=S.pitch;held=1;due.length=0}else if(gone){if(held&&!due.some(d=>dAng(d.y,ay)<.5))due.push({y:ay,t:0});if(due.length>2)due.shift();ay=S.yaw;ap=S.pitch;held=w<1.1}else if(still>.2){ay=S.yaw;ap=S.pitch;held=1}
 /* one for each view you left, unless one is already waiting there */
 for(let i=due.length-1;i>=0;i--){const d=due[i];d.t+=dt;const k=Math.min(1,d.t/.8);if(d.t>3||d.t>.15&&dAng(S.yaw,d.y)<.15&&Math.abs(S.pitch-ap)<.15||mann.some(m=>m.co&&!m.seen&&m.zn==zoneNow&&(!m.fr||!shNow||m.sh==shNow)&&dAng(Math.atan2(S.x-m.x,S.z-m.z),d.y)<1.7)||bring(d.y,Math.min(.4,hh*(.55+.25*k)),k))due.splice(i,1)}
 /* still out of sight: keep it turned to you, and let it go if you have moved on */
 for(const m of mann)if(!m.co&&!m.seen&&m.zn==zoneNow&&R()<.03&&Math.hypot(m.x-m.hx,m.z-m.hz)>m.rg&&mHid(m))shuffle(m);/* and the last ones wander back to their own departments */
 for(const m of mann)if(m.co&&!m.seen&&mHid(m)){const D=Math.hypot(m.x-S.x,m.z-S.z);if(m.zn!=zoneNow||m.kd!=0&&Math.abs(m.y-S.y)>1||D>(m.fr?21:CM.drop)||D<(m.fr?1.2:1.7)||m.fr&&m.kd==1&&m.sh!=shNow)shuffle(m);else if(!m.gl){const r=Math.atan2(S.x-m.x,S.z-m.z);if(dAng(r,m.r)>.05){m.r=r;m.m.rotation.y=r;m.m.updateMatrixWorld()}}}}
/* skating into one turns you aside instead of stopping you dead */
function mBump(m){const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d>=.62||d<.01)return;bump(m.x,m.z,.62);const nx=dx/d,nz=dz/d,v=S.hx*nx+S.hz*nz;if(v<0){const t=S.hx*-nz+S.hz*nx>=0?1:-1,k=Math.min(2.2,-v);S.hx+=-v*nx-nz*t*k*.5;S.hz+=-v*nz+nx*t*k*.5}}
