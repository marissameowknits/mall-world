/* Mall World: one surface shader for everything solid, plus water, glass, sky and the final picture */
const SH={};
SH.head=`precision highp float;precision highp sampler2D;
#ifndef MSK
#define MSK 1.
#endif
uniform vec4 uPo;uniform float uPm;
uniform vec3 uCam;uniform vec3 uFog;uniform vec2 uFN;uniform float uPass,uH,uT,uMir,uRefl;uniform vec2 uRes;uniform vec3 uF;uniform float uRk;
uniform sampler2D tRefl;uniform samplerCube tEnv,tEnv2;uniform float uEk;uniform vec3 uDk;
/* what shiny things see: when you have moved on, the new view fades in over the old one */
vec4 envL(vec3 r,float l){vec4 a=textureLod(tEnv,r,l);if(uEk<.999)a=mix(textureLod(tEnv2,r,l),a,uEk);return a;}
/* lights that have gone out, from a line onwards */
uniform vec4 uBl[8];uniform int uBn;uniform float uSd;
float dk(vec3 w){float k=(1.-uDk.z*.985*smoothstep(-.7,.7,(w.x-uDk.x)*uDk.y))*uSd;for(int i=0;i<8;i++){if(i>=uBn)break;vec4 b=uBl[i];vec2 q=w.xz-b.xy;if(b.z<0.)q.x*=.22;float r=abs(b.z);/* a whole section of the main hall, or one round patch */k*=1.-b.w*(1.-smoothstep(r*(b.z<0.?.6:.3),r*1.06,length(q)));}return k;}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.0125229;}
void portal(vec3 w){if(uPm<.5)return;float dz=w.z-uCam.z;vec2 p=uCam.xy+(w.xy-uCam.xy)*((uPo.w-uCam.z)/dz);bool i=dz>0.&&(uCam.z>uPo.w-.12||p.x>uPo.x&&p.x<uPo.y&&abs(p.y)<uPo.z);if(i==(uPm>1.5))discard;}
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
uniform sampler2D tNoise;uniform float uFine,uWr,uCw,uLb,uFr;uniform vec4 uCs[9];uniform int uCn;varying vec3 vW,vN,vC,vL,vK;varying vec2 vU,vLm,vRM;varying float vId;uniform float uEM;
#ifdef TEXD
uniform sampler2D tMap;
#endif
#ifdef MTX
/* mannequins: a picture of slopes and shade, printed or woven cloth, and worn paint */
uniform sampler2D tMn;uniform vec4 uFb[3];uniform vec3 uP2[3];uniform float uRib,uWear;uniform vec3 uTop,uSide,uBot;
float ln_(float x,float a,float b){float w=fwidth(x)*.75+1e-4;x=fract(x);return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x))+smoothstep(a-w,a+w,x-1.);}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
vec3 cloth(vec4 fb,vec2 q,vec3 a,vec3 b,float D){float t=fb.x;vec3 c=a;vec2 p=q/fb.y;
if(t>.5&&t<1.5){float u=ln_(p.x,.08,.44),v=ln_(p.y,.08,.44),tw=.5+.5*sin((q.x+q.y)*2100.)*(1.-smoothstep(.8,2.,D));c=mix(c,b,u*.46+(tw-.5)*u*.2);c=mix(c,b,v*.46-(tw-.5)*v*.2);c=mix(c,vec3(.72,.66,.5),(ln_(p.x,.68,.715)+ln_(p.y,.68,.715))*.5);c=mix(c,a*.25,(ln_(p.x,.9,.94)+ln_(p.y,.9,.94))*.35);}
else if(t>1.5&&t<2.5){float x=fb.w>.75&&fb.z<.5?p.y:fb.z>.5?(p.x+p.y):p.y;c=mix(c,b,ln_(x,.0,.36));}
else if(t>2.5&&t<3.5){float k=0.;for(int i=0;i<2;i++){vec2 g=fract(p+float(i)*.5)-.5;float d=length(g),w=fwidth(p.x)+fwidth(p.y);k=max(k,1.-smoothstep(.17-w,.17+w,d));}c=mix(c,b,k);}
else if(t>3.5&&t<4.5){c=mix(c,b,ln_(p.x,.46,.54)*(.5+.3*sin(q.y*2400.)*(1.-smoothstep(.5,1.5,D))));}
else if(t>4.5&&t<5.5){float z=abs(fract(p.x)-.5)*2.,s=.5+.5*sin((q.y/.0065+z*1.7)*6.2832),f=1.-smoothstep(1.2,4.5,D);float n=textureLod(tNoise,q*3.1,log2(D*2.+1.)).r;c=mix(c,b,mix(.42,s,f*.8)*.75+(n-.5)*.5);}
else if(t>5.5&&t<6.5){vec2 g=floor(p),f=fract(p)-.5,h=h2(g);vec2 o=f-(h-.5)*.34;float an=h.x*6.28,ca=cos(an),sa=sin(an),R=length(o),A=atan(o.y,o.x)+an,w=fwidth(p.x)+fwidth(p.y)+.01;float S_=.7+.5*h.y;vec2 l=mat2(ca,-sa,sa,ca)*o;float lf=1.-smoothstep(.9-w*4.,1.1+w*4.,length((l-vec2(.3*S_,.02))/vec2(.16,.055)))+1.-smoothstep(.9-w*4.,1.1+w*4.,length((l+vec2(.24*S_,.12))/vec2(.13,.05)));c=mix(c,mix(vec3(.05,.12,.06),a,.25),clamp(lf,0.,1.)*.8);float pt=(.105+.095*pow(abs(cos(A*2.5)),.55))*S_,fl=1.-smoothstep(pt-w,pt+w,R);c=mix(c,b*(.75+.5*R/max(pt,.01))*mix(vec3(1.),vec3(1.05,.8,.8),step(.6,h.y)),fl);c=mix(c,vec3(.75,.5,.12),1.-smoothstep(.045*S_-w,.045*S_+w,R));}
else if(t>6.5){float s=.5+.5*sin((q.x+q.y*.8)*2900.),f=1.-smoothstep(.7,2.2,D);float n=textureLod(tNoise,q*vec2(1.9,.5)+.2,log2(D+1.)).g;c=a*(.82+.36*n)*mix(1.,.72+.5*s,f);c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.7,1.8,1.9),smoothstep(.45,.85,n)*.3);}
if(fb.z>.5&&fb.z<1.5&&t<1.5){float f=1.-smoothstep(1.4,4.2,D),y=q.y/.0078+abs(fract(q.x/.0072)-.5)*1.15,s=.5+.5*cos(y*6.2832),e=smoothstep(.0,.16,abs(fract(q.x/.0072)-.0)*(1.-fract(q.x/.0072))*4.);c*=1.-(1.-s*.62-.38*e)*.5*f-.05;}
else if(fb.z>1.5){float n=textureLod(tNoise,q*9.,log2(D*3.+1.)).b-.5;c*=1.+n*.35;}
else if(t<6.5){float s=sin(q.x*3600.)*sin(q.y*3600.);c*=1.+.09*s*(1.-smoothstep(.5,1.6,D));}
return c;}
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
#if defined(POOL)||defined(PUDDLE)||defined(CAUS)
uniform sampler2D tWater;
#endif
#ifdef NLS
uniform vec4 uLp[NLS],uLc[NLS];uniform int uLn;/* the lamps nearest to you: place and reach, colour and brightness */
/* your shadow: you are a handful of rounded rods, and a lamp is hidden behind them by as much as they cover of it */
uniform vec4 uBd[NBD*2];uniform int uBq;
float rod(vec3 p,vec3 L,float dl,vec3 a,vec3 b,float r){vec3 ba=b-a,oa=p-a;float oad=dot(oa,L),dba=dot(L,ba),bb=dot(ba,ba),ob=dot(oa,ba);float q=max(bb-dba*dba,1e-5);float t=clamp((-oad*bb+dba*ob)/q,.0,dl),h=clamp((ob+t*dba)/bb,0.,1.);t=clamp(dot(a+ba*h-p,L),.0,dl);float d=length(a+ba*h-p-L*t)-r,w=.16*t/dl+.01;return smoothstep(-w,w,d);}
#endif
void main(){portal(vW);vec3 V=uCam-vW;float D=length(V);V/=D;
#ifdef NEAR
if(D<2.2){float h=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(h>(D-.7)/1.5)discard;}
#endif
vec3 al=lin(vC);float ro=vRM.x,me=vRM.y;vec3 N=normalize(vN);
#ifdef MTX
vec3 mt=texture2D(tMn,vU).xyz;float mao=mt.z;int mk=int(vId+.5);
if(D<17.){vec2 ms=(mt.xy*255.-127.5)/127.5;ms*=1.25;ms/=max(1.,length(ms)/.96);float mz=sqrt(max(1.-dot(ms,ms),.04));vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 a=cross(dy,N),b=cross(N,dx),t=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;float iv=inversesqrt(max(max(dot(t,t),dot(bt,bt)),1e-16));N=normalize(N*mz+(t*ms.x+bt*ms.y)*iv*(1.-smoothstep(10.,17.,D)));}
if(mk==1)al=cloth(uFb[0],vLm,al,lin(uP2[0]),D);else if(mk==2)al=cloth(uFb[1],vLm,al,lin(uP2[1]),D);else if(mk==5)al=cloth(uFb[2],vLm,al,lin(uP2[2]),D);
else if(mk==3){if(uRib>.5){float f=1.-smoothstep(1.6,5.,D),s=.5+.5*cos(vLm.x/.0088*6.2832);al*=1.-.42*(1.-s)*f-.08;}else al*=1.+.07*sin(vLm.x*3600.)*sin(vLm.y*3600.)*(1.-smoothstep(.5,1.6,D));}

#ifdef YOU
else if(mk==6){float s1=textureLod(tNoise,vec2(vLm.x*11.,vLm.y*.55),log2(D*3.+1.)).r,s2=textureLod(tNoise,vec2(vLm.x*29.+.3,vLm.y*1.1),log2(D*6.+1.)).g;al*=.45+1.1*s1*(.6+.8*s2);ro=clamp(ro+(s2-.5)*.4,.25,.8);}
else if(mk==0){float g=textureLod(tNoise,vLm*2.1,log2(D+1.)).r-.5;al*=1.+g*.14;al*=mix(vec3(1.),vec3(1.12,.86,.82),smoothstep(.45,.75,textureLod(tNoise,vLm*4.+.2,log2(D*2.+1.)).g)*.35);}
#else
else if(mk==0){/* paint: yellowed, scuffed, and chipped down to the plaster */float g=textureLod(tNoise,vLm*.9+uWear*.7,log2(D+1.)).r,g2=textureLod(tNoise,vLm*3.7+.3,log2(D*2.+1.)).g,g3=textureLod(tNoise,vLm*vec2(9.,2.)+.6,log2(D*3.+1.)).b;al*=1.-uWear*.34*smoothstep(.42,.75,g);al*=mix(vec3(1.),vec3(1.,.93,.79),uWear*.8*smoothstep(.3,.7,g2));float ch=smoothstep(.735,.755,g2*.62+g*.38+uWear*.085)*step(.45,uWear);al=mix(al,vec3(.17,.155,.135),ch*.85);ro=mix(.3+.25*uWear*g3,.95,ch);al*=1.-.25*uWear*smoothstep(.62,.7,g3);}
#endif
al*=mix(.62,1.,mao);
#endif

#ifdef CARD
vec4 tx=texture2D(tMap,vU,uLb);if(tx.a<.42)discard;al*=lin(tx.rgb);if(dot(N,V)<-.2)N=-N;
#else
#ifdef TEXD
al*=lin(texture2D(tMap,vU,uLb).rgb);
#endif
#endif
float cl=0.;
/* nothing real is one flat colour: wear, dust and hand marks, finer up close */
vec3 wa=abs(vN);vec2 wq=wa.y>wa.x&&wa.y>wa.z?vW.xz:wa.x>wa.z?vW.zy:vW.xy;float w1=0.,w2=0.;bool fine=uFine>.5&&uPass<.5;if(fine){w1=textureLod(tNoise,wq*.083,log2(D)*.5).r-.5;w2=textureLod(tNoise,wq*.61+.37,log2(D*.7+1.)).g-.5;}
#ifdef CLOTH
cl=1.;
#endif
#ifdef MTX
cl=mk==1||mk==2||mk==3||mk==5?1.:0.;
#elif defined(PID)
cl=(vId>.5&&vId<2.5)||(vId>4.5&&vId<5.5)?1.:0.;
#endif
#if (defined(CLOTH)||defined(PID))&&!defined(MTX)
if(cl>.5&&D<5.){vec3 aw=abs(normalize(vN));vec2 q=aw.y>.75?vW.xz:aw.x>aw.z?vW.zy:vW.xy;float wv=sin(q.x*640.+sin(q.y*640.)*.6)*sin(q.y*640.);al*=1.+.13*wv*(1.-smoothstep(1.2,4.5,D));}
#endif
float f0=.04;if(me>.5)ro=mix(ro,.62,smoothstep(3.,20.,D));
#if !defined(NRM)&&!defined(CARD)
if(fine){float w3=D<9.?(textureLod(tNoise,wq*2.7+.11,log2(D+1.)).b-.5)*(1.-smoothstep(3.,9.,D)):0.;al*=1.+(w2*.13+w3*.1)*(1.-me*.6)*uWr;ro=clamp(ro+(w2*.5+w3*.45)*mix(.35,.16,me),.04,1.);}
#endif
#ifdef NRM
vec3 nt=texture2D(tNrm,vU).xyz;ro=clamp(nt.z*uMat.y+w1*.17+w2*.12,.03,1.);f0=uMat.z;al*=1.+w1*.2+w2*.09;
#ifdef PUDDLE
float ns=texture2D(tNoise,vW.xz*.041).r*.62+texture2D(tNoise,vW.xz*.17).g*.38;float wet=smoothstep(.505,.545,ns)*step(.8,N.y);nt.xy=mix(nt.xy,vec2(.5),wet);ro=mix(ro,.02,wet);al*=1.-.55*wet;
#endif
if(D<30.){vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);vec3 a=cross(dy,N),b=cross(N,dx);vec3 t=a*ux.x+b*uy.x,bt=a*ux.y+b*uy.y;float iv=inversesqrt(max(max(dot(t,t),dot(bt,bt)),1e-12));vec2 q=(nt.xy*2.-1.)*uMat.x*(1.-smoothstep(16.,30.,D));N=normalize(N+(t*q.x-bt*q.y)*iv);}
#endif
#if !defined(NRM)&&!defined(CARD)
if(dot(N,V)<0.&&gl_FrontFacing==false)N=-N;
#endif
vec3 E;
#ifdef MTX
{float ny=N.y*uMir;E=(ny>0.?mix(uSide,uTop,ny*ny):mix(uSide,uBot,ny*ny))*mix(.3,1.,mao);}
#elif defined(LM)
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
vec2 p=vW.xz*.23;float ca=texture2D(tWater,p+uT*vec2(.021,.013)).b+texture2D(tWater,p*1.31-uT*vec2(.017,.02)).b;ca*=ca*.5;E*=(.75+ca*.9);al*=vec3(.62,.95,.98);
#endif
#ifdef CAUS
/* light thrown up off the water: strongest just above it, faint on the ceiling */
if(uPass<.5&&D<30.){float h=vW.y+.16;vec2 p=wa.y>.6?vW.xz:vec2(wa.x>wa.z?vW.z:vW.x,vW.y*.8);p*=.21;float ca=texture2D(tWater,p+uT*vec2(.013,.008)).b+texture2D(tWater,p*1.31-uT*vec2(.010,.013)).b;ca*=ca*.5;E*=1.+(ca*1.25-.42)*exp(-max(h,0.)*.75)*(1.-smoothstep(16.,30.,D))*uCw;}
#endif
#ifndef PID
/* what the figures standing about keep the light from */
if(uCn>0&&uPass<.5){float q=0.,up=smoothstep(.5,.9,abs(N.y));for(int i=0;i<9;i++){if(i>=uCn)break;vec3 d=vW-uCs[i].xyz;float r2=dot(d.xz,d.xz);if(r2>2.6||d.y<-.25||d.y>1.9)continue;q+=uCs[i].w*mix(.42*exp(-r2*4.5)*(1.-smoothstep(1.1,1.9,d.y)),(.62*exp(-r2*17.)+.36*exp(-r2*2.6))*(1.-smoothstep(.02,.3,abs(d.y))),up);}E*=1.-min(q,.82);}
#endif
float eL=dot(E,vec3(.3,.55,.15));
#ifdef NLS
/* the baked light knows how much, the nearest lamps know from where: grain and seams get a light and a dark side, and shiny things a highlight */
vec3 sS=vec3(0.);float fd=1.-smoothstep(13.,24.,D);
if(uPass<.5&&uLn>0&&fd>0.){vec3 Ng=normalize(vN);if(dot(Ng,V)<0.)Ng=-Ng;float sE=0.,sB=0.,sO=0.;bool nr=uBq>0&&D<9.&&abs(vW.y-uBd[0].y)<4.;for(int i=0;i<NLS;i++){if(i>=uLn)break;vec3 L=uLp[i].xyz-vW;float d2=dot(L,L),x=d2/(uLp[i].w*uLp[i].w);if(x>1.)continue;float d=sqrt(d2);L/=d;float w=(1.-x)*(1.-x)/(1.+9.*x)*1.75,g=max(dot(L,Ng),0.),b=max(dot(L,N),0.);sE+=uLc[i].w*w*g;sB+=uLc[i].w*w*b;float vis=1.;
if(nr&&i<NSH&&g>.02&&rod(vW,L,d,uBd[0].xyz-vec3(0.,.8,0.),uBd[0].xyz+vec3(0.,.75,0.),.62)<.999){for(int j=0;j<NBD;j++)vis*=rod(vW+Ng*.01,L,d,uBd[j*2].xyz,uBd[j*2+1].xyz,uBd[j*2].w);sO+=uLc[i].w*w*g*(1.-vis);}
if(b*g>0.){vec3 H=normalize(L+V);float a=clamp(ro*ro+.07/(d+.3),.02,1.),a2=a*a,nh=max(dot(N,H),0.),q=nh*nh*(a2-1.)+1.,vh=max(dot(V,H),0.),k=a*.5+.03,nv=max(dot(N,V),.02);vec3 f=mix(vec3(f0),al,me);f+=(1.-f)*pow(1.-vh,5.);sS+=vis*uLc[i].rgb*w*b*f*min(a2/(q*q)*.25/((nv*(1.-k)+k)*(b*(1.-k)+k)),60.);}}
float mk=smoothstep(.22,.75,eL/(sE+.004));sS*=mk*fd;if(sO>0.)E*=1.-.92*clamp(sO/(max(sE,eL*.8)+.004),0.,1.);if(sE>.002)E*=1.+(clamp(sB/sE,.45,1.6)-1.)*clamp(sE*mk/(eL+.004),0.,.85)*fd*.5;}
#endif
vec3 c=al*E*(1.-me);
if(uPass<.5){float nv=clamp(dot(N,V),0.,1.),fr=pow(1.-nv,5.);vec3 F=mix(vec3(f0),al,me);F+=(max(vec3(1.-ro),F)-F)*fr;vec3 Rr=reflect(-V,N);
float el=ro*6.5;
#ifdef PLANAR
if(uRefl<.5&&me<.3&&N.y>.6)el=max(el,3.6);/* no live reflection: a soft glow instead of a wrong picture */
#endif
vec3 en=envL(Rr,el).rgb;float av=max(dot(envL(Rr,7.).rgb,vec3(.3,.55,.15)),.04);vec3 sp=en*mix(1.,clamp(eL/av,0.,2.2),me>.5?.55:.8);
#ifdef PLANAR
float pk=uRefl*(1.-smoothstep(.05,.4,abs(vW.y-uH)))*smoothstep(.7,.95,normalize(vN).y);if(pk>.01){vec2 s=gl_FragCoord.xy/uRes+vec2(N.x,N.z)*mix(.045,.012,ro);
#ifdef TAA
float ig=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uFr),hr=min(textureLod(tRefl,s,3.).a,9.);hr=min(hr,min(textureLod(tRefl,s+vec2(0.,.03),4.).a,9.)*1.6+.05);
/* the lacquer on top is smoother than the wood under it: a clear image near the foot of things, long soft streaks under lamps and signs */
float rg=ro*.62,ln=hr/max(V.y,.06),bl=ln*rg*rg*.55/(D+ln)*uRes.y*.66*uRk+ro*.7,lo=clamp(log2(max(bl,1.))-.7,0.,7.),st=bl*clamp(.5/max(V.y,.1),1.2,4.6)/(uRes.y*uRk);vec3 pr=vec3(0.);for(int i=0;i<NRF;i++){float o=(float(i)+ig)/float(NRF)*2.-1.;pr+=min(textureLod(tRefl,s+vec2(0.,o*abs(o)*.35*st+o*.65*st),lo).rgb,vec3(7.));}pr*=1.3/float(NRF);
#else
vec3 pr=textureLod(tRefl,s,ro*ro*14.+.6*ro+min(D*.02,.5)*ro).rgb;
#endif
sp=mix(sp,pr,pk);
#ifdef NLS
sS*=1.-pk*.9;
#endif
}
#endif
#ifdef MTX
sp*=mix(.25,1.,mao);
#endif
c=c*(1.-F*(1.-me))+sp*F*(1.-.55*ro*(1.-me));if(cl>.5)c+=al*E*pow(1.-nv,2.5)*.32;
#ifdef NLS
c+=min(sS,vec3(9.));
#endif
}
else c+=al*me*E*.7;
gl_FragColor=vec4(min(fogged(c,D),vec3(24.))*dk(vW),uPass>.5?abs(vW.y-uH):MSK);}`;
SH.picV='varying vec3 vW,vN;varying vec2 v;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}';
SH.pic=SH.head+`varying vec3 vW,vN;varying vec2 v;uniform sampler2D tMap;uniform vec3 uGain;void main(){portal(vW);vec3 V=uCam-vW;float D=length(V);V/=D;vec3 c=lin(texture2D(tMap,v).rgb)*uGain;vec3 r=envL(reflect(-V,vN),3.2).rgb;c+=r*(.03+.4*pow(1.-clamp(dot(vN,V),0.,1.),5.))*step(uPass,.5);gl_FragColor=vec4(fogged(c,D)*dk(vW),uPass>.5?abs(vW.y-uH):1.);}`;
/* the cinema screen: an old print that has been run too many times */
SH.screen=SH.head+`varying vec2 v;uniform sampler2D tV,tL;uniform float uM,uV,uFade;
float h1(float n){return fract(sin(n*91.7)*4375.85);}float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float f=floor(uT*12.),k=h1(f),s=h1(f+3.);vec2 u=v+(vec2(k,s)-.5)*vec2(.0022,.004);if(h1(floor(uT*.4))>.8)u.y+=sin(uT*9.)*.002;
vec3 c=uM>.5?texture2D(tL,u).rgb*2.:lin(texture2D(tV,u).rgb)*uV;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.12)*vec3(1.06,1.,.88);
vec2 q=(v-.5)*vec2(1.,.9);c*=1.-dot(q,q)*1.5;c*=.9+.1*k;
for(int i=0;i<3;i++){float a=float(i),x=h1(floor(f*.25)+a*7.3),on=step(.55,h1(floor(f*.25)+a*3.1));float w=abs(v.x-x-.004*sin(v.y*9.+f));c+=on*smoothstep(.0011,.0002,w)*.10*(.4+h2(vec2(f,floor(v.y*40.))));}
for(int i=0;i<4;i++){float a=float(i);vec2 p=vec2(h1(f*1.7+a),h1(f*2.3+a*5.))-v;p.x*=2.25;float d=length(p+.006*sin(p.yx*300.+a*9.));c*=1.-step(.5,h1(f+a*11.))*smoothstep(.012*h1(f*.7+a)+.002,.0,d)*.8;}
float g=h2(floor(v*vec2(720.,320.))+f*.37)-.5;c=max(c+g*(.018+.055*sqrt(max(l,0.))),0.)+.004;
gl_FragColor=vec4(fogged(c*uFade*vec3(2.6),distance(uCam,vec3(37.8,13.2,-9.))*.3),.5);}`;
/* emissive things */
SH.glow=SH.head+`varying vec3 vW,vN,vC;varying vec2 vU;uniform vec3 uGain;uniform vec3 uFl;
#ifdef TEXD
uniform sampler2D tMap;
#endif
void main(){portal(vW);float D=distance(uCam,vW);vec3 c=lin(vC);
#ifdef TEXD
c*=lin(texture2D(tMap,vU).rgb);
#endif
#ifdef NEON
vec3 V=normalize(uCam-vW);float f=abs(dot(normalize(vN),V));c=c*2.4+vec3(1.)*pow(f,3.)*max(max(c.r,c.g),c.b)*.9;
#endif
gl_FragColor=vec4(fogged(c*uGain*uFl,D*.7)*dk(vW),uPass>.5?abs(vW.y-uH):1.);}`;
SH.glass=SH.head+`varying vec3 vW,vN,vL;void main(){portal(vW);vec3 V=uCam-vW;float D=length(V);V/=D;vec3 N=normalize(vN);if(dot(N,V)<0.)N=-N;float f=.045+.95*pow(1.-clamp(dot(N,V),0.,1.),5.);vec3 r=envL(reflect(-V,N),.6).rgb;float a=clamp(f*.9+.035,0.,.9);gl_FragColor=vec4((r*f*.8+vec3(.004,.007,.0068))/a,a);}`;
/* water: clear when you look straight down, deeper in colour the further you look along it, with rings around whatever floats in it */
SH.water=SH.head+`varying vec3 vW;uniform sampler2D tWater;uniform vec2 uFlow;uniform vec3 uDeep;uniform float uClear;uniform vec4 uRp[7];
#ifdef POOLS
uniform vec3 uPb[6];uniform float uPk[6];/* how bright and how deep each room is */
#endif
void main(){portal(vW);vec3 V=uCam-vW;float D=length(V);V/=D;vec2 p=vW.xz;
vec2 a=texture2D(tWater,p*.16-uFlow*uT*.16).xy*2.-1.,b=texture2D(tWater,p*.37-uFlow*uT*.3+vec2(uT*.02,.3)).xy*2.-1.,e=texture2D(tWater,p*.055-uFlow*uT*.05+vec2(.4,uT*.008)).xy*2.-1.;vec2 n=(a*.5+b*.34+e*.5)*.5;
for(int i=0;i<7;i++){vec4 q=uRp[i];vec2 g=p-q.xy;float L=length(g);if(L<7.&&L>.05)n+=g/L*cos(L*12.-uT*6.)*q.z*exp(-abs(L-q.w)*1.15)*smoothstep(.2,.8,L);}
n/=1.+D*.05;vec3 N=normalize(vec3(n.x,1.,n.y));float nv=clamp(dot(N,V),0.,1.),F=.025+.975*pow(1.-nv,5.);
vec3 r=envL(reflect(-V,N),1.).rgb;if(uRefl>.5&&abs(vW.y-uH)<.6){vec2 s=gl_FragCoord.xy/uRes+n*vec2(.07,.13)/(1.+D*.02),o=vec2(0.,.012+.05/(1.+D*.25));r=textureLod(tRefl,s,.6).rgb*.44+textureLod(tRefl,s+o,1.2).rgb*.28+textureLod(tRefl,s-o,1.2).rgb*.28;}
float ck=1.;vec3 dc=uDeep;
#ifdef POOLS
{int k=int(clamp((-26.-vW.x)/24.,0.,5.99));ck=uPk[k];dc*=uPb[k];}
#endif
float Tr=exp(-uClear*ck*.7/max(V.y,.12)),al=clamp(1.-Tr*(1.-F),0.,1.);vec3 c=(dc*(1.-F)*(1.-Tr)+r*F*1.1)/max(al,.01);gl_FragColor=vec4(fogged(c,D)*dk(vW),al);}`;
/* moving things, lit from the probe grid */
SH.dvs=`precision highp float;uniform vec3 uQo,uQs;varying vec3 vW,vN,vC,vL,vK;varying vec2 vU,vLm,vRM;varying float vId;
#ifdef INSL
attribute vec3 iT,iS,iB,iC;
#define uTop iT
#define uSide iS
#define uBot iB
#else
uniform vec3 uTop,uSide,uBot;
#endif
#include <common>
#include <skinning_pars_vertex>
uniform float uMir;
#ifdef PID
attribute float pid;
#ifdef YOU
uniform vec3 uPal[12];
#else
uniform vec3 uPal[8];
#endif
uniform float uHide;varying float vRY;
#ifdef MTX
attribute vec2 u2;
#endif
#else
attribute vec4 nrm;attribute vec4 col;
#endif
void main(){vec3 transformed;vec3 objectNormal;
#ifdef PID
transformed=position;objectNormal=normal;int k=int(pid+.5);vC=uPal[k];vRM=vec2(k==0?.5:k==3?.5:k==4?.34:.92,0.);vId=pid;vRY=(k==0||k==1||k==3)?1.:0.;
#ifdef MTX
vRY=0.;vRM=vec2(k==0?.34:k==4?.5:k==6?.3:k==7?.5:.9,k==6?1.:0.);
#ifdef YOU
vRM=vec2(k==0?.52:k==4?.38:k==5?.3:k==6?.46:k==7?.28:k==8?.36:k>8?.08:.9,k==7?1.:0.);vRY=k==2||k==4||k==5||position.y<.4?0.:1.;if(k==3&&position.y<.3)vC=uPal[10];
#endif
#endif
#else
transformed=position*uQs+uQo;objectNormal=nrm.xyz;vC=col.rgb;vRM=vec2(nrm.w,col.a);vId=0.;
#ifdef INSL
if(min(col.r,min(col.g,col.b))>.965)vC=iC;
#endif
#endif
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
mat4 M=modelMatrix;
#ifdef USE_INSTANCING
M=M*instanceMatrix;
#endif
vec4 w=M*vec4(transformed,1.);vW=w.xyz;vN=normalize(mat3(M)*objectNormal);vec3 n=vN;n.y*=uMir;vL=n.y>0.?mix(uSide,uTop,n.y*n.y):mix(uSide,uBot,n.y*n.y);vK=vec3(0.);vU=vec2(0.);vLm=vec2(0.);
#ifdef MTX
vU=uv;vLm=u2;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`;
SH.dfs=SH.fs.replace('void main(){',`#ifdef PID
varying float vRY;uniform float uHide;
#endif
void main(){
#ifdef PID
if(uHide>.5&&vRY>.5)discard;
#endif
`).replace('vec3 al=lin(vC);float ro=vRM.x,me=vRM.y;','vec3 al=lin(vC);float ro=vRM.x,me=vRM.y;if(me>.3&&me<.7){gl_FragColor=vec4(fogged(al*2.6,D),uPass>.5?abs(vW.y-uH):MSK);return;}');
SH.quadW='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
SH.quad='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
SH.down='precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 a=texture2D(t,v).rgb*.5;a+=(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v-vec2(px.x,-px.y)).rgb)*.125;if(first>.5){a=min(a,vec3(12.));float l=max(a.r,max(a.g,a.b));a*=smoothstep(.75,2.1,l);}gl_FragColor=vec4(a,1.);}';
SH.up='precision highp float;varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=texture2D(t,v+px*vec2(float(i),float(j))).rgb*(i==0?2.:1.)*(j==0?2.:1.);gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.);}';
/* depth: how far away each point of the picture is */
SH.dep='uniform highp sampler2D tD;uniform vec2 nf;float dz(vec2 u){float d=texture2D(tD,u).r;if(d<=0.)d=1.;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}';
/* half size: how closed-in every corner is (alpha), and the glow that lamps leave in the dusty air (colour) */
SH.air='precision highp float;varying vec2 v;'+SH.dep+`uniform vec2 px,tn;uniform vec3 rX,rY,rZ;uniform vec4 hL[NHZ];uniform vec3 hC[NHZ];uniform int hN;uniform float aoR,fo;
vec3 vp(vec2 u){vec2 s=vec2(textureSize(tD,0));u=(floor(u*s)+.5)/s;float z=dz(u);return vec3((u*2.-1.)*tn*z,z);}
void main(){vec3 p=vp(v);float ao=1.;
if(p.z<45.){vec3 l=vp(v-vec2(px.x,0.)),r=vp(v+vec2(px.x,0.)),d=vp(v-vec2(0.,px.y)),u=vp(v+vec2(0.,px.y));vec3 ax=abs(l.z-p.z)<abs(r.z-p.z)?p-l:r-p,ay=abs(d.z-p.z)<abs(u.z-p.z)?p-d:u-p;vec3 n=normalize(cross(ax,ay));if(dot(n,p)>0.)n=-n;
float rs=min(aoR/(p.z*tn.y)*.5,.16),o=0.,f=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))+fo)*6.2832;float as=px.x/px.y;
if(rs>px.y*1.5){for(int i=0;i<NAO;i++){float k=(float(i)+.5)/float(NAO),a=f+float(i)*2.39996;vec2 q=v+vec2(cos(a)*as,sin(a))*rs*k*(.35+.65*k);vec3 e=vp(q)-p;float dd=dot(e,e),h=dot(e,n)-.004*p.z-.012;o+=max(h,0.)/(dd+.018)*pow(max(1.-dd/(aoR*aoR),0.),1.5)*sqrt(k)*2.;}ao=clamp(1.-o*aoR*1.05/float(NAO),0.,1.);
#ifdef NAS
float r2=min(.13/(p.z*tn.y)*.5,.12);if(r2>px.y*1.6){o=0.;for(int i=0;i<NAS;i++){float k=(float(i)+.5)/float(NAS),a=f*1.7+1.+float(i)*2.39996;vec3 e=vp(v+vec2(cos(a)*as,sin(a))*r2*k)-p;float dd=dot(e,e),h=dot(e,n)-.0015*p.z-.002;o+=max(h,0.)/(dd+.0009)*pow(max(1.-dd/.0169,0.),1.5)*2.;}ao*=mix(1.,clamp(1.-o*.13*.8/float(NAS),0.,1.),smoothstep(px.y*1.6,px.y*4.,r2));}
#endif
ao=mix(ao*ao*.45+ao*.55,1.,smoothstep(24.,45.,p.z));}}
vec3 dir=rZ+rX*(v.x*2.-1.)*tn.x+rY*(v.y*2.-1.)*tn.y;float len=length(dir),T=p.z*len;dir/=len;vec3 h=vec3(0.);
for(int i=0;i<NHZ;i++){if(i>=hN)break;vec3 L=hL[i].xyz;float b=dot(dir,L),c=dot(L,L),t=clamp(b,0.,T),m=c-2.*b*t+t*t,R=hL[i].w;float w=max(1.-m/(R*R),0.);if(w<=0.)continue;float q=sqrt(max(c-b*b,0.)+.09);h+=hC[i]*w*w*(atan((T-b)/q)+atan(b/q))/q;}
h/=1.+dot(h,vec3(.3,.55,.15))*.55;gl_FragColor=vec4(h,ao);}`;
/* smooth it without crossing edges */
SH.airB='precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 px;'+SH.dep+'void main(){float z=dz(v),W=0.;vec4 s=vec4(0.);for(int y=0;y<NBL;y++)for(int x=0;x<NBL;x++){vec2 u=v+(vec2(float(x),float(y))-float(NBL-1)*.5)*px;float w=1./(.02+abs(dz(u)-z)/(z*.06+.01));s+=texture2D(t,u)*w;W+=w;}gl_FragColor=s/W;}';
/* how bright the view is overall, followed slowly the way eyes do */
SH.eye='precision highp float;uniform sampler2D t,o;uniform float k;void main(){float s=0.;for(int y=0;y<8;y++)for(int x=0;x<8;x++){vec2 u=(vec2(float(x),float(y))+.5)/8.;s+=log(clamp(dot(texture2D(t,u).rgb,vec3(.25,.6,.15)),.004,3.));}s=exp(s/64.);float p=texture2D(o,vec2(.5)).r;gl_FragColor=vec4(p>0.?mix(p,s,k):s,0.,0.,1.);}';
/* the final picture: air and corners, glow, eyes, film */
SH.comp='precision highp float;varying vec2 v;uniform sampler2D t,b;uniform float ex,bl,tm,gr,asp,sat;uniform vec3 wb;\n#ifdef AIR\nuniform sampler2D tE,tM;uniform float key,sh,at;uniform vec2 opx;'+SH.dep+'uniform mat4 M;uniform vec2 tn;\n#endif\n'+`
vec3 cv(vec3 c){return(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);}
vec3 film(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(mix(B*cv(A*c),cv(c),.6),0.,1.);}
void main(){vec3 c=texture2D(t,v).rgb;
#ifdef AIR
/* an open shutter: what moves past you smears a little, the way it does for an eye or a camera */
if(sh>0.&&texture2D(tM,v).a>max(at,.7)){float z=dz(v);vec4 p=M*vec4((v*2.-1.)*tn*z,-z,1.);vec2 mv=(v-(p.xy/p.w*.5+.5))*sh;float l=length(mv/opx);if(l>1.){mv*=min(1.,.045/max(length(mv),1e-5));float j=.5+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+tm*7.31)-.5)*clamp(length(mv/opx)/float(NMB)-1.4,0.,1.);vec3 s=vec3(0.);for(int i=0;i<NMB;i++)s+=texture2D(t,clamp(v+mv*((float(i)+j)/float(NMB)-.5),vec2(.0005),vec2(.9995))).rgb;c=mix(c,s/float(NMB),clamp(l-1.,0.,1.));}}
c*=clamp(pow(key/max(texture2D(tE,vec2(.5)).r,.01),.22),.84,1.2);
#endif
c+=texture2D(b,v).rgb*bl;c*=ex*wb;vec2 q=(v-.5)*vec2(min(asp,1.25),1.);c*=1.-dot(q,q)*.62-pow(dot(q,q),2.)*.55;c=film(c*1.5);
float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c*=mix(vec3(.94,1.015,1.03),vec3(1.,1.008,.97),smoothstep(0.,.42,l));c=clamp(c,0.,1.);
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));vec3 h3=fract(vec3(gl_FragCoord.xyx)*.1031+tm*.173);h3+=dot(h3,h3.yzx+33.33);float n=fract((h3.x+h3.y)*h3.z);gl_FragColor=vec4(c+(n-.5)*gr,1.);}`;
/* last step on a computer: smooth the stair steps that are left, then bring back fine detail */
SH.edge='precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,v).rgb,a=texture2D(t,v+vec2(-.5,-.5)*px).rgb,b=texture2D(t,v+vec2(.5,-.5)*px).rgb,c=texture2D(t,v+vec2(-.5,.5)*px).rgb,d=texture2D(t,v+vec2(.5,.5)*px).rgb;float A=L(a),B=L(b),C=L(c),D=L(d),M=L(m),lo=min(M,min(min(A,B),min(C,D))),hi=max(M,max(max(A,B),max(C,D)));vec3 o=m;if(hi-lo>max(.045,hi*.13)){vec2 e=vec2((C+D)-(A+B),(A+C)-(B+D));e=clamp(e/(min(abs(e.x),abs(e.y))+max((A+B+C+D)*.03,.008)),-6.,6.)*px;vec3 r=.5*(texture2D(t,v-e/6.).rgb+texture2D(t,v+e/6.).rgb),s=r*.5+.25*(texture2D(t,v-e*.5).rgb+texture2D(t,v+e*.5).rgb);float S=L(s);o=S<lo||S>hi?r:s;}else{vec3 n=texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb+texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb;o=clamp(m+(m*4.-n)*.11,0.,1.);}gl_FragColor=vec4(o,1.);}';

/* a mirror you are standing near: the store behind you, drawn from the other side of the glass */
SH.mirV='varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
SH.mirF=SH.head+`varying vec2 vU;varying vec3 vW;uniform sampler2D tMir;uniform float uA;void main(){vec3 c=texture2D(tMir,gl_FragCoord.xy/uRes).rgb;vec2 e=min(vU,1.-vU);float d=smoothstep(0.,.03,min(e.x*.7,e.y));c*=vec3(.86,.9,.88)*(.72+.28*d);c+=vec3(.012);gl_FragColor=vec4(min(fogged(c,distance(uCam,vW)*.5),vec3(24.)),uA);}`;

/* ---------- a steadier, finer picture ---------- */
/* air and corners laid over the picture */
SH.lit='precision highp float;varying vec2 v;uniform sampler2D t,tA;uniform float hz;uniform vec2 px;'+SH.dep+`void main(){vec4 m=texture2D(t,v);vec3 c=m.rgb;float z=dz(v),W=0.;vec4 a=vec4(0.);vec2 g=(floor(v/px-.5)+.5)*px,f=(v-g)/px;for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec2 o=vec2(float(x),float(y)),u=g+o*px,q=mix(1.-f,f,o);float w=(q.x*q.y+.02)/(.02+abs(dz(u)-z)/(z*.05+.01));a+=texture2D(tA,u)*w;W+=w;}a/=W;
float lm=max(c.r,max(c.g,c.b));vec3 ao=mix(pow(vec3(a.a),vec3(.94,1.,1.05)),vec3(1.),smoothstep(.8,2.2,lm));gl_FragColor=vec4(min(c*ao+a.rgb*hz,vec3(24.)),clamp(m.a,0.,1.));}`;
/* where each point was in the picture before: M goes from this view straight to the last one */
SH.was='uniform mat4 M;uniform vec2 tn;vec2 was(vec2 u,float z){vec4 p=M*vec4((u*2.-1.)*tn*z,-z,1.);return p.xy/p.w*.5+.5;}';
/* every picture is drawn a hair to one side of the last, and they are added up as you move. That gives smooth edges, calm grain and more detail than one picture holds */
SH.taa='precision highp float;varying vec2 v;uniform sampler2D t,h;uniform vec2 px,opx,jit;uniform float rs,k0,at;'+SH.dep+SH.was+`
vec3 tY(vec3 c){c=max(c,0.);c/=1.+max(c.r,max(c.g,c.b));return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}
vec3 tR(vec3 y){float a=y.x-y.z;vec3 c=max(vec3(a+y.y,y.x+y.z,a-y.y),0.);return c/max(1.-max(c.r,max(c.g,c.b)),.03);}
vec4 cr(vec2 u){vec2 p=u/opx,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(c-1.)*opx,b=(c+2.)*opx,m=(c+w2/w)*opx;
vec4 o=textureLod(h,m,0.)*w.x*w.y+textureLod(h,vec2(a.x,m.y),0.)*w0.x*w.y+textureLod(h,vec2(b.x,m.y),0.)*w3.x*w.y+textureLod(h,vec2(m.x,a.y),0.)*w.x*w0.y+textureLod(h,vec2(m.x,b.y),0.)*w.x*w3.y;return max(o/(w.x*w.y+w0.x*w.y+w3.x*w.y+w.x*w0.y+w.x*w3.y),0.);}
void main(){vec2 q=v/px+jit,b=floor(q)+.5;vec3 s=vec3(0.),m1=s,m2=s;float W=0.,zn=1e9,am=1.,wm=0.;vec2 zu=v;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=b+vec2(float(x),float(y)),p=o*px,d=o-q;vec4 c=textureLod(t,p,0.);if(isnan(c.r+c.g+c.b))c.rgb=vec3(0.);vec3 k=tY(c.rgb);float w=exp(-2.29*dot(d,d)),z=dz(p);s+=k*w;W+=w;wm=max(wm,w);m1+=k;m2+=k*k;if(z<zn){zn=z;zu=p-jit*px;am=c.a;}}
s/=W;m1/=9.;vec3 sd=sqrt(max(m2/9.-m1*m1,0.));vec2 vel=am<at?vec2(0.):zu-was(zu,zn),hu=v-vel;float n=0.;vec3 o=s;
if(rs<.5&&hu.x>0.&&hu.y>0.&&hu.x<1.&&hu.y<1.){vec4 H=cr(hu);bool ok=H.a>=0.&&H.a<99.&&H.r+H.g+H.b<1e4;n=ok?H.a:0.;vec3 y=ok?tY(H.rgb):s,e=sd*mix(1.5,1.05,clamp(length(vel/opx)*.2,0.,1.))+.0015,d=y-m1,a=abs(d/e);float mx=max(a.x,max(a.y,a.z));if(mx>1.){y=m1+d/mx;n/=1.+(mx-1.)*.35;}
float a_=max(1./(n+1.),k0);if(am>.25&&am<.75)a_=max(a_,.28);if(n>1.)a_*=clamp(wm*1.25,.3,1.);o=mix(y,s,a_);}
/* one bad point must never stay and spread */vec3 r=tR(o);if(isnan(r.x+r.y+r.z)||isinf(r.x+r.y+r.z)){r=vec3(0.);n=0.;}gl_FragColor=vec4(r,min(n+1.,20.));}`;
/* and a little of the sharpness back, least where it is sharp already */
SH.cas='precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 m=texture2D(t,v).rgb,a=texture2D(t,v+vec2(0.,px.y)).rgb,b=texture2D(t,v-vec2(0.,px.y)).rgb,c=texture2D(t,v+vec2(px.x,0.)).rgb,d=texture2D(t,v-vec2(px.x,0.)).rgb,lo=min(m,min(min(a,b),min(c,d))),hi=max(m,max(max(a,b),max(c,d))),w=-sqrt(clamp(min(lo,1.-hi)/max(hi,1e-3),0.,1.))*k;gl_FragColor=vec4(clamp((m+(a+b+c+d)*w)/(1.+4.*w),0.,1.),1.);}';
