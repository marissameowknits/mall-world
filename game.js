(()=>{
/* Mall World. The mall, its light and its people are built ahead of time (data/), this file loads and runs them. */
'use strict';
const $=i=>document.getElementById(i),R=Math.random,T=THREE,HP=Math.PI/2;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;
if(touch)document.body.classList.add('touch');
$('keys').textContent=touch?'Left thumb skates and steers, right thumb looks around.':'WASD to skate, mouse to look, Shift for speed, Space to jump, E to ride a swan, M for the map.';
T.ColorManagement.enabled=true;
const Z={
 con:{n:'Main hall',b:[-26,-60,26,60],y:0,amb:[.42,.38,.35],sp:[-2.6,0,53,-.06],l:0},
 dept:{n:"Vesper's",b:[-26,-100,26,-60],y:0,amb:[.17,.175,.2],sp:[5,0,-64,0],l:0},
 food:{n:'Food Court',b:[26,-26,122,14],m:[26,-26,66,14],y:0,amb:[.36,.3,.27],sp:[29,0,-6,-1.57],l:0},
 river:{n:'Harlan Drug',b:[-4.9,60,42,142],m:[13,60,38,102],y:0,amb:[.4,.37,.43],sp:[6.4,0,64,3.14],l:0},
 cine:{n:'Cinema 8',b:[26,-26,66,14],y:6,amb:[.36,.27,.36],sp:[29,6,-6,-1.57],l:1},
 water:{n:'Pools',b:[-66,-30,-26,14],y:0,amb:[.36,.44,.46],sp:[-28,0,-6,1.57],l:0},
 office:{n:'Offices',b:[-106,18,-26,54],y:6,amb:[.28,.21,.16],sp:[-28,6,36,1.57],l:1},
 halls:{n:'Hallways',b:[26,18,170,54],m:[26,18,66,54],y:0,amb:[.36,.38,.34],sp:[28,0,30,-1.57],l:0},
 beach:{n:'Indoor Beach',b:[26,18,66,54],y:6,amb:[.6,.46,.42],sp:[28,6,30,-1.57],l:1},
 wind:{n:'More mall',b:[-135,-110,-4.9,130],y:0,amb:[.1,.1,.1],sp:[-9.6,0,63,3.14],l:0},
 hollis:{n:'Hollis & Grant',b:[-50.63,102.98,-9.83,136.98],y:0,amb:[.16,.14,.11],sp:[-30.2,0,104.5,3.14],l:0},
 weldon:{n:"Weldon's",b:[-147.1,-16.67,-113.1,24.13],y:0,amb:[.14,.145,.16],sp:[-115,0,3.7,1.57],l:0},
 bright:{n:"Brightwell's",b:[-19.45,259.4,21.35,298],y:0,amb:[.16,.145,.12],m:[-5.6,60,11,102],sp:[.95,0,266,3.14],l:0}};
Z.third={n:'Floor 3',b:[-26,-60,26,60],y:24,amb:[.2,.17,.16],sp:[11,24,-42,1.57],l:2};const ZK=Object.keys(Z);
/* the winding part wraps around the outside of everything else */
/* the two open department stores stand on the outer side of it, two floors each */
const AK=['hollis','weldon','bright'],inA=(x,z)=>{for(const k of AK){const b=Z[k].b;if(x>b[0]&&x<b[2]&&z>b[1]&&z<b[3])return true}return false};
const inW=(x,z)=>!inA(x,z)&&(z>60&&x<-4.9||x<-26&&(z<-30.5||z>54.5||x<-66.5));



/* ---------- loading ---------- */
let got=0,all=0;const prog=()=>{const p=Math.min(99,Math.round(got/all*100));$('play').textContent=`Opening the mall, ${p}%`};
const SIZE={"tex/grass.jpg":277638,"tex/stripe.jpg":39119,"tex/mn_sheet.jpg":482494,"tex/lm2.jpg":247718,"tex/lm5.jpg":155191,"tex/plank_n.jpg":93711,"tex/mn_sheet2.jpg":382465,"tex/fern.webp":8222,"tex/oldvct.jpg":208642,"tex/rcpt.jpg":125536,"tex/vct.jpg":179203,"tex/water.jpg":182541,"tex/willow.webp":28942,"tex/ceil_n.jpg":890374,"tex/lock_n.jpg":98780,"tex/tile.jpg":39705,"tex/lk2.jpg":247917,"tex/stone.jpg":64783,"tex/peel.jpg":266224,"tex/ofab.jpg":82389,"tex/lm3.jpg":357501,"tex/wtile_n.jpg":418462,"tex/parq_n.jpg":512383,"tex/brick.jpg":64951,"tex/lm1.jpg":20330,"tex/metro_n.jpg":62615,"tex/ocpt.jpg":301946,"tex/art.jpg":1436746,"tex/plank.jpg":49091,"tex/stripe_n.jpg":189165,"tex/wood.jpg":206875,"tex/mn_coat.jpg":427167,"tex/loop.jpg":109330,"tex/plat.jpg":69873,"tex/slat_n.jpg":85582,"tex/cpt.jpg":392342,"tex/maple_n.jpg":2327230,"tex/wtile.jpg":85561,"tex/lm6.jpg":158242,"tex/parq.jpg":209608,"tex/covers.jpg":444039,"tex/cosmic_n.jpg":248607,"tex/grass_n.jpg":275030,"tex/ptile.jpg":145512,"tex/sil.jpg":125420,"tex/ptile_n.jpg":218181,"tex/mn_dress.jpg":437844,"tex/loop_n.jpg":278150,"tex/mn_mann1.jpg":411274,"tex/lm7.jpg":141864,"tex/terr.jpg":277668,"tex/prod.jpg":3068850,"tex/cosmic.jpg":244447,"tex/rcpt_n.jpg":1073271,"tex/plat_n.jpg":208239,"tex/lm0.jpg":705407,"tex/ocpt_n.jpg":980320,"tex/metro.jpg":33797,"tex/lino.jpg":173420,"tex/pics.jpg":894441,"tex/ivy.webp":19750,"tex/wall_n.jpg":259482,"tex/lm4.jpg":273165,"tex/tile_n.jpg":75508,"tex/terr_n.jpg":31884,"tex/lino_n.jpg":253245,"tex/mn_mann0.jpg":293014,"tex/peel_n.jpg":666869,"tex/frond.webp":15374,"tex/mn_jacket.jpg":428613,"tex/stone_n.jpg":237705,"tex/carpet_n.jpg":248787,"tex/carpet.jpg":284934,"tex/sand_n.jpg":255088,"tex/ofab_n.jpg":261319,"tex/vct_n.jpg":253252,"tex/maple.jpg":940110,"tex/wall.jpg":22897,"tex/noise.jpg":189328,"tex/mn_hoodie.jpg":428319,"tex/mn_you.jpg":442626,"tex/brick_n.jpg":281624,"tex/cpt_n.jpg":1187723,"tex/sand.jpg":64844,"tex/oldvct_n.jpg":942877,"tex/ceil.jpg":290159,"tex/wood_n.jpg":372849,"tex/lock.jpg":26466,"tex/slat.jpg":39898,"data/mall-data2.json":17371050,"data/mall.json":664928,"data/people.json":18793,"data/mall-data.json":17371050,"data/people-data.json":3417774};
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
/* ---------- people, swans, water and everything else that moves ---------- */
let L_,you,shade,screenM,wheel,cabins=[],steps=[],tubesM=[],fallM,jets,flies,dust,ball,rtFilm,koi,shadowG,shadowM;
const stalls=[],mann=[],drift=[],ride=[],waters=[],blobs=[],beams=[],puffs=[],lifts=[],conv=[],solids=[];let boatC,boatL;
const SK=[0xe9bf9c,0xb98560,0x8a5a3e,0xf3d3b4];
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c},ctex=(w,h,f,rep)=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=maxA;return t},fill=(g,c,w=256,h=256)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
/* food designs */
const el=(g,c,x,y,a,b=a,r=0,s=0,t=6.3)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,s,t);g.fill()},ln=(g,c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()},bowl=(g,c,f)=>{el(g,c,0,4,38,28,0,0,3.15);el(g,'#fff6e6',0,4,38,9);el(g,f,0,4,33,7)};
const FD={noodle:g=>{bowl(g,'#c23b2a','#f0c463');for(let i=0;i<7;i++)ln(g,'#ffe08f',2.5,-26+i*8,4,-22+i*8,-3,-18+i*8,4);el(g,'#fff',12,1,8,4);el(g,'#ffa530',12,1,3.5,2);ln(g,'#7a4a2a',3,6,-2,34,-36);ln(g,'#7a4a2a',3,0,-2,26,-38)},
dog:g=>{el(g,'#c98343',0,8,42,14);el(g,'#b5432f',0,-1,46,9);el(g,'#e0a05a',0,12,42,11,0,0,3.15);const p=[];for(let i=0;i<17;i++)p.push(-38+i*4.8,-3+(i%2?4:-4));ln(g,'#ffd23a',3.5,...p)},
soup:g=>{bowl(g,'#2f7f80','#e8793a');el(g,'#fff1d6',-4,3,10,2.5);for(const x of[-14,0,14])ln(g,'#ffffffaa',3,x,-10,x+5,-18,x-3,-26,x+3,-36)},
corn:g=>{g.save();g.rotate(-.5);el(g,'#f5c431',0,0,44,14);for(let i=0;i<13;i++)for(let j=-2;j<3;j++)el(g,'#ffdf6e',-36+i*6,j*5,2.3);el(g,'#4c8b46',26,10,26,8,-.3);el(g,'#5fa352',28,-9,24,7,.3);g.restore()},
glob:g=>{el(g,'#fff6e6',0,16,46,13);for(const[x,y]of[[-22,10],[-6,14],[10,14],[25,9],[-14,-2],[3,0],[18,-2],[-4,-13],[9,-13]]){el(g,'#d9661c',x,y,10,9);el(g,'#ffa04a',x-3,y-3,4,3)}},
pizza:g=>{g.fillStyle='#ffcf5e';g.beginPath();g.moveTo(-36,-22);g.lineTo(36,-22);g.lineTo(2,38);g.fill();ln(g,'#c98343',11,-36,-24,-12,-30,12,-30,36,-24);for(const[x,y]of[[-16,-10],[10,-12],[0,6],[3,22]]){el(g,'#b5321f',x,y,7);el(g,'#d85a40',x-2,y-2,2.5)}},
burger:g=>{el(g,'#d98e45',0,-10,38,22,0,3.14,6.29);g.fillStyle='#d8261c';g.fillRect(-38,-9,76,5);g.fillStyle='#6a3319';g.fillRect(-39,1,78,10);g.fillStyle='#ffc93a';g.fillRect(-38,-3,76,4);ln(g,'#5fa352',5,-39,-3,-26,2,-13,-3,0,2,13,-3,26,2,39,-3);el(g,'#d98e45',0,12,37,13,0,0,3.15);for(let i=0;i<7;i++)el(g,'#fff1d6',-22+i*7.5,-20+(i%2)*-5,2.2,1.3)},
roll:g=>{el(g,'#b5703a',0,2,36,30);const p=[];for(let a=0;a<19;a+=.3)p.push(Math.cos(a)*a*1.75,2+Math.sin(a)*a*1.45);ln(g,'#6a3a1c',5,...p);ln(g,'#fff6e6',4,-28,-14,-10,8,4,-18,16,12,28,-8)},
potato:g=>{el(g,'#a8713f',0,4,42,24,-.12);el(g,'#f7dd92',0,-2,26,10,-.12);g.fillStyle='#ffd23a';g.fillRect(-8,-11,16,9);for(const[x,y]of[[-24,12],[22,14],[4,20]])el(g,'#7a4d28',x,y,2.5)},
sushi:g=>{for(const x of[-28,2,30]){el(g,'#1f3a34',x,8,15,17);el(g,'#fffaf0',x,1,14,11);el(g,x==2?'#ff8a5a':'#e0503c',x,1,6,5);el(g,'#5fa352',x+4,3,2.5)}},
taco:g=>{el(g,'#5fa352',0,0,40,28,0,3.14,6.29);for(let i=0;i<7;i++)el(g,['#d8261c','#5fa352','#ffd23a'][i%3],-30+i*10,-18-Math.sin(i/6*3.14)*10,7);el(g,'#eebb52',0,14,42,32,0,3.14,6.29);for(let i=0;i<6;i++)el(g,'#d59c37',-22+i*9,4-(i%2)*7,2)},
cone:g=>{g.fillStyle='#d99a50';g.beginPath();g.moveTo(-15,2);g.lineTo(15,2);g.lineTo(0,42);g.fill();ln(g,'#b5743a',1.5,-9,2,5,28);ln(g,'#b5743a',1.5,9,2,-5,28);el(g,'#ff9ec4',-9,-6,14);el(g,'#9fe8dc',10,-7,14);el(g,'#fff1d6',0,-22,14);el(g,'#d8261c',0,-37,5)}};
const DS=[['Golden Wok','noodle'],['Boardwalk Dogs','dog'],['Soup & Salad','soup'],['Roasted Corn','corn'],['China Garden','glob'],['Napoli Pizza','pizza'],['Burger Grill','burger'],['Cinnamon Rolls','roll'],['Baked Potatoes','potato'],['Sakura Sushi','sushi'],['Taco Fiesta','taco'],['Frosty Cone','cone']];
function designs(){const cap=['Combo 1','Combo 2','Combo 3','Kids meal'],pr=['$3.99','$4.49','$5.25','$2.79','$6.50','$3.25'];DS.forEach((d,i)=>{const c=['#ff7a5e','#4fe0cf','#ffd45e','#ff9ec4'][i%4];
 d.s=ctex(768,94,(g,w,h)=>{fill(g,['#3a120c','#0a2b30','#3a240a','#36101f'][i%4],w,h);g.textAlign='center';g.textBaseline='middle';g.shadowColor=c;g.shadowBlur=20;g.font=`62px Shrikhand,Georgia,serif`;g.fillStyle=c;g.fillText(d[0],w/2,h*.53);g.fillText(d[0],w/2,h*.53);g.shadowBlur=3;g.fillStyle='#fffaf0';g.globalAlpha=.7;g.fillText(d[0],w/2,h*.53);g.globalAlpha=1;g.shadowBlur=0;for(const x of[60,w-60]){g.save();g.translate(x,h/2);FD[d[1]](g);g.restore()}});
 d.m=ctex(1024,170,(g,w,h)=>{fill(g,'#fff4dc',w,h);for(let k=0;k<4;k++){const x=k*256;g.fillStyle=k%2?'#ffe6b8':'#fff4dc';g.fillRect(x,0,256,h);g.save();g.translate(x+72,82);g.scale(1.35,1.35);if(k==2)g.scale(1.15,1.15);FD[d[1]](g);g.restore();g.fillStyle='#4a1512';g.textAlign='left';g.font='800 21px Outfit,Arial';cap[k].split(k==3?'\'s ':/(?<=4) /).forEach((s,q)=>g.fillText(s,x+140,62+q*25));g.fillStyle='#b5321f';g.font='800 27px Outfit,Arial';g.fillText(pr[(i+k*5)%6],x+140,124)}g.fillStyle='#1f6d6e';for(const x of[0,254,510,766,1018])g.fillRect(x,0,6,h);g.fillRect(0,0,w,7);g.fillRect(0,h-7,w,7)})})}
const setStalls=n=>stalls.forEach(([a,b,i])=>{const d=DS[(i+2*n)%12];if(!a.material.map){a.material.map=d.s;b.material.map=d.m;a.material.needsUpdate=b.material.needsUpdate=true}a.material.map=d.s;b.material.map=d.m;a.material.color.setScalar(1.35);b.material.color.setScalar(.62)});

function buildScene(){
 const J=W.j,b=W.bin;W.grids=J.grids;W.pr=new Uint8Array(b,J.probes,J.np*18).slice();const so=new Float32Array(b,J.solids,J.ns*6);for(let i=0;i<J.ns;i++)solids.push([...so.subarray(i*6,i*6+6)]);conv.push(...J.conv);lifts.push(...J.lifts);U.uEM.value=J.EM*DIM;
 for(const e of J.mesh)e.z=='dyn'?dynE[e.m]=e:place(e,b);
 const D=o=>{root.add(o);return o};
 /* water */
 const wm=(flow,deep,clear)=>new T.ShaderMaterial({vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:SH.water,uniforms:{...U,tWater:{value:TXR.water},uFlow:{value:new T.Vector2(...flow)},uDeep:{value:V3(...deep)},uClear:{value:clear},uRp:RP},transparent:true,depthWrite:false});
 const cw=wm([0,.5],[.012,.075,.1],.5),rw=wm([0,.42],[.008,.034,.042],1.5),pw=wm([.03,.02],[.035,.23,.24],.36),sw=wm([-.3,.05],[.02,.12,.14],1.2);pw.defines={POOLS:1};pw.uniforms.uPb=U.uPb;pw.uniforms.uPk=U.uPk;const flat=(z,m,x0,z0,x1,z1,y=-.3)=>{const q=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),m);q.rotation.x=-HP;q.position.set((x0+x1)/2,y,(z0+z1)/2);q.renderOrder=10;q.onBeforeRender=(r,s,c,g,mt)=>{U.uPm.value=pMode(z);mt.uniformsNeedUpdate=true};G[z].add(q);waters.push(q)};
 for(const r of[[-2.2,-60,2.2,-6],[-4.6,-6,4.6,6],[-2.2,6,2.2,40],[2.2,36,13.2,40],[9.2,40,13.2,60]])flat('con',cw,...r);flat('river',rw,9.2,60,13.2,62);flat('river',rw,8.2,62,14.2,141.4);flat('water',pw,-170,-30,-26.1,14,-.16);flat('beach',sw,49.5,18,65.8,54,5.86);
 /* you, seen when you look down */
 you=youMake();D(you);ghostInit();{const c=new T.Mesh(new T.SphereGeometry(1,24,8),dynMat({pal:[0x8e2622,0x8e2622]})),n=c.geometry.attributes.position.count;c.material.defines.MSK='0.';c.geometry.setAttribute('pid',new T.BufferAttribute(new Uint8Array(n).fill(1),1));c.scale.set(.142,.03,.108);c.position.set(0,.035,.004);you.cap=c;you.b[0].add(c)}
 /* mannequins */
 standInit();
 const put=(p,o,x)=>{const k=x.k||0,m=new T.Mesh(mGeo(o.b,k,0,x.mi||0),mannMat(o,x.wr,x.sk));G[x.zn].add(m);const q={x:p[0],y:p[1],z:p[2],y0:p[1],hx:p[0],hz:p[2],r:p[4],hr:p[4],b:o.b,k,m,mi:x.mi||0,mi0:x.mi||0,rg:x.rg||6.5,loose:x.loose,t:0,seen:0,n:0,...x};m.onBeforeRender=()=>{U.uPm.value=pMode(x.zn);U.uSd.value=q.gid&&stD[q.gid]||1};mann.push(q)};
 /* Vesper's: old, chipped, some without a head or an arm, some still under dust sheets */
 {const C=[0xc4b59e,0xb9ab98,0xcabfae,0xb09f88,0xd0c4b0],V=['0','s','d','0','t','0','0','s','d','0','0','t','0','s','c','0','d','0','s','0','t','0'],MI=[0,0,0,1,0,2,0,0,0,0,17,0,4,0,0,8,1,0,0,3,0,0];let q=0;
 J.spots.mann.forEach((p,i)=>{const t=V[i%V.length],o=t=='0'?bareM(C[i%5]):t=='s'?shM(6):t=='t'?shM(7):t=='c'?OUT.ladies[4]:OUT.ladies[[0,3,5][q++%3]];put(p,o,{zn:'dept',k:i%NS,mi:MI[i%22],wr:.62+.38*((i*7)%5)/4,loose:1,sk:t=='s'||t=='t'?0:C[i%5]})})}
 if(J.spots.wrap)for(const p of J.spots.wrap)put([p[0],p[1],p[2],0,p[3]],bareM(0xc4b59e),{zn:'dept',kd:2,ps:[0,7,8,1],wr:.8,mi:p[4]});
 {const L={hollis:[...OUT.ladies.slice(0,3),...OUT.mens.slice(0,3),OUT.coats[0],OUT.ladies[4]],bright:[OUT.ladies[1],OUT.mens[1],OUT.ladies[2],OUT.coats[2],OUT.ladies[3],OUT.mens[2],OUT.casual[1],OUT.ladies[5]],weldon:[...OUT.casual,OUT.denim[0],OUT.mens[3],OUT.coats[3],OUT.denim[2]]},n={},SK={hollis:0xe4dcd0,bright:0xefe9e0,weldon:0xd8d0c4};
 J.spots.mann2.forEach((p,i)=>{const z=p[5],j=n[z]=(n[z]||0)+1,bare=j%6==0,o=bare?bareM(SK[z]):L[z][j%L[z].length];put(p,o,{zn:z,k:[0,1,3,4,7,2][i%6],mi:j%5==3?1:bare&&j%4==0?8:0,wr:z=='weldon'?.4:.22,loose:1,sk:SK[z]})});
 /* the smaller stores along both halls */
 const SH_={},st=j=>j%10;for(const q of J.spots.shops)SH_[q[0]]=[q[1],0,14*q[1],q[3]];const WI=[];(J.spots.shopm||[]).forEach(p=>{if(p.length>9){const k=p[11]+'|'+p[12];let i=WI.indexOf(k);if(i<0){i=WI.length;WI.push(k)}p[8]=4000+i;SH_[p[8]]=p.slice(9,13)}});
 const TY=['casual','ladies','mens','casual','mens','ladies','denim','coats','night','bridal'];
 (J.spots.shopm||[]).forEach((p,i)=>{const[,,,,,zn,kd,sty,sh]=p,ty=OUT[TY[st(sty)]],sl=Math.floor(sty/10),o=kd==3?OUT.mens[(sl+1)%5]:ty[sl%ty.length],v=(i*5+sl)%7;put(p,o,{zn,kd,sh,fr:SH_[sh],k:kd==3?0:[0,1,3,7][i%4],mi:kd==3?0:v==2?1:0,wr:.15+.3*((i*3)%4)/4,sk:[0xe8e0d4,0xf0ece6,0xcfc0aa,0xe0d6ca][sh%4],loose:kd!=3,rg:2.6,ps:kd==0?[0,1,3,7,8,11,5]:kd==3?[0,7,8]:kd==2?[0,1,7,8,5]:undefined})});MAV.con=MAV.wind=()=>false}
 for(const k in J.spots.anch){const a=J.spots.anch[k],w=a.well,e=a.way;MAV[k]=(x,z)=>x>w[0]&&x<w[2]&&z>w[1]&&z<w[3]||x>e[0]&&x<e[2]&&z>e[1]&&z<e[3];const q=a.gate;dbox[k]=new T.Box3(V3(q[0],-.1,q[1]),V3(q[2],4.3,q[3]))}dbox.bright=new T.Box3(V3(-4.55,0,PZ-.3),V3(6.45,4,PZ+.7));you.onBeforeRender=()=>{U.uPm.value=0};poseMann();
 /* swans */
 boatC=new T.CatmullRomCurve3([[0,-59.4],[0,-40],[0,-10],[2.9,-4.6],[3.15,0],[2.9,4.6],[0,10],[0,30],[.5,36.6],[2.6,38.1],[7,38.1],[10.4,38.9],[11.2,42],[11.2,62],[11.2,72],[11.9,84],[10.5,97],[11.8,110],[11.2,121],[11.2,129],[11.2,139.6]].map(p=>V3(p[0],-.3,p[1])),false,'centripetal');boatC.arcLengthDivisions=600;boatL=boatC.getLength();for(let i=0;i<6;i++){const g=thing('swan');D(g);ride.push({g,u:(i+.42)/6})}
 seatInit(put,J);picInit(J);dollInit(J);
 /* moving stairs */
 J.spots.esc.forEach(([x,z0,d,v=1,zn='con'])=>{const m=thing('step',0,31);G[zn].add(m);steps.push({m,x,z0,d,v,zn})});
 /* trains */
 /* wheel on the beach */
 wheel=new T.Group();wheel.add(thing('wheel'));const st=thing('stand');const wg=new T.Group();wg.add(wheel,st);for(let i=0;i<12;i++){const c=thing('cabin',dynMat());c.material.vertexColors=false;c.userData.c=[0xd9583f,0x2f9a90,0xe8b04a][i%3];wg.add(c);cabins.push(c)}wg.position.set(57,12,48.4);wg.rotation.y=-.5;G.beach.add(wg);

 /* the car: lacquered paint that mirrors the hall, dark glass, a simpler one for far away */

 /* lilies, koi, floating lanterns */
 const spread=(n,list,z)=>{const m=thing(n,0,list.length),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();list.forEach((p,i)=>m.setMatrixAt(i,M.compose(V3(p[0],p[1],p[2]),q.setFromEuler(e.set(0,p[3],0)),V3(p[4]||1,p[4]||1,p[4]||1))));G[z].add(m);return m};
 const l1=[];for(let i=0;i<30;i++){const z=-57+i*3.1,s=i%2?1:-1;if(z>34||Math.abs(z)<7)continue;l1.push([s*(1.6+R()*.2),-.285,z,R()*6,.8+R()*.4])}const s1=spread('lily',l1,'con');lily.push(s1);shine(s1.material,1,0,20,'con');
 koi=thing('koi',0,26);koi.d=[...Array(26)].map((_,i)=>({z:-50+R()*84,x:(R()-.5)*2.6,v:(R()<.5?-1:1)*(.25+R()*.45),p:R()*9,s:.8+R()*.9}));G.con.add(koi);
 /* baskets that floated off when the drugstore closed */
 for(let i=0;i<9;i++){const m=thing('basket');m.userData.z='river';G.river.add(m);drift.push({m,x:i%2?8.75+(i%3)*.25:13.65-(i%3)*.25,z:64+i*7.1,p:R()*9})}
 /* failing ceiling lights: the lens of each one, brighter where the tubes sit behind it */
 for(const[zn,LL]of[['dept',J.spots.tubes],['river',J.spots.tubes2]])LL.forEach((l,c)=>{if(!l.length)return;const u=tubesM[c]||(tubesM[c]={value:1}),m=new T.InstancedMesh(new T.PlaneGeometry(1.12,.51).rotateX(HP),new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'precision highp float;varying vec2 v;uniform float f;void main(){float b=.72+.5*(exp(-pow((v.y-.27)*9.,2.))+exp(-pow((v.y-.73)*9.,2.)));gl_FragColor=vec4(vec3(.93,1.,.92)*(.05+f*f*1.9*b),1.);}',uniforms:{f:u},side:T.DoubleSide}),Math.max(1,l.length)),M=new T.Matrix4();l.forEach((p,k)=>m.setMatrixAt(k,M.makeTranslation(p[0],p[1],p[2])));m.count=l.length;m.frustumCulled=false;m.userData.z=zn;m.onBeforeRender=()=>{U.uPm.value=0};G[zn].add(m)});
 /* the water that comes down through the store */
 fallM=new T.MeshBasicMaterial({map:ctex(128,256,g=>{g.clearRect(0,0,128,256);for(let i=0;i<120;i++){g.fillStyle=['#e8ffff44','#7fb0b433','#ffffff33'][i%3];const x=R()*128,y=R()*256,h=40+R()*110;for(const o of[0,-256])g.fillRect(x,y+o,1+R()*3,h)}},1),transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false,color:0x8fb0b0});
 /* sprays, fireflies, dust */
 const dot=ctex(32,32,g=>{const d=g.createRadialGradient(16,16,0,16,16,16);d.addColorStop(0,'#fff');d.addColorStop(.4,'#fff9');d.addColorStop(1,'#fff0');fill(g,d,32,32)});const pts=(n,c,s,o,z,k=1)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const m=new T.Points(g,new T.PointsMaterial({color:new T.Color(c).multiplyScalar(k),map:dot,size:s,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;m.renderOrder=25;G[z].add(m);return m};
 /* fountain water: a tall jet, eight low arcs, and a sheet running down the tiled block */
 const jm=new T.MeshBasicMaterial({map:fallM.map,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false,color:new T.Color(1.05,1.15,1.22)}),jp=[],swap=(q,a,b)=>{const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*a,-u.getX(i)*b);return q},arc=(f,r0,r1,n=14)=>{const c=[];for(let i=0;i<=n;i++)c.push(new T.Vector3(...f(i/n)));const q=new T.TubeGeometry(new T.CatmullRomCurve3(c),n*2,1,7,false),p=q.attributes.position;for(let i=0;i<=n*2;i++){const o=new T.Vector3();for(let k=0;k<7;k++)o.add(new T.Vector3().fromBufferAttribute(p,i*8+k));o.multiplyScalar(1/7);const s=r0+(r1-r0)*i/(n*2);for(let k=0;k<8;k++){const v=new T.Vector3().fromBufferAttribute(p,i*8+k).sub(o).multiplyScalar(s).add(o);p.setXYZ(i*8+k,v.x,v.y,v.z)}}return swap(q,.5,1.4)};
 jp.push(arc(u=>[0,1.25+4.6*u,0],.06,.13));for(let k=0;k<6;k++){const a=k*1.0472;jp.push(arc(u=>[Math.cos(a)*1.0*u,5.5+1.9*u-5.4*u*u,Math.sin(a)*1.0*u],.06,.025,10))}
 for(let k=0;k<8;k++){const a=k*Math.PI/4+.39;jp.push(arc(u=>[Math.cos(a)*(3.1-1.0*u),-.24+3.2*u-3.4*u*u,Math.sin(a)*(3.6-1.2*u)],.028,.05))}
 {const q=new T.CylinderGeometry(1.03,2.1,2.12,4,1,true).toNonIndexed();q.rotateY(Math.PI/4);q.translate(0,.07,0);const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*5,u.getY(i)*.8);jp.push(q)}
 for(const q of jp){const m=new T.Mesh(q,jm);m.renderOrder=24;m.matrixAutoUpdate=false;G.con.add(m)}
 jets=pts(260,0xffffff,.075,.85,'con');jets.material.blending=T.NormalBlending;flies=pts(260,0xe8e0cc,.03,.5,'river');dust=pts(420,0xe8e0cc,.03,.5,'dept');const motes=pts(380,0xffd9a8,.03,.55,'con');for(const[m,b]of[[flies,[-4,.3,63,41,4,126]],[dust,[-24,.3,-98,24,9,-61]],[motes,[-9,.4,-50,9,15,56]]]){m.base=[];for(let i=0;i<m.geometry.attributes.position.count;i++)m.base.push([b[0]+R()*(b[3]-b[0]),b[1]+R()*(b[4]-b[1]),b[2]+R()*(b[5]-b[2]),R()*9])}motesM=motes;
 /* sun through the glass roof */
 const bm=new T.ShaderMaterial({vertexShader:'varying vec2 v;varying vec3 w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'precision highp float;varying vec2 v;varying vec3 w;uniform vec3 uCam;uniform float k;void main(){float a=sin(v.x*3.14159);a*=a*smoothstep(0.,.25,v.y)*smoothstep(1.,.86,v.y)*smoothstep(1.,7.,distance(uCam,w))*.05*k;gl_FragColor=vec4(vec3(1.,.72,.42)*a,1.);}',uniforms:{uCam:U.uCam,k:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
 /* mirror ball */
 ball=new T.Mesh(new T.IcosahedronGeometry(.8,3),dynMat({pal:[0xffffff]}));{const p=ball.geometry.attributes.position,n=[],id=[];for(let i=0;i<p.count;i+=3){const c=V3(0,0,0);for(let k=0;k<3;k++)c.add(V3(p.getX(i+k),p.getY(i+k),p.getZ(i+k)));c.normalize();c.x+=(R()-.5)*.12;c.y+=(R()-.5)*.12;c.normalize();for(let k=0;k<3;k++){n.push(c.x,c.y,c.z);id.push(6)}}ball.geometry.setAttribute('normal',new T.Float32BufferAttribute(n,3));ball.geometry.setAttribute('pid',new T.Float32BufferAttribute(id,1));ball.material.uniforms.uPal.value[6].set(.95,.95,1);ball.material.defines.BALL=1;ball.material.fragmentShader=ball.material.fragmentShader.replace('if(me>.3&&me<.7)','ro=.05;me=1.;if(false)')}ball.position.set(0,12.4,38);ball.scale.setScalar(1.35);G.con.add(ball);const rd=new T.Mesh(new T.CylinderGeometry(.02,.02,3.6,5),new T.MeshBasicMaterial({color:0x333333}));rd.position.set(0,15.2,38);G.con.add(rd);
 /* the shadow at the edge of your eye */
 const bs=ctex(64,64,g=>{const d=g.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'rgb(70,66,64)');d.addColorStop(.5,'rgb(150,146,142)');d.addColorStop(1,'#fff');fill(g,d,64,64)});bs.colorSpace=T.NoColorSpace;shadowM=new T.MeshBasicMaterial({map:bs,blending:T.MultiplyBlending,transparent:true,depthWrite:false});shadowG=new T.PlaneGeometry(1,1).rotateX(-HP);shade=shadeRig();D(shade);for(const m of mann){const q=new T.Mesh(shadowG,shadowM);q.position.y=.014;q.scale.set(.78,1,.62);q.renderOrder=1;m.m.add(q)}
 /* the film */
 rtFilm=new T.WebGLRenderTarget(Q.lvl>1?1024:640,Q.lvl>1?448:280,{type:T.HalfFloatType});screenM=new T.Mesh(new T.PlaneGeometry(27.4,12.2),new T.ShaderMaterial({vertexShader:SH.quadW,fragmentShader:SH.screen,uniforms:{...U,tV:{value:null},tL:{value:rtFilm.texture},uM:{value:1},uV:{value:0},uFade:{value:1}}}));screenM.position.set(37.8,13.2,-9);screenM.rotation.y=HP;G.cine.add(screenM);
 /* food stands */
 designs();J.spots.stalls.forEach(([x,z1,z2,ry,i])=>{const f=(w,h,z,y,X)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0xffffff}));m.position.set(X,y,z);m.rotation.y=ry;G.food.add(m);return m};stalls.push([f(9.6,1.17,z1,4.63,x),f(10.6,1.75,z2,3.15,x-.2),i])});setStalls(0);lapInit(J);mvInit(J);liftInit(J);groupInit();useInit(J);
}
let motesM;/* what makes rings on the water: six boats and the fountain */const RP={value:[...Array(7)].map((_,i)=>new T.Vector4(0,0,i<6?.16:.1,i<6?.6:3.2))};const lily=[];
/* ---------- collision ---------- */
const H=new Map(),CS=4,hk=(i,j)=>i*1000+j;
function hash(){for(const b of solids)for(let i=Math.floor(b[0]/CS);i<=Math.floor(b[3]/CS);i++)for(let j=Math.floor(b[2]/CS);j<=Math.floor(b[5]/CS);j++){const k=hk(i,j);H.has(k)?H.get(k).push(b):H.set(k,[b])}}
/* the boxes near a spot. The lists are used over and over, so nothing has to be thrown away */
const nP=[...Array(8)].map(()=>[]);let nI=0;const near=(x,z,r)=>{const o=nP[nI=nI+1&7];o.length=0;const i0=Math.floor((x-r)/CS),i1=Math.floor((x+r)/CS),j0=Math.floor((z-r)/CS),j1=Math.floor((z+r)/CS),one=i0==i1&&j0==j1;for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const L=H.get(hk(i,j));if(L)for(let k=0;k<L.length;k++){const b=L[k];if(b[0]<x+r&&b[3]>x-r&&b[2]<z+r&&b[5]>z-r&&(one||!o.includes(b)))o.push(b)}}return o};
const WX={};function wloc(x,z){const w=W.j.spots.wind,p=w.pts,n=p.length/3;let b=1e9,bi=0;for(let i=0;i<n;i++){const dz=p[i*3+1]-z,dx=p[i*3]-x;if(dz>13||dz<-13||dx>13||dx<-13)continue;const d=dx*dx+dz*dz;if(d<b){b=d;bi=i}}const a=p[bi*3+2];WX.s=bi*.5;WX.u=b>400?99:(x-p[bi*3])*Math.cos(a)-(z-p[bi*3+1])*Math.sin(a);return WX}
const wmods=[];function wblock(x,z,y,r){if(!wmods.length)for(const m of W.j.spots.wind.mods)wmods.push(m);const w=wloc(x,z),t=Math.max(0,Math.min(1,(w.s-2)/11)),h=3.86+1.62*t*t*(3-2*t);let ok=Math.abs(w.u)<h-r;for(const m of wmods){const dx=x-m[2],dz=z-m[3];if(dx*dx+dz*dz>150)continue;const px=14+m[0]*dx+m[1]*dz,pz=m[4]-m[1]*dx+m[0]*dz;if(m[5]&&px>12.6&&px<21.95-r&&Math.abs(pz)<5.48-r)ok=true;else if(px>25||px<7)continue;for(const b of m[6])if(b[4]>y+.56&&b[1]<y+1.72&&b[0]<px+r&&b[3]>px-r&&b[2]<pz+r&&b[5]>pz-r&&rnd_(b[0]-px,px-b[3],b[2]-pz,pz-b[5],r))return true}return!ok}
const rnd_=(a,b,c,d,r)=>{const u=a>b?a>0?a:0:b>0?b:0,v=c>d?c>0?c:0:d>0?d:0;return u*u+v*v<r*r};
const blocked=(x,z,y,r=.35)=>{if(gateHit(x,z,y,r)||doorHit(x,z,y,r))return true;if(!inPool(x,z,y)&&y<5&&!inA(x,z)&&(z>60.1&&x<-4.9||x<-26.1&&(z<-30.5||z>54.5||x<-66.5))&&wblock(x,z,y,r))return true;if(y<5&&x>26&&x<170&&z>18&&z<54)x=lpX('halls',x);else if(y>5&&x<-26&&x>-166&&z>18&&z<54&&zoneNow=='office')x=lpX('office',x);let up=.56;if(inPool(x,z,y)){if(lpDz(x)){z+=400}x=lpX('water',x);if(y<-.6)up=1.45/* you can always climb out at the edge */}for(const b of near(x,z,r))if(b[4]>(b[4]<.12?y+up:y+.56)&&b[1]<y+1.72&&rnd_(b[0]-x,x-b[3],b[2]-z,z-b[5],r))return true;return false};
const floorAt=(x,z,y)=>{let f=-99;if(inPool(x,z,y)){if(lpDz(x))z+=400;x=lpX('water',x);const u=y<-.6?1.45:.56;for(const b of near(x,z,.2))if(b[4]<=(b[4]<.12?y+u:y+.56)&&b[4]>f)f=b[4];return Math.max(f,-1.32)/* deeper than that, you float */}if(y<5&&x>26&&x<170&&z>18&&z<54)x=lpX('halls',x);else if(y>5&&x<-26&&x>-166&&z>18&&z<54&&zoneNow=='office')x=lpX('office',x);for(const b of near(x,z,.2))if(b[4]<=y+.56&&b[4]>f)f=b[4];return f};
const mapZ=(x,y,z)=>inPool(x,z,y)&&lpDz(x)?z+400:z,mapX=(x,y,z)=>inPool(x,z,y)?lpX('water',x):y<5?x>26&&x<170&&z>18&&z<54?lpX('halls',x):x:x<-26&&x>-166&&z>18&&z<54&&zoneNow=='office'?lpX('office',x):x;
const los=(ax,ay,az,bx,by,bz)=>{const n=Math.ceil(Math.hypot(bx-ax,bz-az)/.5);for(let i=1;i<n;i++){const t=i/n,x=ax+(bx-ax)*t,y=ay+(by-ay)*t,z=az+(bz-az)*t;for(const b of near(mapX(x,y,z),mapZ(x,y,z),.02))if(b[1]<y&&b[4]>y&&b[5]-b[2]+b[3]-b[0]>1.2)return false}return true};

/* ---------- state ---------- */
let S=null,mode='title',eye=1.62,busy=0,zoneNow='',msgT=0;
const K={},stick={x:0,y:0,id:null},look={id:null};
const fresh=()=>({x:-2.6,y:0,z:53,yaw:-.06,pitch:0,vy:0,hx:0,hz:0,sk:true,ride:-1,loop:0,t:0,seen:['con']});
function hud(){}
let lean=0,stride=0;
function warp(z,m){if(busy)return;busy=1;$('fade').style.opacity=1;setTimeout(()=>{const p=Z[z].sp;S.x=p[0];S.y=p[1];S.z=p[2];S.yaw=p[3];S.pitch=0;S.vy=S.hx=S.hz=0;S.ride=-1;if(S.loop){S.loop=0;setStalls(0)}$('fade').style.opacity=0;busy=0;},380)}
const away=()=>{const l=ZK.filter(z=>z!=zoneNow);return l[R()*l.length|0]};
function begin(s){S=Object.assign({hx:0,hz:0,sk:true,ride:-1,loop:0,hl:0,ol:0,wl:0},s);S.ride=-1;setStalls(S.loop);hud();zoneNow='';mode='play';show();}
function show(){$('title').classList.toggle('on',mode=='title');$('hud').classList.toggle('on',mode=='play');$('map').classList.toggle('on',mode=='map');if(mode!='play'){document.exitPointerLock&&document.pointerLockElement&&document.exitPointerLock();for(const k in K)K[k]=0;stick.x=stick.y=0}}
const fmt=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
/* ---------- map ---------- */
function drawMap(){const c=$('mc'),W=c.clientWidth,s=W/250,ph=218*s,h=ph+226*s+92,D=Math.min(devicePixelRatio||1,2);c.width=W*D;c.height=h*D;c.style.height=h+'px';const g=c.getContext('2d');g.scale(D,D);g.strokeStyle='#8fb3d655';for(let y=20;y<h;y+=22){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 const wob=(x,y,w,q)=>{g.beginPath();for(let k=0;k<2;k++){g.moveTo(x+R()*2,y+R()*2);g.lineTo(x+w+R()*3-1,y+R()*2);g.lineTo(x+w+R()*2,y+q+R()*3-1);g.lineTo(x+R()*3-1,y+q);g.lineTo(x,y)}g.stroke()};
 g.textAlign='center';for(const l of[0,1,2]){const oy=l==2?ph+112*s+88:l*(ph+30)+26,X=z=>(z+110)*s,Y=x=>oy+(68-x)*s;g.fillStyle='#22335c';g.font='20px "Gochi Hand",cursive';g.textAlign='left';g.fillText(['Downstairs','Upstairs','Floor 3'][l],4,oy-6+(l==2?34*s:0));g.textAlign='center';
  if(!l){const p=self.__wind.pts,sn=S.seen.includes('wind');g.lineJoin=g.lineCap='round';for(const[w,c]of sn?[[12.5,'#22335c'],[11,'#f3d28a']]:[[12,'#22335c22']]){g.lineWidth=w*s;g.strokeStyle=c;g.beginPath();for(let i=0;i<p.length;i+=6)g[i?'lineTo':'moveTo'](X(p[i+1]),Y(p[i]));g.lineTo(X(-42),Y(-14));g.stroke();for(const k of AK)if(k!='bright'&&S.seen.includes(k)){const b=Z[k].b;g.lineCap='butt';g.beginPath();k=='hollis'?(g.moveTo(X(92),Y(-30.2)),g.lineTo(X(b[1]),Y(-30.2))):(g.moveTo(X(3.7),Y(-102)),g.lineTo(X(3.7),Y(b[2])));g.stroke();g.lineCap='round'}}g.lineWidth=2}for(const k of ZK){const a=Z[k];if(k=='wind'||k=='con'?l>1||k=='wind':a.l!=l)continue;const b=k=='con'?[-14,-60,14,60]:a.m||a.b,seen=S.seen.includes(k),x=X(b[1]),y=Y(b[2]),w=(b[3]-b[1])*s,q=(b[2]-b[0])*s;g.lineWidth=2;g.strokeStyle=seen?'#22335c':'#22335c44';if(seen){g.fillStyle=k=='con'?'#f0b04a33':'#ff6f5944';g.fillRect(x,y,w,q)}wob(x,y,w,q);if(k=='con'&&!l){g.strokeStyle='#2f9aa6';g.lineWidth=5*s;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(X(-68),Y(0));g.lineTo(X(38),Y(0));g.lineTo(X(38),Y(11));g.lineTo(X(56),Y(11));g.lineTo(X(56),Y(18));g.lineTo(X(98),Y(18));g.stroke();g.strokeStyle='#22335c'}if(k=='food'&&seen){g.lineWidth=2;for(const d of[0,5,10])g.fillRect(x+w*.3+d*s,y-7*s+d*0,2*s,2*s)}
   if(k!='con'&&k!='dept'&&k!='river'&&k!='third'&&!AK.includes(k)){const cz=k=='food'||k=='cine'||k=='water'?-6:30,t=b[0]>0;wob(X(cz)-5*s,t?Y(26):Y(-14),10*s,12*s)}
   g.fillStyle=seen?'#22335c':'#22335c88';g.font=(W<500?14:18)+'px "Gochi Hand",cursive';const lab=seen?a.n.replace(/^(The endless|The|Your|Indoor) /,''):'?';const ws=lab.length*6>w?lab.split(' '):[lab];{const m=Math.max(...ws.map(t=>g.measureText(t).width));if(m>w-6)g.font=((W<500?14:18)*(w-6)/m).toFixed(1)+'px "Gochi Hand",cursive'}ws.forEach((t,i)=>g.fillText(t,x+w/2,y+q/2+(k=='con'&&!l?-7*s:6)+(i-(ws.length-1)/2)*17))}
  if((S.y>4&&!AK.includes(zoneNow)&&zoneNow!='dept'&&zoneNow!='water'?zoneNow=='third'?2:1:0)==l){g.fillStyle='#d8261c';g.beginPath();const B_=zoneNow=='bright',mx=B_?2.7+(S.x-.95)*.38:zoneNow=='water'?Math.max(-62,S.x):zoneNow=='river'?13.4+(S.x+4.9)*.52:Math.max(-146,Math.min(66,S.x)),mz=B_?60+(S.z-260)*1.08:Math.max(-102,Math.min(136,S.z));g.arc(X(mz),Y(mx),6,0,7);g.fill();g.fillText('me',X(mz),Y(mx)-9)}}
}
const openMap=()=>{if(mode=='play'){mode='map';show();drawMap()}else if(mode=='map'){mode='play';show()}};

/* ---------- input ---------- */
const lock=()=>{try{const p=canvas.requestPointerLock&&canvas.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}};
const turn=(dx,dy,k)=>{GL.lx-=dx*k;GL.ly-=dy*k};
canvas.addEventListener('pointerdown',e=>{if(mode!='play')return;if(e.pointerType=='mouse'){if(document.pointerLockElement!=canvas)lock();look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY;return}
 document.body.classList.add('touch');try{canvas.setPointerCapture(e.pointerId)}catch(_){}
 if(e.clientX<innerWidth*.45&&stick.id===null){stick.id=e.pointerId;stick.ox=e.clientX;stick.oy=e.clientY;const s=$('stick').style;s.left=e.clientX-58+'px';s.top=e.clientY-58+'px';s.bottom='auto'}else if(look.id===null){look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY}});
canvas.addEventListener('pointermove',e=>{if(mode!='play')return;if(e.pointerId===stick.id){let x=(e.clientX-stick.ox)/46,y=(e.clientY-stick.oy)/46,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}stick.x=x;stick.y=y;$('stick').firstChild.style.transform=`translate(${x*36}px,${y*36}px)`}
 else if(document.pointerLockElement==canvas)turn(Math.max(-150,Math.min(150,e.movementX)),Math.max(-150,Math.min(150,e.movementY)),.0023);
 else if(e.pointerId===look.id){turn(e.clientX-look.x,e.clientY-look.y,e.pointerType=='mouse'?.004:.0062);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{if(e.pointerId===stick.id){stick.id=null;stick.x=stick.y=0;$('stick').firstChild.style.transform='';const s=$('stick').style;s.left=s.top=s.bottom=''}if(e.pointerId===look.id)look.id=null};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.code=='KeyM'||e.code=='Escape'&&mode=='map'){openMap();return}K[e.code]=1;if(mode=='play'&&!e.repeat){if(e.code=='KeyE')act()}if(mode=='play'&&/Space|Arrow/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
$('jump').onpointerdown=e=>{e.preventDefault();K.tj=1};$('jump').onpointerup=$('jump').onpointercancel=$('jump').onpointerleave=()=>K.tj=0;
$('act').onclick=()=>act();
$('run').onclick=()=>$('run').classList.toggle('on');
$('bmap').onclick=e=>{e.currentTarget.blur();openMap()};$('mclose').onclick=openMap;
$('bmenu').onclick=e=>{e.currentTarget.blur();mode='title';$('intro').textContent='The mall will wait for you. It always does.';$('play').textContent='Keep dreaming';$('wander').textContent='Start over';$('wander').style.display='';show()};
let paused=()=>S&&$('play').textContent=='Keep dreaming';
$('play').onclick=()=>{if(paused()){mode='play';show()}else begin(fresh(false));reset();if(!document.body.classList.contains('touch'))lock()};
$('wander').onclick=()=>{if(paused()){S=null;reset();return}};
function reset(){$('play').textContent='Fall asleep';$('wander').style.display='none';$('intro').textContent="You fell asleep and you're here again. Your skates are already on. The mall goes around in a circle, and there is no way out."}


const waxed=(x,z,y)=>{const a=Math.abs(x);return a<2.1&&z>-73.5&&y<3||a<12.1&&(z<-70.5&&z>-73.5||z<-91.5&&z>-94.5)||a>9.1&&a<12.1&&z<-70.5&&z>-94.5||x<-12&&z<-80.5&&z>-83.1||y<3&&x>12&&(z<-62.3&&z>-80.7||z<-82.9)};
const zoneOf=()=>{if(S.y>18)return'third';if(inPool(S.x,S.z,S.y))return'water';for(const k of ZK){if(k=='con')continue;if(k=='wind'){if(S.y<5.6&&inW(S.x,S.z))return k;continue}const a=Z[k],b=a.b;if(S.x>b[0]&&S.x<b[2]&&S.z>b[1]&&S.z<b[3]&&(k=='dept'||k=='water'||AK.includes(k)||(S.y>=5?1:0)==a.l))return k}return'con'};
function step(dt){
 S.t+=dt;let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-stick.y,r=(K.KeyD?1:0)-(K.KeyA?1:0)+stick.x;lookStep(dt);if(stick.id!==null&&S.sk&&S.ride<0&&!US.on)r*=.5;const l=Math.hypot(f,r);if(l>1){f/=l;r/=l}
 const sn=Math.sin(S.yaw),cs=Math.cos(S.yaw);
 if(S.ride>=0){const b=ride[S.ride],g=b.g.position,q=b.g.rotation.y;S.x=g.x-Math.sin(q)*.5;S.z=g.z-Math.cos(q)*.5;S.y=-.44+g.y+.3;S.vy=S.hx=S.hz=0;lean*=.9;if(K.Space||K.tj)act()}
 else if(US.on)useMove(dt,f,r);
 else{
 const canal=S.y<-.2&&(zoneNow=='con'||zoneNow=='dept'||zoneNow=='river'),wet=canal||(zoneNow=='water'&&S.y<-.3)||(zoneNow=='beach'&&S.x>50&&S.y<5.8),low=false,shop=zoneNow=='dept',
  rough=zoneNow=='cine'||zoneNow=='beach'&&S.y<6.1||zoneNow=='river'&&S.x<4.9,glide=S.sk&&!wet&&!rough&&!(shop&&!waxed(S.x,S.z,S.y)),fast=K.ShiftLeft||K.ShiftRight||$('run').classList.contains('on');
 const vm=(glide?(fast?12:8.4):(fast?7.4:4.5))*(wet?.55:1),wx=(-sn*f+cs*r)*vm,wz=(-cs*f-sn*r)*vm,push=l>.06;
 if(!(glide&&push&&S.on&&carve(dt,wx,wz))){let kk=glide?(push?(wx*S.hx+wz*S.hz<0?3.6:1.8):.45):13;if(!S.on)kk*=glide?.3:.5;const kf=1-Math.exp(-dt*kk);S.hx+=(wx-S.hx)*kf;S.hz+=(wz-S.hz)*kf}
 leanStep(dt,glide,push,r);
 let vx=S.hx,vz=S.hz;
 for(const c of conv)if(S.x>c[0]&&S.x<c[1]&&S.z>c[2]&&S.z<c[3]&&S.y>(c[6]===undefined?-.2:c[6])&&S.y<(c[7]===undefined?8.1:c[7])&&(c[9]===undefined||Math.abs(S.y-escF(c[9]*(S.z-c[8])))<.8)){vx+=c[4];vz+=c[5]}
 glideMove(vx,vz,dt);
 for(const m of mann)if(Math.abs(m.y-S.y)<1.2)mBump(m);
 const g=floorAt(S.x,S.z,S.y),on=S.on=S.y-g<.06;if(on&&S.vy<=0){S.vy=0;S.y=g;if(K.Space||K.tj)S.vy=low?6.2:5.8}
 else if(S.vy<=0&&S.y-g<.3&&!low){S.y=g}else{S.vy-=(low?4.6:14)*dt;let ny=S.y+S.vy*dt;if(S.vy>0){for(const b of near(S.x,S.z,.3))if(b[1]>=S.y+1.6&&b[1]<ny+1.75){ny=S.y;S.vy=0;break}}S.y=Math.max(g,ny);if(S.y<=g){if(!calm)GL.ev+=S.vy*.8;S.vy=0}}
 if(zoneNow=='halls'){if(S.x>98){S.x-=24;S.hl++;cp.x-=24;moved('halls',-24)}else if(S.hl>0&&S.x<74){S.x+=24;S.hl--;cp.x+=24;moved('halls',24);if(S.hl>=12)S.hl-=8/* the way back is shorter than the way in */}}if(zoneNow=='water'){if(S.x<-98){S.x+=24;S.wl++;cp.x+=24;moved('water',24)}else if(S.wl>0&&S.x>-74){S.x-=24;S.wl--;cp.x-=24;moved('water',-24);if(S.wl>=15)S.wl-=10}}if(zoneNow=='office'){if(S.x<-90){S.x+=20;S.ol++;cp.x+=20;moved('office',20)}else if(S.ol>0&&S.x>-66){S.x-=20;S.ol--;cp.x-=20;moved('office',-20);if(S.ol>=9)S.ol-=6}}
 if(zoneNow=='food'&&S.x>70){S.x-=24;S.loop++;setStalls(S.loop)}
 }
 const nb=S.ride>=0?-2:nearBoat(),al=S.ride>=0?'Hop off':nb>=0&&!US.on?'Ride the swan':useLabel(),tc=document.body.classList.contains('touch');if(al!=act.l){act.l=al;$('act').textContent=al&&!tc?'E: '+al.toLowerCase():al;$('act').classList.toggle('on',!!al)}
 if(S.y<-20)warp('con');
 /* on a moving stair you glide, not climb */GL.esc=0;let ey=S.y-(US.sit?.42:0);for(const c of conv)if(c[9]&&S.x>c[0]&&S.x<c[1]&&S.z>c[2]&&S.z<c[3]){const y=escF(c[9]*(S.z-c[8]));if(Math.abs(S.y-y)<.4){ey=y;GL.esc=1}}
 eyeStep(dt,ey+1.62);if(Math.abs(eye-S.y-1.62)>3){eye=S.y+1.62;GL.ev=0}
 const z=zoneOf();if(z!=zoneNow){zoneNow=z;if(!S.seen.includes(z))S.seen.push(z);if(z!='food'&&S.loop){S.loop=0;setStalls(0)}if(z!='halls')S.hl=0;if(z!='office')S.ol=0;if(z!='water')S.wl=0;}
 /* places that move you */
 if(!busy){
}

}
/* skates, swans, failing lights */
const bump=(x,z,r)=>{const dx=S.x-x,dz=S.z-z,d=Math.hypot(dx,dz);if(d<r&&d>.01){const nx=x+dx/d*r,nz=z+dz/d*r;if(!blocked(nx,nz,S.y)){S.x=nx;S.z=nz}}};
const nearBoat=()=>{let b=-1,m=3.5;ride.forEach((o,i)=>{const p=o.g.position,d=Math.hypot(p.x-S.x,p.z-S.z);if(d<m&&Math.abs(S.y)<1.8&&o.u<.94&&o.u>.06){m=d;b=i}});return b};
function act(){if(busy||mode!='play')return;if(S.ride<0&&(US.on||nearBoat()<0)&&useAct())return;if(S.ride>=0){S.ride=-1;S.y=.15;S.vy=5.9;{let a=S.yaw;for(let i=0;i<17;i++){const t=S.yaw+(i%2?1:-1)*Math.ceil(i/2)*.393,x=S.x-Math.sin(t)*3.6,z=S.z-Math.cos(t)*3.6;if(floorAt(x,z,.3)>-.1&&!blocked(x,z,.2)){a=t;break}}S.hx=-Math.sin(a)*4.6;S.hz=-Math.cos(a)*4.6}S.on=false;K.tj=0;K.Space=0}else{const b=nearBoat();if(b>=0){S.ride=b;S.yaw=ride[b].g.rotation.y+Math.PI;S.pitch=-.03;}}}
const poseMann=()=>{for(const m of mann){m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()}};
/* each tube holds a state for at least a fifth of a second, so nothing strobes */
const FS=[0,1,2].map(i=>({on:1,t:1+i*1.3,v:1}));let dark=0,darkT=8,creep=0;
function lights(dt){if(calm)FS.forEach((f,i)=>f.v=.74+.26*Math.sin(tt*.5+i*2));else{if(dark>0){dark-=dt;if(creep&&dark<.75){creep=0;if(S)for(const m of mann)if(Math.abs(m.y-S.y)<2.5){const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);m.r=Math.atan2(dx,dz);if(!m.f&&d>3.4){const nx=m.x+dx/d*1.1,nz=m.z+dz/d*1.1;if(!blocked(nx,nz,0,.3)&&floorAt(nx,nz,0)>-.1){m.x=nx;m.z=nz}}}poseMann()}}else if((darkT-=dt)<0){dark=1.5;darkT=12+R()*9}
 for(const f of FS){if((f.t-=dt)<0){f.on=!f.on;f.t=f.on?(R()<.4?.3+R()*.4:1.3+R()*3.6):.22+R()*.4}const g=dark>0?0:f.on?1:.1;f.v+=(g-f.v)*Math.min(1,dt*24)}}
 FS.forEach((f,i)=>{FU[i]=f.v;tubesM[i].value=f.v});U.uF.value.set(...FU);const n=mats['neonV|-1|0'];if(n)n.uniforms.uFl.value.setScalar(.12+1.05*FS[0].v)}
/* ---------- something at the corner of your eye ---------- */
/* A faint dark figure darts along the very edge of the view, there for less than a second. Turn towards it and it is gone. */
const SHADE={stay:[.45,.85],gap:[8,22],first:[8,14],dark:.8};/* seconds: how long it is there, how long until the next one, the first one. dark: how solid it looks */
let shBody,shScene,shCam,shRT;
/* the body is drawn small and flat in a picture of its own, then shown blurred, the way things look when you are not looking at them */
function shadeRig(){shBody=L_.rig('coat',new T.ShaderMaterial({vertexShader:'#include <common>\n#include <skinning_pars_vertex>\nvarying float vH;void main(){vec3 transformed=position;\n#include <skinbase_vertex>\n#include <skinning_vertex>\nvH=transformed.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(transformed,1.);}',fragmentShader:'precision highp float;varying float vH;void main(){gl_FragColor=vec4(smoothstep(0.,.5,vH));}'}));
 shScene=new T.Scene();shScene.add(shBody);shCam=new T.OrthographicCamera(-1.15,1.15,2.15,-.15,.1,10);shCam.position.set(0,0,5);shRT=new T.WebGLRenderTarget(128,128,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const g=new T.PlaneGeometry(2.3,2.3);g.translate(0,1,0);const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',
  fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D t;uniform float a;void main(){float s=0.,w=0.;for(int i=0;i<16;i++){float k=float(i)+.5,r=sqrt(k/16.),q=k*2.39996;float c=1.-.5*k/16.;s+=c*texture2D(t,v+vec2(cos(q)*.085,sin(q)*.035)*r,1.5).r;w+=c;}s/=w;gl_FragColor=vec4(vec3(.004,.004,.005),a*smoothstep(.03,.8,s));}',uniforms:{t:{value:shRT.texture},a:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide}));m.visible=false;m.renderOrder=22;return m}
function shadePic(pose,turn){L_.set(shBody.b,pose);shBody.rotation.y=turn;shScene.updateMatrixWorld(true);const c=ren.getClearAlpha();ren.setClearAlpha(0);ren.setRenderTarget(shRT);ren.clear();ren.render(shScene,shCam);ren.setClearAlpha(c);ren.setRenderTarget(null)}
const sh_={on:0,t:0,wait:0,side:1,d:6,x:0,z:0,acc:0,rate:0,yaw:null,kind:'',seen:0,cue:0};
const between=([a,b])=>a+R()*(b-a);
/* how far you can see along the floor in one direction */
const shReach=(a,max,glide)=>{const y=Math.max(S.y,0);let r=0;for(let d=.8;d<=max;d+=.35){const x=S.x-Math.sin(a)*d,z=S.z-Math.cos(a)*d,f=floorAt(x,z,y+.2);if(glide?(y>3?Math.abs(f-y)>.4:f<y-1.3)||blocked(x,z,y+.9,.25):Math.abs(f-y)>.4||blocked(x,z,f,.3))break;r=d}return r};/* gliding, it passes behind benches and planters and over the canal */
const shAng=n=>Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect*n);/* angle from straight ahead for a place on the screen, 1 is the edge */
function shGone(){sh_.on=0;shade.visible=false;sh_.wait=between(SHADE.gap)}
function shadeStep(dt){const h=sh_;if(!dt||!S){if(!S||mode=='title')shade.visible=false;return}
 if(h.yaw===null||h.zone!=zoneNow&&!h.on){if(h.yaw===null)h.wait=between(SHADE.first);h.yaw=S.yaw;h.zone=zoneNow}
 const dy=S.yaw-h.yaw;h.yaw=S.yaw;h.rate+=(dy/dt-h.rate)*Math.min(1,dt*14);h.acc=h.acc*Math.exp(-dt/.5)+dy;
 if(!h.on){h.wait-=dt;if(h.wait>0&&!h.cue||busy||Math.abs(h.rate)>.3||Math.abs(S.pitch)>.4)return;
  const first=Math.abs(h.acc)>.03?Math.sign(h.acc):R()<.5?1:-1;/* on the side you are turning away from */
  for(const s of[first,-first]){const far=shReach(S.yaw-s*shAng(.95),16,1);if(far<4.6)continue;const q=R();h.kind=far>9&&q<.4?'far':q<.7?'dart':'slip';h.side=s;h.d=h.kind=='far'?Math.min(far-.4,9+R()*6):Math.min(far-.4,4.4+R()*3.2);h.on=1;h.t=0;h.stay=between(SHADE.stay)*(h.kind=='dart'?.8:1);h.ph=R()*6;h.cue=0;h.acc=0;h.seen++;break}
  if(!h.on){h.wait=.6;return}}
 h.t+=dt;const u=h.t/h.stay;
 /* you turned to look: gone at once */
 if(-h.side*h.acc>.045||Math.abs(h.rate)>.6||busy||u>=1)return shGone();
 /* dart: from the edge outwards. slip: leans in and pulls back. far: crosses a long way off. */
 const n=h.kind=='slip'?1.14-.27*Math.sin(u*Math.PI):h.kind=='far'?.8+.42*u:.86+.46*u**1.7,a=S.yaw-h.side*shAng(n),far=shReach(a,h.d+.8,1);if(far<3)return shGone();
 h.d=Math.min(h.d,far-.3);h.x=S.x-Math.sin(a)*h.d;h.z=S.z-Math.cos(a)*h.d;h.n=n;shade.position.set(h.x,Math.max(S.y,0)+.02,h.z);
 const face=Math.atan2(S.x-h.x,S.z-h.z),run=Math.atan2(Math.cos(S.yaw)*h.side,-Math.sin(S.yaw)*h.side);shade.rotation.y=face;shadePic(h.kind=='slip'?L_.stand(h.side*.8):L_.skate(h.ph+h.t*(calm?3:11),.9),h.kind=='slip'?h.side*.5:run-face);
 shade.material.uniforms.a.value=SHADE.dark*Math.min(1,h.t/.09)*Math.min(1,(h.stay-h.t)/.1);shade.visible=true}
/* ---------- fewer triangles for things far away ---------- */
/* points that fall in the same small cell and face the same way are joined; long thin parts such as railings are left alone */
const lodH={cap:0,k:null,v:null};
function lodIndex(P,st,sc,I,ni,n,s,NR,ns){const q=[sc[0]/65535/s,sc[1]/65535/s,sc[2]/65535/s],nx=Math.ceil(sc[0]/s)+2,ny=Math.ceil(sc[1]/s)+2;let cap=1024;while(cap<n*2)cap<<=1;if(lodH.cap<cap){lodH.cap=cap;lodH.k=new Float64Array(cap);lodH.v=new Int32Array(cap)}const hk=lodH.k,hv=lodH.v;hv.fill(-1,0,cap);const mk=cap-1,pin=new Uint8Array(n),re=new (n>65535?Uint32Array:Uint16Array)(n),L=36*s*s,a=sc[0]/65535,b=sc[1]/65535,c=sc[2]/65535;
 for(let t=0;t<ni;t+=3){const i=I[t],j=I[t+1],k=I[t+2];for(const[u,v]of[[i,j],[j,k],[k,i]]){const x=(P[u*st]-P[v*st])*a,y=(P[u*st+1]-P[v*st+1])*b,z=(P[u*st+2]-P[v*st+2])*c;if(x*x+y*y+z*z>L){pin[i]=pin[j]=pin[k]=1;break}}}
 for(let i=0;i<n;i++){if(pin[i]){re[i]=i;continue}const o=i*st,x=NR[i*ns],y=NR[i*ns+1],z=NR[i*ns+2],ax=Math.abs(x),ay=Math.abs(y),az=Math.abs(z),d=ax>ay&&ax>az?(x>0?0:1):ay>az?(y>0?2:3):(z>0?4:5),key=((P[o]*q[0]|0)+(P[o+1]*q[1]|0)*nx+(P[o+2]*q[2]|0)*nx*ny)*6+d;let h=(Math.imul(key|0,0x9e3779b1)^Math.imul(key/4294967296|0,0x85ebca6b))>>>7&mk;while(hv[h]>=0&&hk[h]!=key)h=h+1&mk;if(hv[h]<0){hv[h]=i;hk[h]=key}re[i]=hv[h]}
 const o=new (I.constructor)(ni);let m=0;for(let t=0;t<ni;t+=3){const i=re[I[t]],j=re[I[t+1]],k=re[I[t+2]];if(i!=j&&j!=k&&k!=i){o[m++]=i;o[m++]=j;o[m++]=k}}return o.subarray(0,m)}
/* when you are moved back a piece in a place that never ends, whatever is standing around there moves with you */
const moved=(zn,dx)=>{for(const m of mann)if(m.zn==zn){m.x+=dx;m.hx+=dx;m.m.position.x=m.x;m.m.updateMatrixWorld()}for(const s of stands)if(s.m&&s.zn==zn){s.o.position.x+=dx;s.o.updateMatrixWorld()}for(const f of movedFx)f(zn,dx)},movedFx=[];
/* ---------- the mannequins in the department store ---------- */
/* Only one in five of them ever moves, and only while you are not looking. The others stay as somebody left them. Which ones it is changes when you have been gone for a while,
   so you cannot learn it. Once in a while, when you turn back, one of those is facing you and caught in the middle of a step towards you. */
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
const NW=MP.length;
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
const mannMat=(o,wr=.3,skin=0)=>{const pal=o.pal.slice();if(skin)pal[0]=skin;const m=dynMat({pal}),u=m.uniforms,v=(a,d)=>new T.Vector4(...(a||d)),c=(o.c2||[]).map(q=>V3((q>>16)/255,(q>>8&255)/255,(q&255)/255));m.defines.MTX=1;m.defines.MSK='1.';u.tMn={value:TXR['mn_'+MB[o.b]]};u.uFb={value:[v(o.tp,[0,1,0,1]),v(o.bt,[0,1,0,1]),v(o.ac,[0,1,0,1])]};u.uP2={value:[0,1,2].map(i=>c[i]||V3(.8,.8,.8))};u.uRib={value:o.b==2||o.b==3?1:0};u.uWear={value:wr};return m};
const mS=new T.Sphere(new T.Vector3(),1.12);let mi=0;
/* where they may not stand: escalators, doorways, and the way in. one test for each place */
const MAV={dept:(x,z)=>Math.abs(x)<3.2&&z<-70.2&&z>-90.4||Math.abs(x)<5&&z>-63};
/* true when no part of something standing there could be on screen */
const inMir=(x,y,z)=>{const P=cam.position;for(const m of mirOn)if(m){const n=m.n,d=(x-m.p.x)*n.x+(z-m.p.z)*n.z;if(d<0)continue;const X=x-2*d*n.x,Zz=z-2*d*n.z,f=(P.x-m.p.x)*n.x+(P.z-m.p.z)*n.z,t=f/(f+d),qx=P.x+(X-P.x)*t-m.p.x,qz=P.z+(Zz-P.z)*t-m.p.z;if(Math.abs(qx*n.z-qz*n.x)<m.w/2+.45*(1-t)+.02)return true}return false};
const unseen=(x,y,z,occ=1,zn='dept')=>{if(!G[zn].visible||!S)return true;const oz=G[zn].position.z;if(oz){mS.center.set(x,y+.95,z+oz);return!fr_.intersectsSphere(mS)}if(inMir(x,y,z))return false;const P=cam.position;mS.center.set(x,y+.95,z);if(!fr_.intersectsSphere(mS))return true;if(!occ)return false;const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1,a=-dz/d*.5,b=dx/d*.5;for(const h of[.35,1.1,1.75])for(const e of[-1,0,1])if(los(P.x,P.y,P.z,x+a*e,y+h,z+b*e))return false;return true};
/* a: how deep inside its own store a spot is, b: how far along it. the store front is at 14 */
const mLoc=(m,x,z)=>{const f=m.fr;return[14+f[0]*(x-f[2])+f[1]*(z-f[3]),-f[1]*(x-f[2])+f[0]*(z-f[3])]};
const mFree=(m,x,z,gap=2.3)=>{const B=Z[m.zn].b;if(m.fr){const[a,b]=mLoc(m,x,z);if(a<14.95||a>21.6||Math.abs(b)>5.1)return false}if(x<(m.zn=='water'?-170:B[0])+.5||x>B[2]-.5||z<B[1]+.5||z>B[3]-.5)return false;if(MAV[m.zn](x,z)||Math.hypot(x-S.x,z-S.z)<gap&&Math.abs(m.y-S.y)<2)return false;const f=floorAt(x,z,m.y+.2);if(Math.abs(f-m.y)>.06||blocked(x,z,m.y,.42))return false;for(const o of mann)if(o!=m&&o.zn==m.zn&&Math.abs(o.y-m.y)<1&&Math.hypot(o.x-x,o.z-z)<.95)return false;return true};
const mFar=(m,l)=>mGeo(m.b,m.k,l,m.mi);
const mPut=m=>{m.n++;m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()},mPose=(m,k)=>{m.k=k;m.m.geometry=mGeo(m.b,k,0,m.mi)};
/* an ordinary move: another pose, another spot near its own, turned any way but towards you */
const mHid=m=>unseen(m.x,m.y,m.z,m.fr?0:1,m.zn),pickP=m=>{const P=m.ps,n=P?P.length:NS;for(let i=0;i<6;i++){const k=P?P[R()*n|0]:R()*n|0;if(k!=m.k)return k}return 0};
function shuffle(m){if(m.kd==4)return reseat(m);if(m.rv)return park(m);m.co=0;m.gl=0;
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
const FIFTH=5,groups=new Map();
/* they are picked store by store: one for every five, and at least one */
const mvPick=g=>{const n=Math.max(1,Math.round(g.L.length/FIFTH)),L=g.L.slice();for(const m of L)m.mv=0;for(let i=0;i<n&&L.length;i++)L.splice(R()*L.length|0,1)[0].mv=1;g.t=tt;g.new=1};
const groupInit=()=>{groups.clear();for(const m of mann){const k=m.fr?'s'+m.sh+'|'+Math.round(m.y0/6):m.zn+'|'+(m.kd==4?'seat':m.rv?'rv':Math.round(m.y0/6));let g=groups.get(k);if(!g)groups.set(k,g={L:[],k});g.L.push(m);m.gp=g}for(const g of groups.values())mvPick(g)};
/* seats in a place without an end: whoever is far behind you turns up again further on, and that is not moving */
const farSeat=m=>m.kd==4&&(LP[m.zn]||m.zn=='food'||m.zn=='con')&&(!m.st||Math.hypot(m.x-S.x,m.z-S.z)>(m.n2||14)+6);
const mine=m=>m.mv&&m.zn==zoneNow&&(m.fr?m.sh==shNow&&m.kd==1:!shNow&&m.kd!=4)&&Math.abs(m.y-S.y)<=(m.zn=='water'?3:1);
/* pick a clear spot in the middle of what you were just looking at, then the nearest mannequin you cannot see, and set it walking at you.
   the longer you stay in one store, the nearer it dares to be */
function bring(yaw,half,far=0){if(!MAV[zoneNow])return false;if((zoneNow=='con'||zoneNow=='wind')&&!shNow){if(R()<.8&&glass(yaw,half)||zoneNow=='con'&&R()<.5&&seatBring(yaw,half))return true;if(R()>.4)return true;}const Zc=CZ[zoneNow];if(Zc&&seats[zoneNow]&&R()<(zoneNow=='food'||zoneNow=='cine'?.74:.4)&&(glass(yaw,half)||seatBring(yaw,half)))return true;const C=shNow?CSh:Zc||CM,nr=Math.max(C.near*(shNow?.8:.62),C.near-stay*.016),st=Math.max(C.stop*(shNow?.85:.66),C.stop-stay*.012);
 for(let i=0;i<(shNow?34:14);i++){const a=yaw+(R()-.5)*2*half*(shNow?1.5:1),D=nr+R()*(R()+far*.5)*(C.far-nr)*1.1,x=S.x-Math.sin(a)*D,z=S.z-Math.cos(a)*D;if(!unseen(x,S.y,z,0,zoneNow)||!clearTo(x,S.y,z))continue;let b=null,bv=1e9;const wy=zoneNow=='water'?poolFloor(x,z,S.y+.3):0;if(wy<-1.4||wy>S.y+1.4)continue;for(const m of mann){if(m==lastC||m.co||!mine(m))continue;if(zoneNow=='water')m.y=wy;const d=Math.hypot(m.x-x,m.z-z)+(m.cw===undefined?0:16*Math.exp((m.cw-tt)/25));if(d<bv&&mHid(m)&&mFree(m,x,z,st)){bv=d;b=m}}if(!b)continue;leave(b);b.x=x;b.z=z;b.co=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,NP+(R()*(NW-NP)|0));b.r=Math.atan2(S.x-x,S.z-z);mPut(b);return true}
 /* no room between the racks: the nearest one turns to you where it stands */if(shNow){let b=null,bv=1e9;for(const m of mann){if(m.co||!mine(m)||!mHid(m))continue;const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d<1.3||dAng(Math.atan2(dx,dz),yaw)>half*1.9)continue;const v=d+(m==lastC?20:0);if(v<bv){bv=v;b=m}}if(b){b.co=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,[0,7,6,NP][R()*4|0]);b.r=Math.atan2(S.x-b.x,S.z-b.z);mPut(b);return true}return glass(yaw,half)}return false}
/* one that keeps its place has turned to you instead. in a window it may have come right up to the glass */
function glass(yaw,half){let b=null,bv=1e9;for(const m of mann){if(!m.mv)continue;if(m.kd==4){if(shNow||m==lastC||m.co||m.zn!=zoneNow||!m.st)continue;const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d>20||d<1.2||dAng(Math.atan2(dx,dz),yaw)>half+.3||lookAt(m)<0)continue;const v=d+(m.cw===undefined?0:16*Math.exp((m.cw-tt)/25));if(v<bv&&mHid(m)){bv=v;b=m}continue}if(!m.fr||m==lastC||m.co||m.zn!=zoneNow||(shNow?m.sh!=shNow||m.kd==0||m.kd==1:m.kd!=0&&m.kd!=3))continue;const dx=S.x-m.hx,dz=S.z-m.hz,d=Math.hypot(dx,dz)+Math.abs(m.y-S.y)*2;if(d>19||dAng(Math.atan2(dx,dz),yaw)>half+.28)continue;if(m.kd==0&&dAng(Math.atan2(dx,dz),m.hr)>1.25)continue;const v=d+(m.cw===undefined?0:16*Math.exp((m.cw-tt)/25));if(v<bv&&mHid(m)){bv=v;b=m}}if(!b)return false;if(b.kd==4){b.co=1;b.seen=0;b.cw=tt;b.gl=1;lastC=b;mPose(b,lookAt(b));mPut(b);return true}
 const w=Math.atan2(S.x-b.hx,S.z-b.hz);if(!unseen(b.hx,b.y,b.hz,0,b.zn))return false;const gx=b.hx-b.fr[0]*.4,gz=b.hz-b.fr[1]*.4;b.co=1;b.seen=0;b.cw=tt;lastC=b;b.x=b.hx;b.z=b.hz;if(b.kd==0&&b.b<6&&R()<.6&&unseen(gx,b.y,gz,0,b.zn)){b.gl=1;b.x=gx;b.z=gz;mPose(b,R()<.62?GLS:GLS+1);b.r=b.hr+Math.max(-.3,Math.min(.3,dSg(w,b.hr)))}else{mPose(b,b.kd==3?0:[0,7,8,6][R()*4|0]);b.r=w}mPut(b);return true}
const dSg=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
/* what you find when you look back: now and then one of them, in the toy store now and then a toy, and mostly nothing at all */
const LOOK={mann:.24,thing:.36};
function lookBack(d,half,k){return d.w<LOOK.mann?bring(d.y,half,k):d.w<LOOK.mann+LOOK.thing?mvBring(d.y,half,k)||d.t>1.2:true}
function mannStep(dt=0){if(!S||mode=='title')return;const n=mann.length;
 for(let i=0;i<n;i++){const m=mann[i],turn=i%6==mi;/* what stands behind a pillar is checked a few at a time */if(!G[m.zn].visible&&!m.seen)continue;if(unseen(m.x,m.y,m.z,0,m.zn)||m.hid){if(m.hid&&turn)m.hid=mHid(m);if(m.seen&&mHid(m)){m.seen=0;if(m.mv||m.co)shuffle(m)}}else{m.seen=1;m.gp.t=tt;m.gp.new=0;if(turn&&!m.fr)m.hid=mHid(m)}}mi=(mi+1)%6;if(!mi)for(const g of groups.values()){const m=g.L[0];if(!g.new&&tt-g.t>45&&(m.zn!=zoneNow||m.zn!='dept'&&!AK.includes(m.zn)&&Math.hypot(m.hx-S.x,m.hz-S.z)>30))mvPick(g)};for(const q of stands)if(q.m&&(!q.m.co||q.m.zn!=q.zn)&&unseen(q.o.position.x,q.o.position.y,q.o.position.z,1,q.zn)){q.m=null;q.o.visible=false}if(!dt)return;if(!mi)shNow=zoneNow=='con'||zoneNow=='wind'?inShop():0;{const k=zoneNow+shNow;stay=k==lastZ?stay+dt:0;lastZ=k}
 /* ay, ap: where you were looking. once that has left the view, somebody there starts walking */
 const w=(dAng(S.yaw,oy)+Math.abs(S.pitch-op_))/dt,jump=Math.hypot(S.x-ox,S.z-oz)>3;oy=S.yaw;op_=S.pitch;ox=S.x;oz=S.z;const vh=cam.fov*Math.PI/360,hh=Math.atan(Math.tan(vh)*cam.aspect),gone=dAng(S.yaw,ay)>hh||Math.abs(S.pitch-ap)>vh+.12;still=w<.5?still+dt:0;
 if(jump||!MAV[zoneNow]){ay=S.yaw;ap=S.pitch;held=1;due.length=0}else if(gone){if(held&&!due.some(d=>dAng(d.y,ay)<.5)&&R()<(CZ[zoneNow]?CZ[zoneNow].p:1))due.push({y:ay,t:0,w:R()});if(due.length>2)due.shift();ay=S.yaw;ap=S.pitch;held=w<1.1}else if(still>.2){ay=S.yaw;ap=S.pitch;held=1}
 /* one for each view you left, unless one is already waiting there */
 for(let i=due.length-1;i>=0;i--){const d=due[i];d.t+=dt;const k=Math.min(1,d.t/.8);if(d.t>3||d.t>.15&&dAng(S.yaw,d.y)<.15&&Math.abs(S.pitch-ap)<.15||mann.some(m=>m.co&&!m.seen&&m.zn==zoneNow&&(shNow?m.fr&&m.sh==shNow:m.kd!=4||zoneNow!='con'||Math.abs(m.y-S.y)<1.5)&&dAng(Math.atan2(S.x-m.x,S.z-m.z),d.y)<1.7)||lookBack(d,Math.min(.4,hh*(.55+.25*k)),k))due.splice(i,1)}
 /* still out of sight: keep it turned to you, and let it go if you have moved on */
 for(const m of mann)if(!m.co&&!m.seen&&m.zn==zoneNow&&(m.mv||farSeat(m))&&R()<.03&&(m.kd==4?!m.st||Math.hypot(m.x-S.x,m.z-S.z)>(m.n2||14)+6:Math.hypot(m.x-m.hx,m.z-m.hz)>m.rg)&&mHid(m))shuffle(m);/* and the last ones wander back to their own departments */
 for(const m of mann)if(m.co&&!m.seen&&mHid(m)){const D=Math.hypot(m.x-S.x,m.z-S.z);if(m.zn!=zoneNow||m.kd!=0&&m.kd!=4&&Math.abs(m.y-S.y)>(m.zn=='water'?3.6:1)||D>(m.fr||m.kd==4?22:(CZ[m.zn]||CM).drop)||D<(m.fr?1.2:1.7)||m.fr&&m.kd==1&&m.sh!=shNow)shuffle(m);else if(!m.gl){const r=Math.atan2(S.x-m.x,S.z-m.z);if(dAng(r,m.r)>.05){m.r=r;m.m.rotation.y=r;m.m.updateMatrixWorld()}}}}
/* skating into one turns you aside instead of stopping you dead */
function mBump(m){const dx=S.x-m.x,dz=S.z-m.z,d=Math.hypot(dx,dz);if(d>=.62||d<.01)return;bump(m.x,m.z,.62);const nx=dx/d,nz=dz/d,v=S.hx*nx+S.hz*nz;if(v<0){const t=S.hx*-nz+S.hz*nx>=0?1:-1,k=Math.min(2.2,-v);S.hx+=-v*nx-nz*t*k*.5;S.hz+=-v*nz+nx*t*k*.5}}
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
function seatBring(yaw,half){const L=seats[zoneNow];if(!L)return false;let b=null,bv=-1;for(const m of mann)if(m.mv&&m.kd==4&&m.zn==zoneNow&&m!=lastC&&!m.co&&mHid(m)){const d=Math.hypot(m.x-S.x,m.z-S.z)+R()*4;if(d>bv){bv=d;b=m}}if(!b)return false;
 for(let i=0;i<40;i++){const s=L[R()*L.length|0];if(b.lie?!s[5]:s[5])continue;const p=seatAt(s,b);if(!p)continue;const dx=S.x-p[0],dz=S.z-p[2],d=Math.hypot(dx,dz);if(d<(b.n1||2.6)||d>(b.n2||14)*.9||dAng(Math.atan2(dx,dz),yaw)>half+.1||!unseen(p[0],p[1],p[2],0,b.zn)||mann.some(o=>o!=b&&o.zn==b.zn&&Math.abs(o.y-p[1])<1&&Math.hypot(o.x-p[0],o.z-p[2])<1))continue;const o=[b.x,b.y,b.z,b.r];b.x=p[0];b.y=p[1];b.z=p[2];b.r=p[3];const k=lookAt(b);if(k<0){[b.x,b.y,b.z,b.r]=o;continue}b.hx=b.x;b.hz=b.z;b.y0=b.y;b.hr=b.r;b.st=1;b.co=1;b.gl=1;b.seen=0;b.cw=tt;lastC=b;mPose(b,k);mPut(b);return true}return false}
/* the ones that stand about in the offices and hallways are nowhere at all until you look away */
const park=m=>{m.co=0;m.gl=0;m.x=m.hx=4000;m.z=m.hz=4000;mPose(m,0);mPut(m)};
/* how far off they keep, and how often one is there when you look back */
const CZ={wind:{near:9,far:30,stop:7.5,drop:48,p:1},con:{near:10,far:32,stop:8,drop:50,p:1},halls:{near:8,far:25,stop:6.4,drop:42,p:.5},office:{near:6,far:20,stop:4.6,drop:34,p:.75},food:{near:5,far:14,stop:4,drop:24,p:.8},cine:{near:5,far:14,stop:4,drop:24,p:.85},water:{near:5.5,far:19,stop:4.4,drop:30,p:.7},beach:{near:5,far:15,stop:4,drop:26,p:.6}};
for(const k in CZ)MAV[k]=()=>false;MAV.con=MAV.con||(()=>false);MAV.cine=x=>x<45.4;MAV.beach=(x,z)=>x>48.5&&x<67;
function seatInit(put,J){const U_=[OUT.mens[0],OUT.casual[0],OUT.mens[2],OUT.casual[2],OUT.denim[1],OUT.mens[1],OUT.casual[4],OUT.mens[4],OUT.denim[0]],SKN=[0xe6ded0,0xd9cbb8,0xcdbda6,0xe0d6c8,0xbfae98];let q=0;
 for(const s of J.spots.sit||[]){const k=s[5],L=seats[s[4]]=seats[s[4]]||[];if(k==3)for(const e of[-.62,.62])for(const f of[0,Math.PI]){const r=s[3]+f;L.push([s[0]+Math.cos(s[3])*e,s[1],s[2]-Math.sin(s[3])*e,r])}else for(let n=k==5?4:1;n--;)L.push([s[0]-Math.sin(s[3])*.02,s[1]+(k==5?.12:0),s[2]-Math.cos(s[3])*.02,s[3]])}
 seats.cine=[];for(let r=0;r<10;r++)for(let i=0;i<28;i++){const z=-22+i*1.1;if(z>-8.6&&z<-6.8||z>8)continue;seats.cine.push([46+2*r+1.13,6+.5*r,z+.45,-HP])}
 seats.beach=(seats.beach||[]);for(let i=0;i<7;i++)seats.beach.push([34+2.2*i,6.36,i%2?44:20.5+.2*i,Math.PI,0,1]);
 const add=(zn,n,x={})=>{if(!seats[zn]||!seats[zn].length)return;for(let i=0;i<n;i++){const o=i%4==3?bareM(SKN[q%5]):U_[q%9],s=seats[zn][(i*37+11)%seats[zn].length];put([s[0],s[1],s[2],0,s[3]],o,{zn,k:STH+3,kd:4,mi:i%6==5?1:0,wr:.25+.1*(q%4),sk:SKN[q++%5],...x})}};
 add('food',8,{n2:15});add('cine',9,{n1:2.2,n2:13});add('office',5,{n1:3.2,n2:18});add('con',6,{n1:3.5,n2:22});add('beach',2,{lie:1,n1:3,n2:24,k:LIE+2});
 const st=(zn,y,n)=>{for(let i=0;i<n;i++){const o=q%3==0?bareM(SKN[q%5]):U_[(q*2)%9];put([4000,y,4000,0,0],o,{zn,rv:1,wr:.3,sk:SKN[q++%5]})}};st('halls',0,2);st('wind',0,2);st('con',0,2);st('office',6,2);st('food',0,1);st('water',0,2);st('beach',6,1);st('cine',6,1);
 /* somebody else on the canal */
 for(const i of[1,4]){const o=i==1?U_[0]:bareM(SKN[2]),m=new T.Mesh(mGeo(o.b,STH+3),mannMat(o,.3,SKN[i%5]));ride[i].g.add(m);m.position.set(0,.235,-.5);riders.push({m,i,o,seen:0})}}
const riders=[];
function riderStep(){for(const r of riders){const g=ride[r.i].g,p=g.position,x=p.x-Math.sin(g.rotation.y)*.5,z=p.z-Math.cos(g.rotation.y)*.5;r.m.visible=S.ride!=r.i;const u=unseen(x,p.y,z,0,'con');if(!u)r.seen=1;else if(r.seen||!r.on){r.seen=0;r.on=1;const a=dSg(Math.atan2(S.x-x,S.z-z),g.rotation.y);r.m.geometry=mGeo(r.o.b,Math.abs(a)<1.6?STH+Math.max(0,Math.min(6,Math.round(a/hYaw+3))):STH+(R()<.5?0:6))}if(p.distanceTo(cam.position)<60)shine(r.m.material,x,p.y+1,z)}}
/* ---------- the lights ---------- */
/* Down in the hallways and up in the offices they go out one row at a time, from far away, coming towards you, and stop just short.
   Everywhere else the power fails for a moment, and when it is back everyone near you has turned around */
let pw=1,ev=null,evT=34+R()*22,nCut=0;U.uDk={value:new T.Vector3(0,1,0)};
const faceAll=()=>{for(const q of pics)if(q.p.distanceTo(cam.position)<20){q.s=3;q.m.geometry=picG[q.k+3*PN]}for(const m of mann){if(!m.mv||m.zn!=zoneNow||Math.abs(m.y-S.y)>2.5&&m.kd!=4||Math.hypot(m.x-S.x,m.z-S.z)>17)continue;if(m.kd==4){const k=lookAt(m);if(k<0)continue;mPose(m,k)}else{m.r=Math.atan2(S.x-m.x,S.z-m.z);if(m.gl)continue;mPose(m,[0,0,7,8][R()*4|0])}m.co=1;m.cw=tt;mPut(m)}};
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
const youMake=()=>{const m=mannMat({b:0,pal:YP,bt:DN},0);m.defines.YOU=1;m.defines.MSK='0.';m.uniforms.uPal.value=YP.map(h=>V3((h>>16)/255,(h>>8&255)/255,(h&255)/255));m.uniforms.tMn={value:TXR.mn_you};m.uniforms.uRib.value=1;return L_.rig('you',m)};
/* ---------- the doll store ---------- */
/* a doll that you cannot see turns its head to you. so do all the others. one of them does not stay on her chair */
const DOL={L:[],M:[],F:[],w:null,c:null,t:0,hid:0,at:0,rk:0,rv:0,o:V3(0,0,0),r:0,px:1e9,pz:1e9};
function dollInit(J){const D=J.spots.doll;if(!D||!D.length||!dynE.dhead0)return;const by=[[],[],[],[]];for(const d of D)by[d[4]].push(d);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 by.forEach((l,k)=>{if(!l.length)return;const m=thing('dhead'+k,0,l.length),f=thing('dfar'+k,0,l.length);G.wind.add(m,f);m.count=f.count=0;DOL.M.push(m);DOL.F.push(f);m.far=f;l.forEach((d,i)=>{const y=dSg(0,0)+(R()-.5)*.9;DOL.L.push({m,i,x:d[0],y:d[1],z:d[2],r:d[3],sc:d[5],q:y,p:0,o:(R()-.5)*.16,w:R()<.06,X:new T.Matrix4()});x0=Math.min(x0,d[0]);x1=Math.max(x1,d[0]);z0=Math.min(z0,d[2]);z1=Math.max(z1,d[2])})});
 DOL.o.set((x0+x1)/2,1.4,(z0+z1)/2);DOL.r=Math.hypot(x1-x0,z1-z0)/2;for(const d of DOL.L)dollSet(d);
 const W=J.spots.dwalk,w=J.spots.dollW;DOL.W=W;DOL.w=thing('dollW');DOL.wh=thing('dhead1');DOL.wh.position.set(w[0],w[1],w[2]);DOL.wh.scale.setScalar(w[5]);DOL.w.add(DOL.wh);G.wind.add(DOL.w);DOL.c=thing('dchair');G.wind.add(DOL.c);const h=W[0];DOL.c.position.set(h[0],h[1],h[2]);DOL.c.rotation.order='YXZ';DOL.c.rotation.y=h[3];
 DOL.h=J.spots.dhouse;DOL.y=thing('dmini');G.wind.add(DOL.y);for(const m of[DOL.w,DOL.wh,DOL.c,DOL.y])m.matrixAutoUpdate=true;dollPut(0)}
const dollSet=d=>{d.X.compose(_p.set(d.x,d.y,d.z),_q.setFromEuler(_e.set(d.p,d.r+d.q,d.o,'YXZ')),_s.setScalar(d.sc));_s.set(1,1,1)};
/* only the heads in view are drawn, and the far ones with fewer pieces */
function dollDraw(P){for(const m of DOL.M)m.count=m.far.count=0;const n2=Q.lvl?30:12;for(const d of DOL.L){if(dHid(d.x,d.y+.05,d.z,.16*d.sc))continue;const m=(d.x-P.x)**2+(d.y-P.y)**2+(d.z-P.z)**2<n2*d.sc*d.sc?d.m:d.m.far;m.setMatrixAt(m.count++,d.X)}for(const m of DOL.M)for(const q of[m,m.far]){q.visible=q.count>0;if(q.count){q.instanceMatrix.needsUpdate=true}}}
/* her place: on the seat, or on the floor facing you */
function dollPut(i){const w=DOL.W[i],c=w[4];DOL.at=i;DOL.w.position.set(w[0]+(c?Math.sin(w[3])*.03:0),w[1]+(c?.465:.0),w[2]+(c?Math.cos(w[3])*.03:0));const a=S?Math.atan2(S.x-w[0],S.z-w[2]):w[3];DOL.w.rotation.y=c?w[3]:a;DOL.wh.rotation.set(0,0,c?0:.12,'YXZ');DOL.hid=0}
function dollLook(){/* only the head, on the chair */const w=DOL.W[DOL.at];if(!w[4]||!S)return;const a=dSg(Math.atan2(S.x-w[0],S.z-w[2]),w[3]);DOL.wh.rotation.y=Math.max(-2.4,Math.min(2.4,a))}
const dHid=(x,y,z,r)=>{mS2.center.set(x,y,z);mS2.radius=r;return!fr_.intersectsSphere(mS2)};
function dollStep(dt){if(!DOL.L.length)return;const P=cam.position,d=Math.hypot(P.x-DOL.o.x,P.z-DOL.o.z),on=G.wind.visible&&d<30&&Math.abs(P.y-1.6)<4;for(const m of[...DOL.M,...DOL.F,DOL.w,DOL.c,DOL.y])m.visible=on;DOL.in=on&&d<8?1:0;if(!on)return;
 if(DOL.sh!==(DOL.sh=1)||!DOL.lit){DOL.lit=1;for(const m of[...DOL.M,...DOL.F]){shine(m.material,DOL.o.x,1.2,DOL.o.z,'wind');const u=m.material.uniforms;/* they stand under the shelf lights */u.uTop.value.multiplyScalar(1.7);u.uSide.value.multiplyScalar(2.3)}shine(DOL.c.material,DOL.c.position.x,1,DOL.c.position.z,'wind')}
 const wp=DOL.w.position;shine(DOL.w.material,wp.x,wp.y+.6,wp.z,'wind');DOL.wh.material.uniforms.uTop.value.copy(DOL.w.material.uniforms.uTop.value);DOL.wh.material.uniforms.uSide.value.copy(DOL.w.material.uniforms.uSide.value).multiplyScalar(1.4);DOL.wh.material.uniforms.uBot.value.copy(DOL.w.material.uniforms.uBot.value);
 if(mode!='play'||!S){dollDraw(P);return}
 /* the shelves: a few at a time, only those out of sight */if(d<DOL.r+9)for(let n=0;n<40;n++){const q=DOL.L[DOL.t=(DOL.t+1)%DOL.L.length];if(!dHid(q.x,q.y+.05,q.z,.14*q.sc))continue;const dx=S.x-q.x,dz=S.z-q.z,D=Math.hypot(dx,dz),a=dSg(Math.atan2(dx,dz),q.r),y=q.w?q.q:Math.max(-2.3,Math.min(2.3,a)),p=q.w?0:-Math.max(-.6,Math.min(.6,Math.atan2(P.y-q.y,Math.max(D,.3))));if(Math.abs(y-q.q)<.02&&Math.abs(p-q.p)<.02)continue;q.q=y;q.p=p;q.o=(R()-.5)*(R()<.12?.7:.12);dollSet(q)}
 dollDraw(P);
 /* her chair goes on rocking for a while after she has left it */DOL.rk*=Math.exp(-dt*.10);DOL.rv+=dt*2.3;DOL.c.rotation.x=calm?0:Math.sin(DOL.rv)*DOL.rk;if(DOL.at==0){DOL.w.rotation.x=0}
 const hid=dHid(wp.x,wp.y+.45,wp.z,.62);if(hid){DOL.hid+=dt;if(DOL.at==0)dollLook()}else DOL.hid=0;
 if(DOL.hid>1.1&&d<DOL.r+7){DOL.hid=-1.5-R()*2;/* the nearest place that is out of sight and not too close */let b=-1,bv=1e9;DOL.W.forEach((w,i)=>{if(i==DOL.at||!dHid(w[0],w[1]+.45,w[2],.65))return;const D=Math.hypot(w[0]-S.x,w[2]-S.z);if(D<1.5||D>9)return;const v=D+R()*2.2+(i?0:3);if(v<bv){bv=v;b=i}});if(b>=0){if(DOL.at==0){DOL.rk=.17;DOL.rv=0}dollPut(b);if(b==0)DOL.rk=0}}
 /* the small house: whoever is in the store stands in it, in the same place */const H=DOL.h,y=DOL.y,f=H.f,hx=H.p[0],hz=H.p[2];if(dHid(y.position.x,y.position.y+.09,y.position.z,.16)||!DOL.my){DOL.my=1;const dx=S.x-f[2],dz=S.z-f[3],a=14+f[0]*dx+f[1]*dz,b=-f[1]*dx+f[0]*dz,u=Math.max(.02,Math.min(.97,(a-14.3)/7.7)),v=Math.max(-.47,Math.min(.47,b/11)),co=Math.cos(H.r),si=Math.sin(H.r),D=(.5-u)*H.d,out=a<14.2;/* facing the hall is +D */const lx=dollSide(H,f)*v*H.w;y.visible=on&&!out;y.position.set(hx+lx*co+D*si,H.p[1]+H.h,hz-lx*si+D*co);y.rotation.y=S.yaw+Math.PI}shine(y.material,hx,1.3,hz,'wind')}
/* which way along the house is along the store */
const dollSide=(H,f)=>{const co=Math.cos(H.r),si=Math.sin(H.r);/* store b axis in the mall: (-iz, ix) */return(co*-f[1]+-si*f[0])>=0?1:-1};
/* ---------- the posters ---------- */
/* 0 as it was printed, 1 somebody is missing, 2 nobody is left, 3 not the same picture any more */
const pics=[],picG=[],PN=8;
function picInit(J){if(!TXR.pics)return;for(let s=0;s<4;s++)for(let k=0;k<PN;k++){const g=new T.PlaneGeometry(1,1.5),u=g.attributes.uv,a=k/PN,b=1-(s+1)/4;for(let i=0;i<4;i++)u.setXY(i,a+.0006+u.getX(i)*(1/PN-.0012),b+.0008+u.getY(i)*(.25-.0016));picG.push(g)}
 (J.spots.pic||[]).forEach((p,i)=>{const n=[Math.sin(p[3]),Math.cos(p[3])],lit=p[6],q=lit?null:probe(p[0]+n[0]*.6,p[1],p[2]+n[1]*.6,p[5]),k=p[7]!==undefined?p[7]:(i*5+(i>>3))%PN,m=new T.Mesh(picG[k],new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic,uniforms:{...U,tMap:{value:TXR.pics},uGain:{value:lit?V3(.9,.9,.87):q.s.clone().multiplyScalar(1.75)}}}));m.position.set(p[0]+n[0]*.042,p[1],p[2]+n[1]*.042);m.rotation.y=p[3];m.scale.setScalar(p[4]);m.matrixAutoUpdate=false;m.updateMatrix();G[p[5]].add(m);pics.push({m,k,s:0,seen:0,p:m.position,zn:p[5],n,r:p[4]})})}
function picStep(){const P=cam.position;for(const q of pics){const d=q.p.distanceTo(P);q.m.visible=d<40&&(P.x-q.p.x)*q.n[0]+(P.z-q.p.z)*q.n[1]>0;if(d>46){if(q.s&&!q.far){q.far=1;if(R()<.6){q.s=0;q.m.geometry=picG[q.k]}}continue}q.far=0;mS2.center.copy(q.p);mS2.radius=.95*q.r;const v=q.m.visible&&fr_.intersectsSphere(mS2);if(v){if(d<13)q.seen=1}else if(q.seen){q.seen=0;const r=R();q.s=q.s==0?(r<.82?1:0):q.s==1?(r<.7?2:r<.85?3:1):q.s==2?(r<.65?3:2):(r<.3?0:r<.6?2:3);q.m.geometry=picG[q.k+q.s*PN]}}}
/* ---------- every time you come back around, something is a little different ---------- */
/* lap: how often you have come back to the main hall. lapD: how wrong it is now, 0 to 6. 6 is everything lit and nobody anywhere, and then it goes on */
const LSEQ=[0,1,2,3,4,5,3,2,5,4];let lap=0,lapD=0,lapAway=0,lapNew=0;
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
/* how many stores have their gate down, for each lapD. none: they are all open, all the time */const GATES=[0,0,0,0,0,0,0];
function gateStep(){if(!GT.length)return;let ch=0;const n=GATES[lapD]*GT.length|0;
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
const CR=[],HALLN=0;let crI=0,crA=0;
/* one figure at the rail upstairs, some of the time. never more than two */const seeK=[0,.035,.035,0,.035,.07,0];
function crowdInit(J){const C=[0xe6ded0,0xd9cbb8,0xcdbda6,0xe0d6c8,0xbfae98],O=[OUT.ladies[4],OUT.mens[2],OUT.casual[2],OUT.coats[1],OUT.casual[0],OUT.mens[0],OUT.ladies[3],OUT.coats[2],OUT.casual[4]],L=[...(J.spots.crowd||[])];for(let i=0;i<HALLN;i++)L.push([4000,0,4000,0,'con','hall',0]);let q=0;
 for(const p of L){const[x,y,z,r,zn,t,sh]=p,bare=t=='turn'||t=='corner'||q%4==3,o=bare?bareM(C[q%5]):O[(q*5+(q>>3))%9],m=new T.Mesh(mGeo(o.b,0,2),mannMat(o,.3+.1*(q%4),C[q%5]));q++;m.visible=false;m.matrixAutoUpdate=false;m.onBeforeRender=()=>{U.uPm.value=pMode(zn);U.uSd.value=sh&&stD[sh]||1};G[zn].add(m);const s=new T.Mesh(shadowG,shadowM);s.position.y=.014;s.scale.set(.78,1,.62);s.renderOrder=1;m.add(s);CR.push({m,b:o.b,x,y,z,hr:r,r,zn,t,sh,k:0,l:2,on:0,rk:R(),seen:0,st:0})}
 {const b=CR.filter(c=>c.t=='bal').sort((a,b)=>a.rk-b.rk);b.forEach((c,i)=>c.i=i/b.length)}}
const crWant=c=>c.t=='bal'?c.i<seeK[lapD]:0;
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
const TL={t:80,on:0,b:[],h:0,m:null};
function tailAt(k){const D=[10.5,19,28,37][k];if(zoneNow=='wind'){const w=wloc(S.x,S.z),p=W.j.spots.wind.pts,n=p.length/3,i=Math.round(w.s*2),a=p[Math.max(0,Math.min(n-1,i))*3+2],f=-(Math.sin(S.yaw)*Math.sin(a)+Math.cos(S.yaw)*Math.cos(a))>0?1:-1,j=i-f*Math.round(D*2);if(j<0||j>=n)return null;return[p[j*3],p[j*3+1]]}
 const x=S.x+Math.sin(S.yaw)*D,z=S.z+Math.cos(S.yaw)*D;return z<-59||z>59||Math.abs(x)>13.5?null:[x,z]}
function tailStep(dt){const ok=zoneNow=='wind'&&S.ride<0&&!shNow&&!calm;
 if(!TL.on){for(const b of TL.b)b.w=0;if(!ok||lapD==6)return;const sp=Math.hypot(S.hx,S.hz);TL.t-=dt*(sp>1?1:.4);if(TL.t>0||sp<1)return;
  const L=[];for(let k=0;k<4;k++){const p=tailAt(k);if(!p)break;mS2.center.set(p[0],S.y+2,p[1]);mS2.radius=6.5;if(fr_.intersectsSphere(mS2))break;L.push(p)}if(L.length<2){TL.t=2;return}
  TL.b=L.map(p=>({x:p[0],z:p[1],r:9.4,w:.985,a:0}));TL.on=1;TL.h=0;TL.look=0;TL.zn=zoneNow;TL.s=0;return}
 TL.h+=dt;if(TL.zn!=zoneNow&&!(TL.zn=='wind'&&zoneNow=='con'||TL.zn=='con'&&zoneNow=='wind')||TL.h>75){TL.on=0;TL.b=[];TL.m0=0;TL.t=90;return}
 const b0=TL.b[0],vis=TL.b.some(b=>{mS2.center.set(b.x,S.y+1.4,b.z);mS2.radius=2.4;return fr_.intersectsSphere(mS2)});
 if(!TL.s){if(!vis){if(TL.h>26){TL.on=0;TL.b=[];TL.m0=0;TL.t=60+R()*60}return}/* somebody goes and stands in the dark while it is still dark */
  TL.look+=dt;if(!TL.m0){TL.m0=1;const m=mann.find(m=>m.rv&&m.zn==zoneNow);if(m&&R()<.3)for(let i=0;i<20;i++){const q=TL.b[Math.min(1,TL.b.length-1)],X=q.x+(R()-.5)*4,Z_=q.z+(R()-.5)*4;if(Math.hypot(X-S.x,Z_-S.z)>7&&mFree(m,X,Z_,6)&&clearTo(X,S.y,Z_)){m.x=X;m.z=Z_;m.y=S.y>5?6:0;m.co=1;m.seen=1;m.cw=tt;mPose(m,[0,7,8,NP][R()*4|0]);m.r=Math.atan2(S.x-X,S.z-Z_);mPut(m);break}}}
  if(TL.look>1.5){TL.s=1;TL.q=0}return}
 TL.q+=dt;TL.b.forEach((b,i)=>{const k=Math.max(0,Math.min(1,(TL.q-i*1.05)/.35));b.w=.985*(1-k*k*(3-2*k))});if(TL.q>TL.b.length*1.05+.6){TL.on=0;TL.b=[];TL.m0=0;TL.t=110+R()*90}}
/* ---- parts of the main hall with no light. there are none now: put [x, z, radius] in here for a lapD to have some ---- */
const DZ=[],DB=[];
function blobStep(dt){const T_=DZ[lapD]||[],away=!G.con.visible;for(let i=0;i<4;i++){const b=DB[i]=DB[i]||{x:0,z:0,r:1,w:0},t=T_[i];if(t&&(b.w<=0||away)){b.x=t[0];b.z=t[1];b.r=-t[2]}const w=t&&b.x==t[0]&&b.z==t[1]?.875:0;b.w=away?w:b.w+Math.max(-dt*.7,Math.min(dt*.7,w-b.w))}
 let n=0;const V=U.uBl.value;for(const b of[...LFT.b,...DB,...TL.b])if(b.w>.002&&n<NB)V[n++].set(b.x,b.z,b.r,b.w);U.uBn.value=n}
/* ---- counting ---- */
let escV=1,escT=0;
function lapSet(n){lap=n;lapD=n<LSEQ.length?LSEQ[n]:LSEQ[1+(n-1)%(LSEQ.length-1)];escV=lapD==3?0:1;for(const c of conv)if(c[9]&&c[2]>-60&&c[3]<60){if(!c.v0)c.v0=[c[4],c[5]];c[4]=c.v0[0]*escV;c[5]=c.v0[1]*escV}for(const c of CR){c.st=0;c.gone=0}if(lapD>1)for(const q of pics)if(q.m.parent==G.con){q.s=lapD==6?2:Math.max(q.s,lapD>3?3:1);q.m.geometry=picG[q.k+q.s*PN]}setStalls(S&&S.loop||0)}
function lapStep(dt){escT+=dt*escV;if(!dt||!S)return;if(zoneNow!='con'&&S.ride<0){lapAway+=dt;if(lapAway>16&&!lapNew&&!G.con.visible){lapNew=1;lapSet(lap+1)}}else if(zoneNow=='con'){if(lapAway<16)lapAway=Math.max(0,lapAway-dt*.5);if(lapNew){lapNew=0;lapAway=0}else if(lapAway>=16)lapAway=0}
 gateStep();silStep(dt);crowdStep(dt);tailStep(dt);blobStep(dt)}
function lapInit(J){gateInit(J);silInit(J);crowdInit(J);lapSet(0)}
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
/* ---------- the elevators ---------- */
/* Every floor that the elevators stop at. n: what is on the button. y: how high the floor is, in metres.
   To add a floor, build it, give each shaft a doorway there (lift[id] in w1_con.js), and add one line here. The buttons, the signs and the doors follow from this list */
const FLOORS=[{n:'1',y:0},{n:'2',y:6},{n:'3',y:24}];
const LFT={sh:[],b:[],m:null,on:-1},LW=1.3,LD=15.2;
const flAt=y=>{let b=0;FLOORS.forEach((f,i)=>{if(Math.abs(f.y-y)<Math.abs(FLOORS[b].y-y))b=i});return b};
const lSm=t=>t*t*(3-2*t);
function liftInit(J){const by={};for(const l of J.lifts){const s=Math.sign(l[0]),zc=(l[3]+l[4])/2,id=s+'|'+zc.toFixed(1),q=by[id]=by[id]||{s,zc,d:FLOORS.map(()=>0),st:new Set(),at:0,pos:0,run:null,w:0,sel:-1};q.st.add(flAt(l[2]))}
 LFT.sh=Object.values(by);if(!dynE.ldoor||!LFT.sh.length)return;const n=LFT.sh.length*FLOORS.length*2,mt=dynMat();mt.defines.INSL=1;const m=LFT.m=thing('ldoor',mt,n);m.geometry=m.geometry.clone();for(const a of['iT','iS','iB','iC'])m.geometry.setAttribute(a,new T.InstancedBufferAttribute(new Float32Array(n*3).fill(.6),3));m.matrixAutoUpdate=false;LFT.g=new T.Group();root.add(LFT.g);LFT.g.add(m);
 const pic=(t,w,h,g)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic,uniforms:{...U,tMap:{value:t},uGain:{value:V3(g,g,g)}}}));p.onBeforeRender=()=>{U.uPm.value=pMode('con');U.uSd.value=1};LFT.g.add(p);return p};
 for(const q of LFT.sh){q.cd=cv(160,88,()=>{});q.td=new T.CanvasTexture(q.cd);q.cp=cv(192,96+104*FLOORS.length,()=>{});q.tp=new T.CanvasTexture(q.cp);for(const t of[q.td,q.tp]){t.colorSpace=T.NoColorSpace;t.anisotropy=maxA}
  const ry=-q.s*HP;q.out=[];for(const f of q.st){const p=pic(q.td,.6,.33,1.5);p.position.set(14.893*q.s,FLOORS[f].y+3.5,q.zc);p.rotation.y=ry;q.out.push(p)}
  q.in=pic(q.td,.42,.2,1.5);q.in.rotation.y=-ry;q.h=.17+.185*FLOORS.length;q.pl=pic(q.tp,q.h*192/(96+104*FLOORS.length),q.h,.8);q.pl.rotation.y=Math.PI;liftPut(q);liftDraw(q)}
 const P=$('lift');if(!P)return;const L=P.querySelector('div');[...FLOORS].reverse().forEach(f=>{const b=document.createElement('button'),i=FLOORS.indexOf(f);b.textContent=f.n;b.setAttribute('aria-label','Floor '+f.n);b.onclick=()=>liftGo(i);L.appendChild(b);f.b=b});$('liftk').textContent=touch?'':'or press '+FLOORS.map(f=>f.n).join(', ').replace(/, ([^,]*)$/,' or $1');
 addEventListener('keydown',e=>{if(mode!='play'||e.repeat||LFT.on<0)return;const i=FLOORS.findIndex(f=>f.n==e.key);if(i>=0)liftGo(i)})}
/* the plate with the buttons and the sign move with the car */
const liftPut=q=>{const y=FLOORS[q.at].y;q.in.position.set(15.458*q.s,y+2.84,q.zc);q.pl.position.set(15.86*q.s,y+1.32,q.zc+LW-.012);const p=probe(16.6*q.s,y+1.4,q.zc,y>18?'third':'con').s;q.pl.material.uniforms.uGain.value.set(p.x,p.y,p.z).multiplyScalar(1.7)};
function liftDraw(q){const t=q.txt===undefined?FLOORS[q.at].n:q.txt,up=q.run&&q.run.go?Math.sign(q.run.to-q.run.from):0,k=t+'|'+up+'|'+q.sel;if(k==q.key)return;q.key=k;const g=q.cd.getContext('2d');fill(g,'#070607',160,88);g.fillStyle='#ff7a3c';g.shadowColor='#ff5a1e';g.shadowBlur=9;g.font='700 66px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(t,up?98:80,48);if(up){g.beginPath();const y=up>0?28:60,d=up>0?30:-30;g.moveTo(40,y);g.lineTo(56,y+d);g.lineTo(24,y+d);g.fill()}g.shadowBlur=0;g.fillStyle='#0004';for(let y=0;y<88;y+=4)g.fillRect(0,y,160,1);q.td.needsUpdate=true;
 const p=q.cp.getContext('2d'),H=q.cp.height,gr=p.createLinearGradient(0,0,192,H);gr.addColorStop(0,'#b4b6b6');gr.addColorStop(.5,'#8f9292');gr.addColorStop(1,'#a9abab');p.fillStyle=gr;p.fillRect(0,0,192,H);for(let y=0;y<H;y+=2){p.fillStyle=`rgba(${(y*37)%2?'255,255,255':'0,0,0'},${.02+((y*53)%7)*.006})`;p.fillRect(0,y,192,1)}p.strokeStyle='#5c5f5f';p.lineWidth=4;p.strokeRect(5,5,182,H-10);p.fillStyle='#4e5252';for(const[x,y]of[[18,18],[174,18],[18,H-18],[174,H-18]]){p.beginPath();p.arc(x,y,5,0,7);p.fill()}
 FLOORS.forEach((f,i)=>{const y=H-86-104*i,on=q.sel==i;p.beginPath();p.arc(96,y,41,0,7);p.fillStyle='#575b5b';p.fill();p.beginPath();p.arc(96,y,35,0,7);p.fillStyle=on?'#ffb35a':'#e2e0d6';p.fill();p.lineWidth=3;p.strokeStyle=on?'#fff0cc':'#8a8c88';p.stroke();p.fillStyle='#1c1d1d';p.font='700 42px Arial,sans-serif';p.textAlign='center';p.textBaseline='middle';p.fillText(f.n,96,y+3)});q.tp.needsUpdate=true}
/* a button is pressed */
function liftGo(i){const q=LFT.sh[LFT.on];if(!q||!q.st.has(i)||q.run)return;if(i==q.at){q.w=0;q.d[i]=Math.max(q.d[i],.01);return}q.sel=i;q.run={from:q.at,to:i,t:0,go:0,in:1,T:1.4+2.6*Math.abs(i-q.at),far:R()<.16?1:0};if(q.run.far)q.run.T+=1.8;liftDraw(q);liftUi()}
const liftIn=q=>S.x*q.s>15.42&&S.x*q.s<18.62&&Math.abs(S.z-q.zc)<LW+.05;
const doorHit=(x,z,y,r)=>{for(const q of LFT.sh){if(Math.abs(z-q.zc)>LW+r||Math.abs(x*q.s-LD)>.1+r)continue;for(const f of q.st)if(Math.abs(y-FLOORS[f].y)<3&&q.d[f]<.72)return true}return false};
function liftUi(){const P=$('lift'),q=LFT.sh[LFT.on];if(!P)return;P.classList.toggle('on',!!q&&mode=='play');if(!q)return;for(let i=0;i<FLOORS.length;i++){const b=FLOORS[i].b;b.style.display=q.st.has(i)?'':'none';b.classList.toggle('sel',q.sel==i);b.setAttribute('aria-pressed',q.sel==i)}$('liftn').textContent=(q.run&&q.run.go?(q.run.to>q.run.from?'\u25b2 ':'\u25bc '):'')+(q.txt===undefined?FLOORS[q.at].n:q.txt)}
function liftStep(dt){if(!LFT.m||!S)return;LFT.g.visible=G.con.visible||G.third.visible;let on=-1,ch=0;LFT.b.length=0;const fl=flAt(S.y);
 LFT.sh.forEach((q,qi)=>{const in_=liftIn(q)&&Math.abs(S.y-FLOORS[q.at].y)<2,D=Math.hypot(S.x*q.s-14.7,S.z-q.zc),near=Math.abs(S.y-FLOORS[fl].y)<1.2&&D<3.3&&S.x*q.s<15.5&&q.st.has(fl),door=Math.abs(S.z-q.zc)<LW+.3&&S.x*q.s>14.65&&S.x*q.s<15.72;if(in_)on=qi;
  if(liftIn(q)&&!in_&&!q.run&&q.st.has(fl)&&Math.abs(S.y-FLOORS[fl].y)<2){/* you started the game in here */q.d[q.at]=0;q.at=fl;q.d[fl]=1;liftPut(q)}
  let want=0;const r=q.run;
  if(!r){if(in_||door&&fl==q.at)want=1;else if(near){if(fl==q.at)want=1;else{/* it has to come from the other floor first */q.w+=dt;if(q.w>.35){q.w=0;q.run={from:q.at,to:fl,t:0,go:0,in:0,T:.8+1.5*Math.abs(fl-q.at)}}}}else q.w=0}
  else if(!r.go){/* the doors close first, and not on you */if(door){want=1;if(r.in){/* one step further in, please. or out */S.x+=q.s*dt*(S.x*q.s>LD-.12?1.6:-1.6);S.z=q.zc+Math.max(-.9,Math.min(.9,S.z-q.zc))}}if(q.d[q.at]<=0){r.go=1;r.t=0;if(r.in)eye-=.03;/* somebody got out before it left */if(r.in&&!in_){q.run=null;q.sel=-1}}}
  else{r.t+=dt;const u=Math.min(1,r.t/r.T),n=Math.abs(r.to-r.from),sg=Math.sign(r.to-r.from);let p=r.from+sg*lSm(u)*n;/* once in a while it goes past, to a floor that is not on the buttons */
   if(r.far){const k=lSm(u);p=r.from+sg*(k<.7?k/.7*(n+1):n+1-(k-.7)/.3)}const i=Math.round(p);q.txt=FLOORS[i]?FLOORS[i].n:i<0?'B':String(i+1);
   if(r.in){/* the light goes out for a moment while it moves */const a=r.T*.46,L=.22,k=calm?Math.max(0,1-Math.abs(r.t-a-L/2)/(L/2+.35)):r.t>a&&r.t<a+L?1:0;if(k>0)LFT.b.push({x:17*q.s,z:q.zc,r:3.6,w:.985*k});
    if(!r.done&&r.t>a+L*.5){r.done=1;const dy=FLOORS[r.to].y-FLOORS[r.from].y;S.y+=dy;eye+=dy;S.vy=0;q.at=r.to;liftPut(q);}if(!calm)eye+=Math.sin(r.t*31)*.0011*Math.sin(Math.PI*u)}
   else if(u>.5&&!r.done){r.done=1;q.at=r.to;liftPut(q)}
   if(u>=1){q.run=null;q.sel=-1;q.txt=undefined;if(r.in)eye+=.02;q.w=0;q.op=1}}
  for(const f of q.st){const w=f==q.at&&want?1:0,d=q.d[f];if(d!=w){const n=Math.max(0,Math.min(1,d+(w?1:-1)*dt/1.15));q.d[f]=n;ch=1}}
  if(Math.hypot(S.x-15*q.s,S.z-q.zc)<30){liftDraw(q);if(on==qi)liftUi()}});
 if(on!=LFT.on||(LFT.md!=mode)){LFT.on=on;LFT.md=mode;liftUi()}
 const m=LFT.m;if(ch||!LFT.ok||fr%30==0){LFT.ok=1;let i=0;const g=m.geometry.attributes;for(const q of LFT.sh)for(const f of q.st){const y=FLOORS[f].y,o=lSm(q.d[f])*1.27,p=probe(13.6*q.s,y+1.5,q.zc,y>18?'third':'con');for(const e of[-1,1]){_m.makeTranslation(LD*q.s,y+.012,q.zc+e*(.652+o));m.setMatrixAt(i,_m);g.iT.setXYZ(i,p.t.x,p.t.y,p.t.z);g.iS.setXYZ(i,p.s.x,p.s.y,p.s.z);g.iB.setXYZ(i,p.b.x,p.b.y,p.b.z);i++}}m.count=i;m.instanceMatrix.needsUpdate=true;for(const a of['iT','iS','iB'])g[a].needsUpdate=true}}
/* ---------- things that you can use ---------- */
/* One button, only when you stand in front of something. A telephone, the records in a bin, a chair, a gumball machine, the photo booth.
   Nothing is counted and nothing is kept. To stop, press the button again or just walk away */
const US={L:[],S:[],c:null,on:null,sit:null,f:null,k:0,t:0,fl:0,ph:[],q:0,fly:[],cp:V3(0,0,0),bl:1,sn:null};
const CALLS=[['THANK YOU FOR','CALLING THE MALL.','PLEASE HOLD GA'],['STILL HOLDING','','THANK YOU FOR','HOLDING GA'],['HELLO GA','','HELLO GA','','I CAN SEE THAT','THE LIGHT IS ON'],['AT THE TONE','THE TIME WILL BE','3 07','','AT THE TONE','THE TIME WILL BE','3 07'],['LOST AND FOUND.','WE HAVE A PAIR OF','SKATES YOUR SIZE GA'],['YOU HAVE REACHED','THE PHONE YOU ARE','CALLING FROM GA'],['ONE MOMENT PLEASE.','SOMEBODY WILL BE','RIGHT BEHIND YOU'],['WE CLOSE AT','NINE GA','','IT IS NOT NINE GA']],
 CALL3=[['THERE IS NO PHONE','ON FLOOR 3 GA'],['THERE IS NO FLOOR 3','PLEASE HANG UP GA'],['HOW IS THE CARPET','GA']];
function useInit(J){let np=0;
 for(const[t,x,y,z,ry,zn,sh,o]of J.spots.use||[]){const u={t,x,y,z,r:ry,zn,sh,o,n:[Math.sin(ry),Math.cos(ry)]};
  u.lab={phone:'Pick up the phone',desk:'Pick up the phone',records:'Look through the records',massage:'Sit',gum:'Turn the knob',vend:'Press a button',booth:'Take photos'}[t];if(!u.lab)continue;US.L.push(u);
  if(t=='gum'||t=='vend')u.it=MV.L.filter(i=>i.g=='use'&&i.bx==x&&i.bz==z&&Math.abs(i.by-y)<.1);
  if((t=='phone'||t=='desk')&&dynE.hand){u.m=thing('hand');u.m.userData.z=zn;u.m.matrixAutoUpdate=true;u.m.rotation.order='YXZ';G[zn].add(u.m);US.ph.push(u);handHome(u)}}
 /* seats that are part of the building: benches, and the cinema */
 for(const s of J.spots.sit||[]){const k=s[5];if(k==3)for(const e of[-.72,0,.72])for(const f of[0,Math.PI]){const r=s[3]+f;US.S.push([s[0]+Math.cos(s[3])*e,s[1],s[2]-Math.sin(s[3])*e,r,s[4],.12])}else if(k==6)for(const e of[-.72,0,.72])US.S.push([s[0]+Math.cos(s[3])*e,s[1],s[2]-Math.sin(s[3])*e,s[3],s[4],0])}for(const s of seats.cine||[])US.S.push([s[0],s[1],s[2],s[3],'cine',0]);
 /* one small screen, for whichever telephone is off its hook */
 US.cv=cv(384,168,()=>{});US.tx=new T.CanvasTexture(US.cv);US.tx.colorSpace=T.NoColorSpace;US.scr=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:US.tx}));US.scr.material.color.setScalar(1.25);US.scr.visible=false;US.scr.rotation.order='YXZ';root.add(US.scr);
 /* sleeves: two are enough, one coming up and one going back */
 if(TXR.covers){US.cg=[];for(let i=0;i<20;i++){const g=new T.PlaneGeometry(.31,.31),u=g.attributes.uv,a=i%5/5,b=1-((i/5|0)+1)/4;for(let q=0;q<4;q++)u.setXY(q,a+.001+u.getX(q)*.198,b+.001+u.getY(q)*.248);US.cg.push(g)}US.sl=[0,1].map(()=>{const m=new T.Mesh(US.cg[0],new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic,side:T.DoubleSide,uniforms:{...U,tMap:{value:TXR.covers},uGain:{value:V3(1,1,1)}}}));m.visible=false;root.add(m);return{m,t:0,v:0}})}
 const raw=t=>new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic.replace('lin(texture2D(tMap,v).rgb)*uGain','pow(clamp(texture2D(tMap,v).rgb*uGain.r,0.,1.),vec3(.82))*uGain.g'),side:T.DoubleSide,uniforms:{...U,tMap:{value:t},uGain:{value:V3(1,1,1)}}});
 US.rs=new T.WebGLRenderTarget(384,384,{type:T.HalfFloatType});US.rp=new T.WebGLRenderTarget(192,768,{type:T.HalfFloatType});US.ms=raw(US.rs.texture);US.mp=raw(US.rp.texture);
 US.strip=new T.Group();const card=new T.Mesh(new T.PlaneGeometry(.082,.312),new T.ShaderMaterial({vertexShader:SH.picV,fragmentShader:SH.pic.replace('lin(texture2D(tMap,v).rgb)*uGain','vec3(.8,.78,.72)*uGain'),side:T.DoubleSide,uniforms:{...U,tMap:{value:null},uGain:{value:V3(1,1,1)}}})),ph=new T.Mesh(new T.PlaneGeometry(.07,.28),US.mp);ph.position.z=.0008;US.strip.add(card,ph);US.card=card;US.strip.visible=false;root.add(US.strip)}
const at_=(u,a,h,d)=>[u.x+a*Math.cos(u.r)+d*Math.sin(u.r),u.y+h,u.z-a*Math.sin(u.r)+d*Math.cos(u.r)];
/* the receiver, where it belongs */
function handHome(u){const p=u.t=='phone'?at_(u,-.135,.04,-.012):at_(u,-.075,.078,0);u.m.position.set(...p);u.m.rotation.set(u.t=='phone'?0:-Math.PI/2,u.r+(u.t=='phone'?Math.PI:0),0);shine(u.m.material,p[0]+u.n[0]*.5,p[1],p[2]+u.n[1]*.5,u.zn)}
/* what is in front of you */
function useFind(){let b=null,bv=9;const sn=-Math.sin(S.yaw),cs=-Math.cos(S.yaw),sp=Math.hypot(S.hx,S.hz);if(!S.on||sp>4.5||S.ride>=0)return null;
 for(const u of US.L){if(u.zn!=zoneNow)continue;let x=u.x,z=u.z;const Y=u.y-S.y;if(Y<-.6||Y>1.7)continue;if(u.t=='records'){/* anywhere along the bin, from the front of it */const l=Math.max(-u.o.l,Math.min(u.o.l,S.z-z));z+=l;if((S.x-x)*u.n[0]+(S.z-z)*u.n[1]<.1)continue}const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz);if(d>(u.t=='records'?1.2:u.t=='massage'?1.35:u.t=='booth'?1.5:1.25))continue;const c=d>.2?(dx*sn+dz*cs)/d:1;if(c<.62)continue;if(u.t!='records'&&u.t!='massage'&&u.t!='gum'&&-(dx*u.n[0]+dz*u.n[1])<.15)continue;const v=d*.8+(1-c)*1.5-.4;if(v<bv){bv=v;b=u}}
 if(b||sp>2.6)return b;
 const seat=(x,y,z,r,extra)=>{if(Math.abs(y-S.y)>.7)return;const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz);if(d>1.2)return;const c=d>.25?(dx*sn+dz*cs)/d:.9;if(c<.8)return;const v=d+(1-c)*2;if(v>=bv)return;if(mann.some(m=>m.zn==zoneNow&&Math.abs(m.y-S.y)<1.5&&Math.hypot(m.x-x,m.z-z)<.55))return;bv=v;b={t:'sit',x,y,z,r,lab:'Sit',...extra}};
 for(const s of US.S)if(s[4]==zoneNow&&Math.abs(s[0]-S.x)<1.3&&Math.abs(s[2]-S.z)<1.3){const q=s[5]?(S.x-s[0])*Math.sin(s[3])+(S.z-s[2])*Math.cos(s[3])>-.02:1;if(q)seat(s[0]+Math.sin(s[3])*s[5],s[1],s[2]+Math.cos(s[3])*s[5],s[3])}
 for(const i of MV.act)if((i.T.c&&i.k!='stroll'||i.k=='sofaL'||i.k=='sofaS')&&i.zn==zoneNow&&Math.abs(i.x-S.x)<2&&Math.abs(i.z-S.z)<2){const w=i.T.s?(i.k=='sofaL'?.6:.3)*i.sx:0,co=Math.cos(i.r),si=-Math.sin(i.r),l=Math.max(-w,Math.min(w,(S.x-i.x)*co+(S.z-i.z)*si));seat(i.x+co*l,i.y,i.z+si*l,i.r,{it:i})}
 return b}
/* while you hold something the button moves out of the way */
const useDom=()=>{const f=!!US.on;if(f!==US.dm){US.dm=f;document.body.classList.toggle('using',f)}};
const useLabel=()=>US.on?US.on.lb||'':US.c?US.c.lab:'';
function useAct(){if(US.on){const u=US.on;if(u.t=='records')recNext();else if(u.t=='booth'&&u.n4<4)return true;else useEnd();return true}const u=US.c;if(!u||!S)return false;useBegin(u);return true}
const sitAt=(x,y,z,r)=>{US.sit={r};US.cp.copy(cam.position);US.bl=0;S.x=x;S.y=y;S.z=z;S.hx=S.hz=S.vy=0;const a=r+Math.PI;US.yt=S.yaw+dSg(a,S.yaw);US.ya=0};
function useBegin(u){US.t=0;US.k=0;US.f=null;
 if(u.t=='gum'||u.t=='vend'){useDrop(u);return}
 US.on=u;US.p0=[S.x,S.y,S.z,S.yaw];US.y0=S.yaw;US.pi=S.pitch;S.hx=S.hz=0;US.c=null;K.tj=0;
 if(u.t=='sit'||u.t=='massage'){sitAt(u.x+Math.sin(u.r)*(u.t=='massage'?.06:0),u.t=='massage'?u.y-.5:u.y,u.z+Math.cos(u.r)*(u.t=='massage'?.06:0),u.r);u.lb='Get up'}
 else if(u.t=='phone'){const p=at_(u,.0,.13,.37);US.f={x:p[0],y:p[1],z:p[2],yaw:u.r,pitch:-.02};u.lb='Hang up';callStart(u)}
 else if(u.t=='desk'){const p=at_(u,-.01,.34,.2);US.f={x:p[0],y:p[1],z:p[2],yaw:u.r,pitch:-.86};u.lb='Hang up';callStart(u)}
 else if(u.t=='records'){const l=Math.max(-u.o.l+.2,Math.min(u.o.l-.2,S.z-u.z)),k=Math.round((l+1.2)/.4)*.4-1.2,x=u.x+u.n[0]*.2,z=u.z+k;US.bin=[x+u.n[0]*.17,u.y-.01,z];US.f={x:u.x+u.n[0]*.86,y:u.y+.55,z,yaw:u.r,pitch:-.5};u.lb='Next one';US.n=0;for(const s of US.sl)s.m.visible=false,s.t=s.v=0;recNext()}
 else if(u.t=='booth'){const p=at_(u,.4,0,0);sitAt(p[0],u.y,p[2],u.r-Math.PI/2);u.lb='';u.n4=0;US.pt=1.6;US.pitch=-.02}}
/* back to where you stood */
function useEnd(){const u=US.on;if(!u)return;if(US.sit){US.cp.copy(cam.position);US.bl=0;US.sit=null;const[x,y,z]=US.p0;if(!blocked(x,z,y,.3)){S.x=x;S.y=y;S.z=z}else for(let i=0;i<24;i++){const a=i*.79,d=.5+i*.05,X=S.x+Math.sin(a)*d,Z_=S.z+Math.cos(a)*d;if(!blocked(X,Z_,S.y,.32)){S.x=X;S.z=Z_;break}}}else if(US.f){US.cp.copy(cam.position);US.bl=0;const y=cam.rotation.y;S.yaw=y+dSg(S.yaw,y)*0;S.pitch=Math.max(-.6,cam.rotation.x)}
 if(u.m){handHome(u);US.scr.visible=false}if(US.sl)for(const s of US.sl)s.m.visible=false;US.strip.visible=u.t=='booth'&&u.n4>3;if(US.strip.visible){/* it stays in the slot */const p=at_(u,-.58,.88,.45);US.strip.position.set(...p);US.strip.rotation.set(0,u.r,0);US.strip.scale.setScalar(.62);US.zs=u.zn}
 US.on=null;US.f=null;US.k=0;US.fl=0}
/* called instead of walking */
function useMove(dt,f,r){US.t+=dt;S.hx=S.hz=S.vy=0;lean*=.9;S.on=true;if(US.t>.45&&(Math.hypot(f,r)>.4||K.Space||K.tj)){const b=US.on.t=='booth'&&US.on.n4<4;K.Space=K.tj=0;useEnd();if(b)US.strip.visible=false}}
/* the view: down into a chair, or up close to what you are holding */
function useCam(dt){const s=t=>t*t*(3-2*t);
 if(US.sit&&US.ya<1){const a=US.ya;US.ya=Math.min(1,a+dt/.7);S.yaw+=(US.yt-S.yaw)*Math.min(1,dt*7);S.pitch+=((US.pitch===undefined?-.04:US.pitch)-S.pitch)*Math.min(1,dt*5)}
 if(US.f){US.k=Math.min(1,US.k+dt/.55);const k=s(US.k),F=US.f,dy=Math.max(-.6,Math.min(.6,dSg(S.yaw,US.y0)))*.45,dp=Math.max(-.6,Math.min(.6,S.pitch-US.pi))*.45;cam.position.lerp(_v3u.set(F.x,F.y,F.z),k);cam.rotation.set(S.pitch+(F.pitch+dp-S.pitch)*k,S.yaw+(dSg(F.yaw,S.yaw)+dy)*k,cam.rotation.z*(1-k))}
 if(US.bl<1){US.bl=Math.min(1,US.bl+dt/.6);cam.position.lerp(US.cp,1-s(US.bl))}
 if(US.on&&US.on.t=='massage'&&!calm){const w=Math.min(1,US.t-.8)*(.6+.4*Math.sin(US.t*.9));if(w>0){cam.position.y+=Math.sin(tt*68)*.0013*w;cam.rotation.z+=Math.sin(tt*61)*.0016*w}}}
const _v3u=V3(0,0,0),_mu=new T.Matrix4(),_qu=new T.Quaternion();
/* ---- the telephone ---- */
function callStart(u){const L=u.zn=='third'?CALL3:CALLS;if(u.q===undefined)u.q=R()*L.length|0;US.call=L[u.q%L.length];u.q++;US.typ=-1.3;US.last=null;const p=u.t=='phone'?at_(u,.015,.18,-.0585):at_(u,.02,.0846,-.0585),w=u.t=='phone'?.18:.152;US.scr.scale.set(w,w*168/384,1);US.scr.position.set(...p);US.scr.rotation.set(u.t=='phone'?0:-.42,u.r,0);US.scr.visible=true;callDraw('',0)}
function callDraw(t,cur){const k=t+cur;if(k==US.last)return;US.last=k;const g=US.cv.getContext('2d');fill(g,'#06110d',384,168);g.fillStyle='#0a1c15';for(let y=0;y<168;y+=4)g.fillRect(0,y,384,2);g.fillStyle='#6dffc0';g.shadowColor='#2fe090';g.shadowBlur=8;g.font='700 31px "Courier New",monospace';g.textBaseline='alphabetic';const L=t.split('\n').slice(-4);L.forEach((l,i)=>g.fillText(l+(cur&&i==L.length-1?'_':''),14,38+i*37));g.shadowBlur=0;US.tx.needsUpdate=true}
function callStep(dt){US.typ+=dt*11;let n=Math.max(0,US.typ|0),o=[];for(const l of US.call){/* it waits a while at the end of every line */if(n<=0&&o.length)break;o.push(l.slice(0,n));n-=l.length+(l?5:16)}callDraw(US.typ<0?'':o.join('\n'),(tt*1.8|0)%2)}
/* ---- records ---- */
function recNext(){const s=US.sl,a=s[0].v>0?s[1]:s[0],b=a==s[0]?s[1]:s[0];b.v=-1;a.v=1;a.t=0;a.m.visible=true;const n=++US.n;/* one of them has a picture of you on it */if(n==5||n>5&&(n-5)%11==0){US.sn={k:'rec'};a.m.geometry=US.sg||(US.sg=new T.PlaneGeometry(.31,.31));a.mt=a.mt||a.m.material;a.m.material=US.ms}else{let k;do k=R()*20|0;while(k==US.lk);US.lk=k;a.m.geometry=US.cg[k];if(a.mt)a.m.material=a.mt}
 const p=probe(US.f.x,US.f.y,US.f.z,US.on.zn),q=p.t.clone().lerp(p.s,.5).multiplyScalar(1.7);(a.mt||a.m.material).uniforms.uGain.value.copy(q);US.ms.uniforms.uGain.value.set(2.4,q.y,1)}
const holdIn=(m,x,y,z,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z).applyMatrix4(cam.matrixWorld);m.quaternion.copy(cam.quaternion).multiply(_qu.setFromEuler(new T.Euler(rx,ry,rz)))};
/* ---- a ball or a can comes out ---- */
function useDrop(u){const L=u.it;if(!L||!L.length)return;u.i=((u.i||0)+1)%L.length;const it=L[u.i],gum=u.t=='gum',p=at_(u,gum?0:-.12,gum?.8:.36,gum?.17:.43);it.on=1;it.dx=p[0]-it.bx;it.dz=p[2]-it.bz;it.y=p[1];it.x=p[0];it.z=p[2];it.r=u.r+(gum?0:Math.PI/2);it.rx=0;it.rz=gum?0:Math.PI/2;const a=u.r+(R()-.5)*.7,v=gum?.7+R()*.5:0;US.fly=US.fly.filter(f=>f.it!=it);US.fly.push({it,vx:Math.sin(a)*v,vz:Math.cos(a)*v,vy:gum?.3:0,g:gum?u.y+.021:p[1]-.05,gum});it.dirty=1;it.lt=0}
function flyStep(dt){for(let i=US.fly.length-1;i>=0;i--){const f=US.fly[i],t=f.it;f.vy-=9.8*dt;t.y+=f.vy*dt;if(t.y<f.g){t.y=f.g;f.vy=Math.abs(f.vy)>.5?-f.vy*.45:0;f.b=1}if(f.gum){const x=t.x+f.vx*dt,z=t.z+f.vz*dt;if(blocked(x,t.z,t.y-.3,.03))f.vx*=-.5;else t.dx+=f.vx*dt;if(blocked(t.x,z,t.y-.3,.03))f.vz*=-.5;else t.dz+=f.vz*dt;if(f.b){const k=Math.exp(-dt*.55);f.vx*=k;f.vz*=k}t.rx+=Math.hypot(f.vx,f.vz)*dt/.021}t.dirty=1;if(f.b&&!f.vy&&Math.hypot(f.vx,f.vz)<.03)US.fly.splice(i,1)}}
/* ---- every frame ---- */
function useStep(dt){if(!S||!US.scr)return;useDom();for(const u of US.ph)u.m.visible=u.zn==zoneNow&&Math.hypot(u.x-S.x,u.z-S.z)<22;if(!US.on&&US.strip.visible)US.strip.visible=US.zs==zoneNow;if(!dt)return;flyStep(dt);US.fl*=Math.exp(-dt*7);if(US.fl<.01)US.fl=0;
 if(!US.on){if(fr%4==0)US.c=useFind();return}US.c=null;const u=US.on;cam.updateMatrixWorld();
 if(u.m){/* at your ear, just inside the edge of what you see */const k=Math.min(1,US.t/.5),e=k*k*(3-2*k),w=Math.min(.19,.105+cam.aspect*.045);if(e>.02){const p=u.m.position.clone(),q=u.m.quaternion.clone();holdIn(u.m,-w,-.075,-.3,.25,.95,.32);if(k<1){handHome(u);u.m.position.lerp(_v3u.set(-w,-.075,-.3).applyMatrix4(cam.matrixWorld),e)}}callStep(dt)}
 if(u.t=='records'){const[bx,by,bz]=US.bin;for(const s of US.sl){if(!s.v)continue;s.t=Math.max(0,Math.min(1,s.t+s.v*dt/.42));if(s.v<0&&s.t<=0){s.m.visible=false;s.v=0;continue}const k=s.t*s.t*(3-2*s.t),h=Math.min(.56,.42+.16/Math.max(.5,cam.aspect));holdIn(s.m,.0,-.015,-h,-.05,0,s.v<0?-.02:.015);_v3u.copy(s.m.position);_qu.copy(s.m.quaternion);s.m.rotation.set(0,u.r,0);s.m.quaternion.slerp(_qu,k);s.m.position.set(bx,by,bz).lerp(_v3u,k);s.m.position.y+=Math.sin(k*Math.PI)*.1}}
 if(u.t=='booth'){if(u.n4<4){US.pt-=dt;if(US.pt<0){US.sn={k:'booth',i:u.n4};u.n4++;US.fl=calm?.12:1;US.pt=u.n4<4?1.7:1.3;if(u.n4==4)US.w4=1.1}}
  else if(US.w4>0){US.w4-=dt;if(US.w4<=0){US.cp.copy(cam.position);US.sit&&(US.bl=0);u.lb='Put it away';US.strip.scale.setScalar(1);US.strip.visible=true;US.zs=u.zn;US.sk=0}}
  else{US.sk=Math.min(1,US.sk+dt/.5);const k=US.sk*US.sk*(3-2*US.sk),d=Math.min(.42,.3+.06/Math.max(.45,cam.aspect));holdIn(US.strip,.0,-.4*(1-k)-.005,-d,-.06,0,.04)}}}
/* pictures of you. taken from the front, or from behind */
const _yb=[];
function useRender(){const n=US.sn;if(!n||!U.tEnv.value||ren.shadowMap===undefined)return;US.sn=null;const op=cam.position.clone(),or=cam.rotation.clone(),oa=cam.aspect,of=cam.fov,vis=you.visible,u=US.on;if(!u)return;let rt=US.rs;scene.matrixWorldAutoUpdate=false;you.visible=true;you.material.uniforms.uHide.value=0;let gh=0;
 if(n.k=='rec'){L_.set(you.b,L_.stand(0));const a=u.r,sx=Math.sin(a),sz=Math.cos(a);you.position.set(S.x,S.y,S.z);you.rotation.y=S.yaw+Math.PI;const bx=S.x+sx*.4-sz*.5,bz=S.z+sz*.4+sx*.5;/* from over by the door, with somebody between you and the camera */let cx=S.x+sx*2.7,cz=S.z+sz*2.7;for(let k=0;k<8&&blocked(cx,cz,S.y,.15);k++){cx-=sx*.2;cz-=sz*.2}cam.position.set(cx,S.y+1.75,cz);cam.lookAt(S.x,S.y+1.05,S.z);cam.fov=46;gh=[bx,S.y,bz,Math.atan2(-sx,-sz),0]}
 else{rt=US.rp;const i=n.i,p=at_(u,.4,0,0),c=at_(u,-.2,1.24,0),h=at_(u,.4,1.17,0),P=L_.sit(0);P[2]=[[.04,0,0],[-.08,.35,.1],[.1,-.3,-.12],[.02,0,0]][i];L_.set(you.b,P);you.position.set(p[0],u.y+.02,p[2]);you.rotation.y=u.r-Math.PI/2;cam.position.set(...c);cam.lookAt(...h);cam.fov=62;if(i==3){const q=at_(u,.66,0,-.2);gh=[q[0],u.y+.06,q[2],u.r-Math.PI/2,STH+3]}rt.viewport.set(0,(3-i)*192+3,192,186);rt.scissor.set(0,(3-i)*192+3,192,186);rt.scissorTest=true;US.mp.uniforms.uGain.value.set(3.2,.8,1);const g=probe(op.x,op.y,op.z,u.zn).s;US.mp.uniforms.uGain.value.y=Math.max(.35,Math.min(1,(g.x+g.y+g.z)*.9));US.card.material.uniforms.uGain.value.setScalar(US.mp.uniforms.uGain.value.y)}
 if(gh){ghost.geometry=mGeo(0,gh[4]||7,0,0);ghost.position.set(gh[0],gh[1],gh[2]);ghost.rotation.y=gh[3];ghost.updateMatrixWorld();shine(ghost.material,gh[0],gh[1]+1,gh[2]);ghost.visible=true}
 you.updateMatrixWorld(true);shine(you.material,you.position.x,S.y+1,you.position.z);cam.aspect=1;cam.near=.05;cam.updateProjectionMatrix();cam.updateMatrixWorld();U.uPass.value=1;U.uCam.value.copy(cam.position);for(const m of[US.strip,US.scr,...US.sl.map(s=>s.m)])m.wv=m.visible,m.visible=false;shown(cam.position,0);ren.setRenderTarget(rt);ren.autoClear=true;ren.render(scene,cam);ren.setRenderTarget(null);U.uPass.value=0;for(const m of[US.strip,US.scr,...US.sl.map(s=>s.m)])m.visible=m.wv;
 ghost.visible=false;you.visible=vis;you.material.uniforms.uHide.value=1;cam.position.copy(op);cam.rotation.copy(or);cam.aspect=oa;cam.fov=of;cam.updateProjectionMatrix();cam.updateMatrixWorld();L_.set(you.b,US.sit?L_.sit(0):L_.stand(0))}
/* ---------- the glide ---------- */
/* Everything you feel under the wheels: turns are carved and keep their speed, walls are slid along, and the view follows on springs */
const GL={cr:0,sw:0,roll:0,rv:0,ev:0,yv:0,lx:0,ly:0,fx:0,rx:0,esc:0};
/* a spring that settles without swinging past. The same at any frame rate */
const spr=(x,v,w,dt)=>{const t=(v+w*x)*dt,e=Math.exp(-w*dt);return[(x+t)*e,(v-w*t)*e]};
/* looking around: what the mouse or the thumb asked for is given out over a few hundredths of a second, and a flick of the thumb glides on a little */
function lookStep(dt){if(!S||!dt)return;const tch=look.id!==null&&document.pointerLockElement!=canvas&&document.body.classList.contains('touch'),k=1-Math.exp(-dt*(tch?26:42)),a=GL.lx*k,b=GL.ly*k;GL.lx-=a;GL.ly-=b;S.yaw+=a;S.pitch=Math.max(-1.35,Math.min(1.35,S.pitch+b));
 if(tch){GL.rx+=(a/dt-GL.rx)*Math.min(1,dt*16);GL.fx=0}else if(GL.rx){GL.fx=Math.abs(GL.rx)>.35?Math.max(-2.6,Math.min(2.6,GL.rx*.5)):0;GL.rx=0}
 if(GL.fx){S.yaw+=GL.fx*dt;GL.fx*=Math.exp(-dt*7);if(Math.abs(GL.fx)<.01)GL.fx=0}
 /* keys, and on a phone the left thumb steers as well as it skates */
 const st=stick.id!==null&&S.sk&&S.ride<0&&!US.on?-stick.x*Math.abs(stick.x)*1.3*Math.min(1,.25+Math.hypot(S.hx,S.hz)/5):0,w=(K.ArrowLeft?1.9:0)-(K.ArrowRight?1.9:0)+st;GL.yv+=(w-GL.yv)*(1-Math.exp(-dt*10));if(Math.abs(GL.yv)>1e-4)S.yaw+=GL.yv*dt}
/* rolling along and pushing: the wheels turn towards where you want to go, and the speed comes with you. false: too slow or turning right round, then the plain rule applies */
function carve(dt,wx,wz){const v=Math.hypot(S.hx,S.hz),w=Math.hypot(wx,wz);if(w<.3||v<.8){GL.cr*=Math.exp(-dt*12);return false}const a=Math.atan2(S.hx*wz-S.hz*wx,S.hx*wx+S.hz*wz),A=Math.abs(a);if(A>1.9){GL.cr*=Math.exp(-dt*12);return false}
 const m=17/v,t=Math.max(-m,Math.min(m,a*5.2));GL.cr+=(t-GL.cr)*(1-Math.exp(-dt*13));let d=GL.cr*dt;if(Math.abs(d)>A)d=a;const c=Math.cos(d),s=Math.sin(d),vt=w*(1-.3*Math.min(1,Math.max(0,A-.25)/1.3)),nv=v+(vt-v)*(1-Math.exp(-dt*(vt>v?1.65+(calm?0:.5*Math.sin(stride*2)):1.3))),q=nv/v,x=S.hx*c-S.hz*s,z=S.hx*s+S.hz*c;S.hx=x*q;S.hz=z*q;return true}
/* which way the wall you are touching faces */
function wallN(x,z,y){let a=0,b=0;for(let i=0;i<16;i++){const q=i*Math.PI/8,c=Math.cos(q),s=Math.sin(q);if(blocked(x+c*.14,z+s*.14,y)){a-=c;b-=s}}const l=Math.hypot(a,b);return l>.4?[a/l,b/l]:null}
/* a wall takes away only the part of your speed that goes into it */
function glideMove(vx,vz,dt){const n=Math.ceil(Math.hypot(vx,vz)*dt/.12)||1,h=dt/n;for(let i=0;i<n;i++){let dx=vx*h,dz=vz*h;if(!blocked(S.x+dx,S.z+dz,S.y)){S.x+=dx;S.z+=dz}
  else{const N=wallN(S.x,S.z,S.y);if(N){const k=vx*N[0]+vz*N[1],q=S.hx*N[0]+S.hz*N[1];if(k<0){vx-=k*N[0];vz-=k*N[1]}if(q<0){const b=q<-4?1.1:1;S.hx-=q*N[0]*b;S.hz-=q*N[1]*b}dx=vx*h;dz=vz*h;if(dx*dx+dz*dz<1e-8)break;if(blocked(S.x+dx,S.z+dz,S.y)){dx+=N[0]*.004;dz+=N[1]*.004}}
   if(N&&!blocked(S.x+dx,S.z+dz,S.y)){S.x+=dx;S.z+=dz}
   else{let g=0;if(!blocked(S.x+dx,S.z,S.y)){S.x+=dx;g=1}else vx=0;if(!blocked(S.x,S.z+dz,S.y)){S.z+=dz;g=1}else vz=0;if(!g){const e=Math.exp(-h*9);S.hx*=e;S.hz*=e}}}
  const g=floorAt(S.x,S.z,S.y);if(S.vy<=0&&g>S.y)S.y=g}}
/* leaning into a turn, and swaying from skate to skate while you push */
function leanStep(dt,glide,push,r){const v=Math.hypot(S.hx,S.hz),w=glide&&!calm?Math.max(-.13,Math.min(.13,-GL.cr*v*.0082-r*.018*Math.min(1,v/6))):0,q=spr(GL.roll-w,GL.rv,9,dt);GL.roll=w+q[0];GL.rv=q[1];lean=GL.roll;if(!(glide&&push))GL.cr*=Math.exp(-dt*7);GL.sw+=((glide&&push&&S.on?1:0)-GL.sw)*(1-Math.exp(-dt*3.2));if(GL.sw>.02&&S.on)stride+=dt*(3.2+v*.22)*Math.min(1,GL.sw*1.6)}
/* the height of your eyes */
function eyeStep(dt,to){const q=spr(eye-to,GL.ev,24,dt);eye=to+q[0];GL.ev=q[1]}
/* time between pictures, evened out: a picture that comes a moment late must not make the world jump. Nothing is lost, it is paid back over the next few */
const PC={d:0,c:0};
function pace(raw){if(!PC.d||raw>60||raw<=0||raw>PC.d*1.5||raw<PC.d*.66){PC.d=raw;PC.c=0;return raw}PC.d+=(raw-PC.d)*.12;PC.c+=raw-PC.d;const g=PC.c*.14;PC.c-=g;return PC.d+g}
/* ---------- moving the world along ---------- */
const fr_=new T.Frustum(),vp=new T.Matrix4(),_m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_s=V3(1,1,1),_p=V3(0,0,0);
function world(dt){const D=G.dept.visible;if(D||G.wind.visible||G.river.visible)lights(dt);
 ride.forEach((b,i)=>{if(i<5||zoneNow!='water'){RP.value[i].x=b.g.position.x;RP.value[i].y=b.g.position.z}});
 for(const b of ride){b.u=(b.u+dt*2.7/boatL)%1;const p=boatC.getPointAt(b.u),t=boatC.getTangentAt(b.u);b.g.position.set(p.x,-.36+(calm?0:Math.sin(tt*1.6+b.u*40)*.02),p.z);b.g.rotation.set(calm?0:Math.sin(tt*1.2+b.u*30)*.012,Math.atan2(t.x,t.z),calm?0:Math.sin(tt*1.4+b.u*20)*.02);b.g.userData.z=p.z>60?'river':'';b.g.visible=Math.hypot(p.x-cam.position.x,p.z-cam.position.z)<75;if(b.g.visible)shine(b.g.material,p.x,.4,p.z)}
 fallM.map.offset.y=tt*.8;for(const l of drift){l.z+=dt*.22;if(l.z>126.5)l.z=63.5;l.m.position.set(l.x+Math.sin(tt*.3+l.p)*.12,-.3+Math.sin(tt*1.4+l.p)*.015,l.z);l.m.rotation.y=tt*.1+l.p}
 if(G.con.visible){ball.rotation.y=tt*.35;shine(ball.material,0,9,38,'con');const p=jets.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=i%22/22*6.283+(i>>5),u=(tt*.62+i*.371)%1;if(i%3){const j=i%8,a=j*Math.PI/4+.39,w=((i*7)%13/13-.5)*.22;p.setXYZ(i,Math.cos(a)*(3.1-1.0*u)+w*u,-.24+3.2*u-3.4*u*u,Math.sin(a)*(3.6-1.2*u)+((i*5)%11/11-.5)*.22*u)}else{const w=.4+1.3*u;p.setXYZ(i,Math.cos(k)*u*w,5.3+3.0*u-9.6*u*u,Math.sin(k)*u*w)}}p.needsUpdate=true;
  koi.d.forEach((k,i)=>{k.z+=k.v*dt;if(k.z>34)k.z=-56;if(k.z<-58)k.z=33;const w=Math.sin(tt*5*Math.abs(k.v)*3+k.p)*.18,b=Math.abs(k.z)<6.5?1.9:0;_m.compose(_p.set(k.x+Math.sin(tt*.3+k.p)*.5+(b?Math.sign(k.x||1)*b:0),-.62+Math.sin(tt*.4+k.p)*.1,k.z),_q.setFromEuler(_e.set(0,(k.v>0?0:Math.PI)+w,0)),_s.setScalar(k.s*1.4));koi.setMatrixAt(i,_m)});_s.setScalar(1);koi.instanceMatrix.needsUpdate=true;shine(koi.material,0,0,cam.position.z,'con')}
 for(const s of steps)if(G[s.zn].visible){for(let i=0;i<31;i++){const k=((i+(calm?.4:s.v>0?(s.zn=='con'?escT:tt)*2:3100-(s.zn=='con'?escT:tt)*2%31))%31)*.4-.2;_m.compose(_p.set(s.x,escF(k)+.006,s.z0+s.d*k),_q.setFromEuler(_e.set(0,s.d>0?Math.PI:0,0)),_s);s.m.setMatrixAt(i,_m)}s.m.instanceMatrix.needsUpdate=true;shine(s.m.material,s.x,3,s.z0+s.d*6,s.zn)}
 for(const[m,on]of[[flies,G.river.visible],[dust,D],[motesM,G.con.visible]])if(on){const p=m.geometry.attributes.position;m.base.forEach((b,i)=>p.setXYZ(i,b[0]+Math.sin(tt*.4+b[3])*.9,b[1]+Math.sin(tt*.27+b[3]*2)*.5,b[2]+Math.cos(tt*.33+b[3])*.9));p.needsUpdate=true}}
/* which places can be seen: look through each doorway */
const DOOR={food:[1,-12,0,0],water:[-1,-12,0,0],cine:[1,-12,0,6],halls:[1,24,36,0],beach:[1,24,36,6],office:[-1,24,36,6]},dbox={};for(const k in DOOR){const[s,a,b,y]=DOOR[k];dbox[k]=new T.Box3(V3(Math.min(14*s,26*s),y,a),V3(Math.max(14*s,26*s),y+5,b))}dbox.dept=new T.Box3(V3(-8,-1,-61),V3(8,5,-59));dbox.river=new T.Box3(V3(7.6,-1,59),V3(13.6,3.9,61));dbox.wind=new T.Box3(V3(-13.4,0,59),V3(-5.8,4.7,61));dbox.wind2=new T.Box3(V3(-26,0,-48),V3(-14,5,-36));/* the loop meets the hall in two places */
const slit=(p,a,b,k)=>{const lo=p+(a-p)*k,hi=p+(b-p)*k;return Math.max(lo,a)<Math.min(hi,b)};
function seeZones(P){cam.updateMatrixWorld();fr_.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const live=zoneNow;/* floor 3 is out of sight from everywhere else */if(live=='third'){for(const z of ZK)G[z].visible=z=='third';return}for(const z of ZK){if(z=='third'){G[z].visible=false;continue}let on=z==live;if(!on&&live!='con')on=z=='con'&&(LP[live]&&lpN(live)>0?false:live=='wind'?P.z>58&&P.x>-34&&P.z<92||P.x>-58&&P.z<-30&&P.z>-66:!AK.includes(live)&&(P.distanceTo(dbox[live].getCenter(_p))<9||fr_.intersectsBox(dbox[live])));else if(!on&&!AK.includes(z)){const d=DOOR[z];on=fr_.intersectsBox(dbox[z]);if(z=='wind'){if(P.x<-13.9)on=on||P.z<-35&&P.z>-49;else if(!on&&fr_.intersectsBox(dbox.wind2)){const k=(14+P.x)/(26+P.x);on=slit(P.z,-48,-36,k)&&slit(P.y,0,5,k)}if(on){G[z].visible=true;continue}}if(d){const x=P.x*d[0];if(x>13.9){on=P.z>d[1]-1&&P.z<d[2]+1&&Math.abs(P.y-d[3]-2.5)<3.5}else if(on){const k=(14-x)/(26-x);on=slit(P.z,d[1],d[2],k)&&slit(P.y,d[3],d[3]+5,k)}}else if(Math.abs(P.z-dbox[z].min.z)<4)on=true}if(z=='wind'&&AK.includes(live))on=fr_.intersectsBox(dbox[live])||near_(P,live)<3;G[z].visible=on}
 for(const k of AK)G[k].visible=k==live||k!='bright'&&live=='wind'&&near_(P,k)<58&&fr_.intersectsBox(dbox[k])&&gateSeen(P,k);
 /* the hall and Brightwell's, joined at the door */
 if(live=='bright'){G.con.position.z=PD;G.bright.position.z=0;portalOn=0;G.con.visible=P.y<5&&P.z-PD-PZ<40&&(P.z-PD-PZ<4||fr_.intersectsBox(_b3.copy(dbox.bright).translate(_p.set(0,0,PD))))}
 else{G.con.position.z=0;G.bright.position.z=-PD;G.bright.visible=live=='con'&&P.z<PZ+.4&&fr_.intersectsBox(dbox.bright);portalOn=G.bright.visible?1:0}}
const _b3=new T.Box3(),_v3=V3(0,0,0);
/* through the door: the step that crosses it carries you to the other side */
function door_(){let k=0;if(zoneNow!='bright'&&S.z>PZ&&S.z<60.4&&S.y<3&&S.x>-4.9&&S.x<6.8)k=PD;else if(S.z>200&&S.z<PZ+PD)k=-PD;if(!k)return;S.z+=k;cp.z+=k;zoneNow=k>0?'bright':'con';cz=zoneNow;if(!S.seen.includes(zoneNow))S.seen.push(zoneNow)}
/* how far the way into one of the two open stores is, and whether it is turned towards you at all */
const near_=(P,k)=>dbox[k].distanceToPoint(P),gateSeen=(P,k)=>{const b=dbox[k];return k=='hollis'?P.z<b.max.z:P.x>b.min.x};
/* which stores can be looked into: the front must be in view, near enough, and not seen edge-on */
const shopOn=new Set(),sb_=new T.Box3();
function seeShops(P){shopOn.clear();if(!G.con.visible)return;const oz=G.con.position.z;if(oz)P=_v3.set(P.x,P.y,P.z-oz);const far=[17,31,46][Q.lvl];for(const[id,s,y,zc]of W.j.spots.shops){const inside=P.x*s>14&&Math.abs(P.z-zc)<6&&P.y>y&&P.y<y+6;if(inside){shopOn.add(id);continue}if(P.x*s>14)continue;const dx=14.3-P.x*s,dz=Math.max(0,Math.abs(P.z-zc)-5.4),d=Math.hypot(dx,dz,(y+1.8-P.y));if(d>far||11*dx/(d*d+20)<(Q.lvl>1?.05:.09))continue;sb_.min.set(Math.min(14*s,22*s),y,zc-5.6+oz);sb_.max.set(Math.max(14*s,22*s),y+3.9,zc+5.6+oz);if(fr_.intersectsBox(sb_))shopOn.add(id)}}
let last=0,fr=0,tt=0,slow=0,expo=1.1;
/* fog colour, where it starts and ends, exposure, white balance, colour. everything is lit and everything is there, and all of it is a little too cold and a little too grey */
const LOOKS={con:['#2b2925',38,220,.88,[.99,1.015,1.12],.98],dept:['#2b2d2b',16,88,.64,[.95,1,1.14]],food:['#4a3c30',14,58,.93,[.92,1.01,1.27],.96],river:['#24282a',16,92,.98,[.97,1,1.1]],cine:['#130b12',13,72,.76,[.96,1,1.13],.96],water:['#a9d8d6',22,130,.72,[1.04,1,.98]],office:['#7d7657',16,104,.84,[.98,1,1.08]],halls:['#c2cbca',26,118,1.06,[1.0,1,1.05]],beach:['#b8ac90',40,170,.62,[.97,1,1.12]],wind:['#171613',17,90,1.03,[.99,1.015,1.12],.98],hollis:['#302b23',17,86,.82,[.98,1.01,1.16],.97],weldon:['#292d31',17,86,.78,[.97,1.01,1.1],.97],bright:['#302b24',19,92,.8,[.98,1.01,1.15],.98],/* pink from all that carpet */third:['#6a4a44',20,120,.86,[.98,1.01,1.09],.92]},wb=V3(1,1,1);for(const k in LOOKS){LOOKS[k][0]=new T.Color(LOOKS[k][0]);LOOKS[k][4]=V3(...LOOKS[k][4])}
for(const k in LOOKS)LOOKS[k][0].multiplyScalar(.6);
/* and in the pools every room has its own */const WLK=[['#b9d2ca',18,92,.96,[1.03,1,.97]],['#c4dcd4',13,70,1.0,[1.02,1,.98]],['#b9d4cc',20,96,.94,[1.03,1,.98]],['#a9ccc7',22,112,.86,[1.02,1,1.0]],['#0a2422',7,52,1.08,[.98,1,1.04]],['#c6d8cc',15,74,.98,[1.04,1,.96]]].map(q=>[new T.Color(q[0]).multiplyScalar(.6),q[1],q[2],q[3],V3(...q[4])]);
/* ---------- drawing ---------- */
const rts={};const fsq=new T.Mesh(new T.PlaneGeometry(2,2)),fsS=new T.Scene(),fsC=new T.Camera();fsq.frustumCulled=false;fsS.add(fsq);
const fsm=(f,u)=>new T.ShaderMaterial({vertexShader:SH.quad,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
const mDown=fsm(SH.down,{t:{value:null},px:{value:new T.Vector2()},first:{value:0}}),mUp=fsm(SH.up,{t:{value:null},b:{value:null},px:{value:new T.Vector2()},k:{value:.9}}),mComp=fsm(SH.comp,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.12},tm:{value:0},gr:{value:.022},asp:{value:1},sat:{value:1.1},wb:{value:wb}});
const NHZ=touch?7:18,NAO=touch?6:14,NAS=touch?3:8,V2=()=>new T.Vector2(),
 mAir=fsm(SH.air,{tD:{value:null},nf:{value:V2()},px:{value:V2()},tn:{value:V2()},rX:{value:V3(1,0,0)},rY:{value:V3(0,1,0)},rZ:{value:V3(0,0,1)},hL:{value:[...Array(NHZ)].map(()=>new T.Vector4())},hC:{value:[...Array(NHZ)].map(()=>V3(0,0,0))},hN:{value:0},aoR:{value:.62},fo:{value:0}}),
 mAirB=fsm(SH.airB,{t:{value:null},tD:{value:null},nf:mAir.uniforms.nf,px:{value:V2()}}),mEye=fsm(SH.eye,{t:{value:null},o:{value:null},k:{value:.03}}),
 mLit=fsm(SH.lit,{t:{value:null},tA:{value:null},tD:{value:null},nf:mAir.uniforms.nf,px:mAirB.uniforms.px,hz:{value:.05}}),
 mTaa=fsm(SH.taa,{t:{value:null},h:{value:null},tD:{value:null},nf:mAir.uniforms.nf,px:{value:V2()},opx:{value:V2()},jit:{value:V2()},rs:{value:1},at:{value:.25},k0:{value:touch?.085:.07},M:{value:new T.Matrix4()},tn:mAir.uniforms.tn}),
 mCas=fsm(SH.cas,{t:{value:null},px:mTaa.uniforms.opx,k:{value:.16}});Object.assign(mAir.defines,{NHZ,NAO,NAS});mAirB.defines={NBL:touch?3:4};
Object.assign(mComp.uniforms,{tE:{value:null},tM:{value:null},tD:{value:null},nf:mAir.uniforms.nf,opx:mTaa.uniforms.opx,M:mTaa.uniforms.M,tn:mAir.uniforms.tn,sh:{value:0},at:{value:.25},key:{value:.16}});
const eyes=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter}));let ei=0;
/* the lamps that matter from here. Each one's strength is measured against the first one that didn't make the list, so none of them ever pops in or out */
let LA=null;const top_=(n,a,out)=>{a.sort((p,q)=>q[0]-p[0]);const cut=a.length>n?a[n][0]:0;for(let i=0;i<n;i++)out(i,i<a.length?a[i]:null,i<a.length?1-cut/a[i][0]:0);return Math.min(n,a.length)},_f=V3(0,0,0),_r=V3(0,0,0),_u=V3(0,0,0),lS=new T.Sphere();
function lampsNear(P){if(!LA)LA=W.lamps;cam.matrixWorld.extractBasis(_r,_u,_f);_f.negate();const fx=P.x+_f.x*2.2,fy=P.y+_f.y*2.2,fz=P.z+_f.z*2.2,A=[],B=[],nA=Q.lvl?NLS:0,nB=Q.lvl?NHZ:0;if(nA)for(let i=0;i<LA.length;i+=9){const zn=ZK[LA[i+8]],g=G[zn];if(!g||!g.visible)continue;const hk_=LP[zn],hq=hk_?lpN(zn):0,ht=hk_?Math.floor((LA[i]-hk_.o)*hk_.s/hk_.L):0;for(let hp=0;hp<(hk_?hk_.k:1);hp++){if(hk_&&hk_.T(hq+hp)!=ht)continue;const x=LA[i]+(hk_?(hp-ht)*hk_.L*hk_.s:0),y=LA[i+1],z=LA[i+2]+g.position.z-(hk_&&hk_.dz&&ht?hk_.dz:0),dx=x-fx,dy=y-fy,dz=z-fz,d2=dx*dx+dy*dy+dz*dz;if(d2>2500)continue;const fl=LA[i+7]>=0&&(zn=='dept'||zn=='wind'||zn=='river')?FU[LA[i+7]]:1,I=Math.max(LA[i+3],LA[i+4],LA[i+5])*fl;if(I<.004)continue;const R=LA[i+6]*1.2,q=d2/(R*R);if(q<1)A.push([I*(1-q)*(1-q)/(1+9*q),i,fl,z,R,x]);const ex=x-P.x,ey=y-P.y,ez=z-P.z;if(ex*_f.x+ey*_f.y+ez*_f.z>-1.5&&!(zn=='cine'&&y>11&&x>38)){lS.center.set(x,y,z);lS.radius=1.2;if(fr_.intersectsSphere(lS)){const e2=ex*ex+ey*ey+ez*ez;B.push([I/(e2+9)*Math.max(0,1-e2/2500),i,fl,z,R,x])}}}}
 U.uLn.value=top_(NLS,A,(i,a,w)=>{const p=U.uLp.value[i],c=U.uLc.value[i];if(!a){c.set(0,0,0,0);return}const j=a[1],k=a[2]*w*DIM;p.set(a[5],LA[j+1],a[3],a[4]);c.set(LA[j+3]*k,LA[j+4]*k,LA[j+5]*k,(LA[j+3]*.3+LA[j+4]*.55+LA[j+5]*.15)*k)});
 mAir.uniforms.hN.value=top_(NHZ,B,(i,a,w)=>{const p=mAir.uniforms.hL.value[i],c=mAir.uniforms.hC.value[i];if(!a){c.set(0,0,0);return}const j=a[1],k=a[2]*w*DIM;p.set(a[5]-P.x,LA[j+1]-P.y,a[3]-P.z,Math.min(3.4,1.2+a[4]*.16));c.set(LA[j+3]*k,LA[j+4]*k,LA[j+5]*k)})}
const quad=(m,rt)=>{fsq.material=m;ren.setRenderTarget(rt||null);ren.render(fsS,fsC)};
let fov0=74,fovK=0;
function size(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(Q.dpr);ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=fov0=w<h?86:74;const OW=Math.max(2,Math.floor(w*Q.dpr)),OH=Math.max(2,Math.floor(h*Q.dpr)),pt=Q.part(OW*OH),W2=Math.max(2,Math.round(OW*pt)),H2=Math.max(2,Math.round(OH*pt)),keep=rts.h0&&rts.h0.width==OW&&rts.h0.height==OH?[rts.h0,rts.h1]:null;for(const k in rts)if(!(keep&&(k=='h0'||k=='h1')))rts[k].dispose&&rts[k].dispose();
 rts.main=new T.WebGLRenderTarget(W2,H2,{type:T.HalfFloatType,depthBuffer:true,generateMipmaps:false,minFilter:T.LinearFilter});rts.refl=new T.WebGLRenderTarget(Math.floor(W2*Q.rf),Math.floor(H2*Q.rf),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});for(let i=0;i<Q.lvl;i++)rts['mir'+i]=new T.WebGLRenderTarget(Math.floor(W2*(Q.lvl>1?.8:.6)),Math.floor(H2*(Q.lvl>1?.8:.6)),{type:T.HalfFloatType,minFilter:T.LinearFilter,generateMipmaps:false,samples:Q.lvl>1?4:2});rts.b=[];let a=OW>>1,b=OH>>1;for(let i=0;i<(Q.lvl?5:4);i++){rts['d'+i]=new T.WebGLRenderTarget(Math.max(2,a),Math.max(2,b),{type:T.HalfFloatType,depthBuffer:false});rts['u'+i]=new T.WebGLRenderTarget(Math.max(2,a),Math.max(2,b),{type:T.HalfFloatType,depthBuffer:false});a>>=1;b>>=1}delete rts.b;{const d=rts.main.depthTexture=new T.DepthTexture(W2,H2);d.type=T.UnsignedIntType;d.minFilter=d.magFilter=T.NearestFilter;const w1=Math.max(2,W2>>1),h1=Math.max(2,H2>>1);for(const k of['air','airB','lit'])delete rts[k];if(Q.lvl)for(const k of['air','airB'])rts[k]=new T.WebGLRenderTarget(w1,h1,{type:T.HalfFloatType,depthBuffer:false});if(Q.lvl)rts.lit=new T.WebGLRenderTarget(W2,H2,{type:T.HalfFloatType,depthBuffer:false});rts.ldr=new T.WebGLRenderTarget(OW,OH,{depthBuffer:false});if(!keep){for(const k of['h0','h1'])rts[k]=new T.WebGLRenderTarget(OW,OH,{type:T.HalfFloatType,depthBuffer:false});PV.ok=0}mTaa.uniforms.px.value.set(1/W2,1/H2);mTaa.uniforms.opx.value.set(1/OW,1/OH)}mComp.defines={AIR:1,NMB:touch||!Q.lvl?6:10};mComp.uniforms.gr.value=.011;mComp.needsUpdate=true;U.uFine.value=Q.lvl?1:0;U.uRes.value.set(W2,H2);U.uRk.value=Q.rf;U.uLb.value=Math.log2(pt)-.4;U.tRefl.value=rts.refl.texture;mComp.uniforms.asp.value=w/h}
addEventListener('resize',()=>{if(W&&W.ok)size()});
/* surroundings for shiny things, refreshed one side at a time as you move */
const cubes=[0,1].map(()=>new T.WebGLCubeRenderTarget(Q.lvl>1?256:128,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})),cc=new T.CubeCamera(.15,90,cubes[0]);let cf=-1,ci=0,cz='',cp=V3(1e3,0,0);
function env(now){const P=cam.position;if(cf<0&&U.uEk.value>=1&&(cz!=zoneNow||P.distanceTo(cp)>9)){cf=0;U.tEnv2.value=U.tEnv.value;cz=zoneNow;cp.copy(P);cc.position.copy(P);if(cz!='dept')cc.position.y+=.3;cc.updateMatrixWorld()}if(cf<0)return;const t=cubes[ci];do{if(cf==0){cc.coordinateSystem=ren.coordinateSystem;cc.updateCoordinateSystem&&cc.children.length==6&&cc.updateCoordinateSystem()}t.texture.generateMipmaps=cf==5;U.uPass.value=1;U.uRefl.value=0;U.uCam.value.copy(cc.position);shown(cc.position,1);ren.setRenderTarget(t,cf);ren.render(scene,cc.children[cf]);cf++}while(now&&cf<6);U.uPass.value=0;if(cf==6){cf=-1;if(U.tEnv.value&&!self.__fast)U.uEk.value=0;U.tEnv.value=t.texture;ci^=1}}
/* how high an escalator is, k metres along: flat, 30 degrees, flat */
const escF=k=>{const r=.6,f=u=>u<-r?0:u>r?u:(u+r)*(u+r)/(4*r);return .576923*(f(k-.8)-f(k-11.2))};
/* near the opening between two floors of a store you can see both */
const wellNear=(z,P)=>{const w=z=='dept'?[-2.65,-86,2.65,-73.6]:(W.j.spots.anch[z]||{}).well;return!!w&&Math.hypot(Math.max(w[0]-P.x,0,P.x-w[2]),Math.max(w[1]-P.z,0,P.z-w[3]))<[4,7,11][Q.lvl]};
function shown(P,mode){const nearW={dept:wellNear('dept',P),hollis:wellNear('hollis',P),weldon:wellNear('weldon',P)};/* 0 full, 1 reflection or surroundings */for(const p of pieces){if(!G[p.z].visible)continue;if(p.hp>=0&&LP[p.z].T(lpN(p.z)+p.hp)!=p.ht){p.m.visible=false;continue}if(mode&&p.z!=zoneNow&&dbox[p.z]&&dbox[p.z].distanceToPoint(P)>18){p.m.visible=false;continue}const oz=G[p.z].position.z,py=p.z=='bright'&&zoneNow!='bright'?1.6:P.y;if(p.z=='wind'){const d=Math.hypot(p.c.x-P.x,p.c.y-P.y,p.c.z-P.z)-p.r;p.m.visible=d<(p.sh?(mode?(Q.lvl>1?8:-1):[14,19,30][Q.lvl]):p.d?(mode?12:/neon|glow/.test(p.mt)?52:[14,20,30][Q.lvl]):mode?34:54);if(p.m.visible&&p.e.ct)cutAt(p,P,mode);continue}if(p.up&&!(nearW[p.z]&&!mode)&&(p.up>0?py<3.4&&!(p.z=='bright'&&zoneNow=='bright'):py>7.2&&p.z!='bright')){p.m.visible=false;continue}if(p.sh){p.m.visible=shopOn.has(p.sh)&&(!mode||Q.lvl>1&&Math.hypot(p.c.x-P.x,p.c.y-P.y,p.c.z+oz-P.z)<16);if(p.m.visible&&p.e.ct)cutAt(p,P,mode);continue}const d=Math.hypot(p.c.x-P.x,p.c.y-P.y,p.c.z+oz-P.z)-p.r;p.m.visible=p.d?d<(mode?(Q.lvl>1?p.d*.36:p.mt=='neon'?20:-1):p.d*[.5,.66,1][Q.lvl]):d<scene.userData.far;if(p.m.visible&&p.e.ct)cutAt(p,P,mode)}for(const m of mann){if(!G[m.zn].visible)continue;const d=Math.hypot(m.x-P.x,m.y+1-P.y,m.z+G[m.zn].position.z-P.z)*[1.5,1.25,1][Q.lvl];m.m.visible=m.fr?(m.zn=='con'?shopOn.has(m.sh):d<[17,24,34][Q.lvl])&&(!mode||Q.lvl>1&&d<12):!mode||d<20;if(m.m.visible)m.m.geometry=mFar(m,d>19?2:d>(mode?3:6.5)?1:0)}lily.forEach(l=>l.visible=!mode)}
/* small parts of a mesh are left out once they would be a dot */
const cutAt=(p,P,mode)=>{const e=p.e,x=P.x-p.m.position.x,ax=Math.max(e.lo[0]-x,0,x-e.lo[0]-e.sc[0]),ay=Math.max(e.lo[1]-P.y,0,P.y-e.lo[1]-e.sc[1]),z=P.z-G[p.z].position.z-p.m.position.z,az=Math.max(e.lo[2]-z,0,z-e.lo[2]-e.sc[2]),d=Math.hypot(ax,ay,az)*[1.7,1.3,1][Q.lvl]*(mode&&p.mt!='glow'?2.4:1)+(mode&&p.mt!='glow'?14:0);p.m.cut=d>58?3:d>30?2:d>15?1:0}
const refP=new T.Plane(),cT=new T.Vector4(),q4=new T.Vector4(),pm=new T.Matrix4();
function mirrorPass(h){root.matrix.makeScale(1,-1,1);root.matrix.elements[13]=2*h;root.matrixWorldNeedsUpdate=true;scene.updateMatrixWorld(true);cam.updateMatrixWorld();pm.copy(cam.projectionMatrix);/* cut away everything above the mirror */refP.setFromNormalAndCoplanarPoint(V3(0,-1,0),_p.set(0,h+.02,0)).applyMatrix4(cam.matrixWorldInverse);cT.set(refP.normal.x,refP.normal.y,refP.normal.z,refP.constant);const e=cam.projectionMatrix.elements;q4.set((Math.sign(cT.x)+e[8])/e[0],(Math.sign(cT.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cT.multiplyScalar(2/cT.dot(q4));e[2]=cT.x;e[6]=cT.y;e[10]=cT.z+1;e[14]=cT.w;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 U.uPass.value=1;U.uMir.value=-1;U.uRefl.value=0;for(const w of waters)w.visible=false;const hid=[...puffs,...beams,koi,...ride.filter(b=>b.g.position.distanceTo(cam.position)>30).map(b=>b.g),...blobs.map(b=>b.m)].filter(o=>o.visible);hid.forEach(o=>o.visible=false);const yv=you.visible;you.visible=mode!='title'&&!!S;you.material.uniforms.uHide.value=0;shown(cam.position,1);you.cap.visible=false;U.tRefl.value=null;ren.setRenderTarget(rts.refl);ren.render(scene,cam);U.tRefl.value=rts.refl.texture;hid.forEach(o=>o.visible=true);for(const w of waters)w.visible=true;you.visible=yv;you.cap.visible=true;you.material.uniforms.uHide.value=1;U.uPass.value=0;U.uMir.value=1;cam.projectionMatrix.copy(pm);cam.projectionMatrixInverse.copy(pm).invert();root.matrix.identity();root.matrixWorldNeedsUpdate=true;scene.updateMatrixWorld(true)}
/* mirrors: the one or two that fill most of the view are drawn for real, the rest keep a soft reflection */
const mirs=[],mirG=new T.PlaneGeometry(1,1);
function mirInit(){for(const m of W.j.spots.mir||[])mirs.push({p:V3(m[0],m[1],m[2]),n:V3(m[3],0,m[4]),w:m[5],h:m[6],zn:m[7],a:0,s:0});for(let i=0;i<2;i++){const m=new T.Mesh(mirG,new T.ShaderMaterial({vertexShader:SH.mirV,fragmentShader:SH.mirF,uniforms:{...U,tMir:{value:null},uA:{value:0}},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));m.visible=false;m.renderOrder=6;m.matrixAutoUpdate=true;scene.add(m);mirM.push(m)}}
const mirM=[],mirOn=[null,null],mS2=new T.Sphere();
function mirPick(P,dt){const lim=[0,1,2][Q.lvl],cand=[];for(const m of mirs){m.s=0;if(!lim||!G[m.zn].visible)continue;const dx=P.x-m.p.x,dy=P.y-m.p.y,dz=P.z-m.p.z,d=Math.hypot(dx,dy,dz);if(d>9)continue;const f=(dx*m.n.x+dz*m.n.z);if(f<.12)continue;mS2.center.copy(m.p);mS2.radius=Math.hypot(m.w,m.h)/2;if(!fr_.intersectsSphere(mS2))continue;m.s=m.w*m.h*f/(d*d*d);if(m.s>.012)cand.push(m)}
 cand.sort((a,b)=>b.s-a.s);const want=cand.slice(0,lim);for(let i=0;i<2;i++){const o=mirOn[i];if(o){const keep=want.includes(o);o.a=Math.max(0,Math.min(1,o.a+(keep?dt*5:-dt*7)));if(!keep&&(o.a<=0||!cand.includes(o))){o.a=0;mirOn[i]=null}}if(!mirOn[i]){const n=want.find(m=>!mirOn.includes(m));if(n){n.a=.02;mirOn[i]=n;twist(n)}}}}
function mirDraw(){const P=cam.position;for(const m of mirM)m.visible=false;for(let i=0;i<2;i++){const o=mirOn[i],q=mirM[i];q.visible=false;if(!o)continue;const n=o.n,d=n.dot(o.p),k=o.p;root.matrix.set(1-2*n.x*n.x,0,-2*n.x*n.z,2*d*n.x,0,1,0,0,-2*n.x*n.z,0,1-2*n.z*n.z,2*d*n.z,0,0,0,1);root.matrixWorldNeedsUpdate=true;scene.updateMatrixWorld(true);cam.updateMatrixWorld();pm.copy(cam.projectionMatrix);refP.setFromNormalAndCoplanarPoint(V3(-n.x,0,-n.z),_p.set(k.x-n.x*.015,k.y,k.z-n.z*.015)).applyMatrix4(cam.matrixWorldInverse);cT.set(refP.normal.x,refP.normal.y,refP.normal.z,refP.constant);const e=cam.projectionMatrix.elements;q4.set((Math.sign(cT.x)+e[8])/e[0],(Math.sign(cT.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cT.multiplyScalar(2/cT.dot(q4));e[2]=cT.x;e[6]=cT.y;e[10]=cT.z+1;e[14]=cT.w;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const rt=rts['mir'+i];U.uRefl.value=0;const hid=[...puffs,...beams].filter(m=>m.visible);hid.forEach(m=>m.visible=false);const yv=you.visible,wv=waters.map(w=>w.visible);waters.forEach(w=>w.visible=false);you.visible=mode!='title'&&!!S;you.material.uniforms.uHide.value=0;you.cap.visible=false;shown(P,1);twOn(o);const t0=U.tRefl.value;U.tRefl.value=null;ren.setRenderTarget(rt);ren.render(scene,cam);twOff(o);U.tRefl.value=t0;hid.forEach(m=>m.visible=true);waters.forEach((w,j)=>w.visible=wv[j]);you.visible=yv;you.cap.visible=true;you.material.uniforms.uHide.value=1;cam.projectionMatrix.copy(pm);cam.projectionMatrixInverse.copy(pm).invert();
  q.position.copy(o.p);q.rotation.set(0,Math.atan2(n.x,n.z),0);q.scale.set(o.w,o.h,1);q.material.uniforms.tMir.value=rt.texture;q.material.uniforms.uA.value=o.a}
 root.matrix.identity();root.matrixWorldNeedsUpdate=true;for(let i=0;i<2;i++)mirM[i].visible=!!mirOn[i];scene.updateMatrixWorld(true)}
function draw(){const P=cam.position;scene.matrixWorldAutoUpdate=false;cam.near=.07;cam.far=scene.userData.far+6;cam.updateProjectionMatrix();cam.updateMatrixWorld();scene.background=scene.userData.bg||(scene.userData.bg=new T.Color());scene.background.copy(U.uFog.value);scene.updateMatrixWorld(true);if(U.uEk.value<1)U.uEk.value=Math.min(1,U.uEk.value+PC.d/550);env(!U.tEnv.value);U.uCam.value.copy(P);
 /* pick the mirror plane: the floor you are on */
 const h=zoneNow=='water'?-.16:zoneNow=='beach'?5.86:P.y>6.4&&zoneNow!='water'?6:0,need=P.y>h+.12&&Q.lvl>0;U.uH.value=h;if(mirOn[0]||mirOn[1])mirDraw();for(const m of mirM)m.visible=false;if(need)mirrorPass(h);U.uRefl.value=need?1:0;U.uCam.value.copy(P);shown(P,0);lampsNear(P);
 for(let i=0;i<2;i++)mirM[i].visible=!!mirOn[i];bodyRods();const jt=mTaa.uniforms.jit.value,pj=cam.projectionMatrix.elements;{const k=PV.n++%16;PV.P.copy(cam.projectionMatrix);jt.set(hal(k+1,2)-.5,hal(k+1,3)-.5);U.uFr.value=k*.618%1;pj[8]-=jt.x*2/rts.main.width;pj[9]-=jt.y*2/rts.main.height}
 ren.setRenderTarget(rts.main);ren.render(scene,cam);U.uBq.value=0;cam.projectionMatrix.copy(PV.P);airPass();let src=steady();
 const n=Q.lvl?5:4,pic=src;for(let i=0;i<n;i++){mDown.uniforms.t.value=src.texture;mDown.uniforms.px.value.set(1/src.width,1/src.height);mDown.uniforms.first.value=i?0:1;quad(mDown,rts['d'+i]);src=rts['d'+i]}let up=rts['d'+(n-1)];for(let i=n-2;i>=0;i--){mUp.uniforms.t.value=up.texture;mUp.uniforms.b.value=rts['d'+i].texture;mUp.uniforms.px.value.set(1/up.width,1/up.height);quad(mUp,rts['u'+i]);up=rts['u'+i]}
 mComp.uniforms.t.value=pic.texture;mComp.uniforms.b.value=up.texture;mComp.uniforms.ex.value=expo*rideDark()*pw*(1+US.fl*1.8);mComp.uniforms.tm.value=calm?0:tt%7;quad(mComp,rts.ldr);mCas.uniforms.t.value=rts.ldr.texture;quad(mCas,null)}
/* the last view, kept so that every point can be found again in the picture before */
const PV={ok:0,n:0,P:new T.Matrix4(),VP:new T.Matrix4(),p:V3(0,0,0),h:0},hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r},_vp=new T.Matrix4(),_sh=new T.Matrix4();
/* places that never end carry you back a piece without your noticing: the last view has to come along */
const HOPS=[[24,0,0],[-24,0,0],[20,0,0],[-20,0,0],[0,0,200],[0,0,-200]];
function steady(){const P=cam.position,u=mTaa.uniforms;let rs=PV.ok?0:1;_vp.multiplyMatrices(PV.P,cam.matrixWorldInverse);if(!rs){const dx=P.x-PV.p.x,dy=P.y-PV.p.y,dz=P.z-PV.p.z;if(Math.hypot(dx,dy,dz)>2){const h=HOPS.find(h=>Math.hypot(dx-h[0],dy-h[1],dz-h[2])<2);if(h)PV.VP.multiply(_sh.makeTranslation(-h[0],-h[1],-h[2]));else rs=1}}
 if(rs)PV.VP.copy(_vp);u.M.value.multiplyMatrices(PV.VP,cam.matrixWorld);PV.VP.copy(_vp);PV.p.copy(P);PV.ok=1;
 const i=PV.h^=1,out=rts['h'+i];u.tD.value=rts.main.depthTexture;let lit=rts.main;if(Q.lvl){lit=rts.lit;mLit.uniforms.t.value=rts.main.texture;mLit.uniforms.tA.value=rts.airB.texture;mLit.uniforms.tD.value=u.tD.value;quad(mLit,lit)}u.t.value=lit.texture;u.h.value=rts['h'+(i^1)].texture;u.rs.value=rs;u.at.value=mComp.uniforms.at.value=S&&(S.ride>=0||GL.esc)?.75:.25;quad(mTaa,out);
 mComp.uniforms.tM.value=lit.texture;mComp.uniforms.sh.value=calm||rs||self.__still?0:.38*Math.min(1,20/Math.max(PC.d,1));return out}
/* everything is sent to the graphics card ahead of time, a few shapes with each picture, so that nothing stutters the first time you come near it. A phone gets the halls and the stores along them, the rest when you go there */
const WM={L:null,i:0,rt:null};
function warm(){if(!WM.L){WM.L=pieces.filter(p=>!touch||['con','wind','bright','dept'].includes(p.z));WM.rt=new T.WebGLRenderTarget(4,4,{depthBuffer:true});ren.compile(scene,cam)}const t=performance.now(),play=mode=='play';if(play&&slow>19)return;let n=play?2:14;while(n>0&&WM.i<WM.L.length&&performance.now()-t<(play?2:9)){const m=WM.L[WM.i++].m;if(!m.geometry.attributes.position.array.length)continue;const v=m.visible,f=m.frustumCulled;m.visible=true;m.frustumCulled=false;ren.setRenderTarget(WM.rt);ren.render(m,cam);m.visible=v;m.frustumCulled=f;n--}ren.setRenderTarget(null)}
/* you, as the lamps see you */
const BP=touch?[[0,2,.15],[2,2,.1,.12],[7,9,.075],[10,12,.075]]:[[0,2,.135],[2,2,.095,.13],[3,4,.052],[4,4,.042,-.25],[5,6,.052],[6,6,.042,-.25],[7,9,.07],[10,12,.07]],_b=V3(0,0,0);
function bodyRods(){const on=mode!='title'&&S&&Q.lvl&&!US.f;U.uBq.value=on?1:0;if(!on)return;BP.forEach(([a,b,r,e],i)=>{const p=U.uBd.value[i*2],q=U.uBd.value[i*2+1];_b.setFromMatrixPosition(you.b[a].matrixWorld);p.set(_b.x,_b.y,_b.z,r);if(e){_b.set(0,e,0).applyMatrix4(you.b[b].matrixWorld)}else _b.setFromMatrixPosition(you.b[b].matrixWorld);q.set(_b.x,_b.y,_b.z,r)})}
/* corners, lamp haze, and how bright it all is */
function airPass(){const u=mAir.uniforms,c=mComp.uniforms,a=rts.air,ty=Math.tan(cam.fov*Math.PI/360);u.tD.value=mAirB.uniforms.tD.value=c.tD.value=rts.main.depthTexture;u.nf.value.set(cam.near,cam.far);u.tn.value.set(ty*cam.aspect,ty);if(a){u.px.value.set(1/a.width,1/a.height);mAirB.uniforms.px.value.copy(u.px.value);u.fo.value=U.uFr.value;u.rX.value.copy(_r);u.rY.value.copy(_u);u.rZ.value.copy(_f);quad(mAir,a);mAirB.uniforms.t.value=a.texture;quad(mAirB,rts.airB)}
 mEye.uniforms.t.value=rts.main.texture;mEye.uniforms.o.value=eyes[ei].texture;mEye.uniforms.k.value=fr<4||self.__fast?1:.025;ei^=1;quad(mEye,eyes[ei]);c.tE.value=eyes[ei].texture;mLit.uniforms.hz.value+=((HAZE[zoneNow]||.05)*(DOL.in?.35:1)-mLit.uniforms.hz.value)*(self.__fast?1:.04)}
/* on a swan, the light goes down in the stockroom at one end of the canal and comes up again under the booth at the other */
const rideDark=()=>{if(!S||S.ride<0)return 1;const d=ride[S.ride].u*boatL,a=Math.min(1,Math.max(0,(boatL-1.2-d)/7)),b=Math.min(1,Math.max(0,(d-1.2)/4));return a*a*(3-2*a)*b*b*(3-2*b)};
/* how dusty the air is in each place */
const HAZE={con:.075,dept:.16,wind:.15,food:.08,river:.14,cine:.15,water:.03,office:.05,halls:.03,beach:.04,hollis:.08,weldon:.09,bright:.08,third:.035};
function film(){const op=cam.position.clone(),or=cam.rotation.clone(),oa=cam.aspect,of=cam.fov;screenM.visible=false;you.visible=true;you.material.uniforms.uHide.value=0;const a=calm?0:Math.sin(tt*.25)*.6;cam.position.set(Math.max(39.4,S.x-4.4*Math.cos(a)),S.y+2.3,S.z+4.4*Math.sin(a));cam.lookAt(S.x,S.y+1.1,S.z);cam.aspect=2.28;cam.fov=50;cam.updateProjectionMatrix();cam.updateMatrixWorld();U.uPass.value=1;U.uCam.value.copy(cam.position);you.visible=true;filmGhost(FM.st==2);shown(cam.position,0);ren.setRenderTarget(rtFilm);ren.render(scene,cam);filmGhost(0);U.uPass.value=0;screenM.visible=true;cam.position.copy(op);cam.rotation.copy(or);cam.aspect=oa;cam.fov=of;cam.updateProjectionMatrix()}
function loop(now){requestAnimationFrame(loop);const raw=now-last;if(last&&mode=='play'&&raw<400){slow+=(raw-slow)*.03;if(fr>140&&(slow>(Q.k>1?20.5:23)&&Q.k>=1||slow>31&&(Q.lvl>0||Q.k>.5))){if(Q.k>1){Q.k=1;Q.up=2}else if(Q.k>.5)Q.k=Q.k==1?.72:.5;else{Q.k=1;Q.up=2;Q.lvl--}fr=0;slow=16;size()}/* and when there is plenty to spare, a sharper picture, tried once */else if(fr>420&&slow<17.4&&!Q.up&&Q.k==1&&Q.lvl>0){Q.up=1;const n=innerWidth*innerHeight*Q.dpr*Q.dpr,d=Q.part(n);Q.k=1.5;if(Q.part(n)>d*1.04){fr=0;size()}else Q.k=1}/* too slow: first a few pixels fewer, then a simpler picture */}const dt=Math.min(.05,(last?pace(raw):0)/1000||0);last=now;fr++;if(mode=='map'||mode=='end'&&fr%4)return;tt+=dt;U.uT.value=tt;ren.info.reset();
 world(dt);if(mode=='play'){step(dt);door_()}
 const live=S&&(mode!='title'||paused());
 if(!live){const a=calm?.6:tt*.05,k=calm?0:tt*1.1%88;cam.position.set(-6.6+Math.sin(a*1.7)*.8,2.1+Math.sin(a*2)*.5,56-k);cam.rotation.set(.05,-.12+Math.sin(a*1.3)*.24,0);zoneNow='con'}
 else{const sp=Math.hypot(S.hx,S.hz),sw=S.sk&&!calm&&S.ride<0?Math.min(1,sp/5)*GL.sw:0,ls=Math.sin(stride)*.045*sw-GL.roll*.85;fovK+=((calm||S.ride>=0?0:Math.max(0,Math.min(1,(sp-4.5)/5)))-fovK)*Math.min(1,dt*2.5);cam.fov=fov0+fovK*6.5;cam.position.set(S.x+Math.cos(S.yaw)*ls,eye+Math.cos(stride*2)*.014*sw-Math.abs(GL.roll)*.35,S.z-Math.sin(S.yaw)*ls);cam.rotation.set(S.pitch,S.yaw,GL.roll+Math.sin(stride)*.011*sw);useCam(dt)}
 const P=cam.position,lk=zoneNow=='water'?WLK[LP.water.T(lpN('water')+lpS(P.x))]:LOOKS[zoneNow];const e=fr<4||self.__fast?1:.05;U.uFog.value.lerp(lk[0],e);U.uWr.value+=((zoneNow=='halls'?.22:zoneNow=='third'?.3:zoneNow=='office'?.4:zoneNow=='water'?.35:1)-U.uWr.value)*e;U.uFN.value.x+=(lk[1]-U.uFN.value.x)*e;U.uFN.value.y+=(lk[2]-U.uFN.value.y)*e;expo+=(lk[3]-expo)*e;wb.lerp(lk[4],e);mComp.uniforms.sat.value+=((lk[5]||1.1)-mComp.uniforms.sat.value)*e;scene.userData.far=Math.min(150,U.uFN.value.y+4);
 seeZones(P);seeShops(P);if(W.ok&&S)mirPick(P,dt);mannStep(mode=='play'?dt:0);if(S){riderStep();dread(mode=='play'?dt:0);filmStep(dt);picStep();dollStep(dt);lapStep(mode=='play'?dt:0);mvStep(mode=='play'?dt:0);liftStep(mode=='play'?dt:0);useStep(mode=='play'?dt:0);poolStep(dt)}shades(P);
 shadeStep(live&&mode=='play'?dt:0);
 /* your own body */
 if(live){const v=calm?0:Math.min(1,Math.hypot(S.hx,S.hz)/5);L_.set(you.b,S.ride>=0||US.sit?L_.sit(0):S.sk?L_.skate(stride,v):L_.stand(0));if(S.ride<0&&!US.sit){you.b[3].rotation.z-=.27;you.b[5].rotation.z+=.27;you.b[4].rotation.x-=.12;you.b[6].rotation.x-=.12}you.rotation.y=S.yaw+Math.PI;const bk=S.ride>=0?0:.1;you.position.set(S.x+Math.sin(S.yaw)*bk,S.ride>=0?S.y+.32:S.y+(S.sk?.074:0),S.z+Math.cos(S.yaw)*bk);if(US.sit){you.rotation.y=US.sit.r;you.position.set(S.x-Math.sin(US.sit.r)*.03,S.y+.02,S.z-Math.cos(US.sit.r)*.03)}you.visible=(S.pitch<-.32||S.ride>=0)&&!US.f;you.material.uniforms.uHide.value=1;shine(you.material,S.x,S.y+1,S.z);shine(you.cap.material,S.x,S.y+1,S.z);you.cap.visible=true}else you.visible=false;
 for(const b of blobs){const o=b.o,y=o.position.y;b.m.visible=o.visible;b.m.position.set(o.position.x,y+.011,o.position.z);b.m.scale.setScalar(b.s)}
 for(const m of mann)if(G[m.zn].visible&&(!m.fr||m.m.visible||m.sh==shNow))shine(m.m.material,m.x,m.y+1,m.z,m.zn);for(const q of stands)if(q.m)shine(q.o.material,q.o.position.x,q.o.position.y+.5,q.o.position.z,q.zn)
 if(G.beach.visible){wheel.rotation.z=-tt*.12;cabins.forEach((c,i)=>{const a=i*Math.PI/6+tt*.12;c.position.set(Math.sin(a)*5,Math.cos(a)*5,0);const h=c.userData.c;c.material.uniforms.uTop.value.set(...lin3(h,1.1));c.material.uniforms.uSide.value.set(...lin3(h,.9));c.material.uniforms.uBot.value.set(...lin3(h,.6))});wheel.children[0].material.uniforms.uTop.value.set(1,.8,.65);wheel.children[0].material.uniforms.uSide.value.set(.95,.7,.55)}
 if(S)useRender();if(zoneNow=='cine'&&P.x>37&&S&&filmLive()&&fr%(Q.lvl>1?2:4)==0){scene.matrixWorldAutoUpdate=false;scene.updateMatrixWorld(true);if(U.tEnv.value)film();you.visible=S.pitch<-.32;you.material.uniforms.uHide.value=1}
 draw();if(!WM.L||WM.i<WM.L.length)warm()}
const D_=()=>G.dept.visible,lin3=(h,k)=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255].map(v=>v*v*k);
/* ---------- start ---------- */
const start=async d=>{try{all=Object.values(SIZE).reduce((a,b)=>a+b,0);const dec=b=>JSON.parse(new TextDecoder().decode(b)),A=['maple','parq','peel','stone','brick','tile','cosmic','carpet','stripe','lino','lock','plat','metro','sand','plank','ceil','wall','terr','grass','wood','ptile','cpt','ocpt','rcpt','ofab','wtile','vct','oldvct','slat','loop'],jobs=[];const add=(k,u,o)=>jobs.push(image(u,o).then(t=>TXR[k]=t));for(const a of A){add(a,`tex/${a}.jpg`);add(a+'_n',`tex/${a}_n.jpg`)}for(const a of['frond','willow','ivy','fern'])add(a,`tex/${a}.webp`,{clamp:1});add('art','tex/art.jpg',{clamp:1});add('prod','tex/prod.jpg',{clamp:1});add('water','tex/water.jpg');add('noise','tex/noise.jpg');add('pics','tex/pics.jpg',{clamp:1});add('sil','tex/sil.jpg',{clamp:1});add('covers','tex/covers.jpg',{clamp:1});for(const m of[...MB,'you'])add('mn_'+m,`tex/mn_${m}.jpg`,{clamp:1});for(const k of[0, 1, 2, 3, 4, 5, 6, 7])add('lm'+k,`tex/lm${k}.jpg`,{top:1,clamp:1,nomip:1});for(const k of[2])add('lk'+k,`tex/lk${k}.jpg`,{top:1,clamp:1,nomip:1});
 const[j,b,pb,pj]=await Promise.all([pull('data/mall.json').then(dec),Promise.all(['data/mall-data.json','data/mall-data2.json'].map(u=>pull(u).then(b64))).then(p=>{const a=new Uint8Array(p[0]),b=new Uint8Array(p[1]),o=new Uint8Array(a.length+b.length);o.set(a);o.set(b,a.length);return inflate(o)}),pull('data/people-data.json').then(b64).then(inflate),pull('data/people.json').then(dec),...jobs,Promise.race([Promise.all(['40px Shrikhand','800 40px Outfit','40px "Gochi Hand"'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,3000))])]);W={j,bin:b,lamps:new Float32Array(b,j.lamps,j.nl*9).slice()};U.tNoise.value=TXR.noise;L_=PeopleLib(T,pb,pj);
 {const s=J=>0;const so=new Float32Array(b,j.solids,j.ns*6);for(let i=0;i<j.ns;i++)solids.push([...so.subarray(i*6,i*6+6)]);hash();solids.length=0}
 buildScene();mirInit();size();W.ok=1;$('play').disabled=$('wander').disabled=false;reset();W.bin=null;if(d&&d.s)begin(d.s);
 self.__wind=j.spots.wind;self.__mw={get S(){return S},Z,begin,fresh,zoneOf,blocked,floorAt,ren,K,step,set mode(m){mode=m;show()},get mode(){return mode},get zone(){return zoneNow},lifts,openMap,sh_,shade,shadeStep,unseen,MP,CM,stands,get stay(){return stay},set stay(v){stay=v},get shNow(){return shNow},pose:mPose,mirs,mirOn,mirM,rts,U,ride,act,world,mann,cam,Q,size,pieces,cr:{US,useAct,useLabel,useEnd,MV,LFT,FLOORS,liftGo,mvBring,mvPick,groups,DOL,CR,SIL,GT,TL,DB,stD,gateHid,get lap(){return lap},set lap(v){lapSet(v)},get lapD(){return lapD},lapAway:()=>lapAway,poolFloor,FM,pics,picG,seats,reseat,riders,lookAt,twist,faceAll,park,STH,LIE,SLP,NP,NW,get ghost(){return ghost},get you(){return you},youEyes,get ev(){return ev},set ev(v){ev=v},get evT(){return evT},set evT(v){evT=v},get pw(){return pw}},set dark(v){dark=v}};requestAnimationFrame(loop)}catch(e){console.error(e.stack||e);$('intro').textContent='The mall didn\'t load. Check your connection and reload the page.';$('play').textContent='Not loaded'}};
const hot=self.claude&&self.claude.hot;hot&&hot.snapshot&&hot.snapshot(()=>({s:mode=='play'||mode=='map'||paused()?S:null}));hot&&hot.ready?hot.ready(start):start(hot&&hot.data||{});
})();
