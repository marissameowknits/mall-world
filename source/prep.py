import json,numpy as np,subprocess,sys,time
from PIL import Image
d=json.load(open('out/world.json'));raw=np.fromfile('out/world.bin',np.uint8);ZK=list(d['Z']);rng=np.random.default_rng(1)
f32=lambda o,n:raw[o:o+n*4].view('<f4');lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
AV={}
def avg(m):
    if m not in AV:
        k={'pool':'tile','wtilc':'wtile','wpool':'wtile'}.get(m,m)
        try:a=lin(np.asarray(Image.open(f'tex/{k}.jpg').resize((64,64)),np.float32)/255).mean((0,1))
        except Exception:a=np.array({'frond':[.06,.2,.08],'willow':[.2,.3,.1],'ivy':[.08,.2,.08],'fern':[.08,.24,.1],'art':[.45,.4,.35],'prod':[.42,.36,.3],'artem':[.45,.4,.35]}.get(m,[1,1,1]),np.float32)
        AV[m]=np.minimum(a,.9)
    return AV[m]
FL={'glass':1,'frond':2,'willow':2,'ivy':2,'fern':2,'sky':4,'glow':8,'neon':8,'neonExit':8,'neonV':8,'art':0,'artem':8}
EM={'glow':1.5,'neon':2.2,'neonV':.6,'neonExit':1.2,'artem':.8}
tp=[];alb=[];emi=[];tf=[];tk=[];ti=[];vp=[];vn=[];vz=[];nv=0
for m in d['mesh']:
    P=f32(m['p'],m['nv']*3).reshape(-1,3);N_=f32(m['n'],m['nv']*3).reshape(-1,3);C=lin(f32(m['c'],m['nv']*3).reshape(-1,3));I=raw[m['i']:m['i']+m['ni']*4].view('<u4').reshape(-1,3).astype(np.int64);n=len(I)
    m['v0']=nv;tp.append(P[I].reshape(n,9));c=C[I[:,0]];fl=FL.get(m['m'],0);alb.append(np.zeros((n,3)) if fl&12 else c*avg(m['m']));emi.append(c*EM[m['m']] if m['m'] in EM else np.zeros((n,3)));tf.append(np.full(n,fl));tk.append(np.zeros(n));ti.append(I+nv)
    vp.append(P);vn.append(N_);z=ZK.index(m['z']);fz=z|(256 if fl&2 else 0)
    s=m['s'];per=(s if s<1000 else (s-1000)//4) if m['z']=='food' else 0
    if fl&13 and m['m'] not in('art',) or per==3:fz|=512
    vz.append(np.full(m['nv'],fz));nv+=m['nv']
Q=d['quads'];nq=len(Q)
for i,q in enumerate(Q):
    P,A,B=[np.array(q[k],np.float32) for k in(3,4,5)];a=lin(np.array(q[8],np.float32))*avg(q[0])*(.3 if q[9][1]>.5 else 1);tp.append(np.array([np.concatenate([P,P+A,P+A+B]),np.concatenate([P,P+A+B,P+B])]));alb.append([a,a]);emi.append(np.zeros((2,3)));tf.append([FL.get(q[0],0)]*2);tk.append([1,1]);ti.append([[i,0,0],[i,1,0]])
cat=lambda l,t:np.concatenate([np.asarray(x) for x in l]).astype(t)
tp,alb,emi,tf,tk,ti,vp,vn,vz=[cat(l,t) for l,t in((tp,'<f4'),(alb,'<f4'),(emi,'<f4'),(tf,'<i4'),(tk,'<i4'),(ti,'<i4'),(vp,'<f4'),(vn,'<f4'),(vz,'<i4'))];nt=len(tp)
L=np.array([[l[0],l[1],l[2],l[3],l[4],l[5],l[6],l[7],l[8]] for l in d['lamps']],'<f4');S=np.array(d['solids'],np.float32)
def free(p):
    ok=np.ones(len(p),bool)
    for s in S:ok&=~np.all((p>s[:3]-.02)&(p<s[3:]+.02),1)
    return p[ok]
def cloud(n,b,ys):
    y=np.array(ys)[rng.integers(0,len(ys),n)];return free(np.stack([rng.uniform(b[0]+.2,b[2]-.2,n),y,rng.uniform(b[1]+.2,b[3]-.2,n)],1).astype(np.float32))
pts=np.concatenate([cloud(9000,[-22,-60,22,60],[1.6,.6,7.6,7.6,2.7]),cloud(2500,[-5,-60,5,60],[1.6,4,7.6,9,-.4]),cloud(700,[2,36,13,60],[1.4]),*[cloud(6000,d['Z'][z]['b'],[1.6,.6,1.6,7.6,6.6,3.2]) for z in('hollis','weldon','bright')],cloud(9000,[-24.2,-58,22,58],[25.6,24.6,26.4]),cloud(7500,d['Z']['dept']['b'],[1.6,.6,1.6,7.6,6.6,3.2]),cloud(4500,[26,-26,100,14],[.8,1.6]),cloud(9000,d['Z']['river']['b'],[1.6,3.3,.7]),cloud(5000,d['Z']['office']['b'],[7.6,7.9,6.7]),cloud(9000,d['Z']['halls']['b'],[1.6]),cloud(3500,[-50,-30,-26,14],[1.6,.5,2.4]),cloud(26000,[-170,370,-50,414],[1.6,.4,1.6,3.,5.,7.5]),cloud(2500,[-13.2,60.2,-6,76],[1.6,.7,3.6,4.8]),cloud(2000,[-42,-50,-26.2,-34],[1.6,.7,3.6,4.8]),*[cloud(3000,d['Z'][z]['b'],h) for z,h in(('cine',[7.6,8.5,10.5,12.6]),('beach',[7.7,8.2]))]])
print('view points',len(pts),'tris',nt)
# light probes: a grid at body height
Pr=[];G=[]
def grid(z,x0,z0,x1,z1,y,st=3.,nm=None):
    nx=int((x1-x0)/st)+1;nz=int((z1-z0)/st)+1;G.append([nm or z,x0,z0,y,st,nx,nz,len(Pr)]);[Pr.append([x0+i*st,y,z0+j*st,ZK.index(z)]) for j in range(nz) for i in range(nx)]
grid('con',-13,-59,14,61,1.);grid('con',-13,-59,14,61,7.);grid('dept',-25,-99,26,-60,1.);grid('dept',-25,-99,26,-60,6.8);grid('food',27,-24,75,13,1.);grid('river',-4,61,41,141,1.);grid('cine',27,-25,66,14,7.6);grid('water',-49,-29,-26,14,1.);grid('water',-169,371,-50,414,1.,3.,'waterF');grid('office',-85,19,-26,54,7);grid('halls',27,19,145,54,1.,2.);grid('beach',27,19,66,54,7.2)
for z in('hollis','weldon','bright'):
    b=d['Z'][z]['b'];[grid(z,b[0]+1,b[1]+1,b[2],b[3],y) for y in(1.,7.)]
grid('wind',-122,-92,-6,106,1.2,3.);grid('third',-25,-59,26,60,25.1,3.)
Pr=np.array(Pr,'<f4')
amb=np.array([d['Z'][z]['amb'] for z in ZK],'<f4')
def write(fn,qr):
    with open(fn,'wb') as f:
        np.array([nt,nq,nv,len(L),len(Pr)],'<i4').tofile(f);amb.tofile(f)
        for a in(tp,alb,emi,tf,tk,ti,vp,vn,vz,L):a.tofile(f)
        f.write(qr);Pr.tofile(f)
qt=np.dtype([('P','<f4',3),('A','<f4',3),('B','<f4',3),('n','<f4',3),('w','<i4'),('h','<i4'),('off','<i4'),('z','<i4')])
qa=np.zeros(nq,qt)
for i,q in enumerate(Q):qa[i]=(q[3],q[4],q[5],q[6],0,0,0,ZK.index(q[1]))
write('/tmp/a.bin',qa.tobytes());open('/tmp/p.bin','wb').write(np.int32(len(pts)).tobytes()+pts.astype('<f4').tobytes())
t=time.time();subprocess.check_call(['./bake','p','/tmp/a.bin','/tmp/vis.bin','/tmp/p.bin']);vis=np.fromfile('/tmp/vis.bin','<u4');base=nt-2*nq;seen=(vis[base::2]|vis[base+1::2])>0;print('visible faces',seen.sum(),'of',nq,'%.0fs'%(time.time()-t))
np.save('/tmp/tvis.npy',vis)
# pack light-map pages: concourse, Vesper's, everything else
PG=2048;pages=[]
def dens(q):
    z,m,n=q[1],q[0],q[6]
    d_={'con':8.6,'dept':8,'food':8,'river':8,'office':6.5,'halls':10,'water':6.2,'cine':5,'hollis':9,'weldon':9,'bright':9,'third':7.5}.get(z,5)
    if n[1]>.5 and m in('maple','parq','carpet','worn') and z not in('hollis','weldon','bright'):d_*=1.25
    if n[1]<-.5:d_*=.7
    if z=='con' and q[3][1]>15:d_*=.5
    if m=='sand' or m=='grass':d_=3.5
    if z=='food' and q[2]>=2:d_=1
    return d_
grp=lambda q:0 if q[1]=='con' else 1 if q[1] in('dept','river') else 4 if q[1] in('hollis','weldon') else 5 if q[1]=='bright' else 6 if q[1] in('office','halls') else 7 if q[1]=='third' else 3 if q[1]=='food' and q[2]>=2 else 2
off=0;info={}
for g in(0,1,2,4,5,6,7,3):
    it=[]
    for i,q in enumerate(Q):
        if not seen[i] or grp(q)!=g:continue
        la,lb=np.linalg.norm(q[4]),np.linalg.norm(q[5]);k=dens(q);w=int(np.clip(np.ceil(la*k),2,1000));h=int(np.clip(np.ceil(lb*k),2,1000));it.append((h,w,i))
    it.sort(reverse=True);x=y=1;hh=0;pg=None
    for h,w,i in it:
        if x+w+1>PG:x=1;y+=hh+2;hh=0
        if pg is None or y+h+1>PG:pg=len(pages);pages.append(g);x=y=1;hh=0
        qa[i]['w']=w;qa[i]['h']=h;qa[i]['off']=off;off+=w*h;info[i]=(pg,x,y,w,h);x+=w+2;hh=max(hh,h)
    print('group',g,len(it),'pages',pages.count(g),'last y',y+hh)
print('texels',off)
write('/tmp/b.bin',qa.tobytes());json.dump(dict(info=info,pages=pages,grids=G,nq=nq,nv=nv,np=len(Pr),texels=off,v0=[m['v0'] for m in d['mesh']]),open('out/pack.json','w'))
