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
