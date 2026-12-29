(()=>{
/* Mall World. The mall, its light and its people are built ahead of time (data/), this file loads and runs them. */
'use strict';
const $=i=>document.getElementById(i),R=Math.random,T=THREE,HP=Math.PI/2;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;
if(touch)document.body.classList.add('touch');
$('keys').textContent=touch?'Left thumb skates, right thumb looks around.':'WASD to skate, mouse to look, Shift for speed, Space to jump, R for skates on or off, E to ride a swan, M for the map.';
T.ColorManagement.enabled=true;
const Z={
 con:{n:'Main hall',b:[-26,-60,26,60],y:0,amb:[.42,.38,.35],sp:[-2.6,0,53,-.06],l:0},
 dept:{n:"Vesper's",b:[-26,-100,26,-60],y:0,amb:[.17,.175,.2],sp:[5,0,-64,0],l:0},
 food:{n:'Food Court',b:[26,-26,122,14],m:[26,-26,66,14],y:0,amb:[.36,.3,.27],sp:[29,0,-6,-1.57],l:0},
 river:{n:'River Walk',b:[-4.9,60,42,128],m:[-2,60,32,102],y:0,amb:[.4,.37,.43],sp:[1,0,66,3.14],l:0},
 cine:{n:'Cinema 8',b:[26,-26,66,14],y:6,amb:[.36,.27,.36],sp:[29,6,-6,-1.57],l:1},
 water:{n:'Water Park',b:[-66,-30,-26,14],y:0,amb:[.36,.44,.46],sp:[-28,0,-6,1.57],l:0},
 hotel:{n:'Grandview Hotel',b:[-66,18,-26,54],y:6,amb:[.28,.21,.16],sp:[-28,6,36,1.57],l:1},
 school:{n:'Community School',b:[26,18,66,54],y:0,amb:[.36,.38,.34],sp:[28,0,30,-1.57],l:0},
 beach:{n:'Indoor Beach',b:[26,18,66,54],y:6,amb:[.6,.46,.42],sp:[28,6,30,-1.57],l:1},
 wind:{n:'More mall',b:[-135,-110,-4.9,130],y:0,amb:[.1,.1,.1],sp:[-9.6,0,63,3.14],l:0},
 hollis:{n:'Hollis & Grant',b:[-50.63,102.98,-9.83,136.98],y:0,amb:[.16,.14,.11],sp:[-30.2,0,104.5,3.14],l:0},
 weldon:{n:"Weldon's",b:[-147.1,-16.67,-113.1,24.13],y:0,amb:[.14,.145,.16],sp:[-115,0,3.7,1.57],l:0}};
const ZK=Object.keys(Z);
/* the winding part wraps around the outside of everything else */
/* the two open department stores stand on the outer side of it, two floors each */
const AK=['hollis','weldon'],inA=(x,z)=>{for(const k of AK){const b=Z[k].b;if(x>b[0]&&x<b[2]&&z>b[1]&&z<b[3])return true}return false};
const inW=(x,z)=>!inA(x,z)&&(z>60&&x<-4.9||x<-26&&(z<-30.5||z>54.5||x<-66.5));



/* ---------- loading ---------- */
let got=0,all=0;const prog=()=>{const p=Math.min(99,Math.round(got/all*100));$('play').textContent=`Opening the mall, ${p}%`};
const SIZE={"tex/grass.jpg":277638,"tex/stripe.jpg":39119,"tex/lm2.jpg":401253,"tex/plank_n.jpg":93711,"tex/fern.webp":8222,"tex/oldvct.jpg":208642,"tex/vct.jpg":179203,"tex/water.jpg":182541,"tex/willow.webp":28942,"tex/ceil_n.jpg":890374,"tex/lock_n.jpg":98780,"tex/tile.jpg":39705,"tex/stone.jpg":64783,"tex/peel.jpg":266224,"tex/lm3.jpg":276147,"tex/parq_n.jpg":512383,"tex/brick.jpg":64951,"tex/more.jpg":204249,"tex/lm1.jpg":160345,"tex/metro_n.jpg":62615,"tex/art.jpg":1510372,"tex/plank.jpg":49091,"tex/stripe_n.jpg":189165,"tex/wood.jpg":206875,"tex/loop.jpg":109330,"tex/plat.jpg":69873,"tex/slat_n.jpg":85582,"tex/cpt.jpg":392342,"tex/maple_n.jpg":2327230,"tex/parq.jpg":209608,"tex/cosmic_n.jpg":248607,"tex/grass_n.jpg":275030,"tex/ptile.jpg":145512,"tex/ptile_n.jpg":218181,"tex/loop_n.jpg":278150,"tex/terr.jpg":277668,"tex/prod.jpg":2543019,"tex/cosmic.jpg":244447,"tex/plat_n.jpg":208239,"tex/lm0.jpg":691029,"tex/metro.jpg":33797,"tex/lino.jpg":173420,"tex/ivy.webp":19750,"tex/wall_n.jpg":259482,"tex/tile_n.jpg":75508,"tex/terr_n.jpg":31884,"tex/lino_n.jpg":253245,"tex/peel_n.jpg":666869,"tex/frond.webp":15374,"tex/stone_n.jpg":237705,"tex/carpet_n.jpg":248787,"tex/lk1.jpg":183859,"tex/carpet.jpg":284934,"tex/sand_n.jpg":255088,"tex/vct_n.jpg":253252,"tex/maple.jpg":940110,"tex/wall.jpg":22897,"tex/noise.jpg":189328,"tex/brick_n.jpg":281624,"tex/cpt_n.jpg":1187723,"tex/sand.jpg":64844,"tex/oldvct_n.jpg":942877,"tex/ceil.jpg":290159,"tex/wood_n.jpg":372849,"tex/lock.jpg":26466,"tex/slat.jpg":39898,"data/mall.json":489484,"data/people.json":5123,"data/mall-data.json":21441582,"data/people-data.json":1147978};
async function pull(u){const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);if(!r.body||!r.body.getReader){const b=await r.arrayBuffer();got+=SIZE[u]||0;prog();return b}const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;got+=value.length;prog()}const o=new Uint8Array(n);let k=0;for(const c of ch){o.set(c,k);k+=c.length}return o.buffer}
/* binary data travels as base64 inside .json so that every viewer can load it */
const b64=b=>{const s=atob(new TextDecoder().decode(b).replace(/"/g,'')),n=s.length,o=new Uint8Array(n);for(let i=0;i<n;i++)o[i]=s.charCodeAt(i);return o.buffer};
const inflate=async b=>{const d=new Uint8Array(b);if(d[0]!=31||d[1]!=139)return b;return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
/* quality: 2 desktop, 1 phone, 0 slow */
let weak=false;try{weak=localStorage.getItem('mw-weak')=='1'}catch(e){}
const Q={lvl:weak?0:touch?1:2,get dpr(){return Math.min(devicePixelRatio||1,[1,1.5,1.75][this.lvl])*[.85,1,1][this.lvl]},get msaa(){return[0,2,4][this.lvl]},get rf(){return[.3,.42,.6][this.lvl]}};
const canvas=$('c'),ren=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,depth:false});ren.outputColorSpace=T.LinearSRGBColorSpace;ren.autoClear=true;ren.info.autoReset=false;
/* if the graphics memory runs out, come back once with lighter settings */
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!weak){try{localStorage.setItem('mw-weak','1');location.reload();return}catch(_){}}$('title').classList.add('on');$('intro').textContent='Your device ran out of graphics memory. Close other apps or tabs and reload the page.'});
const maxA=Math.min(8,ren.capabilities.getMaxAnisotropy());
async function image(u,o={}){const b=await pull(u),bl=new Blob([b],{type:u.endsWith('webp')?'image/webp':'image/jpeg'});let bm;const big=touch&&/maple|parq|peel|worn|cosmic|terr|grass|stone|wood|oldvct|slat|(ceil|vct|lino)_n/.test(u)&&!/lm|lk/.test(u);const op={imageOrientation:o.top?'none':'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'};
 try{bm=await createImageBitmap(bl,op);if(big&&bm.width>1024||weak&&bm.width>=1024&&!/lm|lk/.test(u)){const h=await createImageBitmap(bm,{resizeWidth:bm.width/2,resizeHeight:bm.height/2,resizeQuality:'high'});bm.close();bm=h}}catch(e){bm=await new Promise((r,j)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');if(!o.top){g.translate(0,i.height);g.scale(1,-1)}g.drawImage(i,0,0);r(c)};i.onerror=j;i.src=URL.createObjectURL(bl)})}
 const t=new T.Texture(bm);t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=o.clamp?T.ClampToEdgeWrapping:T.RepeatWrapping;t.generateMipmaps=!o.nomip;t.minFilter=o.nomip?T.LinearFilter:T.LinearMipmapLinearFilter;t.anisotropy=o.nomip?1:maxA;t.needsUpdate=true;return t}
/* ---------- shared uniforms ---------- */
/* how bright the whole mall is: 1 is fully lit */
const DIM=.64;
const FU=[1,1,1],U={uCam:{value:new T.Vector3()},uFog:{value:new T.Color(.3,.24,.2)},uFN:{value:new T.Vector2(16,130)},uPass:{value:0},uH:{value:0},uT:{value:0},uMir:{value:1},uRefl:{value:1},uRes:{value:new T.Vector2()},uF:{value:new T.Vector3(1,1,1)},tRefl:{value:null},tEnv:{value:null},uEM:{value:5}};
const scene=new T.Scene(),root=new T.Group();scene.add(root);root.matrixAutoUpdate=false;const cam=new T.PerspectiveCamera(72,1,.07,170);cam.rotation.order='YXZ';
const G={},TXR={},lit=[],V3=(x,y,z)=>new T.Vector3(x,y,z);for(const z of ZK){G[z]=new T.Group();root.add(G[z])}
/* how each surface behaves: bump, roughness scale, reflectivity, live floor reflection */
const MT={maple:[.7,1.1,.042,1],worn:[1.3,.9,.045,1,'PUDDLE'],parq:[.8,.72,.045,1],peel:[1.4,1,.03],stone:[1,.95,.035],brick:[1.3,1,.03],tile:[.7,.8,.05,1],pool:[.7,1.6,.04,0,'POOL'],cosmic:[1.2,1,.02],carpet:[1.2,1,.02],stripe:[.7,1,.035],lino:[.5,1,.045,1],wood:[.5,.9,.04],cpt:[1.2,1,.02],ptile:[.8,.9,.045,1],vct:[.4,.95,.045,1],oldvct:[1.2,.95,.045,1,'PUDDLE'],slat:[1,1,.03],loop:[1.3,1,.02],lock:[1,1,.05],plat:[1,.75,.045,1],metro:[.9,1,.05],sand:[1.2,1,.02],plank:[1,.85,.04,1],ceil:[1,1,.02],wall:[.7,1,.03],terr:[.5,.9,.05,1],grass:[1.4,1,.02]};
const mats={};let W;
function material(m,pg,circ){const k=m+'|'+pg+'|'+circ;if(mats[k])return mats[k];const d={},u={...U,uQo:{value:V3(0,0,0)},uQs:{value:V3(1,1,1)}};let vs=SH.vs,fs=SH.fs,o={};
 if(m=='glow'||m.startsWith('neon')||m=='artem'){fs=SH.glow;const g={glow:[1.5,1.5,1.5],neon:[2.6,2.6,2.6],neonV:[2.4,2.4,2.4],neonExit:[2.4,2.4,2.4],artem:[.95,.95,.95]}[m];u.uGain={value:V3(...g)};u.uFl={value:V3(1,1,1)};if(m!='glow'&&m!='artem')d.NEON=1;if(m=='artem'){d.TEXD=d.UVS=1;u.tMap={value:TXR.art};u.uUl={value:new T.Vector2()};u.uUs={value:new T.Vector2(1,1)}}}
 else if(m=='sky'){fs=SH.sky;u.tSky={value:TXR[circ]};u.uSk={value:.8}}
 else if(m=='glass'){fs=SH.glass;o={transparent:true,depthWrite:false,side:T.DoubleSide}}
 else{if(pg>=0){d.LM=1;u.tLm={value:TXR['lm'+pg]};if(circ){d.CIRC=1;u.tLk={value:TXR['lk'+pg]}}}else if(circ)d.CIRC=1;
  if(MT[m]){const p=MT[m];d.TEXD=d.NRM=d.UVS=1;const t=m=='pool'?'tile':m;u.tMap={value:TXR[t]};u.tNrm={value:TXR[t+'_n']};u.uMat={value:V3(p[0],p[1],p[2])};if(p[3])d.PLANAR=1;if(p[4]){d[p[4]]=1;u.tWater={value:TXR.water};u.tNoise={value:TXR.noise}}}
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
const pieces=[];/* every static mesh, with what is needed to decide when to draw it */
const setQ=(m,e)=>{m.onBeforeRender=(r,s,c,g,mt)=>{const u=mt.uniforms;u.uQo.value.fromArray(e.lo);u.uQs.value.fromArray(e.sc);if(u.uUl&&e.ul){u.uUl.value.fromArray(e.ul);u.uUs.value.fromArray(e.us)}mt.uniformsNeedUpdate=true}};
function place(e,b){const wd=e.z=='wind',ci=(e.z=='dept'||wd&&e.pg<0)&&!/glow|neon|glass|sky|artem/.test(e.m)?1:0,mt=material(e.m,e.pg,e.m=='sky'?'more':ci),g=geometry(e,b),per=e.z=='food'?(e.s<1000?e.s:Math.floor((e.s-1000)/4)):0;const n=e.z=='food'&&per==1?3:1;
 for(let k=0;k<n;k++){const m=new T.Mesh(g,mt),ox=k*24,oz=0;m.position.set(ox,0,oz);m.matrixAutoUpdate=false;m.updateMatrix();setQ(m,e);if(e.m=='sky')m.renderOrder=5;if(e.m=='glass')m.renderOrder=20;const c=g.boundingSphere.center.clone();c.x+=ox;c.z+=oz;G[e.z].add(m);pieces.push({m,c,r:g.boundingSphere.radius,sh:e.s>=3000?e.s:0,up:e.z=='dept'?(e.s==2990?-1:e.s==2991?1:0):AK.includes(e.z)&&e.s>=2600?(e.s&1?1:-1):0,d:e.s>=3000?0:e.s>=2600&&e.s<2700?44:e.s>=1000?(/neon|glow/.test(e.m)?60:e.m=='folk'?46:27):0,z:e.z,mt:e.m})}}
const dynE={},dynG={};
/* light for things that move */
const probe=(()=>{const o={t:V3(0,0,0),s:V3(0,0,0),b:V3(0,0,0)},ci=[[.94,1.05,.9],[1.08,1,.84],[.9,1.01,1.09]];const one=(g,x,z,w)=>{const[,x0,z0,,st,nx,nz,of]=g,fx=Math.max(0,Math.min(nx-1.001,(x-x0)/st)),fz=Math.max(0,Math.min(nz-1.001,(z-z0)/st)),i=fx|0,j=fz|0,a=fx-i,b=fz-j;let sw=0;const A=new Float32Array(9);for(const[q,e,ww]of[[0,0,(1-a)*(1-b)],[1,0,a*(1-b)],[0,1,(1-a)*b],[1,1,a*b]]){const k=(of+(j+e)*nx+i+q)*18,P=W.pr;let l=0;const v=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++){let y=P[k+r*6+c]**2;for(let f=0;f<3;f++)y+=P[k+r*6+3+f]**2*FU[f]*ci[f][c];v.push(y);l+=y}const h=ww*(l<.0035?.02:1)+1e-5;sw+=h;for(let r=0;r<9;r++)A[r]+=v[r]*h}const m=5/65025/sw*w*DIM;o.t.x+=A[0]*m;o.t.y+=A[1]*m;o.t.z+=A[2]*m;o.s.x+=A[3]*m;o.s.y+=A[4]*m;o.s.z+=A[5]*m;o.b.x+=A[6]*m;o.b.y+=A[7]*m;o.b.z+=A[8]*m};
 return(x,y,z,zn)=>{o.t.set(0,0,0);o.s.set(0,0,0);o.b.set(0,0,0);if(zn=='food'&&x>75)x=51+(x-51)%24;const g=W.grids.filter(q=>q[0]==zn);if(!g.length)return o;if(g.length==1)one(g[0],x,z,1);else{const k=Math.max(0,Math.min(1,(y+1-g[0][3])/(g[1][3]-g[0][3])));if(k<1)one(g[0],x,z,1-k);if(k>0)one(g[1],x,z,k)}return o}})();
const zoneAt=(x,y,z)=>{for(const k of ZK){if(k=='con')continue;if(k=='wind'){if(y<5.6&&inW(x,z))return k;continue}const b=Z[k].b;if(x>b[0]&&x<b[2]&&z>b[1]&&z<b[3]&&(k=='dept'||k=='water'||AK.includes(k)||(y>=5?1:0)==Z[k].l))return k}return'con'};
function dynMat(o={}){const u={...U,uQo:{value:V3(0,0,0)},uQs:{value:V3(1,1,1)},uTop:{value:V3(.8,.7,.6)},uSide:{value:V3(.5,.45,.4)},uBot:{value:V3(.3,.25,.2)}},d={PLANAR:1};if(o.pal){d.PID=1;u.uPal={value:[...Array(8)].map((_,i)=>{const c=o.pal[i]===undefined?0x888888:o.pal[i];return V3((c>>16)/255,(c>>8&255)/255,(c&255)/255)})};u.uHide={value:0}}if(o.near)d.NEAR=1;return new T.ShaderMaterial({vertexShader:SH.dvs,fragmentShader:SH.dfs,uniforms:u,defines:d,side:T.DoubleSide})}
const shine=(mt,x,y,z,zn)=>{const p=probe(x,y,z,zn||zoneAt(x,y,z)),u=mt.uniforms;u.uTop.value.copy(p.t);u.uSide.value.copy(p.s);u.uBot.value.copy(p.b)};
function thing(n,mt,count){const e=dynE[n],g=dynG[n]||(dynG[n]=geometry(e,W.bin)),m=count?new T.InstancedMesh(g,mt||dynMat(),count):new T.Mesh(g,mt||dynMat());setQ(m,e);if(count)m.frustumCulled=false;return m}
/* ---------- people, swans, water and everything else that moves ---------- */
let auto,L_,you,shade,screenM,wheel,cabins=[],steps=[],tubesM=[],fallM,jets,flies,dust,ball,rtFilm,koi,shadowG,shadowM;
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
const setStalls=n=>stalls.forEach(([a,b,i])=>{const d=DS[(i+2*n)%12];if(!a.material.map){a.material.map=d.s;b.material.map=d.m;a.material.needsUpdate=b.material.needsUpdate=true}a.material.map=d.s;b.material.map=d.m;a.material.color.setScalar(1.45);b.material.color.setScalar(.66)});

function buildScene(){
 const J=W.j,b=W.bin;W.grids=J.grids;W.pr=new Uint8Array(b,J.probes,J.np*18).slice();const so=new Float32Array(b,J.solids,J.ns*6);for(let i=0;i<J.ns;i++)solids.push([...so.subarray(i*6,i*6+6)]);conv.push(...J.conv);lifts.push(...J.lifts);U.uEM.value=J.EM*DIM;
 for(const e of J.mesh)e.z=='dyn'?dynE[e.m]=e:place(e,b);
 const D=o=>{root.add(o);return o};
 /* water */
 const wm=(flow,deep,clear)=>new T.ShaderMaterial({vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:SH.water,uniforms:{...U,tWater:{value:TXR.water},uFlow:{value:new T.Vector2(...flow)},uDeep:{value:V3(...deep)},uClear:{value:clear}},transparent:true,depthWrite:false});
 const cw=wm([0,.5],[.012,.07,.17],.4),rw=wm([0,.42],[.01,.045,.06],.62),pw=wm([.05,.05],[.02,.16,.18],.26),sw=wm([-.3,.05],[.02,.13,.15],.6);const flat=(z,m,x0,z0,x1,z1,y=-.3)=>{const q=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),m);q.rotation.x=-HP;q.position.set((x0+x1)/2,y,(z0+z1)/2);q.renderOrder=10;G[z].add(q);waters.push(q)};
 for(const r of[[-2.2,-60,2.2,-6],[-4.6,-6,4.6,6],[-2.2,6,2.2,40],[2.2,36,13.2,40],[9.2,40,13.2,60]])flat('con',cw,...r);flat('river',rw,9.2,60,13.2,70);flat('river',rw,4,70,19,94);flat('river',rw,4,94,8,104);flat('river',rw,13,94,19,104);flat('river',rw,4,104,19,125.3);flat('water',pw,-52,-20,-30,6,-.16);flat('beach',sw,49.5,18,65.8,54,5.86);
 /* you, seen when you look down */
 you=L_.rig('hoodie_sk',dynMat({pal:[SK[0],0xc45a4a,0x3f5f8a,0x3a2418,0xf6f2ea,0xffd45e,0x9aa0a0,0]}));D(you);{const c=new T.Mesh(new T.SphereGeometry(1,20,8));const g=c.geometry,n=g.attributes.position.count;g.setAttribute('pid',new T.BufferAttribute(new Uint8Array(n).fill(1),1));c.scale.set(.14,.03,.105);c.position.set(0,.03,-.005);const m2=dynMat({pal:[SK[0],0x3f5f8a]});c.material=m2;you.cap=c;you.b[0].add(c)}/* your face, for mirrors: eyes, brows, mouth */{const P=[],N=[],C=[],I=[],e=(x,y,z,a,b,c,id,rz=0)=>{const g=new T.SphereGeometry(1,14,9),o=P.length/3;g.scale(a,b,c);g.rotateZ(rz);g.rotateY(x*5.5);g.translate(x,y,z);g.computeVertexNormals();P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)C.push(id);for(const i of g.index.array)I.push(i+o)};for(const s of[-1,1]){e(s*.031,.1015,.0885,.0142,.0074,.0085,0);e(s*.0305,.1012,.0955,.0062,.0066,.0032,1);e(s*.0312,.1085,.0925,.0158,.0022,.0065,1,-s*.1);e(s*.031,.1245,.0975,.0185,.0032,.006,2,-s*.02)}e(0,.0475,.1035,.0205,.0058,.006,3);e(0,.0425,.1025,.0165,.0052,.006,3);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('pid',new T.BufferAttribute(new Uint8Array(C),1));g.setIndex(I);const f=new T.Mesh(g,dynMat({pal:[0xf2ece4,0x1c1210,0x2a1a12,0xb8625a]}));f.visible=false;f.frustumCulled=false;you.face=f;f.position.set(0,.05,.012);you.b[2].add(f)}
 /* mannequins */
 for(const b of[0,1])MP.forEach((p,k)=>mGeo(b,k));
 J.spots.mann.forEach((p,i)=>{const b=i%2,k=i%NP,m=new T.Mesh(mg[b][k],dynMat({pal:[0xb9ab98,[0x8a4a48,0x4a6a6a,0x8a7a4a][i%3],0,0,0,0x3a3632]}));G.dept.add(m);mann.push({x:p[0],y:p[1],z:p[2],hx:p[0],hz:p[2],r:p[4],b,k,m,zn:'dept',t:0,seen:0,n:0})});
 /* the ones in the two open stores wear the clothes */
 J.spots.mann2.forEach((p,i)=>{const b=p[3],k=[0,1,3,4,7,2][i%6],w=MWEAR[p[5]],m=new T.Mesh(mGeo(b,k),dynMat({pal:[w[0],w[1][i%w[1].length],w[2][(i*2+b)%w[2].length],w[0],b<2?w[0]:0x2a221e,b<2?0x3a3632:w[2][(i*2+b)%w[2].length],0x3a3632,0]}));G[p[5]].add(m);mann.push({x:p[0],y:p[1],z:p[2],hx:p[0],hz:p[2],r:p[4],b,k,m,zn:p[5],t:0,seen:0,n:0})});for(const k in J.spots.anch){const a=J.spots.anch[k],w=a.well,e=a.way;MAV[k]=(x,z)=>x>w[0]&&x<w[2]&&z>w[1]&&z<w[3]||x>e[0]&&x<e[2]&&z>e[1]&&z<e[3];const q=a.gate;dbox[k]=new T.Box3(V3(q[0],-.1,q[1]),V3(q[2],4.3,q[3]))}poseMann();
 /* swans */
 boatC=new T.CatmullRomCurve3([[0,-58.6],[0,-40],[0,-10],[2.9,-4.6],[3.15,0],[2.9,4.6],[0,10],[0,30],[.5,36.6],[2.6,38.1],[7,38.1],[10.4,38.9],[11.2,42],[11.2,68],[12,76],[15.6,88],[16,99],[15.4,108],[11.4,117],[11,127.5]].map(p=>V3(p[0],-.3,p[1])),false,'centripetal');boatC.arcLengthDivisions=600;boatL=boatC.getLength();for(let i=0;i<6;i++){const g=thing('swan');D(g);ride.push({g,u:(i+.42)/6})}
 /* moving stairs */
 J.spots.esc.forEach(([x,z0,d,v=1,zn='con'])=>{const m=thing('step',0,27);G[zn].add(m);steps.push({m,x,z0,d,v,zn})});
 /* trains */
 /* wheel on the beach */
 wheel=new T.Group();wheel.add(thing('wheel'));const st=thing('stand');const wg=new T.Group();wg.add(wheel,st);for(let i=0;i<12;i++){const c=thing('cabin',dynMat());c.material.vertexColors=false;c.userData.c=[0xd9583f,0x2f9a90,0xe8b04a][i%3];wg.add(c);cabins.push(c)}wg.position.set(57,12,48.4);wg.rotation.y=-.5;G.beach.add(wg);

 auto=thing('auto');auto.position.set(...J.spots.auto);auto.rotation.y=2.5;G.con.add(auto);
 /* lilies, koi, floating lanterns */
 const spread=(n,list,z)=>{const m=thing(n,0,list.length),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();list.forEach((p,i)=>m.setMatrixAt(i,M.compose(V3(p[0],p[1],p[2]),q.setFromEuler(e.set(0,p[3],0)),V3(p[4]||1,p[4]||1,p[4]||1))));G[z].add(m);return m};
 const l1=[],l2=[];for(let i=0;i<30;i++){const z=-57+i*3.1,s=i%2?1:-1;if(z>34||Math.abs(z)<7)continue;l1.push([s*(1.6+R()*.2),-.285,z,R()*6,.8+R()*.4])}for(let i=0;i<34;i++)l2.push([(i%2?4.7:18.1)+(R()-.5)*.5,-.285,72+R()*50,R()*6,.9+R()*.6]);const s1=spread('lily',l1,'con'),s2=spread('lily',l2,'river');shine(s1.material,1,0,20,'con');shine(s2.material,5,0,90,'river');
 koi=thing('koi',0,26);koi.d=[...Array(26)].map((_,i)=>({z:-50+R()*84,x:(R()-.5)*2.6,v:(R()<.5?-1:1)*(.25+R()*.45),p:R()*9,s:.8+R()*.9}));G.con.add(koi);
 for(let i=0;i<14;i++){const m=thing('boatlamp');G.river.add(m);drift.push({m,x:5.4+(i*5.3)%12.6,z:71+i*3.7,p:R()*9})}shine(drift[0].m.material,11,0,90,'river');
 /* failing ceiling lights: the lens of each one, brighter where the tubes sit behind it */
 J.spots.tubes.forEach(l=>{const u={value:1},m=new T.InstancedMesh(new T.PlaneGeometry(1.12,.51).rotateX(HP),new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'precision highp float;varying vec2 v;uniform float f;void main(){float b=.72+.5*(exp(-pow((v.y-.27)*9.,2.))+exp(-pow((v.y-.73)*9.,2.)));gl_FragColor=vec4(vec3(.93,1.,.92)*(.05+f*f*1.9*b),1.);}',uniforms:{f:u},side:T.DoubleSide}),Math.max(1,l.length)),M=new T.Matrix4();l.forEach((p,k)=>m.setMatrixAt(k,M.makeTranslation(p[0],p[1],p[2])));m.count=l.length;m.frustumCulled=false;G.dept.add(m);tubesM.push(u)});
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
 jets=pts(260,0xffffff,.075,.85,'con');jets.material.blending=T.NormalBlending;flies=pts(80,0xffe08a,.085,.95,'river',3);dust=pts(420,0xe8e0cc,.03,.5,'dept');const motes=pts(380,0xffd9a8,.03,.55,'con');for(const[m,b]of[[flies,[-3.5,.5,64,40,4,124]],[dust,[-24,.3,-98,24,9,-61]],[motes,[-9,.4,-50,9,15,56]]]){m.base=[];for(let i=0;i<m.geometry.attributes.position.count;i++)m.base.push([b[0]+R()*(b[3]-b[0]),b[1]+R()*(b[4]-b[1]),b[2]+R()*(b[5]-b[2]),R()*9])}motesM=motes;
 /* sun through the glass roof */
 const bm=new T.ShaderMaterial({vertexShader:'varying vec2 v;varying vec3 w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'precision highp float;varying vec2 v;varying vec3 w;uniform vec3 uCam;uniform float k;void main(){float a=sin(v.x*3.14159);a*=a*smoothstep(0.,.25,v.y)*smoothstep(1.,.86,v.y)*smoothstep(1.,7.,distance(uCam,w))*.05*k;gl_FragColor=vec4(vec3(1.,.72,.42)*a,1.);}',uniforms:{uCam:U.uCam,k:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
 /* mirror ball */
 ball=new T.Mesh(new T.IcosahedronGeometry(.8,3),dynMat({pal:[0xffffff]}));{const p=ball.geometry.attributes.position,n=[],id=[];for(let i=0;i<p.count;i+=3){const c=V3(0,0,0);for(let k=0;k<3;k++)c.add(V3(p.getX(i+k),p.getY(i+k),p.getZ(i+k)));c.normalize();c.x+=(R()-.5)*.12;c.y+=(R()-.5)*.12;c.normalize();for(let k=0;k<3;k++){n.push(c.x,c.y,c.z);id.push(6)}}ball.geometry.setAttribute('normal',new T.Float32BufferAttribute(n,3));ball.geometry.setAttribute('pid',new T.Float32BufferAttribute(id,1));ball.material.uniforms.uPal.value[6].set(.95,.95,1);ball.material.defines.BALL=1;ball.material.fragmentShader=ball.material.fragmentShader.replace('if(me>.3&&me<.7)','ro=.05;me=1.;if(false)')}ball.position.set(0,12.4,38);ball.scale.setScalar(1.35);G.con.add(ball);const rd=new T.Mesh(new T.CylinderGeometry(.02,.02,3.6,5),new T.MeshBasicMaterial({color:0x333333}));rd.position.set(0,15.2,38);G.con.add(rd);
 /* the shadow at the edge of your eye */
 const bs=ctex(64,64,g=>{const d=g.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'rgb(70,66,64)');d.addColorStop(.5,'rgb(150,146,142)');d.addColorStop(1,'#fff');fill(g,d,64,64)});bs.colorSpace=T.NoColorSpace;shadowM=new T.MeshBasicMaterial({map:bs,blending:T.MultiplyBlending,transparent:true,depthWrite:false});shadowG=new T.PlaneGeometry(1,1).rotateX(-HP);shade=shadeRig();D(shade);for(const m of mann){const q=new T.Mesh(shadowG,shadowM);q.position.y=.014;q.scale.set(.78,1,.62);q.renderOrder=1;m.m.add(q)}
 /* the film */
 rtFilm=new T.WebGLRenderTarget(512,224,{type:T.HalfFloatType});screenM=new T.Mesh(new T.PlaneGeometry(27.4,12.2),new T.MeshBasicMaterial({map:rtFilm.texture,color:new T.Color(1.6,1.5,1.4)}));screenM.position.set(37.8,13.2,-9);screenM.rotation.y=HP;G.cine.add(screenM);
 /* food stands */
 designs();J.spots.stalls.forEach(([x,z1,z2,ry,i])=>{const f=(w,h,z,y,X)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0xffffff}));m.position.set(X,y,z);m.rotation.y=ry;G.food.add(m);return m};stalls.push([f(9.6,1.17,z1,4.63,x),f(10.6,1.75,z2,3.15,x-.2),i])});setStalls(0);
}
let motesM;
/* ---------- collision ---------- */
const H=new Map(),CS=4,hk=(i,j)=>i*1000+j;
function hash(){for(const b of solids)for(let i=Math.floor(b[0]/CS);i<=Math.floor(b[3]/CS);i++)for(let j=Math.floor(b[2]/CS);j<=Math.floor(b[5]/CS);j++){const k=hk(i,j);H.has(k)?H.get(k).push(b):H.set(k,[b])}}
const near=function*(x,z,r){const s=new Set();for(const i of new Set([Math.floor((x-r)/CS),Math.floor((x+r)/CS)]))for(const j of new Set([Math.floor((z-r)/CS),Math.floor((z+r)/CS)])){for(const b of H.get(hk(i,j))||[])if(!s.has(b)&&b[0]<x+r&&b[3]>x-r&&b[2]<z+r&&b[5]>z-r){s.add(b);yield b}}};
const WX={};function wloc(x,z){const w=W.j.spots.wind,p=w.pts,n=p.length/3;let b=1e9,bi=0;for(let i=0;i<n;i++){const dz=p[i*3+1]-z,dx=p[i*3]-x;if(dz>13||dz<-13||dx>13||dx<-13)continue;const d=dx*dx+dz*dz;if(d<b){b=d;bi=i}}const a=p[bi*3+2];WX.s=bi*.5;WX.u=b>400?99:(x-p[bi*3])*Math.cos(a)-(z-p[bi*3+1])*Math.sin(a);return WX}
const wmods=[];function wblock(x,z,y,r){if(!wmods.length)for(const m of W.j.spots.wind.mods)wmods.push(m);const w=wloc(x,z),t=Math.max(0,Math.min(1,(w.s-2)/11)),h=3.86+1.62*t*t*(3-2*t);let ok=Math.abs(w.u)<h-r;for(const m of wmods){const dx=x-m[2],dz=z-m[3];if(dx*dx+dz*dz>150)continue;const px=14+m[0]*dx+m[1]*dz,pz=m[4]-m[1]*dx+m[0]*dz;if(m[5]&&px>12.6&&px<21.95-r&&Math.abs(pz)<5.48-r)ok=true;else if(px>25||px<7)continue;for(const b of m[6])if(b[4]>y+.56&&b[1]<y+1.72&&b[0]<px+r&&b[3]>px-r&&b[2]<pz+r&&b[5]>pz-r)return true}return!ok}
const blocked=(x,z,y,r=.35)=>{if(y<5&&!inA(x,z)&&(z>60.1&&x<-4.9||x<-26.1&&(z<-30.5||z>54.5||x<-66.5))&&wblock(x,z,y,r))return true;for(const b of near(x,z,r))if(b[4]>y+.56&&b[1]<y+1.72)return true;return false};
const floorAt=(x,z,y)=>{let f=-99;for(const b of near(x,z,.2))if(b[4]<=y+.56&&b[4]>f)f=b[4];return f};
const los=(ax,ay,az,bx,by,bz)=>{const n=Math.ceil(Math.hypot(bx-ax,bz-az)/.5);for(let i=1;i<n;i++){const t=i/n,x=ax+(bx-ax)*t,y=ay+(by-ay)*t,z=az+(bz-az)*t;for(const b of near(x,z,.02))if(b[1]<y&&b[4]>y&&b[5]-b[2]+b[3]-b[0]>1.2)return false}return true};

/* ---------- state ---------- */
let S=null,mode='title',eye=1.62,busy=0,zoneNow='',msgT=0;
const K={},stick={x:0,y:0,id:null},look={id:null};
const fresh=()=>({x:-2.6,y:0,z:53,yaw:-.06,pitch:0,vy:0,hx:0,hz:0,sk:true,ride:-1,loop:0,t:0,seen:['con']});
function hud(){$('sk').classList.toggle('on',S.sk);$('sk').setAttribute('aria-pressed',S.sk);}
let lean=0,stride=0;
function warp(z,m){if(busy)return;busy=1;$('fade').style.opacity=1;setTimeout(()=>{const p=Z[z].sp;S.x=p[0];S.y=p[1];S.z=p[2];S.yaw=p[3];S.pitch=0;S.vy=S.hx=S.hz=0;S.ride=-1;if(S.loop){S.loop=0;setStalls(0)}$('fade').style.opacity=0;busy=0;},380)}
const away=()=>{const l=ZK.filter(z=>z!=zoneNow);return l[R()*l.length|0]};
function begin(s){S=Object.assign({hx:0,hz:0,sk:true,ride:-1,loop:0},s);S.ride=-1;setStalls(S.loop);hud();zoneNow='';mode='play';show();}
function show(){$('title').classList.toggle('on',mode=='title');$('hud').classList.toggle('on',mode=='play');$('map').classList.toggle('on',mode=='map');if(mode!='play'){document.exitPointerLock&&document.pointerLockElement&&document.exitPointerLock();for(const k in K)K[k]=0;stick.x=stick.y=0}}
const fmt=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
/* ---------- map ---------- */
function drawMap(){const c=$('mc'),W=c.clientWidth,s=W/250,ph=218*s,h=ph+142*s+60,D=Math.min(devicePixelRatio||1,2);c.width=W*D;c.height=h*D;c.style.height=h+'px';const g=c.getContext('2d');g.scale(D,D);g.strokeStyle='#8fb3d655';for(let y=20;y<h;y+=22){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 const wob=(x,y,w,q)=>{g.beginPath();for(let k=0;k<2;k++){g.moveTo(x+R()*2,y+R()*2);g.lineTo(x+w+R()*3-1,y+R()*2);g.lineTo(x+w+R()*2,y+q+R()*3-1);g.lineTo(x+R()*3-1,y+q);g.lineTo(x,y)}g.stroke()};
 g.textAlign='center';for(const l of[0,1]){const oy=l*(ph+30)+26,X=z=>(z+110)*s,Y=x=>oy+(68-x)*s;g.fillStyle='#22335c';g.font='20px "Gochi Hand",cursive';g.textAlign='left';g.fillText(l?'Upstairs':'Downstairs',4,oy-6);g.textAlign='center';
  if(!l){const p=self.__wind.pts,sn=S.seen.includes('wind');g.lineJoin=g.lineCap='round';for(const[w,c]of sn?[[12.5,'#22335c'],[11,'#f3d28a']]:[[12,'#22335c22']]){g.lineWidth=w*s;g.strokeStyle=c;g.beginPath();for(let i=0;i<p.length;i+=6)g[i?'lineTo':'moveTo'](X(p[i+1]),Y(p[i]));g.lineTo(X(-42),Y(-14));g.stroke();for(const k of AK)if(S.seen.includes(k)){const b=Z[k].b;g.lineCap='butt';g.beginPath();k=='hollis'?(g.moveTo(X(92),Y(-30.2)),g.lineTo(X(b[1]),Y(-30.2))):(g.moveTo(X(3.7),Y(-102)),g.lineTo(X(3.7),Y(b[2])));g.stroke();g.lineCap='round'}}g.lineWidth=2}for(const k of ZK){const a=Z[k];if(k=='wind'||k!='con'&&a.l!=l)continue;const b=k=='con'?[-14,-60,14,60]:a.m||a.b,seen=S.seen.includes(k),x=X(b[1]),y=Y(b[2]),w=(b[3]-b[1])*s,q=(b[2]-b[0])*s;g.lineWidth=2;g.strokeStyle=seen?'#22335c':'#22335c44';if(seen){g.fillStyle=k=='con'?'#f0b04a33':'#ff6f5944';g.fillRect(x,y,w,q)}wob(x,y,w,q);if(k=='con'&&!l){g.strokeStyle='#2f9aa6';g.lineWidth=5*s;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(X(-68),Y(0));g.lineTo(X(38),Y(0));g.lineTo(X(38),Y(11));g.lineTo(X(98),Y(11));g.stroke();g.strokeStyle='#22335c'}if(k=='food'&&seen){g.lineWidth=2;for(const d of[0,5,10])g.fillRect(x+w*.3+d*s,y-7*s+d*0,2*s,2*s)}
   if(k!='con'&&k!='dept'&&k!='river'&&!AK.includes(k)){const cz=k=='food'||k=='cine'||k=='water'?-6:30,t=b[0]>0;wob(X(cz)-5*s,t?Y(26):Y(-14),10*s,12*s)}
   g.fillStyle=seen?'#22335c':'#22335c88';g.font=(W<500?14:18)+'px "Gochi Hand",cursive';const lab=seen?a.n.replace(/^(The endless|The|Your|Indoor) /,''):'?';const ws=lab.length*6>w?lab.split(' '):[lab];ws.forEach((t,i)=>g.fillText(t,x+w/2,y+q/2+(k=='con'&&!l?-7*s:6)+(i-(ws.length-1)/2)*17))}
  if((S.y>4&&!AK.includes(zoneNow)&&zoneNow!='dept'&&zoneNow!='water')==!!l){g.fillStyle='#d8261c';g.beginPath();const mx=Math.max(-146,Math.min(66,S.x)),mz=Math.max(-102,Math.min(136,S.z));g.arc(X(mz),Y(mx),6,0,7);g.fill();g.fillText('me',X(mz),Y(mx)-9)}}
}
const openMap=()=>{if(mode=='play'){mode='map';show();drawMap()}else if(mode=='map'){mode='play';show()}};

/* ---------- input ---------- */
const lock=()=>{try{const p=canvas.requestPointerLock&&canvas.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}};
const turn=(dx,dy,k)=>{S.yaw-=dx*k;S.pitch=Math.max(-1.35,Math.min(1.35,S.pitch-dy*k))};
canvas.addEventListener('pointerdown',e=>{if(mode!='play')return;if(e.pointerType=='mouse'){if(document.pointerLockElement!=canvas)lock();look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY;return}
 document.body.classList.add('touch');try{canvas.setPointerCapture(e.pointerId)}catch(_){}
 if(e.clientX<innerWidth*.45&&stick.id===null){stick.id=e.pointerId;stick.ox=e.clientX;stick.oy=e.clientY;const s=$('stick').style;s.left=e.clientX-58+'px';s.top=e.clientY-58+'px';s.bottom='auto'}else if(look.id===null){look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY}});
canvas.addEventListener('pointermove',e=>{if(mode!='play')return;if(e.pointerId===stick.id){let x=(e.clientX-stick.ox)/46,y=(e.clientY-stick.oy)/46,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}stick.x=x;stick.y=y;$('stick').firstChild.style.transform=`translate(${x*36}px,${y*36}px)`}
 else if(document.pointerLockElement==canvas)turn(Math.max(-150,Math.min(150,e.movementX)),Math.max(-150,Math.min(150,e.movementY)),.0023);
 else if(e.pointerId===look.id){turn(e.clientX-look.x,e.clientY-look.y,e.pointerType=='mouse'?.004:.0062);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{if(e.pointerId===stick.id){stick.id=null;stick.x=stick.y=0;$('stick').firstChild.style.transform='';const s=$('stick').style;s.left=s.top=s.bottom=''}if(e.pointerId===look.id)look.id=null};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.code=='KeyM'||e.code=='Escape'&&mode=='map'){openMap();return}K[e.code]=1;if(mode=='play'&&!e.repeat){if(e.code=='KeyR')skates();if(e.code=='KeyE')act()}if(mode=='play'&&/Space|Arrow/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>K[e.code]=0);addEventListener('blur',()=>{for(const k in K)K[k]=0});
$('jump').onpointerdown=e=>{e.preventDefault();K.tj=1};$('jump').onpointerup=$('jump').onpointercancel=$('jump').onpointerleave=()=>K.tj=0;
const skates=()=>{S.sk=!S.sk;hud();};$('sk').onclick=skates;$('act').onclick=()=>act();
$('run').onclick=()=>$('run').classList.toggle('on');
$('bmap').onclick=e=>{e.currentTarget.blur();openMap()};$('mclose').onclick=openMap;
$('bmenu').onclick=e=>{e.currentTarget.blur();mode='title';$('intro').textContent='The mall will wait for you. It always does.';$('play').textContent='Keep dreaming';$('wander').textContent='Start over';$('wander').style.display='';show()};
let paused=()=>S&&$('play').textContent=='Keep dreaming';
$('play').onclick=()=>{if(paused()){mode='play';show()}else begin(fresh(false));reset();if(!document.body.classList.contains('touch'))lock()};
$('wander').onclick=()=>{if(paused()){S=null;reset();return}};
function reset(){$('play').textContent='Fall asleep';$('wander').style.display='none';$('intro').textContent="You fell asleep and you're here again. Your skates are already on. The mall goes around in a circle, and there is no way out."}


const waxed=(x,z,y)=>{const a=Math.abs(x);return a<2.1&&z>-73.5&&y<3||a<12.1&&(z<-70.5&&z>-73.5||z<-91.5&&z>-94.5)||a>9.1&&a<12.1&&z<-70.5&&z>-94.5||x<-12&&z<-80.5&&z>-83.1||y<3&&x>12&&(z<-62.3&&z>-80.7||z<-82.9)};
const zoneOf=()=>{for(const k of ZK){if(k=='con')continue;if(k=='wind'){if(S.y<5.6&&inW(S.x,S.z))return k;continue}const a=Z[k],b=a.b;if(S.x>b[0]&&S.x<b[2]&&S.z>b[1]&&S.z<b[3]&&(k=='dept'||k=='water'||AK.includes(k)||(S.y>=5?1:0)==a.l))return k}return'con'};
function step(dt){
 S.t+=dt;let f=(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-stick.y,r=(K.KeyD?1:0)-(K.KeyA?1:0)+stick.x;if(K.ArrowLeft)S.yaw+=1.9*dt;if(K.ArrowRight)S.yaw-=1.9*dt;const l=Math.hypot(f,r);if(l>1){f/=l;r/=l}
 const sn=Math.sin(S.yaw),cs=Math.cos(S.yaw);
 if(S.ride>=0){const b=ride[S.ride],g=b.g.position,q=b.g.rotation.y;S.x=g.x-Math.sin(q)*.5;S.z=g.z-Math.cos(q)*.5;S.y=-.44+g.y+.3;S.vy=S.hx=S.hz=0;lean*=.9;if(K.Space||K.tj)act();else if(b.u>.965)warp(away())}
 else{
 const canal=S.y<-.2&&(zoneNow=='con'||zoneNow=='dept'||zoneNow=='river'),wet=canal||(zoneNow=='water'&&S.y<-.3&&S.x>-52&&S.x<-30)||(zoneNow=='beach'&&S.x>50&&S.y<5.8),low=false,shop=zoneNow=='dept',
  rough=zoneNow=='hotel'||zoneNow=='cine'||zoneNow=='beach'&&S.y<6.1||zoneNow=='river'&&(S.x<-4||S.x>27||S.x>8&&S.x<13&&S.z>94&&S.z<104),glide=S.sk&&!wet&&!rough&&!(shop&&!waxed(S.x,S.z,S.y)),fast=K.ShiftLeft||K.ShiftRight||$('run').classList.contains('on');
 const vm=(glide?(fast?12:8.4):(fast?7.4:4.5))*(wet?.55:1),wx=(-sn*f+cs*r)*vm,wz=(-cs*f-sn*r)*vm,push=l>.06;
 let kk=glide?(push?(wx*S.hx+wz*S.hz<0?3.6:1.8):.45):13;if(!S.on)kk*=glide?.3:.5;const kf=1-Math.exp(-dt*kk),ax=(wx-S.hx)*kf,az=(wz-S.hz)*kf;S.hx+=ax;S.hz+=az;
 const spd=Math.hypot(S.hx,S.hz),side=(S.hx*cs-S.hz*sn)/9;lean+=((glide&&!calm?-side*.09-r*.03*Math.min(1,spd/6):0)-lean)*Math.min(1,dt*5);if(glide&&push&&S.on)stride+=dt*(3.2+spd*.22);
 let vx=S.hx,vz=S.hz;
 for(const c of conv)if(S.x>c[0]&&S.x<c[1]&&S.z>c[2]&&S.z<c[3]&&S.y>(c[6]===undefined?-.2:c[6])&&S.y<(c[7]===undefined?8.1:c[7])){vx+=c[4];vz+=c[5]}
 const n=Math.ceil(Math.hypot(vx,vz)*dt/.2)||1;for(let i=0;i<n;i++){const nx=S.x+vx*dt/n;if(!blocked(nx,S.z,S.y))S.x=nx;else{S.hx*=-.15;vx=0}const nz=S.z+vz*dt/n;if(!blocked(S.x,nz,S.y))S.z=nz;else{S.hz*=-.15;vz=0}const g=floorAt(S.x,S.z,S.y);if(S.vy<=0&&g>S.y)S.y=g}
 for(const m of mann)if(Math.abs(m.y-S.y)<1.2)mBump(m);
 const g=floorAt(S.x,S.z,S.y),on=S.on=S.y-g<.06;if(on&&S.vy<=0){S.vy=0;S.y=g;if(K.Space||K.tj)S.vy=low?6.2:5.8}
 else if(S.vy<=0&&S.y-g<.3&&!low){S.y=g}else{S.vy-=(low?4.6:14)*dt;let ny=S.y+S.vy*dt;if(S.vy>0){for(const b of near(S.x,S.z,.3))if(b[1]>=S.y+1.6&&b[1]<ny+1.75){ny=S.y;S.vy=0;break}}S.y=Math.max(g,ny);if(S.y<=g)S.vy=0}
 if(zoneNow=='food'&&S.x>70){S.x-=24;S.loop++;setStalls(S.loop)}
 }
 const nb=S.ride>=0?-2:nearBoat(),al=S.ride>=0?'Hop off':nb>=0?'Ride the swan':'',tc=document.body.classList.contains('touch');if(al!=act.l){act.l=al;$('act').textContent=al&&!tc?'E: '+al.toLowerCase():al;$('act').classList.toggle('on',!!al)}
 if(S.y<-20)warp('con');
 eye+=(S.y+1.62-eye)*Math.min(1,dt*14);if(Math.abs(eye-S.y-1.62)>3)eye=S.y+1.62;
 const z=zoneOf();if(z!=zoneNow){zoneNow=z;if(!S.seen.includes(z))S.seen.push(z);if(z!='food'&&S.loop){S.loop=0;setStalls(0)}}
 /* places that move you */
 if(!busy){for(const e of lifts)if(S.x>Math.min(e[0],e[1])&&S.x<Math.max(e[0],e[1])&&S.z>e[3]&&S.z<e[4]&&Math.abs(S.y-e[2])<1)warp(away());
}

}
/* skates, swans, failing lights */
const bump=(x,z,r)=>{const dx=S.x-x,dz=S.z-z,d=Math.hypot(dx,dz);if(d<r&&d>.01){const nx=x+dx/d*r,nz=z+dz/d*r;if(!blocked(nx,nz,S.y)){S.x=nx;S.z=nz}}};
const nearBoat=()=>{let b=-1,m=3.5;ride.forEach((o,i)=>{const p=o.g.position,d=Math.hypot(p.x-S.x,p.z-S.z);if(d<m&&Math.abs(S.y)<1.8&&o.u<.94&&o.u>.06){m=d;b=i}});return b};
function act(){if(busy||mode!='play')return;if(S.ride>=0){S.ride=-1;S.y=.15;S.vy=5.9;{let a=S.yaw;for(let i=0;i<17;i++){const t=S.yaw+(i%2?1:-1)*Math.ceil(i/2)*.393,x=S.x-Math.sin(t)*3.6,z=S.z-Math.cos(t)*3.6;if(floorAt(x,z,.3)>-.1&&!blocked(x,z,.2)){a=t;break}}S.hx=-Math.sin(a)*4.6;S.hz=-Math.cos(a)*4.6}S.on=false;K.tj=0;K.Space=0}else{const b=nearBoat();if(b>=0){S.ride=b;S.yaw=ride[b].g.rotation.y+Math.PI;S.pitch=-.03;}}}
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
/* ---------- moving the world along ---------- */
const fr_=new T.Frustum(),vp=new T.Matrix4(),_m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_s=V3(1,1,1),_p=V3(0,0,0);
function world(dt){const D=G.dept.visible;if(D||G.wind.visible)lights(dt);
 for(const b of ride){b.u=(b.u+dt*2.7/boatL)%1;const p=boatC.getPointAt(b.u),t=boatC.getTangentAt(b.u);b.g.position.set(p.x,-.36+(calm?0:Math.sin(tt*1.6+b.u*40)*.02),p.z);b.g.rotation.set(calm?0:Math.sin(tt*1.2+b.u*30)*.012,Math.atan2(t.x,t.z),calm?0:Math.sin(tt*1.4+b.u*20)*.02);b.g.visible=Math.hypot(p.x-cam.position.x,p.z-cam.position.z)<75;if(b.g.visible)shine(b.g.material,p.x,.4,p.z)}
 fallM.map.offset.y=tt*.8;for(const l of drift){l.z+=dt*.5;if(l.z>123)l.z=71;l.m.visible=!(l.x>7.4&&l.x<13.6&&l.z>93.2&&l.z<104.8);l.m.position.set(l.x+Math.sin(tt*.3+l.p)*.3,-.3+Math.sin(tt*1.4+l.p)*.015,l.z);l.m.rotation.y=tt*.1+l.p}
 if(G.con.visible){ball.rotation.y=tt*.35;if(!calm)auto.rotation.y=2.5+tt*.09;shine(auto.material,auto.position.x,1.2,auto.position.z,'con');shine(ball.material,0,9,38,'con');const p=jets.geometry.attributes.position;for(let i=0;i<p.count;i++){const k=i%22/22*6.283+(i>>5),u=(tt*.62+i*.371)%1;if(i%3){const j=i%8,a=j*Math.PI/4+.39,w=((i*7)%13/13-.5)*.22;p.setXYZ(i,Math.cos(a)*(3.1-1.0*u)+w*u,-.24+3.2*u-3.4*u*u,Math.sin(a)*(3.6-1.2*u)+((i*5)%11/11-.5)*.22*u)}else{const w=.4+1.3*u;p.setXYZ(i,Math.cos(k)*u*w,5.3+3.0*u-9.6*u*u,Math.sin(k)*u*w)}}p.needsUpdate=true;
  koi.d.forEach((k,i)=>{k.z+=k.v*dt;if(k.z>34)k.z=-56;if(k.z<-58)k.z=33;const w=Math.sin(tt*5*Math.abs(k.v)*3+k.p)*.18,b=Math.abs(k.z)<6.5?1.9:0;_m.compose(_p.set(k.x+Math.sin(tt*.3+k.p)*.5+(b?Math.sign(k.x||1)*b:0),-.62+Math.sin(tt*.4+k.p)*.1,k.z),_q.setFromEuler(_e.set(0,(k.v>0?0:Math.PI)+w,0)),_s.setScalar(k.s*1.4));koi.setMatrixAt(i,_m)});_s.setScalar(1);koi.instanceMatrix.needsUpdate=true;shine(koi.material,0,0,cam.position.z,'con')}
 for(const s of steps)if(G[s.zn].visible){for(let i=0;i<27;i++){let u=((i+(calm?0:s.v>0?tt*3.2:2700-tt*3.2%27))%27)-1.2,t=Math.max(0,Math.min(24,u)),y=t*.25;_m.compose(_p.set(s.x,Math.max(.01,y+(u<1?0:0)),s.z0+s.d*(u*.5+.25)),_q.setFromEuler(_e.set(0,s.d>0?Math.PI:0,0)),_s);s.m.setMatrixAt(i,_m)}s.m.instanceMatrix.needsUpdate=true;shine(s.m.material,s.x,3,s.z0+s.d*6,s.zn)}
 for(const[m,on]of[[flies,G.river.visible],[dust,D],[motesM,G.con.visible]])if(on){const p=m.geometry.attributes.position;m.base.forEach((b,i)=>p.setXYZ(i,b[0]+Math.sin(tt*.4+b[3])*.9,b[1]+Math.sin(tt*.27+b[3]*2)*.5,b[2]+Math.cos(tt*.33+b[3])*.9));p.needsUpdate=true}}
/* which places can be seen: look through each doorway */
const DOOR={food:[1,-12,0,0],water:[-1,-12,0,0],cine:[1,-12,0,6],school:[1,24,36,0],beach:[1,24,36,6],hotel:[-1,24,36,6]},dbox={};for(const k in DOOR){const[s,a,b,y]=DOOR[k];dbox[k]=new T.Box3(V3(Math.min(14*s,26*s),y,a),V3(Math.max(14*s,26*s),y+5,b))}dbox.dept=new T.Box3(V3(-8,-1,-61),V3(8,5,-59));dbox.river=new T.Box3(V3(7.6,-1,59),V3(13.6,3.9,61));dbox.wind=new T.Box3(V3(-13.4,0,59),V3(-5.8,4.7,61));dbox.wind2=new T.Box3(V3(-26,0,-48),V3(-14,5,-36));/* the loop meets the hall in two places */
const slit=(p,a,b,k)=>{const lo=p+(a-p)*k,hi=p+(b-p)*k;return Math.max(lo,a)<Math.min(hi,b)};
function seeZones(P){cam.updateMatrixWorld();fr_.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const live=zoneNow;for(const z of ZK){let on=z==live;if(!on&&live!='con')on=z=='con'&&(live=='wind'?P.z>58&&P.x>-34&&P.z<92||P.x>-58&&P.z<-30&&P.z>-66:!AK.includes(live)&&(P.distanceTo(dbox[live].getCenter(_p))<9||fr_.intersectsBox(dbox[live])));else if(!on&&!AK.includes(z)){const d=DOOR[z];on=fr_.intersectsBox(dbox[z]);if(z=='wind'){if(P.x<-13.9)on=on||P.z<-35&&P.z>-49;else if(!on&&fr_.intersectsBox(dbox.wind2)){const k=(14+P.x)/(26+P.x);on=slit(P.z,-48,-36,k)&&slit(P.y,0,5,k)}if(on){G[z].visible=true;continue}}if(d){const x=P.x*d[0];if(x>13.9){on=P.z>d[1]-1&&P.z<d[2]+1&&Math.abs(P.y-d[3]-2.5)<3.5}else if(on){const k=(14-x)/(26-x);on=slit(P.z,d[1],d[2],k)&&slit(P.y,d[3],d[3]+5,k)}}else if(Math.abs(P.z-dbox[z].min.z)<4)on=true}if(z=='wind'&&AK.includes(live))on=fr_.intersectsBox(dbox[live])||near_(P,live)<3;G[z].visible=on}
 for(const k of AK)G[k].visible=k==live||live=='wind'&&near_(P,k)<58&&fr_.intersectsBox(dbox[k])&&gateSeen(P,k)}
/* how far the way into one of the two open stores is, and whether it is turned towards you at all */
const near_=(P,k)=>dbox[k].distanceToPoint(P),gateSeen=(P,k)=>{const b=dbox[k];return k=='hollis'?P.z<b.max.z:P.x>b.min.x};
/* which stores can be looked into: the front must be in view, near enough, and not seen edge-on */
const shopOn=new Set(),sb_=new T.Box3();
function seeShops(P){shopOn.clear();if(!G.con.visible)return;const far=[17,25,46][Q.lvl];for(const[id,s,y,zc]of W.j.spots.shops){const inside=P.x*s>14&&Math.abs(P.z-zc)<6&&P.y>y&&P.y<y+6;if(inside){shopOn.add(id);continue}if(P.x*s>14)continue;const dx=14.3-P.x*s,dz=Math.max(0,Math.abs(P.z-zc)-5.4),d=Math.hypot(dx,dz,(y+1.8-P.y));if(d>far||11*dx/(d*d+20)<(Q.lvl>1?.05:.09))continue;sb_.min.set(Math.min(14*s,22*s),y,zc-5.6);sb_.max.set(Math.max(14*s,22*s),y+3.9,zc+5.6);if(fr_.intersectsBox(sb_))shopOn.add(id)}}
let last=0,fr=0,tt=0,slow=0,expo=1.1;
const LOOKS={con:['#3c332a',46,260,.8,[.95,1.02,1.27]],dept:['#2b2d2b',16,88,.64,[.95,1,1.14]],food:['#6e4a34',14,56,.92,[.84,1,1.45]],river:['#1c2338',26,170,1.25,[.98,1,1.06]],cine:['#160a14',14,80,1.1,[.95,1,1.15]],water:['#a9d8d6',22,130,.72,[1.04,1,.98]],hotel:['#4a2f1c',10,60,.92,[.9,1,1.4]],school:['#8f9a80',16,90,.8,[1.02,1,1.04]],beach:['#c98a6a',40,170,.6,[.96,1,1.2]],wind:['#1c1815',18,96,1.0,[.95,1.02,1.27]],hollis:['#3a2f24',18,90,.82,[.97,1,1.2]],weldon:['#2c3034',18,90,.78,[.97,1,1.1]]},wb=V3(1,1,1);for(const k in LOOKS){LOOKS[k][0]=new T.Color(LOOKS[k][0]);LOOKS[k][4]=V3(...LOOKS[k][4])}
for(const k in LOOKS)LOOKS[k][0].multiplyScalar(.6);
/* ---------- drawing ---------- */
const rts={};const fsq=new T.Mesh(new T.PlaneGeometry(2,2)),fsS=new T.Scene(),fsC=new T.Camera();fsq.frustumCulled=false;fsS.add(fsq);
const fsm=(f,u)=>new T.ShaderMaterial({vertexShader:SH.quad,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
const mDown=fsm(SH.down,{t:{value:null},px:{value:new T.Vector2()},first:{value:0}}),mUp=fsm(SH.up,{t:{value:null},b:{value:null},px:{value:new T.Vector2()},k:{value:.9}}),mComp=fsm(SH.comp,{t:{value:null},b:{value:null},ex:{value:1},bl:{value:.12},tm:{value:0},gr:{value:.022},asp:{value:1},wb:{value:wb}});
const quad=(m,rt)=>{fsq.material=m;ren.setRenderTarget(rt||null);ren.render(fsS,fsC)};
function size(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(Q.dpr);ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?86:74;const W2=Math.max(2,Math.floor(w*Q.dpr)),H2=Math.max(2,Math.floor(h*Q.dpr));for(const k in rts)rts[k].dispose&&rts[k].dispose();
 rts.main=new T.WebGLRenderTarget(W2,H2,{type:T.HalfFloatType,samples:Q.msaa,depthBuffer:true,generateMipmaps:false,minFilter:T.LinearFilter});rts.refl=new T.WebGLRenderTarget(Math.floor(W2*Q.rf),Math.floor(H2*Q.rf),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});for(let i=0;i<Q.lvl;i++)rts['mir'+i]=new T.WebGLRenderTarget(Math.floor(W2*(Q.lvl>1?.8:.6)),Math.floor(H2*(Q.lvl>1?.8:.6)),{type:T.HalfFloatType,minFilter:T.LinearFilter,generateMipmaps:false});rts.b=[];let a=W2>>1,b=H2>>1;for(let i=0;i<(Q.lvl?5:4);i++){rts['d'+i]=new T.WebGLRenderTarget(Math.max(2,a),Math.max(2,b),{type:T.HalfFloatType,depthBuffer:false});rts['u'+i]=new T.WebGLRenderTarget(Math.max(2,a),Math.max(2,b),{type:T.HalfFloatType,depthBuffer:false});a>>=1;b>>=1}delete rts.b;U.uRes.value.set(W2,H2);U.tRefl.value=rts.refl.texture;mComp.uniforms.asp.value=w/h}
addEventListener('resize',()=>{if(W&&W.ok)size()});
/* surroundings for shiny things, refreshed one side at a time as you move */
const cubes=[0,1].map(()=>new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})),cc=new T.CubeCamera(.15,90,cubes[0]);let cf=-1,ci=0,cz='',cp=V3(1e3,0,0);
function env(now){const P=cam.position;if(cf<0&&(cz!=zoneNow||P.distanceTo(cp)>9)){cf=0;cz=zoneNow;cp.copy(P);cc.position.copy(P);if(cz!='dept')cc.position.y+=.3;cc.updateMatrixWorld()}if(cf<0)return;const t=cubes[ci];do{if(cf==0){cc.coordinateSystem=ren.coordinateSystem;cc.updateCoordinateSystem&&cc.children.length==6&&cc.updateCoordinateSystem()}t.texture.generateMipmaps=cf==5;U.uPass.value=1;U.uRefl.value=0;U.uCam.value.copy(cc.position);shown(cc.position,1);ren.setRenderTarget(t,cf);ren.render(scene,cc.children[cf]);cf++}while(now&&cf<6);U.uPass.value=0;if(cf==6){cf=-1;U.tEnv.value=t.texture;ci^=1}}
function shown(P,mode){/* 0 full, 1 reflection or surroundings */for(const p of pieces){if(!G[p.z].visible)continue;if(p.z=='wind'){const d=Math.hypot(p.c.x-P.x,p.c.y-P.y,p.c.z-P.z)-p.r;p.m.visible=d<(p.sh?(mode?(Q.lvl>1?8:-1):[14,19,30][Q.lvl]):p.d?(mode?12:/neon|glow/.test(p.mt)?52:[14,20,30][Q.lvl]):mode?34:54);continue}if(p.up&&(p.up>0?P.y<3.4:P.y>7.2)){p.m.visible=false;continue}if(p.sh){p.m.visible=shopOn.has(p.sh)&&(!mode||Q.lvl>1&&Math.hypot(p.c.x-P.x,p.c.y-P.y,p.c.z-P.z)<16);continue}const d=Math.hypot(p.c.x-P.x,p.c.y-P.y,p.c.z-P.z)-p.r;p.m.visible=p.d?d<(mode?(Q.lvl>1?p.d*.36:p.mt=='neon'?20:-1):p.d*[.5,.66,1][Q.lvl]):d<scene.userData.far}}
const refP=new T.Plane(),cT=new T.Vector4(),q4=new T.Vector4(),pm=new T.Matrix4();
function mirrorPass(h){root.matrix.makeScale(1,-1,1);root.matrix.elements[13]=2*h;root.matrixWorldNeedsUpdate=true;scene.updateMatrixWorld(true);cam.updateMatrixWorld();pm.copy(cam.projectionMatrix);/* cut away everything above the mirror */refP.setFromNormalAndCoplanarPoint(V3(0,-1,0),_p.set(0,h+.02,0)).applyMatrix4(cam.matrixWorldInverse);cT.set(refP.normal.x,refP.normal.y,refP.normal.z,refP.constant);const e=cam.projectionMatrix.elements;q4.set((Math.sign(cT.x)+e[8])/e[0],(Math.sign(cT.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cT.multiplyScalar(2/cT.dot(q4));e[2]=cT.x;e[6]=cT.y;e[10]=cT.z+1;e[14]=cT.w;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 U.uPass.value=1;U.uMir.value=-1;U.uRefl.value=0;for(const w of waters)w.visible=false;const hid=[...puffs,...beams,koi,...ride.filter(b=>b.g.position.distanceTo(cam.position)>30).map(b=>b.g),...blobs.map(b=>b.m)].filter(o=>o.visible);hid.forEach(o=>o.visible=false);const yv=you.visible;you.visible=mode!='title'&&!!S;you.material.uniforms.uHide.value=0;shown(cam.position,1);you.cap.visible=!(you.face.visible=true);U.tRefl.value=null;ren.setRenderTarget(rts.refl);ren.render(scene,cam);U.tRefl.value=rts.refl.texture;hid.forEach(o=>o.visible=true);for(const w of waters)w.visible=true;you.visible=yv;you.cap.visible=!(you.face.visible=false);you.material.uniforms.uHide.value=1;U.uPass.value=0;U.uMir.value=1;cam.projectionMatrix.copy(pm);cam.projectionMatrixInverse.copy(pm).invert();root.matrix.identity();root.matrixWorldNeedsUpdate=true;scene.updateMatrixWorld(true)}
/* mirrors: the one or two that fill most of the view are drawn for real, the rest keep a soft reflection */
const mirs=[],mirG=new T.PlaneGeometry(1,1);
function mirInit(){for(const m of W.j.spots.mir||[])mirs.push({p:V3(m[0],m[1],m[2]),n:V3(m[3],0,m[4]),w:m[5],h:m[6],zn:m[7],a:0,s:0});for(let i=0;i<2;i++){const m=new T.Mesh(mirG,new T.ShaderMaterial({vertexShader:SH.mirV,fragmentShader:SH.mirF,uniforms:{...U,tMir:{value:null},uA:{value:0}},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));m.visible=false;m.renderOrder=6;m.matrixAutoUpdate=true;scene.add(m);mirM.push(m)}}
const mirM=[],mirOn=[null,null],mS2=new T.Sphere();
function mirPick(P,dt){const lim=[0,1,2][Q.lvl],cand=[];for(const m of mirs){m.s=0;if(!lim||!G[m.zn].visible)continue;const dx=P.x-m.p.x,dy=P.y-m.p.y,dz=P.z-m.p.z,d=Math.hypot(dx,dy,dz);if(d>9)continue;const f=(dx*m.n.x+dz*m.n.z);if(f<.12)continue;mS2.center.copy(m.p);mS2.radius=Math.hypot(m.w,m.h)/2;if(!fr_.intersectsSphere(mS2))continue;m.s=m.w*m.h*f/(d*d*d);if(m.s>.012)cand.push(m)}
 cand.sort((a,b)=>b.s-a.s);const want=cand.slice(0,lim);for(let i=0;i<2;i++){const o=mirOn[i];if(o){const keep=want.includes(o);o.a=Math.max(0,Math.min(1,o.a+(keep?dt*5:-dt*7)));if(!keep&&(o.a<=0||!cand.includes(o))){o.a=0;mirOn[i]=null}}if(!mirOn[i]){const n=want.find(m=>!mirOn.includes(m));if(n){n.a=.02;mirOn[i]=n}}}}
function mirDraw(){const P=cam.position;for(const m of mirM)m.visible=false;for(let i=0;i<2;i++){const o=mirOn[i],q=mirM[i];q.visible=false;if(!o)continue;const n=o.n,d=n.dot(o.p),k=o.p;root.matrix.set(1-2*n.x*n.x,0,-2*n.x*n.z,2*d*n.x,0,1,0,0,-2*n.x*n.z,0,1-2*n.z*n.z,2*d*n.z,0,0,0,1);root.matrixWorldNeedsUpdate=true;scene.updateMatrixWorld(true);cam.updateMatrixWorld();pm.copy(cam.projectionMatrix);refP.setFromNormalAndCoplanarPoint(V3(-n.x,0,-n.z),_p.set(k.x-n.x*.015,k.y,k.z-n.z*.015)).applyMatrix4(cam.matrixWorldInverse);cT.set(refP.normal.x,refP.normal.y,refP.normal.z,refP.constant);const e=cam.projectionMatrix.elements;q4.set((Math.sign(cT.x)+e[8])/e[0],(Math.sign(cT.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cT.multiplyScalar(2/cT.dot(q4));e[2]=cT.x;e[6]=cT.y;e[10]=cT.z+1;e[14]=cT.w;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const rt=rts['mir'+i];U.uRefl.value=0;const hid=[...puffs,...beams].filter(m=>m.visible);hid.forEach(m=>m.visible=false);const yv=you.visible,wv=waters.map(w=>w.visible);waters.forEach(w=>w.visible=false);you.visible=mode!='title'&&!!S;you.material.uniforms.uHide.value=0;you.cap.visible=!(you.face.visible=true);shown(P,1);const t0=U.tRefl.value;U.tRefl.value=null;ren.setRenderTarget(rt);ren.render(scene,cam);U.tRefl.value=t0;hid.forEach(m=>m.visible=true);waters.forEach((w,j)=>w.visible=wv[j]);you.visible=yv;you.cap.visible=!(you.face.visible=false);you.material.uniforms.uHide.value=1;cam.projectionMatrix.copy(pm);cam.projectionMatrixInverse.copy(pm).invert();
  q.position.copy(o.p);q.rotation.set(0,Math.atan2(n.x,n.z),0);q.scale.set(o.w,o.h,1);q.material.uniforms.tMir.value=rt.texture;q.material.uniforms.uA.value=o.a}
 root.matrix.identity();root.matrixWorldNeedsUpdate=true;for(let i=0;i<2;i++)mirM[i].visible=!!mirOn[i];scene.updateMatrixWorld(true)}
function draw(){const P=cam.position;scene.matrixWorldAutoUpdate=false;cam.near=.07;cam.far=scene.userData.far+6;cam.updateProjectionMatrix();cam.updateMatrixWorld();scene.background=scene.userData.bg||(scene.userData.bg=new T.Color());scene.background.copy(U.uFog.value);scene.updateMatrixWorld(true);env(!U.tEnv.value);U.uCam.value.copy(P);
 /* pick the mirror plane: the floor you are on */
 const h=zoneNow=='water'?-.16:zoneNow=='beach'?5.86:P.y>6.4&&zoneNow!='water'?6:0,need=P.y>h+.12&&Q.lvl>0;U.uH.value=h;if(mirOn[0]||mirOn[1])mirDraw();for(const m of mirM)m.visible=false;if(need)mirrorPass(h);U.uRefl.value=need?1:0;U.uCam.value.copy(P);shown(P,0);
 for(let i=0;i<2;i++)mirM[i].visible=!!mirOn[i];ren.setRenderTarget(rts.main);ren.render(scene,cam);
 const n=Q.lvl?5:4;let src=rts.main;for(let i=0;i<n;i++){mDown.uniforms.t.value=src.texture;mDown.uniforms.px.value.set(1/src.width,1/src.height);mDown.uniforms.first.value=i?0:1;quad(mDown,rts['d'+i]);src=rts['d'+i]}let up=rts['d'+(n-1)];for(let i=n-2;i>=0;i--){mUp.uniforms.t.value=up.texture;mUp.uniforms.b.value=rts['d'+i].texture;mUp.uniforms.px.value.set(1/up.width,1/up.height);quad(mUp,rts['u'+i]);up=rts['u'+i]}
 mComp.uniforms.t.value=rts.main.texture;mComp.uniforms.b.value=up.texture;mComp.uniforms.ex.value=expo;mComp.uniforms.tm.value=calm?0:tt%7;quad(mComp,null)}
function film(){const op=cam.position.clone(),or=cam.rotation.clone(),oa=cam.aspect,of=cam.fov;screenM.visible=false;you.visible=true;you.material.uniforms.uHide.value=0;const a=calm?0:Math.sin(tt*.25)*.6;cam.position.set(Math.max(39.4,S.x-4.4*Math.cos(a)),S.y+2.3,S.z+4.4*Math.sin(a));cam.lookAt(S.x,S.y+1.1,S.z);cam.aspect=2.28;cam.fov=50;cam.updateProjectionMatrix();cam.updateMatrixWorld();U.uPass.value=1;U.uCam.value.copy(cam.position);shown(cam.position,0);ren.setRenderTarget(rtFilm);ren.render(scene,cam);U.uPass.value=0;screenM.visible=true;cam.position.copy(op);cam.rotation.copy(or);cam.aspect=oa;cam.fov=of;cam.updateProjectionMatrix()}
function loop(now){requestAnimationFrame(loop);const raw=now-last;if(last&&mode=='play'&&raw<400){slow+=(raw-slow)*.03;if(slow>31&&fr>140&&Q.lvl>0){Q.lvl--;fr=0;slow=16;size()}}const dt=Math.min(.05,raw/1000||0);last=now;fr++;if(mode=='map'||mode=='end'&&fr%4)return;tt+=dt;U.uT.value=tt;ren.info.reset();
 world(dt);if(mode=='play')step(dt);
 const live=S&&(mode!='title'||paused());
 if(!live){const a=calm?.6:tt*.05,k=calm?0:tt*1.1%88;cam.position.set(-6.6+Math.sin(a*1.7)*.8,2.1+Math.sin(a*2)*.5,56-k);cam.rotation.set(.05,-.12+Math.sin(a*1.3)*.24,0);zoneNow='con'}
 else{const sw=S.sk&&S.on&&!calm&&S.ride<0?Math.min(1,Math.hypot(S.hx,S.hz)/5):0;cam.position.set(S.x+Math.cos(S.yaw)*Math.sin(stride)*.045*sw,eye+Math.cos(stride*2)*.016*sw,S.z-Math.sin(S.yaw)*Math.sin(stride)*.045*sw);cam.rotation.set(S.pitch,S.yaw,lean+Math.sin(stride)*.011*sw)}
 const P=cam.position,lk=LOOKS[zoneNow];const e=fr<4||self.__fast?1:.05;U.uFog.value.lerp(lk[0],e);U.uFN.value.x+=(lk[1]-U.uFN.value.x)*e;U.uFN.value.y+=(lk[2]-U.uFN.value.y)*e;expo+=(lk[3]-expo)*e;wb.lerp(lk[4],e);scene.userData.far=Math.min(150,U.uFN.value.y+4);
 seeZones(P);seeShops(P);if(W.ok&&S)mirPick(P,dt);mannStep(mode=='play'?dt:0);
 shadeStep(live&&mode=='play'?dt:0);
 /* your own body */
 if(live){const v=calm?0:Math.min(1,Math.hypot(S.hx,S.hz)/5);L_.set(you.b,S.ride>=0?L_.sit(0):S.sk?L_.skate(stride,v):L_.stand(0));you.rotation.y=S.yaw+Math.PI;const bk=S.ride>=0?0:.1;you.position.set(S.x+Math.sin(S.yaw)*bk,S.ride>=0?S.y+.32:S.y+(S.sk?.074:0),S.z+Math.cos(S.yaw)*bk);you.visible=S.pitch<-.32||S.ride>=0;you.material.uniforms.uHide.value=1;shine(you.material,S.x,S.y+1,S.z);shine(you.cap.material,S.x,S.y+1,S.z);shine(you.face.material,S.x,S.y+1,S.z);you.cap.visible=!(you.face.visible=false)}else you.visible=false;
 for(const b of blobs){const o=b.o,y=o.position.y;b.m.visible=o.visible;b.m.position.set(o.position.x,y+.011,o.position.z);b.m.scale.setScalar(b.s)}
 for(const m of mann)if(G[m.zn].visible)shine(m.m.material,m.x,m.y+1,m.z,m.zn)
 if(G.beach.visible){wheel.rotation.z=-tt*.12;cabins.forEach((c,i)=>{const a=i*Math.PI/6+tt*.12;c.position.set(Math.sin(a)*5,Math.cos(a)*5,0);const h=c.userData.c;c.material.uniforms.uTop.value.set(...lin3(h,1.1));c.material.uniforms.uSide.value.set(...lin3(h,.9));c.material.uniforms.uBot.value.set(...lin3(h,.6))});wheel.children[0].material.uniforms.uTop.value.set(1,.8,.65);wheel.children[0].material.uniforms.uSide.value.set(.95,.7,.55)}
 if(zoneNow=='cine'&&P.x>37&&S&&fr%(Q.lvl>1?2:4)==0){scene.matrixWorldAutoUpdate=false;scene.updateMatrixWorld(true);if(U.tEnv.value)film();you.visible=S.pitch<-.32;you.material.uniforms.uHide.value=1}
 draw()}
const D_=()=>G.dept.visible,lin3=(h,k)=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255].map(v=>v*v*k);
/* ---------- start ---------- */
const start=async d=>{try{all=Object.values(SIZE).reduce((a,b)=>a+b,0);const dec=b=>JSON.parse(new TextDecoder().decode(b)),A=['maple','parq','peel','stone','brick','tile','cosmic','carpet','stripe','lino','lock','plat','metro','sand','plank','ceil','wall','terr','grass','wood','ptile','cpt','vct','oldvct','slat','loop'],jobs=[];const add=(k,u,o)=>jobs.push(image(u,o).then(t=>TXR[k]=t));for(const a of A){add(a,`tex/${a}.jpg`);add(a+'_n',`tex/${a}_n.jpg`)}for(const a of['frond','willow','ivy','fern'])add(a,`tex/${a}.webp`,{clamp:1});add('art','tex/art.jpg',{clamp:1});add('prod','tex/prod.jpg',{clamp:1});add('water','tex/water.jpg');add('noise','tex/noise.jpg');add('more','tex/more.jpg');for(const k of[0, 1, 2, 3])add('lm'+k,`tex/lm${k}.jpg`,{top:1,clamp:1,nomip:1});add('lk1','tex/lk1.jpg',{top:1,clamp:1,nomip:1});
 const[j,b,pb,pj]=await Promise.all([pull('data/mall.json').then(dec),pull('data/mall-data.json').then(b64).then(inflate),pull('data/people-data.json').then(b64),pull('data/people.json').then(dec),...jobs,Promise.race([Promise.all(['40px Shrikhand','800 40px Outfit','40px "Gochi Hand"'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,3000))])]);W={j,bin:b};L_=PeopleLib(T,pb,pj);
 {const s=J=>0;const so=new Float32Array(b,j.solids,j.ns*6);for(let i=0;i<j.ns;i++)solids.push([...so.subarray(i*6,i*6+6)]);hash();solids.length=0}
 buildScene();mirInit();size();W.ok=1;$('play').disabled=$('wander').disabled=false;reset();W.bin=null;if(d&&d.s)begin(d.s);
 self.__wind=j.spots.wind;self.__mw={get S(){return S},Z,begin,fresh,zoneOf,blocked,floorAt,ren,K,step,set mode(m){mode=m;show()},get mode(){return mode},get zone(){return zoneNow},lifts,openMap,sh_,shade,shadeStep,unseen,MP,CM,pose:mPose,mirs,mirOn,mirM,rts,U,ride,act,world,mann,cam,Q,size,pieces,set dark(v){dark=v}};requestAnimationFrame(loop)}catch(e){console.error(e.stack||e);$('intro').textContent='The mall didn\'t load. Check your connection and reload the page.';$('play').textContent='Not loaded'}};
const hot=self.claude&&self.claude.hot;hot&&hot.snapshot&&hot.snapshot(()=>({s:mode=='play'||mode=='map'||paused()?S:null}));hot&&hot.ready?hot.ready(start):start(hot&&hot.data||{});
})();
