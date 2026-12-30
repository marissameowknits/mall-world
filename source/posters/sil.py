"""the shapes on the papered-over store windows: real mannequin outlines, blurred by how far they stand behind the paper"""
import json,base64,numpy as np,sys,os,cv2,pickle
os.chdir('/home/claude/v3');sys.path.insert(0,'.')
PK='/home/claude/sil/s.pkl'
if not os.path.exists(PK):
    from shot import *
    serve('site',8152);js=open('node_modules/three/build/three.min.js').read()
    with sync_playwright() as p:
        b,pg=page(p,300,200);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
        pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=16)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
        pg.goto('http://127.0.0.1:8152/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
        pg.evaluate("__mw.ren.render=()=>{};window.__fast=1;go(1);__mw.begin(__mw.fresh())")
        r=pg.evaluate("""()=>{const m=__mw,o={};const G=m.cr.NP-2;const b64=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
          for(const b of[0,1,2,3,4,5]){const q=m.mann.find(q=>q.b==b&&q.kd!=4);if(!q)continue;for(const k of[0,3,7,8,6,G,G+1]){const mi=q.mi;q.mi=0;m.pose(q,k);const g=q.m.geometry;o[b+'_'+(k==G?'G':k==G+1?'F':k)]={p:b64(new Float32Array(g.attributes.position.array)),i:b64(new Uint32Array(g.index.array)),id:b64(new Float32Array(g.attributes.pid.array))};q.mi=mi}}return o}""");b.close()
    D=lambda s,t:np.frombuffer(base64.b64decode(s),t)
    pickle.dump({k:(D(v['p'],'<f4').reshape(-1,3),D(v['i'],'<u4').reshape(-1,3),D(v['id'],'<f4')) for k,v in r.items()},open(PK,'wb'));print(len(r))
S=pickle.load(open(PK,'rb'));W,H=288,448;PW,PH=2.13,3.42;K=3
def shape(img,n,x,sc=1,r=0,y0=-.3,flip=1):
    """x: metres from the middle of the pane. y0: height of the floor at the bottom of the paper"""
    P,I,id=S[n];keep=np.array([id[t[0]]!=6 for t in I]);I=I[keep];c,s=np.cos(r),np.sin(r);X=(P[:,0]*c+P[:,2]*s)*flip*sc+x;Y=P[:,1]*sc+y0
    q=np.stack([(X/PW+.5)*W*K,(1-Y/PH)*H*K],1);cv2.fillPoly(img,[],0) if False else None
    for t in I:cv2.fillConvexPoly(img,np.round(q[t]*16).astype(np.int32),1.0,cv2.LINE_AA,4)
def paper(seed):
    rs=np.random.RandomState(seed);a=np.ones((H*K,W*K),np.float32)
    n=cv2.resize(rs.rand(H//2,W//2).astype(np.float32),(W*K,H*K),interpolation=cv2.INTER_CUBIC);n2=cv2.resize(rs.rand(9,6).astype(np.float32),(W*K,H*K),interpolation=cv2.INTER_CUBIC);a*=.93+.07*n;a*=.90+.16*n2
    # creases, a seam, tape
    for _ in range(9):
        p=(rs.rand(2)*[W*K,H*K]).astype(int);d=(rs.randn(2)*[60,160]).astype(int);l=np.zeros_like(a);cv2.line(l,tuple(int(v) for v in p),tuple(int(v) for v in p+d),1,3,cv2.LINE_AA);l=cv2.GaussianBlur(l,(0,0),3);a*=1-.22*l;a*=1+.16*np.roll(l,4,1)
    sx=int((.32+.36*rs.rand())*W*K);a[:,sx:sx+26]*=.80
    for _ in range(3):
        x,y=int(rs.rand()*(W-60)*K),int(rs.rand()*(H-20)*K);a[y:y+34,x:x+150]*=.86
    return a
def light(cx,cy,s):
    yy,xx=np.mgrid[0:H*K,0:W*K];d=((xx/(W*K)-cx)*PW)**2+((yy/(H*K)-cy)*PH)**2;return .34+.66*np.exp(-d/(2*s*s))
def cell(seed,L,li=(.5,.35,1.15)):
    m=np.zeros((H*K,W*K),np.float32)
    for blur,op,figs in L:
        g=np.zeros_like(m)
        for f in figs:shape(g,*f)
        g=cv2.GaussianBlur(np.clip(g,0,1),(0,0),blur*K);m=1-(1-m)*(1-g*op)
    v=light(*li)*paper(seed)*(1-m*.96)
    c=np.stack([v*1.0,v**1.12*.80,v**1.35*.50],2);return cv2.resize(c,(W,H),interpolation=cv2.INTER_AREA)
C=[cell(1,[]),
 cell(2,[(9,.62,[('5_0',.25,.86)])],(.55,.32,1.0)),
 cell(3,[(4.2,.84,[('3_7',-.1,.97)])]),
 cell(4,[(1.6,.93,[('2_G',.08,1.02)])]),
 cell(5,[(3.0,.9,[('0_8',.0,1.0)])],(.5,.3,1.1)),
 cell(6,[(10,.55,[('1_0',-.62,.84)]),(7,.66,[('4_0',.1,.9)]),(9,.58,[('5_3',.72,.85)])]),
 cell(7,[(1.1,.95,[('0_F',.02,1.0)])]),
 cell(8,[(2.2,.9,[('1_G',-.35,1.0)]),(5,.8,[('4_7',.55,.95)])])]
A=np.hstack(C);A=(np.clip(A,0,1)**(1/1.6)*255).astype(np.uint8);cv2.imwrite('tex/sil.jpg',A[...,::-1],[1,88]);os.makedirs('site/tex',exist_ok=True);cv2.imwrite('site/tex/sil.jpg',A[...,::-1],[1,88]);cv2.imwrite('/tmp/z.png',A[...,::-1]);print(A.shape,os.path.getsize('tex/sil.jpg')//1024,'KB')
