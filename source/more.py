from shot import *
import numpy as np,math
from PIL import Image,ImageFilter
serve('site',8161);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as p:
    b,pg=page(p,1104,600);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8161/index.html');pg.wait_for_function('window.__mw',timeout=60000,polling=200)
    pg.evaluate("window.__fast=1;__mw.Q.lvl=2;__mw.size();go(1);__mw.begin(__mw.fresh());document.getElementById('hud').style.visibility='hidden'")
    pg.evaluate("Object.assign(__mw.S,{x:0,y:0,z:57,yaw:0,pitch:.1});__mw.cam.fov=34;go(14)");pg.screenshot(path='out/more.png')
    im=Image.open('out/more.png').convert('RGB');im.save('out/more.jpg',quality=93)
    pg.set_viewport_size({'width':700,'height':700});pg.evaluate("__mw.size();__mw.cam.fov=90;__mw.cam.aspect=1")
    F={}
    for n,yw,pt in(('n',0,0),('w',math.pi/2,0),('s',math.pi,0),('e',-math.pi/2,0),('u',0,1.35),('d',0,-1.35)):
        pg.evaluate(f"Object.assign(__mw.S,{{x:9.75,y:6,z:3,yaw:{yw},pitch:{pt}}});go(12)");pg.screenshot(path='out/f.png');F[n]=(np.asarray(Image.open('out/f.png').convert('RGB'),np.float32),yw,pt)
W,H=1536,768
# same lookup the game uses: u=atan(dx,dz)/2pi, v=asin(dy)/pi+.5, picture stored top row first and flipped on load
u=(np.arange(W)+.5)/W;v=1-(np.arange(H)+.5)/H;U,V=np.meshgrid(u,v);az=U*2*np.pi;el=(V-.5)*np.pi
D=np.stack([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)],-1);out=np.zeros((H,W,3),np.float32);best=np.full((H,W),-2.)
for a,yw,pt in F.values():
    f=np.array([-math.sin(yw)*math.cos(pt),math.sin(pt),-math.cos(yw)*math.cos(pt)]);r=np.array([math.cos(yw),0,-math.sin(yw)]);up=np.cross(r,f)
    z=D@f;x=(D@r)/np.maximum(z,1e-3);y=(D@up)/np.maximum(z,1e-3);ok=(z>.3)&(abs(x)<.995)&(abs(y)<.995)&(z>best)
    i=((1-(y+1)/2)*699).clip(0,699).astype(int);j=((x+1)/2*699).clip(0,699).astype(int);out[ok]=a[i[ok],j[ok]];best[ok]=z[ok]
Image.fromarray(out.astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)).save('tex/more.jpg',quality=86)
