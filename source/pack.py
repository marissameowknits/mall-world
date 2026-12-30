import json,numpy as np,zlib,os,sys
from PIL import Image
d=json.load(open('out/world.json'));pk=json.load(open('out/pack.json'));raw=np.fromfile('out/world.bin',np.uint8);f32=lambda o,n:raw[o:o+n*4].view('<f4')
E=np.fromfile('/tmp/light.bin','<f4');nv,nt,npb=pk['nv'],pk['texels'],pk['np'];Ev=E[:nv*6].reshape(-1,6);Et=E[nv*6:nv*6+nt*6].reshape(-1,6);Ep=E[nv*6+nt*6:].reshape(npb,18);EM=5.
# a few points of the back wall in the doll store sit under a paper stripe or behind the sign, where no light falls. they take the light of the points beside them
def stripes():
    h=d['spots'].get('dhouse')
    if not h:return
    ix,iz,mx,mz=h['f'];T=[]
    for m,v in zip(d['mesh'],pk['v0']):
        if m['z']!='wind' or m['m']!='wall':continue
        P=f32(m['p'],m['nv']*3).reshape(-1,3);N=f32(m['n'],m['nv']*3).reshape(-1,3);dx,dz=P[:,0]-mx,P[:,2]-mz;A=14+ix*dx+iz*dz;B=-iz*dx+ix*dz
        k=np.where((np.abs(A-22)<.02)&(np.abs(B)<5.6)&(P[:,1]>2.8)&(P[:,1]<3.95)&(N[:,0]*ix+N[:,2]*iz<-.9))[0]
        for i in k:T.append((v+i,B[i],P[i,1]))
    if not T:return
    T=np.array(T);I=T[:,0].astype(int);Y=np.round(T[:,2],1);L=Ev[I,:3].sum(1);n=0
    for y in set(Y):
        q=np.where(Y==y)[0];md=np.median(L[q]);bad=q[L[q]<.45*md];ok=q[L[q]>=.45*md]
        for j in bad:Ev[I[j]]=Ev[I[ok[np.argsort(np.abs(T[ok,1]-T[j,1]))[:4]]]].mean(0);n+=1
    print('wall points relit',n,'of',len(I))
stripes()
enc=lambda a:np.round(np.sqrt(np.clip(a/EM,0,1))*255).astype(np.uint8)
os.makedirs('site/data',exist_ok=True);os.makedirs('site/tex',exist_ok=True)
buf=bytearray()
def put(a):
    a=np.ascontiguousarray(a)
    while len(buf)%4:buf.append(0)
    o=len(buf);buf.extend(a.tobytes());return o
def delta(a):# per column, 16 bit, split into low and high bytes
    a=a.astype(np.int64);e=np.diff(a,axis=0,prepend=0)&65535;e=np.where(e>32767,(65535-e)*2+1,e*2).astype(np.uint16);return np.concatenate([(e&255).astype(np.uint8).T.ravel(),(e>>8).astype(np.uint8).T.ravel()])
def dbyte(a):return (np.diff(a.astype(np.int16),axis=0,prepend=0)&255).astype(np.uint8).T.ravel()
# put the big parts of a mesh first and its small parts last, so that far away the small ones can be left out
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
CUT=(.12,.25,.5)
def order(P,I):
    n=len(P);I=I.reshape(-1,3);q=np.round(P*2000).astype(np.int64);q-=q.min(0);k=q[:,0]+q[:,1]*2000003+q[:,2]*2000003*400009;_,w=np.unique(k,return_inverse=True);W=w[I];N=int(w.max())+1
    c,l=connected_components(coo_matrix((np.ones(len(W)*2,np.int8),(np.r_[W[:,0],W[:,1]],np.r_[W[:,1],W[:,2]])),shape=(N,N)),directed=False);lv=l[w]
    lo=np.full((c,3),1e9);hi=np.full((c,3),-1e9);np.minimum.at(lo,lv,P);np.maximum.at(hi,lv,P);e=np.sort(hi-lo,axis=1);D=np.sqrt(np.linalg.norm(e,axis=1)*np.maximum(e[:,1],.004));D=np.maximum(D,np.linalg.norm(e,axis=1)*.3)
    b=np.digitize(D,CUT)[lv[I[:,0]]];o=np.argsort(-b,kind='stable');I=I[o];cnt=[int((b>=j).sum())*3 for j in(1,2,3)]
    f=I.ravel();_,first=np.unique(f,return_index=True);vo=f[np.sort(first)];back=np.full(n,-1,np.int64);back[vo]=np.arange(len(vo));return vo,back[f],cnt
TEXD=set('maple worn parq peel stone brick tile pool cosmic carpet stripe lino lock plat metro sand plank ceil wall terr grass wood ptile wtile wtilc wpool cpt ocpt ofab vct oldvct slat loop art prod artem frond willow ivy fern'.split())
out=[];pages=[p for p in pk['pages']];PH={}
def emit(z,m,s,P,Nn,Rg,C,Mt,I,L=None,K=None,U=None,LU=None,pg=-1,raw_=0):
    cut=None
    if m in('solid','cloth','glow','folk') and I.size>=1500:
        vo,I,cut=order(P,I.ravel().astype(np.int64));P,Nn,Rg,C,Mt=P[vo],Nn[vo],Rg[vo],C[vo],Mt[vo]
        if L is not None:L=L[vo]
        if K is not None:K=K[vo]
        if U is not None:U=U[vo]
    if not raw_:C=np.where(Mt[:,None]>.75,C*.5+.5*np.array([.93,.84,.7],np.float32),C)
    lo=P.min(0);hi=P.max(0);sc=np.maximum(hi-lo,1e-4);p=np.round((P-lo)/sc*65535).astype(np.uint16);e=dict(z=z,m=m,s=int(s),nv=len(P),ni=int(I.size),lo=[round(float(v),4) for v in lo],sc=[round(float(v),5) for v in sc],pg=pg)
    if cut and cut[0]<I.size:e['ct']=cut
    e['p']=put(delta(p));e['n']=put(dbyte(np.concatenate([np.round(np.clip(Nn,-1,1)*127).astype(np.int8).view(np.uint8),np.round(np.clip(Rg,0,1)*127).astype(np.uint8)[:,None]],1)));e['c']=put(dbyte(np.concatenate([np.round(C*255).astype(np.uint8),np.round(Mt*255).astype(np.uint8)[:,None]],1)))
    if L is not None:e['l']=put(dbyte(L))
    if K is not None:e['k']=put(dbyte(K))
    if U is not None:
        ul=U.min(0);us=np.maximum(U.max(0)-ul,1e-5);e['ul']=[float(v) for v in ul];e['us']=[float(v) for v in us];e['u']=put(delta(np.round((U-ul)/us*65535).astype(np.uint16)))
    if LU is not None:e['lu']=put(delta(LU))
    I=I.ravel().astype(np.int64);w=np.diff(I,prepend=0);w=np.where(w<0,-w*2-1,w*2);w=np.where(w>65534,65535,w);assert w.max()<65535,(w.max());e['i']=put(np.concatenate([(w&255).astype(np.uint8),(w>>8).astype(np.uint8)]));out.append(e)
for m,v0 in zip(d['mesh'],pk['v0']):
    s=m['s']
    if m['z']=='food' and (s if s<1000 else (s-1000)//4)>=2:continue
    n=m['nv'];P=f32(m['p'],n*3).reshape(-1,3);N_=f32(m['n'],n*3).reshape(-1,3);C=f32(m['c'],n*3).reshape(-1,3);q=f32(m['q'],n*2).reshape(-1,2);I=raw[m['i']:m['i']+m['ni']*4].view('<u4').astype(np.int64);U=f32(m['u'],n*2).reshape(-1,2) if m['m'] in TEXD else None;e=Ev[v0:v0+n];lit=m['m'] not in('glow','neon','neonV','neonExit','sky','glass','artem')
    emit(m['z'],m['m'],s,P,N_,q[:,0],C,q[:,1],I,np.concatenate([enc(e[:,:3]),np.zeros((n,1),np.uint8)],1) if lit else None,np.concatenate([enc(e[:,3:]),np.zeros((n,1),np.uint8)],1) if lit and m['z'] in('dept','wind','river') else None,U)
from trim import trims
for m,P,N_,U,e,I in trims(d,f32,Ev,pk['v0']):n=len(P);emit('wind',m,37,P,N_,np.full(n,.5,np.float32),np.ones((n,3),np.float32),np.zeros(n,np.float32),I,np.concatenate([enc(e),np.zeros((n,1),np.uint8)],1),np.zeros((n,4),np.uint8),U)
import glob as gl_
for f in gl_.glob('site/tex/l[mk][0-9]*.jpg'):os.remove(f)
H={}
for i,(pg,x,y,w,h) in pk['info'].items():H[pg]=max(H.get(pg,0),y+h+1)
H={k:(v+7)//8*8 for k,v in H.items()};imgs={k:np.zeros((v,2048,6),np.float32) for k,v in H.items()}
import struct
qt=np.dtype([('P','<f4',3),('A','<f4',3),('B','<f4',3),('n','<f4',3),('w','<i4'),('h','<i4'),('off','<i4'),('z','<i4')])
sz=os.path.getsize('/tmp/b.bin')
f=open('/tmp/b.bin','rb');nT,nQ,nV,nL,nP=np.fromfile(f,'<i4',5);f.seek(20+12*len(d['Z'])+int(nT)*(36+12+12+4+4+12)+int(nV)*(12+12+4)+int(nL)*36);qa=np.fromfile(f,qt,nQ)
G={}
for i,(pg,x,y,w,h) in pk['info'].items():
    i=int(i);q=d['quads'][i];a=Et[qa[i]['off']:qa[i]['off']+w*h].reshape(h,w,6);im=imgs[pg];im[y:y+h,x:x+w]=a;im[y-1,x:x+w]=a[0];im[y+h,x:x+w]=a[-1];im[y:y+h,x-1]=a[:,0];im[y:y+h,x+w]=a[:,-1]
    if pages[pg]==3:continue
    G.setdefault((q[1],q[0],q[2],pg),[]).append((q,x,y,w,h))
for (z,m,s,pg),L in G.items():
    P=[];N_=[];C=[];R=[];M=[];U=[];LU=[];I=[]
    for q,x,y,w,h in L:
        p,a,b,n=[np.array(q[k],np.float32) for k in(3,4,5,6)];u=np.array(q[7],np.float32);b0=len(P)*4;P.append([p,p+a,p+b,p+a+b]);N_.append([n]*4);C.append([q[8]]*4);R+=[q[9][0]]*4;M+=[q[9][1]]*4
        # keep texture numbers small so they pack well
        o=np.floor(u.min(0));U.append([u[0]-o,u[1]-o,u[2]-o,u[1]+u[2]-u[0]-o]);k=65535;HH=H[pg];LU.append([[x/2048*k,y/HH*k],[(x+w)/2048*k,y/HH*k],[x/2048*k,(y+h)/HH*k],[(x+w)/2048*k,(y+h)/HH*k]])
        I+=([b0,b0+1,b0+3,b0,b0+3,b0+2] if np.dot(np.cross(a,b),n)>0 else [b0,b0+3,b0+1,b0,b0+2,b0+3])
    c=lambda a:np.array(a,np.float32).reshape(-1,np.array(a).shape[-1])
    emit(z,m,s,c(P),c(N_),np.array(R,np.float32),c(C),np.array(M,np.float32),np.array(I),U=c(U),LU=np.round(c(LU)).astype(np.uint16),pg=pg)
for k,im in imgs.items():
    if pages[k]==3:continue
    Image.fromarray(enc(im[...,:3])).save(f'site/tex/lm{k}.jpg',quality=90,subsampling=0)
    if pages[k]==1:Image.fromarray(enc(im[...,3:])).save(f'site/tex/lk{k}.jpg',quality=90,subsampling=0)
dyn={}
for k,m in d['dyn'].items():
    n=m['nv'];P=f32(m['p'],n*3).reshape(-1,3);N_=f32(m['n'],n*3).reshape(-1,3);C=f32(m['c'],n*3).reshape(-1,3);q=f32(m['q'],n*2).reshape(-1,2);I=raw[m['i']:m['i']+m['ni']*4].view('<u4').astype(np.int64);emit('dyn',k,0,P,N_,q[:,0],C,q[:,1],I)
# the lamps, for haze and highlights: neighbours of the same kind are joined into one
LG={}
for l in d['lamps']:
    w=max(l[3:6]);
    if w<.02:continue
    LG.setdefault((l[8],l[7],round(l[0]/1.6),round(l[1]/1.2),round(l[2]/1.6)),[]).append(l)
LM=[]
for (z,fl,*_),g in LG.items():
    g=np.array(g,np.float64);w=g[:,3:6].max(1);LM.append([*(np.average(g[:,:3],axis=0,weights=w)),*g[:,3:6].sum(0),g[:,6].max(),fl,z])
LM=np.array(LM,'<f4');print('lamps',len(d['lamps']),'->',len(LM));lmo=put(LM)
S=np.array(d['solids'],'<f4');po=put(np.concatenate([enc(Ep)],1));so=put(S)
json.dump(dict(mesh=out,grids=pk['grids'],probes=po,np=npb,lamps=lmo,nl=len(LM),solids=so,ns=len(S),conv=d['conv'],lifts=d['lifts'],spots=d['spots'],lm={str(k):[2048,v] for k,v in H.items()},EM=EM,size=len(buf)),open('site/data/mall.json','w'),separators=(',',':'))
co=zlib.compressobj(9,zlib.DEFLATED,31);z=co.compress(bytes(buf))+co.flush();open('site/data/mall.bin','wb').write(z);print('meshes',len(out),'raw MB',len(buf)/1e6,'packed MB',len(z)/1e6,'verts',sum(m['nv'] for m in out),'tris',sum(m['ni'] for m in out)//3)
for q in('art','prod'):
    im=Image.open(f'out/{q}.png').convert('RGB');print(im.size);im.save(f'site/tex/{q}.jpg',quality=86,subsampling=0)
import shutil,glob
for f in glob.glob('tex/*'):
    if os.path.basename(f) not in('tile_n_.jpg',):shutil.copy(f,'site/tex/')
import glob
for f in glob.glob('out/mn_*.jpg'):shutil.copy(f,'site/tex/'+os.path.basename(f))
shutil.copy('out/people.bin','site/data/people.bin');shutil.copy('out/people.json','site/data/people.json');shutil.copy('people.js','site/people.js')
print(os.popen('du -sh site; ls -laS site/tex | head -12').read())
