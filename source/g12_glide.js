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
