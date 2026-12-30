import numpy as np, cv2
from PIL import Image
rng=np.random.default_rng(7)
def fbm(n,beta=2.2,sx=1,sy=1,seed=0):
    r=np.random.default_rng(seed);fy=np.fft.fftfreq(n)[:,None]*n*sy;fx=np.fft.rfftfreq(n)[None]*n*sx
    f=np.sqrt(fx*fx+fy*fy);f[0,0]=1;a=f**(-beta/2);a[0,0]=0
    x=np.fft.irfft2(a*np.exp(2j*np.pi*r.random(f.shape)),s=(n,n));x-=x.mean();return (x/x.std()).astype(np.float32)
hx=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
lerp=lambda a,b,t:a+(b-a)*t
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def save(name,alb,h,rough,hs):
    n=alb.shape[0];dx=(np.roll(h,-1,1)-np.roll(h,1,1))*hs*n/512;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*hs*n/512
    l=np.sqrt(dx*dx+dy*dy+1);nr=np.dstack([-dx/l*.5+.5,-dy/l*.5+.5,np.broadcast_to(rough,h.shape)])
    Image.fromarray((np.clip(alb,0,1)*255).astype(np.uint8)).save(f'tex/{name}.jpg',quality=80)
    ni=Image.fromarray((np.clip(nr,0,1)*255).astype(np.uint8))
    if name in('carpet','cosmic','grass','terr'):ni=ni.resize((512,512),Image.LANCZOS)
    ni.save(f'tex/{name}_n.jpg',quality=82,subsampling=0)
def boards(n,cols,pal,dark,seed,gap=1.6,horiz=False,varn=.26,wear=0,ln=(.3,.62)):
    r=np.random.default_rng(seed);w=n/cols;X=np.arange(n);Y=np.arange(n);ci=(X/w).astype(int)%cols;u=(X/w)%1
    bid=np.zeros((n,n),int);dv=np.zeros((n,n),np.float32);k=0;offs=[]
    for c in range(cols):
        cuts=np.sort(((r.random()+np.cumsum(r.uniform(*ln,size=2)))%1)*n) if ln[1]<.8 else np.array([r.random()*n,r.random()*n]);cuts=np.sort(cuts)
        seg=np.searchsorted(cuts,Y,side='right')%2;d=np.min([np.abs((Y-q+n/2)%n-n/2) for q in cuts],0)
        m=ci==c;bid[:,m]=(k+seg)[:,None];dv[:,m]=d[:,None];k+=2
    g1=fbm(n,1.5,.035,1,seed+1) ;g2=fbm(n,1.9,.09,1.4,seed+2);warp=fbm(n,3.2,.25,1.2,seed+3)
    # noise stretched along the board: x frequency high, y low
    g1=fbm(n,1.3,.12,3.4,seed+1);g2=fbm(n,1.8,.2,4.,seed+2);warp=fbm(n,3.4,.5,1.6,seed+3)
    oy=r.integers(0,n,k)[bid];ox=r.integers(0,n,k)[bid];yy=(Y[:,None]+oy)%n;xx=(X[None]+ox)%n
    G1=g1[yy,xx];G2=g2[yy,xx];W=warp[yy,xx];uu=np.broadcast_to(u[None],(n,n))
    fr=r.uniform(2.2,7,k)[bid];ce=r.uniform(-.6,1.6,k)[bid];ring=np.sin((np.abs(uu-ce)*fr+W*.55)*6.28);ring=np.sign(ring)*np.abs(ring)**.7
    P=np.array([hx(p) for p in pal]);base=P[r.integers(0,len(pal),k)]*(1+r.normal(0,.055,(k,1)));A=base[bid]
    D=hx(dark);t=np.clip(.16+.11*ring+.09*G1+.07*G2,0,.8)[...,None];A=lerp(A,D,t*.62)
    pores=np.clip(G1-1.25,0,1);A*=1-.33*pores[...,None]
    e=np.minimum(np.minimum(u,1-u)[None]*w,dv);gr=1-sm(gap*.35,gap*1.5,e);bev=sm(0,gap*3.2,e)
    A=lerp(A,D*.22,gr[...,None]*.93);H=bev*1.5+.05*ring+.05*G1-pores*.18+r.normal(0,.05,k)[bid]
    R=varn+.05*np.abs(G2)+.06*pores+gr*.5+.04*fbm(n,2.6,seed=seed+5)
    if wear:
        s=fbm(n,2.9,seed=seed+8);st=sm(.5,1.7,s);A*=(1-.5*st*wear)[...,None];gy=sm(.1,1.5,fbm(n,2.4,seed=seed+9));A=lerp(A,A.mean(2,keepdims=True)*np.array([1.02,.98,.92])*1.12,gy[...,None]*.6*wear);R+=.38*wear+.1*gy-.12*st
    sc=np.zeros((n,n),np.float32)
    for i in range(int(26+60*wear)):
        a=r.random(2)*n;an=r.normal(0,.35)+1.57;L=r.uniform(.03,.22)*n;b=a+L*np.array([np.cos(an),np.sin(an)])
        for q in(-n,0,n):
            for z in(-n,0,n):cv2.line(sc,tuple(int(v) for v in(a+[q,z])),tuple(int(v) for v in(b+[q,z])),float(r.uniform(.2,.8)),1,cv2.LINE_AA)
    A=A*(1+.07*sc[...,None]);R=R+sc*.12
    if horiz:A=A.transpose(1,0,2);H=H.T;R=R.T
    return A,H,R
def cells(n,w,h,off=.5):
    Y,X=np.mgrid[0:n,0:n].astype(np.float32);j=(Y//h).astype(int);x=X+(j%2)*off*w;i=(x//w).astype(int);nx=int(round(n/w));i%=nx;u=x%w;v=Y%h
    return i+j*nx,np.minimum(np.minimum(u,w-u),np.minimum(v,h-v)),u/w,v/h
def blocks(n,w,h,pal,grout,gw,rnd,seed,off=.5,rough=.8,nz=.12,rd=2.,glaze=0):
    r=np.random.default_rng(seed);b,d,u,v=cells(n,w,h,off);k=b.max()+1;P=np.array([hx(p) for p in pal]);C=P[r.integers(0,len(pal),k)]*(1+r.normal(0,rnd,(k,1)));A=C[b]
    f=fbm(n,1.8,seed=seed+1);f2=fbm(n,2.8,seed=seed+2);d=d+f*rd*(0 if glaze else .5);g=1-sm(gw*.5,gw*1.4,d);A=A*(1+nz*.6*f+nz*.5*f2)[...,None];A=lerp(A,hx(grout)*(1+.1*f)[...,None],g[...,None])
    H=sm(gw*.4,gw*(3.2 if not glaze else 2.4),d)*2+(0 if glaze else .28)*f+r.normal(0,.25,k)[b]*(1-glaze)
    if glaze:H+=((u-.5)*r.normal(0,.5,k)[b]+(v-.5)*r.normal(0,.5,k)[b])*1.2
    return A,H,np.where(g>.5,.85,rough+.05*f)
N=1024
save('maple',*boards(2048,42,['#ebc184','#e3b571','#f0ca93','#dcaa66','#e9bc7b','#e2b36d','#eec58a'],'#946030',11,1.25,varn=.2,ln=(.22,.5)),1.1)
save('worn',*boards(N,14,['#8d7a66','#7d6b59','#9a8871','#6f5f50','#85715d'],'#261b13',23,2.4,wear=1),2.2)
save('plank',*boards(512,8,['#a46b41','#955f39','#b27a4c','#8a5633'],'#3a1f10',31,2.2,True,.5,ln=(1,1)),2)
# parquet: basket weave of four-strip squares
a,h,r0=boards(N,16,['#b87545','#a8673a','#c4834f','#9c5c33'],'#4a2410',41,1.6,ln=(1,1));Y,X=np.mgrid[0:N,0:N];c=((X//256+Y//256)%2)==1
f=lambda z:np.where(c[...,None] if z.ndim==3 else c,z.transpose(1,0,2) if z.ndim==3 else z.T,z);e=np.minimum(np.minimum(X%256,255-X%256),np.minimum(Y%256,255-Y%256));g=1-sm(.6,2.4,e.astype(np.float32))
save('parq',lerp(f(a),hx('#2a130a'),g[...,None]*.9),f(h)-g*1.2,f(r0)+g*.4,1.7)
save('stone',*blocks(512,256,128,['#cdbfa6','#dacfb8','#bfb199','#d3c6ad','#c7b79c'],'#7d7362',3,.04,51),1.6)
save('brick',*blocks(512,128,42.6667,['#a9563b','#9a4830','#b7654a','#8c4029','#a05038'],'#b5a694',2.6,.07,52,nz=.2),1.8)
save('metro',*blocks(512,128,64,['#eef0e8','#e7ebe0','#f4f5ee','#e2e7dd'],'#7d857f',2.2,.015,53,rough=.14,nz=.02,glaze=1),1.3)
save('tile',*blocks(512,64,64,['#a8dcdc','#b8e6e4','#97cfd1','#c8efec','#7fbfc6'],'#eaf4f2',2,.03,54,off=0,rough=.12,nz=.03,glaze=1),1.3)
save('plat',*blocks(512,256,256,['#b4ada0','#a9a294','#bcb6a9'],'#6d675c',2.4,.03,55,off=0,rough=.55,nz=.16),1)
n=512;f1=fbm(n,1.4,seed=61);f2=fbm(n,2.6,seed=62)
save('wall',np.ones((n,n,3))*hx('#f3e6d6')*(1+.012*f1+.02*f2)[...,None],.35*f1+.5*fbm(n,2,seed=63),.62+.05*f2,.8)
n=1024;f1=fbm(n,1.4,seed=61);f2=fbm(n,2.6,seed=62);Y,X=np.mgrid[0:n,0:n].astype(np.float32);q=256;u=X%q;v=Y%q;e=np.minimum(np.minimum(u,q-1-u),np.minimum(v,q-1-v));tid=(X//q+4*(Y//q)).astype(int);rt=np.random.default_rng(64);tv=rt.normal(0,.012,16)[tid]
pin=np.zeros((n,n),np.float32)
for k in range(9000):
    x,y=rt.random(2)*n;cv2.circle(pin,(int(x*16),int(y*16)),int(rt.uniform(8,22)),1.,-1,cv2.LINE_AA,4)
for k in range(2600):# short fissures
    x,y=rt.random(2)*n;a=rt.normal(0,.5);L=rt.uniform(4,15);cv2.line(pin,(int(x),int(y)),(int(x+L*np.cos(a)),int(y+L*np.sin(a))),1.,1,cv2.LINE_AA)
tb=(e<5).astype(np.float32);sl=np.exp(-((e-7)/2.2)**2)
save('ceil',lerp(np.ones((n,n,3))*hx('#e9e5da')*(1+tv+.012*f2-.42*pin-.2*sl)[...,None],hx('#f7f6f1'),tb[...,None]),tb*2.4-pin*1.5*(1-tb)+.1*f1-1.1*sl*(1-tb),.9-.5*tb,1.2)
# vinyl composition tile, 12 inch, 8 by 8 across 2.44 m
def vct(name,cols,mode,seed,grime=.25):
    n=1024;q=128;Y,X=np.mgrid[0:n,0:n].astype(np.float32);i=(X//q).astype(int);j=(Y//q).astype(int);r=np.random.default_rng(seed);tid=i+8*j
    base=np.where(((i+j)%2==0)[...,None],hx(cols[0]),hx(cols[1])) if mode=='check' else np.ones((n,n,3))*hx(cols[0]);base=base*(1+r.normal(0,.014,64)[tid])[...,None]
    vein=fbm(n,1.7,.55,2.2,seed=seed+1);vein2=fbm(n,1.7,2.2,.55,seed=seed+2);dr=((i*3+j*5)%2)==0;V=np.where(dr,vein,vein2);A=base*(1+.035*V)[...,None]
    for c,amt in((cols[2],620),(cols[3],520)):# chips of colour pressed into the tile
        m=np.zeros((n,n),np.float32)
        for k in range(amt*5):
            x,y=r.random(2)*n;a=0 if ((int(x//q)*3+int(y//q)*5)%2) else 1.57;a+=r.normal(0,.35);L=r.uniform(3,15);cv2.ellipse(m,(int(x*16),int(y*16)),(int(L*8),int(r.uniform(8,22))),np.degrees(a),0,360,1.,-1,cv2.LINE_AA,4)
        A=lerp(A,hx(c),(m*.42)[...,None])
    u=X%q;v=Y%q;e=np.minimum(np.minimum(u,q-1-u),np.minimum(v,q-1-v));g=1-sm(.4,1.9,e);d=fbm(n,2.7,seed=seed+5);A=A*(1-.24*g-grime*.05*np.clip(d,0,3))[...,None]
    sc=np.zeros((n,n),np.float32)
    for k in range(150):
        x,y=r.random(2)*n;a=r.random()*6.28;L=r.uniform(10,110);cv2.ellipse(sc,(int(x),int(y)),(int(L),int(L*r.uniform(.2,.9))),np.degrees(a),0,int(r.uniform(10,60)),float(r.uniform(.3,1)),1,cv2.LINE_AA)
    save(name,A*(1-.05*sc)[...,None],-g*.45+r.normal(0,.06,64)[tid]+.03*V,.17+.035*np.abs(d)+.1*sc+.3*g,.9)
vct('vct',['#e6e0d2','#e6e0d2','#b9ad98','#fbf8f0'],'plain',300);vct('lino',['#ded9c8','#8fa392','#b7ac97','#f6f3e8'],'check',310)
# the same floor thirty years later: yellowed, cracked, tiles gone, black glue showing
A=np.asarray(Image.open('tex/vct.jpg'),np.float32)/255;n=1024;q=128;Y,X=np.mgrid[0:n,0:n].astype(np.float32);tid=((X//q)+8*(Y//q)).astype(int);r=np.random.default_rng(320);u=X%q;v=Y%q;e=np.minimum(np.minimum(u,q-1-u),np.minimum(v,q-1-v))
gone=np.zeros(64,bool);gone[[9,18,45,53]]=1;br=np.zeros(64,bool);br[[2,17,29,38,51,60]]=1;st=fbm(n,2.8,seed=321);cr=np.abs(fbm(n,2.3,seed=322));edge=fbm(n,2,seed=323)*7;G=gone[tid]&(e>1+0*edge);G=G|(br[tid]&((u+v*.8+edge*3)<96));crack=(1-sm(.0,.055,cr))*(br[tid]|(np.roll(br,3)[tid]))*(~G)
A=A*np.array([.84,.79,.66]);A=lerp(A,A*np.array([.55,.46,.34]),(sm(.2,2,st)*.8)[...,None]);A*=(1-.7*crack-.3*(1-sm(.5,3,e)))[...,None];glue=hx('#2a231c')*(1+.35*fbm(n,1.6,.5,3,seed=324)*.3+.2*np.sin(X*.35+fbm(n,2.6,seed=325)*2))[...,None];A=lerp(A,glue,G.astype(np.float32)[...,None]);dst=fbm(n,2.2,seed=326);A=lerp(A,hx('#9a8f7c'),(np.clip(dst*.16+.1,0,.4))[...,None])
save('oldvct',A,(~G)*2.2-crack*1.6+.12*fbm(n,1.3,seed=327),.42+.12*np.abs(st)+.3*G+.1*np.clip(dst,0,1),1.5)
# thirty years of feet on department store carpet
n=1024;Y,X=np.mgrid[0:n,0:n].astype(np.float32);f=fbm(n,.45,seed=360);g=fbm(n,2.5,seed=361);s1=fbm(n,2.9,seed=362);s2=fbm(n,2.1,seed=363);lp=np.sin(X*np.pi/2.5)*np.sin(Y*np.pi/2.5);A=np.ones((n,n,3))*.84*(1+.1*f+.07*g+.06*lp)[...,None];st=sm(1.05,1.7,s1)*.42+sm(1.6,2.2,s2)*.3;A=lerp(A,A*np.array([.62,.55,.46]),st[...,None]);A*=(1+.07*sm(.4,1.8,-s1))[...,None]
seam=np.exp(-((X-2)/1.4)**2);A*=(1-.22*seam)[...,None];rt=np.random.default_rng(364);sp=np.zeros((n,n),np.float32)
for k in range(46):
    x,y=rt.random(2)*n;cv2.ellipse(sp,(int(x),int(y)),(int(rt.uniform(2,17)),int(rt.uniform(2,13))),rt.uniform(0,180),0,360,float(rt.uniform(.2,.8)),-1,cv2.LINE_AA)
sp=cv2.GaussianBlur(sp,(0,0),2.2);A*=(1-.45*sp)[...,None];save('cpt',A,lp*.5+f*.55-seam*1.2,np.full((n,n),.96)-.1*sp,1.)
# the white tile of the pools: ten centimetres square, set by hand, so every one leans a little its own way
n=1024;q=n//16;Y,X=np.mgrid[0:n,0:n].astype(np.float32);tid=((X//q)+16*(Y//q)).astype(int);r=np.random.default_rng(391);u=X%q;v=Y%q;e=np.minimum(np.minimum(u,q-1-u),np.minimum(v,q-1-v));gr=1-sm(1.2,2.6,e);tone=r.normal(0,1,256)[tid];warm=r.normal(0,1,256)[tid];tx=r.normal(0,1,256)[tid];ty=r.normal(0,1,256)[tid];f=fbm(n,2.4,seed=392);g=fbm(n,.6,seed=393)
A=np.ones((n,n,3))*np.array([.875,.895,.885])*(1+.014*tone+.010*f)[...,None];A*=1+np.dstack([.006*warm,0*warm,-.006*warm]);A=lerp(A,hx('#c6cfca')*(1+.05*g)[...,None],gr[...,None]*.85);A*=(1-.05*np.exp(-((e-3.2)/1.6)**2))[...,None]
save('wtile',A,-gr*1.5+(u/q-.5)*tx*.55+(v/q-.5)*ty*.55+.10*f+sm(2.,8.,e)*.5,.13+.62*gr+.03*np.abs(f)+.02*np.abs(tone),1.2)
# office carpet tiles: spotless, each one turned a quarter from the next. nobody has ever walked here
n=1024;q=n//4;Y,X=np.mgrid[0:n,0:n].astype(np.float32);tx=(X//q).astype(int);ty=(Y//q).astype(int);al=((tx+ty)%2).astype(np.float32);r=np.random.default_rng(371)
a=fbm(n,.5,.35,2.2,seed=372);b=fbm(n,.5,2.2,.35,seed=373);l1=np.sin(X*2*np.pi/8);l2=np.sin(Y*2*np.pi/8);ln=np.where(al>.5,l1,l2);gr=np.where(al>.5,a,b);tone=r.normal(0,1,16)[tx+4*ty];u=X%q;v=Y%q;e=np.minimum(np.minimum(u,q-1-u),np.minimum(v,q-1-v));sm_=np.exp(-(e/1.5)**2)
A=np.ones((n,n,3))*.84*(1+.075*ln+.06*gr+.018*tone+(al-.5)*.045)[...,None];A*=(1-.16*sm_)[...,None];save('ocpt',A,ln*.8+gr*.35-sm_*1.2,np.full((n,n),.95),.9)
# the cloth on a cubicle wall
n=512;Y,X=np.mgrid[0:n,0:n].astype(np.float32);w=np.sin(X*2*np.pi/8)*np.sin(Y*2*np.pi/8);f=fbm(n,.4,seed=381);h1=fbm(n,.9,.1,4,seed=382);h2=fbm(n,.9,4,.1,seed=383);A=np.ones((n,n,3))*.82*(1+.09*w+.05*f+.035*h1+.035*h2)[...,None];save('ofab',A,w*.9+f*.3+h1*.25+h2*.25,np.full((n,n),.93),1.)
# the pink quarry tile every eighties mall was finished in
save('ptile',*blocks(1024,128,128,['#d8a593','#dcae9d','#cf9a87','#e0b5a5','#d39f8d'],'#b7a89e',4,.03,370,off=0,rough=.3,nz=.05,glaze=.6),1.2)
# furniture veneer: long soft grain, no seams, light enough to tint
n=1024;Y,X=np.mgrid[0:n,0:n].astype(np.float32);w1=fbm(n,2.8,.35,1.6,seed=350);w2=fbm(n,1.5,.12,3.2,seed=351);w3=fbm(n,.9,.05,5,seed=352);ring=np.sin((Y/n*2*np.pi*9)+w1*2.6+np.sin(X/n*2*np.pi)*.8);por=np.clip(w3-1.35,0,1)
A=lerp(np.ones((n,n,3))*hx('#e2c09a'),hx('#c0936a'),(np.clip(.42+.26*ring+.16*w2,0,1))[...,None]);A*=(1-.3*por+.035*w3)[...,None];save('wood',A,-.35*por+.05*w2,.36+.05*w2+.15*por,.7)
# slatwall: grooves every 3 inches
n=512;Y,X=np.mgrid[0:n,0:n].astype(np.float32);p=Y%32;gr=np.exp(-((p-16)/3.1)**4);lip=np.exp(-((p-21.5)/1.6)**2);f=fbm(n,1.6,2.6,.25,seed=330);save('slat',np.ones((n,n,3))*hx('#f3efe6')*(1-.72*gr+.03*lip+.018*f)[...,None],-gr*3+.05*f,.34+.4*gr,1.4)
# broadloom shop carpet
f=fbm(n,.5,seed=340);g=fbm(n,2.4,seed=341);w=np.sin(X*np.pi/4)*np.sin(Y*np.pi/4);save('loop',np.ones((n,n,3))*.86*(1+.13*f+.05*g+.1*w)[...,None],w*.8+f*.5,np.full((n,n),.96),1.1)
n=512;Y,X=np.mgrid[0:n,0:n].astype(np.float32);f1=fbm(n,1.4,seed=61);f2=fbm(n,2.6,seed=62)
# terrazzo
n=1024;A=np.ones((n,n,3),np.float32)*hx('#efe3d2');rt=np.random.default_rng(70)
for i in range(2600):
    c=[hx(q) for q in('#c9826b','#6f9e98','#fff8ec','#8d6f63','#d9a865','#3d5a5c')][i%6];p=rt.random(2)*n;s=rt.uniform(2,15)*(1 if i%5 else 1.5);an=np.sort(rt.random(rt.integers(4,7))*6.28);pts=np.stack([np.cos(an),np.sin(an)],1)*s*rt.uniform(.6,1.1,(len(an),1))
    for q in(-n,0,n):
        for z in(-n,0,n):
            if -20<p[0]+q<n+20 and -20<p[1]+z<n+20:cv2.fillPoly(A,[((pts+p+[q,z])*16).astype(np.int32)],[float(v) for v in c],cv2.LINE_AA,4)
save('terr',A*(1+.02*fbm(n,2,seed=71))[...,None],.05*fbm(n,2,seed=72),.13+.03*fbm(n,2.4,seed=73),.5)
# carpets
def pile(A,seed,s=1.):
    n=A.shape[0];f=fbm(n,.5,seed=seed);g=fbm(n,2.5,seed=seed+1);return A*(1+.13*f+.06*g)[...,None],f*.7*s+.3*g,np.full((n,n),.95),1.2
n=1024;A=np.ones((n,n,3),np.float32)*hx('#1d1646');rt=np.random.default_rng(80);cc=[hx(q) for q in('#ff5a5f','#21c7b7','#ffd34e','#f58fc0','#5a7bff')]
for i in range(120):
    c=[float(v) for v in cc[i%5]];p=rt.random(2)*n;s=rt.uniform(24,74);t=i%4;a0=rt.random()*6.28
    for q in(-n,0,n):
        for z in(-n,0,n):
            o=p+[q,z]
            if not(-90<o[0]<n+90 and -90<o[1]<n+90):continue
            P=lambda l:[(np.array([[o[0]+x*np.cos(a0)-y*np.sin(a0),o[1]+x*np.sin(a0)+y*np.cos(a0)] for x,y in l])*16).astype(np.int32)]
            if t==0:cv2.ellipse(A,(int(o[0]*16),int(o[1]*16)),(int(s*9),int(s*9)),0,0,360,c,8,cv2.LINE_AA,4)
            elif t==1:cv2.polylines(A,P([(x*s/10,np.sin(x*.9)*s*.3) for x in np.linspace(-10,10,40)]),False,c,9,cv2.LINE_AA,4)
            elif t==2:cv2.fillPoly(A,P([(0,-s*.6),(s*.55,s*.4),(-s*.55,s*.4)]),c,cv2.LINE_AA,4)
            else:cv2.fillPoly(A,P([(np.cos(k*.6283)*s*(.6 if k%2 else .24),np.sin(k*.6283)*s*(.6 if k%2 else .24)) for k in range(10)]),c,cv2.LINE_AA,4)
for i in range(260):cv2.circle(A,tuple(int(v) for v in rt.random(2)*n),2,(.9,.85,1),-1,cv2.LINE_AA)
save('cosmic',*pile(A,81))
A=np.ones((n,n,3),np.float32)*hx('#8a2b22')
for a,c,w in((432,'#d08a35',46),(312,'#43130f',50),(190,'#e3b360',40),(90,'#8a2b22',0)):
    for x,y in((512,512),(0,0),(1024,0),(0,1024),(1024,1024)):
        p=np.array([[x+a*np.cos(i*1.0472),y+a*np.sin(i*1.0472)] for i in range(6)]);cv2.polylines(A,[(p*16).astype(np.int32)],True,[float(v) for v in hx(c)],w or 6,cv2.LINE_AA,4)
save('carpet',*pile(A,83))
# wallpapers
n=512;Y,X=np.mgrid[0:n,0:n].astype(np.float32);A=np.ones((n,n,3))*hx('#d6b482');s=X%128;A=np.where((s<44)[...,None],hx('#b0834f'),A);A=np.where(((s>78)&(s<84)|(s>96)&(s<99))[...,None],hx('#ecd7a8'),A)
dm=np.exp(-(((s-22)/9)**2+(((Y%64)-32)/16)**2)*1.2);A=lerp(A,hx('#d9b67c'),(dm*.7)[...,None]);save('stripe',A*(1+.03*f1+.03*f2)[...,None],dm*.7+.25*f1,.55+.05*f2-.12*dm,.8)
n=1024;Y,X=np.mgrid[0:n,0:n].astype(np.float32);c=128;i=(X//c).astype(int);x=X%c-64;y=(Y+(i%2)*64)%c-64;A=np.ones((n,n,3))*hx('#c79d92');A=np.where((np.abs(x)>56)[...,None],hx('#b58a80'),A)
th=np.arctan2(y,x);rr=np.hypot(x,y*.8);dm=np.clip(sm(3,0,np.abs(rr-26-9*np.cos(th*4)))+sm(9,5,rr)+sm(2.5,0,np.abs(rr-46-5*np.cos(th*8))),0,1);A=lerp(A,hx('#e2c3b3'),(dm*.85)[...,None])
pl=fbm(n,3.1,seed=91)+.35*fbm(n,2,seed=92);m=sm(.78,.84,pl);edge=sm(.6,.8,pl)*(1-m);pf=fbm(n,1.8,seed=93);plaster=hx('#9b8f80')*(1+.12*pf+.1*fbm(n,2.8,seed=94))[...,None];brk=blocks(n,128,43,['#8d5a45','#7d4c39','#99664f'],'#8f8374',3,.06,95)[0];m2=sm(1.55,1.62,pl);plaster=lerp(plaster,brk,m2[...,None])
st=np.clip(fbm(n,2.2,.45,5,seed=96)*.5+.25,0,1)*sm(-.3,1.1,fbm(n,2.8,seed=97));A=A*(1-.55*st)[...,None]*np.array([1,.96,.88]);A=lerp(A,hx('#f0dccd'),(edge*.6)[...,None]);A=lerp(A,plaster,m[...,None]);A*=(1+.03*fbm(n,1.5,seed=98))[...,None]
save('peel',A,(1-m)*2.4+edge*2.6+.3*pf*m-m2*1.5+.1*dm,.75+.1*st-.05*dm,1.7)
# lockers
n=512;Y,X=np.mgrid[0:n,0:n].astype(np.float32);w=n/3;u=X%w;A=np.ones((n,n,3))*hx('#3f918b');H=np.ones((n,n))*2;d=np.minimum(np.minimum(u,w-u),np.minimum(Y,n-1-Y));H-=2.2*(1-sm(2,5,d));sh=1-.5*(1-sm(1,6,d))
for k in range(5):
    for y0 in(52,420):
        q=y0+k*13;mm=(np.abs(u-w/2)<42)&(np.abs(Y-q)<4);H-=np.where(mm,1.6,0);sh=np.where(mm,.32,sh)
hd=(np.abs(u-w*.8)<8)&(np.abs(Y-250)<34);H+=np.where(hd,2,0);A=np.where(hd[...,None],hx('#cfd6d0'),A);A=np.where(((np.abs(u-w/2)<20)&(np.abs(Y-140)<9))[...,None],hx('#d9b25a'),A)
A=A*(sh*(1+.02*f2+.012*f1))[...,None];save('lock',A,H+.05*f1,.36+.05*f2,1.5)
f=fbm(n,2.4,seed=101);rp=np.sin((Y/n*22+fbm(n,3.4,seed=102)*.55)*6.28);save('sand',np.ones((n,n,3))*hx('#ecc794')*(1+.05*fbm(n,.4,seed=103)+.05*f+.05*rp)[...,None],rp*.9+.4*f+.25*fbm(n,.6,seed=104),np.full((n,n),.95),1)
n=1024;g=fbm(n,1.1,2.4,.7,seed=105);g2=fbm(n,2.6,seed=106);save('grass',lerp(hx('#274a2a'),hx('#6b9a4e'),np.clip(.42+.2*g+.13*g2,0,1)[...,None]),g*1.1,np.full((n,n),.92),1.3)
# helpers for the shaders
n=512;Image.fromarray(np.dstack([np.clip(fbm(n,b,seed=110+i)*.17+.5,0,1)*255 for i,b in enumerate((3,2.6,1.4))]).astype(np.uint8)).save('tex/noise.jpg',quality=88,subsampling=0)
h=fbm(n,3.8,seed=120)+.12*fbm(n,3,seed=121);dx=(np.roll(h,-1,1)-np.roll(h,1,1))*3.6;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*3.6;l=np.sqrt(dx*dx+dy*dy+1)
pt=np.random.default_rng(5).random((46,2))*256;Yc,Xc=np.mgrid[0:256,0:256];wx=fbm(256,3,seed=122)*7;wy=fbm(256,3,seed=123)*7;D=np.stack([np.hypot((Xc+wx-p[0]+128)%256-128,(Yc+wy-p[1]+128)%256-128) for p in pt]);D.sort(0);ca=cv2.resize(np.exp(-(D[1]-D[0])/3.4).astype(np.float32),(n,n),interpolation=cv2.INTER_CUBIC)
Image.fromarray((np.clip(np.dstack([-dx/l*.5+.5,-dy/l*.5+.5,ca]),0,1)*255).astype(np.uint8)).save('tex/water.jpg',quality=90,subsampling=0)
print('ok')
