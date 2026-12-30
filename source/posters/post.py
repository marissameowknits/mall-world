# text, print look, and the atlas: 8 posters across, 4 states down
import os,sys,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FD='/mnt/skills/examples/canvas-design/canvas-fonts/';W,H,SS=320,480,3
def F(n,s):return ImageFont.truetype(FD+n+'.ttf',int(s*SS))
def txt(d,x,y,t,f,c,sp=0,an='m'):
    """centred at x, top at y, letter spacing sp"""
    wd=sum(d.textlength(ch,font=f)+sp*SS for ch in t)-sp*SS if sp else d.textlength(t,font=f)
    X=x*SS-(wd/2 if an=='m' else 0)
    if not sp:d.text((X,y*SS),t,font=f,fill=c);return
    for ch in t:d.text((X,y*SS),ch,font=f,fill=c);X+=d.textlength(ch,font=f)+sp*SS
def t0(d):txt(d,160,16,'Family Portraits',F('Lora-Italic',34),(246,240,226));txt(d,160,446,'KEEPSAKE STUDIO   LOWER LEVEL',F('Outfit-Regular',11),(226,226,222),1.6)
def t1(d):txt(d,160,14,'HOLLIS & GRANT',F('Italiana-Regular',21),(58,46,36),3);txt(d,160,424,'New Coats',F('InstrumentSerif-Regular',40),(58,40,30))
def t2(d):txt(d,160,0,'SKATE NIGHT',F('BigShoulders-Bold',46),(255,206,92),1);txt(d,160,452,'EVERY FRIDAY  6 TO 10',F('Outfit-Bold',14),(250,232,214),2)
def t3(d):txt(d,160,14,'Swim Center',F('Outfit-Bold',40),(12,84,98));txt(d,160,446,'OPEN SWIM ALL YEAR',F('Outfit-Bold',14),(240,252,250),2)
def t4(d):txt(d,160,376,'THE LONG',F('BigShoulders-Bold',40),(20,18,18),5);txt(d,160,416,'HALLWAY',F('BigShoulders-Bold',40),(20,18,18),6)
def t5(d):txt(d,160,12,'One Hour Photo',F('YoungSerif-Regular',34),(255,250,236));txt(d,160,54,'WE KEEP THE NEGATIVES',F('Outfit-Regular',12),(236,240,240),2)
def t6(d):
    txt(d,160,16,'EMPLOYEE',F('LibreBaskerville-Regular',31),(238,214,150),2);txt(d,160,56,'OF THE MONTH',F('LibreBaskerville-Regular',18),(238,214,150),4)
    d.rounded_rectangle([70*SS,432*SS,250*SS,462*SS],4*SS,fill=(196,160,88));txt(d,160,439,'DECEMBER',F('Outfit-Bold',14),(40,30,16),4)
def t7(d):txt(d,160,18,'FOR YOUR SAFETY',F('Outfit-Bold',27),(20,20,20),.5);txt(d,160,392,'This area is monitored',F('Outfit-Regular',18),(30,30,30));txt(d,160,416,'24 hours a day.',F('Outfit-Regular',18),(30,30,30));txt(d,160,448,'MALL SECURITY',F('Outfit-Bold',13),(30,30,30),3)
T=[t0,t1,t2,t3,t4,t5,t6,t7];rs=np.random.RandomState(3)
def cam(s):
    f=f'cctv/{s}.png';c=Image.new('RGB',(W*SS,H*SS),(238,196,52));d=ImageDraw.Draw(c);d.rectangle([14*SS,62*SS,306*SS,380*SS],fill=(12,12,12))
    if os.path.exists(f):
        a=cv2.imread(f)[...,:3].astype(np.float32).mean(2);h,w=a.shape;k=int(h*280/306);a=a[:,(w-k)//2:(w+k)//2];a=cv2.resize(a,(280,306),interpolation=cv2.INTER_AREA)
        a=cv2.GaussianBlur(a,(0,0),.7);a=(np.clip(a/255,0,1)**.9)*255;a=np.clip(a*1.35,0,255);a+=np.random.RandomState(s).randn(*a.shape)*9;a[::3]*=.84;yy,xx=np.mgrid[-1:1:306j,-1:1:280j];a*=1-.42*np.clip(xx**2+yy**2-.35,0,2)
        i=Image.fromarray(np.stack([a*.93,a,a*.95],2).clip(0,255).astype(np.uint8)).resize((280*SS,306*SS),Image.BILINEAR);c.paste(i,(20*SS,68*SS))
    f=F('RedHatMono-Bold',15);d.text((28*SS,72*SS),'CAM 07',font=f,fill=(240,244,240));d.text((28*SS,350*SS),['12-30  21:14:06','12-30  21:14:52','12-30  21:15:31','12-30  21:15:32'][s],font=f,fill=(240,244,240));return c
def one(k,s):
    c=cam(s) if k==7 else Image.open(f'f/p{k}_{s}.png').convert('RGB').resize((W*SS,H*SS),Image.LANCZOS)
    if k==2 and s==2:# two drawstrings with nobody in them
        q=np.asarray(c).copy();y0,y1,x0,x1=[int(v) for v in(.22*H*SS,.40*H*SS,.20*W*SS,.36*W*SS)];g=q[y0:y1,x0:x1];m=(g.mean(2)>cv2.GaussianBlur(g.mean(2).astype(np.float32),(0,0),25)+8).astype(np.uint8);q[y0:y1,x0:x1]=cv2.inpaint(g,cv2.dilate(m,np.ones((15,15))),9,cv2.INPAINT_TELEA);c=Image.fromarray(q)
    t=Image.new('RGBA',c.size,(0,0,0,0));T[k](ImageDraw.Draw(t))
    if k in(0,2,5,6):sh=t.getchannel('A').filter(ImageFilter.GaussianBlur(3*SS));c.paste((14,14,24),(0,0),sh.point(lambda v:int(v*.45)))
    if k==1 or k==4:sh=t.getchannel('A').filter(ImageFilter.GaussianBlur(5*SS));c.paste((236,230,220),(0,0),sh.point(lambda v:min(255,int(v*.8))) if s==3 else sh.point(lambda v:0))
    c.paste(t,(0,0),t);a=np.asarray(c.resize((W,H),Image.LANCZOS)).astype(np.float32)/255
    # ink on paper: blacks lifted a little, a little sun in it, fine grain
    a=a*.93+.035;a=a*np.array([1.0,.985,.95]);a+=rs.randn(H,W,1)*.012
    if k!=7:# white edge of the sheet
        m=5;b=np.full_like(a,.90);b[...,2]*=.95;b[m:-m,m:-m]=a[m:-m,m:-m];a=b
    return (a.clip(0,1)*255).astype(np.uint8)
if __name__=='__main__':
    A=np.zeros((H*4,W*8,3),np.uint8)
    for k in range(8):
        for s in range(4):
            if k==7 or os.path.exists(f'f/p{k}_{s}.png'):A[s*H:(s+1)*H,k*W:(k+1)*W]=one(k,s)
    im=Image.fromarray(A)
    for f in('/home/claude/v3/tex/pics.jpg','/home/claude/v3/site/tex/pics.jpg'):im.save(f,quality=84)
    im.resize((1280,960),Image.LANCZOS).save('/tmp/z.png');print(os.path.getsize('/home/claude/v3/tex/pics.jpg')//1024,'KB')
