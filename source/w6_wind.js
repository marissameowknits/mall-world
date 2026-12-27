/* ---------- the loop: a winding hall that leaves one end of the big hall and comes back in at the other ---------- */
const WD=(()=>{/* guide points, smoothed into one curve and measured along its length */
 const C=[[-9.6,60],[-9.6,70],[-13,84],[-26,96],[-42,92],[-50,74],[-64,66],[-77,74],[-81,88],[-92,100],[-108,100],[-116,85],[-109,68],[-95,58],[-80,46],[-82,28],[-98,18],[-107,4],[-98,-12],[-83,-20],[-80,-36],[-94,-48],[-104,-62],[-92,-80],[-72,-84],[-58,-72],[-56,-56],[-46,-45],[-36,-42],[-26,-42]];
 const N=C.length,q=(i)=>i<0?[2*C[0][0]-C[-i][0]+ (0),2*C[0][1]-C[-i][1]]:i>=N?[2*C[N-1][0]-C[2*N-2-i][0],2*C[N-1][1]-C[2*N-2-i][1]]:C[i],B=(p,t,k)=>{const a=(1-t)**3/6,b=(3*t**3-6*t*t+4)/6,c=(-3*t**3+3*t*t+3*t+1)/6,d=t**3/6;return a*p[0][k]+b*p[1][k]+c*p[2][k]+d*p[3][k]};
 /* ends: straight in, straight out */
 C[0]=[-9.6,60];const pts=[];for(let i=-1;i<N;i++){const p=[q(i-1),q(i),q(i+1),q(i+2)];if(i==-1)continue;if(i==N-1)break;for(let k=0;k<200;k++)pts.push([B(p,k/200,0),B(p,k/200,1)])}
 pts.push([B([q(N-2),q(N-1),q(N),q(N+1)],0,0),B([q(N-2),q(N-1),q(N),q(N+1)],0,1)]);
 let D=[0];for(let i=1;i<pts.length;i++)D.push(D[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const LEN=D[D.length-1],ds=.125,n=Math.floor(LEN/ds)+1,X=new Float64Array(n),Q=new Float64Array(n),A=new Float64Array(n);let j=0;for(let i=0;i<n;i++){const s=i*ds;while(j<pts.length-2&&D[j+1]<s)j++;const t=(s-D[j])/(D[j+1]-D[j]||1);X[i]=pts[j][0]+(pts[j+1][0]-pts[j][0])*t;Q[i]=pts[j][1]+(pts[j+1][1]-pts[j][1])*t}
 for(let i=0;i<n;i++){const a=Math.max(0,i-3),b=Math.min(n-1,i+3);A[i]=Math.atan2(X[b]-X[a],Q[b]-Q[a]);if(i){while(A[i]-A[i-1]>PI)A[i]-=2*PI;while(A[i]-A[i-1]<-PI)A[i]+=2*PI}}
 const L_=(n-1)*ds,f=(T,s)=>{const g=Math.max(0,Math.min(n-1.001,s/ds)),i=g|0;return T[i]+(T[i+1]-T[i])*(g-i)},th=s=>f(A,s),at=s=>[f(X,s),f(Q,s),f(A,s)],P=(s,u,y=0)=>{const[x,z,a]=at(s);return[x+u*Math.cos(a),y,z-u*Math.sin(a)]};
 return{S0:0,LEN:L_,at,P,th,k:s=>(th(s+1.5)-th(s-1.5))/3}})();
const wseg=s=>Math.max(0,Math.min(60,Math.floor(s/12)));
/* half width: narrow at the first doorway, then full */
const WH=s=>{const t=Math.max(0,Math.min(1,(s-2)/11)),v=3.86+1.74*t*t*(3-2*t);return Math.min(v,s>WD.LEN-6?5.46:9)};
/* how lit each stretch is: 1 on, 0 off. two stretches are failing */
const ramp=(s,a,b,w=4)=>{const f=(x)=>Math.max(0,Math.min(1,x));const p=f((s-a)/w+.5),q=f((b-s)/w+.5);return p*p*(3-2*p)*q*q*(3-2*q)};
const LIT=s=>Math.max(ramp(s,-20,44,8),ramp(s,74,112),ramp(s,150,196),ramp(s,234,262),ramp(s,302,340),ramp(s,376,WD.LEN+30,8),.5*ramp(s,57,62),.5*ramp(s,212,217),.5*ramp(s,356,361));const FAIL=s=>s>=113&&s<=130||s>=263&&s<=279;
/* a long strip that follows the hall. pr: points across it as [offset, height] or functions of s */
function sweep(m,s0,s1,pr,t,o={}){m=mm(m);const st=o.st||.8,V=(q,s)=>typeof q=='function'?q(s):q;let a=s0;while(a<s1-1e-6){let e=s1;for(let q=a+.4;q<s1;q+=.4)if(wseg(q)!=wseg(a+.01)){e=Math.round(q*2.5)/2.5;break}if(e<=a)e=s1;const n=Math.max(1,Math.ceil((e-a)/st));WSEG=wseg((a+e)/2);
  for(let k=0;k<pr.length-1;k++){const p=pr[k],q=pr[k+1],w=Math.hypot(V(q[0],a)-V(p[0],a),V(q[1],a)-V(p[1],a)),c=Math.max(1,Math.ceil(w/(o.cw||1.05))),b=batch(cur,m,o.sg===undefined?(o.fine?1000+WSEG:WSEG):o.sg),b0=b.p.length/3,col=typeof t=='function'?null:hex(t),qf=o.f||fin(m,typeof t=='function'?0xffffff:t);
   for(let i=0;i<=n;i++){const s=a+(e-a)*i/n,u0=V(p[0],s),y0=V(p[1],s),u1=V(q[0],s),y1=V(q[1],s),l=Math.hypot(u1-u0,y1-y0)||1,A=WD.th(s),co=Math.cos(A),si=Math.sin(A);let nu=-(y1-y0)/l,ny=(u1-u0)/l;if(o.flip){nu=-nu;ny=-ny}
    for(let j=0;j<=c;j++){const v=j/c,u=u0+(u1-u0)*v,y=y0+(y1-y0)*v;vert(b,WD.P(s,u,y),[nu*co,ny,-nu*si],o.uv?o.uv(u,y,s,w*v):[0,0],col||hex(t(s)),qf)}}
   for(let i=0;i<n;i++)for(let j=0;j<c;j++){const d=b0+i*(c+1)+j,f=d+c+1;/* wind so the front faces the normal */o.flip?b.i.push(d,f+1,f,d,d+1,f+1):b.i.push(d,f,f+1,d,f+1,d+1)}}
  a=e}}
/* set the building frame to a flat piece of wall, n is which side */
const mods=[];
function frameAt(ax,az,bx,bz,ix,iz,zc,store){const l=Math.hypot(ix,iz);XF={ix:ix/l,iz:iz/l,mx:(ax+bx)/2,mz:(az+bz)/2,zc,sol:[]};mods.push({q:[XF.ix,XF.iz,XF.mx,XF.mz,zc].map(v=>+v.toFixed(4)),st:store?1:0,sol:XF.sol});return mods[mods.length-1]}
/* one full size store front: a chord of 12 m on the outer wall, starting at s. returns where it ended */
function bay(s,side,zc,fn){const w=6.05*side,a=WD.P(s,w);let e=s+6;while(e<s+24){const b=WD.P(e,w);if(Math.hypot(b[0]-a[0],b[2]-a[2])>=12)break;e+=.05}const b=WD.P(e,w),dx=b[0]-a[0],dz=b[2]-a[2],m=WD.at((s+e)/2);let ix=-dz,iz=dx;if((ix*Math.cos(m[2])-iz*Math.sin(m[2]))*side<0){ix=-ix;iz=-iz}WSEG=wseg((s+e)/2);frameAt(a[0],a[2],b[0],b[2],ix,iz,zc,1);fn((s+e)/2);XF=null;INT=null;return e}
/* a small spot on a wall for one thing. local x 14 is the wall face */
function spot(s,side,fn,off=0){const w=(WH(s)+off)*side,p=WD.P(s,w),a=WD.th(s);WSEG=wseg(s);frameAt(p[0],p[2],p[0],p[2],Math.cos(a)*side,-Math.sin(a)*side,0,0);fn();XF=null}
let wsn=0;
function wind(){cur='wind';SF=0xc3c8ca;const S0=0,LAM=WD.LEN,fz=[.55,0],uvw=(S)=>(u,y,s,w)=>[s/S,y/S];
 solids.push([-135,-.3,60,-4.9,0,130],[-135,-.3,-110,-66.5,0,60],[-66.5,-.3,-110,-26,0,-30.5],[-66.5,-.3,54.5,-26,0,60]);
 /* floor: long narrow boards that bend with the hall */
 LK=null;const W7=s=>Math.min(7.2,WH(s)+1.6);sweep('maple',S0,LAM,[[s=>-W7(s),0],[W7,0]],0xffffff,{cw:1.2,uv:(u,y,s)=>[u/3,s/3],flip:0});
 /* ceiling: low sides, a raised middle, and light running along both edges of it */
 const cc=0xeeeae0;for(const e of[-1,1]){const U=s=>e*(WH(s)+1.7);e<0?sweep('plain',S0,LAM,[[U,5.5],[-2.75,5.5]],cc,{f:fz,flip:1}):sweep('plain',S0,LAM,[[2.75,5.5],[U,5.5]],cc,{f:fz,flip:1});
  sweep('plain',S0,LAM,[[e*2.75,5.5],[e*2.75,6.15]],0xe4dece,{f:fz,flip:e<0?1:0});sweep('plain',S0,LAM,[[e*2.75,5.47],[e*2.55,5.47]],0xd8d2c2,{f:fz,flip:e<0?1:0});sweep('plain',S0,LAM,[[e*2.55,5.47],[e*2.55,5.6]],0xd8d2c2,{f:fz,flip:e<0?1:0})}
 sweep('plain',S0,LAM,[[-2.75,6.15],[2.75,6.15]],cc,{f:fz,flip:1});
 const strips=(a,b,m,c)=>{for(const e of[-1,1])sweep(m,a,b,e<0?[[-2.74,5.74],[-2.74,5.62]]:[[2.74,5.62],[2.74,5.74]],c,{st:1.2,flip:0,sg:1000+wseg((a+b)/2)});sweep(m,a,b,[[-.07,6.13],[.07,6.13]],c,{st:1.2,flip:1,sg:1000+wseg((a+b)/2)})};
 const run=(a,b,f)=>{for(let s=a;s<b-.01;){const e=Math.min(b,Math.floor(s/12+1+1e-6)*12);f(s,e);s=e}};
 run(S0,LAM,(a,b)=>{for(let s=a;s<b-.01;s+=1.2){const m=s+.6,k=LIT(m);if(FAIL(m)){strips(s,Math.min(b,s+1.2),'neonV',0xffdca0)}else if(k>.25)strips(s,Math.min(b,s+1.2),'glow',k>.7?0xe8c48c:0x9a7a4e);else strips(s,Math.min(b,s+1.2),'plain',0x4a453e)}});
 for(let s=S0+1.5;s<LAM;s+=3){const k=LIT(s),f=FAIL(s);WSEG=wseg(s);for(const u of[-2.1,2.1]){const p=WD.P(s,u,5.86);f?lamp(...p,0xffd9a0,6.5,.5,(s/3|0)%3):lamp(...p,0xffd6a0,6.5,.52*k)}
  const p=WD.P(s,0,5.9);f?0:lamp(...p,0xffe2b8,7,.4*k);
  for(const u of[-4.4,4.4]){if(Math.abs(u)>WH(s)-.6)continue;const q=WD.P(s,u,5.495),on=k>.3&&!f;geo('plain',torG(.15,.022,5,16),...q,TRM,{r:[HP,0,0]});geo(on?'glow':'plain',cylG(.135,.135,.012,14),q[0],q[1]-.004,q[2],on?0xffe2b0:0x3a3630);if(on)lamp(q[0],5.2,q[2],0xffdcaa,7.4,.62)}
  /* vents and sprinklers */if(((s-S0)/3|0)%3==1){const q=WD.P(s,3.5,5.49);geo('plain',boxG(.6,.02,.6),...q,0xd8d4c8,{r:[0,WD.th(s),0]});for(let k=0;k<5;k++){const h=WD.P(s-.2+k*.1,3.5,5.476);geo('plain',boxG(.5,.012,.02),...h,0x5a5850,{r:[0,WD.th(s),0]})}}}
 /* bridges of trim across the ceiling, one every 12 m, like expansion joints in a real mall */
 for(let s=Math.ceil(S0/12)*12;s<LAM;s+=12){WSEG=wseg(s);const w=WH(s)-.1,n=9;for(let k=0;k<n;k++){const p=WD.P(s,-w+(k+.5)*2*w/n,5.485);if(Math.abs(-w+(k+.5)*2*w/n)<2.9)continue;geo('plain',boxG(2*w/n+.02,.05,.16),...p,0xd9cdb8,{r:[0,WD.th(s),0]})}}
 /* plain walls: pink tile to the waist, blue line, white above */
 const wall=(a,b,e,off=0)=>{const U=s=>e*(WH(s)+off),F=e>0?0:1;/* faces the middle */
  sweep('ptile',a,b,[[U,0],[U,1.05]],0xffffff,{flip:e<0,uv:uvw(1.6),cw:.55});sweep('plain',a,b,[[s=>U(s)-e*.012,1.05],[s=>U(s)-e*.012,1.11]],0x5f7fae,{flip:e<0});sweep('plain',a,b,[[U,1.1],[U,5.5]],WHT,{f:fz,flip:e<0,cw:.9});for(const[y,c]of[[3.3,0xc9622c],[3.52,0xd9a02c],[3.74,0x2f7f7a]])sweep('plain',a,b,[[s=>U(s)-e*.008,y],[s=>U(s)-e*.008,y+.17]],c,{f:fz,flip:e<0});sweep('plain',a,b,[[s=>U(s)-e*.014,.0],[s=>U(s)-e*.014,.12]],0x2a2826,{flip:e<0})};
 /* a square pier where two store fronts meet */
 const pier=(s,e,w=.9)=>{const p=WD.P(s,6.35*e),a=WD.th(s);WSEG=wseg(s);const g=(b,y,t,m='plain',o={})=>geo(m,b,p[0],y,p[2],t,{r:[0,a,0],f:fz,...o});g(boxG(1.1,5.5,w),2.75,WHT,'plain');g(boxG(1.18,.74,w+.08),.37,0xffffff,'ptile',{us:[.7,.46],f:undefined});g(boxG(1.19,.045,w+.09),.76,0x5f7fae);g(boxG(1.14,.05,w+.04),4,TRM)};
 /* ---- the stores ---- */
 const grille=()=>{for(let k=0;k<38;k++)geo('plain',boxG(.012,.014,6.0),14.22,.06+k*.105,0,0x8c8e8c,{f:[.4,0]});for(let k=0;k<25;k++)geo('plain',boxG(.01,3.98,.01),14.225,1.99,-3+k*.25,0x8c8e8c,{f:[.4,0]});geo('plain',boxG(.06,.09,6.05),14.22,.045,0,0x6a6c6a);solid(14.1,0,-3.1,14.35,4,3.1)};
 const base=(k)=>{for(const[a,b]of[[-6.02,-5.5],[5.5,6.02]])box('wall',14,0,a,22.3,5.6,b,WHT);const B=BKS[k%BKS.length];box('plain',14,4,-5.5,14.6,5.6,5.5,B[0],air);for(const y of[4,5.46])pipe('plain',[13.98,y,-5.38],[13.98,y,5.38],.045,TRM)};
 const store=(kd,nm,k,mode)=>s=>{/* mode: 1 open and lit, 0 shut for the night */const col=k%5,l0=LK,g0=GK;base(k);const ln=1/(LIT(s)+.001);LK=()=>mode?.8:.16;storeSign(nm,13.78,4.78,0,-HP,1,k,cols[col],col);front(1,0,-6,6,0,kd,col,nm,-HP);if(!mode){GK=()=>.05;LK=()=>.05;grille()}else GK=()=>.7;INT=3500+wsn;spots.wsh=(spots.wsh||[]).concat([[3500+wsn,+s.toFixed(1)]]);wsn++;KIND[kd](1,0,-6,6,0,(k+1)%2);INT=null;LK=l0;GK=g0;if(!mode)lamp(18,3.2,-3.4,0xbfd0e8,7,.16)};
 const shut=(nm,k)=>s=>{const l0=LK;LK=null;box('wall',14,0,-6.02,14.9,5.6,-5.5,WHT);box('wall',14,0,5.5,14.9,5.6,6.02,WHT);const B=BKS[k%BKS.length];box('plain',14,4,-5.5,14.6,5.6,5.5,B[0],air);if(nm)storeSign(nm,13.78,4.78,0,-HP,1,k,cols[k%5],k%5);else{/* where the letters used to be */for(let q=0;q<9;q++)geo('plain',boxG(.004,.5,.36),13.995,4.8,-2.2+q*.55,[0x35538a,0xe4dccb][k%2?0:1])}for(let q=0;q<22;q++)geo('plain',new T.CylinderGeometry(.11,.11,10.8,8,1,true,0,PI),14.35,.09+q*.18,0,0x9a9a94,{r:[HP,PI,0],f:[.45,0]});solid(14.1,0,-5.5,14.6,4,5.5);box('plain',14.3,0,-5.5,14.5,.14,5.5,0x6a7070);if(k%3==0)print_(saleSign('FOR LEASE','inquire within','#1f4f8a'),14.22,1.75,1.2,-HP,.8,1.04);LK=l0};
 /* closed for the night: real display windows, gate down, dark curtain behind */
 const night=(kd,nm,k)=>s=>{const col=k%5,l0=LK,lit=LIT(s)>.4;for(const[a,b]of[[-6.02,-5.5],[5.5,6.02]])box('wall',14,0,a,16,5.6,b,WHT);const B=BKS[k%BKS.length];box('plain',14,4,-5.5,14.6,5.6,5.5,B[0],air);for(const y of[4,5.46])pipe('plain',[13.98,y,-5.38],[13.98,y,5.38],.045,TRM);LK=()=>lit?.55:.3;storeSign(nm,13.78,4.78,0,-HP,1,k,cols[col],col);front(1,0,-6,6,0,kd,col,nm,-HP);LK=l0;box('plain',15.95,0,-5.5,16,4.05,5.5,[0x2c2622,0x3a2226,0x22302e,0x2a2a34][k%4],air);for(let q=0;q<44;q++)geo('plain',cylG(.07,.07,4,6,true),15.93,2,-5.4+q*.25,[0x2c2622,0x3a2226,0x22302e,0x2a2a34][k%4],{f:[.95,0]});box('ceil',14.3,3.96,-5.5,16,4,5.5,0xffffff,air);grille();solid(14.1,0,-6,16,4,6)};
 const nightQ=[['shoes','Pace Footwear'],['clothes','Winslow Outerwear'],['toys','Whistle Stop Hobbies'],['clocks','Regent Watches'],['candy','Sugar & Spice Candy'],['clothes','Uniform Center'],['gifts','Candle Cottage'],['cards','Paper & Ribbon'],['shoes','Sock World'],['clothes','Sunday Best'],['records','Tape & Disc'],['clocks','Watch Repair'],['toys','The Dollhouse Shop'],['gifts','Crystal Gallery'],['clothes','The Hat Rack'],['pets','Aquarium World'],['candy','Popcorn Place'],['drug','Vitamin Center'],['clothes','Bridal & Formal'],['cards','Maps & Globes'],['shoes','Comfort Footwear'],['toys','Kite Works']];
 /* walk down each side of the loop. where the wall is straight enough there is a store, on the inside of a bend there is plain wall */
 LK=null;const inBad=(x,z)=>x>-26.3&&z<60.6||x>-5.4&&z>60||x>-67&&x<-26&&z>-31&&z<55||x>-26.3&&z<-59.5;
 const open=[['records','Sound Station'],['cards','Cards & More'],['toys','Toy Town'],['books','Bookmark Books'],['furniture','Oakridge Furniture'],['lamps','Lamplighter'],['drug','Valley Drug'],['pets','Pets & Supplies'],['gifts','Gift Haven'],['cards','Main Street Stationery'],['records','B Side Music'],['furniture','The Sofa Gallery'],['books','Second Chapter Books'],['lamps','Lighting Gallery']],shutQ=['','Luggage Center','','One Hour Photo','Waterbed Warehouse','','Sports Corner','Stereo Barn','','Piano & Organ','Family Portraits','','Fudge Shoppe'],grid=[['salon','Hair Gallery'],['clothes','Junior Miss'],['arcade','Fun Zone Arcade'],['electronics','TV & Stereo']];
 const segs=[],log=[];let kk=3;for(const e of[-1,1]){let s=14,p0=0,run=e>0?1:0;while(s<LAM-15.5){let km=-1;for(let q=0;q<=13;q+=1)km=Math.max(km,WD.k(s+q)*e);let deep=km<.012;if(deep)for(let q=0;q<=14&&deep;q+=1)for(const u of[9,12,15])if(inBad(...(p=>[p[0],p[2]])(WD.P(s+q,u*e)))){deep=false;break}
   let shallow=km<.034;if(shallow&&!deep)for(let q=0;q<=14&&shallow;q+=2)if(inBad(...(p=>[p[0],p[2]])(WD.P(s+q,8.4*e))))shallow=false;
   if(!deep&&!shallow){s+=1;continue}
   const L=LIT(s+6),F=FAIL(s+6);let f,t;if(deep&&(L>.5||F)&&open.length&&run%3<2){const q=open.shift();f=store(q[0],q[1],kk,1);t=q[0]}else if(deep&&L<=.5&&!F&&grid.length&&run%2==0){const q=grid.shift();f=store(q[0],q[1],kk,0);t=q[0]+' (shut)'}else if(nightQ.length&&run%4!=3){const q=nightQ.shift();f=night(q[0],q[1],kk);t=q[0]+' (night)'}else{const q=shutQ.shift();shutQ.push(q);f=shut(q,kk);t='shutter'}
   const c=bay(s,e,0,f);if(s>p0+.01){wall(p0,s,e,.5*Math.min(1,p0/6));segs.push([p0,s,e])}pier(s-.25,e);pier(c+.2,e);p0=c+.35;s=c+.62;run++;kk++;log.push(e+'@'+(s-12).toFixed(0)+' '+t)}
  wall(p0,LAM,e);segs.push([p0,LAM,e])}
 console.error('stores on the loop',log.length,log.join(', '));
 /* ---- things along the plain walls ---- */
 const post=(k,z=0)=>frame(13.95,2.18,z,-HP,1.05);
 const kit=[()=>post(0),()=>post(1),()=>vending(13.45,0,0,-HP,0x1f6d6e),()=>post(2),()=>post(3),()=>phone(13.55,0,0,-HP),()=>post(4),()=>post(0),()=>{gumball(13.6,0,-.3,0xc9402c,1);gumball(13.6,0,.3,0x1f6d6e,3)},()=>post(2),()=>vending(13.45,0,0,-HP,0xb5321f),()=>post(1),()=>post(3),()=>vending(13.45,0,0,-HP,0x2a4a7a)];
 const lampOn=(s,e)=>spot(s,e,()=>{geo('plain',rbG(.12,.22,.5,.02),13.93,2.95,0,0xd8d4c8);for(const z of[-.18,.18]){geo('plain',cylG(.07,.06,.08,12),13.85,3.09,z,0xd8d4c8,{r:[0,0,HP]});geo('glow',cylG(.055,.055,.01,12),13.8,3.09,z,0xffe8c0,{r:[0,0,HP]})}lamp(13.2,2.9,0,0xffe2b8,7,.42)});
 let kn_=0;for(const[a,b,e]of segs){if(b-a<3.4)continue;const n=Math.max(1,Math.floor((b-a-1.6)/3.1)),off=(b-a-(n-1)*3.1)/2;let lampd=0;for(let i=0;i<n;i++){const s=a+off+i*3.1;if(s<2.5)continue;if(LIT(s)<.2&&!lampd&&!FAIL(s)&&i==(n>>1)){lampOn(s,e);lampd=1;continue}if(n>5&&i%5==4)continue;spot(s,e,kit[kn_++%kit.length])}}
 /* ---- down the middle ---- */
 const mid=(s,u,r,fn)=>{const p=WD.P(s,u),a=WD.th(s);WSEG=wseg(s);frameAt(p[0],p[2],p[0],p[2],Math.cos(a),-Math.sin(a),0,0);fn();XF=null};
 const seat=()=>{planter(14,0,1.1,3.0,1)};for(let s=20,k=0;s<LAM-14;s+=19,k++){const m=k%5;if(m==0||m==3)mid(s,0,2,seat);else if(m==1){mid(s,3.7,.6,()=>plant(14,0,0,3.4));mid(s+2,-4.3,.3,()=>bin(14,0,0,0x2a2c2e))}else if(m==4)mid(s,-3.7,.6,()=>plant(14,0,0,3.2))}
 /* carts */
 const cart=(s,n,c,k)=>mid(s,0,1.2,()=>{solid(13.4,0,-1.05,14.6,1.15,1.05);geo('plain',rbG(1.1,.75,2,.06),14,.68,0,c);geo('plank',boxG(1.25,.06,2.15),14,1.08,0,0xffffff,{us:[.5,1]});for(const z of[-.95,.95])for(const e of[-.5,.5])rod('plain',14+e,1.1,z,2.5,.02,TRM);for(let q=0;q<10;q++)for(const e of[-1,1])geo('plain',boxG(.78,.02,.225),14+e*.36,2.62,-1.01+q*.225,q%2?0xf6ead8:c,{r:[0,0,-e*.36],cloth:1});for(const z of[-.8,.8])for(const e of[-.6,.6])geo('plain',torG(.24,.03,6,20),14+e,.26,z,0x2a2c2e,{r:[0,HP,0]});if(k)geo('plain',rbG(1.2,.5,2.1,.12),14,1.35,0,0x5a6470,{cloth:1});else{for(let q=0;q<12;q++)geo('plain',torG(.05,.012,5,12),13.8+(q%2)*.4,1.18,-.8+(q>>1)*.32,[0x111111,TRM,0xc9402c][q%3]);lamp(14,2.3,0,0xffd9a0,5,.7)}for(const e of[-1,1])print_(paper('ct'+n,300,60,(g,w,h)=>{fill(g,'#2a1a12',w,h);g.fillStyle='#ffd45e';g.textAlign='center';fit(g,n,w/2,43,w-24,40)}),14+e*.62,1.5+.62,0,e*HP,1.7,.34)});
 cart(58,'Keys Made Here',0x23807d,1);cart(153,'Phone Cases',0xc9402c,0);cart(248,'Pretzels',0x7a3a2a,0);cart(343,'Sunglasses',0x5a6a8a,0);
 /* signs hung across the hall. every one points onward */
 const hang=(s,a,b)=>{const w=2.6;mid(s,0,0,()=>{geo('plain',boxG(5.2,.74,.16),14,4.78,0,0x24282c);for(const e of[-2.2,2.2])rod('plain',14+e,5.1,0,5.9,.012,0x8a8e90);const L=LIT(s)>.3;for(const[f,t]of[[0,b],[PI,a]])print_(paper('hs'+t,640,84,(g,w,h)=>{fill(g,'#1c2a4a',w,h);g.fillStyle='#ffe9b0';g.textAlign='center';fit(g,t,w/2,60,w-40,56)}),14,4.78,f?-.085:.085,f,5.0,.66,{em:1});for(const e of[-1,1])lamp(14,4.5,e*.9,0xcfd8ff,4.5,.3)})};
 hang(13,'More mall','Main hall');for(const s of[70,140,206,274,344])hang(s,'More stores','More stores');hang(LAM-13,'Main hall','More mall');
 for(const[s,u,k,y,r]of[[48,-2.6,1,1,.4],[92,2.6,4,-1,2.6],[139,2.2,2,1,3.0],[188,-2.4,0,-1,.8],[224,-2,5,1,2.9],[312,2.4,3,-1,-.6],[386,-2.5,1,1,.3]])mid(s,u,0,()=>folk(k,PL.stand(y),14,0,0,r));mid(20,0,0,()=>folk(3,PL.sit(.4),15.0,-.02,1.1,HP));mid(20+19*8,0,0,()=>folk(5,PL.sit(.2),15.0,-.02,-1.1,HP));mid(20+19*13,0,0,()=>folk(0,PL.sit(.3),15.0,-.02,.6,HP));
 /* close the raised part of the ceiling where the loop meets the big hall */
 mid(LAM-.04,0,0,()=>geo('plain',boxG(5.7,.75,.08),14,5.86,0,0xe4dece));
 /* what the game needs to know about this place */
 const pts=[];for(let s=0;s<=LAM+.01;s+=.5){const a=WD.at(s);pts.push(+a[0].toFixed(3),+a[1].toFixed(3),+a[2].toFixed(4))}
 spots.wind={LEN:LAM,pts,mods:mods.filter(m=>m.st||m.sol.length).map(m=>[...m.q,m.st,m.sol.map(b=>b.map(v=>Math.round(v*100)/100))])};SF=0xd9a441;LK=null;GK=null}
