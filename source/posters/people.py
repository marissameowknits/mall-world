"""people for the posters: the mall's figures with skin, eyes, brows, lips and hair"""
import sys;sys.path.insert(0,'/home/claude/cine')
import stage;from stage import *
import cv2
from scipy.spatial import cKDTree
W_,H_=320,480
EY={'f':(1.6795,.1205),'m':(1.7615,.136)};SEX=lambda n:'m' if n in('jacket','hoodie') else 'f'
import os as _os;_cw=_os.getcwd();_os.chdir('/home/claude/mann3');import lib as _lib
_bf,_bm=_lib.Body('f'),_lib.Body('m');_kd=cKDTree(_bm.V);_os.chdir(_cw)
def warp(V):
    '''where a point of the man would be on the woman'''
    d,i=_kd.query(V,k=6);w=1/(d+.0008)**2;w/=w.sum(1,keepdims=True);return V+(w[...,None]*(_bf.V-_bm.V)[i]).sum(1)
_raw=np.array([[float(v) for v in l.split()[1:4]] for l in open('/home/claude/mh/makehuman/data/3dobjs/base.obj') if l[:2]=='v ']);print('base',len(_raw),len(_bf.V))
def smile(V,sx,k,also=()):
    '''pull the corners of the mouth up. k: 1 is a wide smile'''
    B=_bm if sx=='m' else _bf;D=np.zeros_like(_raw)
    for n,q in [('mouth-corner-puller',k)]+list(also):
        for l in open(f'/home/claude/mh/t/{n}.target'):
            if l[0]!='#' and l.strip():i,x,y,z=l.split();D[int(i)]+=np.array([float(x),float(y),float(z)])*q*.1
    D=D[:len(B.V)];kd=_kd if sx=='m' else cKDTree(B.V);d,i=kd.query(V,k=5);w=1/(d+.0008)**2;w/=w.sum(1,keepdims=True);return V+(w[...,None]*D[i]).sum(1)
def img(n,a,cs='sRGB'):
    h,w=a.shape[:2];im=bpy.data.images.new(n,w,h,float_buffer=False);b=np.ones((h,w,4),np.float32);b[...,:3]=a[::-1];im.colorspace_settings.name=cs;im.pixels.foreach_set(b.ravel());im.pack();return im
def facemap(sx,skin,lip,brow,iris,seed=0,old=0,stub=0,blush=.12,lipk=1.,bk=1.):
    """painted straight on, 20 cm wide and 26 high, eyes in the middle"""
    S=1024;Y,X=np.mgrid[0:S,0:S];x=(X+.5)/S*.2-.1;y=.13-(Y+.5)/S*.26;R=np.random.default_rng(seed);sk=np.array(skin,np.float32);g=lambda s,k:cv2.GaussianBlur(R.normal(0,1,(S,S)).astype(np.float32),(0,0),s)*s*k
    a=np.ones((S,S,3),np.float32)*sk;a*=1+(.035*g(3,1.6)+.05*g(28,2.4))[...,None];a[...,0]*=1+.03*g(12,2);ax=np.abs(x);y=y+0
    def mix(m,c,k=1.):
        nonlocal a;m=np.clip(m,0,1)[...,None]*k;a=a*(1-m)+np.array(c,np.float32)*m
    e2=lambda cx,cy,sx_,sy:np.exp(-(((ax-cx)/sx_)**2+((y-cy)/sy)**2))
    red=np.clip(sk*np.array([1.12,.72,.70]),0,1);mix(e2(.036,-.036,.016,.014),red,blush*2);mix(np.exp(-((x/.011)**2+((y+.034)/.012)**2)),red,.22);mix(e2(.031,-.012,.017,.006),sk*np.array([.80,.70,.72]),.30+.35*old);mix(e2(.031,.012,.017,.007),sk*np.array([.82,.72,.68]),.32)
    if stub:mix(np.clip(1.2*np.exp(-(((y+.086)/.026)**2))*(ax<.075)+np.exp(-((x/.022)**2+((y+.054)/.007)**2)),0,1)*(.7+.3*g(1.2,1.5)),sk*.55,stub)
    if old:
        for cy in(.052,.060,.069):mix(np.exp(-((y-cy-.002*np.sin(x*60))/.0009)**2)*(ax<.042),sk*.72,.5*old)
        mix(np.exp(-((ax-.024-(-.036-y)*.45)/.0014)**2)*((y<-.036)&(y>-.066)),sk*.66,.6*old)
    t=np.clip(ax/.0268,0,1);mid=-.0653-.0016*t**2;w=.8 if sx=='m' else 1;up=mid+(.0098-.0026*np.exp(-(ax/.0035)**2))*(1-t**2.0)**.8*w;dn=mid-.0122*(1-t**2.2)**.8*w;m=np.where(t<1,np.minimum(up-y,y-dn),-1)/.0012+.5;mix(cv2.GaussianBlur(np.clip(m,0,1).astype(np.float32),(0,0),1.5),lip,lipk);mix(np.exp(-((y-mid)/.0006)**2)*(t<1),np.array(lip)*.3,.8)
    q=(ax-.0125)/.0385;yb=.0190+.0040*np.sin(np.clip(q,0,1)*2.0)-.0036*np.clip(q,0,1)**3-(.0022 if sx=='m' else 0);th=np.interp(q,[0,.12,.6,1],[.0022,.0038,.0030,.0007])*(1.45 if sx=='m' else 1)*bk;hr=.5+.5*np.sin((ax*.9+y*.5)*5200+3*g(5,2));m=np.clip((th-np.abs(y-yb))/.0009+.5,0,1)*((q>0)&(q<1));mix(cv2.GaussianBlur((m*(.62+.38*hr)).astype(np.float32),(0,0),1.2),brow,.88)
    ex=(ax-.0309)/.0152;yl=.0008+.0068*np.sqrt(np.clip(1-ex**2,0,1))+.0012*np.clip(ex,0,1);mix((np.abs(ex)<1.12)*np.exp(-((y-yl-.0008)/.0011)**2),(.03,.02,.018),.9 if sx=='f' else .6)
    # the eyeballs are painted on another sheet with the same frame
    b=np.ones((S,S,3),np.float32)*np.array([.86,.84,.80]);b*=1-.22*np.clip((np.abs(ax-.0309)-.004)/.012,0,1)[...,None];r=np.hypot(ax-.0305,y-.0004);an=np.arctan2(y,ax-.0305);ir=np.array(iris,np.float32)
    k=np.clip((.0062-r)/.0004+.5,0,1)[...,None];c=ir*(1.25-.75*np.clip((r-.0045)/.0017,0,1)+.18*np.sin(an*46+4*np.sin(an*7)))[...,None];b=b*(1-k)+c*k;k=np.clip((.0024-r)/.0003+.5,0,1)[...,None];b=b*(1-k)+.006*k
    return np.clip(a,0,1),np.clip(b,0,1)
def skinmat(n,im,r=.52,sss=.12):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];ti=t.nodes.new('ShaderNodeTexImage');ti.image=im;ti.extension='EXTEND';t.links.new(ti.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=r
    if sss:b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(1,.35,.2);b.inputs['Subsurface Scale'].default_value=.012
    return m
def hairmat(c):
    '''c: how dark (0 white to 1 black), how red'''
    m=bpy.data.materials.new('hair');m.use_nodes=True;t=m.node_tree;t.nodes.remove(t.nodes['Principled BSDF']);h=t.nodes.new('ShaderNodeBsdfHairPrincipled');h.parametrization='MELANIN';h.inputs['Melanin'].default_value=c[0];h.inputs['Melanin Redness'].default_value=c[1];h.inputs['Roughness'].default_value=.36;h.inputs['Radial Roughness'].default_value=.45
    if 'Random Color' in h.inputs:h.inputs['Random Color'].default_value=.15
    t.links.new(h.outputs[0],t.nodes['Material Output'].inputs[0]);return m
Man.hide=lambda s:[setattr(o,'hide_render',True) for _,_,o in s.parts]
class Person(Man):
    """n: which clothes. look: skin, hair and face"""
    def __init__(s,n,cl,look_,at=(0,0,0),ry=0,pose=None,hair=None,hc=(.8,.5),seed=0,skip=(),dens=1.,sm=0,also=()):
        s.sx=SEX(n);s.R_=None;sk=np.array(look_['skin']);fa,ey=facemap(s.sx,sk,look_.get('lip',sk*np.array([.92,.60,.58])),look_.get('brow',np.array([.20,.12,.07])*(1.15-hc[0])**1.5+.012),look_.get('iris',(.12,.07,.04)),seed,**{k:look_[k] for k in('old','stub','blush','lipk','bk') if k in look_})
        M=clothes(*cl) if isinstance(cl,tuple) else cl;M[0]=skinmat('skin',img('fa',fa));coat=n=='coat';super().__init__(n,M,at,ry,pose,skip=(*skip,*((1,-1) if coat else ())))
        if coat:# this one has no face of its own: borrow a head
            if 'dress' not in _c_():Man('dress',clothes((.1,)*3,(.1,)*3)).hide()
            off=np.array([0,.012,-.050]);b=_c_()['dress'][0]
            for p in b:
                if p['part']==1 and p['kind']=='skin' or p['kind']=='skin' and np.asarray(p['V'])[:,1].max()>1.75:
                    V=np.asarray(p['V']);F=np.asarray(p['F']);k=V[F].mean(1)[:,1]>1.45;F=F[k];o=obj('skin',V+off,F,M[0]);s.uv(o,V,1.6795);s.parts.append([V+off,np.asarray(p['w']),o])
        y0,z0=EY[s.sx];a=_c_()[n][0];em=skinmat('eye',img('ey',ey),.06,0)
        for V,w,o in s.parts:
            if o.data.materials and o.data.materials[0].name.startswith('skin') and not o.data.uv_layers:s.uv(o,V,y0)
        # eyes on their own, so that they can shine
        s.off=np.array([0,.012,-.050]) if coat else np.zeros(3)
        for p in(_c_()['dress'][0] if coat else a):
            if p['kind']=='eye':
                V=np.asarray(p['V']);V1=V+s.off+[0,0,.0006];o=obj('eye',V1,np.asarray(p['F']),em);s.uv(o,V,y0,1);s.parts.append([V1,np.asarray(p['w']),o])
        if sm or also:
            for q in s.parts:
                m=(q[0][:,1]>EY[s.sx][0]-.12)&(q[0][:,2]>.02+s.off[2])
                if m.any() and (q[2].data.materials[0].name[:3] in('ski','eye')):q[0]=q[0].copy();q[0][m]=smile(q[0][m]-s.off,s.sx,sm,also)+s.off
        s.H=None
        if hair:s.hair(hair,hc,seed,_c_()['dress'][0] if coat else a,dens);s.X=s.X+s.off
        s.set(pose or {})
    def uv(s,o,V,y0,eye=0):
        if s.sx=='m':V=warp(V)
        y0=EY['f'][0]
        me=o.data;L=np.zeros(len(me.loops),np.int32);me.loops.foreach_get('vertex_index',L);u=(V[:,0]+.1)/.2;v=(V[:,1]-(y0-.13))/.26;far=(V[:,2]<.045)|(V[:,1]<y0-.118) if not eye else np.zeros(len(V),bool);u=np.where(far,.5+(V[:,0]*.5),u);v=np.where(far,.955,v);U=me.uv_layers.new(name='f');U.data.foreach_set('uv',np.stack([u[L],v[L]],1).astype(np.float32).ravel())
    def hair(s,st,hc,seed,a,dens):
        y0,z0=EY[s.sx];R=np.random.default_rng(seed+5);sk=[p for p in a if p['c']==0 and p['kind']=='skin' and np.asarray(p['V'])[:,1].max()>y0+.09];V=np.vstack([p['V'] for p in sk]);o_=np.cumsum([0]+[len(p['V']) for p in sk]);F=np.vstack([np.asarray(p['F'])+o_[i] for i,p in enumerate(sk)]);A,B,C=V[F[:,0]],V[F[:,1]],V[F[:,2]];nn=np.cross(B-A,C-A);ar=np.linalg.norm(nn,axis=1);nn/=np.maximum(ar,1e-12)[:,None];c=(A+B+C)/3;c0=c;c=warp(c) if s.sx=='m' else c;y=c[:,1]-EY['f'][0];z=c[:,2];ax=np.abs(c[:,0])
        rec=.012 if st.get('rec') else 0
        front=np.where(z>.012,.0775+rec-.10*np.clip((ax-.032)/.052,0,1)**1.7-y,-1.);side=np.where(z<=.012,np.maximum(.0065-(.012-z)*2.3,-.0815)-y,-1);m=np.maximum(front,side);ok=(m<0)&(y>-.09)&(np.hypot(ax-.080,(y+.030)*.8)>.022)|((z>.012)&(z<.05)&(ax>.066)&(y>-.028)&(y<.02))
        w=ar*ok*(np.clip(-m/.012,0.25,1));w/=w.sum();N=int(st.get('n',9000)*dens);i=R.choice(len(F),N,p=w);u=R.random((N,2));f=u.sum(1)>1;u[f]=1-u[f];P=A[i]+(B[i]-A[i])*u[:,:1]+(C[i]-A[i])*u[:,1:];D=nn[i];kd=cKDTree(V);VN=np.zeros_like(V);np.add.at(VN,F.ravel(),np.repeat(nn*ar[:,None],3,0));VN/=np.maximum(np.linalg.norm(VN,axis=1,keepdims=True),1e-12)
        bd=np.vstack([p['V'] for p in a if p['kind'] in('cloth','collar','skin')]);kb=cKDTree(bd[::3])
        cen=np.array([0,y0+.035,z0-.10]);Ln=st['len']*(1+R.normal(0,st.get('var',.12),N));K=st.get('k',10);part=st.get('part',.02);rel=P-cen;sd=np.where(P[:,0]>part,1.,-1.)
        comb=np.stack([sd*st.get('side',.8),np.full(N,-.1),np.full(N,st.get('back',-.2))],1)
        if st.get('up'):comb=np.stack([-P[:,0]*4,np.full(N,.5),np.full(N,-1.)],1)
        d=D*st.get('lift',.6)+comb*.6;d/=np.linalg.norm(d,axis=1,keepdims=True);X=[P-D*.002];p=P.copy();ph=R.random(N)*6.28;cl=(np.floor(P[:,0]*70)+np.floor(P[:,1]*60)*17+np.floor(P[:,2]*60)*31)
        for k in range(1,K):
            h=Ln/(K-1);g=st.get('grav',.5);d=d*(1-g*.55)+np.array([0,-1.,0])*g*.55+comb*(.16 if k<K*.4 else .02);
            if st.get('in') and k>K*.72:d=d+np.stack([-np.sign(p[:,0])*.35,np.zeros(N),-.15*np.sign(p[:,2]-.02)],1)
            d/=np.linalg.norm(d,axis=1,keepdims=True);p=p+d*h[:,None]
            _,j=kd.query(p);q=V[j];nv=VN[j];dd=((p-q)*nv).sum(1);t=st.get('thick',.012)*np.clip(k/3,0,1)*(.35+.65*((ph/6.28)));near=np.linalg.norm(p-q,axis=1)<.06;push=np.where(near,np.maximum(t-dd,0),0);p=p+nv*push[:,None]
            if st['len']>.2:_,j=kb.query(p);q=bd[::3][j];v=p-q;l=np.linalg.norm(v,axis=1);k_=l<.012;out=np.stack([p[:,0]*.6,np.zeros(N),np.where(p[:,2]>.0,.8,-.8)],1);p=p+np.where(k_[:,None],out*.02,0)
            w_=p.copy()
            if st.get('curl'):a_=ph*.25+cl+k*st.get('cf',2.2);w_=p+np.stack([np.cos(a_),np.zeros(N),np.sin(a_)],1)*st['curl']*min(1,k/3)
            X.append(w_)
        s.X=np.stack(X,1);s.K=K;H=bpy.data.hair_curves.new('h');H.add_curves([K]*N);r=np.tile(np.interp(np.arange(K)/(K-1),[0,.6,1],[1,.85,.25]),N)*st.get('r',.00042)/max(dens,.3)**.5;H.attributes.new('radius','FLOAT','POINT') if 'radius' not in H.attributes else 0;H.attributes['radius'].data.foreach_set('value',r.astype(np.float32));H.materials.append(hairmat(hc));o=bpy.data.objects.new('h',H);bpy.context.scene.collection.objects.link(o);s.H=o
    def set(s,pose):
        super().set(pose)
        if getattr(s,'H',None) is None:return
        R=[];T=[]
        for i in range(3):
            r=euler(pose.get(i,(0,0,0)));p=s.P[i]
            if i==0:R.append(r);T.append(p+np.array([0,pose.get('y',0),pose.get('z',0)]))
            else:q=PAR[i];R.append(R[q]@r);T.append(T[q]+R[q]@(p-s.P[q]))
        c,k=np.cos(s.ry),np.sin(s.ry);Q=np.array([[c,0,k],[0,1,0],[-k,0,c]]);X=(s.X.reshape(-1,3)-s.P[2])@R[2].T+T[2];X=(X-[0,s.lo_,0])@Q.T+s.at;H=s.H.data;H.attributes['position'].data.foreach_set('vector',X.astype(np.float32).ravel());s.H.data.update_tag()
_c_=lambda:stage._c
# Man.set keeps the height it was dropped by to itself: note it down
_src=open('/home/claude/cine/stage.py').read()
def _set(s,pose):
    R=[];T=[]
    for i in range(13):
        r=euler(pose.get(i,(0,0,0)));p=s.P[i]
        if i==0:R.append(r);T.append(p+np.array([0,pose.get('y',0),pose.get('z',0)]))
        else:q=PAR[i];R.append(R[q]@r);T.append(T[q]+R[q]@(p-s.P[q]))
    c,k=np.cos(s.ry),np.sin(s.ry);Q=np.array([[c,0,k],[0,1,0],[-k,0,c]]);out=[]
    for V,w,o in s.parts:out.append(sum(w[:,i:i+1]*((V-s.P[i])@R[i].T+T[i]) for i in range(13) if w[:,i].max()>0))
    s.lo_=min(v[:,1].min() for v in out) if pose.get('ground',1) else 0
    for v,(V,w,o) in zip(out,s.parts):v=(v-[0,s.lo_,0])@Q.T+s.at;o.data.vertices.foreach_set('co',v.astype(np.float32).ravel());o.data.update()
Man.set=_set
HAIR={'bob':dict(len=.23,grav=.62,lift=.5,thick=.016,**{'in':1},k=14,n=11000,var=.05,side=.9),'long':dict(len=.40,grav=.66,lift=.45,thick=.015,k=20,n=11000,var=.07,side=.9,back=-.35),'short':dict(len=.030,grav=.2,lift=.7,thick=.008,k=7,n=11000,var=.25,side=.5,back=.25,part=.035),'crop':dict(len=.022,grav=.1,lift=.9,thick=.004,k=5,n=12000,side=.3,back=.3),'back':dict(len=.075,grav=.2,lift=.6,thick=.007,k=9,n=12000,side=.2,back=-1.1),'curly':dict(len=.16,grav=.42,lift=.9,thick=.03,k=26,n=9000,curl=.011,cf=1.25,var=.15,side=.6),'afro':dict(len=.085,grav=.02,lift=1.6,thick=.02,k=16,n=14000,curl=.006,cf=1.9,var=.12,side=.1,back=-.05),'wavy':dict(len=.31,grav=.6,lift=.6,thick=.02,k=26,n=11000,curl=.007,cf=.55,var=.07,side=.9)}
SK={'fair':(.80,.60,.50),'light':(.72,.51,.40),'tan':(.56,.37,.26),'brown':(.36,.215,.14),'dark':(.25,.145,.10)}
REST={3:(.03,0,.05),4:(-.22,0,0),5:(.03,0,-.05),6:(-.22,0,0)}
def small(sc=None,w=W_,h=H_,n=40):sc=sc or bpy.context.scene;sc.render.resolution_x=w;sc.render.resolution_y=h;sc.cycles.samples=n;sc.cycles.max_bounces=6
def out(name):
    p=f'/home/claude/poster/f/{name}.png';bpy.context.scene.render.filepath=p;bpy.ops.render.render(write_still=True);print(name,flush=True)
