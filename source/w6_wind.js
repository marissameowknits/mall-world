/* ---------- the long way around: a winding hall of stores that never ends ---------- */
const WD=(()=>{const LAM=132,TH=1.13,LS=27,S0=-(LS+LAM/4),ds=.125,X0=-9.6,Z0=60;const th=s=>s>=0?-TH*Math.cos(2*PI*s/LAM):s>-LS?-TH:-TH*Math.cos(2*PI*(s+LS)/LAM),n=Math.ceil((LAM+30-S0)/ds)+1,X=new Float64Array(n),Q=new Float64Array(n);X[0]=X0;Q[0]=Z0;for(let i=1;i<n;i++){const a=th(S0+(i-.5)*ds);X[i]=X[i-1]+Math.sin(a)*ds;Q[i]=Q[i-1]+Math.cos(a)*ds}
 const at=s=>{const f=Math.max(0,Math.min(n-1.001,(s-S0)/ds)),i=f|0,t=f-i,a=th(s);return[X[i]+(X[i+1]-X[i])*t,Q[i]+(Q[i+1]-Q[i])*t,a]};const P=(s,u,y=0)=>{const[x,z,a]=at(s);return[x+u*Math.cos(a),y,z-u*Math.sin(a)]};
 const z1=at(0)[1],L=at(LAM)[1]-z1;return{LAM,TH,LS,S0,at,P,th,L,z1,k:s=>(th(s+.05)-th(s-.05))/.1}})();
const wseg=s=>s>=0?Math.min(10,Math.floor(s/12)):Math.min(15,11+Math.floor((s-WD.S0)/12.1));
/* half width: narrow at the doorway, then full */
const WH=s=>{const t=Math.max(0,Math.min(1,(s-WD.S0-2)/11));return 3.86+1.74*t*t*(3-2*t)};
/* how lit each stretch is: 1 on, 0 off. 44 to 60 is failing */
const ramp=(s,a,b,w=4)=>{const f=(x)=>Math.max(0,Math.min(1,x));const p=f((s-a)/w+.5),q=f((b-s)/w+.5);return p*p*(3-2*p)*q*q*(3-2*q)};
const LIT=s=>s<0?ramp(s,-90,-19,8):Math.max(ramp(s,18,43),ramp(s,62,86),.5*ramp(s,103,109));const FAIL=s=>s>=44&&s<=60;
/* a long strip that follows the hall. pr: points across it as [offset, height] or functions of s */
function sweep(m,s0,s1,pr,t,o={}){m=mm(m);const st=o.st||.8,V=(q,s)=>typeof q=='function'?q(s):q;let a=s0;while(a<s1-1e-6){let e=s1;for(let q=a+.4;q<s1;q+=.4)if(wseg(q)!=wseg(a+.01)){e=Math.round(q*2.5)/2.5;break}if(a<0&&e>0)e=0;if(e<=a)e=s1;const n=Math.max(1,Math.ceil((e-a)/st));WSEG=wseg((a+e)/2);
  for(let k=0;k<pr.length-1;k++){const p=pr[k],q=pr[k+1],w=Math.hypot(V(q[0],a)-V(p[0],a),V(q[1],a)-V(p[1],a)),c=Math.max(1,Math.ceil(w/(o.cw||1.05))),b=batch(cur,m,o.sg===undefined?(o.fine?1000+WSEG:WSEG):o.sg),b0=b.p.length/3,col=typeof t=='function'?null:hex(t),qf=o.f||fin(m,typeof t=='function'?0xffffff:t);
   for(let i=0;i<=n;i++){const s=a+(e-a)*i/n,u0=V(p[0],s),y0=V(p[1],s),u1=V(q[0],s),y1=V(q[1],s),l=Math.hypot(u1-u0,y1-y0)||1,A=WD.th(s),co=Math.cos(A),si=Math.sin(A);let nu=-(y1-y0)/l,ny=(u1-u0)/l;if(o.flip){nu=-nu;ny=-ny}
    for(let j=0;j<=c;j++){const v=j/c,u=u0+(u1-u0)*v,y=y0+(y1-y0)*v;vert(b,WD.P(s,u,y),[nu*co,ny,-nu*si],o.uv?o.uv(u,y,s,w*v):[0,0],col||hex(t(s)),qf)}}
   for(let i=0;i<n;i++)for(let j=0;j<c;j++){const d=b0+i*(c+1)+j,f=d+c+1;/* wind so the front faces the normal */o.flip?b.i.push(d,f+1,f,d,d+1,f+1):b.i.push(d,f,f+1,d,f+1,d+1)}}
  a=e}}
/* set the building frame to a flat piece of wall, n is which side */
const mods=[];
function frameAt(ax,az,bx,bz,ix,iz,zc,store){const l=Math.hypot(ix,iz);XF={ix:ix/l,iz:iz/l,mx:(ax+bx)/2,mz:(az+bz)/2,zc,sol:[]};mods.push({q:[XF.ix,XF.iz,XF.mx,XF.mz,zc].map(v=>+v.toFixed(4)),st:store?1:0,sol:XF.sol});return mods[mods.length-1]}
/* one full size store front: a chord of 12 m on the outer wall, starting at s. returns where it ended */
function bay(s,side,zc,fn){const w=6.05*side,a=WD.P(s,w);let e=s+6;while(e<s+16){const b=WD.P(e,w);if(Math.hypot(b[0]-a[0],b[2]-a[2])>=12)break;e+=.05}const b=WD.P(e,w),dx=b[0]-a[0],dz=b[2]-a[2],m=WD.at((s+e)/2);let ix=-dz,iz=dx;if((ix*Math.cos(m[2])-iz*Math.sin(m[2]))*side<0){ix=-ix;iz=-iz}WSEG=wseg((s+e)/2);frameAt(a[0],a[2],b[0],b[2],ix,iz,zc,1);fn((s+e)/2);XF=null;INT=null;return e}
/* a small spot on a wall for one thing. local x 14 is the wall face */
function spot(s,side,fn,off=0){const w=(WH(s)+off)*side,p=WD.P(s,w),a=WD.th(s);WSEG=wseg(s);frameAt(p[0],p[2],p[0],p[2],Math.cos(a)*side,-Math.sin(a)*side,0,0);fn();XF=null}
let wsn=0;
function wind(){cur='wind';SF=0xc3c8ca;const{S0,LAM,LS}=WD,fz=[.55,0],uvw=(S)=>(u,y,s,w)=>[s/S,y/S];
 solids.push([-95,-.3,60,-4.9,0,400]);
 /* floor: long narrow boards that bend with the hall, and two painted lines to follow */
 LK=null;const W7=s=>Math.min(7.2,WH(s)+1.6);sweep('maple',S0,LAM,[[s=>-W7(s),0],[W7,0]],0xffffff,{cw:1.2,uv:(u,y,s)=>[u/3,s/3],flip:0});
 for(const[u,c]of[[-2.9,0x1d4fa0],[2.9,0xc22a22]])sweep('plain',S0,LAM,[[u-.04,.006],[u+.04,.006]],c,{f:[.2,0]});
 /* ceiling: low sides, a raised middle, and light running along both edges of it */
 const cc=0xeeeae0;for(const e of[-1,1]){const U=s=>e*(WH(s)+1.7);e<0?sweep('plain',S0,LAM,[[U,5.5],[-2.75,5.5]],cc,{f:fz,flip:1}):sweep('plain',S0,LAM,[[2.75,5.5],[U,5.5]],cc,{f:fz,flip:1});
  sweep('plain',S0,LAM,[[e*2.75,5.5],[e*2.75,6.15]],0xe4dece,{f:fz,flip:e<0?1:0});sweep('plain',S0,LAM,[[e*2.75,5.47],[e*2.55,5.47]],0xd8d2c2,{f:fz,flip:e<0?1:0});sweep('plain',S0,LAM,[[e*2.55,5.47],[e*2.55,5.6]],0xd8d2c2,{f:fz,flip:e<0?1:0})}
 sweep('plain',S0,LAM,[[-2.75,6.15],[2.75,6.15]],cc,{f:fz,flip:1});
 const strips=(a,b,m,c)=>{for(const e of[-1,1])sweep(m,a,b,e<0?[[-2.74,5.74],[-2.74,5.62]]:[[2.74,5.62],[2.74,5.74]],c,{st:1.2,flip:0,sg:1000+wseg((a+b)/2)});sweep(m,a,b,[[-.07,6.13],[.07,6.13]],c,{st:1.2,flip:1,sg:1000+wseg((a+b)/2)})};
 const run=(a,b,f)=>{for(let s=a;s<b-.01;){const e=Math.min(b,Math.floor(s/12+1+1e-6)*12);f(s,e);s=e}};
 run(S0,LAM,(a,b)=>{for(let s=a;s<b-.01;s+=1.2){const m=s+.6,k=LIT(m);if(FAIL(m)){strips(s,Math.min(b,s+1.2),'neonV',0xffdca0)}else if(k>.25)strips(s,Math.min(b,s+1.2),'glow',k>.7?0xe8c48c:0x9a7a4e);else strips(s,Math.min(b,s+1.2),'plain',0x4a453e)}});
 for(let s=S0+1.5;s<LAM;s+=3){const k=LIT(s),f=FAIL(s);WSEG=wseg(s);for(const u of[-2.1,2.1]){const p=WD.P(s,u,5.86);f?lamp(...p,0xffd9a0,6.5,.5,(s/3|0)%3):lamp(...p,0xffd6a0,6.5,.52*k)}
  const p=WD.P(s,0,5.9);f?0:lamp(...p,0xffe2b8,7,.4*k);
  for(const u of[-4.4,4.4]){if(Math.abs(u)>WH(s)-.6)continue;const q=WD.P(s,u,5.495),on=k>.3&&!f||s>87&&s<89||s>125&&s<128;geo('plain',torG(.15,.022,5,16),...q,TRM,{r:[HP,0,0]});geo(on?'glow':'plain',cylG(.135,.135,.012,14),q[0],q[1]-.004,q[2],on?0xffe2b0:0x3a3630);if(on)lamp(q[0],5.2,q[2],0xffdcaa,7.4,.62)}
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
 const shut=(nm,k)=>s=>{const l0=LK;LK=null;box('wall',14,0,-6.02,14.9,5.6,-5.5,WHT);box('wall',14,0,5.5,14.9,5.6,6.02,WHT);const B=BKS[k%BKS.length];box('plain',14,4,-5.5,14.6,5.6,5.5,B[0],air);if(nm)storeSign(nm,13.78,4.78,0,-HP,1,k,cols[k%5],k%5);else{/* where the letters used to be */for(let q=0;q<9;q++)geo('plain',boxG(.004,.5,.36),13.995,4.8,-2.2+q*.55,[0x35538a,0xe4dccb][k%2?0:1])}for(let q=0;q<22;q++)geo('plain',new T.CylinderGeometry(.11,.11,10.8,8,1,true,0,PI),14.35,.09+q*.18,0,0x9a9a94,{r:[HP,PI,0],f:[.45,0]});solid(14.1,0,-5.5,14.6,4,5.5);box('plain',14.3,0,-5.5,14.5,.14,5.5,0x6a7070);if(k%3==0)print_(saleSign('FOR LEASE','since always','#1f4f8a'),14.22,1.75,1.2,-HP,.8,1.04);LK=l0};
 /* outer wall of each bend, one full store after another */
 const line=(a,b,e,list,k0)=>{let s=a,i=0,p0=a;for(const f of list){const z=(k0+i)*12;const c=bay(s,e,0,f);if(s>p0+.01)wall(p0,s,e,.5);pier(s-.25,e);p0=c;s=c+.62;i++}pier(p0+.2,e);return p0};
 LK=null;
 let e1=line(1.2,66,-1,[shut('',3),store('records','Records You Lent Out',4,1),store('toys','Toys, Mostly',7,1),store('clothes','Clothes You Outgrew',9,0),store('lamps','Lamps For Finding Lamps',12,1),store('drug','All Night Drug',15,1)],0);wall(e1+.2,LAM/2+.6,-1,.4);
 let e2=line(LAM/2+1.2,LAM,1,[store('furniture','Your First Couch',18,1),store('gifts','Gifts For Someone',20,1),shut('Luggage, Again',5),store('arcade','Tokens Only',24,0),store('electronics','Every Channel At Once',27,0),shut('',6)],6);wall(e2+.2,LAM,1,.4);
 console.log('wind bays end',e1.toFixed(1),e2.toFixed(1));
 /* the way in: stores on both sides of the straight part */
 let e3=line(-LS+1,0,-1,[store('books','Books You Said You Read',30,1),store('salon','Hair Tomorrow',33,0)],12);wall(e3+.2,1.0,-1,.4);let e4=line(-LS+1,0,1,[store('cards','Belated Cards',31,1),store('pets','Pet!',35,1)],14);
 console.log('entry bays end',e3.toFixed(1),e4.toFixed(1));wall(e4+.2,LAM/2+.9,1);wall(LAM/2+.5,LAM,-1);for(const e of[-1,1])wall(S0,-LS+.9,e);
 /* ---- things along the plain walls ---- */
 const post=(k,z=0)=>frame(13.95,2.18,z,-HP,1.05);
 const things=[[-55,1,()=>post(0)],[-52.5,1,()=>post(1)],[-50,1,()=>post(2)],[-54,-1,()=>{gumball(13.6,0,-.3,0xc9402c,1);gumball(13.6,0,.3,0x1f6d6e,3)}],[-49,-1,()=>vending(13.45,0,0,-HP,0x1f6d6e)],[-44,-1,()=>post(3)],[-41.5,-1,()=>post(4)],[-43,1,()=>phone(13.55,0,0,-HP)],[-37,1,()=>post(0)],[-34.5,1,()=>post(1)],[-35,-1,()=>vending(13.45,0,0,-HP,0xb5321f)],
  [9,1,()=>post(2)],[14,1,()=>vending(13.45,0,0,-HP,0xb5321f)],[17,1,()=>phone(13.55,0,0,-HP)],[23,1,()=>post(3)],[25.5,1,()=>post(4)],[33,1,()=>post(0)],[38,1,()=>gumball(13.6,0,0,0xc9402c,2)],[39,1,()=>gumball(13.6,0,0,0x1f6d6e,4)],[47,1,()=>post(1)],[52,1,()=>vending(13.45,0,0,-HP,0x86364e)],[58,1,()=>post(2)],
  [72,-1,()=>post(3)],[74.5,-1,()=>post(4)],[80,-1,()=>vending(13.45,0,0,-HP,0x1f6d6e)],[88,-1,()=>phone(13.55,0,0,-HP)],[95,-1,()=>vending(13.45,0,0,-HP,0x2a4a7a)],[106,-1,()=>post(0)],[113,-1,()=>post(1)],[119,-1,()=>vending(13.45,0,0,-HP,0xb5321f)],[127,-1,()=>post(2)]];
 for(const[s,e,f]of things)spot(s,e,f);
 /* doors that say no */
 const door=(s,e,t)=>spot(s,e,()=>{geo('plain',boxG(.08,2.3,1.16),13.98,1.15,0,0x6a7278,{f:[.4,0]});geo('plain',boxG(.05,2.16,1.0),13.94,1.09,0,0x8a9298,{f:[.4,0]});geo('plain',boxG(.05,.05,.7),13.89,1.02,0,TRM);print_(paper('dr'+t,220,60,(g,w,h)=>{fill(g,'#2a3036',w,h);g.fillStyle='#f0ece0';g.textAlign='center';fit(g,t,w/2,40,w-20,30)}),13.91,1.72,0,-HP,.62,.17);geo('glow',boxG(.03,.16,.5),13.96,2.6,0,0x5a1a12);print_(paper('ex'+(t.length%2),200,70,(g,w,h)=>{fill(g,'#2a0806',w,h);g.fillStyle='#ff4a30';g.textAlign='center';fit(g,t.length%2?'EXIT':'NOT AN EXIT',w/2,52,w-20,46)}),13.93,2.62,0,-HP,.56,.2,{em:1});lamp(13.3,2.6,0,0xff3a24,4.2,.42)});
 door(-46.5,1,'Employees');door(29,1,'More storage');door(62,1,'Stairs, someday');door(84,-1,'Employees');door(101,-1,'Nothing');door(124,-1,'Do not wonder');door(5,1,'Not this one');
 /* ---- down the middle ---- */
 const mid=(s,u,r,fn)=>{const p=WD.P(s,u),a=WD.th(s);WSEG=wseg(s);frameAt(p[0],p[2],p[0],p[2],Math.cos(a),-Math.sin(a),0,0);fn();XF=null};
 const seat=()=>{planter(14,0,1.1,3.0,1)};for(const s of[-40,-14,22,37,71,83,107])mid(s,s<-30?-.4:0,2,seat);
 const pot=(s,u,z=3.4)=>mid(s,u,.6,()=>plant(14,0,0,z));pot(-58,2.6,2.6);for(const[s,u]of[[-31,4.2],[-4,4.4],[31,3.9],[44,3.9],[66,-4.3],[77,-3.9],[91,-4]])pot(s,u);for(const[s,u]of[[-29.5,-4.4],[12,4.6],[46,4.4],[68,3.6],[99,-4.6],[121,-4.5]])mid(s,u,.3,()=>bin(14,0,0,0x2a2c2e));
 /* carts */
 const cart=(s,n,c,k)=>mid(s,0,1.2,()=>{solid(13.4,0,-1.05,14.6,1.15,1.05);geo('plain',rbG(1.1,.75,2,.06),14,.68,0,c);geo('plank',boxG(1.25,.06,2.15),14,1.08,0,0xffffff,{us:[.5,1]});for(const z of[-.95,.95])for(const e of[-.5,.5])rod('plain',14+e,1.1,z,2.5,.02,TRM);for(let q=0;q<10;q++)for(const e of[-1,1])geo('plain',boxG(.78,.02,.225),14+e*.36,2.62,-1.01+q*.225,q%2?0xf6ead8:c,{r:[0,0,-e*.36],cloth:1});for(const z of[-.8,.8])for(const e of[-.6,.6])geo('plain',torG(.24,.03,6,20),14+e,.26,z,0x2a2c2e,{r:[0,HP,0]});if(k)geo('plain',rbG(1.2,.5,2.1,.12),14,1.35,0,0x5a6470,{cloth:1});else{for(let q=0;q<12;q++)geo('plain',torG(.05,.012,5,12),13.8+(q%2)*.4,1.18,-.8+(q>>1)*.32,[0x111111,TRM,0xc9402c][q%3]);lamp(14,2.3,0,0xffd9a0,5,.7)}for(const e of[-1,1])print_(paper('ct'+n,300,60,(g,w,h)=>{fill(g,'#2a1a12',w,h);g.fillStyle='#ffd45e';g.textAlign='center';fit(g,n,w/2,43,w-24,40)}),14+e*.62,1.5+.62,0,e*HP,1.7,.34)});
 cart(27,'Keys to Nothing',0x23807d,0);cart(76,'Phone Cases, 1997',0xc9402c,0);cart(54,'Back in 5 minutes',0x5a6a8a,1);cart(113,'Pretzels',0x7a3a2a,1);
 /* signs hung across the hall. every one points onward */
 const hang=(s,a,b)=>{const w=2.6;mid(s,0,0,()=>{geo('plain',boxG(5.2,.74,.16),14,4.78,0,0x24282c);for(const e of[-2.2,2.2])rod('plain',14+e,5.1,0,5.9,.012,0x8a8e90);const L=LIT(s)>.3;for(const[f,t]of[[0,b],[PI,a]])print_(paper('hs'+t,640,84,(g,w,h)=>{fill(g,'#1c2a4a',w,h);g.fillStyle='#ffe9b0';g.textAlign='center';fit(g,t,w/2,60,w-40,56)}),14,4.78,f?-.085:.085,f,5.0,.66,{em:1});for(const e of[-1,1])lamp(14,4.5,e*.9,0xcfd8ff,4.5,.3)})};
 hang(-33,'More mall, straight ahead','Main hall');hang(16,'More stores','You came from here');hang(61,'Still more stores','More stores');hang(92,'Keep going','Still more stores');hang(130,'More mall','Keep going');
 /* the dark parts are not empty: one emergency lamp each, and somebody sitting */
 for(const[s,e]of[[-3,1],[6,-1],[97,-1],[117,-1]])spot(s,e,()=>{geo('plain',rbG(.12,.22,.5,.02),13.93,3.3,0,0xd8d4c8);for(const z of[-.18,.18]){geo('plain',cylG(.07,.06,.08,12),13.85,3.44,z,0xd8d4c8,{r:[0,0,HP]});geo('glow',cylG(.055,.055,.01,12),13.8,3.44,z,0xffe8c0,{r:[0,0,HP]})}lamp(13.2,3.2,0,0xffe2b8,7,.42)});
 mid(-14,0,0,()=>folk(3,PL.sit(.4),15.0,-.02,1.1,HP));mid(107,0,0,()=>folk(5,PL.sit(.2),15.0,-.02,-1.1,HP));mid(35,-2.4,0,()=>folk(1,PL.stand(1),14,0,0,.6));mid(73,2.6,0,()=>folk(4,PL.stand(-1),14,0,0,-2.4));mid(98,2.2,0,()=>folk(2,PL.stand(1),14,0,0,3.0));
 /* what the game needs to know about this place */
 const pts=[];for(let s=S0;s<=LAM+24;s+=.5){const a=WD.at(s);pts.push(+a[0].toFixed(3),+a[1].toFixed(3),+a[2].toFixed(4))}
 spots.wind={L:WD.L,z1:WD.z1,S0,LAM,pts,mods:mods.filter(m=>m.st||m.sol.length).map(m=>[...m.q,m.st,m.sol.map(b=>b.map(v=>Math.round(v*100)/100))])};SF=0xd9a441;LK=null;GK=null}
