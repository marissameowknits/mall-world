/* ---------- every time you come back around, it is a little more wrong ---------- */
/* lap: how often you have come back to the main hall. lapD: how wrong it is now, 0 to 6. 6 is everything lit and nobody anywhere, and then it goes on */
const LSEQ=[0,1,2,3,4,5,6,3,5,2,4,6];let lap=0,lapD=0,lapAway=0,lapNew=0;
const NB=8;U.uBl={value:[...Array(NB)].map(()=>new T.Vector4(0,0,1,0))};U.uBn={value:0};U.uSd={value:1};
/* ---- stores: a gate over the front, and the lights inside out ---- */
const stD={},GT=[];let gateM=null;
function gateInit(J){const add=(id,f,y)=>{const n=[-f[0],-f[1]];GT.push({id,f,y,on:0,x:f[2]+f[0]*.23,z:f[3]+f[1]*.23,r:Math.atan2(n[0],n[1])})};
 for(const[id,s,y,zc,x]of J.spots.shops)if(!x)add(id,[s,0,14*s,zc],y);for(const[id,,kd,mode,ix,iz,mx,mz]of J.spots.wsh||[])if(mode&&kd[0]!='!')add(id,[ix,iz,mx,mz],0);
 for(const m of mann)if(m.fr){const g=GT.find(g=>Math.hypot(g.f[2]-m.fr[2],g.f[3]-m.fr[3])<.2&&Math.abs(g.y-m.y0)<2);if(g)m.gid=g.id}
 if(!dynE.gate)return;gateM=thing('gate',0,GT.length);gateM.count=0;gateM.matrixAutoUpdate=false;D_add(gateM);for(let i=GT.length-1;i>0;i--){const j=R()*(i+1)|0;[GT[i],GT[j]]=[GT[j],GT[i]]}}
const D_add=o=>root.add(o);
const gLoc=(g,x,z)=>[14+g.f[0]*(x-g.f[2])+g.f[1]*(z-g.f[3]),-g.f[1]*(x-g.f[2])+g.f[0]*(z-g.f[3])];
const gateHit=(x,z,y,r)=>{for(const g of GT)if(g.on&&y>g.y-1&&y<g.y+3){const dx=x-g.x,dz=z-g.z;if(dx*dx+dz*dz>16)continue;const[a,b]=gLoc(g,x,z);if(a>14.05-r&&a<14.4+r&&Math.abs(b)<3.05+r)return true}return false};
const gateHid=g=>{const wi=g.id>=3500;if(!(wi?G.wind:G.con).visible)return true;if(inMir(g.x,g.y,g.z))return false;mS2.center.set(g.x+g.f[0]*2,g.y+2,g.z+g.f[1]*2);mS2.radius=5.2;return!fr_.intersectsSphere(mS2)};
function gateStep(){if(!GT.length)return;let ch=0;const n=[0,.14,.3,.5,.75,.9,1][lapD]*GT.length|0;
 GT.forEach((g,i)=>{const want=i<n&&!(lapD<6&&g.keep)?1:0;if(!want&&!g.on)return;const[a,b]=gLoc(g,S.x,S.z),in_=Math.abs(S.y-g.y)<3&&a>13&&a<23&&Math.abs(b)<6;/* never with you inside */if((in_?0:want)==g.on||!gateHid(g))return;g.on=in_?0:want;stD[g.id]=g.on?(lapD==6?.55:.02):1;ch=1});
 if(ch||!gateM.ready){gateM.ready=1;let k=0;for(const g of GT)if(g.on){_m.compose(_p.set(g.x,g.y,g.z),_q.setFromEuler(_e.set(0,g.r,0)),_s);gateM.setMatrixAt(k++,_m)}gateM.count=k;gateM.instanceMatrix.needsUpdate=true}
 gateM.visible=gateM.count>0&&(G.con.visible||G.wind.visible)&&zoneNow!='bright';if(gateM.visible){const P=cam.position;shine(gateM.material,Math.max(-12,Math.min(12,P.x)),P.y>5?7:1.4,P.z,zoneNow=='wind'?'wind':'con')}}
/* ---- paper over the glass, and who is behind it ---- */
const SIL=[],silG=[];
function silInit(J){if(!TXR.sil)return;for(let k=0;k<16;k++){/* the second eight are the same ones, mirrored */const g=new T.PlaneGeometry(1,1),u=g.attributes.uv;for(let i=0;i<4;i++)u.setX(i,((k&7)+.004+(k>7?1-u.getX(i):u.getX(i))*.992)/8);silG.push(g)}
 for(const p of J.spots.sil||[]){const n=[Math.sin(p[3]),Math.cos(p[3])],m=new T.Mesh(silG[(p[8]*3+p[7])%2*8],new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic,uniforms:{...U,tMap:{value:TXR.sil},uGain:{value:V3(.72,.72,.72).multiplyScalar(.72+.4*Math.abs(Math.sin(p[8]*2.3+p[7]*1.7)))}}}));m.position.set(p[0]+n[0]*.012,p[1],p[2]+n[1]*.012);m.rotation.y=p[3];m.scale.set(p[4],p[5],1);m.matrixAutoUpdate=false;m.updateMatrix();m.onBeforeRender=()=>{U.uPm.value=pMode(p[6]);U.uSd.value=1};G[p[6]].add(m);
  const s=SIL[p[7]]=SIL[p[7]]||{P:[],zn:p[6],w:p[4],y:p[1],n,seen:0,v:0};s.P[p[8]]={m,k:0,x:p[0],z:p[2]}}
 for(const s of SIL)if(s){s.x=s.P[2].x;s.z=s.P[2].z;s.t=[-s.n[1],s.n[0]]}}
/* is any part of a pane in view? close up a sphere around it is too coarse, so its corners are tried as well */
const paneOn=(p,s)=>{mS2.center.set(p.x,s.y,p.z);mS2.radius=2.02;if(!fr_.intersectsSphere(mS2))return false;const P=cam.position,f=-Math.sin(S.yaw),g=-Math.cos(S.yaw),h=Math.tan(cam.fov*Math.PI/360)*cam.aspect*1.06,w=s.w/2;let l=0,r=0,b=0;for(const e of[-w,w]){const X=p.x+s.t[0]*e-P.x,Z_=p.z+s.t[1]*e-P.z,q=X*f+Z_*g,u=X*-g+Z_*f;if(q<.02){b++;continue}if(u>q*h)r++;else if(u<-q*h)l++}return!(b==2||l==2||r==2||b+l==2||b+r==2)||Math.abs(S.pitch)>.6};
function silStep(dt){for(const s of SIL){if(!s||!G[s.zn].visible)continue;const dx=S.x-s.x,dz=S.z-s.z,d=Math.hypot(dx,dz);if(d>44)continue;const vis=dx*s.n[0]+dz*s.n[1]>-.5&&s.P.some(p=>paneOn(p,s));if(vis){s.seen=1;s.h=0;continue}s.h=(s.h||0)+dt;if(!(s.seen||!s.go)||s.h<.25)continue;s.go=1;s.seen=0;s.v++;
  /* you looked away. somebody is standing somewhere else now: at the pane next to you, most of the time */
  const up=Math.abs(S.y+1-s.y)<4,on=lapD!=6&&R()<Math.min(.92,.30+.12*lapD+.14*s.v),u=(dx*(s.P[4].x-s.P[0].x)+dz*(s.P[4].z-s.P[0].z))/Math.hypot(s.P[4].x-s.P[0].x,s.P[4].z-s.P[0].z)/s.w+2,at=Math.max(0,Math.min(4,Math.round(u+(R()-.5)*(d>8?2.4:.8)))),k=!on?0:!up||d>15?[1,5,1][R()*3|0]:d>8?[2,4,1,5][R()*4|0]:[3,6,7,3,4][R()*5|0];s.P.forEach((p,i)=>{const q=i==at?k:0;if(q!=p.k){p.k=q;p.m.geometry=silG[q+(q?R()<.5?8:0:(i*3)%2*8)]}})}}
/* ---- the ones that stand along the rail upstairs, in a line outside a store, and in the empty ones ---- */
const CR=[],HALLN=16;let crI=0,crA=0;
const seeK=[.035,.13,.25,.45,.72,1,0];
function crowdInit(J){const C=[0xe6ded0,0xd9cbb8,0xcdbda6,0xe0d6c8,0xbfae98],O=[OUT.ladies[4],OUT.mens[2],OUT.casual[2],OUT.coats[1],OUT.casual[0],OUT.mens[0],OUT.ladies[3],OUT.coats[2],OUT.casual[4]],L=[...(J.spots.crowd||[])];for(let i=0;i<HALLN;i++)L.push([4000,0,4000,0,'con','hall',0]);let q=0;
 for(const p of L){const[x,y,z,r,zn,t,sh]=p,bare=t=='turn'||t=='corner'||q%4==3,o=bare?bareM(C[q%5]):O[(q*5+(q>>3))%9],m=new T.Mesh(mGeo(o.b,0,2),mannMat(o,.3+.1*(q%4),C[q%5]));q++;m.visible=false;m.matrixAutoUpdate=false;m.onBeforeRender=()=>{U.uPm.value=pMode(zn);U.uSd.value=sh&&stD[sh]||1};G[zn].add(m);const s=new T.Mesh(shadowG,shadowM);s.position.y=.014;s.scale.set(.78,1,.62);s.renderOrder=1;m.add(s);CR.push({m,b:o.b,x,y,z,hr:r,r,zn,t,sh,k:0,l:2,on:0,rk:R(),seen:0,st:0})}
 {const b=CR.filter(c=>c.t=='bal').sort((a,b)=>a.rk-b.rk);b.forEach((c,i)=>c.i=i/b.length)}}
const crWant=c=>c.t=='bal'?c.i<seeK[lapD]:c.t=='queue'?lapD>1&&lapD<6:c.t=='hall'?lapD==4||lapD==5:c.t=='corner'?!c.gone:1;
function crMove(c){const w=crWant(c),a=Math.atan2(S.x-c.x,S.z-c.z),d=Math.hypot(S.x-c.x,S.z-c.z),near=Math.abs(S.y-c.y)<2;if(!w){if(c.on){c.on=0;c.m.visible=false}return}
 if(c.t=='hall'){/* anywhere in the main hall, a few steps from the next one */let ok=c.x<900&&d>5&&!(d>26&&R()<.4);if(!ok)for(let i=0;i<30&&!ok;i++){const x=(R()<.5?-1:1)*(5.6+R()*7),z=-54+R()*108,D=Math.hypot(x-S.x,z-S.z);if(zoneNow=='con'&&D<7||Math.abs(floorAt(x,z,.2))>.03||blocked(x,z,0,.5)||!unseen(x,0,z,1,'con')||CR.some(o=>o!=c&&o.on&&o.zn=='con'&&Math.abs(o.y)<1&&Math.hypot(o.x-x,o.z-z)<1.5))continue;c.x=x;c.z=z;ok=1}if(!ok)return;c.r=lapD==5?Math.atan2(S.x-c.x,S.z-c.z):0;c.k=lapD==5?[0,7,8,0][R()*4|0]:0}
 else if(c.t=='bal'){if(near&&d<3.4){c.on=0;c.m.visible=false;return}c.r=near?a:c.hr+Math.max(-1.1,Math.min(1.1,dSg(a,c.hr)));c.k=near?[0,7][R()*2|0]:8}
 else if(c.t=='queue'){const t=c.st>0;c.r=t?a:c.hr+(R()-.5)*.24;c.k=t?[0,7,0,8][R()*4|0]:[0,8,0][R()*3|0]}
 else if(c.t=='corner'){const g=dSg(a,c.hr);if(c.st>5&&d<14){c.gone=1;c.on=0;c.m.visible=false;return}c.r=c.hr+g*Math.min(1,c.st*.24);c.k=c.st>3?[0,7][R()*2|0]:8}
 else/* turn */{const t=c.st>0&&d<22;c.r=t?a:c.hr;c.k=t?[0,0,7,8][R()*4|0]:[0,8][R()*2|0]}
 c.on=1;c.m.visible=true;crPose(c);c.m.position.set(c.x,c.y,c.z);c.m.rotation.y=c.r;c.m.updateMatrix();c.m.updateMatrixWorld(true);shine(c.m.material,c.x,c.y+1,c.z,c.zn)}
const crPose=c=>{c.m.geometry=mGeo(c.b,c.k,c.l)};
/* the line and the rows turn all at once, and only when none of them is in view */
function crowdStep(dt){const P=cam.position,n=CR.length;for(let q=0;q<n;q++){const c=CR[q];if(!G[c.zn].visible&&c.zn!=zoneNow){if(c.on&&!crWant(c)||!c.on&&crWant(c)&&(q+fr)%20==0&&c.t!='hall')crMove(c);continue}const d=Math.hypot(c.x-P.x,c.z-P.z);if(c.on){const l=d<(Q.lvl>1?7:4)?0:d<(Q.lvl?16:10)?1:2;c.m.visible=d<[30,46,70][Q.lvl];if(l!=c.l){c.l=l;crPose(c)}if(c.zn==zoneNow&&Math.abs(c.y-S.y)<1.2)mBump(c)}if((q+fr)%6)continue;
  const u=c.x>900||unseen(c.x,c.y,c.z,1,c.zn);if(!u&&c.on){c.seen=1;c.h=0;continue}c.h=(c.h||0)+dt*6;if(c.seen){if(c.h<.12)continue;if(c.t=='queue'||c.t=='turn'){if(CR.some(o=>o.t==c.t&&o.sh==c.sh&&o.on&&!o.h))continue}c.seen=0;if(d<18||c.t=='bal'||c.t=='corner')c.st++;crMove(c)}else if(!!c.on!=!!crWant(c))crMove(c);else if(c.on&&c.t=='bal'&&R()<.03)crMove(c)}}
/* ---- the lights go out behind you ---- */
/* you only find out when you turn around. then they come back, one at a time, and somebody is standing under the second one */
const TL={t:14,on:0,b:[],h:0,m:null};
function tailAt(k){const D=[10.5,19,28,37][k];if(zoneNow=='wind'){const w=wloc(S.x,S.z),p=W.j.spots.wind.pts,n=p.length/3,i=Math.round(w.s*2),a=p[Math.max(0,Math.min(n-1,i))*3+2],f=-(Math.sin(S.yaw)*Math.sin(a)+Math.cos(S.yaw)*Math.cos(a))>0?1:-1,j=i-f*Math.round(D*2);if(j<0||j>=n)return null;return[p[j*3],p[j*3+1]]}
 const x=S.x+Math.sin(S.yaw)*D,z=S.z+Math.cos(S.yaw)*D;return z<-59||z>59||Math.abs(x)>13.5?null:[x,z]}
function tailStep(dt){const ok=(zoneNow=='wind'||zoneNow=='con')&&S.ride<0&&!shNow&&!calm;
 if(!TL.on){for(const b of TL.b)b.w=0;if(!ok||lapD==6)return;const sp=Math.hypot(S.hx,S.hz);TL.t-=dt*(sp>1?1:.4);if(TL.t>0||sp<1)return;
  const L=[];for(let k=0;k<4;k++){const p=tailAt(k);if(!p)break;mS2.center.set(p[0],S.y+2,p[1]);mS2.radius=6.5;if(fr_.intersectsSphere(mS2))break;L.push(p)}if(L.length<2){TL.t=2;return}
  TL.b=L.map(p=>({x:p[0],z:p[1],r:9.4,w:.985,a:0}));TL.on=1;TL.h=0;TL.look=0;TL.zn=zoneNow;TL.s=0;return}
 TL.h+=dt;if(TL.zn!=zoneNow&&!(TL.zn=='wind'&&zoneNow=='con'||TL.zn=='con'&&zoneNow=='wind')||TL.h>75){TL.on=0;TL.b=[];TL.m0=0;TL.t=24;return}
 const b0=TL.b[0],vis=TL.b.some(b=>{mS2.center.set(b.x,S.y+1.4,b.z);mS2.radius=2.4;return fr_.intersectsSphere(mS2)});
 if(!TL.s){if(!vis){if(TL.h>26){TL.on=0;TL.b=[];TL.m0=0;TL.t=22+R()*22}return}/* somebody goes and stands in the dark while it is still dark */
  TL.look+=dt;if(!TL.m0){TL.m0=1;const m=mann.find(m=>m.rv&&m.zn==zoneNow);if(m&&R()<.45+.1*lapD)for(let i=0;i<20;i++){const q=TL.b[Math.min(1,TL.b.length-1)],X=q.x+(R()-.5)*4,Z_=q.z+(R()-.5)*4;if(Math.hypot(X-S.x,Z_-S.z)>7&&mFree(m,X,Z_,6)&&clearTo(X,S.y,Z_)){m.x=X;m.z=Z_;m.y=S.y>5?6:0;m.co=1;m.seen=1;m.cw=tt;mPose(m,[0,7,8,NP][R()*4|0]);m.r=Math.atan2(S.x-X,S.z-Z_);mPut(m);break}}}
  if(TL.look>1.5){TL.s=1;TL.q=0}return}
 TL.q+=dt;TL.b.forEach((b,i)=>{const k=Math.max(0,Math.min(1,(TL.q-i*1.05)/.35));b.w=.985*(1-k*k*(3-2*k))});if(TL.q>TL.b.length*1.05+.6){TL.on=0;TL.b=[];TL.m0=0;TL.t=30+R()*34-lapD*2.5}}
/* ---- which parts of the main hall have no light left ---- */
const DZ=[[],[[0,-43,17]],[[0,-43,17],[0,45,15]],[[0,-43,19],[0,24,13],[0,48,12]],[[0,-46,19],[0,-22,14],[0,22,14],[0,48,14]],[[0,-46,20],[0,-20,15],[0,27,17]],[]],DB=[];
function blobStep(dt){const T_=DZ[lapD]||[],away=!G.con.visible;for(let i=0;i<4;i++){const b=DB[i]=DB[i]||{x:0,z:0,r:1,w:0},t=T_[i];if(t&&(b.w<=0||away)){b.x=t[0];b.z=t[1];b.r=-t[2]}const w=t&&b.x==t[0]&&b.z==t[1]?.875:0;b.w=away?w:b.w+Math.max(-dt*.7,Math.min(dt*.7,w-b.w))}
 let n=0;const V=U.uBl.value;for(const b of[...DB,...TL.b])if(b.w>.002&&n<NB)V[n++].set(b.x,b.z,b.r,b.w);U.uBn.value=calm?Math.min(n,4):n}
/* ---- counting ---- */
let escV=1,escT=0;
function lapSet(n){lap=n;lapD=n<LSEQ.length?LSEQ[n]:LSEQ[1+(n-1)%(LSEQ.length-1)];escV=lapD==2||lapD==3||lapD==5?0:1;for(const c of conv)if(c[9]&&c[2]>-60&&c[3]<60){if(!c.v0)c.v0=[c[4],c[5]];c[4]=c.v0[0]*escV;c[5]=c.v0[1]*escV}for(const c of CR){c.st=0;c.gone=0}if(lapD>1)for(const q of pics)if(q.m.parent==G.con){q.s=lapD==6?2:Math.max(q.s,lapD>3?3:1);q.m.geometry=picG[q.k+q.s*PN]}setStalls(S&&S.loop||0)}
function lapStep(dt){escT+=dt*escV;if(!dt||!S)return;if(zoneNow!='con'&&S.ride<0){lapAway+=dt;if(lapAway>16&&!lapNew&&!G.con.visible){lapNew=1;lapSet(lap+1)}}else if(zoneNow=='con'){if(lapAway<16)lapAway=Math.max(0,lapAway-dt*.5);if(lapNew){lapNew=0;lapAway=0}else if(lapAway>=16)lapAway=0}
 gateStep();silStep(dt);crowdStep(dt);tailStep(dt);blobStep(dt)}
const stallDim=(i,n)=>{const h=Math.sin(i*41.3+n*17.7)*43758.5,q=h-Math.floor(h);return q<Math.min(.8,.42+.08*n+.06*lapD)?.03:1};
function lapInit(J){gateInit(J);silInit(J);crowdInit(J);lapSet(0)}
