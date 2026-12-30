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
