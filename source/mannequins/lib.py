"""tools shared by all the clothes: distance fields around the body, shells, cutting, even triangles, moving with the arms"""
import numpy as np, pyvista as pv, pyacvd
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates, gaussian_filter
from skimage.measure import marching_cubes
ST=.008
def tri(F):
    F=np.asarray(F);return F if F.shape[1]==3 else np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]])
def vnorm(V,F):
    N=np.zeros_like(V);n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    for k in range(3):np.add.at(N,F[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
def sub(V,F,w=None):
    """split every triangle in four"""
    E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);u,i=np.unique(E,axis=0,return_inverse=True);i=i.ravel()+len(V);n=len(F);a,b,c=i[:n],i[n:2*n],i[2*n:]
    V2=np.vstack([V,(V[u[:,0]]+V[u[:,1]])/2]);F2=np.concatenate([np.stack(q,1) for q in((F[:,0],a,c),(F[:,1],b,a),(F[:,2],c,b),(a,b,c))])
    return (V2,F2) if w is None else (V2,F2,np.vstack([w,(w[u[:,0]]+w[u[:,1]])/2]))
class Body:
    def __init__(s,sex,faceless=0):
        d=np.load(sex+'_body.npz');s.sex=sex;g=d['G'];s.Fq=d['F'][(g=='body')|(g=='helper-l-eye')|(g=='helper-r-eye')];s.Fs=tri(d['F'][g=='body']);s.eye=np.unique(d['F'][(g=='helper-l-eye')|(g=='helper-r-eye')])
        s.V=d['V'];s.VA=d['VA'];s.w=d['w'];s.J={k[2:]:d[k] for k in d.files if k[:2]=='J_'};s.h=s.V[np.unique(s.Fs),1].max()
        u=np.unique(s.Fs);s.kA=cKDTree(s.VA[u]);s.kR=cKDTree(s.V[u]);s.u=u
        # what turning the arms down does, for anything worn on them
        s.A={}
        for S,a,f in(('L',3,4),('R',5,6)):s.A[S]=(a,f)
    def joints_A(s):
        """where shoulder, elbow and wrist are while the arms are still out"""
        if hasattr(s,'JA'):return s.JA
        J=dict(s.J)
        for S,a,f in(('L',3,4),('R',5,6)):
            for t,b in(('a',a),('f',f)):
                m=s.w[:,b]>.98;X,Y=s.V[m],s.VA[m];cx,cy=X.mean(0),Y.mean(0);U,_,Vt=np.linalg.svd((X-cx).T@(Y-cy));D=np.diag([1,1,np.sign(np.linalg.det(U@Vt))]);R=(U@D@Vt).T
                T=lambda p:R@(p-cx)+cy
                if t=='a':J['s'+S]=T(s.J['s'+S]);J['e'+S]=T(s.J['e'+S]);s.J_=0
                else:J['w'+S]=T(s.J['w'+S])
                s.A[S+t]=(R,cx,cy)
        s.JA=J;return J
    def weights(s,P,rest=False,F=None,it=6):
        d,i=(s.kR if rest else s.kA).query(P,k=4);k=1/(d+.004);k/=k.sum(1,keepdims=True);w=(s.w[s.u[i]]*k[...,None]).sum(1)
        return smooth(w,F,it) if F is not None else w
    def down(s,P,w):
        """the same garment once the arms are down"""
        s.joints_A();O=P*(1-w[:,3:7].sum(1,keepdims=True))
        for S,a,f in(('L',3,4),('R',5,6)):
            for t,b in(('a',a),('f',f)):R,cx,cy=s.A[S+t];O+=w[:,b:b+1]*((P-cy)@R+cx)
        return O
def nbr(F,n):
    E=np.unique(np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1),axis=0);return E,np.bincount(E.ravel(),minlength=n)
def smooth(A,F,it=5,k=.6,m=None):
    A=np.array(A,float);one=A.ndim==1
    if one:A=A[:,None]
    E,dg=nbr(F,len(A));m=1 if m is None else m[:,None]
    for _ in range(it):
        B=np.zeros_like(A);np.add.at(B,E[:,0],A[E[:,1]]);np.add.at(B,E[:,1],A[E[:,0]]);A=A+(B/np.maximum(dg,1)[:,None]-A)*k*m
    return A[:,0] if one else A
class Grid:
    def __init__(s,lo,hi,st=ST):
        s.o=np.array(lo,float);s.st=st;s.n=np.ceil((np.array(hi)-lo)/st).astype(int)+1;s.P=np.stack(np.meshgrid(*[s.o[i]+np.arange(s.n[i])*st for i in range(3)],indexing='ij'),-1).astype(np.float32)
    def field(s,V,F,sg=1.2):
        """signed distance to a closed surface"""
        V,F=sub(V,F);V,F=sub(V,F);N=vnorm(V,F);u=np.unique(F);d,i=cKDTree(V[u]).query(s.P.reshape(-1,3),workers=2);q=s.P.reshape(-1,3)-V[u[i]];n=(q*N[u[i]]).sum(1);D=np.where(d<.02,n,np.sign(n)*d).reshape(s.n);return gaussian_filter(D,sg).astype(np.float32)
    def at(s,D,p):return map_coordinates(D,((np.asarray(p)-s.o)/s.st).T,order=1,mode='nearest')
    def cone(s,a,b,ra,rb,q=(1,1,1)):
        q=np.array(q,np.float32);P=s.P/q;a=np.array(a,np.float32)/q;b=np.array(b,np.float32)/q;ba=b-a;h=np.clip(((P-a)@ba)/(ba@ba),0,1);return (np.linalg.norm(P-a-h[...,None]*ba,axis=-1)-(ra+(rb-ra)*h))*float(min(q))
    def shell(s,D):
        v,f,_,_=marching_cubes(np.pad(D,1,constant_values=1),0);v=v-1;V=v*s.st+s.o;N=vnorm(V,f);e=.004
        if (s.at(D,V+N*e)-s.at(D,V-N*e)).mean()<0:f=f[:,::-1]
        return V,f
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def pd(V,F):return pv.PolyData(np.asarray(V,float),np.hstack([np.full((len(F),1),3),F]).astype(np.int64))
def un(m):
    m=m.triangulate().clean() if not isinstance(m,pv.UnstructuredGrid) else m.extract_surface().triangulate().clean();return np.array(m.points,float),m.faces.reshape(-1,4)[:,1:].astype(int)
def clip(V,F,s):
    """keep the part where s is below zero"""
    m=pd(V,F);m['s']=np.asarray(s,float);return un(m.clip_scalar(scalars='s',value=0,invert=True))
def biggest(V,F,n=1):
    m=pd(V,F).connectivity();r=np.array(m.cell_data['RegionId']);c=np.bincount(r);keep=np.argsort(-c)[:n];F=F[np.isin(r,keep)];u,i=np.unique(F,return_inverse=True);return V[u],i.reshape(-1,3)
def even(V,F,edge):
    a=pd(V,F);n=int(a.area/(.866*edge*edge));c=pyacvd.Clustering(a);k=0
    while c.mesh.n_points<n*12 and k<3:c.subdivide(1);k+=1
    c.cluster(n);m=c.create_mesh();V2,F2=un(m)
    d,i=cKDTree(V).query(V2[F2].mean(1));N=vnorm(V,F)[i];n2=np.cross(V2[F2[:,1]]-V2[F2[:,0]],V2[F2[:,2]]-V2[F2[:,0]]);f=(n2*N).sum(1)<0;F2[f]=F2[f][:,::-1]
    for _ in range(4):
        # an edge may join two triangles, never three
        E=np.sort(np.concatenate([F2[:,[0,1]],F2[:,[1,2]],F2[:,[2,0]]]),1);u,i,c=np.unique(E,axis=0,return_inverse=True,return_counts=True);b=(c[i.ravel()]>2).reshape(3,-1).any(0)
        if not b.any():break
        F2=F2[~b]
    V2,F2=biggest(V2,F2);return fair(V2,F2,3),F2
def fair(V,F,it=3,k=.6):
    """smooth the open edges along their own line"""
    R=rim(F);b=np.unique(R);V=V.copy()
    for _ in range(it):
        A=np.zeros_like(V);c=np.zeros(len(V));np.add.at(A,R[:,0],V[R[:,1]]);np.add.at(A,R[:,1],V[R[:,0]]);np.add.at(c,R.ravel(),1);m=b[c[b]==2];V[m]=V[m]*(1-k)+A[m]/2*k
    return V
def rim(F):
    E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);k=np.sort(E,1);u,i,c=np.unique(k,axis=0,return_inverse=True,return_counts=True);return E[c[i.ravel()]==1]
