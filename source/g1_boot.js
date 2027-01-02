/* Mall World. The mall, its light and its people are built ahead of time (data/), this file loads and runs them. */
'use strict';
const $=i=>document.getElementById(i),R=Math.random,T=THREE,HP=Math.PI/2;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;
if(touch)document.body.classList.add('touch');
$('keys').textContent=touch?'Left thumb skates and steers, right thumb looks around.':'WASD to skate, mouse to look, Shift for speed, Space to jump, R for skates on or off, E to ride a swan, M for the map.';
T.ColorManagement.enabled=true;
/*PLACES*/
/* ---------- loading ---------- */
let got=0,all=0;const prog=()=>{const p=Math.min(99,Math.round(got/all*100));$('play').textContent=`Opening the mall, ${p}%`};
const SIZE=/*SIZES*/{};
async function pull(u){const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);if(!r.body||!r.body.getReader){const b=await r.arrayBuffer();got+=SIZE[u]||0;prog();return b}const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;got+=value.length;prog()}const o=new Uint8Array(n);let k=0;for(const c of ch){o.set(c,k);k+=c.length}return o.buffer}
/* binary data travels as base64 inside .json so that every viewer can load it */
const b64=b=>{const s=atob(new TextDecoder().decode(b).replace(/"/g,'')),n=s.length,o=new Uint8Array(n);for(let i=0;i<n;i++)o[i]=s.charCodeAt(i);return o.buffer};
const inflate=async b=>{const d=new Uint8Array(b);if(d[0]!=31||d[1]!=139)return b;return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
/* quality: 2 desktop, 1 phone, 0 slow */
let weak=false;try{weak=localStorage.getItem('mw-weak')=='1'}catch(e){}
/* the screen gets dpr pixels. The mall itself is drawn with fewer when there are a great many (part), and the missing ones are filled in from the pictures before */
const Q={lvl:weak?0:touch?1:2,k:1,up:0,get dpr(){return Math.min(devicePixelRatio||1,this.lvl?2:1.25)},part(n){return Math.max(this.lvl?.5:.45,Math.min(1,Math.sqrt([.34e6,.68e6,2.7e6][this.lvl]*this.k/n)))},get rf(){return[.3,.46,.6][this.lvl]}};
const canvas=$('c'),ren=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,depth:false});ren.outputColorSpace=T.LinearSRGBColorSpace;ren.autoClear=true;ren.info.autoReset=false;
/* if the graphics memory runs out, come back once with lighter settings */
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!weak){try{localStorage.setItem('mw-weak','1');location.reload();return}catch(_){}}$('title').classList.add('on');$('intro').textContent='Your device ran out of graphics memory. Close other apps or tabs and reload the page.'});
const maxA=Math.min(touch?8:16,ren.capabilities.getMaxAnisotropy());
async function image(u,o={}){const b=await pull(u),bl=new Blob([b],{type:u.endsWith('webp')?'image/webp':'image/jpeg'});let bm;const big=touch&&/maple|parq|peel|worn|cosmic|terr|grass|stone|wood|oldvct|slat|(ceil|vct|lino)_n/.test(u)&&!/lm|lk/.test(u);const op={imageOrientation:o.top?'none':'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'};
 try{bm=await createImageBitmap(bl,op);if(big&&bm.width>1024||weak&&bm.width>=1024&&!/lm|lk/.test(u)){const h=await createImageBitmap(bm,{resizeWidth:bm.width/2,resizeHeight:bm.height/2,resizeQuality:'high'});bm.close();bm=h}}catch(e){bm=await new Promise((r,j)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');if(!o.top){g.translate(0,i.height);g.scale(1,-1)}g.drawImage(i,0,0);r(c)};i.onerror=j;i.src=URL.createObjectURL(bl)})}
 const t=new T.Texture(bm);t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=o.clamp?T.ClampToEdgeWrapping:T.RepeatWrapping;t.generateMipmaps=!o.nomip;t.minFilter=o.nomip?T.LinearFilter:T.LinearMipmapLinearFilter;t.anisotropy=o.nomip?1:maxA;t.needsUpdate=true;return t}
/* ---------- shared uniforms ---------- */
/* how bright the whole mall is: 1 is fully lit */
const DIM=.64;
const FU=[1,1,1],U={uCam:{value:new T.Vector3()},uFog:{value:new T.Color(.3,.24,.2)},uFN:{value:new T.Vector2(16,130)},uPass:{value:0},uWr:{value:1},uCw:{value:.6},uPb:{value:[...Array(6)].map(()=>new T.Vector3(.5,.5,.5))},uPk:{value:[1,1,1,1,1,1]},uCs:{value:[...Array(9)].map(()=>new T.Vector4())},uCn:{value:0},uH:{value:0},uT:{value:0},uMir:{value:1},uRefl:{value:1},uRes:{value:new T.Vector2()},uF:{value:new T.Vector3(1,1,1)},tRefl:{value:null},tEnv:{value:null},tEnv2:{value:null},uEk:{value:1},uRk:{value:.5},uLb:{value:0},uFr:{value:0},uBd:{value:null},uBq:{value:0},uPm:{value:0},uLp:{value:null},uLc:{value:null},uLn:{value:0},tNoise:{value:null},uFine:{value:1},uPo:{value:new T.Vector4(-4.55,6.45,4,59.6)},uEM:{value:5}};
const scene=new T.Scene(),root=new T.Group();scene.add(root);root.matrixAutoUpdate=false;const cam=new T.PerspectiveCamera(72,1,.07,170);cam.rotation.order='YXZ';
const G={},TXR={},lit=[],V3=(x,y,z)=>new T.Vector3(x,y,z);for(const z of ZK){G[z]=new T.Group();root.add(G[z])}
/* how each surface behaves: bump, roughness scale, reflectivity, live floor reflection */
const MT={maple:[.7,1.1,.042,1],worn:[1.3,.9,.045,1,'PUDDLE'],parq:[.8,.72,.045,1],peel:[1.4,1,.03],stone:[1,.95,.035],brick:[1.3,1,.03],tile:[.7,.8,.05,1],pool:[.7,1.6,.04,0,'POOL'],cosmic:[1.2,1,.02],carpet:[1.2,1,.02],stripe:[.7,1,.035],lino:[.5,1,.045,1],wood:[.5,.9,.04],cpt:[1.2,1,.02],ocpt:[1.1,1,.02],ofab:[.8,1,.02],ptile:[.8,.9,.045,1],wtile:[.75,.8,.05,1],wtilc:[.75,.8,.05,0,'CAUS'],wpool:[.6,1.3,.04,0,'POOL'],vct:[.4,.95,.045,1],oldvct:[1.2,.95,.045,1,'PUDDLE'],rcpt:[1.25,1,.012],slat:[1,1,.03],loop:[1.3,1,.02],lock:[1,1,.05],plat:[1,.75,.045,1],metro:[.9,1,.05],sand:[1.2,1,.02],plank:[1,.85,.04,1],ceil:[1,1,.02],wall:[.7,1,.03],terr:[.5,.9,.05,1],grass:[1.4,1,.02]};
/* how many lamps can put a highlight on things */
const NLS=touch?3:6;U.uLp.value=[...Array(NLS)].map(()=>new T.Vector4(0,0,0,1));U.uLc.value=[...Array(NLS)].map(()=>new T.Vector4());
/* your shadow: how many rods you are made of, and how many lamps throw it. NRF: how many looks the floor takes at its reflection */
const NBD=touch?4:8,NSH=touch?2:3,NRF=touch?2:4,LITD={NLS,NBD,NSH,NRF,TAA:1};U.uBd.value=[...Array(NBD*2)].map(()=>new T.Vector4());
const mats={};let W;
function material(m,pg,circ){const k=m+'|'+pg+'|'+circ;if(mats[k])return mats[k];const d={},u={...U,uQo:{value:V3(0,0,0)},uQs:{value:V3(1,1,1)}};let vs=SH.vs,fs=SH.fs,o={};
 if(m=='glow'||m.startsWith('neon')||m=='artem'){fs=SH.glow;const g={glow:[1.5,1.5,1.5],neon:[2.6,2.6,2.6],neonV:[2.4,2.4,2.4],neonExit:[2.4,2.4,2.4],artem:[.95,.95,.95]}[m];u.uGain={value:V3(...g)};u.uFl={value:V3(1,1,1)};if(m!='glow'&&m!='artem')d.NEON=1;if(m=='artem'){d.TEXD=d.UVS=1;u.tMap={value:TXR.art};u.uUl={value:new T.Vector2()};u.uUs={value:new T.Vector2(1,1)}}}
 else if(m=='glass'){fs=SH.glass;o={transparent:true,depthWrite:false,side:T.DoubleSide}}
 else{Object.assign(d,LITD);if(pg>=0){d.LM=1;u.tLm={value:TXR['lm'+pg]};if(circ){d.CIRC=1;u.tLk={value:TXR['lk'+pg]}}}else if(circ)d.CIRC=1;
  if(MT[m]){const p=MT[m];d.TEXD=d.NRM=d.UVS=1;const t={pool:'tile',wpool:'wtile',wtilc:'wtile'}[m]||m;u.tMap={value:TXR[t]};u.tNrm={value:TXR[t+'_n']};u.uMat={value:V3(p[0],p[1],p[2])};if(p[3])d.PLANAR=1;if(p[4]){d[p[4]]=1;u.tWater={value:TXR.water}}}
  else if(m=='art'||m=='prod'){d.TEXD=d.UVS=1;u.tMap={value:TXR[m]}}
  else if(/frond|willow|ivy|fern/.test(m)){d.TEXD=d.UVS=d.CARD=1;u.tMap={value:TXR[m]};o.side=T.DoubleSide}
  else if(m=='folk')d.NEAR=1;else if(m=='cloth'){d.CLOTH=1;o.side=T.DoubleSide;d.PLANAR=1}else{o.side=T.DoubleSide;d.PLANAR=1}
  if(d.UVS){u.uUl={value:new T.Vector2()};u.uUs={value:new T.Vector2(1,1)}}}
 const x=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,defines:d,...o});x.name=k;return mats[k]=x}
/* ---------- unpacking ---------- */
const undelta=(b,o,n,c)=>{const s=new Uint8Array(b,o,n*c*2),r=new Uint16Array(n*c),N=n*c;for(let k=0;k<c;k++){let a=0;for(let i=0;i<n;i++){const j=k*n+i,z=s[j]|s[N+j]<<8;a=a+(z&1?-((z+1)>>1):z>>1)&65535;r[i*c+k]=a}}return r};
const undb=(b,o,n,C)=>{const s=new C(b,o,n*4),r=new C(n*4);for(let k=0;k<4;k++){let a=0;for(let i=0;i<n;i++){a=a+s[k*n+i];r[i*4+k]=a;a=r[i*4+k]}}return r};
/* once a mesh is on the graphics card the copy in memory can go */
const freed=function(){this.array=new this.array.constructor(0)};
function geometry(e,b){const g=new T.BufferGeometry(),n=e.nv,p3=undelta(b,e.p,n,3),p=new Uint16Array(n*4);for(let i=0;i<n;i++){p[i*4]=p3[i*3];p[i*4+1]=p3[i*3+1];p[i*4+2]=p3[i*3+2]}
 g.setAttribute('position',new T.BufferAttribute(p,4,true));g.setAttribute('nrm',new T.BufferAttribute(undb(b,e.n,n,Int8Array),4,true));g.setAttribute('col',new T.BufferAttribute(undb(b,e.c,n,Uint8Array),4,true));if(e.l!==undefined)g.setAttribute('lit',new T.BufferAttribute(undb(b,e.l,n,Uint8Array),4,true));if(e.k!==undefined)g.setAttribute('cir',new T.BufferAttribute(undb(b,e.k,n,Uint8Array),4,true));if(e.u!==undefined)g.setAttribute('uv0',new T.BufferAttribute(undelta(b,e.u,n,2),2,true));if(e.lu!==undefined)g.setAttribute('lm',new T.BufferAttribute(undelta(b,e.lu,n,2),2,true));
 const s=new Uint8Array(b,e.i,e.ni*2),I=n>65535?new Uint32Array(e.ni):new Uint16Array(e.ni);let a=0;for(let i=0;i<e.ni;i++){const z=s[i]|s[e.ni+i]<<8;a+=z&1?-((z+1)>>1):z>>1;I[i]=a}g.setIndex(new T.BufferAttribute(I,1));
 const h=e.sc.map(v=>v/2);g.boundingSphere=new T.Sphere(V3(e.lo[0]+h[0],e.lo[1]+h[1],e.lo[2]+h[2]),Math.hypot(...h));g.boundingBox=new T.Box3(V3(...e.lo),V3(...e.lo.map((v,i)=>v+e.sc[i])));if(e.z!='dyn'){for(const k in g.attributes)g.attributes[k].onUpload(freed);g.index.onUpload(freed)}return g}
/* two places never end: the hallways downstairs and the offices upstairs. A few pieces are built; T says which one stands at step n of the walk, k are laid out at a time,
   and you are moved back one piece whenever you get far enough. S.hl and S.ol are how many steps you have been moved */
const LP={halls:{o:26,L:24,s:1,k:6,v:'hl',y:0,T:n=>n<=0?0:[1,2,3,1,2,4,3,2][(n-1)%8]},office:{o:-26,L:20,s:-1,k:7,v:'ol',y:6,T:n=>n<=0?0:[1,1,2,1,2,2][(n-1)%6]},
 /* the pools. all but the first are built 400 m off to the side */water:{o:-26,L:24,s:-1,k:6,v:'wl',y:0,dz:400,T:n=>n<=0?0:[1,2,4,3,5,1,4,2,5,3][(n-1)%10]}};
const inPool=(x,z,y)=>zoneNow=='water'&&x<-26&&x>-170&&z>-30&&z<14&&y<12,lpS=x=>Math.max(0,Math.min(5,Math.floor((-26-x)/24))),lpDz=x=>LP.water.T(lpN('water')+lpS(x))?400:0;
const lpN=z=>S&&S[LP[z].v]||0,lpX=(z,x)=>{const q=LP[z],p=Math.max(0,Math.min(q.k-1,Math.floor((x-q.o)*q.s/q.L)));return x+(q.T(lpN(z)+p)-p)*q.L*q.s},hL=()=>lpN('halls');
const pieces=[];/* every static mesh, with what is needed to decide when to draw it */
/* Brightwell's stands PD metres away from its own front door. From the hall it is drawn in the doorway and nowhere else, and what is really behind that wall is left out there */
const PD=200,PZ=59.6;let portalOn=0;const pMode=z=>!portalOn?0:z=='bright'?1:z=='river'||z=='wind'?2:0;
const setQ=(m,e)=>{m.onBeforeRender=(r,s,c,g,mt)=>{U.uPm.value=pMode(e.z=='dyn'?m.userData.z:e.z);if(e.ct)g.setDrawRange(0,m.cut?e.ct[m.cut-1]:Infinity);const u=mt.uniforms;u.uQo.value.fromArray(e.lo);u.uQs.value.fromArray(e.sc);if(u.uUl&&e.ul){u.uUl.value.fromArray(e.ul);u.uUs.value.fromArray(e.us)}U.uSd.value=e.s>=3000&&stD[e.s]||1;mt.uniformsNeedUpdate=true};m.onAfterRender=()=>{U.uSd.value=1}};
function place(e,b){const wd=e.z=='wind',ci=(e.z=='dept'||e.z=='river'||wd&&e.pg<0)&&!/glow|neon|glass|artem/.test(e.m)?1:0,mt=material(e.m,e.pg,ci),g=geometry(e,b),hl=LP[e.z],per=e.z=='food'||hl?(e.s<1000?e.s:Math.floor((e.s-1000)/4)):0;const n=hl?hl.k:e.z=='food'&&per==1?3:1;
 for(let k=0;k<n;k++){if(hl&&!per&&k)break;const m=new T.Mesh(g,mt),ox=hl?(k-per)*hl.L*hl.s:k*24,oz=hl&&hl.dz&&per?-hl.dz:0;m.position.set(ox,0,oz);m.matrixAutoUpdate=false;m.updateMatrix();setQ(m,e);if(e.m=='glass')m.renderOrder=20;const c=g.boundingSphere.center.clone();c.x+=ox;c.z+=oz;G[e.z].add(m);pieces.push({m,c,e,hp:hl?k:-1,ht:per,r:g.boundingSphere.radius,sh:e.s>=3000?e.s:0,up:e.z=='dept'?(e.s==2990?-1:e.s==2991?1:0):AK.includes(e.z)&&e.s>=2600?(e.s&1?1:-1):0,d:e.s>=3000?0:e.s>=2600&&e.s<2700?44:e.s>=1000?(/neon|glow/.test(e.m)?60:e.m=='folk'?46:27):0,z:e.z,mt:e.m})}}
const dynE={},dynG={};
/* light for things that move */
const probe=(()=>{const o={t:V3(0,0,0),s:V3(0,0,0),b:V3(0,0,0)},ci=[[.94,1.05,.9],[1.08,1,.84],[.9,1.01,1.09]];const one=(g,x,z,w)=>{const[,x0,z0,,st,nx,nz,of]=g,fx=Math.max(0,Math.min(nx-1.001,(x-x0)/st)),fz=Math.max(0,Math.min(nz-1.001,(z-z0)/st)),i=fx|0,j=fz|0,a=fx-i,b=fz-j;let sw=0;const A=new Float32Array(9);for(const[q,e,ww]of[[0,0,(1-a)*(1-b)],[1,0,a*(1-b)],[0,1,(1-a)*b],[1,1,a*b]]){const k=(of+(j+e)*nx+i+q)*18,P=W.pr;let l=0;const v=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++){let y=P[k+r*6+c]**2;for(let f=0;f<3;f++)y+=P[k+r*6+3+f]**2*FU[f]*ci[f][c];v.push(y);l+=y}const h=ww*(l<.0035?.02:1)+1e-5;sw+=h;for(let r=0;r<9;r++)A[r]+=v[r]*h}const m=5/65025/sw*w*DIM;o.t.x+=A[0]*m;o.t.y+=A[1]*m;o.t.z+=A[2]*m;o.s.x+=A[3]*m;o.s.y+=A[4]*m;o.s.z+=A[5]*m;o.b.x+=A[6]*m;o.b.y+=A[7]*m;o.b.z+=A[8]*m};
 return(x,y,z,zn)=>{o.t.set(0,0,0);o.s.set(0,0,0);o.b.set(0,0,0);if(zn=='food'&&x>75)x=51+(x-51)%24;if(LP[zn]){if(zn=='water'&&lpDz(x)){x=lpX(zn,x);z+=400;zn='waterF'}else x=lpX(zn,x)}const g=W.grids.filter(q=>q[0]==zn);if(!g.length)return o;if(g.length==1)one(g[0],x,z,1);else{const k=Math.max(0,Math.min(1,(y+1-g[0][3])/(g[1][3]-g[0][3])));if(k<1)one(g[0],x,z,1-k);if(k>0)one(g[1],x,z,k)}return o}})();
const zoneAt=(x,y,z)=>{if(y>18)return'third';if(inPool(x,z,y))return'water';for(const k of ZK){if(k=='con')continue;if(k=='wind'){if(y<5.6&&inW(x,z))return k;continue}const b=Z[k].b;if(x>b[0]&&x<b[2]&&z>b[1]&&z<b[3]&&(k=='dept'||k=='water'||AK.includes(k)||(y>=5?1:0)==Z[k].l))return k}return'con'};
function dynMat(o={}){const u={...U,uQo:{value:V3(0,0,0)},uQs:{value:V3(1,1,1)},uTop:{value:V3(.8,.7,.6)},uSide:{value:V3(.5,.45,.4)},uBot:{value:V3(.3,.25,.2)}},d={PLANAR:1,MSK:'.5',...LITD};if(o.pal){d.PID=1;u.uPal={value:[...Array(8)].map((_,i)=>{const c=o.pal[i]===undefined?0x888888:o.pal[i];return V3((c>>16)/255,(c>>8&255)/255,(c&255)/255)})};u.uHide={value:0}}if(o.near)d.NEAR=1;return new T.ShaderMaterial({vertexShader:SH.dvs,fragmentShader:SH.dfs,uniforms:u,defines:d,side:T.DoubleSide})}
const shine=(mt,x,y,z,zn)=>{const p=probe(x,y,z,zn||zoneAt(x,y,z)),u=mt.uniforms;u.uTop.value.copy(p.t);u.uSide.value.copy(p.s);u.uBot.value.copy(p.b)};
function thing(n,mt,count){const e=dynE[n],g=dynG[n]||(dynG[n]=geometry(e,W.bin)),m=count?new T.InstancedMesh(g,mt||dynMat(),count):new T.Mesh(g,mt||dynMat());setQ(m,e);if(count)m.frustumCulled=false;return m}
