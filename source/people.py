import numpy as np, json
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
import fast_simplification as fs
# bones: hips chest head | armL foreL armR foreR | thighL shinL footL thighR shinR footR   (L = +x)
def joints(k=1,arm=1,sh=.175,hip=.09,leg=1):
    L=.93*leg;T=.55*k
    J=dict(hips=(0,L,0),chest=(0,L+.2*k,0),neck=(0,L+.55*k,-.012),head=(0,L+.6*k,0),
     sL=(sh,L+.48*k,-.005),eL=(sh+.075,L+.48*k-.275*arm,-.012),wL=(sh+.125,L+.48*k-.53*arm,.03),
     hL=(hip,L-.03,0),kL=(hip+.008,.5*leg,.012),aL=(hip+.012,.095,-.012),tL=(hip+.02,.045,.135))
    for a in('s','e','w','h','k','a','t'):x,y,z=J[a+'L'];J[a+'R']=(-x,y,z)
    return {k:np.array(v,np.float32) for k,v in J.items()}
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
class Fig:
    def __init__(s,J,h=1.02,step=.0115,top=.3):
        s.J=J;H=float(J['head'][1])+top;s.o=np.array([-.52,-.02,-.36],np.float32);s.st=step;s.n=[int(1.04/step)+1,int((H+.02)/step)+1,int(.76/step)+1]
        g=np.meshgrid(*[s.o[i]+np.arange(s.n[i],dtype=np.float32)*step for i in range(3)],indexing='ij');s.P=np.stack(g,-1);s.L={};s.B=[];s.over=0
    def add(s,lay,d,bone,k=.03):
        s.L[lay]=d if lay not in s.L else smin(s.L[lay],d,k);s.B.append((bone,d))
    def cone(s,lay,a,b,ra,rb,bone,k=.03,sq=(1,1,1)):
        q=np.array(sq,np.float32);P=s.P/q;a=np.array(a,np.float32)/q;b=np.array(b,np.float32)/q;ba=b-a;pa=P-a;h=np.clip((pa@ba)/(ba@ba),0,1);d=np.linalg.norm(pa-h[...,None]*ba,axis=-1)-(ra+(rb-ra)*h);s.add(lay,d*float(min(sq)),bone,k)
    def ell(s,lay,c,r,bone,k=.03,rx=0):
        p=s.P-np.array(c,np.float32)
        if rx:
            y,z=p[...,1].copy(),p[...,2].copy();c_,s_=np.cos(rx),np.sin(rx);p=np.stack([p[...,0],y*c_+z*s_,-y*s_+z*c_],-1)
        r=np.array(r,np.float32);k0=np.linalg.norm(p/r,axis=-1);k1=np.linalg.norm(p/(r*r),axis=-1);s.add(lay,k0*(k0-1)/np.maximum(k1,1e-4),bone,k)
    def cut(s,lay,d,k=.01):s.L[lay]=-smin(-s.L[lay],-d,k)
    def folds(s,lay,amp,spots):
        x,y,z=[s.P[...,i] for i in range(3)];n=np.sin(y*62+np.sin(x*31)*1.9+np.sin(z*27+1)*1.7)*.6+np.sin(y*37-x*44+z*30)*.5;w=.22
        for c,r in spots:w=w+np.exp(-((s.P-np.array(c,np.float32))**2).sum(-1)/(r*r))
        s.L[lay]=s.L[lay]+n*amp*np.minimum(w,1.2)
    def mesh(s,tris):
        ks=list(s.L);F=np.stack([s.L[k] for k in ks]);bias=np.array([-.016 if k in('bottom','skin') and s.over else 0 for k in ks])[:,None];tot=F.min(0);v,f,_,_=marching_cubes(tot,0)
        v,f=fs.simplify(v.astype(np.float32),f.astype(np.int32),target_count=int(tris*.8),agg=7.5)
        cen=v[f].mean(1);sm=lambda A,p:map_coordinates(A,p.T,order=1,mode='nearest');lid=np.argmin(np.stack([sm(F[i],cen) for i in range(len(ks))])-bias,0)
        key=f.astype(np.int64)*len(ks)+lid[:,None];u,inv=np.unique(key,return_inverse=True);V=v[u//len(ks)];Lk=u%len(ks);I=inv.reshape(-1,3)
        N=np.zeros_like(V)
        for i in range(len(ks)):
            m=Lk==i
            if m.any():
                for a in range(3):
                    e=np.zeros(3);e[a]=.9;N[m,a]=sm(F[i],V[m]+e)-sm(F[i],V[m]-e)
        N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-6)
        D=np.full((len(V),13),9.,np.float32)
        for b,d in s.B:D[:,b]=np.minimum(D[:,b],sm(d,V))
        W=np.exp(-(D-D.min(1,keepdims=True))/.02);o=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,o,1);w/=w.sum(1,keepdims=True)
        return dict(p=V*s.st+s.o,n=N,c=np.array([LID[ks[i]] for i in Lk]),j=o,w=w,i=I)
LID=dict(skin=0,top=1,bottom=2,hair=3,shoe=4,acc=5,acc2=5,warm=5)
def base(f,nose=1,ears=0,fem=0):
    J=f.J;h=J['head'];n=J['neck'];f.ell('skin',h+[0,.115,.012],(.078,.104,.094),2,.03);f.ell('skin',h+[0,.05,.034],(.055,.062,.058),2,.04);f.cone('skin',n-[0,.05,0],h+[0,.05,0],.052,.046,2,.02)
    if nose:f.ell('skin',h+[0,.092,.104],(.0125,.026,.016),2,.022)
    if ears:
        for s in(-1,1):f.ell('skin',h+[s*.079,.105,.002],(.011,.028,.018),2,.008)
def hands(f,lay='skin'):
    J=f.J
    for s,b in(('L',4),('R',6)):
        w=J['w'+s];e=J['e'+s];d=(w-e)/np.linalg.norm(w-e);sg=1 if s=='L' else -1
        f.cone(lay,w-d*.02,w+d*.055,.021,.026,b,.02,(.75,1,1));f.cone(lay,w+d*.065,w+d*.145,.0175,.011,b,.018,(.75,1,1.2));f.cone(lay,w+d*.03+[0,0,.022],w+d*.075+[-sg*.006,0,.046],.0105,.0085,b,.012)
def sleeves(f,r=(.058,.047,.036),lay='top',end=.93):
    J=f.J
    for s,a,b in(('L',3,4),('R',5,6)):
        S,E,W=J['s'+s],J['e'+s],J['w'+s];f.cone(lay,S,E,r[0],r[1],a,.035);f.cone(lay,E,E+(W-E)*end,r[1],r[2],b,.025)
def torso(f,rw=.112,rc=.128,rh=.128,sq=(1.15,1,.8),lay='top',low=-.02,bust=0):
    J=f.J;h,c,n=J['hips'],J['chest'],J['neck'];f.cone(lay,h+[0,low,0],h+[0,.12,0],rh,rw,0,.05,sq);f.cone(lay,h+[0,.12,0],c+[0,.17,0],rw,rc,1,.06,sq);f.cone(lay,J['sR']+[.04,.005,0],J['sL']+[-.04,.005,0],.062,.062,1,.06);f.cone(lay,c+[0,.2,0],n+[0,.015,0],.085,.056,1,.05)
    if bust:
        for s in(-1,1):f.ell(lay,c+[s*.055,.1,.085],(.052,.05,.045),1,.05)
def legs(f,r=(.088,.062,.052),lay='bottom',end=1.,low=None):
    J=f.J
    for s,a,b in(('L',7,8),('R',10,11)):
        H,K,A=J['h'+s],J['k'+s],J['a'+s];f.cone(lay,H,K,r[0],r[1],a,.03);f.cone(lay,K,K+(A-K)*end,r[1],r[2],b,.03)
    f.cone(lay,J['hips']+[0,-.03,-.012],J['hips']+[0,.06,-.005],.118,.115,0,.05,(1.12,1,.88))
def shoes(f,skate=0):
    J=f.J
    for s,b,sb in(('L',9,8),('R',12,11)):
        A,T=J['a'+s],J['t'+s]
        if skate:f.cone('shoe',A+[0,.1,-.004],A+[0,0,0],.056,.05,b,.02);f.cone('shoe',A+[0,-.045,-.03],T+[0,.002,.0],.043,.04,b,.035);f.ell('shoe',A+[0,-.05,-.03],(.045,.045,.05),b,.02)
        else:f.cone('shoe',A+[0,-.045,-.03],T+[0,-.006,.01],.04,.034,b,.03);f.cone('shoe',A+[0,.0,-.005],A+[0,-.04,-.01],.042,.042,b,.02)
def flare(f,y1,r0,r1,lay='top',y0=.1,sq=(1.08,1,.82)):
    f.over=1
    h=f.J['hips'];y=f.P[...,1];t=np.clip((h[1]+y0-y)/(h[1]+y0-y1),0,1);x=f.P[...,0]/sq[0];z=f.P[...,2]/sq[2];an=np.arctan2(z,x);R=r0+(r1-r0)*t**1.15+np.sin(an*9)*.014*t+np.sin(an*4+1)*.01*t;d=(np.hypot(x,z)-R)*.8;d=np.maximum(np.maximum(d,y1-y),y-h[1]-y0);d=np.maximum(d,-(d+.03)-9)
    # hollow inside so legs show under the hem
    inner=np.maximum(np.hypot(x,z)-R+.03,-(y1+.0-y)-9);d=np.maximum(d,-np.where(y<h[1]-.12,inner,1.))
    for b,sx in((7,1),(10,-1)):f.B.append((b,d+np.clip(.1+.9*(1-t),0,9)*.09+np.clip(-sx*f.P[...,0]+.02,0,9)*.35))
    f.B.append((0,d));f.L[lay]=smin(f.L[lay],d,.03) if lay in f.L else d
def wheels(m,J):
    P,N,C,JJ,WW,I=[list(m[k]) for k in'pncjwi']
    def cyl(c,r,w,col,b,n=10):
        o=len(P)
        for s in(-1,1):
            for q in range(n):
                a=q/n*6.2832;P.append(c+np.array([s*w/2,np.cos(a)*r,np.sin(a)*r]));N.append(np.array([s*.35,np.cos(a),np.sin(a)])*.94);C.append(col);JJ.append([b,0,0,0]);WW.append([1,0,0,0])
        for q in range(n):
            a,b_,c_,d=o+q,o+(q+1)%n,o+n+q,o+n+(q+1)%n;I.extend([[a,c_,b_],[b_,c_,d]])
        for s,k in((-1,o),(1,o+n)):
            for q in range(1,n-1):I.append([k,k+q,k+q+1] if s<0 else [k,k+q+1,k+q])
    def plate(c,h,col,b):
        o=len(P)
        for ax in range(3):
            for s in(-1,1):
                k=len(P);u,v=(ax+1)%3,(ax+2)%3
                for a,d in((-1,-1),(1,-1),(1,1),(-1,1)):
                    p=np.zeros(3);p[ax]=s*h[ax];p[u]=a*h[u];p[v]=d*h[v];n=np.zeros(3);n[ax]=s;P.append(c+p);N.append(n);C.append(col);JJ.append([b,0,0,0]);WW.append([1,0,0,0])
                I.extend([[k,k+1,k+2],[k,k+2,k+3]] if s>0 else [[k,k+2,k+1],[k,k+3,k+2]])
    for s,b in(('L',9),('R',12)):
        A=J['a'+s];T=J['t'+s];mz=(A[2]-.03+T[2])/2;x=(A[0]+T[0])/2;plate(np.array([x,-.004,mz]),(.03,.008,.115),6,b);plate(np.array([x,-.024,mz-.068]),(.022,.014,.018),6,b);plate(np.array([x,-.024,mz+.068]),(.022,.014,.018),6,b);cyl(np.array([x,-.012,T[2]+.035]),.018,.03,5,b,8)
        for dz in(-.068,.068):
            for sx in(-1,1):cyl(np.array([x+sx*.038,-.042,mz+dz]),.031,.032,5,b)
    return dict(p=np.array(P,np.float32),n=np.array(N,np.float32),c=np.array(C),j=np.array(JJ),w=np.array(WW,np.float32),i=np.array(I))
out={}
def fin(name,f,t=3400,sk=0):
    m=f.mesh(t);m=wheels(m,f.J) if sk else m;out[name]=(m,f.J);print(name,len(m['p']),len(m['i']))
def hoodie(sk):
    f=Fig(joints());J=f.J;base(f);hands(f);torso(f,.125,.137,.137,low=-.035);sleeves(f,(.066,.057,.043));f.ell('top',J['neck']+[0,-.02,-.055],(.1,.062,.072),1,.03,.5);f.cone('top',J['neck']+[-.05,-.02,.035],J['neck']+[.05,-.02,.035],.028,.028,1,.02);f.folds('top',.0062,[(J['eL'],.09),(J['eR'],.09),(J['hips']+[0,.08,0],.15)])
    legs(f,(.092,.068,.066));f.folds('bottom',.005,[(J['kL'],.1),(J['kR'],.1),(J['aL']+[0,.06,0],.09),(J['aR']+[0,.06,0],.09),(J['hL'],.12),(J['hR'],.12)]);shoes(f,sk);h=J['head']
    f.ell('hair',h+[0,.135,-.012],(.093,.106,.104),2);f.ell('hair',h+[0,.055,-.045],(.092,.1,.07),2,.04);f.cut('hair',.1-np.linalg.norm((f.P-(h+[0,.052,.115]))/np.array([.82,1.25,1.]),axis=-1),.012);return f
def dress(sk):
    f=Fig(joints(.98,1,.158,.085));J=f.J;base(f,1,1);hands(f);torso(f,.098,.115,.12,bust=1);sleeves(f,(.05,.04,.031));flare(f,.6,.112,.27);f.folds('top',.004,[(J['eL'],.08),(J['eR'],.08),(J['hips']+[0,.1,0],.1)]);legs(f,(.082,.053,.04));shoes(f,sk)
    for s,b in(('L',8),('R',11)):
        K,A=J['k'+s],J['a'+s];f.cone('warm',K+(A-K)*.42,A+[0,.07 if sk else .02,0],.058,.066,b,.02)
    y=f.P[...,1];f.L['warm']+=np.sin(y*230)*.0026+np.sin(y*61+f.P[...,0]*30)*.004;h=J['head'];f.ell('hair',h+[0,.135,-.01],(.086,.102,.099),2);f.ell('hair',h+[0,.235,-.05],(.05,.047,.05),2,.012);f.cut('hair',.105-np.linalg.norm((f.P-(h+[0,.058,.115]))/np.array([.92,1.2,1.]),axis=-1),.01);f.ell('acc',h+[0,.2,-.035],(.034,.014,.034),2);return f
def jacket(sk):
    f=Fig(joints(1.03,1.03,.198,.092,1.03));J=f.J;base(f,1,1);hands(f);torso(f,.142,.158,.14,low=0,sq=(1.14,1,.8));sleeves(f,(.078,.067,.05));f.cone('top',J['neck']+[-.05,-.005,.02],J['neck']+[.05,-.005,.02],.033,.033,1,.02);f.folds('top',.007,[(J['eL'],.1),(J['eR'],.1),(J['hips']+[0,.05,0],.16)])
    legs(f,(.098,.074,.064));f.folds('bottom',.0055,[(J['kL'],.1),(J['kR'],.1),(J['aL']+[0,.05,0],.1),(J['aR']+[0,.05,0],.1)]);shoes(f,sk);h=J['head'];y=f.P[...,1]
    f.L['acc']=np.maximum(np.abs(f.L['top'])-.006,np.minimum(np.abs(y-J['hips'][1]+.045)-.022,np.abs(f.P[...,0])/.35-.02+np.where(f.P[...,2]>0,0,9)*1.));f.B.append((0,f.L['acc']+.004))
    f.ell('hair',h+[0,.14,-.012],(.085,.1,.1),2);f.cut('hair',.112-np.linalg.norm((f.P-(h+[0,.05,.1]))/np.array([1.15,1.1,1.]),axis=-1),.01);f.cut('hair',(h[1]+.07)-y,.02);return f
def coat(sk):
    f=Fig(joints(1,1,.17));J=f.J;base(f);hands(f);torso(f,.12,.134,.13);sleeves(f,(.064,.056,.047));flare(f,.5,.128,.215);f.folds('top',.006,[(J['eL'],.09),(J['eR'],.09),(J['hips']+[0,.1,0],.13)]);legs(f,(.085,.058,.046));shoes(f,sk);h=J['head'];n=J['neck']
    d=np.hypot(np.hypot(f.P[...,0]/1.1,f.P[...,2]-.005)-.068,(f.P[...,1]-n[1]-.02)*.8)-.034;d+=np.sin(f.P[...,1]*150+f.P[...,0]*40)*.003;f.add('acc',d,1);f.cone('acc',n+[.045,-.01,.075],n+[.06,-.27,.125],.03,.034,1,.02,(1,1,.55))
    f.ell('hair',h+[0,.135,-.014],(.09,.104,.103),2);f.cone('hair',h+[0,.09,-.05],h+[0,-.2,-.105],.085,.06,2,.05,(1.1,1,.7));f.cut('hair',.1-np.linalg.norm((f.P-(h+[0,.05,.12]))/np.array([.78,1.3,1.]),axis=-1),.012);return f
for sk in(1,0):
    for nm,fn in(('hoodie',hoodie),('dress',dress),('jacket',jacket),('coat',coat)):fin(nm+('_sk' if sk else ''),fn(sk),3600,sk)
f=hoodie(0);J=f.J;y=f.P[...,1];x=f.P[...,0];z=f.P[...,2];body=np.minimum(f.L['top'],f.L['bottom']);f.L['acc']=np.maximum.reduce([np.abs(body)-.009,.55-y,y-J['chest'][1]-.1,np.abs(x)-.15,-z+.0]);
for b in(0,1):f.B.append((b,f.L['acc']+.01*b))
h=J['head'];f.L['hair']=np.minimum(f.L['hair'],9);f.cone('acc2',h+[0,.2,-.01],h+[0,.27,-.02],.088,.093,2,.01,(1,1,1.1));f.cut('acc2',h[1]+.2-y,.004);f.cut('acc2',y-h[1]-.29,.004);fin('server',f,1700)
def manne(dr):
    J=joints(1.03,1.04,.158,.083,1.04);f=Fig(J);base(f,1);hands(f);torso(f,.088,.108,.112,lay='skin',bust=1);sleeves(f,(.043,.034,.024),'skin',1.);legs(f,(.078,.05,.032),'skin')
    for s,b in(('L',9),('R',12)):A,T=J['a'+s],J['t'+s];f.cone('skin',A+[0,-.04,-.025],T+[0,-.01,0],.033,.022,b,.03);f.cone('skin',A,A+[0,-.05,-.01],.032,.03,b,.02)
    if dr:
        torso(f,.098,.117,.12,low=0,lay='top',bust=1);f.cut('top',f.P[...,1]-J['sL'][1]-.02,.02);flare(f,.52,.112,.27);f.folds('top',.005,[(J['hips']+[0,.08,0],.12)])
    f.ell('acc',[0,-.0,0],(.2,.014,.2),0);return f
fin('mann0',manne(0),3200);fin('mann1',manne(1),3600)
# the Floorwalker: too tall, too thin, arms too long
J=joints(1.12,1.42,.19,.085,1.3);f=Fig(J,step=.0125,top=.36);h=J['head'];n=J['neck'];base(f,0);f.ell('skin',h+[0,.14,.006],(.077,.128,.09),2,.04);hands(f)
for s,b in(('L',4),('R',6)):
    w=J['w'+s];e=J['e'+s];d=(w-e)/np.linalg.norm(w-e)
    for q in range(4):f.cone('skin',w+d*.07+[0,0,-.024+q*.016],w+d*(.23+.018*(1.5-abs(q-1.5)))+[0,0,-.03+q*.02],.0085,.006,b,.008)
torso(f,.1,.128,.118,low=-.06,sq=(1.2,1,.78));sleeves(f,(.056,.045,.039),end=.97);flare(f,J['hips'][1]-.2,.112,.145,y0=.06,sq=(1.12,1,.8));f.folds('top',.003,[(J['eL'],.08),(J['eR'],.08)]);legs(f,(.076,.056,.052));f.folds('bottom',.003,[(J['kL'],.1),(J['kR'],.1)]);shoes(f)
x,y,z=[f.P[...,i] for i in range(3)];vt=J['chest'][1];sh=np.abs(f.L['top']);V=np.maximum.reduce([np.abs(x)*1.0-.012-np.clip(y-vt+.02,0,1)*.2,vt-.02-y,-z]);f.L['warm']=np.maximum(np.abs(f.L['top']-.001)-.006,V);f.B.append((1,f.L['warm']+.004))
LID['tie']=6;LID['lapel']=2;tie=np.maximum.reduce([np.abs(x)-.014-np.clip(n[1]-.04-y,0,.3)*.045,vt-.0-y,y-n[1]+.02,-z]);f.L['tie']=np.maximum(np.abs(f.L['top']-.004)-.0075,tie);f.B.append((1,f.L['tie']+.004))
f.L['tag']=np.maximum.reduce([np.abs(f.L['top']-.003)-.006,np.abs(x-.085)-.032,np.abs(y-vt-.17)-.012,-z]);LID['tag']=7;f.B.append((1,f.L['tag']+.004))
f.ell('hair',h+[0,.165,-.012],(.083,.112,.098),2);f.cut('hair',.13-np.linalg.norm((f.P-(h+[0.0,.06,.12]))/np.array([1.1,1.2,1.]),axis=-1),.008);f.cut('hair',h[1]+.1-y,.02);fin('walker',f,5200)
# lighter copies for people who never move
for nm,fn in(('hoodie',hoodie),('dress',dress),('jacket',jacket),('coat',coat)):fin(nm+'_l',fn(0),1500)
fin('mann1_l',manne(1),1100)
# pack
buf=bytearray();idx={}
def put(a):
    while len(buf)%4:buf.append(0)
    o=len(buf);buf.extend(a.tobytes());return o
for k,(m,J) in out.items():
    w=np.round(m['w']*255).astype(int);w[:,0]+=255-w.sum(1)
    idx[k]=dict(nv=len(m['p']),ni=int(m['i'].size),p=put(np.round(m['p']/3*32767).astype('<i2')),n=put(np.dstack([np.round(np.clip(m['n'],-1,1)*127)]).reshape(-1,3).astype(np.int8)),c=put(m['c'].astype(np.uint8)),j=put(m['j'].astype(np.uint8)),w=put(w.astype(np.uint8)),i=put(m['i'].astype('<u2')),J={a:[round(float(q),4) for q in b] for a,b in J.items()})
open('out/people.bin','wb').write(buf);json.dump(idx,open('out/people.json','w'));print(len(buf)//1024,'KB')
