from stage import *
"""four painted portraits, each twice: looking away, and looking at you"""
G=[('dress',0,1.52,.14),('jacket',0,1.60,-.12),('mann1',0,1.52,.18),('hoodie',0,1.58,-.2)]
for k,(n,m,y,r) in enumerate(G):
    clean();bpy.context.scene.render.resolution_x=256;bpy.context.scene.render.resolution_y=384
    bg=mat('bg',(.11,.085,.055),.95,.3,1.1);box(-3,-1,-1.5,3,4,-1.4,bg);G2=G[k][0]
    # materials went with the last scene: make them again
    c=[((.10,.20,.17),(.1,.1,.1),(.10,.20,.17),(.08,.08,.09)),((.03,.03,.035),(.03,.03,.035),(.8,.78,.72),(.35,.05,.05)),((.30,.05,.05),(.3,.05,.05),(.8,.8,.8),(.08,.08,.09)),((.16,.13,.10),(.1,.1,.1),(.16,.13,.10),(.08,.08,.09))][k]
    M=Man(n,clothes(c[0],c[1],c[2],acc=c[3]),(0,0,0),r*2.2,{});E=(0,y+.05,2.3);look(E,(0,y-.07,0),88);area((-1.3,y+1.0,1.5),(0,y,0),34,.5,(1,.86,.66));area((1.8,y,1.0),(0,y,0),3,1.2,(.7,.8,1))
    base={3:(.03,0,.02),4:(-.25,0,0),5:(.03,0,-.02),6:(-.25,0,0)}
    for s in(0,1):
        a=-M.ry if s else (1.05 if r>0 else -1.05);M.set({**base,1:(.03,a*.22,0),2:(-.02 if not s else .10,a*.82,0 if not s else .10)});shot(f'pic{k}_{s}',28)
import cv2
A=np.zeros((768,1024,3),np.uint8);R=np.random.default_rng(1)
for k in range(4):
    for s in(0,1):
        a=cv2.imread(f'/home/claude/cine/f/pic{k}_{s}.png');a=cv2.bilateralFilter(a,9,38,7)
        # brush marks and a yellowed varnish
        g=a.astype(np.float32)/255;nz=cv2.GaussianBlur(R.normal(0,1,(384,256)).astype(np.float32),(0,0),1.6)*2.2;nz2=cv2.GaussianBlur(R.normal(0,1,(384,256)).astype(np.float32),(0,0),sigmaX=5,sigmaY=.8)*2;l=g.mean(2);sh=.05*(nz+nz2)*(.35+l);g=np.clip((g+sh[...,None])*np.array([.80,.95,1.06])+np.array([.004,.010,.016]),0,1);Y,X=np.mgrid[0:384,0:256];g*=(1-.45*(((X-128)/190)**2+((Y-180)/290)**2))[...,None]
        A[s*384:s*384+384,k*256:k*256+256]=(np.clip(g,0,1)*255).astype(np.uint8)
cv2.imwrite('/home/claude/v3/tex/pics.jpg',A,[cv2.IMWRITE_JPEG_QUALITY,86]);cv2.imwrite('/home/claude/v3/site/tex/pics.jpg',A,[cv2.IMWRITE_JPEG_QUALITY,86]);print('pics done')
