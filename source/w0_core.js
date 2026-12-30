/* Mall World, world builder. Runs once in a browser (build.html), writes geometry for the light baker. */
const T=THREE;let _s=20261226;const R=()=>{_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+R()*(b-a),PI=Math.PI,HP=PI/2;
/* metres per texture tile */
const TS={maple:3,worn:4,parq:2,peel:7,stone:2,brick:2,tile:1,pool:1,wtile:1.6,wtilc:1.6,wpool:1.6,cosmic:4,carpet:2,stripe:1.4,lino:2.44,wood:1.2,cpt:4.88,ocpt:2.4,rcpt:4,ofab:.5,ptile:1.6,vct:2.44,oldvct:2.44,slat:1.22,loop:1,lock:1.5,plat:2,metro:1.6,sand:4,plank:2,ceil:2.44,wall:3,terr:2,grass:4};
const Z={
 con:{b:[-26,-60,26,60],y:0,amb:[.2,.18,.17]},dept:{b:[-26,-100,26,-60],y:0,amb:[.2,.2,.23]},food:{b:[26,-26,122,14],y:0,amb:[.38,.3,.26]},river:{b:[-4.9,60,42,142],y:0,amb:[.1,.1,.105]},
 cine:{b:[26,-26,66,14],y:6,amb:[.3,.22,.32]},water:{b:[-66,-30,-26,14],y:0,amb:[.09,.11,.11]},office:{b:[-86,18,-26,54],y:6,amb:[.2,.2,.19]},halls:{b:[26,18,146,54],y:0,amb:[.16,.155,.14]},beach:{b:[26,18,66,54],y:6,amb:[.42,.4,.36]},wind:{b:[-135,-110,-4.9,130],y:0,amb:[.05,.045,.045]},
 hollis:{b:[-50.63,102.98,-9.83,136.98],y:0,amb:[.16,.14,.11]},weldon:{b:[-147.1,-16.67,-113.1,24.13],y:0,amb:[.14,.145,.16]},bright:{b:[-19.45,259.4,21.35,298],y:0,amb:[.16,.145,.12]},
 /* floor 3 stands above the main hall */third:{b:[-26,-60,26,60],y:24,amb:[.2,.17,.16]}},ZK=Object.keys(Z);
let cur='con';const quads=[],mesh={},solids=[],lamps=[],conv=[],lifts=[],art=[],spots={ladies:[]},par=z=>z.replace(/F$/,'');
const hex=h=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255],lin=c=>c.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
/* XF: while set, everything is built in a store's own frame and then turned and moved into place. LK dims lamps by place, GK dims glowing surfaces */
let XF=null,LK=null,GK=null,WSEG=0;
const xfp=p=>[XF.mx+XF.ix*(p[0]-14)-XF.iz*(p[2]-XF.zc),p[1],XF.mz+XF.iz*(p[0]-14)+XF.ix*(p[2]-XF.zc)],xfn=n=>[XF.ix*n[0]-XF.iz*n[2],n[1],XF.iz*n[0]+XF.ix*n[2]];
const lamp=(x,y,z,c,r=14,i=.8,f=-1)=>{if(XF)[x,y,z]=xfp([x,y,z]);const k=LK?LK(x,y,z):1;if(k<=.012)return;lamps.push([x,y,z,...chill(lin(hex(c))).map(v=>v*i*k),r,f,ZK.indexOf(par(cur))])};
/* all of it is on, and all of it is a little too cold. strong colours (neon) keep most of theirs */
const CHILL={con:.6,wind:.62,food:.5,river:.4,cine:.15,hollis:.4,weldon:.4,bright:.35,dept:.3,beach:.3};
const chill=c=>{const k0=INT!==null?(cKD=='dolls'||cKD=='arcade'?0:.4):CHILL[par(cur)]||0;if(!k0)return c;const a=Math.max(...c),b=Math.min(...c),sat=a>0?1-b/a:0,k=k0*(sat>.93?.3:1),L=c[0]*.3+c[1]*.59+c[2]*.11,t=[.985,1.03,.90];return c.map((v,i)=>v+(L*t[i]-v)*k)};
const solid=(a,b,c,d,e,f)=>{const q=[Math.min(a,d),b,Math.min(c,f),Math.max(a,d),e,Math.max(c,f)];if(XF)XF.sol&&XF.sol.push(q);else solids.push(q)};
art.push=o=>{if(XF){o.P=xfp(o.P);o.A=xfn(o.A);o.B=xfn(o.B);o.n=xfn(o.n)}return Array.prototype.push.call(art,o)};
/* the two open department stores are cut up by storey, and small things also by which ninth of the floor they stand on */
let AUP=null;const acell=(x,w)=>{const p=XF?xfp([x,0,w]):[x,0,w],b=Z[cur].b,f=(v,a,c)=>Math.max(0,Math.min(2,Math.floor((v-a)/(c-a)*3)));return f(p[0],b[0],b[2])*3+f(p[2],b[1],b[3])};
const seg=(z,x,w)=>AUP!==null?10+AUP:z=='wind'?WSEG:z=='con'?Math.min(4,Math.max(0,Math.floor((w+60)/24))):z=='third'?Math.min(3,Math.max(0,Math.floor((w+60)/30))):z=='food'?Math.min(3,Math.max(0,Math.floor((x-26)/24))):z=='halls'?Math.min(4,Math.max(0,Math.floor((x-26)/24))):z=='office'?Math.min(2,Math.max(0,Math.floor((-26-x)/20))):z=='water'?(w>200?Math.min(5,Math.max(1,Math.floor((-26-x)/24))):0):0;
const METAL=new Set([0xd9a441,0xf3cf7a,0xd8d8d8,0x9a9a94,0xb8bcb8,0xc4c8c4,0xd8dcd8,0x8a9290,0x8a9090,0x6a7070,0x999999,0xa8843e,0xb0b0b0]);
let force=null;/* [rough,metal] override */
const fin=(m,t)=>force||(m=='solid'?(METAL.has(t)?[.27,1]:t<0x303840?[.36,0]:[.46,0]):[.5,0]);
const seg2=(z,x,w)=>INT!==null?INT:AUP!==null?2600+AUP+2*acell(x,w):seg(z,x,w),dseg=(z,x,y,w)=>INT!==null?INT:AUP!==null?2800+AUP+2*acell(x,w):1000+(z=='wind'?WSEG:z=='con'?Math.min(9,Math.max(0,Math.floor((w+60)/12)))*4+(x>0?2:0)+(y>=5.9?1:0):z=='food'?Math.min(7,Math.max(0,Math.floor((x-26)/12)))*2+(w>-6?1:0):z=='halls'?Math.min(9,Math.max(0,Math.floor((x-26)/12)))*2+(w>30?1:0):z=='office'?Math.min(2,Math.max(0,Math.floor((-26-x)/20)))*4+(w>36?1:0):z=='water'?(w>200?Math.min(5,Math.max(1,Math.floor((-26-x)/24))):0)*4+(w>(w>200?392:-8)?1:0):Math.floor((x+80)/20)*10+Math.floor((w+110)/20));
const EMI={glow:1,neon:1,sky:1};
const batch=(z,m,s)=>{const k=z+'|'+m+'|'+s;return mesh[k]||(mesh[k]={z,m,s,p:[],n:[],u:[],c:[],q:[],i:[]})};
const mm=m=>m=='floor'?'maple':m=='plain'?'solid':m;
function vert(b,p,n,u,c,q){if(XF){p=xfp(p);n=xfn(n)}if(GK&&b.m=='glow'){const k=GK(p[0],p[1],p[2]);c=c.map(v=>v*k)}if(b.m=='glow'&&c[2]>.35&&Math.max(...c)>.5)c=chill(c);b.p.push(p[0],p[1],p[2]);b.n.push(n[0],n[1],n[2]);b.u.push(u[0],u[1]);b.c.push(c[0],c[1],c[2]);b.q.push(q[0],q[1])}
/* a thing that can be used. t: what it is, then where it stands, which way it faces, and in which place */
function use(t,x,y,z,ry,o={}){const p=XF?xfp([x,y,z]):[x,y,z],d=[Math.sin(ry),0,Math.cos(ry)],n=XF?xfn(d):d;(spots.use=spots.use||[]).push([t,+p[0].toFixed(3),+p[1].toFixed(3),+p[2].toFixed(3),+Math.atan2(n[0],n[2]).toFixed(4),par(cur),INT||0,o])}
/* one flat rectangle: P + a*A + b*B, a,b in 0..1; big ones get a light map, small ones light per corner */
function rect(m,P,A,B,n,uv,t,o={}){m=mm(m);const z=par(o.g||cur),la=Math.hypot(...A),lb=Math.hypot(...B),c=[P[0]+(A[0]+B[0])/2,P[1]+(A[1]+B[1])/2,P[2]+(A[2]+B[2])/2],s=o.s!==undefined?o.s:seg(z,c[0],c[2]),q=o.f||fin(m,t);if(la<1e-4||lb<1e-4)return;
 if(!EMI[m]&&m!='glass'&&la>.55&&lb>.55&&la*lb>1.2&&!o.v&&z!='wind'){if(XF){P=xfp(P);A=xfn(A);B=xfn(B);n=xfn(n)}quads.push({m,z,s,P,A,B,n,la,lb,uv:[uv(0,0),uv(1,0),uv(0,1)],c:hex(t),q});return}
 const k=EMI[m]||m=='glass'?(GK?1.2:40):z=='wind'?(INT!==null?.6:1.1):1.6,/* 13 rows on a store wall, so that none of them falls behind the trim and takes its color */W_=XF&&z=='wind'&&(Math.abs(la-5.6)<.01||Math.abs(lb-5.6)<.01),rw=l=>W_?(Math.abs(l-5.6)<.01?13:Math.max(1,Math.ceil(l/.6))):Math.max(1,Math.ceil(l/k)),na=rw(la),nb=rw(lb),b=batch(z,m,o.s===undefined&&INT!==null?INT:s),st=b.p.length/3,col=hex(t);
 for(let i=0;i<=na;i++)for(let j=0;j<=nb;j++){const a=i/na,d=j/nb;vert(b,[P[0]+A[0]*a+B[0]*d,P[1]+A[1]*a+B[1]*d,P[2]+A[2]*a+B[2]*d],n,uv(a,d),col,q)}
 const cx=A[1]*B[2]-A[2]*B[1],cy=A[2]*B[0]-A[0]*B[2],cz=A[0]*B[1]-A[1]*B[0],f=cx*n[0]+cy*n[1]+cz*n[2]>0;
 for(let i=0;i<na;i++)for(let j=0;j<nb;j++){const e=st+i*(nb+1)+j,l=e+nb+1;f?b.i.push(e,l,l+1,e,l+1,e+1):b.i.push(e,l+1,l,e,e+1,l+1)}}
function box(m,x0,y0,z0,x1,y1,z1,t=0xffffff,o={}){
 if(x0>x1)[x0,x1]=[x1,x0];if(z0>z1)[z0,z1]=[z1,z0];if(y0>y1)[y0,y1]=[y1,y0];
 if(!o.air)solid(x0,y0,z0,x1,y1,z1);if(o.hide||m=='x')return;
 const S=TS[mm(m)]||1,D=[x1-x0,y1-y0,z1-z0],A0=[x0,y0,z0];
 for(let ax=0;ax<3;ax++)for(const s of[1,-1]){if(o.top&&!(ax==1&&s>0))continue;if(o.skip&&o.skip.includes('xyz'[ax]+(s>0?'+':'-')))continue;
  const a=ax==0?2:0,b=ax==1?2:1,P=[...A0];if(s>0)P[ax]+=D[ax];const A=[0,0,0],B=[0,0,0],n=[0,0,0];A[a]=D[a];B[b]=D[b];n[ax]=s;
  rect(m,P,A,B,n,(u,v)=>[(P[a]+D[a]*u)/S,(P[b]+D[b]*v)/S],t,o)}}
const M4=new T.Matrix4(),Eu=new T.Euler(),Qn=new T.Quaternion(),M3=new T.Matrix3(),V=new T.Vector3(),V3=(x,y,z)=>new T.Vector3(x,y,z);
const cylG=(a,b,h,n=10,open=false)=>new T.CylinderGeometry(a,b,h,n,1,open),sphG=(r,n=10)=>{n=r<.045?Math.min(n,6):r<.1?Math.min(n,7):r<.2?Math.min(n,10):n;return new T.SphereGeometry(r,n,Math.max(4,Math.ceil(n*.6)))},boxG=(a,b,c)=>new T.BoxGeometry(a,b,c),torG=(r,t,a=6,b=18,c)=>new T.TorusGeometry(r,t,r<.06?4:Math.min(a,r<.2?5:r<.7?6:8),r<.06?8:r<.12?Math.min(b,10):r<.4?Math.min(b,18):b,c);
/* rounded box */
const rbG=(w,h,d,r,s=3)=>{const mx=Math.max(w,h,d),mn=Math.min(w,h,d);if(r<.02&&mx<2||mx<.5&&r<.05||r<.012)return new T.BoxGeometry(w,h,d);if(r>=.05&&mx<1.6)s=2;const g=new T.BoxGeometry(w,h,d,s,s,s),P=g.attributes.position,Nn=g.attributes.normal,b=[w/2-r,h/2-r,d/2-r];for(let i=0;i<P.count;i++){const p=[P.getX(i),P.getY(i),P.getZ(i)],k=p.map((v,j)=>{const lim=[w,h,d][j]/2,q=v/lim;return Math.abs(q)>.99?Math.sign(v)*b[j]:Math.sign(v)*b[j]*(s>2?1:Math.abs(q))}),e=p.map((v,j)=>v-k[j]);const f=[w,h,d].map((v,j)=>Math.abs(p[j])>v/2-1e-6?Math.sign(p[j]):0);let q=f.map((v,j)=>v?v:s>2?(Math.abs(p[j])>1e-5?0:0):0);
  const edge=p.map((v,j)=>Math.abs(v)>([w,h,d][j]/2-1e-6));const l=Math.hypot(...f)||1;const N=f.map(v=>v/l);P.setXYZ(i,...p.map((v,j)=>edge[j]?Math.sign(v)*b[j]+N[j]*r:Math.max(-b[j],Math.min(b[j],v*1.6))));Nn.setXYZ(i,...N)}
 return g};
const small=(g,s)=>{if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius*(s===undefined?1:s.length?Math.max(...s):s)<.62};
function geo(m,g,x,y,z,t=0xffffff,o={}){/* some shapes know their own shade and have parts in other colours: 1 metal or sole, 2 laces, 3 second colour */const AO_=g.ao,PC_=g.pc,CC=AO_?[0,hex(o.t1||0xc0c4c4),hex(o.t2||0xf2efe6),hex(o.t3||0xf2efe6)]:0;m=mm(m);if(o.s!==undefined){const k=o.s.length?Math.max(...o.s):o.s;if(g===shp.ball)g=k<.06?shp.b5:k<.13?shp.b7:g;else if(g===shp.can){const e=o.s.length?Math.max(o.s[0],o.s[2]):k;g=e<.05?shp.c6:e<.1?shp.c9:g}else if(g===shp.rod)g=Math.max(o.s[0],o.s[2])<.012?shp.r3:Math.max(o.s[0],o.s[2])<.028?shp.r5:g;else if(g===shp.soft&&k<.45)g=shp.cube}if(m=='solid'&&(g===shp.shirt||o.cloth)){m='cloth'}const zn=par(o.g||cur),b=batch(zn,m,o.sg!==undefined?o.sg:small(g,o.s)?dseg(zn,x,y,z):seg2(zn,x,z)),k=b.p.length/3,P=g.attributes.position,Nn=g.attributes.normal,U=g.attributes.uv,s=o.s===undefined?[1,1,1]:o.s.length?o.s:[o.s,o.s,o.s],q=o.f||(m=='cloth'?[.95,0]:fin(m,t)),col=hex(t),us=o.us||[1,1];
 M4.compose(V3(x,y,z),Qn.setFromEuler(Eu.set(o.r?o.r[0]:0,o.r?o.r[1]||0:0,o.r?o.r[2]||0:0,o.r&&o.r[3]||'XYZ')),V3(...s));M3.getNormalMatrix(M4);
 for(let i=0;i<P.count;i++){V.fromBufferAttribute(P,i).applyMatrix4(M4);const p=[V.x,V.y,V.z];V.fromBufferAttribute(Nn,i).applyMatrix3(M3).normalize();const k_=PC_?PC_[i]:0;vert(b,p,[V.x,V.y,V.z],U?[U.getX(i)*us[0],U.getY(i)*us[1]]:[0,0],AO_?(k_?CC[k_]:col).map(v=>v*AO_[i]):col,k_==1&&!o.t1?[.3,1]:q)}
 const fl=s[0]*s[1]*s[2]<0,I=g.index,n=I?I.count:P.count,ix=i=>k+(I?I.getX(i):i);for(let i=0;i<n;i+=3)fl?b.i.push(ix(i),ix(i+2),ix(i+1)):b.i.push(ix(i),ix(i+1),ix(i+2))}
const shp={r3:cylG(1,1,1,3,true),r5:cylG(1,1,1,5,true),b5:new T.SphereGeometry(1,6,4),b7:new T.SphereGeometry(1,8,5),c6:cylG(1,1,1,6),c9:cylG(1,1,1,9),rod:cylG(1,1,1,8,true),can:cylG(1,1,1,14),ball:sphG(1,12),cube:boxG(1,1,1),shirt:null,shade:cylG(.45,1,1,14,true),soft:rbG(1,1,1,.12)};
/* a garment on a hanger */
shp.shirt=(()=>{const g=new T.PlaneGeometry(1,1,6,5),P=g.attributes.position,q=[];const mk=s=>{const h=g.clone(),p=h.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)*2,v=.5-p.getY(i),w=.2+.055*v+(v<.12?.0:0),y=-.85*v+.42-(v<.02?Math.abs(u)*.11:0);p.setXYZ(i,s*(.045+.05*(1-u*u)*(.5+.5*v)+.018*Math.sin(u*7+v*3)*v),y,u*w*1.02)}h.computeVertexNormals();if(s<0){h.index.array.reverse();h.computeVertexNormals()}return h},a=mk(1),b=mk(-1);const A=[a,b].map(h=>h.toNonIndexed()),o=new T.BufferGeometry();for(const k of['position','normal','uv'])o.setAttribute(k,new T.Float32BufferAttribute([...A[0].attributes[k].array,...A[1].attributes[k].array],k=='uv'?2:3));return o})();
const rod=(m,x,y0,z,y1,r,t,o={})=>geo(m,shp.rod,x,(y0+y1)/2,z,t,{s:[r,y1-y0,r],...o}),air={air:1};
/* tube through points */
function tube(m,pts,r,t,o={}){m=mm(m);const n=o.n||6,b=batch(par(cur),m,o.sg!==undefined?o.sg:Math.hypot(pts[0][0]-pts[pts.length-1][0],pts[0][1]-pts[pts.length-1][1],pts[0][2]-pts[pts.length-1][2])<1.4&&pts.length<9?dseg(par(cur),pts[0][0],pts[0][1],pts[0][2]):seg2(cur,pts[0][0],pts[0][2])),st=b.p.length/3,col=hex(t),q=o.f||fin(m,t),N=pts.length;let up=V3(0,1,0),px=null;
 for(let i=0;i<N;i++){const a=pts[Math.max(0,i-1)],c=pts[Math.min(N-1,i+1)],d=V3(c[0]-a[0],c[1]-a[1],c[2]-a[2]).normalize();if(!px){px=Math.abs(d.y)>.9?V3(1,0,0):V3(0,1,0);px.cross(d).normalize()}else{px.sub(d.clone().multiplyScalar(px.dot(d))).normalize()}const py=d.clone().cross(px),R0=Array.isArray(r)?r[i]:r;
  for(let k=0;k<=n;k++){const an=k/n*2*PI,cx=Math.cos(an),sy=Math.sin(an),nx=[px.x*cx+py.x*sy,px.y*cx+py.y*sy,px.z*cx+py.z*sy];vert(b,[pts[i][0]+nx[0]*R0,pts[i][1]+nx[1]*R0,pts[i][2]+nx[2]*R0],nx,[k/n*(o.us||1),i/(N-1)*(o.vs||1)],col,q)}}
 for(let i=0;i<N-1;i++)for(let k=0;k<n;k++){const a=st+i*(n+1)+k,c=a+n+1;b.i.push(a,a+1,c+1,a,c+1,c)}}
/* straight pipe, cut into short lengths so light can change along it */
const pipe=(m,a,b,r,t,o={})=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.ceil(L/(o.cut||2.5)));for(let i=0;i<n;i++)tube(m,[i/n,(i+1)/n].map(u=>a.map((v,k)=>v+(b[k]-v)*u)),r,t,o)};
/* free quad with alpha texture, double sided */
function card(m,P,A,B,t=0xffffff,o={}){const c=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]],l=Math.hypot(...c),n=o.n||c.map(v=>v/l),s=seg2(par(cur),P[0],P[2]),b=batch(par(cur),m,s),st=b.p.length/3,col=hex(t);for(const[u,v]of[[0,0],[1,0],[0,1],[1,1]])vert(b,P.map((p,i)=>p+A[i]*u+B[i]*v),n,[u,v],col,[.7,0]);b.i.push(st,st+1,st+3,st,st+3,st+2)}
/* drawings: collected into one atlas */
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});f(g,w,h);return c},tex=(w,h,f)=>cv(w,h,f),fill=(g,c,w=256,h=256)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
function plane(c,w,h,x,y,z,ry,o={}){const co=Math.cos(ry),si=Math.sin(ry);art.push({c,z:par(cur),P:[x-w/2*co,y-h/2,z+w/2*si],A:[w*co,0,-w*si],B:[0,h,0],n:[si,0,co],w,h,em:o.em||0,s:seg(par(cur),x,z),tag:o.tag})}
/* neon lettering bent from single-stroke fonts */
let FONT;const glyphs=(s,f)=>{let x=0;const o=[];let a=99,b=-99;for(const ch of s){const g=FONT[f][ch]||FONT[f][' '];for(const st of g[2])if(st.length>1){o.push(st.map(p=>[x-g[1]+p[0],-p[1]]));for(const p of st){a=Math.min(a,-p[1]);b=Math.max(b,-p[1])}}x+=g[0]}return{o,w:x,a,b}};
const NC=(h)=>typeof h=='string'?parseInt(h.slice(1),16):h;
function neon(s,x,y,z,ry,w,h,c,o={}){const g=glyphs(s,o.b?'b':'s'),k=Math.min(w*.86/g.w,h*(o.b?.56:.72)/(g.b-g.a)),co=Math.cos(ry),si=Math.sin(ry),r=o.r||Math.max(.016,Math.min(.036,k*.95)),d=o.d||.09,cy=(g.a+g.b)/2;
 for(const st of g.o){let p=st;for(let q=0;q<(k>.06&&!o.b?2:p.length>5&&k>.075?1:0);q++){const t=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];t.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}t.push(p[p.length-1]);p=t}
  tube(o.m||'neon',p.map(q=>{const u=(q[0]-g.w/2)*k,v=(q[1]-cy)*k;return[x+u*co+d*si,y+v,z-u*si+d*co]}),r,NC(c),{n:k>.05?6:4,sg:w<9.7&&par(cur)=='con'?dseg('con',x,y,z):seg2(par(cur),x,z)})}}
let SF=0xd9a441;/* sign frame colour */
function sign(s,x,y,z,ry,w,h,c='#ff8a70',bgc='#0a2b30',f=1,o={}){const lk0=LK;LK=null;const co=Math.cos(ry),si=Math.sin(ry),e=.06,at=(u,v,d)=>[x+u*co+d*si,y+v,z-u*si+d*co];
 force=[.3,0];geo('solid',boxG(w,h,e),...at(0,0,.0),NC(bgc),{r:[0,ry,0]});force=null;for(const v of[-h/2,h/2])geo('solid',boxG(w+.12,.07,.14),...at(0,v,.03),SF,{r:[0,ry,0]});for(const u of[-w/2,w/2])geo('solid',boxG(.07,h+.07,.14),...at(u,0,.03),SF,{r:[0,ry,0]});
 neon(s,x,y,z,ry,w,h,c,{b:!f,...o});const n=w>7?5:w>3?3:1;for(let i=0;i<n;i++){const p=at((i+.5-n/2)*w/n*.8,0,.42);lamp(p[0],p[1],p[2],NC(c),h*2.6+1.6,o.li||.34,o.fl===undefined?-1:o.fl)}LK=lk0}
/* plants with real fronds */
function frond(m,x,y,z,a,L,rise,droop,w,t=0xffffff){const b=batch(par(cur),m,seg2(par(cur),x,z)),st=b.p.length/3,n=6,co=Math.cos(a),si=Math.sin(a);for(let i=0;i<=n;i++){const u=i/n,d=L*u*(1-.12*u*droop),h=y+rise*Math.sin(Math.min(1,u*1.1)*1.7)-droop*L*.62*u*u,W=w*.5,dip=-.18*w;for(let s=-1;s<=1;s++){const p=[x+co*d-si*W*s,h+(s?dip*Math.abs(s):0),z+si*d+co*W*s],up=[-co*(.25-.9*u)*.9-si*s*.35,.8,-si*(.25-.9*u)*.9+co*s*.35],l=Math.hypot(...up);vert(b,p,up.map(v=>v/l),[u,.5+s*.5],hex(t),[.45,0])}}
 for(let i=0;i<n;i++)for(let s=0;s<2;s++){const e=st+i*3+s;b.i.push(e,e+3,e+4,e,e+4,e+1)}}
const POT=[0xc96f55,0x1f6d6e,0xe8dcc8,0xb5432f];
function plant(x,y,z,s=3){solid(x-.55,y,z-.55,x+.55,y+.72,z+.55);const L=new T.LatheGeometry([[.36,0],[.42,.03],[.5,.2],[.56,.5],[.6,.62],[.64,.64],[.64,.72],[.57,.72],[.55,.64],[0,.64]].map(p=>new T.Vector2(p[0],p[1])),20);force=[.5,0];geo('solid',L,x,y,z,POT[Math.floor(R()*3)]);force=[1,0];geo('solid',cylG(.55,.55,.03,14),x,y+.63,z,0x2e1d14);force=null;
 const h=s*.42,lean=rr(-.12,.12),l2=rr(-.12,.12);for(let k=0;k<9;k++){const u=k/9,v=(k+1)/9;geo('plank',cylG(.085-.03*v+.014,.085-.03*u,h/9,8,true),x+lean*u*h,y+.62+h*(u+v)/2,z+l2*u*h,0xa88a68,{f:[.9,0],us:[.3,.1]})}
 const n=s>3.4?13:10,o=R()*6;for(let k=0;k<n;k++){const u=k/n;frond('frond',x+lean*h,y+.62+h*(.97+.03*(k%3)),z+l2*h,o+k*2.4,s*(.44+.1*R()),s*(k%3==0?.26:.13)*rr(.8,1.2),k%3==0?.5:rr(.75,1.15),s*.17,[0xffffff,0xe6f0d8,0xd2e8d8][k%3])}
 for(let k=0;k<5;k++){const a=k*1.257+o,q=.36;for(const e of[0,1.4])card('fern',[x+Math.cos(a)*q-Math.cos(a+e)*.35,y+.6,z+Math.sin(a)*q-Math.sin(a+e)*.35],[Math.cos(a+e)*.7,0,Math.sin(a+e)*.7],[0,.62,0],0xffffff,{n:[0,1,0]})}}
const leaf=(k,x,y,z,s)=>{};
const wallX=(m,x,z0,z1,y0,y1,ds=[],dh=4.6,t)=>{let a=z0;for(const[p,q]of ds){if(p>a)box(m,x-.15,y0,a,x+.15,y1,p,t);box(m,x-.15,y0+dh,p,x+.15,y1,q,t);a=q}if(z1>a)box(m,x-.15,y0,a,x+.15,y1,z1,t)};
const wallZ=(m,z,x0,x1,y0,y1,ds=[],dh=4.6,t)=>{let a=x0;for(const[p,q]of ds){if(p>a)box(m,a,y0,z-.15,p,y1,z+.15,t);box(m,p,y0+dh,z-.15,q,y1,z+.15,t);a=q}if(x1>a)box(m,a,y0,z-.15,x1,y1,z+.15,t)};
function stairs(ax,m,a0,a1,s,dir,n,rise,run,y,o={}){for(let i=0;i<n;i++){const p=s+dir*run*i,q=p+dir*run,t=y+rise*(i+1),b=o.full?y:Math.max(y,t-.5);ax=='z'?box(m,a0,b,p,a1,t,q,o.t,o):box(m,p,b,a0,q,t,a1,o.t,o)}}
/* posed people, frozen in place */
let PL;const SK=[0xe9bf9c,0xb98560,0x8a5a3e,0xf3d3b4];
const LOOK=[['hoodie',[SK[0],0xb5432f,0x3f5f8a,0x3a2a22,0xf4f0e6,0xffd45e]],['dress',[SK[1],0x2f7f80,0x2b2b33,0x1a1414,0xff7a5e,0xff9ec4]],['jacket',[SK[3],0xd9a441,0x44505a,0xa8703a,0xf4f0e6,0x5a3a1a]],['coat',[SK[2],0xe8dcc8,0x33333a,0x1f1612,0x5a4636,0xb5432f]],['hoodie',[SK[2],0x4f8a6a,0x3a3a40,0x15100e,0xffffff,0xffffff]],['jacket',[SK[1],0x3f5f8a,0x2c3034,0x201815,0x222222,0xe8dcc8]]];
function figure(n,pal,pose,x,y,z,ry,k=1){const g=PL.bake(PL.idx[n+'_l']?n+'_l':n,pose),b=batch(par(cur),'folk',dseg(par(cur),x,y,z)),st=b.p.length/3,co=Math.cos(ry)*k,si=Math.sin(ry)*k,cl=pal.map(hex);for(let i=0;i<g.p.length/3;i++){const X=g.p[i*3],Y=g.p[i*3+1],W=g.p[i*3+2],a=g.n[i*3],c=g.n[i*3+2],id=g.id.getX(i);vert(b,[x+X*co+W*si,y+Y*k,z-X*si+W*co],[(a*co+c*si)/k,g.n[i*3+1],(-a*si+c*co)/k],[0,0],cl[id]||[.5,.5,.5],[id==0||id==3?.55:id==4?.35:.9,0])}for(let i=0;i<g.i.count;i++)b.i.push(st+g.i.getX(i))}
const folk=()=>{};/* nobody is in the mall. Store mannequins are made with figure() */
