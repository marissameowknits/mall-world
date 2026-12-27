/* ---------- something at the corner of your eye ---------- */
/* A dark figure stands or keeps pace at the very edge of the view for a few seconds. Turn towards it and it is gone. */
const SHADE={stay:[2.4,4.6],gap:[11,26],first:[7,12]};/* seconds: how long it stays, how long until the next one, the first one */
let shBody,shScene,shCam,shRT;
/* the body is drawn small and flat in a picture of its own, then shown blurred, the way things look when you are not looking at them */
function shadeRig(){shBody=L_.rig('coat',new T.ShaderMaterial({vertexShader:'#include <common>\n#include <skinning_pars_vertex>\nvarying float vH;void main(){vec3 transformed=position;\n#include <skinbase_vertex>\n#include <skinning_vertex>\nvH=transformed.y;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(transformed,1.);}',fragmentShader:'precision highp float;varying float vH;void main(){gl_FragColor=vec4(smoothstep(0.,.5,vH));}'}));
 shScene=new T.Scene();shScene.add(shBody);shCam=new T.OrthographicCamera(-1.15,1.15,2.15,-.15,.1,10);shCam.position.set(0,0,5);shRT=new T.WebGLRenderTarget(128,128,{depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 const g=new T.PlaneGeometry(2.3,2.3);g.translate(0,1,0);const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}',
  fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D t;uniform float a;void main(){float s=0.,w=0.;for(int i=0;i<12;i++){float k=float(i)+.5,r=sqrt(k/12.)*.042,q=k*2.39996;float c=1.-.5*k/12.;s+=c*texture2D(t,v+vec2(cos(q),sin(q))*r,1.5).r;w+=c;}s/=w;gl_FragColor=vec4(vec3(.0025,.0025,.0035),a*smoothstep(.03,.8,s));}',uniforms:{t:{value:shRT.texture},a:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide}));m.visible=false;m.renderOrder=22;return m}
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
  const v=Math.hypot(S.hx,S.hz),pace=v>2.2,first=Math.abs(h.acc)>.03?Math.sign(h.acc):R()<.5?1:-1;/* on the side you are turning away from */
  for(const s of[first,-first]){const a=S.yaw-s*shAng(.86),far=shReach(a,11,pace);if(far<3.2)continue;h.side=s;h.d=Math.min(far-.4,4.2+R()*4.5);h.kind=pace?'pace':'still';h.x=S.x-Math.sin(a)*h.d;h.z=S.z-Math.cos(a)*h.d;h.on=1;h.t=0;h.stay=between(SHADE.stay);h.ph=R()*6;h.cue=0;h.acc=0;h.seen++;break}
  if(!h.on){h.wait=.6;return}}
 h.t+=dt;const out=Math.max(0,h.t-h.stay+.7);
 /* you turned to look: gone at once */
 if(-h.side*h.acc>.06||Math.abs(h.rate)>.75||busy||h.t>h.stay+.5)return shGone();
 let n,pose,turn;if(h.kind=='pace'){n=.87+.03*Math.sin(h.t*1.3+h.ph)+.3*Math.max(0,1-h.t/.5)**2+.5*out*out;const a=S.yaw-h.side*shAng(n),far=shReach(a,h.d+.8,1);if(far<2.4){const early=h.t<1;shGone();if(early)h.wait=1.5+R()*3;return};h.d+=(Math.min(h.d,far-.3)-h.d)*Math.min(1,dt*8);h.x=S.x-Math.sin(a)*h.d;h.z=S.z-Math.cos(a)*h.d;pose=L_.skate(h.ph+h.t*2.2,calm?0:.4);turn=S.yaw+Math.PI}
 else{if(out){const k=out*2.4*dt*3;h.x+=Math.cos(S.yaw)*h.side*k;h.z-=Math.sin(S.yaw)*h.side*k}const dx=h.x-S.x,dz=h.z-S.z,f=-dx*Math.sin(S.yaw)-dz*Math.cos(S.yaw),r=dx*Math.cos(S.yaw)-dz*Math.sin(S.yaw);n=f>.3?Math.abs(r/f)/Math.tan(shAng(1)):9;if(n<.66||n>1.3||Math.hypot(dx,dz)<1.8)return shGone();pose=L_.stand(calm?0:Math.sin(h.t*1.1+h.ph)*.9);turn=Math.atan2(-dx,-dz)}
 const y=floorAt(h.x,h.z,Math.max(S.y,0)+.2);shade.position.set(h.x,(h.kind=='pace'||y<-50?Math.max(S.y,0):y)+.05,h.z);h.n=n;const face=Math.atan2(S.x-h.x,S.z-h.z);shade.rotation.y=face;shadePic(pose,turn-face);
 shade.material.uniforms.a.value=.96*Math.min(1,h.t/.35)*Math.max(0,1-out*.9);shade.visible=true}
