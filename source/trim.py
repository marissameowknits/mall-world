"""The tiled door frame where the winding hall meets the main hall. It covers the joint between the two.
Light is taken from the finished walls and floor beside it."""
import numpy as np
def trims(d,f,Ev,v0s):
    W=[];F=[]
    for m,v0 in zip(d['mesh'],v0s):
        if m['z']!='wind' or m['m'] not in('solid','wall','maple'):continue
        n=m['nv'];P=f(m['p'],n*3).reshape(-1,3);N=f(m['n'],n*3).reshape(-1,3);e=Ev[v0:v0+n,:3];k=(P[:,0]>-29)&(P[:,2]>-50)&(P[:,2]<-34)
        if m['m']=='maple':k&=N[:,1]>.9;F.append(np.c_[P[k],e[k]])
        else:k&=(np.abs(N[:,2])>.8)&(P[:,1]>.2)&(P[:,1]<5.45)&(e.sum(1)>.02);W.append(np.c_[P[k],N[k,2],e[k]])
    W=np.concatenate(W);F=np.concatenate(F)
    def near(T,p,c,k=6):
        q=((T[:,:3]-p)**2).sum(1);i=np.argsort(q)[:k];w=1/(q[i]+.05);return (T[i][:,c:c+3]*w[:,None]).sum(0)/w.sum()
    A={'ptile':([],[],[],[],[]),'maple':([],[],[],[],[])}
    def face(m,o,a,b,n,nb,light,uv=1.6):
        P,N,U,E,I=A[m];o,a,b,n=[np.array(v,float) for v in(o,a,b,n)];la,lb=np.linalg.norm(a),np.linalg.norm(b);s=len(P);flip=np.dot(np.cross(a,b),n)<0
        for j in range(nb+1):
            for i in(0,1):p=o+a*i+b*j/nb;P.append(p);N.append(n);U.append([i*la/uv,j*lb/nb*(1/uv)]);E.append(light(p))
        for j in range(nb):q=s+j*2;t=[[q,q+1,q+3],[q,q+3,q+2]];I+=[[x[0],x[2],x[1]] for x in t] if flip else t
    x0,x1=-26.34,-25.78;H=5.5;h=5.3
    for z,s in((-47.5,1),(-36.5,-1)):
        side=W[W[:,3]*s>0];zi=z+s*.17;L=lambda p,k=1.:near(side,p,4)*k
        face('ptile',[x0,0,zi],[x1-x0,0,0],[0,H,0],[0,0,s],9,L);face('ptile',[x1,0,z],[0,0,s*.17],[0,H,0],[1,0,0],9,lambda p:L(p,.55));face('ptile',[x0,0,z],[0,0,s*.17],[0,H,0],[-1,0,0],9,lambda p:L(p,.9))
    top=lambda k:(lambda p:near(W,np.array([p[0],4.8,-47.4 if p[2]<-42 else -36.6]),4)*k)
    face('ptile',[x0,h,-47.5],[x1-x0,0,0],[0,0,11],[0,-1,0],9,top(.8));face('ptile',[x1,h,-47.5],[0,H-h,0],[0,0,11],[1,0,0],9,top(.55));face('ptile',[x0,h,-47.5],[0,H-h,0],[0,0,11],[-1,0,0],9,top(.9))
    face('maple',[-26.2,.004,-47.5],[.28,0,0],[0,0,11],[0,1,0],9,lambda p:near(F,p,3),2.4)
    a=lambda v,t='<f4':np.array(v,t);return[(m,a(P),a(N),a(U),a(E),np.array(I)) for m,(P,N,U,E,I) in A.items()]
