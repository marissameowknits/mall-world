import numpy as np, cv2
from PIL import Image
exec(open('tex.py').read().split("N=1024\nsave('maple'")[0])
r=np.random.default_rng(3);S=8
def card(w,h):return np.zeros((h*2,w*2,4),np.float32)
def fin(c,name,bg):
    c=cv2.resize(c,(c.shape[1]//2,c.shape[0]//2),interpolation=cv2.INTER_AREA);a=c[...,3:4];rgb=np.where(a>.02,c[...,:3]/np.maximum(a,.02),hx(bg));k=a[...,0]<.5
    b=rgb*a
    for s in(3,9,27):
        g=cv2.GaussianBlur(b,(0,0),s);ga=cv2.GaussianBlur(a[...,0],(0,0),s)[...,None];rgb=np.where((k&(ga[...,0]>.01))[...,None],g/np.maximum(ga,.01),rgb);k=k&(ga[...,0]<=.01)
    Image.fromarray((np.clip(np.dstack([rgb,a]),0,1)*255).astype(np.uint8),'RGBA').save(f'tex/{name}.webp',quality=88)
P=lambda p:[(np.array(p)*2*S).astype(np.int32)]
def leafp(c,x,y,a,L,w,col,mid=.82):
    t=np.linspace(0,1,9);d=np.array([np.cos(a),np.sin(a)]);q=np.array([-d[1],d[0]]);o=np.array([x,y]);W=np.sin(t**.75*np.pi)*w
    A=[o+d*L*k+q*v for k,v in zip(t,W)];B=[o+d*L*k-q*v for k,v in zip(t,W)];M=[o+d*L*k for k in t];co=[float(v) for v in hx(col)]
    cv2.fillPoly(c,P(A+M[::-1]),co+[1.],cv2.LINE_AA,3);cv2.fillPoly(c,P(B+M[::-1]),[v*mid for v in co]+[1.],cv2.LINE_AA,3)
# palm frond: stem runs left to right
c=card(512,192)
for i in range(74):
    k=.06+.93*i/74;x=8+k*496;s=1 if i%2 else -1;L=88*np.sin(min(1,k*1.25+.1)*np.pi*.9)**.6*(1.05-k*.35)+6;leafp(c,x,96,s*(1.12-.55*k)+r.normal(0,.05),L*1.12,4.4,['#3f8a55','#2f7446','#4d9a5e','#357d4c'][r.integers(4)])
cv2.line(c,tuple(P([(4,96)])[0][0]),tuple(P([(504,96)])[0][0]),(.42,.6,.32,1.),7,cv2.LINE_AA,3);fin(c,'frond','#3f8a55')
# willow strand: hangs down
c=card(192,512)
for sx in(28,62,96,128,162):
    x=sx;L=r.uniform(380,500);pts=[]
    for y in range(4,int(L),7):
        x+=r.normal(0,.7);pts.append((x,y))
        for s in(-1,1):leafp(c,x,y,1.571+s*r.uniform(.35,.75),r.uniform(18,30),2.7,['#6fa35a','#86b86b','#5b8f4e','#a3c97c'][r.integers(4)])
    cv2.polylines(c,P(pts),False,(.45,.5,.25,1.),3,cv2.LINE_AA,3)
fin(c,'willow','#6fa35a')
# ivy: hangs down
c=card(256,384)
for i in range(330):
    x=r.uniform(12,244);d=300+70*np.sin(x*.05)+30*np.sin(x*.21);y=(r.random()**1.35)*d;s=r.uniform(8,15);a=1.571+r.normal(0,.5);col=['#3f7d4a','#2d6239','#57965a','#79ad6a'][r.integers(4)]
    for k in(-.8,0,.8):leafp(c,x,y,a+k,s*(1.25 if k==0 else .95),s*.33,col)
fin(c,'ivy','#3f7d4a')
# fern / small plant blade cluster
c=card(256,256)
for i in range(46):
    a=-1.571+r.normal(0,.62);L=r.uniform(110,232);leafp(c,128+r.normal(0,7),252,a,L,6.5,['#4a9160','#37784c','#65a86f','#2c6340'][r.integers(4)])
fin(c,'fern','#4a9160')
# flower and lily card
c=card(256,256)
for i in range(9):leafp(c,128,150,-1.571+(i-4)*.36,110,19,['#ffb7cb','#ff9ab8','#ffd3de'][i%3],.92)
for i in range(6):leafp(c,128,156,-1.571+(i-2.5)*.36,74,15,'#fff0f3',.95)
fin(c,'lily','#ffb7cb')
# ---- skies, equirectangular ----
W,H=2048,1024;u=(np.arange(W)+.5)/W*2*np.pi;v=(.5-(np.arange(H)+.5)/H)*np.pi;ph,el=np.meshgrid(u,v);dx=np.cos(el)*np.sin(ph);dz=np.cos(el)*np.cos(ph);dy=np.sin(el)
def grad(e,st):
    xs=[s[0] for s in st];cs=np.array([hx(s[1])**2.2 for s in st]);return np.stack([np.interp(e,xs,cs[:,k]) for k in range(3)],-1).astype(np.float32)
def clouds(seed,sc,lo,hi,sun):
    f=fbm(1024,2.9,seed=seed)*.8+.35*fbm(1024,2.1,seed=seed+1);k=1/(np.maximum(dy,0)+.13);x=((dx*k*sc)%1*1024).astype(np.float32);y=((dz*k*sc*1.6)%1*1024).astype(np.float32)
    g=lambda a,b:cv2.remap(f,((x+a)%1023).astype(np.float32),((y+b)%1023).astype(np.float32),cv2.INTER_LINEAR);d=g(0,0);e=g(sun[0]*26,sun[2]*26);return sm(lo,hi,d)*sm(.0,.1,dy),np.clip((d-e)*.55+.5,0,1),d
def out(c,name):Image.fromarray((np.clip(c,0,1)**(1/2.2)*255).astype(np.uint8)).save(f'tex/{name}.jpg',quality=88)
norm=lambda a:np.array(a)/np.linalg.norm(a)
# golden hour over the mall and the beach; sun low in the east (+x)
sun=norm([1,.13,.05]);c=grad(dy,[(-1,'#1b5a68'),(-.02,'#2b7f8b'),(0,'#ffe2a6'),(.07,'#ffc07c'),(.2,'#f29a78'),(.42,'#b98a93'),(.7,'#5f93a4'),(1,'#3b7f96')])
a,l,d=clouds(200,.32,-.1,1.3,sun);sd=dx*sun[0]+dy*sun[1]+dz*sun[2];cc=lerp((hx('#7d6a86')**2.2),(hx('#ffd9a8')**2.2),l[...,None])+(np.clip(sd,0,1)**6)[...,None]*hx('#ff9a5a')*.35
c=lerp(c,cc,(a*.86)[...,None]);c+=(np.exp((sd-1)*1500)*1.5+np.exp((sd-1)*90)*.3+np.exp((sd-1)*9)*.16)[...,None]*hx('#ffcf8a')*(dy>-.004)[...,None]
wv=fbm(1024,1.6,3.5,.5,seed=205);wx=((dx/np.minimum(dy,-.004)*.25)%1*1023).astype(np.float32);wy=((dz/np.minimum(dy,-.004)*.25)%1*1023).astype(np.float32);wr=cv2.remap(wv,wx,wy,cv2.INTER_LINEAR);sea=dy<0;gl=np.exp(-((ph-1.571)/(.05+.5*np.clip(-dy,0,1)))**2)
c=np.where(sea[...,None],c*(1+.12*wr)[...,None]+(gl*np.clip(.35+.4*wr,0,1)*np.exp(dy*5))[...,None]*hx('#ffc98a')*.9,c);out(c,'gold')
# the sky over the skylights: thin bright cloud, late in the day
sun=norm([.6,.62,.3]);c=grad(dy,[(-1,'#8fa4b0'),(0,'#eef2f2'),(.12,'#d8e6ee'),(.4,'#8fc0e4'),(1,'#4f9ada')]);a_,l,d=clouds(240,.4,-.6,1.2,sun);sd=dx*sun[0]+dy*sun[1]+dz*sun[2];cc=lerp((hx('#d2d8de')**2.2),(hx('#ffffff')**2.2),l[...,None]);c=lerp(c,cc,np.clip(a_*1.35-.42,0,.92)[...,None]);c+=(np.exp((sd-1)*40)*.35)[...,None]*hx('#fff2dc');out(c,'day')
# river night
sun=norm([-.5,-.05,1]);moon=norm([-.42,.44,.8]);c=grad(dy,[(-1,'#0a2630'),(-.01,'#143a44'),(0,'#ffb27a'),(.045,'#ef9070'),(.13,'#a9687a'),(.26,'#4f5c80'),(.5,'#1d3d5c'),(1,'#0c2338')])
sd=dx*sun[0]+dy*sun[1]+dz*sun[2];c*=lerp(.62,1.25,np.clip(sd*.5+.5,0,1))[...,None];st=np.zeros((H,W),np.float32)
for i in range(4200):
    y=int(r.random()**.8*H*.49);s=r.random()**6;cv2.circle(st,(int(r.integers(W)*16),y*16),int(4+9*s),float(.25+1.2*s),-1,cv2.LINE_AA,4)
c+=(st*sm(.12,.5,dy))[...,None]*hx('#eef4ff');a,l,d=clouds(210,.4,.35,1.9,moon);md=dx*moon[0]+dy*moon[1]+dz*moon[2];c=lerp(c,lerp(hx('#26324c')**2.2,hx('#8f7f92')**2.2,l[...,None])+(np.clip(sd,0,1)**3*np.exp(-dy*5))[...,None]*hx('#ff9a70')*.5,(a*.7)[...,None])
mr=np.arccos(np.clip(md,-1,1));disc=sm(.0475,.0455,mr);tx=cv2.remap(fbm(512,2.7,seed=215),((ph*700)%511).astype(np.float32),((el*700)%511).astype(np.float32),cv2.INTER_LINEAR);c=lerp(c,hx('#fff3d6')*(1-.13*np.clip(tx,0,2))[...,None],disc[...,None]);c+=(np.exp(-mr*9)*.16+np.exp(-mr*34)*.3)[...,None]*hx('#ffe9c0')
hz=H//2;L=c.copy()
for layer,(sc,col,fog) in enumerate(((1.,'#5d5f78',.55),(1.5,'#26384c',.2))):
    x=0
    while x<W:
        w=int(r.uniform(12,34)*sc);h=int((r.uniform(12,34)+(r.random()<.17)*r.uniform(25,62))*sc);k=hx(col)**2.2;k=lerp(k,L[hz-6,min(x,W-1)],fog*.5);y0=hz-h;L[y0:hz+3,x:x+w]=k*r.uniform(.8,1.1)
        if r.random()<.4:L[y0-int(6*sc):y0,x+w//3:x+w//3+max(2,w//4)]=k
        if h>50 and r.random()<.7:L[y0-int(16*sc):y0,x+w//2:x+w//2+1]=k
        for yy in range(y0+3,hz-2,4):
            for xx in range(x+2,x+w-2,3):
                if xx<W and r.random()<.3-.1*layer*0:L[yy:yy+2,xx]=[hx('#ffd58a'),hx('#ffb765'),hx('#cfe8ff')][r.choice(3,p=[.6,.3,.1])]*r.uniform(.35,1)
        x+=w+int(r.random()<.25)*int(r.uniform(3,14))
tr=(7+3.5*np.sin(np.arange(W)*.05)+cv2.GaussianBlur(r.normal(0,14,(1,W)).astype(np.float32),(0,0),3)[0]*1.6).clip(4,17).astype(int)
for x in range(W):L[hz-tr[x]:hz+4,x]=hx('#0d2422')**2.2
out(L,'night');print('ok')
