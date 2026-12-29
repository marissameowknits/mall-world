#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
#include <stdint.h>
typedef float F;typedef struct{F x,y,z;}V;
static inline V v(F a,F b,F c){V r={a,b,c};return r;}static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}static inline V mul(V a,F s){return v(a.x*s,a.y*s,a.z*s);}static inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}static inline V nrm(V a){return mul(a,1/sqrtf(dot(a,a)+1e-20f));}
typedef struct{V p,e1,e2;int id;}Tri;typedef struct{F lo[3];int a;F hi[3];int n;}Node; /* n>0 leaf */
int NT,NQ,NV,NL,NP;Tri*T;Node*N;int NN;
/* per triangle: albedo3 emis3 flag kind i0 i1 i2 | kind 0: vertex-lit, kind 1: chart quad (i0=quad, i1=half) */
F*alb,*emi;int*tf,*tk,(*ti)[3];F*vp,*vn;int*vz;F*lampv;
typedef struct{V P,A,B,n;int w,h,off,z;}Q;Q*q;F*Ev,*Et,*Ev0,*Et0;uint8_t*bad;long NTX;
typedef struct{F c[3],lo[3],hi[3];}TB;TB*tb;int*ord;
static int build(int b,int e){int me=__sync_fetch_and_add(&NN,1);Node*d=&N[me];F lo[3]={1e9,1e9,1e9},hi[3]={-1e9,-1e9,-1e9},cl[3]={1e9,1e9,1e9},ch[3]={-1e9,-1e9,-1e9};
 for(int i=b;i<e;i++){TB*t=&tb[ord[i]];for(int k=0;k<3;k++){lo[k]=fminf(lo[k],t->lo[k]);hi[k]=fmaxf(hi[k],t->hi[k]);cl[k]=fminf(cl[k],t->c[k]);ch[k]=fmaxf(ch[k],t->c[k]);}}
 memcpy(d->lo,lo,12);memcpy(d->hi,hi,12);int n=e-b;if(n<=3){d->a=b;d->n=n;return me;}
 F best=1e30;int ba=-1,bb=0;enum{B=16};for(int k=0;k<3;k++){F w=ch[k]-cl[k];if(w<1e-6f)continue;int c[B]={0};F l[B][3],h[B][3];for(int i=0;i<B;i++)for(int j=0;j<3;j++){l[i][j]=1e9;h[i][j]=-1e9;}
  for(int i=b;i<e;i++){TB*t=&tb[ord[i]];int s=(int)((t->c[k]-cl[k])/w*B);if(s>=B)s=B-1;c[s]++;for(int j=0;j<3;j++){l[s][j]=fminf(l[s][j],t->lo[j]);h[s][j]=fmaxf(h[s][j],t->hi[j]);}}
  F ra[B];int rc[B];F L[3]={1e9,1e9,1e9},H[3]={-1e9,-1e9,-1e9};int cc=0;for(int i=B-1;i>0;i--){for(int j=0;j<3;j++){L[j]=fminf(L[j],l[i][j]);H[j]=fmaxf(H[j],h[i][j]);}cc+=c[i];F x=H[0]-L[0],y=H[1]-L[1],z=H[2]-L[2];ra[i]=cc?x*y+y*z+z*x:0;rc[i]=cc;}
  for(int j=0;j<3;j++){L[j]=1e9;H[j]=-1e9;}cc=0;for(int i=0;i<B-1;i++){for(int j=0;j<3;j++){L[j]=fminf(L[j],l[i][j]);H[j]=fmaxf(H[j],h[i][j]);}cc+=c[i];if(!cc||!rc[i+1])continue;F x=H[0]-L[0],y=H[1]-L[1],z=H[2]-L[2],s=(x*y+y*z+z*x)*cc+ra[i+1]*rc[i+1];if(s<best){best=s;ba=k;bb=i;}}}
 int m;if(ba<0)m=(b+e)/2;else{F w=ch[ba]-cl[ba];int i=b,j=e-1;while(i<=j){int s=(int)((tb[ord[i]].c[ba]-cl[ba])/w*B);if(s>=B)s=B-1;if(s<=bb)i++;else{int t=ord[i];ord[i]=ord[j];ord[j--]=t;}}m=i;if(m==b||m==e)m=(b+e)/2;}
 build(b,m);int r=build(m,e);N[me].a=r;N[me].n=0;return me;}
static inline uint32_t rn(uint32_t*s){*s^=*s<<13;*s^=*s>>17;*s^=*s<<5;return*s;}static inline F rf(uint32_t*s){return(rn(s)>>8)*(1.f/16777216);}
/* closest hit; any=1 stops at first blocker. flags: 1 glass 2 leaves 4 sky */
static int hit(V o,V d,F tmax,int any,int pass,uint32_t*rs,F*to,F*uo,F*vo){F ix=1/d.x,iy=1/d.y,iz=1/d.z;int st[64],sp=0,c=0,best=-1;F t=tmax;
 for(;;){Node*n=&N[c];
  if(n->n){for(int i=n->a;i<n->a+n->n;i++){Tri*T1=&T[i];V p=cross(d,T1->e2);F de=dot(T1->e1,p);if(fabsf(de)<1e-9f)continue;F f=1/de;V s=sub(o,T1->p);F u=dot(s,p)*f;if(u<0||u>1)continue;V qq=cross(s,T1->e1);F w=dot(d,qq)*f;if(w<0||u+w>1)continue;F tt=dot(T1->e2,qq)*f;if(tt<=1e-4f||tt>=t)continue;int fl=tf[T1->id];if(fl&pass)continue;if((fl&2)&&rf(rs)<.5f)continue;if(any)return T1->id;t=tt;best=T1->id;*uo=u;*vo=w;}
   if(!sp)break;c=st[--sp];continue;}
  int l=c+1,r=n->a;F tl,tr;
  #define SL(k,out){Node*m=&N[k];F a=(m->lo[0]-o.x)*ix,b=(m->hi[0]-o.x)*ix,mn=fminf(a,b),mx=fmaxf(a,b);a=(m->lo[1]-o.y)*iy;b=(m->hi[1]-o.y)*iy;mn=fmaxf(mn,fminf(a,b));mx=fminf(mx,fmaxf(a,b));a=(m->lo[2]-o.z)*iz;b=(m->hi[2]-o.z)*iz;mn=fmaxf(mn,fminf(a,b));mx=fminf(mx,fmaxf(a,b));out=(mx>=fmaxf(mn,0)&&mn<t)?mn:1e30f;}
  SL(l,tl)SL(r,tr)if(tl>tr){F x=tl;tl=tr;tr=x;int y=l;l=r;r=y;}if(tl>1e29f){if(!sp)break;c=st[--sp];continue;}if(tr<1e29f)st[sp++]=r;c=l;}
 *to=t;return best;}
static void basis(V n,V*a,V*b){F s=n.z>=0?1:-1,k=-1/(s+n.z),m=n.x*n.y*k;*a=v(1+s*n.x*n.x*k,s*m,-s*n.x);*b=v(m,s+n.y*n.y*k,-n.y);}
enum{CON,DEPT,FOOD,RIVER,CINE,WATER,HOTEL,SCHOOL,BEACH,WIND,HOLLIS,WELDON,BRIGHT};F amb[13][3];
static void direct(V P,V n,int z,int two,uint32_t*s,F*E,int J){
 for(int i=0;i<NL;i++){F*l=lampv+i*9;V L=v(l[0]-P.x,l[1]-P.y,l[2]-P.z);F R=l[6]*1.2f,d2=dot(L,L);if(d2>R*R)continue;int c=(int)l[7];if(c>=0&&z!=DEPT&&z!=WIND)continue;F d=sqrtf(d2)+1e-4f,nl=dot(L,n)/d;if(two)nl=fabsf(nl)*.6f+.25f;if(nl<-.12f)continue;F x=d/R,w=(1-x*x)*(1-x*x)/(1+9*x*x)*1.75f,sum=0,rad=fminf(.32f,l[6]*.03f);if(w<.004f)continue;
  for(int j=0;j<J;j++){V o=v(l[0]+(rf(s)*2-1)*rad,l[1]+(rf(s)*2-1)*rad,l[2]+(rf(s)*2-1)*rad),D=sub(o,P);F dd=sqrtf(dot(D,D))+1e-4f;D=mul(D,1/dd);F q=two?nl:dot(D,n);if(q<=0)continue;F a,b,t;if(hit(P,D,fmaxf(.02f,dd-.3f-rad*.5f),1,1|8,s,&t,&a,&b)<0)sum+=q;}
  sum*=w/J;if(c>=0)E[3+c]+=sum*(l[3]+l[4]+l[5])/3;else{E[0]+=l[3]*sum;E[1]+=l[4]*sum;E[2]+=l[5]*sum;}}
 if(z==BEACH){V D=z==CON?nrm(v(.42f+(rf(s)-.5f)*.03f,.8f,.34f+(rf(s)-.5f)*.03f)):nrm(v(1,.3f+(rf(s)-.5f)*.02f,.08f+(rf(s)-.5f)*.02f));F q=two?fabsf(dot(D,n))*.6f+.25f:dot(D,n);if(q>0){F tm=z==CON?(16.2f-P.y)/D.y:(65.7f-P.x)/D.x,a,b,t;if(tm>0&&hit(P,D,tm,1,1|4|8,s,&t,&a,&b)<0){F k=z==CON?2.7f:1.7f;E[0]+=q*k;E[1]+=q*k*.6f;E[2]+=q*k*.3f;}}}}
static void sky(int z,V d,F*o){if(z==HOTEL){o[0]=.5f;o[1]=.42f;o[2]=.33f;return;}if(z==RIVER){F h=fmaxf(0,1-fabsf(d.y)*3.2f);o[0]=.06f+.5f*h*(.6f+.4f*d.z);o[1]=.09f+.24f*h;o[2]=.15f+.16f*h;}else if(z==BEACH){F h=fmaxf(0,1-fabsf(d.y)*1.6f);o[0]=.42f+.75f*h;o[1]=.48f+.36f*h;o[2]=.5f+.12f*h;}else{o[0]=1.05f;o[1]=.86f;o[2]=.74f;}}
static void lookup(int id,F u,F w,F*o){if(tk[id]){Q*c=&q[ti[id][0]];F a,b;if(!ti[id][1]){a=u+w;b=w;}else{a=u;b=u+w;}
  /* halves: 0:(0,0)(1,0)(1,1)  1:(0,0)(1,1)(0,1) */
  if(c->w<=0){for(int k=0;k<6;k++)o[k]=0;return;}int x=(int)(a*c->w),y=(int)(b*c->h);if(x>=c->w)x=c->w-1;if(y>=c->h)y=c->h-1;if(x<0)x=0;if(y<0)y=0;memcpy(o,Et0+(c->off+(long)y*c->w+x)*6,24);}
 else{F*a=Ev0+ti[id][0]*6L,*b=Ev0+ti[id][1]*6L,*c=Ev0+ti[id][2]*6L;for(int k=0;k<6;k++)o[k]=a[k]*(1-u-w)+b[k]*u+c[k]*w;}}
static F gather(V P,V n,int z,int two,int S,uint32_t*s,F*E){V a,b;basis(n,&a,&b);F r1=rf(s),r2=rf(s);int back=0;F ao=0;for(int k=0;k<6;k++)E[k]=0;
 for(int i=0;i<S;i++){F u=(i+r1)/S,p=6.2831853f*fmodf(i*.61803399f+r2,1),r=sqrtf(u),h=sqrtf(1-u);V d=add(add(mul(a,r*cosf(p)),mul(b,r*sinf(p))),mul(n,h));if(two&&(i&1))d=mul(d,-1);F t,x,y;int id=hit(P,d,150,0,1,s,&t,&x,&y);if(id<0){ao+=1;continue;}
  ao+=fminf(1,t/5);if(tf[id]&4){F c[3];sky(z,d,c);for(int k=0;k<3;k++)E[k]+=c[k];continue;}V gn=cross(sub(v(0,0,0),v(0,0,0)),d);(void)gn;Tri*tr=0;(void)tr;
  F o[6];lookup(id,x,y,o);F*al=alb+id*3,*em=emi+id*3;F lum=(al[0]+al[1]+al[2])/3;if(!(tf[id]&16)&&t<.6f){/* inside something? */if(tf[id]&32)back++;}
  for(int k=0;k<3;k++)E[k]+=al[k]*o[k]+em[k];for(int k=3;k<6;k++)E[k]+=lum*o[k];}
 ao/=S;for(int k=0;k<6;k++)E[k]/=S;for(int k=0;k<3;k++)E[k]+=amb[z][k]*.3f*ao;return ao;}
int pass_,SR;long nextc;static long NJ;
static void*work(void*u){uint32_t s=0x9e3779b9u^(uint32_t)(size_t)u*7919u;for(;;){long c=__sync_fetch_and_add(&nextc,1);if(c>=NJ)break;s^=(uint32_t)(c*2654435761u);rn(&s);
 if(c<NQ){Q*c1=&q[c];if(c1->w<=0)continue;for(int y=0;y<c1->h;y++)for(int x=0;x<c1->w;x++){V P=add(add(add(c1->P,mul(c1->A,(x+.5f)/c1->w)),mul(c1->B,(y+.5f)/c1->h)),mul(c1->n,.012f));F*E=Et+(c1->off+(long)y*c1->w+x)*6;if(pass_==0)direct(P,c1->n,c1->z,0,&s,E,4);else{F ao=gather(P,c1->n,c1->z,0,SR,&s,E);bad[c1->off+(long)y*c1->w+x]=ao<.012f;}}}
 else{long a=(c-NQ)*512,b=a+512;if(b>NV)b=NV;for(long i=a;i<b;i++){V n=v(vn[i*3],vn[i*3+1],vn[i*3+2]);int two=vz[i]>>8&1,z=vz[i]&255;if(vz[i]>>9&1)continue;V P=add(v(vp[i*3],vp[i*3+1],vp[i*3+2]),mul(n,.015f));if(pass_==0)direct(P,n,z,two,&s,Ev+i*6,4);else gather(P,n,z,two,(int)(SR*1.6f),&s,Ev+i*6);}}}return 0;}
static void run(int p){pass_=p;nextc=0;NJ=NQ+(NV+511)/512;pthread_t t[8];for(long i=0;i<2;i++)pthread_create(&t[i],0,work,(void*)(i+1+p*10));for(int i=0;i<2;i++)pthread_join(t[i],0);}
static void blur(F*E,int R,F sg){F*tmp=malloc(6*4L*4000*1200);(void)tmp;for(int c=0;c<NQ;c++){Q*k=&q[c];if(k->w<=0)continue;long n=(long)k->w*k->h;F*o=malloc(n*24);for(int y=0;y<k->h;y++)for(int x=0;x<k->w;x++){F a[6]={0},w=0;for(int j=-R;j<=R;j++)for(int i=-R;i<=R;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=k->w||Y>=k->h)continue;long id=k->off+(long)Y*k->w+X;if(bad[id])continue;F g=expf(-(i*i+j*j)*sg);w+=g;for(int m=0;m<6;m++)a[m]+=g*E[id*6+m];}for(int m=0;m<6;m++)o[((long)y*k->w+x)*6+m]=w>0?a[m]/w:-1;}
  /* fill covered texels from the nearest good ones */
  for(int it=0;it<24;it++){int left=0;for(int y=0;y<k->h;y++)for(int x=0;x<k->w;x++){F*d=o+((long)y*k->w+x)*6;if(d[0]>=0)continue;F a[6]={0};int m=0;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){int X=x+i,Y=y+j;if(X<0||Y<0||X>=k->w||Y>=k->h)continue;F*e=o+((long)Y*k->w+X)*6;if(e[0]>=0){m++;for(int r=0;r<6;r++)a[r]+=e[r];}}if(m)for(int r=0;r<6;r++)d[r]=a[r]/m;else left++;}if(!left)break;}
  for(long i=0;i<n*6;i++)if(o[i]<0)o[i]=0;memcpy(E+k->off*6,o,n*24);free(o);}free(tmp);}
static uint32_t*vis;static F*pv;static int npv;static void*pvs(void*u){uint32_t s=77777u*(uint32_t)((size_t)u+3);for(;;){long c=__sync_fetch_and_add(&nextc,1);if(c>=npv)break;V o=v(pv[c*3],pv[c*3+1],pv[c*3+2]);s^=(uint32_t)c*2654435761u;for(int i=0;i<700;i++){F z=rf(&s)*2-1,p=rf(&s)*6.28318f,r=sqrtf(1-z*z);V d=v(r*cosf(p),z,r*sinf(p));F t,a,b;int id=hit(o,d,150,0,1,&s,&t,&a,&b);if(id>=0)vis[id]=1;}}return 0;}
static void*rd(FILE*f,size_t n){void*p=malloc(n+16);if(fread(p,1,n,f)!=n){fprintf(stderr,"short\n");exit(1);}return p;}
int main(int ac,char**av){FILE*f=fopen(av[2],"rb");int h[5];fread(h,4,5,f);NT=h[0];NQ=h[1];NV=h[2];NL=h[3];NP=h[4];fread(amb,4,39,f);F*tp=rd(f,NT*36L);alb=rd(f,NT*12L);emi=rd(f,NT*12L);tf=rd(f,NT*4L);tk=rd(f,NT*4L);ti=rd(f,NT*12L);vp=rd(f,NV*12L);vn=rd(f,NV*12L);vz=rd(f,NV*4L);lampv=rd(f,NL*36L);q=rd(f,NQ*sizeof(Q));F*pr=rd(f,NP*16L);fclose(f);
 tb=malloc(NT*sizeof(TB));ord=malloc(NT*4L);for(int i=0;i<NT;i++){ord[i]=i;for(int k=0;k<3;k++){F a=tp[i*9+k],b=tp[i*9+3+k],c=tp[i*9+6+k];tb[i].lo[k]=fminf(a,fminf(b,c));tb[i].hi[k]=fmaxf(a,fmaxf(b,c));tb[i].c[k]=(tb[i].lo[k]+tb[i].hi[k])/2;}}
 N=malloc(sizeof(Node)*(2L*NT+4));build(0,NT);T=malloc(NT*sizeof(Tri));for(int i=0;i<NT;i++){F*p=tp+ord[i]*9L;T[i].p=v(p[0],p[1],p[2]);T[i].e1=v(p[3]-p[0],p[4]-p[1],p[5]-p[2]);T[i].e2=v(p[6]-p[0],p[7]-p[1],p[8]-p[2]);T[i].id=ord[i];}free(tb);
 if(av[1][0]=='p'){pv=(F*)0;FILE*g=fopen(av[4],"rb");fread(&npv,4,1,g);pv=rd(g,npv*12L);fclose(g);vis=calloc(NT,4);nextc=0;pthread_t t[2];for(long i=0;i<2;i++)pthread_create(&t[i],0,pvs,(void*)i);for(int i=0;i<2;i++)pthread_join(t[i],0);g=fopen(av[3],"wb");fwrite(vis,4,NT,g);fclose(g);return 0;}
 SR=atoi(av[4]);NTX=0;for(int i=0;i<NQ;i++)if(q[i].w>0){long e=q[i].off+(long)q[i].w*q[i].h;if(e>NTX)NTX=e;}fprintf(stderr,"texels %ld verts %d tris %d\n",NTX,NV,NT);
 F*Dv=calloc(NV*6L,4),*Dt=calloc(NTX*6,4);Ev0=calloc(NV*6L,4);Et0=calloc(NTX*6,4);bad=calloc(NTX,1);Ev=Dv;Et=Dt;run(0);fprintf(stderr,"direct done\n");
 F*Iv=calloc(NV*6L,4),*It=calloc(NTX*6,4);memcpy(Ev0,Dv,NV*24L);memcpy(Et0,Dt,NTX*24);Ev=Iv;Et=It;run(1);blur(It,2,.28f);fprintf(stderr,"bounce 1\n");
 for(long i=0;i<NV*6L;i++)Ev0[i]=Dv[i]+Iv[i];for(long i=0;i<NTX*6;i++)Et0[i]=Dt[i]+It[i];run(1);blur(It,2,.2f);fprintf(stderr,"bounce 2\n");blur(Dt,1,1.1f);
 for(long i=0;i<NV*6L;i++)Dv[i]+=Iv[i];for(long i=0;i<NTX*6;i++)Dt[i]+=It[i];
 F*Pr=calloc(NP*18L,4);memcpy(Ev0,Dv,NV*24L);memcpy(Et0,Dt,NTX*24);uint32_t s=5;for(int i=0;i<NP;i++){V P=v(pr[i*4],pr[i*4+1],pr[i*4+2]);int z=(int)pr[i*4+3];V ns[6]={{0,1,0},{1,0,0},{-1,0,0},{0,0,1},{0,0,-1},{0,-1,0}};for(int k=0;k<6;k++){F E[6]={0},G[6];direct(P,ns[k],z,0,&s,E,6);gather(P,ns[k],z,0,96,&s,G);int o=k==0?0:k==5?2:1;F w=o==1?.25f:1;for(int m=0;m<6;m++)Pr[i*18+o*6+m]+=(E[m]+G[m])*w;}}
 f=fopen(av[3],"wb");fwrite(Dv,4,NV*6L,f);fwrite(Dt,4,NTX*6,f);fwrite(Pr,4,NP*18L,f);fclose(f);return 0;}
