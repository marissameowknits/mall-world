"""put each figure together: body with its seams, draped clothes, and everything sewn on. writes o/<name>_hi.npz"""
import sys
from lib import *
import shoes
from shoes import tube,bez
from cut import fields,unit
from scipy.interpolate import LinearNDInterpolator,CubicSpline
def loop(V,F,n=1):
    m=pd(V,F).clean()
    for _ in range(n):m=m.subdivide(1,'loop')
    return un(m)
def lip(V,F,th=.003,dp=.014):
    """give every open edge some thickness and turn it inwards"""
    R=rim(F);N=vnorm(V,F);b=np.unique(R);E,dg=nbr(F,len(V));isb=np.zeros(len(V),bool);isb[b]=1;inn=np.zeros_like(V);c=np.zeros(len(V))
    for a,q in((0,1),(1,0)):
        m=isb[E[:,a]]&~isb[E[:,q]];np.add.at(inn,E[m,a],V[E[m,q]]-V[E[m,a]]);np.add.at(c,E[m,a],1)
    inn=inn/np.maximum(np.linalg.norm(inn,axis=1,keepdims=True),1e-9);inn=np.where(isb[:,None],inn,0);
    for _ in range(3):
        # even out the inward direction along the edge
        A=np.zeros_like(V);np.add.at(A,R[:,0],inn[R[:,1]]);np.add.at(A,R[:,1],inn[R[:,0]]);inn[b]=inn[b]+A[b]*.5
        inn[b]-=N[b]*(inn[b]*N[b]).sum(1,keepdims=True);inn[b]/=np.maximum(np.linalg.norm(inn[b],axis=1,keepdims=True),1e-9)
    id_=np.full(len(V),-1);id_[b]=np.arange(len(b));n=len(V);k=len(b)
    A=V[b]-N[b]*th+0*inn[b];B=V[b]-N[b]*th*1.15+inn[b]*dp;V2=np.vstack([V,A,B]);p,q=R[:,0],R[:,1];a,c_=id_[p]+n,id_[q]+n;G=np.vstack([np.stack([q,p,a],1),np.stack([q,a,c_],1),np.stack([c_,a,a+k],1),np.stack([c_,a+k,c_+k],1)]);return V2,np.vstack([F,G])
def slab(P,th,N=None):
    """a sheet given as a grid of points (n,m,3) turned into a thin solid"""
    n,m=P.shape[:2];V=P.reshape(-1,3);I=np.arange(n*m).reshape(n,m);a,b,c,d=[q.ravel() for q in(I[:-1,:-1],I[1:,:-1],I[1:,1:],I[:-1,1:])];F=np.vstack([np.stack([a,b,c],1),np.stack([a,c,d],1)])
    Nn=vnorm(V,F)
    if N is not None and (Nn*N).sum()<0:F=F[:,::-1];Nn=-Nn
    W=V-Nn*th;k=len(V);R=rim(F);return np.vstack([V,W]),np.vstack([F,F[:,::-1]+k,np.stack([R[:,1],R[:,0],R[:,0]+k],1),np.stack([R[:,1],R[:,0]+k,R[:,1]+k],1)])
class Front:
    """the front (or back) of a garment as a height map, to lay flat pieces on"""
    def __init__(s,V,F,q=1):
        N=vnorm(V,F);m=(N[:,2]*q>.12)&(V[:,2]*q>-.02);p=V[m];# keep the outermost layer
        k=np.round(p[:,:2]/.006).astype(int);o=np.argsort(-p[:,2]*q);_,i=np.unique(k[o],axis=0,return_index=True);p=p[o][i];s.f=LinearNDInterpolator(p[:,:2],p[:,2]);s.t=cKDTree(p[:,:2]);s.p=p;s.q=q
    def z(s,xy):
        xy=np.asarray(xy,float);z=s.f(xy);b=np.isnan(z);
        if b.any():z[b]=s.p[s.t.query(xy[b])[1],2]
        return z
    def at(s,xy,off=0):
        xy=np.asarray(xy,float);e=.006;dx=(s.z(xy+[e,0])-s.z(xy-[e,0]))/(2*e);dy=(s.z(xy+[0,e])-s.z(xy-[0,e]))/(2*e);n=np.stack([-dx,-dy,np.ones(len(xy))],1)*s.q;n/=np.linalg.norm(n,axis=1,keepdims=True);return np.column_stack([xy,s.z(xy)])+n*off,n
def patch(fr,A,B,n,m,off,th,roll=None,sm=2):
    """a flat piece between two edges A and B, each a list of (x,y), lying on the garment"""
    ed=lambda p,n:np.stack([np.interp(np.linspace(0,1,n),np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]/np.linalg.norm(np.diff(p,axis=0),axis=1).sum(),np.array(p)[:,k]) for k in(0,1)],1);A,B=ed(np.array(A,float),n),ed(np.array(B,float),n);t=np.linspace(0,1,m);xy=(A[:,None]*(1-t[:,None])+B[:,None]*t[:,None]).reshape(-1,2);o=np.full(len(xy),off) if roll is None else np.tile(roll(t),n);z=fr.z(xy).reshape(n,m)
    P,N=fr.at(xy,0);
    if sm:
        for q in range(3):N[:,q]=gaussian_filter(N[:,q].reshape(n,m),sm).ravel()
        zz=gaussian_filter(z,(sm,sm),mode='nearest');zz=np.maximum(zz*fr.q,z*fr.q-.001)*fr.q;P[:,2]=zz.ravel()
    return slab((P+N*o[:,None]).reshape(n,m,3),th,np.array([0,0,fr.q]))
def button(fr,x,y,r=.0085,off=.002,n=14):
    P,N=fr.at([[x,y]],off);p,nn=P[0],N[0];u=unit(np.cross(nn,[0,1,0]));v=np.cross(nn,u);a=np.arange(n)/n*2*np.pi;c=np.cos(a)[:,None]*u+np.sin(a)[:,None]*v;pr=[(1,0),(1,.0022),(.86,.0032),(.7,.0021),(0,.0019)];V=np.vstack([p+c*r*k+nn*h for k,h in pr[:-1]]+[(p+nn*pr[-1][1])[None]]);F=[]
    for i in range(len(pr)-2):
        for k in range(n):q=(k+1)%n;F+=[[i*n+k,i*n+q,(i+1)*n+q],[i*n+k,(i+1)*n+q,(i+1)*n+k]]
    i=len(pr)-2
    for k in range(n):F.append([i*n+k,i*n+(k+1)%n,(i+1)*n])
    F=np.array(F);
    if (np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])@nn).sum()<0:F=F[:,::-1]
    return V,F
class Neck:
    """points around the neck at a given height, a given distance from the skin (or from what is worn)"""
    def __init__(s,G,D,J):s.G,s.D,s.J=G,D,J
    def pt(s,a,y,off):
        a,y,off=np.broadcast_arrays(np.asarray(a,float),y,off);a,y,off=a.ravel(),y.ravel(),off.ravel();c=np.stack([0*a,y,s.J['neck'][2]+.006+0*a],1);d=np.stack([np.sin(a),0*a,np.cos(a)],1);lo,hi=np.full(len(a),.02),np.full(len(a),.21)
        R=np.linspace(.02,.21,40);v=np.stack([s.G.at(s.D,c+d*r) for r in R],1)-off[:,None];k=np.argmax(v>0,1);k=np.where((v>0).any(1),k,39);lo=R[np.maximum(k-1,0)];hi=R[k]
        for _ in range(12):m=(lo+hi)/2;q=s.G.at(s.D,c+d*m[:,None])>off;hi=np.where(q,m,hi);lo=np.where(q,lo,m)
        return c+d*hi[:,None]
    def grad(s,p):
        e=.006;g=np.stack([s.G.at(s.D,p+np.eye(3)[k]*e)-s.G.at(s.D,p-np.eye(3)[k]*e) for k in range(3)],1);return g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-6)
    def lay(s,p,off):
        for _ in range(4):p=p-s.grad(p)*(s.G.at(s.D,p)-off)[:,None]
        return p
    def collar(s,a0,base,stand,leaf,off,th,n=72,tip=.0,flare=.004,gap=.003):
        """a folded collar: up the neck, over, and down again. a0: how far round from the front it starts"""
        a=np.linspace(a0,2*np.pi-a0,n);f=np.minimum(a-a0,2*np.pi-a0-a)/(np.pi-a0);y0=base(a);rows=[]
        for t in np.linspace(0,1,6):rows.append(s.pt(a,y0+stand*t,off))
        top=y0+stand
        for t in np.linspace(0,1,5)[1:-1]:p=s.pt(a,top,off+t*gap*1.4);p[:,1]+=np.sin(t*np.pi)*.0035;rows.append(p)
        # the leaf lies along the body: it is laid down step by step, keeping its length
        L=leaf(f);sd=np.where(a<np.pi,1,-1)[:,None];p=rows[-1];p=s.lay(p,off+gap*1.6);rows.append(p);M=12
        for t in np.linspace(0,1,M+1)[1:]:
            g=s.grad(p);c=p-[0,0,s.J['neck'][2]];o=c*[1,0,1];o/=np.maximum(np.linalg.norm(o,axis=1,keepdims=True),1e-6);side=np.stack([o[:,2],0*o[:,0],-o[:,0]],1)*sd;d=np.array([0,-1,0])+side*(tip*np.maximum(1-f*2.2,0)**2)[:,None]+o*.25;d=d-g*(d*g).sum(1,keepdims=True);d/=np.linalg.norm(d,axis=1,keepdims=True);p=s.lay(p+d*(L/M)[:,None],off+gap*1.6+flare*t);p=smooth_row(p);rows.append(p)
        P=np.stack(rows,0);q=rows[0]-[0,0,s.J['neck'][2]];return slab(P[:, :],th,None),P
def smooth_row(p):
    q=p.copy();q[1:-1]=p[1:-1]*.5+(p[:-2]+p[2:])*.25;return q
def clear(V,F,V2,F2,gap=.004,it=3):
    """push a garment out wherever something worn under it would poke through"""
    N2=vnorm(V2,F2);k=cKDTree(V2);T=np.zeros(len(V))
    for _ in range(it):
        d,i=k.query(V);h=((V-V2[i])*N2[i]).sum(1);m=(d<.06)&(h<gap);mv=np.where(m,gap-h,0);mv=np.maximum(mv,smooth(mv,F,4,.6));V=V+N2[i]*mv[:,None]
    return V
def fat(V,F):
    """trousers, thicker where the belt goes"""
    return V+vnorm(V,F)*(.0125*np.clip((V[:,1]-V[:,1].max()+.06)/.014,0,1))[:,None],F
def out(V,F,c):
    """make sure a closed piece faces outwards"""
    v=(V[F[:,0]]*np.cross(V[F[:,1]],V[F[:,2]])).sum();return V,(F if v>0 else F[:,::-1]),c
def seam(V,F,w,planes):
    """a fine groove where one piece of the mannequin plugs into the next. planes: (point, normal, inside test)"""
    pt=np.zeros(len(F),int)
    for p,n,ok,_ in planes:
        n=unit(np.array(n,float))
        for o in(-.0032,0,.0032):
            c=V[F].mean(1);m=ok(c);A,B=F[m],F[~m]
            if not m.any():continue
            u,i=np.unique(A,return_inverse=True);a=pd(V[u],i.reshape(-1,3));s=(V[u]-p)@n-o;a['s']=s;q=[un(a.clip_scalar(scalars='s',value=0,invert=k)) for k in(True,False)];u,i=np.unique(B,return_inverse=True);V0,F0=V[u],i.reshape(-1,3);Vn=[V0];Fn=[F0];k=len(V0)
            for v,f in q:Vn.append(v);Fn.append(f+k);k+=len(v)
            V,F=un(pd(np.vstack(Vn),np.vstack(Fn)).clean(tolerance=1e-6,absolute=True))
        N=vnorm(V,F);m=(np.abs((V-p)@n)<2e-4)&ok(V);V=V-N*(m*.0034)[:,None]
    return V,F
def cap(V,F,p,n,ok):
    """close the hole that shows when a piece is missing"""
    n=unit(np.array(n,float));m=(np.abs((V-p)@n)<4e-3)&ok(V);q=V[m];c=q.mean(0);u=unit(np.cross(n,[.3,.9,.2]));v=np.cross(n,u);a=np.arctan2((q-c)@v,(q-c)@u);k=np.linspace(-np.pi,np.pi,29)[:-1];o=np.argsort(a);r=np.interp(k,a[o],np.linalg.norm((q-c),axis=1)[o],period=2*np.pi)*.97;R=c+(np.cos(k)[:,None]*u+np.sin(k)[:,None]*v)*r[:,None];b=(c-p)@n;R=R-n*((R-p)@n)[:,None]-n*.0006;c0=c-n*((c-p)@n)
    V2=[R,R*.42+c0*.58-n*.0,R*.36+c0*.64+n*.010,(c0+n*.010)[None]];F=[];K=28
    for i in range(2):
        for j in range(K):e=(j+1)%K;F+=[[i*K+j,i*K+e,(i+1)*K+e],[i*K+j,(i+1)*K+e,(i+1)*K+j]]
    for j in range(K):F.append([2*K+j,2*K+(j+1)%K,3*K])
    V2=np.vstack(V2);F=np.array(F)
    if (np.cross(V2[F[:,1]]-V2[F[:,0]],V2[F[:,2]]-V2[F[:,0]])@n).sum()<0:F=F[:,::-1]
    return V2,F
def stand(B,rod=True):
    J=B.J;pr=[(0,.0115),(.15,.0115),(.176,.0095),(.183,.0055),(.184,0)];n=48;a=np.arange(n)/n*2*np.pi;c=np.stack([np.sin(a),0*a,np.cos(a)],1);V=[np.array([[0,.0115,.0]])]+[c*r+[0,h,.012] for r,h in pr[1:]];F=[[0,1+k,1+(k+1)%n] for k in range(n)]
    for i in range(len(pr)-2):
        for k in range(n):p=1+i*n+k;q=1+i*n+(k+1)%n;F+=[[p,p+n,q+n],[p,q+n,q]]
    out_=[(np.vstack(V)-[0,.0,.0],np.array(F))];x,_,z=J['kL'];
    q=[[x+.006,.008,z-.092],[x+.006,.20,z-.092],[x+.005,.33,z-.086],[x+.003,.375,z-.05]];out_.append(tube(bez(q,14),.0058,10));out_.append(tube([[x+.006,.010,z-.092],[x+.006,.028,z-.092]],.0125,14));return out_
class Fig:
    """everything one figure is made of. part numbers: 0 always there, 1 head, 2 left arm, 3 right arm, 4 left hand, 5 right hand"""
    def __init__(s,n,sex):s.n=n;s.B,_,s.G,s.A,s.R=fields(sex);s.J=s.B.J;s.P=[]
    def add(s,V,F,c,kind='',part=0,w=None,uv=None,tris=0,d=0):
        if kind=='stand':tris=190 if len(V)>150 and np.ptp(V[:,1])<.05 else 110
        s.P.append(dict(V=np.asarray(V,float),F=np.asarray(F,int),c=c,kind=kind,part=part,w=w,uv=uv,tris=tris,d=d))
    def skin(s,keep,planes=(),tris=6500,faceless=False):
        """the bare parts that show. keep(p): which"""
        B=s.B;F=tri(B.Fq);eye=np.zeros(len(B.V),bool);eye[B.eye]=1;V=B.V.copy();c=V[F].mean(1);m=keep(c);
        ey=eye[F].any(1);F1=F[m&~ey];u,i=np.unique(F1,return_inverse=True);v,f=V[u],i.reshape(-1,3)
        v,f=loop(v,f,1);v,f=seam(v,f,None,planes);part=np.zeros(len(f),int);cc=v[f].mean(1)
        for p,n,ok,k in planes:
            if k:part=np.where(ok(cc)&((cc-p)@unit(np.array(n,float))>0),k,part)
        for k in np.unique(part):
            g=f[part==k];u,i=np.unique(g,return_inverse=True);s.add(v[u],i.reshape(-1,3),0,'skin',int(k),tris=max(200,int(tris*len(g)/len(f))))
        for p,n,ok,k in planes:
            if k in(1,2,3):q=cap(v,f,p,n,ok);s.add(*q,0,'cap',-k,tris=90)
        if not faceless and m[ey].any():
            F2=F[m&ey];u,i=np.unique(F2,return_inverse=True);v,f=V[u],i.reshape(-1,3);ce=[v[v[:,0]>0].mean(0),v[v[:,0]<0].mean(0)];s.add(v,f,0,'eye',1,tris=260)
    def drape(s,g,c,tris,lipd=(.003,.014),n=1,clean=0,idf=None,over=None):
        a=np.load(f'o/{g}_out.npz');V,F=a['V'].astype(float),a['F']
        if clean:V=smooth(V,F,clean,.35)
        if over:V=smooth(clear(V,F,*over),F,2,.4);V=clear(V,F,*over,.003,1)
        w=a['w'];P0=a['V0'];m=len(V);Hv,Hf=loop(V,F,2 if len(V)<17500 else 1);V,F2=lip(V,F,*lipd);R=np.unique(rim(F));w=np.vstack([w,w[R],w[R]]);P0=np.vstack([P0,P0[R],P0[R]]);s.add(V,F2,c,'cloth',w=w,uv=P0,tris=tris,d=n);s.P[-1]['idf']=idf;s.P[-1]['d']=0;s.P[-1]['H']=lip(Hv,Hf,*lipd);return Hv,Hf
def egg(f,pl,tris=1500):
    """no face: only the shape of a head"""
    J=f.J;h=J['head']+[0,0,-.030];G=Grid((-.13,J['neck'][1]-.03,-.17),(.13,f.B.h+.03,.17),.005);D=G.field(f.B.V,f.B.Fs,1.);x,y,z=[G.P[...,i] for i in range(3)];e=lambda c,r:(np.linalg.norm((G.P-(h+np.array(c)))/np.array(r),axis=-1)-1)*min(r)
    d=smin(e((0,.066,.004),(.0725,.093,.094)),e((0,-.008,.036),(.047,.062,.056)),.045);n=G.cone(J['neck']+[0,-.06,.004],h+[0,.01,.004],.0515,.047);d=smin(d,n,.03);v,g=G.shell(gaussian_filter(d,1.2));v,g=clip(v,g,J['neck'][1]-.004-v[:,1]);v,g=biggest(v,g);v,g=loop(v,g,0);v,g=seam(v,g,None,[pl]);c=v[g].mean(1);p,q,ok,k=pl;m=((c-p)@unit(np.array(q,float))>0);
    for kk,mm in((1,m),(0,~m)):
        if mm.any():u,i=np.unique(g[mm],return_inverse=True);f.add(v[u],i.reshape(-1,3),0,'skin',kk,tris=tris if kk else 200)
    f.add(*cap(v,g,p,q,ok),0,'cap',-1,tris=90)
def around(V,y,h,n=96,q=.92,pad=.002,xm=.25):
    """how far out a garment reaches at some height, all the way round"""
    m=np.abs(V[:,1]-y)<h;p=V[m];p=p[np.abs(p[:,0])<xm];a=np.arctan2(p[:,0],p[:,2]);r=np.hypot(p[:,0],p[:,2]);t=np.arange(n)/n*2*np.pi-np.pi;R=np.array([np.quantile(r[np.abs(np.angle(np.exp(1j*(a-k))))<.09],q) if (np.abs(np.angle(np.exp(1j*(a-k))))<.09).any() else np.nan for k in t]);ok=~np.isnan(R);R=np.interp(t,t[ok],R[ok],period=2*np.pi);R=gaussian_filter(R,1.6,mode='wrap');return t,R+pad
def band(V,y,hh,th=.003,q=.94,pad=.003,sag=0,n=96,xm=.25):
    t,R=around(V,y,hh*1.1,n,q,pad,xm);pr=[(-hh,-th),(-hh,0),(-hh*.93,.0012),(0,.0018),(hh*.93,.0012),(hh,0),(hh,-th)];P=[np.stack([np.sin(t)*(R+o),np.full(n,y+h)+sag*np.cos(t),np.cos(t)*(R+o)],1) for h,o in pr];m=len(pr);V2=np.vstack(P);F=[]
    for i in range(m-1):
        for k in range(n):a,b=i*n+k,i*n+(k+1)%n;F+=[[a,b,b+n],[a,b+n,a+n]]
    F=np.array(F);c=V2[F].mean(1);N=np.cross(V2[F[:,1]]-V2[F[:,0]],V2[F[:,2]]-V2[F[:,0]]);
    if (N[:,[0,2]]*c[:,[0,2]]).sum()<0:F=F[:,::-1]
    return V2,F,(t,R)
def save(f):
    B=f.B;Vs=[];Fs=[];o=0;C=[];Pt=[];W=[];U=[];K=[];T=[]
    for i,p in enumerate(f.P):
        w=p['w'] if p['w'] is not None else B.weights(p['V'],rest=True,F=p['F'],it=2 if p['kind']=='skin' else 4);p['w']=w
        if p['uv'] is None:p['uv']=p['V']
        if p['d']:
            # rounder folds for the detailed copy
            a=pd(p['V'],p['F']);a['w']=w;a['uv']=p['uv'];a=a.subdivide(1,'loop');p['H']=(np.array(a.points),a.faces.reshape(-1,4)[:,1:])
    np.save(f'o/{f.n}_hi.npy',np.array([f.P],dtype=object),allow_pickle=True);print(f.n,'parts',len(f.P),'tris',sum(p['tris'] for p in f.P))
PI=np.pi
def wrists(J,back=0):
    r=[]
    for S,q,k in(('L',1,4),('R',-1,5)):n=J['w'+S]-J['e'+S];n=unit(n);p=J['w'+S]-n*back;r.append((p,n,(lambda c,q=q,p=p:(q*c[:,0]>.12)&(np.linalg.norm(c-p,axis=1)<.12)),k))
    return r
def shoulders(J):
    r=[]
    for S,q,k in(('L',1,2),('R',-1,3)):p=J['s'+S]+[q*.012,-.028,0];n=np.array([q*.86,-.5,0]);r.append((p,n,(lambda c,q=q,p=p:(q*c[:,0]>.05)&(np.linalg.norm(c-p,axis=1)<.084)),k))
    return r
def neckp(J,up):
    y=J['neck'][1]+up;return (np.array([0,y,J['neck'][2]+up*.3]),np.array([0,1,.28]),lambda c:(np.abs(c[:,0])<.09)&(np.abs(c[:,1]-y)<.075),1)
def mann0():
    f=Fig('mann0','f');J=f.J;yn=J['neck'][1]+.012;yw=J['chest'][1]-.012
    neck=neckp(J,.012)
    waist=(np.array([0,yw,0]),np.array([.0,1,-.05]),lambda c:(np.abs(c[:,0])<.19)&(np.abs(c[:,1]-yw)<.05)&(np.hypot(c[:,0],c[:,2])<.19),0)
    th=(np.array([J['hL'][0],J['hL'][1]-.13,0]),np.array([-.18,-1,0]),lambda c:(c[:,0]>.004)&(np.abs(c[:,1]-J['hL'][1]+.13)<.07)&(c[:,0]<.2),0)
    f.skin(lambda c:c[:,1]>-1,[neck,waist,th]+shoulders(J)+wrists(J,.012),9200)
    head(f,yn);[f.add(*q,6,'stand') for q in stand(f.B)];save(f)
def head(f,yn):
    """anything above the neck belongs to the head"""
    for p in f.P:
        if p['kind']=='skin' and p['part']==0 and p['V'][:,1].min()>yn-.03:p['part']=1
def dress():
    f=Fig('mann1','f');J=f.J;B=f.B;wy=J['chest'][1]+.005;V,F=f.G.shell(gaussian_filter(f.R-.0062-.0016*np.sin(f.G.P[...,1]*95+np.sin(f.G.P[...,0]*22)*1.7+f.G.P[...,2]*20)*np.exp(-((f.G.P[...,1]-wy-.05)/.05)**2),1.));w=B.weights(V,rest=True,F=F,it=4);x,y,z=V.T
    ny=J['neck'][1];nk=lambda:np.where(z>J['neck'][2],y-(ny-.085+np.clip((np.abs(x)-.02)/.075,0,1)**2*.10),y-(ny-.012+np.clip(np.abs(x)/.085,0,1)**2*.04));c=np.maximum(np.maximum(wy-.012-y,nk()),np.maximum(w[:,3:7].sum(1)-.40,np.abs(x)-.163))
    V,F=clip(V,F,smooth(c,F,3));V,F=biggest(V,F);V,F=even(V,F,.0075);V=fair(V,F,14);V0=V;V,F2=lip(V,F,.0028,.012);f.add(V,F2,1,'cloth',tris=1900,d=1)
    v,fs=f.drape('skirt',1,3000,clean=2);allv=np.vstack([v,V0]);b=band(allv,wy+.004,.0125,pad=.0008,q=.45);f.add(b[0],b[1],5,'belt',tris=560);buckle(f,b[2],wy+.004,.0175,.016)
    hem=v[:,1].min();yn=ny+.012;keep=lambda c:(c[:,1]>ny-.13)|(np.abs(c[:,0])>.135)&(c[:,1]>.6)|(c[:,1]<hem+.16);f.skin(keep,[neckp(J,.012)]+shoulders(J)+wrists(J,.012),5200)
    for V,F,c in shoes.make(B,'flat'):f.add(V,F,4,'shoe',tris=520 if c==4 else 260)
    [f.add(*q,6,'stand') for q in stand(B)];head2(f);save(f)
def head2(f):pass
def buckle(f,tr,y,h,w):
    t,R=tr;r=np.interp(0,t,R)+.004;z=lambda x:np.interp(np.arctan2(x,r),t,R)*np.cos(np.arctan2(x,r))+.0035;q=[[-w,-h],[w,-h],[w,h],[-w,h],[-w,-h]];p=[]
    for a,b in zip(q[:-1],q[1:]):
        for k in np.linspace(0,1,7)[:-1]:p.append(np.array(a)*(1-k)+np.array(b)*k)
    p=np.array(p+[p[0]]);f.add(*tube(np.column_stack([p[:,0],y+p[:,1],[z(x) for x in p[:,0]]]),.0024,6),7,'metal',tris=280);f.add(*tube([[-w,y,z(-w)+.001],[w*.95,y,z(w)+.0025]],.0019,6),7,'metal',tris=60)
def hoodie(n_='hoodie',sex='m',top='hoodie',bot='jeans',you=0):
    f=Fig(n_,sex);J=f.J;B=f.B;V,F=f.drape(top,1,4300,clean=2);hem=V[:,1].min();ln=[J['w'+S] for S in'LR'];nd=[unit(J['w'+S]-J['e'+S]) for S in'LR']
    f.P[-1]['idf']=(hem+.062,.24,-.066,ln,nd)
    fr=Front(V,F);y0=hem+.075;h=.165;pw=.84 if you else 1;f.add(*patch(fr,[(-.135*pw,y0),(-.135*pw,y0+.045),(-.095*pw,y0+h)],[(.135*pw,y0),(.135*pw,y0+.045),(.095*pw,y0+h)],26,34,.004,.004),1,'patch',tris=420)
    v,g=f.G.shell(f.R-.012);r=np.hypot(v[:,0],v[:,2]-J['neck'][2]);v,g=clip(v,g,np.maximum(np.maximum(v[:,1]-J['neck'][1]+.0,J['neck'][1]-.15-v[:,1]),r-.155));v,g=biggest(v,g);f.add(v,g,1,'cloth',tris=420)
    # hood lying on the back
    G=f.G;x,y,z=[G.P[...,i] for i in range(3)];n=J['neck'];lx=np.abs(x);path=bez([[0,n[1]-.066,n[2]+.098],[.052,n[1]-.036,n[2]+.082],[.098,n[1]+.004,n[2]+.012],[.076,n[1]+.024,n[2]-.066],[0,n[1]+.022,n[2]-.104]],40);rr=np.interp(np.linspace(0,1,40),[0,.2,.5,.8,1],[.016,.021,.028,.036,.040])
    q=np.stack([lx,y,z],-1);bx=(z<.16)&(y>n[1]-.26)&(y<n[1]+.13)&(lx<.2);Q=q[bx];d2,i=cKDTree(path).query(Q);dt=np.full(x.shape,.2,np.float32);dt[bx]=d2-rr[i];e=(np.stack([lx/.118,(y-n[1]+.075)/.098,(z-n[2]+.135)/.05],-1));k0=np.linalg.norm(e,axis=-1);bag=(k0-1)*.05
    d=smin(dt,bag,.035);cav=np.linalg.norm(np.stack([lx/.066,(y-n[1]-.045)/.058,(z-n[2]+.082)/.021],-1),axis=-1);cv=(cav-1)*.021;d=np.maximum(d,-cv);d+= .0032*np.sin(lx*70+y*46+np.sin(z*50)*1.2)*np.exp(-((y-n[1]+.05)/.09)**2)+.002*np.sin(y*88-lx*36+1);d=np.maximum(d,-(f.R-.004));d=gaussian_filter(d,1.)
    v,g=G.shell(d);v,g=biggest(v,g);f.add(v,g,1,'cloth',tris=1500,d=0)
    for q in(-1,1):
        x0=q*.03;y1=n[1]-.075;p=[[x0,y1],[x0+q*.004,y1-.05],[x0+q*.001,y1-.11],[x0+q*.006,y1-.185-.02*q]];p=np.array(p);t=np.linspace(0,1,22);xy=np.stack([np.interp(t,np.linspace(0,1,4),p[:,0]),np.interp(t,np.linspace(0,1,4),p[:,1])],1);P,N=fr.at(xy,.0045);P[0:2,2]+=.012;f.add(*tube(smooth_line(P),.0028,7),7,'cord',tris=220);f.add(*tube([P[-1]+[0,.006,.001],P[-1]-[0,.02,-.001]],.0036,8),7,'metal',tris=50)
    V2,F2=f.drape(bot,2,3000,clean=1);seams(f,V2,F2)
    f.skin(lambda c:(c[:,1]>n[1]-.09)&(np.abs(c[:,0])<.16)|hands_(c,J,.035),([] if you else [neckp(J,.03)]+wrists(J,-.012)),4300)
    if you:
        for V,F,c in shoes.make(B,'skate'):f.add(V,F,c,'shoe',tris={4:760,6:260}.get(c,60) if len(F)>900 else 190 if c==5 else 64)
        for p in f.P:
            if p['kind']=='eye':p['c']=10
        face(f);hair(f);save(f);return
    for V,F,c in shoes.make(B,'sneaker'):f.add(V,F,c,'shoe',tris={4:560,7:230}[c] if len(F)>900 else 60)
    [f.add(*q,6,'stand') for q in stand(B)[:1]];head2(f);save(f)
def you():hoodie('you','f','yhoodie','yjeans',1)
def face(f):
    """lips, brows, lashes and eyes, as thin layers over the skin"""
    B=f.B;V,F=B.V,B.Fs;c=V[F].mean(1);F=F[(c[:,2]>.08)&(c[:,1]>1.585)&(c[:,1]<1.72)&(np.abs(c[:,0])<.062)];u,i=np.unique(F,return_inverse=True);V,F=V[u],i.reshape(-1,3);V,F=loop(V,F,2);N=vnorm(V,F)
    def lay(s,c,off,n,only=None):
        g=smooth(s,F,1,.3);v,k=clip(V+N*off,F,g);d=cKDTree(V);
        if len(k):f.add(v,k,c,'face',1,tris=n)
    x,y,z=V.T;ax=np.abs(x)
    # lips: a bow above, a curve below, and nothing inside the mouth
    t=np.clip(ax/.0268,0,1);mid=1.6142-.0016*t**2;up=mid+(.0098-.0026*np.exp(-(ax/.0035)**2))*(1-t**2.0)**.8;dn=mid-.0122*(1-t**2.2)**.8;lay(np.where(t<1,np.maximum(y-up,dn-y),.01)+np.where(z<.1395,.01,0),8,.0003,240)
    # brows
    q=(ax-.0125)/.0385;yb=1.6985+.0040*np.sin(np.clip(q,0,1)*2.0)-.0036*np.clip(q,0,1)**3;th=np.interp(q,[0,.12,.6,1],[.0020,.0034,.0026,.0007]);lay(np.maximum(np.abs(y-yb)-th+.0004*np.sin(ax*1900+y*900),np.maximum(-q,q-1)*.03),6,.0006,220)
    # lashes: a dark line along the upper lid
    ex=(ax-.0309)/.0152;yl=1.6803+.0068*np.sqrt(np.clip(1-ex**2,0,1))+.0012*np.clip(ex,0,1);lay(np.where((np.abs(ex)<1.12),np.maximum(y-yl-.0016,yl-.0016-y),.01)+np.where(z<.105,.01,0),9,.0007,150)
    for q in(-1,1):
        e=B.V[B.eye];e=e[e[:,0]*q>0];ce=e.mean(0);r=np.linalg.norm(e-ce,axis=1).max();ce=ce+[0,0,0]
        for R,c,o in((.0061,11,.00015),(.0027,9,.0003)):
            n=22;a=np.arange(n)/n*2*np.pi;P=[[0,0,r+o]];K=[]
            for k in(.5,1):P+=[[R*k*np.cos(b),R*k*np.sin(b),np.sqrt((r+o)**2-(R*k)**2)] for b in a]
            for k in range(n):p,m=1+k,1+(k+1)%n;K+=[[0,p,m],[p,p+n,m+n],[p,m+n,m]]
            f.add(np.array(P)+ce+[-q*.0004,-.0004,0],np.array(K),c,'face',1,tris=70)
def hair(f):
    """pulled back into a ponytail"""
    B=f.B;st=.0036;G=Grid((-.13,1.44,-.25),(.13,1.86,.17),st);V,F=B.V,B.Fs;c=V[F].mean(1);D=G.field(V,F,1.);x,y,z=[G.P[...,i] for i in range(3)];ax=np.abs(x)
    tie=np.array([0,1.742,-.048]);d=np.stack([x,y,z],-1)-tie
    # which way each strand runs: every one ends at the tie
    ph=np.arctan2(x,np.maximum(y-1.60,-9)*1.);el=np.arctan2(d[...,2],np.hypot(d[...,0],d[...,1]));an=np.arctan2(d[...,0],d[...,1]);r=np.linalg.norm(d,axis=-1)
    t=.0085+.010*np.clip((y-1.70)/.08,0,1)+.004*np.clip((-.02-z)/.06,0,1);st_=np.sin(an*58+3*np.sin(an*9))*.00085+np.sin(an*131+r*16)*.00045
    # the hairline: across the forehead, down past the temples, behind the ears, round the back of the neck
    line=1.757-.10*np.clip((ax-.032)/.052,0,1)**1.7;front=np.where(z>.012,line-y,-1.)
    ear=np.maximum(np.maximum(1.683-y,z+.004)*1.,-.1);back=np.maximum(1.603+.020*(1-np.clip(ax/.05,0,1))*0-y+.0,0*y-1)
    side=np.where(z<=.012,np.maximum(1.686-(.012-z)*2.3,1.598)-y,-1);m=np.maximum(front,side);m=gaussian_filter(m,1.6)
    # it lies flat where it starts and gets fuller behind
    m=np.maximum(m,.0265-np.sqrt((ax-.080)**2+(y-1.650)**2*.62+(z-.022)**2));m=m+.0014*np.sin(an*47)+.0007*np.sin(an*101+1);te=t*np.clip(-m/.034,0,1)**.62;h=D-te-st_*np.clip(r/.05,0,1)*np.clip(te/.008,0,1)
    # the tail
    p=bez([[0,1.742,-.038],[.002,1.753,-.090],[.004,1.718,-.128],[.006,1.635,-.136],[.004,1.555,-.128],[.012,1.480,-.128]],60);kd=cKDTree(p);q=np.stack([x,y,z],-1);dd,i=kd.query(q);T=np.gradient(p,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);s=i/59.;rr=np.interp(s,[0,.10,.16,.34,.6,.85,1],[.026,.021,.018,.030,.029,.018,.003]);U=np.cross(T,[1,0,0]);U/=np.linalg.norm(U,axis=1,keepdims=True);v=q-p[i];a=np.arctan2(v[...,0],(v*U[i]).sum(-1));tail=dd-rr-np.sin(a*9+s*5)*.0016*np.clip(s*6,0,1)-np.sin(a*23-s*7)*.0008-.0025*np.sin(s*16+a)*s
    band_=np.maximum(np.linalg.norm((q-p[8])-((q-p[8])@T[8])[...,None]*T[8],axis=-1)-.0262,np.abs((q-p[8])@T[8])-.0066)
    h=smin(h,tail,.010);h=np.maximum(h,-(D-.0008));v_,g=G.shell(gaussian_filter(h,.55));v_,g=biggest(v_,g);f.add(v_,g,6,'hair',1,uv=np.stack([np.arctan2(v_[:,0]-0,np.hypot(v_[:,1]-tie[1],v_[:,2]-tie[2])*np.sign(v_[:,1]-tie[1]+.0001))*.12,np.linalg.norm(v_-tie,axis=1),v_[:,2]*0],1),tris=2300);v_,g=G.shell(gaussian_filter(band_,.8));f.add(v_,g,1,'hair',1,tris=150)
    # a few loose strands by the ears
    for q_ in(-1,1):
        for k,(o,l) in enumerate(((0,.075),(.006,.052))):P=np.array([[q_*(.0705-o*.3),1.712,.052+o],[q_*(.0775-o*.2),1.682,.054+o],[q_*(.0765+o*.2),1.712-l,.050+o*1.4]]);b=bez(P,12);f.add(*tube(b,np.interp(np.linspace(0,1,12),[0,.5,1],[.0016,.0013,.0004]),5),6,'hair',1,tris=70)
def smooth_line(P,n=3):
    P=np.array(P,float)
    for _ in range(n):P[1:-1]=P[1:-1]*.5+(P[:-2]+P[2:])*.25
    return P
def hands_(c,J,up):
    r=np.zeros(len(c),bool)
    for S,q in(('L',1),('R',-1)):r|=(q*c[:,0]>J['wL'][0]-.09)&((c-J['w'+S])@unit(J['w'+S]-J['e'+S])>-up)&(c[:,1]<J['eL'][1])
    return r
def seams(f,V,F):
    """back pockets of the jeans, mostly hidden, and the side seams"""
    bk=Front(V,F,-1);J=f.J;y=J['hips'][1]-.045
    for q in(-1,1):f.add(*patch(bk,[(q*.03,y),(q*.034,y-.10),(q*.072,y-.13)],[(q*.125,y+.004),(q*.12,y-.095),(q*.074,y-.13)],14,12,.0025,.003,sm=1),2,'patch',tris=80)
def suit():
    f=Fig('jacket','m');J=f.J;B=f.B;n=J['neck'];btn=J['chest'][1]+.03;tr=np.load('o/trousers_out.npz');V,F=f.drape('blazer',1,3900,clean=6,over=fat(smooth(tr['V'].astype(float),tr['F'],3,.35),tr['F']));fr=Front(V,F);hem=V[:,1].min()
    # the shirt front
    v,g=f.G.shell(f.R-.0085);c=np.maximum(np.maximum(np.abs(v[:,0])-.098,J['hips'][1]+.0-v[:,1]),np.maximum(v[:,1]-n[1]+.012,.03-v[:,2]));v,g=clip(v,g,c);v,g=biggest(v,g);v,g=even(v,g,.008);f.add(v,g,3,'cloth',tris=420);sf=Front(v,g)
    nk=Neck(f.G,f.R,J);b=lambda a:n[1]-.022+.030*(1-np.cos(a))/2;(cv,cf),P=nk.collar(.04,b,.032,lambda t:.043+.026*(1-np.clip(t*3.2,0,1))**2,.006,.0022,tip=.75,flare=.005);f.add(cv,cf,3,'collar',tris=900)
    # tie
    y1=n[1]-.022;fz=sf.z([[0,y1]])[0];K=[(.0125,0),(.0185,.006),(.0175,.02),(.012,.036),(.0095,.044)];kn=[];m=16
    for r,h in[(.0,-.001)]+K+[(0,.045)]:
        a=np.arange(m)/m*2*PI;yy=y1+.012-h;zz=max(sf.z([[0,yy]])[0],fz-.02)+.0045;kn.append(np.stack([np.sin(a)*r,np.full(m,yy),zz+np.cos(a)*r*.62+.002],1))
    kv=np.vstack(kn);kf=[]
    for i in range(len(kn)-1):
        for k in range(m):a,b_=i*m+k,i*m+(k+1)%m;kf+=[[a,b_,b_+m],[a,b_+m,a+m]]
    f.add(*out(kv,np.array(kf),5)[:2],5,'tie',tris=170);ty=y1-.028;f.add(*patch(sf,[(-.0105,ty),(-.027,ty-.09),(-.040,btn-.03)],[(.0105,ty),(.027,ty-.09),(.040,btn-.03)],22,9,.005,.0035),5,'tie',tris=170)
    # collar and lapels
    b2=lambda a:n[1]-.008+.03*(1-np.cos(a))/2;(cv,cf),P=nk.collar(.66,b2,.022,lambda t:.054+.012*(1-np.clip(t*3,0,1)),.018,.0035,tip=.2,flare=.018,gap=.004);f.add(cv,cf,1,'collar',tris=900)
    top=n[1]-.028
    for q in(-1,1):
        A=[(q*.080,top+.030),(q*.066,top-.02),(q*.048,top-.09),(q*.004,btn+.012)];Bb=[(q*.118,top+.012),(q*.128,top-.026),(q*.139,top-.052),(q*.098,top-.14),(q*.012,btn+.012)];f.add(*patch(fr,A,Bb,40,12,0,.0032,lambda t:.0085-.0035*t+.0*t),1,'patch',tris=300)
        y=J['hips'][1]-.015;f.add(*patch(fr,[(q*.072,y),(q*.074,y-.052)],[(q*.158,y+.006),(q*.160,y-.046)],10,20,.0045,.004),1,'patch',tris=130)
    y=J['chest'][1]+.225;f.add(*patch(fr,[(.072,y),(.072,y-.024)],[(.158,y+.012),(.158,y-.012)],6,14,.004,.003),1,'patch',tris=70);f.add(*patch(fr,[(.082,y+.026),(.08,y-.004)],[(.120,y+.040),(.148,y+.006)],8,14,.0055,.002),3,'patch',tris=70)
    f.add(*button(fr,.014,btn-.004,.0105,.003),4,'button',tris=60);m=(np.abs(V[:,1]-btn+.108)<.006)&(V[:,0]>.004)&(V[:,2]>.05);f.add(*button(fr,V[m,0].min()+.013,btn-.108,.0105,.003),4,'button',tris=60)
    for S,q in(('L',1),('R',-1)):
        w=J['w'+S];d=unit(w-J['e'+S]);side=unit(np.cross(d,[0,0,1.])*q)
    # shirt cuffs
    v,g=f.G.shell(f.R-.0065);c=np.full(len(v),1.)
    for S,q in(('L',1),('R',-1)):t=(v-J['w'+S])@unit(J['w'+S]-J['e'+S]);c=np.where((q*v[:,0]>J['wL'][0]-.09)&(v[:,1]<J['eL'][1]),np.maximum(t-.006,-.05-t),c)
    v,g=clip(v,g,c);v,g=biggest(v,g,2);v,g=even(v,g,.007) if False else (v,g);f.add(*lip(v,g,.002,.01),3,'cloth',tris=260)
    TV,TF=f.drape('trousers',2,2100,clean=3);b3=band(TV,TV[:,1].max()-.018,.0165,pad=.003);f.add(b3[0],b3[1],4,'belt',tris=330);buckle(f,b3[2],TV[:,1].max()-.018,.022,.019);f.skin(lambda c:(c[:,1]>n[1]-.012)&(np.abs(c[:,0])<.16)|hands_(c,J,.03),[neckp(J,.036)]+wrists(J,-.012),4300)
    for V,F,c in shoes.make(B,'dress'):f.add(V,F,4,'shoe',tris=(560 if c==4 else 200) if len(F)>900 else 50)
    [f.add(*q,6,'stand') for q in stand(B)[:1]];head2(f);save(f)
def sweater():
    f=Fig('dress','f');J=f.J;B=f.B;n=J['neck'];V,F=f.drape('sweater',1,3900,clean=2);hem=V[:,1].min();ln=[J['w'+S] for S in'LR'];nd=[unit(J['w'+S]-J['e'+S]) for S in'LR']
    f.P[-1]['idf']=(hem+.055,.18,-.058,ln,nd)
    nk=Neck(f.G,f.R,J);b=lambda a:n[1]-.030+.030*(1-np.cos(a))/2;(cv,cf),P=nk.collar(.0,b,.058,lambda t:.047+0*t,.006,.0035,flare=.004,gap=.006,n=96);f.add(cv,cf,3,'collar',tris=1000)
    v,g=f.G.shell(f.R-.0095);r=np.hypot(v[:,0],v[:,2]-n[2]);v,g=clip(v,g,np.maximum(np.maximum(v[:,1]-n[1]+.004,n[1]-.105-v[:,1]),r-.125));v,g=biggest(v,g);f.add(v,g,1,'cloth',tris=420)
    # pleated skirt
    wy=hem+.05;y1=.40;N=36;M=26;pr=[];sub_=6;K=N*sub_;a=np.arange(K)/K*2*PI;ph=(np.arange(K)%sub_)/sub_
    for i in range(M):
        t=i/(M-1);y=wy-(wy-y1)*t;base=np.stack([np.sin(a),0*a,np.cos(a)],1);R=np.linspace(.05,.3,60);v=np.stack([f.G.at(f.R,np.stack([base[:,0]*r,np.full(K,y if y>J['hL'][1]-.05 else J['hL'][1]-.05),base[:,2]*r],1)) for r in R],1)>(.0035 if y>hem-.02 else .006);r0=gaussian_filter(R[np.argmax(v,1)],8,mode='wrap');s=np.interp(y,[y1,hem-.15,hem,wy],[.085,.022,.001,0]);am=np.interp(y,[y1,hem-.12,hem-.01,wy],[.023,.008,.0008,.0005]);saw=np.where(ph<.6,ph/.6,(1-ph)/.4)-.5;r=r0+s+am*saw+.006*t*np.sin(a*3+.8)+.004*t*np.sin(a*7+t*2);tw=.018*t*np.sin(a*5+1);pr.append(np.stack([np.sin(a+tw)*r,np.full(K,y)+.0*a,np.cos(a+tw)*r],1))
    v=np.vstack(pr);g=[]
    for i in range(M-1):
        for k in range(K):p,q=i*K+k,i*K+(k+1)%K;g+=[[p,p+K,q+K],[p,q+K,q]]
    v,g=lip(v,np.array(g),.002,.012);f.add(v,g,2,'pleat',tris=3300)
    f.skin(lambda c:(c[:,1]>n[1]-.0)&(np.abs(c[:,0])<.16)|hands_(c,J,.03)|(c[:,1]<.62)&(c[:,1]>.30),[neckp(J,.046)]+wrists(J,-.012),4000)
    for V,F,c in shoes.make(B,'boot'):f.add(V,F,4,'shoe',tris=700 if V[:,1].max()>.2 else 220)
    [f.add(*q,6,'stand') for q in stand(B)[:1]];head2(f);save(f)
def coat():
    f=Fig('coat','f');J=f.J;B=f.B;n=J['neck'];wy=J['chest'][1]-.005;V,F=f.drape('coat',1,5200,clean=2);fr=Front(V,F);vy=J['chest'][1]+.155;top=n[1]-.028
    b=band(V,wy,.0215,pad=.002,q=.8,xm=.175);f.add(b[0],b[1],5,'belt',tris=560);buckle(f,b[2],wy,.028,.024);t,R=b[2]
    # loose end of the belt
    x=np.linspace(-.03,-.11,12);rr=np.interp(np.arctan2(x,.13),t,R);P=[]
    for h in(-.019,.019):P.append(np.stack([np.sin(np.arctan2(x,.13))*(rr+.006),wy+h-np.linspace(0,1,12)**2*.05,np.cos(np.arctan2(x,.13))*(rr+.006)+.004],1))
    f.add(*slab(np.stack(P,1),.003,np.array([0,0,1])),5,'belt',tris=50)
    nk=Neck(f.G,f.R,J);b2=lambda a:n[1]-.012+.036*(1-np.cos(a))/2;(cv,cf),P=nk.collar(.58,b2,.034,lambda t:.068+.02*(1-np.clip(t*3,0,1)),.018,.005,tip=.4,flare=.02,gap=.006);f.add(cv,cf,1,'collar',tris=1000)
    for q in(-1,1):
        A=[(q*.074,top+.032),(q*.058,top-.012),(q*.040,top-.08),(q*.003,vy+.01)];Bb=[(q*.116,top+.012),(q*.130,top-.028),(q*.148,top-.06),(q*.11,top-.15),(q*.05,vy-.005)];f.add(*patch(fr,A,Bb,34,12,0,.004,lambda t:.0105-.004*t),1,'patch',tris=300)
        y=J['hips'][1]-.055;f.add(*patch(fr,[(q*.068,y+.008),(q*.074,y-.052)],[(q*.158,y-.022),(q*.164,y-.082)],10,18,.005,.0045),1,'patch',tris=130)
        for yy in(vy-.035,vy-.105,wy-.075,wy-.155):f.add(*button(fr,q*.052 if q>0 else -.043,yy,.0125,.003 if q>0 else .0072),4,'button',tris=60)
    hem=V[:,1].min();f.add(*patch(fr,[(-.060,vy-.012),(-.062,wy+.03),(-.062,wy-.03),(-.066,hem+.004)],[(.04,vy-.012),(.05,wy+.03),(.05,wy-.03),(.08,hem+.004)],40,12,0,.0035,lambda t:.0052*(1-t)**.6-.0015*t),1,'patch',tris=420)
    # a scarf tucked into the collar
    G=f.G;d=np.abs(f.R-.012)-.0085;x,y,z=[G.P[...,i] for i in range(3)];d=np.maximum(np.maximum(d,y-(n[1]+.052-.03*np.clip(z/.08,-1,1))),np.maximum((n[1]-.05)-y,np.hypot(x,z-n[2])-.105));d+=.0026*np.sin(y*150+np.sin(np.arctan2(x,z)*3)*2.2+z*40)+.0016*np.sin(y*70-x*60);v,g=G.shell(gaussian_filter(d,.8));v,g=biggest(v,g);f.add(v,g,2,'cloth',tris=900)
    v,g=f.G.shell(f.R-.0075);c=np.maximum(np.maximum(np.abs(v[:,0])-.09,vy-.05-v[:,1]),np.maximum(v[:,1]-n[1]+.02,.03-v[:,2]));v,g=clip(v,g,c);v,g=biggest(v,g);f.add(v,g,2,'cloth',tris=200)
    f.skin(lambda c:hands_(c,J,.03)|(c[:,1]<.66)&(c[:,1]>.3),wrists(J,-.012),2600,faceless=True);egg(f,neckp(J,.05))
    for V,F,c in shoes.make(B,'boot'):f.add(V,F,4,'shoe',tris=700 if V[:,1].max()>.2 else 220)
    [f.add(*q,6,'stand') for q in stand(B)[:1]];save(f)
def sheet(n='sheet'):
    f=Fig(n,'f');J=f.J;V,F=f.drape(n,1,5200,(.002,.01),clean=2);w=f.P[-1]['w'];w[:]=0;t=np.clip((f.P[-1]['V'][:,1]-J['neck'][1]-.02)/.06,0,1);w[:,2]=t;w[:,1]=1-t
    f.skin(lambda c:c[:,1]<.42,[],1500);[f.add(*q,6,'stand') for q in stand(f.B)];save(f)
ALL=dict(you=you,mann0=mann0,mann1=dress,hoodie=hoodie,jacket=suit,dress=sweater,coat=coat,sheet=sheet,sheet2=lambda:sheet('sheet2'))
if __name__=='__main__':
    for n in sys.argv[1:]:ALL[n]()
