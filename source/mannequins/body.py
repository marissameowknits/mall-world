"""the MakeHuman body (CC0), shaped into a display mannequin. y up, metres, facing +z"""
import numpy as np, json, re
MH='/home/claude/mh/'
def load():
    V=[];F=[];G=[];T=[];g=None
    for l in open(MH+'makehuman/data/3dobjs/base.obj'):
        p=l.split()
        if not p:continue
        if p[0]=='v':V.append([float(x) for x in p[1:4]])
        elif p[0]=='g':g=p[1]
        elif p[0]=='f':F.append([int(q.split('/')[0])-1 for q in p[1:]]);G.append(g)
    return np.array(V),F,G
def target(V,n,k):
    for l in open(MH+'t/'+n+'.target'):
        if l[0]=='#' or not l.strip():continue
        i,x,y,z=l.split();V[int(i)]+=np.array([float(x),float(y),float(z)])*k
B13=['hips','chest','head','aL','fL','aR','fR','tL','sL','ftL','tR','sR','ftR']
def bone13(b):
    s=0 if b.endswith('.L') else 1
    if re.match('root|pelvis|spine05|spine04',b):return {0:1}
    if re.match('spine03',b):return {0:.35,1:.65}
    if re.match('spine|breast|clavicle',b):return {1:1}
    if re.match('shoulder01',b):return {1:.6,(5 if s else 3):.4}
    if re.match('neck01',b):return {1:.6,2:.4}
    if re.match('upperarm',b):return {(5 if s else 3):1}
    if re.match('lowerarm|wrist|metacarpal|finger',b):return {(6 if s else 4):1}
    if re.match('upperleg',b):return {(10 if s else 7):1}
    if re.match('lowerleg',b):return {(11 if s else 8):1}
    if re.match('foot|toe',b):return {(12 if s else 9):1}
    return {2:1}
def rot(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def make(sex,mix,height):
    V,F,G=load()
    for n,k in mix:target(V,n,k)
    sk=json.load(open(MH+'makehuman/data/rigs/default.mhskel'));W=json.load(open(MH+'makehuman/data/rigs/default_weights.mhw'))['weights']
    w=np.zeros((len(V),13))
    for b,L in W.items():
        for k,q in bone13(b).items():
            for i,x in L:w[i,k]+=x*q
    w/=np.maximum(w.sum(1,keepdims=True),1e-9)
    j=lambda n,e='head':V[sk['joints'][f'{n}____{e}']].mean(0)
    # stand on the floor, at the right height
    body=sorted({i for f,g in zip(F,G) if g=='body' for i in f});y0,y1=V[body,1].min(),V[body,1].max();s=height/(y1-y0)
    V=(V-[0,y0,0])*s
    J={'neck':j('neck01'),'head':j('head')}
    for S in'LR':
        J.update({'s'+S:j('upperarm01.'+S),'e'+S:j('lowerarm01.'+S),'w'+S:j('wrist.'+S),'h'+S:j('upperleg01.'+S),'k'+S:j('lowerleg01.'+S),'a'+S:j('foot.'+S),'t'+S:j('foot.'+S,'tail')})
    J['hips']=(J['hL']+J['hR'])/2+[0,.03,0];J['chest']=j('spine03')
    F_=[f for f,g in zip(F,G) if g=='body'];E=np.array([(f[k],f[(k+1)%4]) for f in F_ for k in range(4)]);deg=np.bincount(E.ravel(),minlength=len(V))
    def soften(m,n,k=.5):
        nonlocal V
        for _ in range(n):
            A=np.zeros_like(V);np.add.at(A,E[:,0],V[E[:,1]]);np.add.at(A,E[:,1],V[E[:,0]]);A/=np.maximum(deg,1)[:,None];V=V+(A-V)*(k*m[:,None]*(deg>0)[:,None])
    # plain, smooth display body: no fine anatomy
    sm=lambda c,r:np.exp(-(((V-np.array(c))/np.array(r))**2).sum(1));arm=w[:,3:7].sum(1)<.3
    c=(J['sL'][1]-.145*height/1.79);m=np.zeros(len(V))
    for q in(-1,1):m=np.maximum(m,sm((q*.088,c,.12),(.075,.075,.09)))
    m=np.maximum(m,sm((0,J['hL'][1]-.07,.03),(.075,.09,.16)));soften(np.where(arm,np.minimum(m*1.6,1),0),26 if sex=='f' else 14)
    ap=np.zeros(len(V))
    for q in(-1,1):
        k=np.nonzero(arm&(np.abs(V[:,0]-q*.088)<.05)&(np.abs(V[:,1]-c)<.09)&(V[:,2]>.02)&(deg>0))[0];e=V[k[np.argmax(V[k,2])]];ap=np.maximum(ap,np.exp(-(((V-e)/.0135)**2).sum(1)))
    soften(np.minimum(ap*2.5,1),600,.95);soften(np.minimum(np.maximum(sm((.088,c-.01,.12),(.05,.05,.09)),sm((-.088,c-.01,.12),(.05,.05,.09)))*1.6,1)*arm,34,.6)
    # legs straight down, feet under the hips
    for S,a,f,ft,sg in(('L',7,8,9,1),('R',10,11,12,-1)):
        h0,k0,a0=J['h'+S].copy(),J['k'+S].copy(),J['a'+S].copy();R1=rot(k0-h0,np.array([.012*sg,-1,(k0-h0)[2]/abs((k0-h0)[1])*.6]));k1=h0+R1@(k0-h0);R2=rot(R1@(a0-k0),np.array([.004*sg,-1,-.055]))@R1;a1=k1+R2@(a0-k0)
        # the foot stays flat, only turned out a little
        t=.1*sg;Rf=np.array([[np.cos(t),0,np.sin(t)],[0,1,0],[-np.sin(t),0,np.cos(t)]])
        A,B,C=w[:,a:a+1],w[:,f:f+1],w[:,ft:ft+1];V=V*(1-A-B-C)+((V-h0)@R1.T+h0)*A+((V-k0)@R2.T+k1)*B+((V-a0)@Rf.T+a1)*C;t0=J['t'+S]-a0;J['k'+S]=k1;J['a'+S]=a1;J['t'+S]=a1+Rf@t0
    lo=V[body,1].min();V[:,1]-=lo
    for k in J:J[k]=J[k]-[0,lo,0]
    VA=V.copy()
    # arms down by the sides
    for S,a,f,sg in(('L',3,4,1),('R',5,6,-1)):
        R1=rot(J['e'+S]-J['s'+S],np.array([.235*sg,-.97,-.02]));s0=J['s'+S].copy();e0=J['e'+S].copy();e1=s0+R1@(e0-s0)
        R2=rot(R1@(J['w'+S]-e0),np.array([.13*sg,-.97,.2]))@R1
        A=w[:,a:a+1];Fw=w[:,f:f+1];P=(V-s0)@R1.T+s0;Q=(V-e0)@R2.T+e1;V=V*(1-A-Fw)+P*A+Q*Fw
        w1=e1+R2@(J['w'+S]-e0);J['e'+S]=e1;J['w'+S]=w1
    return VA,V,F,G,w,J
FEM=[('caucasian-female-young',1),('universal-female-young-averagemuscle-minweight',.62),('female-young-averagemuscle-averageweight-idealproportions',.5),('female-young-averagemuscle-minweight-idealproportions',.4),('female-young-averagemuscle-averageweight-maxheight',.25)]
MAL=[('caucasian-male-young',1),('universal-male-young-averagemuscle-minweight',.45),('male-young-averagemuscle-averageweight-idealproportions',.8),('male-young-averagemuscle-averageweight-maxheight',.2)]
if __name__=='__main__':
    for n,m,h in(('f',FEM,1.79),('m',MAL,1.87)):
        VA,V,F,G,w,J=make(n,m,h);print(n,V[:,1].max().round(3),{k:v.round(3).tolist() for k,v in J.items() if k[-1]!='R'});np.savez(n+'_body.npz',V=V,VA=VA,w=w,F=np.array(F),G=np.array(G),**{'J_'+k:v for k,v in J.items()})
