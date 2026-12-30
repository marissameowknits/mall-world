"""shoes, made around the feet. each part: (V,F,colour id)"""
from lib import *
def outline(P,V,y1):
    """how far a point is outside the footprint"""
    u=V[(V[:,1]<y1)][:,[0,2]];g=np.zeros((160,240));return u
def make(B,kind):
    J=B.J;out=[];G=Grid((.02,-.02,-.16),(.24,.46 if kind=='boot' else .22,.30),.004);D=G.field(B.V,B.Fs,1.5);x,y,z=[G.P[...,i] for i in range(3)]
    ft=B.V[np.unique(B.Fs)];ft=ft[(ft[:,0]>0)&(ft[:,1]<.09)&(ft[:,2]>-.2)];zf,zb=ft[:,2].max(),ft[:,2].min()
    # the footprint as a flat distance field: how far each column is outside the foot, seen from above
    from scipy.ndimage import distance_transform_edt as edt
    def print_of(D_,hi=.062):
        m=(D_[:,(G.P[0,:,0,1]>.004)&(G.P[0,:,0,1]<hi)]<0).any(1);m=gaussian_filter(m.astype(float),2)>.46;f=(edt(~m)-edt(m))*G.st;return gaussian_filter(f,1.5)[:,None,:]*np.ones_like(D)
    toe=np.clip((z-(zf-.09))/.09,0,1.3);A=J['aL']
    if kind=='sneaker':
        up=D-.009;up=smin(up,G.cone((A[0]+.004,.05,zf-.075),(A[0]+.012,.034,zf-.02),.042,.034,(1.12,.92,1))-.0,.03);tong=G.cone((A[0]-.002,.085,A[2]+.075),(A[0]-.004,.135,A[2]+.045),.03,.028,(1,1,.4));up=smin(up,tong,.02);up0=up.copy()
        top=.108+.03*np.clip((z-A[2]-.01)/.05,0,1)-.012*np.exp(-((z-A[2]-.01)/.03)**2);up=np.maximum(up,y-top);up=np.maximum(up,.012-y);up=np.maximum(up,-(np.maximum(D-.003,.07-y)))
        fp=print_of(up);up=np.maximum(up,.012-y);so=np.maximum(np.maximum(fp-.0035,y-.029-.01*toe**2*(toe>0)-.006*np.clip((A[2]-z)/.1,0,1)),-y);so=gaussian_filter(so,.8)
        V,F=G.shell(up);out.append((V,F,4));V,F=G.shell(so);out.append((V,F,7))
        for k in range(6):
            zz=A[2]+.052+k*.016;yy=.116-k*.0125
            for q in(-1,1):
                p=[np.array([A[0]+.004+q*(-.022-.001*k),yy-.004,zz]),np.array([A[0]+.004,yy+.011,zz+.006]),np.array([A[0]+.004+q*(.022+.001*k),yy-.004,zz+.013])];out.append((*tube(snap(G,up0,p,.0015),.0034,6),7))
    elif kind in('dress','flat','boot'):
        if kind=='dress':
            up=D-.0065;up=smin(up,G.cone((A[0]+.006,.036,zf-.07),(A[0]+.012,.022,zf+.012),.036,.021,(1.18,.8,1)),.035);top=.078+.02*np.clip((z-A[2]-.02)/.05,0,1);up0=up.copy();sole,hl=.0125,.026
        elif kind=='flat':
            up=D-.0035;up=smin(up,G.cone((A[0]+.006,.022,zf-.045),(A[0]+.009,.017,zf+.004),.026,.015,(1.3,.8,1)),.02);top=.03+.03*np.clip((A[2]-z)/.05+.2,0,1)+.02*np.clip((z-(zf-.06))/.04,0,1);sole,hl=.007,.012
        else:
            up=D-.0085;ax=np.array([J['kL'],J['aL']]);t=np.clip((.40-y)/.33,0,1);up=smin(up,G.cone((A[0]+.006,.036,zf-.06),(A[0]+.012,.026,zf+.004),.036,.026,(1.15,.85,1)),.03);up=smin(up,G.cone(A+[0,.02,-.004],A+[-.001,.31,-.004],.046,.057),.03);n=np.sin(y*150+np.sin(x*50+z*30)*1.6)*np.exp(-((y-.115)/.045)**2)*.0028+np.sin(y*60+z*50+1)*.0012;up=up+n;top=np.full_like(y,.345);sole,hl=.013,.03
        up=np.maximum(np.maximum(up,y-top),.006-y);up=np.maximum(up,-(np.maximum(D-(.001 if kind!='boot' else .004),(.03 if kind=='flat' else .06)-y)))
        fp=print_of(up,.05)-.0025;so=np.maximum(np.maximum(fp,y-sole),-y);so=np.maximum(so,.0035-y+ -9*(z<A[2]+.012)) if kind!='flat' else so
        h=np.maximum(np.maximum(fp,y-hl),np.maximum(-y,z-A[2]-.012));so=np.minimum(so,h);so=gaussian_filter(so,.7);V,F=G.shell(up);out.append((V,F,4));V,F=G.shell(so);out.append((V,F,5 if kind!='boot' else 4))
        if kind=='dress':
            for k in range(4):
                zz=A[2]+.05+k*.011;yy=.086-k*.0085;p=[np.array([A[0]+.004-.016,yy-.003,zz]),np.array([A[0]+.004,yy+.012,zz+.003]),np.array([A[0]+.004+.016,yy-.003,zz])];out.append((*tube(snap(G,up0,p,.0008),.0018,5),5))
    elif kind=='skate':
        """a high roller skate: padded boot with laces up the front, a metal plate and four wheels. the floor is .074 below the sole"""
        up=D-.0085;up=smin(up,G.cone((A[0]+.005,.048,zf-.072),(A[0]+.012,.034,zf-.012),.041,.032,(1.12,.92,1)),.03);up=smin(up,G.cone(A+[0,.02,-.006],A+[-.001,.085,-.008],.047,.050),.03);up=smin(up,G.cone((A[0]-.001,.10,A[2]+.062),(A[0]-.002,.205,A[2]+.040),.030,.031,(1.1,1,.5)),.022);up0=up.copy()
        top=.178+.034*np.clip((z-A[2]-.02)/.04,0,1)-.010*np.exp(-((z-A[2]-.012)/.022)**2);n=.0016*np.sin(y*170)*np.clip((y-.14)/.02,0,1)*np.clip((A[2]+.02-z)/.02,0,1);up=np.maximum(up-n,y-top);up=np.maximum(up,.010-y);up=np.maximum(up,-(np.maximum(D-.003,.12-y)))
        V,F=G.shell(up);out.append((V,F,4));fp=print_of(up);so=np.maximum(np.maximum(fp-.0025,y-.014),-y);so=np.minimum(so,np.maximum(np.maximum(fp-.001,y-.026),np.maximum(-y,z-A[2]-.018)));V,F=G.shell(gaussian_filter(so,.7));out.append((V,F,6))
        for k in range(8):
            t=k/7.;zz=A[2]+.128-.080*min(t*1.7,1)-.012*max(t-.59,0);yy=.074+.036*min(t*1.7,1)+.150*max(t-.55,0)
            for q in(-1,1):
                p=[np.array([A[0]+.004+q*.021,yy-.004,zz]),np.array([A[0]+.003,yy+.010,zz+.007]),np.array([A[0]+.004-q*.021,yy+.004,zz+.004])];out.append((*tube(snap(G,up0,p,.0015),.0027,6),3))
        ax=A[0]+.006;zh=A[2]-.012;zt=zf-.082
        def bx(x0,y0,z0,x1,y1,z1,c,b=.004):
            P=np.array([[i,j,k] for i in(x0,x1) for j in(y0,y1) for k in(z0,z1)],float);Q=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];out.append((P,np.array([t for q in Q for t in((q[0],q[1],q[2]),(q[0],q[2],q[3]))]),c))
        bx(ax-.021,-.010,zb+.022,ax+.021,0,zf-.03,7);bx(ax-.013,-.022,zh+.012,ax+.013,-.010,zt-.012,7)
        for zz in(zh,zt):
            bx(ax-.012,-.040,zz-.012,ax+.012,-.010,zz+.012,7);out.append((*tube([[ax-.062,-.043,zz],[ax+.062,-.043,zz]],.0042,8),7))
            for q in(-1,1):
                xs=np.array([0,.0015,.0045,.027,.030,.0315]);rr=np.array([.012,.0265,.031,.031,.0265,.010]);out.append((*tube(np.column_stack([ax+q*(.026+xs),np.full(6,-.043),np.full(6,zz)]),rr,22),5));out.append((*tube([[ax+q*.0565,-.043,zz],[ax+q*.0605,-.043,zz]],.0095,12),7))
        t=np.array([0,.006,.024,.030]);out.append((*tube(np.column_stack([np.full(4,ax),-.016-t*.75,zf-.028+t*.5]),[.010,.0165,.0185,.014],16),6))
    # and the other foot
    return out+[(V*[-1,1,1],F[:,::-1],c) for V,F,c in out]
def snap(G,D,p,off):
    """a line laid over a surface"""
    q=bez(p,9);e=.004
    for _ in range(12):
        d=G.at(D,q)-off;g=np.stack([G.at(D,q+np.eye(3)[k]*e)-G.at(D,q-np.eye(3)[k]*e) for k in range(3)],1);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-6);q=q-g*np.maximum(d,0)[:,None]*.0-g*np.minimum(d,0)[:,None]-g*np.maximum(d,0)[:,None]*.6
    return q
def bez(p,n):
    p=np.array(p,float);t=np.linspace(0,1,n)[:,None]
    if len(p)==3:return p[0]*(1-t)**2+p[1]*2*t*(1-t)+p[2]*t*t
    from scipy.interpolate import CubicSpline
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))];return CubicSpline(s/s[-1],p)(t[:,0])
def tube(q,r,n=8,cap=True,flat=1,up=None):
    q=np.asarray(q,float);r=np.broadcast_to(np.asarray(r,float),(len(q),));T=np.gradient(q,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);u=np.array(up if up is not None else([0,1,0] if abs(T[0,1])<.9 else [0,0,1]),float);V=[]
    for i in range(len(q)):
        if up is None or i==0:u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u)
        else:u=np.array(up,float);u=u-T[i]*(u@T[i]);u/=np.linalg.norm(u)
        b=np.cross(T[i],u);a=np.arange(n)/n*2*np.pi;V.append(q[i]+r[i]*(np.cos(a)[:,None]*u*flat+np.sin(a)[:,None]*b))
    m=len(q);V=np.vstack(V+([q[:1],q[-1:]] if cap else []));F=[]
    for i in range(m-1):
        for k in range(n):a,b=i*n+k,i*n+(k+1)%n;F+=[[a,b,b+n],[a,b+n,a+n]]
    if cap:
        for k in range(n):F+=[[m*n,(k+1)%n,k],[m*n+1,(m-1)*n+k,(m-1)*n+(k+1)%n]]
    F=np.array(F)
    # facing out
    c=V[F].mean(1);N=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);d,i=cKDTree(q).query(c)
    if ((c-q[i])*N).sum()<0:F=F[:,::-1]
    return V,F
if __name__=='__main__':
    import sys
    from rend import *
    clean();sk=mat('s',(.78,.74,.68),.35);cs={4:mat('a',(.12,.1,.09),.3),5:mat('b',(.05,.04,.04),.4),7:mat('w',(.8,.8,.78),.6)}
    for k,(b,kd) in enumerate((('m','sneaker'),('m','dress'),('f','flat'),('f','boot'))):
        B=Body(b);o=np.array([k*.42-.63,0,0]);mesh('b',B.V+o,B.Fq,sk)
        for V,F,c in make(B,kd):mesh('q',V+o,F,cs[c])
    shoot('/tmp/m.png',(.5,.75,1.9),(.02,.13,.03),1500,620,62)
