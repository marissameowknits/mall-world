"""cut the film together: 10 pictures a second, 720x320"""
import numpy as np,cv2,subprocess,sys,os
D='/home/claude/cine/f/';W,H=720,320;R=np.random.default_rng(3);out=[]
im=lambda n:cv2.imread(D+n+'.png').astype(np.float32)/255
def add(a,g=1.,dx=0,dy=0):out.append(np.clip(a*g,0,1))
black=np.zeros((H,W,3),np.float32)
def zoom(a,z,cx=.5,cy=.5):
    h,w=a.shape[:2];ch=h/z;cw=ch*W/H
    if cw>w:cw=w/z;ch=cw*H/W
    x=(w-cw)*cx;y=(h-ch)*cy;M=np.array([[cw/W,0,x],[0,ch/H,y]],np.float32);return cv2.warpAffine(a,M,(W,H),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP if z<1.2 else cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
flick=lambda:.93+.07*R.random()
def hold(a,n,z0=1.,z1=None,cx=.5,cy=.5,f=1.):
    z1=z1 or z0
    for i in range(n):add(zoom(a,z0+(z1-z0)*i/max(n-1,1),cx,cy),f*flick())
def dark(n):
    for _ in range(n):add(black)
# leader: a clock hand going round, no numbers
for i in range(26):
    a=np.full((H,W),.42,np.float32);Y,X=np.mgrid[0:H,0:W];an=(np.arctan2(X-W/2,H/2-Y)/(2*np.pi))%1;t=(i%13)/13;a[an<t]=.30;r=np.hypot(X-W/2,Y-H/2)
    for q in(108,122):a[np.abs(r-q)<1.6]=.08
    a[np.abs(Y-H/2)<1]=.1;a[np.abs(X-W/2)<1]=.1;add(np.dstack([a]*3),flick()*(1 if i%13 else 1.5))
dark(5)
hold(im('hall0'),24);dark(4);hold(im('hall1'),14);dark(3);hold(im('hall2'),14);dark(3);hold(im('hall3'),14);dark(4);hold(im('hall4'),17,1,1.10,.5,.25);dark(6);hold(im('hall5'),18);dark(4)
# the table: the lamp swings; what is in the dark changes
T={(s,j):im(f'table{s}_{j:02d}') for s in range(3) for j in range(19)}
def sw(s,a,b):
    st=1 if b>a else -1
    for j in range(a,b,st):add(T[s,j],1.18*flick())
sw(0,9,18);sw(0,18,0);sw(0,0,9);sw(0,9,18);sw(0,18,0);sw(1,0,18);sw(1,18,0);sw(2,0,18);sw(2,18,0);sw(2,0,10)
for k in range(5):add(T[2,10+k//2],1.18*(1-k/5)**1.5)
dark(7)
# the portrait: a flash, and one more of them is looking at you
n=[20,13,12,11,10,22];z=1.0
for k in range(6):
    a=im(f'port{k}');
    if k:
        for q in(.75,.42,.18):add(zoom(a,z,.5,.45)*(1-q)+q*.9)
    for i in range(n[k]):z+=.0055;add(zoom(a,z,.5,.45),.86*flick())
dark(6)
hold(im('sheet0'),18);dark(4);hold(im('sheet1'),14);dark(4);hold(im('sheet2'),13);dark(4);hold(im('sheet3'),15,1,1.05);dark(8)
for j in range(20):add(im(f'crowd0_{j:02d}'),1.1*flick())
for j in range(19,8,-1):add(im(f'crowd0_{j:02d}'),1.1*flick())
for k in range(4):add(im('crowd0_09'),1.1*(1-(k+1)/4))
dark(5)
for k in range(4):add(im('crowd1_09'),1.1*(k+1)/4)
for j in range(9,20):add(im(f'crowd1_{j:02d}'),1.1*flick())
for j in range(19,-1,-1):add(im(f'crowd1_{j:02d}'),1.1*flick())
dark(8)
for i in range(56):add(im(f'face{i:02d}'),1.05*flick()*min(1,(i+1)/5))
F=im('face55');hold(F,8,1,1.02,.5,.5,1.05)
# the print catches fire
Y,X=np.mgrid[0:H,0:W].astype(np.float32);nz=cv2.resize(R.random((12,26)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*.6+cv2.resize(R.random((40,90)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*.3
for i in range(14):
    t=i/13;d=np.hypot((X-W*.56)/W*2.2,(Y-H*.42)/H)*1.1+nz*.35-t*1.75;hole=np.clip(-d*9,0,1)[...,None];edge=np.exp(-(d*7)**2)[...,None];a=zoom(F,1.02)*1.05;a=a*(1-.8*np.clip(1-d*2.2,0,1)[...,None]);a=a+edge*np.array([.35,.62,1.])*.9;a=a*(1-hole)+hole*.95;add(a,flick())
for k in range(4):add(np.full((H,W,3),.95,np.float32),1-k/4)
dark(4);print(len(out),'frames',len(out)/10,'s')
os.makedirs('/home/claude/v3/site/film',exist_ok=True)
for nme,enc in(('film.mp4',['-c:v','libx264','-profile:v','main','-preset','slow','-crf','24','-g','20','-movflags','+faststart']),('film.webm',['-c:v','libvpx-vp9','-crf','36','-b:v','0','-g','30','-row-mt','1'])):
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','10','-i','-','-vf','format=yuv420p',*enc,'/home/claude/v3/site/film/'+nme],stdin=subprocess.PIPE)
    for a in out:p.stdin.write((np.clip(a,0,1)*255+.5).astype(np.uint8).tobytes())
    p.stdin.close();p.wait();print(nme,os.path.getsize('/home/claude/v3/site/film/'+nme)//1024,'KB')
if 'sheet' in sys.argv:
    S=[out[i] for i in np.linspace(10,len(out)-12,36).astype(int)];cv2.imwrite('/tmp/film.png',(np.vstack([np.hstack([cv2.resize(S[r*6+c],(330,147)) for c in range(6)]) for r in range(6)])*255).astype(np.uint8))
