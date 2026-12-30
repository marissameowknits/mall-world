/* ---------- the quiet places outside the stores ---------- */
/* Seated ones: the food court, the cinema, the offices, benches, loungers. The same rules as in the stores: nothing ever moves while you can see it,
   and each time you look back one of them has its head turned to you */
const seats={},hYaw=.42,SB={0:[-.05,0,0],3:[-.52,0,.07],4:[-.86,-.32,0],5:[-.5,0,-.07],6:[-.9,.32,0],7:[-1.5,0,.06],8:[1.48,0,0],9:[.02,0,0],10:[-1.5,0,-.06],11:[1.48,0,0],12:[.02,0,0],y:-.36};
const STH=MP.length;for(let i=0;i<7;i++){const a=(i-3)*hYaw;MP.push({...SB,1:[.06,a*.28,0],2:[.02,a*.8,0]})}
/* slumped over; hands flat, staring down; leaning on one arm */
const SLP=MP.length;MP.push({...SB,1:[.62,0,.05],2:[.42,0,.1],3:[-1.05,0,.12],4:[-.9,-.5,0],5:[-1.02,0,-.12],6:[-1,.5,0]},{...SB,1:[.12,0,0],2:[.46,0,0],3:[-.72,0,.1],4:[-.72,-.2,0],5:[-.72,0,-.1],6:[-.72,.2,0]},{...SB,1:[.2,.1,.12],2:[.05,-.2,.3],3:[-.8,0,.1],4:[-1.7,-.5,0]});
/* lying back on a lounger, head turned or straight up */
const LIE=MP.length;for(let i=0;i<5;i++){const a=(i-2)*.5;MP.push({0:[-.78,0,0],1:[.08,0,0],2:[.3,a,0],3:[.5,0,.12],4:[-.25,0,0],5:[.5,0,-.12],6:[-.25,0,0],7:[-.76,0,.05],8:[.1,0,0],9:[.3,0,0],10:[-.74,0,-.05],11:[.06,0,0],12:[.3,0,0],y:-.6})}
/* sitting with its back to you, and its face as well */
const TWB=MP.length;for(const a of[-1,1])MP.push({...SB,1:[.03,a*.62,0],2:[.02,a*2.35,0]},{...SB,1:[.03,a*.46,0],2:[.02,a*1.75,0]});
const seatAt=(s,m)=>{const L=LP[m.zn];if(!L)return s;const p=Math.floor((s[0]-L.o)*L.s/L.L),at=[];for(let k=0;k<L.k;k++)if(L.T(lpN(m.zn)+k)==p)at.push(k);if(!at.length)return null;const k=at[R()*at.length|0];return[s[0]+(k-p)*L.L*L.s,s[1],s[2],s[3]]};
const lookAt=m=>{const r=dSg(Math.atan2(S.x-m.x,S.z-m.z),m.r);if(m.lie){if(Math.abs(r)>1.35)return -1;return LIE+Math.max(0,Math.min(4,Math.round(r/.5+2)))}if(Math.abs(r)>1.5)return m.b&&Math.abs(r)>1.95?TWB+(r>0?2:0)+(Math.abs(r)>2.6?0:1):-1;return STH+Math.max(0,Math.min(6,Math.round(r/hYaw+3)))};
/* another seat, or the same one in another way */
function reseat(m){m.co=0;m.gl=1;const L=seats[m.zn],far=m.n2||14;if(L&&(m.st===undefined||R()<.7||Math.hypot(m.x-S.x,m.z-S.z)>far))for(let i=0;i<30;i++){const s=L[R()*L.length|0];if(m.lie?!s[5]:s[5])continue;const p=seatAt(s,m);if(!p)continue;const d=Math.hypot(p[0]-S.x,p[2]-S.z);if(d<(m.n1||2.6)||d>far+i*.4||!unseen(p[0],p[1],p[2],0,m.zn)||mann.some(o=>o!=m&&o.zn==m.zn&&Math.abs(o.y-p[1])<1&&Math.hypot(o.x-p[0],o.z-p[2])<1))continue;m.x=m.hx=p[0];m.y=m.y0=p[1];m.z=m.hz=p[2];m.r=m.hr=p[3];m.st=1;break}
 mPose(m,m.lie?LIE+2:R()<.45?SLP+(R()*3|0):STH+(R()*7|0));mPut(m)}
/* put one of them in a seat you were just looking at, with its head turned to you */
function seatBring(yaw,half){const L=seats[zoneNow];if(!L)return false;let b=null,bv=-1;for(const m of mann)if(m.kd==4&&m.zn==zoneNow&&m!=lastC&&!m.co&&mHid(m)){const d=Math.hypot(m.x-S.x,m.z-S.z)+R()*4;if(d>bv){bv=d;b=m}}if(!b)return false;
 for(let i=0;i<40;i++){const s=L[R()*L.length|0];if(b.lie?!s[5]:s[5])continue;const p=seatAt(s,b);if(!p)continue;const dx=S.x-p[0],dz=S.z-p[2],d=Math.hypot(dx,dz);if(d<(b.n1||2.6)||d>(b.n2||14)*.9||dAng(Math.atan2(dx,dz),yaw)>half+.1||!unseen(p[0],p[1],p[2],0,b.zn)||mann.some(o=>o!=b&&o.zn==b.zn&&Math.abs(o.y-p[1])<1&&Math.hypot(o.x-p[0],o.z-p[2])<1))continue;const o=[b.x,b.y,b.z,b.r];b.x=p[0];b.y=p[1];b.z=p[2];b.r=p[3];const k=lookAt(b);if(k<0){[b.x,b.y,b.z,b.r]=o;continue}b.hx=b.x;b.hz=b.z;b.y0=b.y;b.hr=b.r;b.st=1;b.co=1;b.gl=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,k);mPut(b);return true}return false}
/* the ones that stand about in the offices and hallways are nowhere at all until you look away */
const park=m=>{m.co=0;m.gl=0;m.x=m.hx=4000;m.z=m.hz=4000;mPose(m,0);mPut(m)};
/* how far off they keep, and how often one is there when you look back */
const CZ={halls:{near:8,far:25,stop:6.4,drop:42,p:.5},office:{near:6,far:20,stop:4.6,drop:34,p:.75},food:{near:5,far:14,stop:4,drop:24,p:.8},cine:{near:5,far:14,stop:4,drop:24,p:.85},water:{near:5.5,far:19,stop:4.4,drop:30,p:.7},beach:{near:5,far:15,stop:4,drop:26,p:.6}};
for(const k in CZ)MAV[k]=()=>false;MAV.con=MAV.con||(()=>false);MAV.cine=x=>x<45.4;MAV.beach=(x,z)=>x>48.5&&x<67;
function seatInit(put,J){const U_=[OUT.mens[0],OUT.casual[0],OUT.mens[2],OUT.casual[2],OUT.denim[1],OUT.mens[1],OUT.casual[4],OUT.mens[4],OUT.denim[0]],SKN=[0xe6ded0,0xd9cbb8,0xcdbda6,0xe0d6c8,0xbfae98];let q=0;
 for(const s of J.spots.sit||[]){const k=s[5],L=seats[s[4]]=seats[s[4]]||[];if(k==3)for(const e of[-.62,.62])for(const f of[0,Math.PI]){const r=s[3]+f;L.push([s[0]+Math.cos(s[3])*e,s[1],s[2]-Math.sin(s[3])*e,r])}else for(let n=k==5?4:1;n--;)L.push([s[0]-Math.sin(s[3])*.02,s[1]+(k==5?.12:0),s[2]-Math.cos(s[3])*.02,s[3]])}
 seats.cine=[];for(let r=0;r<10;r++)for(let i=0;i<28;i++){const z=-22+i*1.1;if(z>-8.6&&z<-6.8||z>8)continue;seats.cine.push([46+2*r+1.13,6+.5*r,z+.45,-HP])}
 seats.beach=(seats.beach||[]);for(let i=0;i<7;i++)seats.beach.push([34+2.2*i,6.36,i%2?44:20.5+.2*i,Math.PI,0,1]);
 const add=(zn,n,x={})=>{if(!seats[zn]||!seats[zn].length)return;for(let i=0;i<n;i++){const o=i%4==3?bareM(SKN[q%5]):U_[q%9],s=seats[zn][(i*37+11)%seats[zn].length];put([s[0],s[1],s[2],0,s[3]],o,{zn,k:STH+3,kd:4,mi:i%6==5?1:0,wr:.25+.1*(q%4),sk:SKN[q++%5],...x})}};
 add('food',8,{n2:15});add('cine',9,{n1:2.2,n2:13});add('office',5,{n1:3.2,n2:18});add('con',6,{n1:3.5,n2:22});add('beach',2,{lie:1,n1:3,n2:24,k:LIE+2});
 const st=(zn,y,n)=>{for(let i=0;i<n;i++){const o=q%3==0?bareM(SKN[q%5]):U_[(q*2)%9];put([4000,y,4000,0,0],o,{zn,rv:1,wr:.3,sk:SKN[q++%5]})}};st('halls',0,2);st('office',6,2);st('food',0,1);st('water',0,2);st('beach',6,1);st('cine',6,1);
 /* somebody else on the canal */
 for(const i of[1,4]){const o=i==1?U_[0]:bareM(SKN[2]),m=new T.Mesh(mGeo(o.b,STH+3),mannMat(o,.3,SKN[i%5]));ride[i].g.add(m);m.position.set(0,.235,-.5);riders.push({m,i,o,seen:0})}}
const riders=[];
function riderStep(){for(const r of riders){const g=ride[r.i].g,p=g.position,x=p.x-Math.sin(g.rotation.y)*.5,z=p.z-Math.cos(g.rotation.y)*.5;r.m.visible=S.ride!=r.i;const u=unseen(x,p.y,z,0,'con');if(!u)r.seen=1;else if(r.seen||!r.on){r.seen=0;r.on=1;const a=dSg(Math.atan2(S.x-x,S.z-z),g.rotation.y);r.m.geometry=mGeo(r.o.b,Math.abs(a)<1.6?STH+Math.max(0,Math.min(6,Math.round(a/hYaw+3))):STH+(R()<.5?0:6))}if(p.distanceTo(cam.position)<60)shine(r.m.material,x,p.y+1,z)}}
/* ---------- the lights ---------- */
/* Down in the hallways and up in the offices they go out one row at a time, from far away, coming towards you, and stop just short.
   Everywhere else the power fails for a moment, and when it is back everyone near you has turned around */
let pw=1,ev=null,evT=34+R()*22,nCut=0;U.uDk={value:new T.Vector3(0,1,0)};
const faceAll=()=>{for(const q of pics)if(q.p.distanceTo(cam.position)<20){q.s=1;q.m.geometry=picG[q.k+4]}for(const m of mann){if(m.zn!=zoneNow||Math.abs(m.y-S.y)>2.5&&m.kd!=4||Math.hypot(m.x-S.x,m.z-S.z)>17)continue;if(m.kd==4){const k=lookAt(m);if(k<0)continue;mPose(m,k)}else{m.r=Math.atan2(S.x-m.x,S.z-m.z);if(m.gl)continue;mPose(m,[0,0,7,8][R()*4|0])}m.co=1;m.cw=tt;mPut(m)}};
function dread(dt){const lp=LP[zoneNow];if(calm||!dt||!S){pw=1;U.uDk.value.z=0;ev=null;return}
 if(!ev){pw=1;U.uDk.value.z=0;evT-=dt;if(evT>0||S.ride>=0)return;
  if(lp){const d=-Math.sin(S.yaw);if(Math.abs(d)<.75)return;ev={k:1,t:0,d:d>0?1:-1,z:zoneNow,st:lp.L==24?2.4:3.3333};ev.e=S.x+ev.d*44;return}
  ev={k:0,t:0,z:zoneNow};return}
 ev.t+=dt;if(ev.z!=zoneNow){evT=20+R()*20;ev=null;return}
 if(ev.k==0){const t=ev.t,a=t<.4?1-t/.4:t<2.1?0:t<2.75?(t-2.1)/.65:1;pw=.012+.988*a*a*(3-2*a);if(t>1.1&&!ev.f){ev.f=1;faceAll()}if(t>2.75){ev=null;evT=70+R()*75;nCut++}return}
 const u=U.uDk.value;u.y=ev.d;if(!ev.h){u.z=1;const n=Math.floor(ev.t/.24),x=Math.floor((ev.e*ev.d-n*ev.st)/ev.st)*ev.st*ev.d,lim=S.x+ev.d*7.2;u.x=ev.d>0?Math.max(x,lim):Math.min(x,lim);if(ev.d>0?x<=lim:x>=lim){ev.h=ev.t;u.x=ev.d*Math.ceil(lim*ev.d/ev.st)*ev.st;/* and in the dark somebody has come to stand there */
   const m=mann.find(m=>m.rv&&m.zn==zoneNow&&!m.co)||mann.find(m=>m.rv&&m.zn==zoneNow);if(m)for(let i=0;i<14;i++){const X=u.x+ev.d*(2.2+i*.55),z=S.z+(R()-.5)*(lp.L==24?.7:3);if(mFree(m,X,z,5)&&clearTo(X,S.y,z)){m.x=X;m.z=z;m.y=S.y>5?6:0;m.co=1;m.seen=1;m.cw=tt;mPose(m,[0,7,NP,8][R()*4|0]);m.r=Math.atan2(S.x-X,S.z-z);mPut(m);break}}}}
 else{const t=ev.t-ev.h;/* the edge keeps its distance, whatever you do */const lim=S.x+ev.d*4;if(ev.d>0?u.x<lim:u.x>lim)u.x=lim;u.z=t<2.4?1:Math.max(0,1-(t-2.4)/.5);if(t>2.9){ev=null;evT=45+R()*45;nCut++}}}
movedFx.push((zn,dx)=>{if(ev&&ev.k==1&&ev.z==zn){ev.e+=dx;U.uDk.value.x+=dx}});
/* ---------- the mirrors ---------- */
/* most of them are honest */
let ghost=null;const ghostInit=()=>{ghost=new T.Mesh(mGeo(0,0),mannMat(bareM(0xd2c6b4),.45));ghost.visible=false;ghost.onBeforeRender=()=>{U.uPm.value=0};scene.children.includes(root)?root.add(ghost):scene.add(ghost)};
function twist(o,r=R()){o.tw=0;if(!S||tt-(twist.t||-99)<9)return;if(r<.34){let x,z,i=0;for(;i<12;i++){const k=.8+R()*.9,s=(i%2?-1:1)*(.3+R()*.35);x=S.x+o.n.x*k-o.n.z*s;z=S.z+o.n.z*k+o.n.x*s;if(!blocked(x,z,S.y,.22)&&floorAt(x,z,S.y+.2)>S.y-.3)break}if(i>11)return;const f=[0,7,0,8][R()*4|0];ghost.geometry=mGeo(0,f,0,R()<.25?1:0);ghost.position.set(x,floorAt(x,z,S.y+.2),z);ghost.rotation.y=Math.atan2(-o.n.x,-o.n.z);ghost.updateMatrixWorld();shine(ghost.material,x,S.y+1,z);o.tw=1;o.tx=S.x;o.tz=S.z}else if(r<.46)o.tw=2;else if(r<.54)o.tw=3;if(o.tw)twist.t=tt}
const twOn=o=>{if(o.tw==1){if(Math.hypot(S.x-o.tx,S.z-o.tz)>1.9)o.tw=0;else ghost.visible=true}else if(o.tw==2)youEyes(1);else if(o.tw==3){you.rotation.y+=Math.PI;you.updateMatrixWorld(true)}},twOff=o=>{if(o.tw==1)ghost.visible=false;else if(o.tw==2)youEyes(0);else if(o.tw==3){you.rotation.y-=Math.PI;you.updateMatrixWorld(true)}};
/* ---------- the film ---------- */
/* It runs for a minute. Then the screen shows the room you are sitting in, and who is standing behind you. Turn round and nobody is there */
const FM={v:null,st:0,t:0,live:0,k:0};
async function filmLoad(){if(FM.st)return;FM.st=1;try{const v=document.createElement('video');v.muted=v.defaultMuted=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');const mp=v.canPlayType('video/mp4; codecs="avc1.42E01E"'),u=mp?'film/film.mp4':'film/film.webm';const r=await fetch(u);if(!r.ok)throw 0;const b=new Blob([await r.arrayBuffer()],{type:mp?'video/mp4':'video/webm'});v.width=720;v.height=320;v.src=URL.createObjectURL(b);v.addEventListener('ended',()=>{FM.live=11;FM.k=0});v.addEventListener('error',()=>{FM.st=3});await v.play();const t=new T.Texture(v);t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;FM.v=v;FM.x=t;screenM.material.uniforms.tV.value=t;FM.st=2;FM.t=0}catch(e){FM.st=3}}
const filmLive=()=>FM.st!=2||FM.live>0;
function filmStep(dt){const near=S&&(zoneNow=='cine'||zoneNow=='con'&&S.y>5&&S.x>8&&Math.abs(S.z+6)<16);if(near&&mode=='play')filmLoad();if(FM.st!=2)return;const v=FM.v,u=screenM.material.uniforms,on=zoneNow=='cine'&&mode=='play';if(!on){if(!v.paused)v.pause();return}
 if(FM.live>0){FM.live-=dt;u.uFade.value=Math.min(1,(11-FM.live)*1.4,Math.max(0,FM.live*2));if(FM.live<=0){v.currentTime=0;v.play().catch(()=>{})}}else{u.uFade.value=1;FM.t-=dt;if(v.paused&&!v.ended&&FM.t<0){FM.t=1;v.play().catch(()=>{})}if(v.readyState>1&&v.currentTime!=FM.c){FM.c=v.currentTime;FM.x.needsUpdate=true}}
 u.uM.value=FM.live>0?1:0;u.uV.value=1}
/* only the camera in the screen can see it */
const filmGhost=on=>{if(!on){ghost.visible=false;return}const x=S.x+1.15,z=S.z+.55;ghost.geometry=mGeo(0,7,0,0);ghost.position.set(x,Math.max(floorAt(x,z,S.y+1),S.y),z);ghost.rotation.y=Math.atan2(S.x-4-x,S.z-z);ghost.updateMatrixWorld();shine(ghost.material,x,S.y+1,z);ghost.visible=true};
/* soft shadows under whoever stands nearest */
function shades(P){const L=[];for(const m of mann){if(!m.m.visible||!G[m.zn].visible||G[m.zn].position.z)continue;const d=Math.hypot(m.x-P.x,m.z-P.z)+Math.abs(m.y-P.y)*2;if(d<16)L.push([d,m.x,m.y,m.z,m.kd==4?.7:1])}for(const s of stands)if(s.m){const p=s.o.position,d=Math.hypot(p.x-P.x,p.z-P.z);if(d<12)L.push([d+4,p.x,p.y,p.z,.3])}L.sort((a,b)=>a[0]-b[0]);const n=Math.min(Q.lvl>1?8:Q.lvl?5:0,L.length);let i=0;if(S&&S.ride<0&&mode!='title'&&Q.lvl)U.uCs.value[i++].set(S.x+Math.sin(S.yaw)*.1,S.y,S.z+Math.cos(S.yaw)*.1,.85);for(let k=0;k<n;k++)U.uCs.value[i++].set(L[k][1],L[k][2],L[k][3],L[k][4]*Math.min(1,(16-L[k][0])/3));U.uCn.value=i}
/* ---------- the paintings ---------- */
/* a few of the posters are portraits. the people in them look away, until you do */
const pics=[],picG=[];
function picInit(J){if(!TXR.pics)return;for(let k=0;k<8;k++){const g=new T.PlaneGeometry(1,1.5),u=g.attributes.uv,a=(k%4)/4,b=k<4?.5:0;for(let i=0;i<4;i++)u.setXY(i,a+.002+u.getX(i)*.246,b+.002+u.getY(i)*.496);picG.push(g)}
 (J.spots.pic||[]).forEach((p,i)=>{if(i%4!=1)return;const n=[Math.sin(p[3]),Math.cos(p[3])],q=probe(p[0]+n[0]*.6,p[1],p[2]+n[1]*.6,p[5]),m=new T.Mesh(picG[i%4],new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic,uniforms:{...U,tMap:{value:TXR.pics},uGain:{value:q.s.clone().multiplyScalar(1.9)}}}));m.position.set(p[0]+n[0]*.042,p[1],p[2]+n[1]*.042);m.rotation.y=p[3];m.scale.setScalar(p[4]);m.matrixAutoUpdate=false;m.updateMatrix();G[p[5]].add(m);pics.push({m,k:(i>>2)%4,s:0,seen:0,p:m.position,zn:p[5]});m.geometry=picG[(i>>2)%4]})}
function picStep(){const P=cam.position;for(const q of pics){const d=q.p.distanceTo(P);q.m.visible=d<40;if(d>40)continue;mS2.center.copy(q.p);mS2.radius=1.05;const v=fr_.intersectsSphere(mS2);if(v)q.seen=1;else if(q.seen){q.seen=0;q.s=R()<.55?1:0;q.m.geometry=picG[q.k+q.s*4]}}}
/* ---------- the pools ---------- */
/* the water takes its brightness from the room it lies in. rings run out from wherever you wade */
let PBR=null;const PDEP=[1,.13,1,1.9,1,.5],RPL={x:0,z:0,a:0,t:0};
function poolStep(dt){if(zoneNow!='water'&&!G.water.visible)return;if(!PBR){PBR=[];for(let p=0;p<6;p++){const s=V3(0,0,0),g=W.grids.find(q=>q[0]==(p?'waterF':'water'));let n=0;const[,x0,z0,,st,nx,nz,of]=g;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+i*st;if(Math.floor((-26-x)/24)!=p&&p)continue;const k=(of+j*nx+i)*18;s.x+=W.pr[k]**2;s.y+=W.pr[k+1]**2;s.z+=W.pr[k+2]**2;n++}const m=5/65025*DIM/Math.max(n,1);PBR.push(s.multiplyScalar(m*1.25))}}
 for(let k=0;k<6;k++){const p=LP.water.T(lpN('water')+k);U.uPb.value[k].copy(PBR[p]);U.uPk.value[k]=PDEP[p]}
 if(zoneNow=='water'&&S&&S.y<-.05&&S.ride<0){const v=Math.min(1,Math.hypot(S.hx,S.hz)/3);RPL.a+=((.05+.24*v)-RPL.a)*Math.min(1,dt*3);RPL.t=tt}else RPL.a*=Math.max(0,1-dt*1.5);if(zoneNow=='water'&&S){const q=RP.value[5];q.x=S.x;q.y=S.z;q.z=RPL.a;q.w=.35}else{RP.value[5].z=.16;RP.value[5].w=.6}}
const poolFloor=(x,z,y)=>{let f=-99;if(!inPool(x,z,y))return f;if(lpDz(x))z+=400;x=lpX('water',x);for(const b of near(x,z,.1))if(b[4]<=y+.4&&b[4]>f)f=b[4];return f};
movedFx.push((zn,dx)=>{if(zn=='water')RP.value[5].x+=dx});
/* ---------- you ---------- */
const YP=[0xc99a7c,0x8e2622,0x34506e,0x741c1a,0xe9e2d2,0xd2601c,0x2c1a10,0xb9bcbd,0xa8584e,0x120c0a,0xe8e4dc,0x4a2c18];
const youEyes=b=>{const p=you.material.uniforms.uPal.value,s=(i,h)=>p[i].set((h>>16)/255,(h>>8&255)/255,(h&255)/255);for(const i of[8,9,10,11])s(i,b?(i==8?0xb98c72:0xd8d0c4):YP[i])};
const youMake=()=>{const m=mannMat({b:0,pal:YP,bt:DN},0);m.defines.YOU=1;m.uniforms.uPal.value=YP.map(h=>V3((h>>16)/255,(h>>8&255)/255,(h&255)/255));m.uniforms.tMn={value:TXR.mn_you};m.uniforms.uRib.value=1;return L_.rig('you',m)};
