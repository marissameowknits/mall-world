/* Mall World: one surface shader for everything solid, plus water, glass, sky and the final picture */
const SH={};
SH.head=`precision highp float;precision highp sampler2D;
uniform vec3 uCam;uniform vec3 uFog;uniform vec2 uFN;uniform float uPass,uH,uT,uMir,uRefl;uniform vec2 uRes;uniform vec3 uF;
uniform sampler2D tRefl;uniform samplerCube tEnv;
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}
vec3 fogged(vec3 c,float d){float f=clamp((d-uFN.x)/(uFN.y-uFN.x),0.,1.);return mix(c,uFog,1.-exp(-f*f*3.2));}`;
SH.vs=`precision highp float;uniform vec3 uQo,uQs;attribute vec4 nrm;attribute vec4 col;
varying vec3 vW,vN,vC,vL,vK;varying vec2 vU,vLm,vRM;varying float vId;
#ifdef UVS
attribute vec2 uv0;uniform vec2 uUl,uUs;
#endif
#ifdef LM
attribute vec2 lm;
#else
attribute vec4 lit;uniform float uEM;
#ifdef CIRC
attribute vec4 cir;
#endif
#endif
void main(){vec4 w=modelMatrix*vec4(position*uQs+uQo,1.);vW=w.xyz;vN=mat3(modelMatrix)*nrm.xyz;vC=col.rgb;vRM=vec2(nrm.w,col.a);vK=vec3(0.);vL=vec3(0.);vU=vec2(0.);vLm=vec2(0.);vId=0.;
#ifdef UVS
vU=uv0*uUs+uUl;
#endif
#ifdef LM
vLm=lm;
#else
vL=lit.rgb*lit.rgb*uEM;
#ifdef CIRC
vK=cir.rgb*cir.rgb*uEM;
#endif
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`;
SH.fs=SH.head+`
varying vec3 vW,vN,vC,vL,vK;varying vec2 vU,vLm,vRM;varying float vId;uniform float uEM;
#ifdef TEXD
uniform sampler2D tMap;
#endif
#ifdef NRM
uniform sampler2D tNrm;uniform vec3 uMat;/* bump, roughness scale, reflectivity */
#endif
#ifdef LM
uniform sampler2D tLm;
#ifdef CIRC
uniform sampler2D tLk;
#endif
#endif
#if defined(POOL)||defined(PUDDLE)
uniform sampler2D tWater,tNoise;
#endif
void main(){vec3 V=uCam-vW;float D=length(V);V/=D;
#ifdef NEAR
if(D<2.2){float h=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(h>(D-.7)/1.5)discard;}
#endif
vec3 al=lin(vC);float ro=vRM.x,me=vRM.y;vec3 N=normalize(vN);
#ifdef CARD
vec4 tx=texture2D(tMap,vU);if(tx.a<.42)discard;al*=lin(tx.rgb);if(dot(N,V)<-.2)N=-N;
#else
#ifdef TEXD
al*=lin(texture2D(tMap,vU).rgb);
#endif
#endif
float cl=0.;
#ifdef CLOTH
cl=1.;
#endif
#ifdef PID
cl=(vId>.5&&vId<2.5)||(vId>4.5&&vId<5.5)?1.:0.;
#endif
#if defined(CLOTH)||defined(PID)
if(cl>.5&&D<5.){vec3 aw=abs(normalize(vN));vec2 q=aw.y>.75?vW.xz:aw.x>aw.z?vW.zy:vW.xy;float wv=sin(q.x*640.+sin(q.y*640.)*.6)*sin(q.y*640.);al*=1.+.13*wv*(1.-smoothstep(1.2,4.5,D));}
#endif
float f0=.04;if(me>.5)ro=mix(ro,.62,smoothstep(3.,20.,D));
#ifdef NRM
vec3 nt=texture2D(tNrm,vU).xyz;ro=nt.z*uMat.y;f0=uMat.z;
#ifdef PUDDLE
float ns=texture2D(tNoise,vW.xz*.041).r*.62+texture2D(tNoise,vW.xz*.17).g*.38;float wet=smoothstep(.505,.545,ns)*step(.8,N.y);nt.xy=mix(nt.xy,vec2(.5),wet);ro=mix(ro,.02,wet);al*=1.-.55*wet;
#endif
if(D<30.){vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 a=cross(dy,N),b=cross(N,dx);vec3 t=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;float iv=inversesqrt(max(max(dot(t,t),dot(bt,bt)),1e-12));vec2 q=(nt.xy*2.-1.)*uMat.x*(1.-smoothstep(16.,30.,D));N=normalize(N+(t*q.x-bt*q.y)*iv);}
#endif
#if !defined(NRM)&&!defined(CARD)
if(dot(N,V)<0.&&gl_FrontFacing==false)N=-N;
#endif
vec3 E;
#ifdef LM
vec3 l=texture2D(tLm,vLm).rgb;E=l*l*uEM;
#ifdef CIRC
vec3 k=texture2D(tLk,vLm).rgb;k*=k*uEM;E+=k.r*uF.x*vec3(.94,1.05,.9)+k.g*uF.y*vec3(1.08,1.,.84)+k.b*uF.z*vec3(.9,1.01,1.09);
#endif
#else
E=vL;
#ifdef CIRC
E+=vK.r*uF.x*vec3(.94,1.05,.9)+vK.g*uF.y*vec3(1.08,1.,.84)+vK.b*uF.z*vec3(.9,1.01,1.09);
#endif
#endif
#ifdef POOL
vec2 p=vW.xz*.23;float ca=texture2D(tWater,p+uT*vec2(.021,.013)).b+texture2D(tWater,p*1.31-uT*vec2(.017,.02)).b;ca*=ca*.5;E*=(.75+ca*.9);al*=vec3(.5,.92,.98);
#endif
vec3 c=al*E*(1.-me);float eL=dot(E,vec3(.3,.55,.15));
if(uPass<.5){float nv=clamp(dot(N,V),0.,1.),fr=pow(1.-nv,5.);vec3 F=mix(vec3(f0),al,me);F+=(max(vec3(1.-ro),F)-F)*fr;vec3 Rr=reflect(-V,N);
vec3 en=textureLod(tEnv,Rr,ro*6.5).rgb;float av=max(dot(textureLod(tEnv,Rr,7.).rgb,vec3(.3,.55,.15)),.04);vec3 sp=en*mix(1.,clamp(eL/av,0.,2.2),me>.5?.55:.8);
#ifdef PLANAR
float pk=uRefl*(1.-smoothstep(.05,.4,abs(vW.y-uH)))*smoothstep(.7,.95,normalize(vN).y);if(pk>.01){vec2 s=gl_FragCoord.xy/uRes+vec2(N.x,N.z)*mix(.045,.012,ro);vec3 pr=textureLod(tRefl,s,ro*ro*14.+.6*ro+min(D*.02,.5)*ro).rgb;sp=mix(sp,pr,pk);}
#endif
c=c*(1.-F*(1.-me))+sp*F*(1.-.55*ro*(1.-me));if(cl>.5)c+=al*E*pow(1.-nv,2.5)*.32;
#ifdef CAR
if(me>.8&&me<.96){c+=al*E*.85;vec3 cg=normalize(vN);if(dot(cg,V)<0.)cg=-cg;float cv=clamp(dot(cg,V),0.,1.),cf=.05+.95*pow(1.-cv,5.);c=c*(1.-cf)+textureLod(tEnv,reflect(-V,cg),.4).rgb*cf;}
#endif
}
else c+=al*me*E*.7;
gl_FragColor=vec4(min(fogged(c,D),vec3(24.)),1.);}`;
/* emissive things */
SH.glow=SH.head+`varying vec3 vW,vN,vC;varying vec2 vU;uniform vec3 uGain;uniform vec3 uFl;
#ifdef TEXD
uniform sampler2D tMap;
#endif
void main(){float D=distance(uCam,vW);vec3 c=lin(vC);
#ifdef TEXD
c*=lin(texture2D(tMap,vU).rgb);
#endif
#ifdef NEON
vec3 V=normalize(uCam-vW);float f=abs(dot(normalize(vN),V));c=c*2.4+vec3(1.)*pow(f,3.)*max(max(c.r,c.g),c.b)*.9;
#endif
gl_FragColor=vec4(fogged(c*uGain*uFl,D*.7),1.);}`;
SH.sky=SH.head+`varying vec3 vW;uniform sampler2D tSky;uniform float uSk;void main(){vec3 d=normalize(vW-uCam);d.y*=uMir;vec2 u=vec2(fract(atan(d.x,d.z)/6.2831853),asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=lin(textureLod(tSky,u,0.).rgb);c+=c*smoothstep(.97,1.,c.g)*1.2;gl_FragColor=vec4(c*uSk,1.);}`;
SH.glass=SH.head+`varying vec3 vW,vN,vL;void main(){vec3 V=uCam-vW;float D=length(V);V/=D;vec3 N=normalize(vN);if(dot(N,V)<0.)N=-N;float f=.045+.95*pow(1.-clamp(dot(N,V),0.,1.),5.);vec3 r=textureLod(tEnv,reflect(-V,N),.6).rgb;float a=clamp(f*.9+.035,0.,.9);gl_FragColor=vec4((r*f+vec3(.02,.035,.034))/a,a);}`;
/* water: clear when you look straight down, deeper in colour the further you look along it, with rings around whatever floats in it */
SH.carGlass=SH.head+`varying vec3 vW,vN;void main(){vec3 V=uCam-vW;float D=length(V);V/=D;vec3 N=normalize(vN);if(dot(N,V)<0.)N=-N;float f=.05+.95*pow(1.-clamp(dot(N,V),0.,1.),5.);vec3 r=textureLod(tEnv,reflect(-V,N),.4).rgb;float a=clamp(.62+f*.4,0.,1.);gl_FragColor=vec4(fogged((r*f+vec3(.004,.005,.005)*(1.-f))/a,D),a);}`;
SH.water=SH.head+`varying vec3 vW;uniform sampler2D tWater;uniform vec2 uFlow;uniform vec3 uDeep;uniform float uClear;uniform vec4 uRp[7];void main(){vec3 V=uCam-vW;float D=length(V);V/=D;vec2 p=vW.xz;
vec2 a=texture2D(tWater,p*.16-uFlow*uT*.16).xy*2.-1.,b=texture2D(tWater,p*.37-uFlow*uT*.3+vec2(uT*.02,.3)).xy*2.-1.,e=texture2D(tWater,p*.055-uFlow*uT*.05+vec2(.4,uT*.008)).xy*2.-1.;vec2 n=(a*.5+b*.34+e*.5)*.5;
for(int i=0;i<7;i++){vec4 q=uRp[i];vec2 g=p-q.xy;float L=length(g);if(L<7.&&L>.05)n+=g/L*cos(L*12.-uT*6.)*q.z*exp(-abs(L-q.w)*1.15)*smoothstep(.2,.8,L);}
n/=1.+D*.05;vec3 N=normalize(vec3(n.x,1.,n.y));float nv=clamp(dot(N,V),0.,1.),F=.025+.975*pow(1.-nv,5.);
vec3 r=textureLod(tEnv,reflect(-V,N),1.).rgb;if(uRefl>.5&&abs(vW.y-uH)<.6){vec2 s=gl_FragCoord.xy/uRes+n*vec2(.07,.13)/(1.+D*.02),o=vec2(0.,.012+.05/(1.+D*.25));r=textureLod(tRefl,s,.6).rgb*.44+textureLod(tRefl,s+o,1.2).rgb*.28+textureLod(tRefl,s-o,1.2).rgb*.28;}
float Tr=exp(-uClear*.7/max(V.y,.12)),al=clamp(1.-Tr*(1.-F),0.,1.);vec3 c=(uDeep*(1.-F)*(1.-Tr)+r*F*1.1)/max(al,.01);gl_FragColor=vec4(fogged(c,D),al);}`;
/* moving things, lit from the probe grid */
SH.dvs=`precision highp float;uniform vec3 uQo,uQs;varying vec3 vW,vN,vC,vL,vK;varying vec2 vU,vLm,vRM;varying float vId;uniform vec3 uTop,uSide,uBot;
#include <common>
#include <skinning_pars_vertex>
uniform float uMir;
#ifdef PID
attribute float pid;uniform vec3 uPal[8];uniform float uHide;varying float vRY;
#else
attribute vec4 nrm;attribute vec4 col;
#endif
void main(){vec3 transformed;vec3 objectNormal;
#ifdef PID
transformed=position;objectNormal=normal;int k=int(pid+.5);vC=uPal[k];vRM=vec2(k==0?.5:k==3?.5:k==4?.34:.92,0.);vId=pid;vRY=(k==0||k==1||k==3)?1.:0.;
#else
transformed=position*uQs+uQo;objectNormal=nrm.xyz;vC=col.rgb;vRM=vec2(nrm.w,col.a);vId=0.;
#endif
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
mat4 M=modelMatrix;
#ifdef USE_INSTANCING
M=M*instanceMatrix;
#endif
vec4 w=M*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(M)*objectNormal);vec3 n=vN;n.y*=uMir;vL=n.y>0.?mix(uSide,uTop,n.y*n.y):mix(uSide,uBot,n.y*n.y);vK=vec3(0.);vU=vec2(0.);vLm=vec2(0.);gl_Position=projectionMatrix*viewMatrix*w;}`;
SH.dfs=SH.fs.replace('void main(){',`#ifdef PID
varying float vRY;uniform float uHide;
#endif
void main(){
#ifdef PID
if(uHide>.5&&vRY>.5)discard;
#endif
`).replace('vec3 al=lin(vC);float ro=vRM.x,me=vRM.y;','vec3 al=lin(vC);float ro=vRM.x,me=vRM.y;if(me>.3&&me<.7){gl_FragColor=vec4(fogged(al*2.6,D),1.);return;}');
SH.quad='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
SH.down='precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 a=texture2D(t,v).rgb*.5;a+=(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v-vec2(px.x,-px.y)).rgb)*.125;if(first>.5){a=min(a,vec3(12.));float l=max(a.r,max(a.g,a.b));a*=smoothstep(.75,2.1,l);}gl_FragColor=vec4(a,1.);}';
SH.up='precision highp float;varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=texture2D(t,v+px*vec2(float(i),float(j))).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.);}';
SH.comp='precision highp float;varying vec2 v;uniform sampler2D t,b;uniform float ex,bl,tm,gr,asp;uniform vec3 wb;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,v).rgb+texture2D(b,v).rgb*bl;c*=ex*wb;vec2 q=(v-.5)*vec2(min(asp,1.25),1.);c*=1.-dot(q,q)*.55;c=aces(c*.78);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.1);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+tm*37.,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(c+(n-.5)*gr,1.);}';

/* a mirror you are standing near: the store behind you, drawn from the other side of the glass */
SH.mirV='varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
SH.mirF=SH.head+`varying vec2 vU;varying vec3 vW;uniform sampler2D tMir;uniform float uA;void main(){vec3 c=texture2D(tMir,gl_FragCoord.xy/uRes).rgb;vec2 e=min(vU,1.-vU);float d=smoothstep(0.,.03,min(e.x*.7,e.y));c*=vec3(.86,.9,.88)*(.72+.28*d);c+=vec3(.012);gl_FragColor=vec4(min(fogged(c,distance(uCam,vW)*.5),vec3(24.)),uA);}`;
