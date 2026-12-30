# the red carpet on floor 3: cut pile, freshly vacuumed, with the tracks still in it
import numpy as np, cv2
exec(open('tex.py').read().split("def boards(")[0])
n=1024;Y,X=np.mgrid[0:n,0:n].astype(np.float32)
r=np.random.default_rng(3)
# tufts: small round heads, all a little different
tuft=np.zeros((n,n),np.float32);g=6;m=n//g+1
fine=fbm(n,.35,seed=41);mid=fbm(n,1.2,seed=42);big=fbm(n,2.8,seed=43)
pile=cv2.GaussianBlur(fine,(0,0),1.1);pile/=pile.std()
# vacuum tracks: 12 passes across 4 m. each lies the other way, and none is quite straight
w=n/12;bend=(fbm(n,4.2,.4,1.6,seed=44)*5).astype(np.float32);u=(X+bend)/w;k=np.floor(u).astype(int)%12;f=u-np.floor(u)
edge=np.minimum(f,1-f);lay=np.where(k%2==0,1.,-1.)*sm(0,.09,edge);amp=r.uniform(.6,1.15,12)[k];lay=lay*amp
# each pass fades where the machine was turned round
turn=np.sin(Y/n*6.2832+r.uniform(0,6.28,12)[k])*.22
lay=cv2.GaussianBlur((lay*(1+turn)).astype(np.float32),(0,0),2.)
seam=np.exp(-(edge*w/3.2)**2)
A=np.ones((n,n,3),np.float32)*hx('#9c171d')
sh=1+.034*lay+.10*pile*.55+.045*mid+.03*big-.03*seam
A=A*sh[...,None];A[...,1]+=.006*lay;A[...,2]+=.008*lay
save('rcpt',A,pile*.55+mid*.12+lay*.16-seam*.5,np.full((n,n),.97,np.float32)-.02*(lay>0),1.)
