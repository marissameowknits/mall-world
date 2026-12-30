"""cut every garment that has to be draped. writes o/<name>_in.npz for sim.py"""
import sys,os
from lib import *
import shoes
def fields(sex):
    p=f'o/f_{sex}.npz';B=Body(sex);J=B.joints_A();G=Grid((-.80,-.03,-.34),(.80,B.h+.03,.36));
    if not os.path.exists(p):np.savez(p,A=G.field(B.VA,B.Fs,1.6),R=G.field(B.V,B.Fs,1.6))
    d=np.load(p);return B,J,G,d['A'],d['R']
unit=lambda v:v/np.linalg.norm(v)
class Cut:
    def __init__(s,B,J,G,D):
        s.B,s.J,s.G,s.D=B,J,G,D;P=G.P;s.x,s.y,s.z=[P[...,i] for i in range(3)]
        # how far along each arm: 0 shoulder, 1 elbow, 2 wrist, and which points belong to an arm
        s.al={}
        for S in'LR':s.al[S]=lambda p,S=S:s.along(p,S)
    def along(s,p,S):
        J=s.J;a,b,c=J['s'+S],J['e'+S],J['w'+S];u=unit(b-a);v=unit(c-b);t1=(p-a)@u;t2=(p-b)@v;return np.where(t1<np.linalg.norm(b-a),t1,np.linalg.norm(b-a)+np.maximum(t2,0))
    def L(s,S='L'):J=s.J;return np.linalg.norm(J['e'+S]-J['s'+S])+np.linalg.norm(J['w'+S]-J['e'+S])
    def arm(s,p):
        """1 out on an arm, 0 on the body"""
        J=s.J;x=np.abs(p[...,0]);return np.clip((x-J['sL'][0]-.02)/.05,0,1)
    def wrist(s,p,back=.0):
        """above zero past the end of the sleeve"""
        J=s.J;r=np.full(p.shape[:-1],-1.)
        for S,q in(('L',1),('R',-1)):
            u=unit(J['w'+S]-J['e'+S]);r=np.where(q*p[...,0]>J['eL'][0]-.02,np.maximum(r,(p-J['w'+S])@u+back),r)
        return r
def neckline(J,front,back,wide=.0,G=None,D=None,off=.02):
    """above zero inside the neck hole: everything within an egg shape around the neck. front, back: how much wider it is there"""
    n=J['neck'];y=n[1]+.03;c=np.array([0,y,n[2]+(.012 if n[1]>1.58 else .008)]);R=np.linspace(0,.2,201)
    r=lambda d:max(R[np.nonzero(G.at(D,c+np.array([0,t,0])+R[:,None]*np.array([d[0],0,d[1]]))>off)[0].min()] for t in(-.012,0,.012))+.004
    rx=max(r((1,0)),r((-1,0)))+wide;rf,rb=min(r((0,1)),rx*1.08)+front,max(r((0,-1)),rx*.8)+back;print('neck',rx.round(3),rf.round(3),rb.round(3))
    def f(p):
        z=p[...,2]-c[2];q=np.hypot(p[...,0]/rx,np.where(z>0,z/rf,z/rb));return np.minimum((1-q)*rx,(p[...,1]-J['sL'][1]-.0)*1.)
    return f
def save(n,B,V,F,pin,col=None,w=None,**k):
    V,F=np.asarray(V),np.asarray(F);w=B.weights(V,F=F) if w is None else w;VR=B.down(V,w);BA,BR,BF=B.VA,B.V,B.Fs
    # bend the collider mesh a little finer so that cloth slides over it
    m=np.unique(BF);r=np.full(len(BA),-1);r[m]=np.arange(len(m));A,f,Rr=sub(BA[m],r[BF],BR[m])
    # sub() puts new points halfway: round them out
    for V_ in(A,Rr):V_[:]=smooth(V_,f,2,.5)
    for a in col or []:
        f=np.vstack([f,a[1]+len(A)]);A=np.vstack([A,a[0]]);Rr=np.vstack([Rr,a[0]])
    np.savez(f'o/{n}_in.npz',V=V,VR=VR,F=F,pin=np.clip(pin,0,1),w=w,V0=V,BA=A,BR=Rr,BF=f,**k);print(n,len(V),flush=True)
def lite(V,F,n):
    import fast_simplification as fs
    v,f=fs.simplify(V.astype(np.float32),F.astype(np.int32),target_count=n);return v.astype(float),f
def feet(B,k):return [lite(V,F,2500) for V,F,c in shoes.make(B,k) if len(F)>900]
def legs(c,off,r0,r1,yk):
    """straight trouser legs: off from the body above the knee, then falling straight"""
    J=c.J;d=c.D-off
    for q in(-1,1):
        k=J['kL']*[q,1,1];a=J['aL']*[q,1,1];d=smin(d,c.G.cone(k+[0,yk,0],a*[1,0,1]+[0,.02,.012],r0,r1),.03)
    return d
E=.0085
def hoodie(sex='m',nm='hoodie'):
    B,J,G,D,R=fields(sex);c=Cut(B,J,G,D);hem=J['hips'][1]-.07;x,y,z=c.x,c.y,c.z;arm=c.arm(G.P);ln=c.L();off=.034*(1-arm)+.026*arm
    cu=c.wrist(G.P)  # 0 at the wrist
    t=np.clip((cu+.085)/.03,0,1);off=off*(1-t)+.007*t;b=np.clip((hem+.085-y)/.035,0,1)*(1-arm);off=off*(1-b)+.013*b;d=D-off;d=gaussian_filter(d,1.2)
    V,F=G.shell(d);nk=neckline(J,.02,.0,.004,G,D,.03);V,F=clip(V,F,np.maximum(np.maximum(hem-V[:,1],nk(V)),c.wrist(V,-.004)));V,F=biggest(V,F);V,F=even(V,F,.0125)
    band=(V[:,1]<hem+.058)&(np.abs(V[:,0])<.3);cuff=c.wrist(V)>-.062;pin=np.where(band|cuff,1,0)+np.clip((nk(V)+.03)/.02,0,1);gr=np.where(band|cuff|(nk(V)>-.05),0,1);save(nm,B,V,F,pin,gr=gr,grow=.042,bend=7,mass=.35,gap=.005,end=80)
def jeans(sex='m',nm='jeans',shoe='sneaker'):
    B,J,G,D,R=fields(sex);c=Cut(B,J,G,D);d=legs(c,.0095,.077,.086,.02);wy=J['hips'][1]+.05;V,F=G.shell(gaussian_filter(d,1));V,F=clip(V,F,np.maximum(V[:,1]-wy,.04-V[:,1]));V,F=clip(V,F,np.abs(V[:,0])-.30);V,F=biggest(V,F);V,F=even(V,F,.0118)
    save(nm,B,V,F,np.clip((V[:,1]-wy+.05)/.02,0,1),feet(B,shoe),gr=np.clip((wy-.1-V[:,1])/.1,0,1),grow=.016,bend=14,mass=.45,gap=.0035,move=5,end=60)
def trousers():
    B,J,G,D,R=fields('m');c=Cut(B,J,G,D);d=legs(c,.015,.082,.088,.05);cx=J['kL'][0]+.004
    cr=np.exp(-((np.abs(c.x)-cx)/.011)**2)*np.clip((J['hips'][1]-.02-c.y)/.1,0,1)*.0065;d=gaussian_filter(d,1.2)-cr;wy=J['hips'][1]+.045;V,F=G.shell(d);V,F=clip(V,F,np.maximum(V[:,1]-wy,.03-V[:,1]));V,F=clip(V,F,np.abs(V[:,0])-.30);V,F=biggest(V,F);V,F=even(V,F,.0125)
    crease=np.exp(-((np.abs(V[:,0])-cx)/.007)**2)*.0;save('trousers',B,V,F,np.clip((V[:,1]-wy+.05)/.02,0,1)+crease,feet(B,'dress'),gr=np.clip((wy-.1-V[:,1])/.1,0,1),grow=.008,bend=16,mass=.35,gap=.0035,move=5,end=55)
def blazer():
    B,J,G,D,R=fields('m');c=Cut(B,J,G,D);arm=c.arm(G.P);hem=J['hips'][1]-.155;btn=J['chest'][1]+.03;off=.026*(1-arm)+.021*arm;off=off+.006*np.exp(-((np.abs(c.x)-J['sL'][0]+.02)/.06)**2)*(c.y>J['sL'][1]);d=D-off
    d=smin(d,G.cone((0,J['hips'][1]+.02,-.002),(0,hem-.02,.004),.142,.158,(1.28,1,.95)),.05);d=gaussian_filter(d,1.8);V,F=G.shell(d);nk=neckline(J,.02,.0,.004,G,D,.026)
    def front(p):
        # how wide the front stands open: a V down to the button, then slightly apart to the hem
        y=p[:,1];v=np.interp(y,[hem,btn-.12,btn-.03,btn+.01,J['neck'][1]-.05,J['neck'][1]+.02],[.055,.012,.0012,.0012,.066,.075]);return np.where(p[:,2]>.02,v-np.abs(p[:,0]+.012*(y<btn+.05)*0),-1)
    V,F=clip(V,F,np.maximum(np.maximum(hem-V[:,1],nk(V)),np.maximum(c.wrist(V,.012),front(V))));V,F=clip(V,F,np.where((V[:,2]>.02)&(np.abs(V[:,0])<.1),(V[:,1]-1.9)*1,-1));V,F=biggest(V,F);V,F=even(V,F,.0118)
    b=np.exp(-((V[:,1]-btn)/.03)**2)*(np.abs(V[:,0])<.045)*(V[:,2]>.02);ed=(front(V)>-.02)*(V[:,1]>btn)*(V[:,2]>.02)*.8;pin=np.maximum(np.maximum(b*1.2,ed),np.clip((nk(V)+.05)/.03,0,1));pin=np.maximum(pin,np.clip((V[:,1]-J['sL'][1]-.02)/.03,0,1)*(np.abs(V[:,0])<J['sL'][0]))
    save('blazer',B,V,F,pin,feet(B,'dress')[:0],grow=.006,bend=15,mass=.4,ten=30,gap=.006,end=75)
def sweater():
    B,J,G,D,R=fields('f');c=Cut(B,J,G,D);arm=c.arm(G.P);hem=J['hips'][1]-.055;off=.022*(1-arm)+.018*arm;t=np.clip((c.wrist(G.P)+.075)/.03,0,1);off=off*(1-t)+.006*t;b=np.clip((hem+.075-c.y)/.03,0,1)*(1-arm);off=off*(1-b)+.012*b
    V,F=G.shell(gaussian_filter(D-off,1.3));nk=neckline(J,.01,.0,.0,G,D,.02);V,F=clip(V,F,np.maximum(np.maximum(hem-V[:,1],nk(V)),c.wrist(V,.0)));V,F=biggest(V,F);V,F=even(V,F,.0118)
    band=(V[:,1]<hem+.05)&(np.abs(V[:,0])<.25);cuff=c.wrist(V)>-.055;pin=np.where(band|cuff,1,0)+np.clip((nk(V)+.03)/.02,0,1);save('sweater',B,V,F,pin,gr=np.where(band|cuff|(nk(V)>-.05),0,1),grow=.03,bend=6,mass=.3,gap=.0045,end=80)
def skirt():
    """a circle of cloth let go from the waist"""
    B,J,G,D,R=fields('f');wy=J['chest'][1]+.005;hem=.50;n=132;m=int(.62/.0125);P=[];a=np.arange(n)/n*2*np.pi
    for i in range(m):
        t=i/(m-1);h=t*(wy-hem)*1.02;base=np.stack([np.sin(a),0*a,np.cos(a)],1);lo,hi=np.full(n,.02),np.full(n,.4)
        for _ in range(18):q=(lo+hi)/2;s=G.at(D,base*q[:,None]+[0,wy,0])>.006;hi=np.where(s,q,hi);lo=np.where(s,lo,q)
        w_=h*.03*np.cos(a*9+.6*np.sin(a*2));r=hi+h*.34+w_;P.append(np.stack([np.sin(a)*r,np.full(n,wy-h*.94),np.cos(a)*r],1))
    V=np.vstack(P);F=[]
    for i in range(m-1):
        for k in range(n):p,q=i*n+k,i*n+(k+1)%n;F+=[[p,p+n,q+n],[p,q+n,q]]
    V,F=np.array(V),np.array(F);w=B.weights(V,F=F);w[:]=0;w[:,0]=1;save('skirt',B,V,F,np.repeat(np.clip(1-np.arange(m)/3,0,1)>0,n)*1.,w=w,bend=2.2,mass=.3,ten=30,grow=.0,gap=.005,move=3,end=80)
def coat():
    B,J,G,D,R=fields('f');c=Cut(B,J,G,D);arm=c.arm(G.P);wy=J['chest'][1]-.005;hem=.47;off=.027*(1-arm)+.022*arm;b=np.exp(-((c.y-wy)/.05)**2)*(1-arm);off=off-.009*b;d=D-off
    sk=np.maximum(G.cone((0,wy+.0,0),(0,hem-.06,.004),.112,.236,(1.12,1,.95))-.024*np.clip((wy-.06-c.y)/.5,0,1)*np.cos(np.arctan2(c.x,c.z)*7+.5),c.y-wy-.03);d=np.minimum(smin(d,sk,.03),d);d=np.where(c.y<wy-.05,np.minimum(d,sk),d);d=gaussian_filter(d,1.6);V,F=G.shell(d);nk=neckline(J,.02,.0,.004,G,D,.026);vy=J['chest'][1]+.155
    def front(p):
        y=p[:,1];v=np.interp(y,[hem,wy-.04,wy-.02,vy,J['neck'][1]-.05,J['neck'][1]+.02],[.004,.0025,-1,-1,.058,.07]);v=np.where(y>vy,np.interp(y,[vy,J['neck'][1]-.05,J['neck'][1]+.02],[0,.058,.07]),v);return np.where((p[:,2]>.02)&(y>wy),v-np.abs(p[:,0]),-1)
    V,F=clip(V,F,np.maximum(np.maximum(hem-V[:,1],nk(V)),np.maximum(c.wrist(V,.004),front(V))));V,F=biggest(V,F);V,F=even(V,F,.0135)
    pin=np.maximum(np.maximum((np.abs(V[:,1]-wy)<.022)&(np.abs(V[:,0])<.2),(front(V)>-.02)*(V[:,1]>wy)*(V[:,2]>.02)*.8),np.clip((nk(V)+.05)/.03,0,1));save('coat',B,V,F,pin,gr=np.clip(np.abs(V[:,1]-wy)/.06-.3,0,1),grow=.006,bend=16,mass=.42,ten=30,gap=.006,end=75)
def sheet():
    """a dust sheet thrown over the whole figure"""
    B,J,G,D,R=fields('f');e=.019;W,L=1.62,1.62;top=B.h+.012;nx,nz=int(2*W/e),int(2*L/e);X,Z=np.meshgrid(np.linspace(-W,W,nx),np.linspace(-L,L,nz),indexing='ij');r=np.hypot(X,Z);rn=np.random.default_rng(4)
    # start as a tent that already clears the shoulders
    ang=np.arctan2(X,Z);q=np.clip(r-.10,0,9);sq=np.hypot(np.sin(ang)*.86,np.cos(ang)*.52)
    y=top-np.interp(q,[0,.08,.24,.5,1.7],[0,.03,.17,.41,1.58]);rr=np.minimum(r,.10)+np.interp(q,[0,.08,.24,.5,1.7],[0,.074,.17,.255,.43])*(1+.10*np.sin(ang*7+1)*np.clip(q*2,0,1)+.05*np.sin(ang*13)*np.clip(q*2,0,1));k=rr/np.maximum(r,1e-6)
    V=np.stack([X*k,y,Z*k+.012],-1).reshape(-1,3);F=[]
    I=np.arange(nx*nz).reshape(nx,nz);a,b,c,d=I[:-1,:-1].ravel(),I[1:,:-1].ravel(),I[1:,1:].ravel(),I[:-1,1:].ravel();F=np.vstack([np.stack([a,d,c],1),np.stack([a,c,b],1)])
    keep=(r.ravel()<1.75+.05*np.sin(ang.ravel()*3));m=keep[F].all(1);F=F[m];u,i=np.unique(F,return_inverse=True);V=V[u];F=i.reshape(-1,3)
    BA=B.VA.copy();B.VA=B.V;w=np.zeros((len(V),13));w[:,0]=1;pin=np.where(r.ravel()[u]<.03,1,0);n=300;t=np.linspace(-3,3,2)
    fl=(np.array([[-3,-.004,-3],[3,-.004,-3],[3,-.004,3],[-3,-.004,3.]]),np.array([[0,2,1],[0,3,2]]));save('sheet',B,V,F,pin*1.,[fl],w=w,bend=1.1,mass=.22,ten=22,gap=.005,move=2,end=110,fric=12);B.VA=BA
def sheet2():
    """the same sheet, with both arms held out under it"""
    B,J,G,D,R=fields('f');J=B.J;V=B.V.copy();w=B.w
    for S,a,f,sg,t in(('L',3,4,1,-1.42),('R',5,6,-1,-1.30)):
        s0=J['s'+S];c_,s_=np.cos(t),np.sin(t);M=np.array([[1,0,0],[0,c_,-s_],[0,s_,c_]]);k=w[:,a:f+1].sum(1,keepdims=True);V=V*(1-k)+((B.V-s0)@M.T+s0)*k
    keep=(B.V,B.VA);B.V=B.VA=V;hw=[V[w[:,q]>.9][:,2].max() for q in(4,6)];print('hands reach',hw)
    e=.019;W=1.62;L=1.95;nx,nz=int(2*W/e),int(2*L/e);X,Z=np.meshgrid(np.linspace(-W,W,nx),np.linspace(-L+.18,L+.18,nz),indexing='ij');r=np.hypot(X,Z);top=B.h+.012
    # a tent over head and hands
    ang=np.arctan2(X,Z);fw=np.clip(np.cos(ang),0,1)**3;q=np.clip(r-.10,0,9);y0=top-np.interp(q,[0,.08,.24,.5,1.9],[0,.03,.17,.41,1.72]);yf=top-np.interp(q,[0,.12,.55,.8,2.1],[0,.05,.30,.42,1.70]);y=y0*(1-fw)+yf*fw;h0=np.interp(q,[0,.08,.24,.5,1.9],[0,.074,.17,.255,.42]);hf=np.interp(q,[0,.12,.55,.8,2.1],[0,.115,.47,.70,.80]);rr=np.minimum(r,.10)+(h0*(1-fw)+hf*fw)*(1+(.10*np.sin(ang*7+1)+.05*np.sin(ang*13))*np.clip(q*2,0,1)*(1-fw));k=rr/np.maximum(r,1e-6)
    P=np.stack([X*k,np.maximum(y,.004),Z*k+.012],-1).reshape(-1,3);I=np.arange(nx*nz).reshape(nx,nz);a,b,c,d=I[:-1,:-1].ravel(),I[1:,:-1].ravel(),I[1:,1:].ravel(),I[:-1,1:].ravel();F=np.vstack([np.stack([a,d,c],1),np.stack([a,c,b],1)])
    lim=1.66+.30*fw.ravel();F=F[(r.ravel()<lim)[F].all(1)];u,i=np.unique(F,return_inverse=True);P=P[u];F=i.reshape(-1,3);w=np.zeros((len(P),13));w[:,0]=1;pin=(r.ravel()[u]<.03)*1.
    fl=(np.array([[-3,-.004,-3],[3,-.004,-3],[3,-.004,3],[-3,-.004,3.]]),np.array([[0,2,1],[0,3,2]]));save('sheet2',B,P,F,pin,[fl],w=w,bend=1.1,mass=.22,ten=22,gap=.005,move=2,end=110,fric=12);B.V,B.VA=keep
def yhoodie():hoodie('f','yhoodie')
def yjeans():jeans('f','yjeans','skate')
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
