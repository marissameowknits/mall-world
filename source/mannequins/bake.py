"""the light version of each figure: fewer triangles, a texture layout, and the lost detail painted in as slopes and shade.
bake.py <name> [size]  ->  o/<name>_lo.npz, o/<name>.png"""
import bpy,sys,numpy as np,time
from lib import *
import xatlas
from cut import fields
name=sys.argv[1];SZ=int(sys.argv[2]) if len(sys.argv)>2 else 1024
P=list(np.load(f'o/{name}_hi.npy',allow_pickle=True)[0]);sex='m' if name in('hoodie','jacket') else 'f';B=Body(sex);JA=B.joints_A();J=B.J
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def ob(n,V,F,smooth_=True):
    m=bpy.data.meshes.new(n);m.from_pydata(np.asarray(V,float).tolist(),[],np.asarray(F,int).tolist());m.update()
    m.polygons.foreach_set('use_smooth',[smooth_]*len(m.polygons));o=bpy.data.objects.new(n,m);sc.collection.objects.link(o);return o
def get(o):
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());m=e.to_mesh();v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v);m.calc_loop_triangles();f=np.empty(len(m.loop_triangles)*3,np.int32);m.loop_triangles.foreach_get('vertices',f);e.to_mesh_clear();return v.reshape(-1,3).astype(float),f.reshape(-1,3).astype(int)
def dec(V,F,n):
    if len(F)<=n:return V,F
    o=ob('d',V,F);m=o.modifiers.new('d','DECIMATE');m.ratio=n/len(F);m.use_collapse_triangulate=True;r=get(o);bpy.data.objects.remove(o);return r
t0=time.time();lo=[]
for p in P:
    hi=p.get('H',(p['V'],p['F']));p['hi']=hi;V,F=dec(hi[0],hi[1],p['tris']);a=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1);F=F[a>1e-9];p['lo']=(V,F)
# what can never be seen is thrown away: faces from which no ray gets out
from mathutils.bvhtree import BVHTree
from mathutils import Vector
VV=np.vstack([p['lo'][0] for p in P if p['kind']!='cap']);o_=np.cumsum([0]+[len(p['lo'][0]) for p in P if p['kind']!='cap']);FF=np.vstack([p['lo'][1]+o_[i] for i,p in enumerate([p for p in P if p['kind']!='cap'])]);T=BVHTree.FromPolygons([tuple(v) for v in VV],[tuple(map(int,f)) for f in FF])
rng=np.random.default_rng(1);k=np.arange(64)+.5;ph=np.arccos(1-2*k/64);th=np.pi*(1+5**.5)*k;D=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],1)
n0=n1=0
for p in P:
    if p['kind'] in('cap','stand'):continue
    V,F=p['lo'];c=V[F].mean(1);n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12);keep=np.zeros(len(F),bool)
    for i in range(len(F)):
        for q in(np.array([[1/3]*3,[.8,.1,.1],[.1,.8,.1],[.1,.1,.8]])@V[F[i]]):
            q=Vector(q+n[i]*.0012)
            for d in D[(D@n[i])>.08]:
                if T.ray_cast(q,Vector(d),.6)[0] is None:keep[i]=1;break
            if keep[i]:break
    n0+=len(F);n1+=keep.sum();F=F[keep];u,i=np.unique(F,return_inverse=True);p['lo']=(V[u],i.reshape(-1,3))
P=[p for p in P if len(p['lo'][1])];print(name,'tris',n0,'->',n1,'time',round(time.time()-t0),flush=True)
# texture layout: faces and hands get more room than hems
SC=dict(skin=1,eye=1.7,cloth=1,patch=1.1,stand=.4,shoe=1.0,cap=.5,collar=1.15,belt=1,metal=.8,tie=1.2,cord=.8,hair=1.25,face=2.2,button=1.1,pleat=.95)
at=xatlas.Atlas()
for p in P:
    V,F=p['lo'];s=SC.get(p['kind'],1);S=np.full(len(V),s,float)
    if p['kind']=='skin':h=V[:,1]>J['neck'][1]+.03;S=np.where(h,1.75,np.where(np.abs(V[:,0])>J['wL'][0]-.06,1.25,.95));S=np.where((V[:,1]<.75)&~h&(np.abs(V[:,0])<J['wL'][0]-.06),.85,S);c=J['head'] if h.mean()>.5 else np.array([0,1.,0])
    else:c=V.mean(0)
    # scaling must be the same for a whole chart, so split by scale
    p['q']=[]
    for s in np.unique(S[F].max(1)):
        m=S[F].max(1)==s;u,i=np.unique(F[m],return_inverse=True);at.add_mesh((V[u]*s).astype(np.float32),i.reshape(-1,3).astype(np.uint32));p['q'].append((u,np.nonzero(m)[0]))
co=xatlas.ChartOptions();co.max_iterations=4;co.max_cost=9.;co.normal_deviation_weight=1.;co.roundness_weight=.01;co.straightness_weight=2.;co.normal_seam_weight=1.;po=xatlas.PackOptions();po.resolution=SZ;po.padding=2;po.bilinear=True;po.create_image=False;po.bruteForce=True if hasattr(po,'bruteForce') else 0;po.rotate_charts=True
lo_,hi_=100,1600
for _ in range(7):
    # the biggest scale that still fits on one page
    mid=(lo_+hi_)/2;po.texels_per_unit=mid;po.resolution=SZ;at.generate(co,po)
    if at.atlas_count<=1 and at.width<=SZ and at.height<=SZ:lo_=mid
    else:hi_=mid
k_=.997
while 1:
    po.texels_per_unit=lo_*k_;at.generate(co,po)
    if at.atlas_count<=1 and at.width<=SZ and at.height<=SZ:break
    k_*=.985
print('texels per metre',round(lo_),'pages',at.atlas_count,'charts',at.chart_count,'use',round(at.utilization,2),at.width,at.height,flush=True)
k=0
for p in P:
    V,F=p['lo'];uv=np.zeros((len(F),3,2))
    for u,fi in p['q']:
        vm,ix,t=at[k];k+=1;uv[fi]=t[ix]*[at.width/SZ,at.height/SZ]
    p['luv']=uv
# paint
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=1;sc.world=bpy.data.worlds.new('w');sc.world.light_settings.distance=.13
img={k:bpy.data.images.new(k,SZ,SZ,float_buffer=True,is_data=True) for k in('N','A')};mt=bpy.data.materials.new('m');mt.use_nodes=True;nd=mt.node_tree.nodes;tx=nd.new('ShaderNodeTexImage');nd.active=tx
hs,ls=[],[]
for i,p in enumerate(P):
    h=ob(f'h{i}',*p['hi']);l=ob(f'l{i}',*p['lo']);l.data.materials.append(mt);ul=l.data.uv_layers.new(name='u');ul.data.foreach_set('uv',p['luv'].reshape(-1).astype(np.float32));l.hide_render=True;hs.append(h);ls.append(l)
    if p['kind'] in('cap','stand'):h.hide_render=p['kind']=='cap'
b=sc.render.bake;b.use_selected_to_active=True;b.margin=0;b.normal_space='OBJECT'
def go(kind,im,s):
    tx.image=im;sc.cycles.samples=s;first=True
    for i,p in enumerate(P):
        bpy.ops.object.select_all(action='DESELECT');ls[i].hide_render=False;hr=hs[i].hide_render;hs[i].hide_render=False;hs[i].select_set(True);ls[i].select_set(True);bpy.context.view_layer.objects.active=ls[i];e=.0045 if p['kind'] in('cloth','pleat') else .003
        bpy.ops.object.bake(type=kind,use_selected_to_active=True,cage_extrusion=e,max_ray_distance=e*2.6,normal_space='OBJECT',margin=0,use_clear=first);first=False;ls[i].hide_render=True;hs[i].hide_render=hr
go('NORMAL',img['N'],1);print('normals',round(time.time()-t0),flush=True);go('AO',img['A'],40);print('shade',round(time.time()-t0),flush=True)
def px(im):a=np.empty(SZ*SZ*4,np.float32);im.pixels.foreach_get(a);return a.reshape(SZ,SZ,4)
No,Ao=px(img['N'])[...,:3],px(img['A'])[...,0]
no=No*2-1;no=np.stack([no[...,0],no[...,2],-no[...,1]],-1) if False else no
# into slopes across each triangle's own texture directions, the way the game's shader rebuilds them
R=np.zeros((SZ,SZ,3),np.float32);R[...,:2]=.5;R[...,2]=1;M=np.zeros((SZ,SZ),bool);bad=0
for p in P:
    V,F=p['lo'];# normals of the light mesh: averaged over the detailed one so that shading is right without the texture as well
    hv,hf=p['hi'];Nh=vnorm(hv,hf);Nl=vnorm(V,F)
    if p['kind'] not in('patch','collar','button','belt','metal','stand','cap','tie','face'):d,i=cKDTree(hv).query(V,k=6);w=1/(d+.002);Q=(Nh[i]*w[...,None]).sum(1);Q/=np.maximum(np.linalg.norm(Q,axis=1,keepdims=True),1e-9);Nl=np.where(((Q*Nl).sum(1)>.5)[:,None],Q,Nl)
    p['N']=Nl;uv=p['luv']*SZ
    for t in range(len(F)):
        a,b_,c=uv[t];x0,y0=np.floor(np.min(uv[t],0)-1.2).astype(int);x1,y1=np.ceil(np.max(uv[t],0)+1.2).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,SZ-1),min(y1,SZ-1);X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);d=(b_[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b_[1]-a[1])
        if abs(d)<1e-9:continue
        l1=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d;l2=((b_[0]-a[0])*(Y-a[1])-(X-a[0])*(b_[1]-a[1]))/d;L=np.stack([1-l1-l2,l1,l2],-1);ins=(L>=-1e-4).all(-1)
        if not ins.any():continue
        yy,xx=np.nonzero(ins);L=L[yy,xx];px_,py_=xx+x0,yy+y0;n=L@Nl[F[t]];n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);e1,e2=V[F[t,1]]-V[F[t,0]],V[F[t,2]]-V[F[t,0]];u1,u2=(uv[t,1]-uv[t,0])/SZ,(uv[t,2]-uv[t,0])/SZ;A=np.cross(e2,n);B_=np.cross(n,e1);T_=A*u1[0]+B_*u2[0];Bt=A*u1[1]+B_*u2[1];iv=1/np.sqrt(np.maximum(np.maximum((T_**2).sum(1),(Bt**2).sum(1)),1e-20))[:,None];T_*=iv;Bt*=iv
        w=no[py_,px_];ln=np.linalg.norm(w,axis=1);ok=(ln>.5)&((w*n).sum(1)>.12);w=w/np.maximum(ln,1e-6)[:,None];tt,bb,tb=(T_*T_).sum(1),(Bt*Bt).sum(1),(T_*Bt).sum(1);wt,wb=(w*T_).sum(1),(w*Bt).sum(1);D_=np.maximum(tt*bb-tb*tb,1e-9);x=(wt*bb-wb*tb)/D_;y=(wb*tt-wt*tb)/D_;z=np.maximum((w*n).sum(1),.12);x,y=x/z,y/z;q=np.maximum(np.hypot(x,y)/1.9,1);x,y=x/q,y/q;x,y=np.where(ok,x,0),np.where(ok,y,0);bad+=(~ok).sum()
        # stored as a unit slope: x/sqrt(1+x2+y2)
        s=np.sqrt(1+x*x+y*y);R[py_,px_,0]=x/s*.5+.5;R[py_,px_,1]=y/s*.5+.5;R[py_,px_,2]=np.where(ok,np.clip(Ao[py_,px_],0,1),.6);M[py_,px_]=True
print('covered',round(M.mean(),3),'missed',bad,round(time.time()-t0),flush=True)
# let the colours run past the edges of each piece
from scipy.ndimage import distance_transform_edt
i=distance_transform_edt(~M,return_indices=True)[1];R=R[i[0],i[1]]
from PIL import Image
Image.fromarray((np.clip(R[::-1],0,1)*255+.5).astype(np.uint8)).save(f'o/{name}.png')
# cloth directions for the printed patterns, colour ids, weights
def pat(p,Q,c):
    """metres across and along the cloth, for the corners of each triangle"""
    out=np.zeros(Q.shape[:2]+(2,));ck=Q.mean(1)
    def wrap(a,cx,cz,r):
        an=np.arctan2(a[...,0]-cx,a[...,2]-cz);m=an.mean(1,keepdims=True) if 0 else np.arctan2(np.sin(an).sum(1),np.cos(an).sum(1))[:,None];return (m+np.angle(np.exp(1j*(an-m))))*r
    if p['kind'] in('cloth','pleat') and p['uv'] is not p['V']:
        t=np.stack([wrap(Q,0,0,.155),Q[...,1]],-1);out[:]=t
        if p['c']==1 or p['c']==3:
            for S,q in(('L',1),('R',-1)):
                a,e,w=JA['s'+S],JA['e'+S],JA['w'+S];m=(q*ck[:,0]>JA['sL'][0]+.02)&(ck[:,1]>JA['wL'][1]-.12);ax=(w-a)/np.linalg.norm(w-a);u=np.cross(ax,[0,0,1.]);u/=np.linalg.norm(u);v=np.cross(ax,u);r=Q-a;K=np.stack([r@u,0*r[...,0],r@v],-1);out[m]=np.stack([wrap(K,0,0,.062),r@ax],-1)[m]
        if p['c']==2 and name in('hoodie','jacket','you'):
            for q in(1,-1):m=q*ck[:,0]>0;K=Q.copy();out[m]=np.stack([wrap(K,q*J['kL'][0],0,.088)+q*.4,Q[...,1]],-1)[m]
    else:out=np.stack([Q[...,0],Q[...,1]],-1)
    return out
def ribs(c,y,x,t,ln,nd):return np.where((c[:,1]<y)&(np.abs(c[:,0])<x)|((c-ln[0])@nd[0]>t)&(c[:,0]>x)|((c-ln[1])@nd[1]>t)&(c[:,0]<-x),3,1)
def ids(p,V,F):
    c=V[F].mean(1);return ribs(c,*p['idf']) if p.get('idf') is not None else np.full(len(F),p['c'])
def finish(parts):
    X={k:[] for k in('p','n','uv','u2','c','q','w','i')};o=0
    for p in parts:
        V,F,uv=p['V_'],p['F_'],p['uv_'];hv=p['V'];d,i=cKDTree(hv).query(V,k=3);k=1/(d+.0006);k/=k.sum(1,keepdims=True);W=(p['w'][i]*k[...,None]).sum(1);U=(np.asarray(p['uv'])[i]*k[...,None]).sum(1);c=ids(p,V,F);u2=pat(p,U[F],c)
        r=np.column_stack([F.reshape(-1),np.round(uv.reshape(-1,2)*65535),np.round(u2.reshape(-1,2)*2000),np.repeat(c,3)]).astype(np.int64);u,ix,inv=np.unique(r,axis=0,return_index=True,return_inverse=True);f0=F.reshape(-1)[ix]
        X['p'].append(V[f0]);X['n'].append(p['N_'][f0]);X['uv'].append(uv.reshape(-1,2)[ix]);X['u2'].append(u2.reshape(-1,2)[ix]);X['c'].append(np.repeat(c,3)[ix]);X['q'].append(np.full(len(ix),p['part']));X['w'].append(W[f0]);X['i'].append(inv.reshape(-1,3)+o);o+=len(ix)
    return {k:np.concatenate(v) for k,v in X.items()}
res={}
for p in P:p['V_'],p['F_'],p['uv_'],p['N_']=*p['lo'],p['luv'],p['N']
res[0]=finish(P)
# still lighter ones for further away, keeping the same picture
for L,target in(() if name=='you' else((1,3300),(2,950))):
    tot=sum(len(p['lo'][1]) for p in P);Q=[]
    for p in P:
        V,F=p['lo'];n=len(F)*target/tot
        if L==2 and p['kind'] in('button','cord','metal','eye','cap') and len(F)<400 and p['part']>=0 or L==1 and p['kind']=='metal' and len(F)<70:continue
        n=max(int(n*(1.25 if p['kind']=='skin' else 1)),14 if L==1 else 8);o=ob('d',V,F);ul=o.data.uv_layers.new(name='u');ul.data.foreach_set('uv',p['luv'].reshape(-1).astype(np.float32));m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,n/len(F));m.use_collapse_triangulate=True;e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=e.to_mesh();me.calc_loop_triangles();v=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',v);f=np.empty(len(me.loop_triangles)*3,np.int32);me.loop_triangles.foreach_get('loops',f);lv=np.empty(len(me.loops),np.int32);me.loops.foreach_get('vertex_index',lv);u=np.empty(len(me.loops)*2,np.float32);me.uv_layers['u'].data.foreach_get('uv',u);v=v.reshape(-1,3).astype(float);u=u.reshape(-1,2)[f].reshape(-1,3,2);f=lv[f].reshape(-1,3).astype(int);e.to_mesh_clear();bpy.data.objects.remove(o)
        if not len(f):continue
        d,i=cKDTree(V).query(v);p2=dict(p);p2['V_'],p2['F_'],p2['uv_'],p2['N_']=v,f,np.clip(u,0,1),p['N'][i];Q.append(p2)
    res[L]=finish(Q)
np.savez(f'o/{name}_lo.npz',**{f'{k}{L}':v for L,r in res.items() for k,v in r.items()},**{'J_'+k:v for k,v in J.items()});print(name,[(len(r['p']),len(r['i'])) for r in res.values()],'done',round(time.time()-t0))
