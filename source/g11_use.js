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
