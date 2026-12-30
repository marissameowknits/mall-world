"""clothes on hangers and folded on tables, for the racks: draped with the cloth simulator, then made light. hang.py cut | hang.py finish"""
import bpy,sys,json,subprocess
from lib import *
from asm import slab,lip,fair,loop,out
from shoes import tube
from scipy.ndimage import distance_transform_edt as edt
from matplotlib.path import Path
S=.004
def flat(poly,th=.034,ed=.055):
    """a pillow with this outline. poly: right half as (z,y), top centre first, bottom centre last"""
    P=np.array(poly+[(-z,y) for z,y in poly[::-1]]);z=np.arange(-.62,.62,S);y=np.arange(-1.32,.50,S);Z,Y=np.meshgrid(z,y,indexing='ij');m=Path(P).contains_points(np.stack([Z.ravel(),Y.ravel()],1)).reshape(Z.shape);d=(edt(m)-edt(~m))*S;d=gaussian_filter(d,1.5);x=np.arange(-.07,.071,S*1.5)
    T=th*np.sqrt(np.clip(1-(1-np.clip(d/ed,0,1))**2,0,1));D=np.maximum(np.abs(x)[:,None,None]-T[None],-d[None]);D=gaussian_filter(D,.8).astype(np.float32).transpose(0,2,1)
    v,f,_,_=marching_cubes(np.pad(D,1,constant_values=.1),0);v=v-1;V=np.stack([x[0]+v[:,0]*S*1.5,y[0]+v[:,1]*S,z[0]+v[:,2]*S],1);c=V.mean(0);n=np.cross(V[f[:,1]]-V[f[:,0]],V[f[:,2]]-V[f[:,0]])
    if (n*(V[f].mean(1)-c)*[1,.0,.0]).sum()<0:f=f[:,::-1]
    return V,f
KIND=dict(
 tee=dict(p=[(0,.41),(.07,.405),(.085,.39),(.205,.335),(.335,.155),(.262,.095),(.226,.19),(.226,-.32),(0,-.32)],neck=(.085,.075),hem=-.31,cuff=((.335,.155),(.262,.095)),len=1.),
 shirt=dict(p=[(0,.41),(.07,.405),(.085,.39),(.205,.335),(.50,-.10),(.43,-.15),(.235,.17),(.23,-.37),(0,-.37)],neck=(.075,.055),hem=-.36,cuff=((.50,-.10),(.43,-.15)),len=1.,collar=(.030,.044)),
 coat=dict(p=[(0,.41),(.07,.405),(.085,.39),(.215,.335),(.53,-.13),(.44,-.19),(.25,.15),(.29,-.72),(0,-.72)],neck=(.08,.11),hem=-.71,cuff=((.53,-.13),(.44,-.19)),len=1.36,collar=(.034,.07),stiff=1),
 dress=dict(p=[(0,.40),(.05,.40),(.075,.39),(.13,.35),(.155,.17),(.128,-.02),(.42,-1.20),(0,-1.24)],neck=(.10,.12),hem=-1.19,len=1.95),
 gown=dict(p=[(0,.40),(.05,.40),(.075,.39),(.185,.335),(.30,.12),(.23,.075),(.165,.17),(.135,-.02),(.36,-1.20),(0,-1.24)],neck=(.085,.10),hem=-1.19,cuff=((.30,.12),(.23,.075)),len=1.95))
def cut():
    for k,(n,o) in enumerate(KIND.items()):
        V,f=flat(o['p'],.030);x,y,z=V.T;w,dp=o['neck'];c=np.maximum(o['hem']-y,w*(1-np.hypot(z/w,(y-.405)/np.where(x>0,dp,dp*.35))));
        if 'cuff' in o:
            a,b=np.array(o['cuff'][0]),np.array(o['cuff'][1]);m=(a+b)/2;t=b-a;nn=np.array([-t[1],t[0]]);nn/=np.linalg.norm(nn)
            if nn@(m-np.array([.2,.3]))<0:nn=-nn
            s=(np.abs(z)-m[0])*nn[0]+(y-m[1])*nn[1]+.012;c=np.maximum(c,np.where(np.abs(z)>.235,s,-1))
        V,f=clip(V,f,c);V,f=biggest(V,f);V,f=even(V,f,.0145 if o['len']<1.3 else .019)
        for q in(0,1):
            rn=np.random.default_rng(k*7+q);U=V.copy();ph=rn.uniform(0,6,4);U[:,0]+=.010*np.sin(U[:,2]*(24+6*q)+ph[0])*np.clip(.25-U[:,1],0,1)+.006*np.sin(U[:,2]*13+U[:,1]*9+ph[1]);U[:,0]+=.02*np.clip(.2-U[:,1],0,1)*np.sin(U[:,2]*7+ph[2])
            hg=[];
            for sg in(-1,1):hg.append(tube(np.array([[0,.392,sg*.004],[0,.378,sg*.09],[0,.335,sg*(.185 if o['p'][3][0]>.15 else .12)]]),.0085,8))
            A=np.vstack([h[0] for h in hg]);F=np.vstack([hg[0][1],hg[1][1]+len(hg[0][0])])
            nk=(np.abs(U[:,2])<.085)&(U[:,1]>.36);np.savez(f'o/h_{n}{q}_in.npz',V=U,VR=U,F=f,pin=np.where(nk,1.,0),w=np.zeros((len(U),13)),V0=U,BA=A,BR=A,BF=F,bend=9 if o.get('stiff') else 2.2,mass=.3,ten=26,gap=.004,move=2,end=60,fric=20,grow=0);print(n,q,len(U),flush=True)
def ao(V,F,Vh,Fh,n=48,mx=.16):
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    T=BVHTree.FromPolygons([tuple(v) for v in Vh],[tuple(map(int,f)) for f in Fh]);N=vnorm(V,F);k=np.arange(n)+.5;ph=np.arccos(1-2*k/n);th=np.pi*(1+5**.5)*k;D=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],1);r=[]
    for v,m in zip(V,N):
        s=a=0
        for d in D:
            c=d@m
            if c>.05:
                a+=c;h=T.ray_cast(Vector(v+m*.004+d*.002),Vector(d),mx)
                s+=c*(1 if h[0] is None else (h[3]/mx)*.6)
        r.append(s/a if a else .5)
    return np.array(r)
def light(V,F,n):
    import fast_simplification as fs
    v,f=V.astype(np.float32),F.astype(np.int32)
    for g in(5,7,9,12):
        v,f=fs.simplify(v,f,target_count=n,agg=g)
        if len(f)<n*1.15:break
    else:
        o=__import__('bpy').data;m=o.meshes.new('l');m.from_pydata(V.tolist(),[],F.tolist());m.update();b=o.objects.new('l',m);bpy.context.scene.collection.objects.link(b);d=b.modifiers.new('d','DECIMATE');d.ratio=n/len(F);d.use_collapse_triangulate=True;e=b.evaluated_get(bpy.context.evaluated_depsgraph_get());q=e.to_mesh();q.calc_loop_triangles();v=np.array([tuple(k.co) for k in q.vertices]);f=np.array([tuple(t.vertices) for t in q.loop_triangles]);e.to_mesh_clear();o.objects.remove(b)
    return np.asarray(v,float),np.asarray(f,int)
def loft(V,F,kd):
    """a shoe as a neat grid: slices from heel to toe, measured from outside"""
    from mathutils.bvhtree import BVHTree
    from mathutils import Vector
    T=BVHTree.FromPolygons([tuple(v) for v in V],[tuple(map(int,f)) for f in F]);z0,z1=V[:,2].min(),V[:,2].max();L=z1-z0;t=np.array([.004,.05,.13,.22,.31,.41,.52,.65,.78,.90,.975,.998]);an=np.radians([-104,-78,-52,-27,0,27,52,78,104]);G=[]
    for q in t:
        z=z0+q*L;s=V[np.abs(V[:,2]-z)<.008];xc=(s[:,0].min()+s[:,0].max())/2;y0=.030 if q<.6 else .022;row=[]
        for a in an:
            d=np.array([np.sin(a),np.cos(a),0]);o=np.array([xc,y0,z]);h=T.ray_cast(Vector(o+d*.25),Vector(-d),.25);p=np.array(h[0]) if h[0] is not None else (row[-1]+[0,0,0] if row else o+d*.02);row.append(p)
        G.append(row)
    G=np.array(G);n,m=G.shape[:2]
    for i in range(n):
        if t[i]<.42:
            # the opening for the foot
            z=z0+t[i]*L;q=V[np.abs(V[:,2]-z)<(.012 if t[i]<.03 else .008)];lo,hi_=q[:,0].min(),q[:,0].max();xc=(lo+hi_)/2;hw=(hi_-lo)/2
            for j,k1,sg in((2,1,-1),(6,7,1)):
                e=q[(q[:,0]-xc)*sg>hw*.45];yt=e[:,1].max();xt=xc+sg*np.abs(e[e[:,1]>yt-.012][:,0]-xc).max();G[i,j]=[xt,yt,z];mm=e[np.abs(e[:,1]-yt*.55)<.012];G[i,k1]=[xc+sg*np.abs(mm[:,0]-xc).max() if len(mm) else xt,yt*.55,z]
            r=min(G[i,2,1],G[i,6,1])-(.030 if t[i]>.09 else .012 if t[i]>.03 else 0);k_=.80 if t[i]>.03 else 1
            for j,u in((3,-1),(4,0),(5,1)):G[i,j]=[xc+u*(G[i,6,0]-G[i,2,0])/2*k_*(1 if t[i]>.03 else .5),r,z]
    P=G.reshape(-1,3);I=np.arange(n*m).reshape(n,m);a,b,c,d=[q.ravel() for q in(I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:])];f=np.vstack([np.stack([a,b,c],1),np.stack([a,c,d],1)]);e=[]
    for k,r in((0,I[0]),(1,I[-1])):
        for j in range(1,m-1):e.append([r[0],r[j],r[j+1]] if k==0 else [r[0],r[j+1],r[j]])
    f=np.vstack([f,np.array(e)]);N=np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]]);
    if (N*(P[f].mean(1)-P.mean(0))).sum()<0:f=f[:,::-1]
    ar=np.linalg.norm(np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]]),axis=1);f=f[ar>1e-8];u,i=np.unique(f,return_inverse=True);return P[u],i.reshape(-1,3)
def slabsole(V,F,n=16):
    """the sole: its outline, straight up"""
    from scipy.spatial import ConvexHull
    a=np.arange(n)/n*2*np.pi;c=np.array([0,0]);z0,z1=V[:,2].min(),V[:,2].max();P=[]
    q=V[:,[0,2]].copy();q[:,1]=(q[:,1]-(z0+z1)/2)/((z1-z0)/2);w=np.abs(q[:,0]).max()
    for k in a:
        d=np.array([np.cos(k),np.sin(k)]);r=(q/[w,1])@d;j=np.argmax(r);P.append([V[j,0],V[j,2]])
    P=np.array(P);h=V[:,1].max();P=P*[1.03,1.03];b=np.column_stack([P[:,0]*.985,np.zeros(n),P[:,1]*.99]);t=np.column_stack([P[:,0],np.full(n,h),P[:,1]]);X=np.vstack([b,t]);f=[]
    for k in range(n):e=(k+1)%n;f+=[[k,k+n,e+n],[k,e+n,e]]
    for k in range(1,n-1):f.append([n,n+k+1,n+k])
    f=np.array(f);N=np.cross(X[f[:,1]]-X[f[:,0]],X[f[:,2]]-X[f[:,0]]);s=N[:2*n]*(X[f[:2*n]].mean(1)-X.mean(0));
    if s.sum()<0:f[:2*n]=f[:2*n][:,::-1]
    if N[2*n:,1].sum()<0:f[2*n:]=f[2*n:][:,::-1]
    return X,f
def pack(parts,Vh,Fh,ln=1.):
    """parts: (V,F,colour, smooth normals from)"""
    R=dict(p=[],n=[],a=[],c=[],i=[]);o=0
    for V,F,c,H in parts:
        N=vnorm(V,F)
        if H is not None:
            Nh=vnorm(*H);d,i=cKDTree(H[0]).query(V,k=5);w=1/(d+.003);Q=(Nh[i]*w[...,None]).sum(1);Q/=np.maximum(np.linalg.norm(Q,axis=1,keepdims=True),1e-9);N=np.where(((Q*N).sum(1)>.3)[:,None],Q,N)
        A=ao(V,F,Vh,Fh);P=V.copy();P[:,1]=.40-(.40-P[:,1])/ln;M=N*[1,ln,1];M/=np.linalg.norm(M,axis=1,keepdims=True);R['p']+=P.round(4).ravel().tolist();R['n']+=M.round(3).ravel().tolist();R['a']+=A.round(3).tolist();R['c']+=[c]*len(V);R['i']+=(F+o).ravel().tolist();o+=len(V)
    return R
def collar(V,F,h,l):
    """a folded collar that follows the neck hole"""
    R=rim(F);nx=dict(R.tolist());b=np.unique(R);seen=set();best=None
    for s in b:
        if s in seen:continue
        L=[s];seen.add(s);k=nx[s]
        while k!=s and k in nx and k not in seen:L.append(k);seen.add(k);k=nx[k]
        if best is None or V[L][:,1].mean()>V[best][:,1].mean():best=L
    P=V[best];n=30;t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.vstack([P,P[:1]]),axis=0),axis=1))];q=np.linspace(0,t[-1],n,endpoint=False);P=np.stack([np.interp(q,t,np.r_[P[:,k],P[0,k]]) for k in range(3)],1);c=P.mean(0);o=(P-c)*[1,0,1];o/=np.linalg.norm(o,axis=1,keepdims=True);fr=np.exp(-((P[:,2])/.020)**2)*(P[:,0]>0)
    rows=[P-o*.004+[0,-.006,0],P-o*.006+[0,1,0]*(h*(1-.35*fr))[:,None],P+o*.004+[0,1,0]*(h*(1-.35*fr)+.004)[:,None],P+o*(.020+.010*(np.abs(P[:,2])/.08))[:,None]+[0,1,0]*(h-l*(1+.35*np.exp(-((np.abs(P[:,2])-.035)/.02)**2)*(P[:,0]>0)))[:,None]];G=np.stack(rows+[rows[0]][:0],0);V2=G.reshape(-1,3);F2=[]
    for i in range(3):
        for k in range(n):a,b_=i*n+k,i*n+(k+1)%n;F2+=[[a,b_,b_+n],[a,b_+n,a+n]]
    F2=np.array(F2)
    # open in front
    m=(np.abs(V2[F2][:,:,2]).max(1)<.012)&(V2[F2][:,:,0].min(1)>0);F2=F2[~m];N=np.cross(V2[F2[:,1]]-V2[F2[:,0]],V2[F2[:,2]]-V2[F2[:,0]]);top=F2.min(1)>=2*n;s=(N[top]*(V2[F2[top]].mean(1)-c)*[1,0,1]).sum()
    if s<0:F2=F2[:,::-1]
    return V2,F2
def finish():
    import shoes
    G={}
    for n,o in KIND.items():
        for q in(0,1):
            d=np.load(f'o/h_{n}{q}_out.npz');V,F=d['V'].astype(float),d['F'];V=smooth(V,F,2,.4);H=loop(V,F,1);L=lip(*H,.003,.02);T={'tee':214,'shirt':224,'coat':224,'dress':200,'gown':214}[n];v,f=light(*L,T);parts=[(v,f,0,L)]
            if n=='tee':
                # a striped one
                sp=[(v,f,0,L)]
                for y0,y1 in((.22,.15),(.05,-.02),(-.12,-.19)):
                    nw=[]
                    for a,b,c_,h_ in sp:
                        if c_:nw.append((a,b,c_,h_));continue
                        for lo,hi,cc in((y0,9,0),(y1,y0,3),(-9,y1,0)):
                            va,fa=clip(a,b,np.maximum(lo-a[:,1],a[:,1]-hi))
                            if len(fa):nw.append((va,fa,cc,h_))
                    sp=nw
                hk=np.array([[0,.385,0],[0,.436,0],[.012,.455,0],[.0,.470,0],[-.013,.458,0]]);sp.append((*tube(hk,.0032,3,cap=False),1,None));G['stripe'+str(q)]=pack(sp,*L,1.);print('stripe',len(G['stripe'+str(q)]['a']))
            if 'collar' in o:cv,cf=collar(V,F,*o['collar']);cl,cg=light(cv,cf,56);parts.append((cl,cg,0,(cv,cf)))
            hk=np.array([[0,.385,0],[0,.436,0],[.012,.455,0],[.0,.470,0],[-.013,.458,0]]);hv,hf=tube(hk,.0032,3,cap=False);parts.append((hv,hf,1,None));G[n+str(q)]=pack(parts,*L,o['len']);print(n,q,len(G[n+str(q)]['a']),len(G[n+str(q)]['i'])//3,flush=True)
    # folded: a soft block with a rolled front edge and the layers showing behind it
    g=Grid((-.56,-.05,-.56),(.56,1.1,.56),.02);x,y,z=[g.P[...,i] for i in range(3)]
    for top in(0,1):
        for q in(0,1):
            st=.011;X=np.arange(-.19,.191,st*.6);Y=np.arange(-.012,.075,st*.32);Z=np.arange(-.22,.221,st*.6);x,y,z=np.meshgrid(X,Y,Z,indexing='ij');hh=.017;w,dp=.145,.175;ax=np.maximum(np.abs(x)-w+.012,0);az=np.maximum(np.abs(z)-dp+.018,0);ay=np.maximum(np.abs(y-hh)-hh+.0125,0);d=np.sqrt((ax*.9)**2+ay**2+(az*.8)**2)-.0125
            d+=.0020*np.sin(x*31+z*17+q*2)+.0014*np.sin(z*46-x*19+q);d+=.0028*np.exp(-((y-hh)/.0026)**2)*(z<0)+.0024*np.exp(-((y-hh)/.0026)**2)*(np.abs(x)>w-.012)
            if top:
                r=np.hypot(x/1.12,(z+.095));ring=np.hypot(np.maximum(np.abs(r-.052)-.012,0)*1.0,(y-2*hh-.001)*1.3)-.0062;ring=np.where(z>-.040+.0*x,np.maximum(ring,(z+.040)),ring);d=smin(d,ring,.004);d=np.maximum(d,-(np.maximum(r-.040,2*hh-.006-y)));d-=.0022*np.exp(-(x/.010)**2)*((z>-.045)&(z<.15))*(y>hh)*(q==0)
            v,f,_,_=marching_cubes(np.pad(d,1,constant_values=.1),0,spacing=(st*.6,st*.32,st*.6));v=v-[st*.6,st*.32,st*.6]+[X[0],Y[0],Z[0]];v,f,_=out(v,f,0);H=(v,f);l=light(v,f,170 if top else 84);R=pack([(l[0],l[1],0,H)],*H);P=np.array(R['p']).reshape(-1,3);P=np.stack([P[:,0]/.29,((.40-(.40-P[:,1]))/.034),P[:,2]/.35],1);R['p']=P.round(4).ravel().tolist();M=np.array(R['n']).reshape(-1,3)*[.29,.034,.35];M/=np.linalg.norm(M,axis=1,keepdims=True);R['n']=M.round(3).ravel().tolist();G[('top' if top else 'fold')+str(q)]=R;print('fold',top,q,len(R['a']),len(R['i'])//3,P.min(0),P.max(0))
    # shoes: toe towards +z, heel at the back
    for kd,sex,tu,ts in(('sneaker','m',120,44),('dress','m',120,40),('flat','f',90,30),('boot','f',120,34)):
        P=shoes.make(Body(sex),kd);h=len(P)//2;P=P[:h];b=Body(sex);A=b.J['aL'];t=.1;Rm=np.array([[np.cos(t),0,np.sin(t)],[0,1,0],[-np.sin(t),0,np.cos(t)]]);pr=[];k=.29/.285;big=[p for p in P if len(p[1])>900];mz=None
        for V,F,c in big:
            V=(V-[A[0],0,A[2]])@Rm;so=V[:,1].max()<.045
            if mz is None:mz=(V[:,2].max()+V[:,2].min())/2
            V=V-[0,0,mz];v,f=slabsole(V,F) if so else loft(V,F,kd) if kd!='boot' else light(V,F,tu);pr.append((v,f,1 if so else 0,None if so or kd!='boot' else (V,F)))
            pr[-1]=(*pr[-1],V,F)
        Vh=np.vstack([p[4] for p in pr]);Fh=np.vstack([p[5]+o_ for p,o_ in zip(pr,np.r_[0,np.cumsum([len(p[4]) for p in pr])[:-1]])]);up=[p[4] for p in pr if p[2]==0][0];pr=[p[:4] for p in pr]
        # laces: two short bars across the tongue
        if kd in('sneaker','dress'):
            for zz in((.012,.034,.056) if kd=='sneaker' else (.018,.038)):
                s=up[(np.abs(up[:,2]-zz-.02)<.006)&(np.abs(up[:,0])<.024)]
                if len(s)<4:continue
                y1=s[:,1].max();L=np.array([[-.021,y1-.006,zz+.02],[0,y1+.003,zz+.023],[.021,y1-.006,zz+.026]]);lv,lf=tube(L,.0034 if kd=='sneaker' else .002,3,cap=False);pr.append((lv,lf,2,None))
        G['s_'+kd]=pack(pr,Vh,Fh);R=G['s_'+kd];Q=np.array(R['p']).reshape(-1,3);print(kd,len(R['a']),len(R['i'])//3,Q.min(0).round(3),Q.max(0).round(3))
    open('/home/claude/v3/garm.js','w').write('var GD='+json.dumps(G,separators=(',',':'))+';');print(sum(len(json.dumps(v)) for v in G.values())//1024,'KB')
if __name__=='__main__':globals()[sys.argv[1]]()
