/* ---------- escalators: always a pair, one up and one down, 30 degrees, flat for the first and last steps ----------
   k: how far along (0 at the lower comb plate, 12 at the upper one). EF(k): how high the steps are there */
const EF=k=>{const r=.6,f=u=>u<-r?0:u>r?u:(u+r)*(u+r)/(4*r);return .576923*(f(k-.8)-f(k-11.2))};
const EB=k=>Math.max(0,EF(k)-.92);/* the underside */
function escPair(xc,z0,d,o={}){
 const live=!o.dead,OFF=1.28,HW=.62,OW=OFF+.97,T1=6.2,c1=o.c||0x8a9296,zn=par(cur),SST=o.sst||(live?0xc2c6c8:0x8e9290),MF=[.42,1],BR=[.52,.5];
 const nr=k=>{const s=(EF(k+.01)-EF(k-.01))/.02,l=Math.hypot(1,s);return[1/l,-d*s/l]};/* up and along, square to the slope */
 /* a strip along the way: fn(k,v) gives sideways and height; tilt leans it to one side */
 const strip=(m,a,b,n,nv,fn,t,f,nn)=>sheet(m,n,nv,(u,v)=>{const k=a+(b-a)*u,e=fn(k,v),q=nr(k);let N=nn==null?[0,q[0],q[1]]:nn.length?nn:[Math.sin(nn),Math.cos(nn)*q[0],Math.cos(nn)*q[1]];return{p:[xc+e[0],e[1],z0+d*k],n:N,t:[u,v]}},t,{f});
 const cap=(a0,a1,y0,y1,k,t,sg)=>sheet('plain',2,1,(u,v)=>({p:[xc+a0+(a1-a0)*u,y0+(y1-y0)*v,z0+d*k],n:[0,0,d*sg]}),t,{f:BR});
 for(const side of[-1,1]){const cx=side*OFF,up=side==-d,X=xc+cx;
  for(const s of[-1,1]){const A=cx+s*.8,out=s==side;
   strip('plain',-.4,12.4,30,1,(k,v)=>[cx+s*.64,EF(k)-.26+.38*v],live?0x8f9496:0x5a5e5e,[.36,1],[-s,0,0]);
   strip('plain',-.1,12.1,30,1,(k,v)=>[cx+s*.631,EF(k)+.05+.03*v],0x101214,[.95,0],[-s,0,0]);/* the brush that keeps shoelaces away */
   strip('plain',-.4,12.4,30,1,(k,v)=>[cx+s*(.64+.14*v),EF(k)+.12+.08*v],SST,MF,-s*.5);
   strip('plain',-.4,12.4,30,1,(k,v)=>[cx+s*(.78+.045*v),EF(k)+.2],0x1c2022,[.6,0]);
   if(out)strip('plain',-.4,12.4,30,1,(k,v)=>[cx+s*(.825+.145*v),EF(k)+.2-.045*v],SST,MF,s*.3);
   /* glass, in panes, round at both ends */
   for(let i=0;i<10;i++){const a=-.5+i*1.3;if(o.dead&&(i*7+side+s*3+20)%9==0)continue;strip('glass',a+.006,a+1.294,4,1,(k,v)=>[A-cx+cx,EF(k)+.2+.73*v],0xffffff,[.1,0],[s,0,0]);if(i)sheet('plain',1,1,(u,v)=>({p:[xc+A+(u-.5)*.012,EF(a)+.2+.73*v,z0+d*a],n:[0,0,-d]}),0x9cc4b6,{f:[.2,0]})}
   for(const[kc,yc,g]of[[-.5,.565,-1],[12.5,6.565,1]])sheet('glass',8,2,(u,v)=>{const p=u*HP*.985,h=.365*Math.cos(p);return{p:[xc+A,yc+(2*v-1)*h,z0+d*(kc+g*.365*Math.sin(p))],n:[s,0,0]}},0xffffff,{f:[.1,0]});
   /* the black handrail goes round the end and back in under the glass */
   const P=[];const pt=(k,y)=>P.push([xc+A,y,z0+d*k]);pt(-.12,.165);pt(-.3,.165);for(let a=0;a<=10;a++){const f=-HP-a/10*PI;pt(-.5+.4*Math.cos(f),.565+.4*Math.sin(f))}for(let k=0;k<=12.01;k+=.4)pt(k,EF(k)+.965);for(let a=0;a<=10;a++){const f=HP-a/10*PI;pt(12.5+.4*Math.cos(f),6.565+.4*Math.sin(f))}pt(12.3,6.165);pt(12.12,6.165);
   const B=P.length;for(const e of[-.017,.017])tube('plain',P.map(p=>[p[0]+e,p[1],p[2]]),.024,live?0x14171a:0x24241f,{n:7,f:[.45,0]});
   for(const[k,y]of[[-.1,.19],[12.1,6.19]])geo('plain',boxG(.12,.13,.12),xc+A,y,z0+d*k,0x0c0e10,{f:[.9,0]});
   /* guards you bump into */
   for(let i=0;i<17;i++){const a=-.9+i*.812,b=a+.812,y0=Math.min(EF(a),EF(b)),y1=Math.max(EF(a),EF(b));solid(xc+A-.05,y0,Math.min(z0+d*a,z0+d*b),xc+A+.05,y1+.96,Math.max(z0+d*a,z0+d*b))}
   /* end faces of the casing */
   for(const[k,y,g]of[[-.4,0,-1],[12.4,6,1]]){cap(cx+s*.64,cx+s*.97,y,y+.16,k,SST,g)}
   if(s==(up?-d:d)){for(const[k,y,g]of[[-.4,.09,-1],[12.4,6.09,1]]){geo('plain',cylG(.033,.033,.016,16),xc+cx+s*.72,y,z0+d*(k+g*.008),0xd8b030,{r:[HP,0,0]});geo('plain',cylG(.021,.021,.03,14),xc+cx+s*.72,y,z0+d*(k+g*.018),0xc8201a,{r:[HP,0,0],f:[.35,0]})}
    const st=paper('escs',96,150,(g,w,h)=>{fill(g,'#f3f1ea',w,h);g.fillStyle='#e8b820';g.fillRect(0,0,w,30);g.fillStyle='#1a1a1c';g.textAlign='center';fit(g,'CAUTION',w/2,22,w-14,20,'800');['Hold handrail','Hold small','children','Face forward','No strollers','or carts'].forEach((t,i)=>fit(g,t,w/2,50+i*18,w-10,14,'600'))});if(live)for(const[k,y,q]of[[-.18,.56,0],[12.18,6.56,1]])print_(st,xc+A-s*.012,y,z0+d*k,s>0?-HP:HP,.13,.2,{em:.3})}}
  /* a small light on the casing: green where you get on, red where you must not */
  if(live)for(const[k,y,g]of[[-.4,.09,-1],[12.4,6.09,1]]){const q=(up?-d:d)*-1;geo('plain',cylG(.031,.031,.014,14),X+q*.72,y,z0+d*(k+g*.007),0x15181a,{r:[HP,0,0]});geo('glow',cylG(.021,.021,.012,14),X+q*.72,y,z0+d*(k+g*.013),(g<0)==up?0x2a7a40:0x7a2018,{r:[HP,0,0]})}
  /* the steps you walk on */
  for(let i=0;i<30;i++){const a=i*.4,y=EF(a+.2);if(y>.01)solid(X-.75,Math.max(0,y-.5),Math.min(z0+d*a,z0+d*(a+.4)),X+.75,y,Math.max(z0+d*a,z0+d*(a+.4)))}
  if(live){conv.push([X-.74,X+.74,Math.min(z0,z0+12*d),Math.max(z0,z0+12*d),0,(up?1:-1)*d*.8,-.2,8.1,z0,d]);(spots.esc=spots.esc||[]).push([X,z0,d,up?1:-1,zn])}
  else for(let i=0;i<30;i++){const k=i*.4+.2,y=EF(k)-.004+.012,z=z0+d*k;box('plain',X-HW,y-.03,z-.196,X+HW,y,z+.196,0x4a4c4a,{air:1,f:[.5,.6]});const zz=z-d*.19;box('plain',X-HW,y-.24,zz-.012,X+HW,y,zz+.012,0x353736,{air:1,f:[.6,.5]});box('plain',X-HW,y-.002,zz-.014,X+HW,y+.004,zz+.014,0x8a6a2a,air);for(let q=1;q<9;q++)box('plain',X-HW+q*.138-.006,y,z-.17,X-HW+q*.138+.006,y+.004,z+.17,0x2c2e2e,air)}
  /* ribbed plates at both ends, a yellow comb where the steps go under */
  for(const[a,b,y]of[[-1.35,-.02,0],[12.02,13.35,6]]){const za=z0+d*a,zb=z0+d*b;box('plain',X-.7,y,Math.min(za,zb),X+.7,y+.012,Math.max(za,zb),live?0xa4aaac:0x6c706e,{air:1,f:[.36,1]});for(let q=0;q<19;q++)box('plain',X-.648+q*.072-.008,y+.012,Math.min(za,zb)+.05,X-.648+q*.072+.008,y+.0135,Math.max(za,zb)-.09,0x4c5254,{air:1,f:[.5,.8]});const zc=y?za:zb;box('plain',X-HW,y+.012,zc-.045,X+HW,y+.016,zc+.045,live?0xf0b72e:0x9a7a2c,air);box('plain',X-.7,y+.012,(za+zb)/2-.004,X+.7,y+.0138,(za+zb)/2+.004,0x2a2e30,air)}}
 /* between the two: a steel deck with studs, so nobody slides down it */
 strip('plain',-.4,12.4,30,2,(k,v)=>[(v-.5)*.91,EF(k)+.19],SST,MF);for(let k=.6;k<12;k+=.85)geo('plain',cylG(.04,.05,.03,14),xc,EF(k)+.2,z0+d*k,0xd8dcd8,{r:[-d*Math.atan((EF(k+.01)-EF(k-.01))/.02),0,0]});for(const[k,y,g]of[[-.4,0,-1],[12.4,6,1]]){cap(-.455,.455,y,y+.19,k,SST,g);solid(xc-.45,y,Math.min(z0+d*k,z0+d*(k+g*.45)),xc+.45,y+1,Math.max(z0+d*k,z0+d*(k+g*.45)))}
 /* outside: panels with dark joints, down to the floor at the low end */
 const n=10,W=12.8/n;for(const s of[-1,1]){strip('plain',-.4,12.2,24,1,(k,v)=>[s*(OW-.008),EB(k)+(EF(k)+.15-EB(k))*v],0x14171a,[.8,0],[s,0,0]);for(let i=0;i<n;i++){const a=-.4+i*W;strip('plain',a+(i?.006:0),Math.min(12.4,a+W-.006),4,3,(k,v)=>[s*OW,EB(k)+(EF(k)+.15-EB(k))*v],[c1,o.c2||c1][i%2],o.cf||BR,[s,0,0])}
  strip('plain',2.6,12.4,24,1,(k,v)=>[s*(OW+.012-.03*v),EB(k)-.012+.05*v],SST,MF,[s,0,0]);
  /* closed in underneath where it is too low to walk */strip('plain',2.5,T1,8,3,(k,v)=>[s*(OW-.05),EB(k)*v],o.b||c1,[.5,.1],[s,0,0]);strip('plain',2.5,T1,4,1,(k,v)=>[s*(OW-.03),Math.min(EB(k),.12)*v],0x22262a,[.6,0],[s,0,0])}
 for(const[a,b]of[[2.4,3.4],[3.4,4.6],[4.6,T1]])solid(xc-OW+.05,0,Math.min(z0+d*a,z0+d*b),xc+OW-.05,EB(b),Math.max(z0+d*a,z0+d*b));
 {const n=5,a0=T1-.1,L=(12.4-a0)/n;for(let i=0;i<n;i++)strip('plain',a0+i*L+.008,a0+(i+1)*L-.008,2,5,(k,v)=>[(v-.5)*2*OW,EB(k)],o.u||0xd2d2cc,[.6,0],[0,-.866,d*.5]);strip('plain',a0,12.4,8,2,(k,v)=>[(v-.5)*2*(OW-.01),EB(k)+.006],0x16181a,[.8,0],[0,-.866,d*.5]);cap(-OW,OW,EB(12.4),EB(12.4)+.26,12.4,o.u||0xd2d2cc,1);
  if(live)for(const k of[7.7,9.7,11.5]){const y=EB(k),t=-d*Math.atan((EF(k+.01)-EF(k-.01))/.02);for(const e of[-1.2,1.2]){geo('plain',torG(.085,.012,6,20),xc+e,y-.006,z0+d*k,0xd8dcd8,{r:[HP+t,0,0]});geo('glow',cylG(.075,.075,.01,16),xc+e,y-.004,z0+d*k,0xfff0d8,{r:[t,0,0]})}lamp(xc,y-.25,z0+d*k,0xffe8c8,6.5,o.li||.55)}}
 /* the wall under it, with a door for the mechanic */
 {const h=EB(T1),z1=z0+d*T1;sheet('plain',6,3,(u,v)=>({p:[xc+(u-.5)*2*(OW-.05),h*v,z1],n:[0,0,d]}),o.b||c1,{f:[.5,.1]});box('plain',xc-OW+.03,0,z1-.02,xc+OW-.03,.12,z1+.02,0x22262a,air);const q=on_(xc-.9,0,z1,d>0?0:PI);q.g(boxG(.86,1.96,.02),0,.98,.016,o.b||c1);for(const e of[-.44,.44])q.g(boxG(.025,2,.035),e,1,.016,0x6a7070);q.g(boxG(.905,.025,.035),0,2,.016,0x6a7070);for(let k=0;k<7;k++)q.g(boxG(.5,.018,.012),0,.3+k*.05,.032,0x4a5050);q.g(cylG(.014,.014,.03,8),.33,1,.036,CST,{r:[HP,0,0]});q.p(paper('escm',120,44,(g,w,h)=>{fill(g,'#e8e6de',w,h);g.fillStyle='#3a3a3c';g.textAlign='center';fit(g,'Staff only',w/2,30,w-20,24)}),0,1.62,.029,.24,.09);const v=on_(xc+1.1,0,z1,d>0?0:PI);v.g(boxG(.92,.62,.02),0,.62,.016,0x6a7070);for(let k=0;k<9;k++)v.g(boxG(.84,.03,.02),0,.36+k*.064,.028,0x3c4244,{r:[.5,0,0]})}
 /* short glass ends beside the landing, up to the edge of the opening */
 if(o.side)for(const s of[-1,1]){const a=xc+s*OW,b=xc+s*(OW+o.side),z=z0+d*12;solid(Math.min(a,b),6,z-.05,Math.max(a,b),7.05,z+.05);rod('plain',b-s*.02,6,z,7.05,.02,o.rail);rod('plain',a+s*.03,6,z,7.05,.02,o.rail);pipe('plain',[a+s*.03,7.05,z],[b-s*.02,7.05,z],.03,o.rail);box('glass',Math.min(a,b)+.05,6.08,z-.006,Math.max(a,b)-.05,6.96,z+.006,0xffffff,air)}}
