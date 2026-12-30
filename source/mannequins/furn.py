"""sofa cushions, arms and throw pillows, with piping, dents and creases. adds to garm.js"""
import json
from hang import *
def grid(w,h,d,st=.0075):
    X=np.arange(-w,w+st,st);Y=np.arange(-h,h+st,st);Z=np.arange(-d,d+st,st);return (X,Y,Z,st)+tuple(np.meshgrid(X,Y,Z,indexing='ij'))
def mesh_(d,X,Y,Z,st):
    v,f,_,_=marching_cubes(np.pad(gaussian_filter(d.astype(np.float32),.6),1,constant_values=.1),0,spacing=(st,)*3);v=v-st+[X[0],Y[0],Z[0]];v,f,_=out(v,f,0);return biggest(v,f)
def rb(x,y,z,w,h,d,r):q=[np.maximum(np.abs(a)-b+r,0) for a,b in((x,w),(y,h),(z,d))];return np.sqrt(sum(a*a for a in q))-r
def rr2(a,b,w,h,r):q=[np.maximum(np.abs(p)-c+r,0) for p,c in((a,w),(b,h))];return np.hypot(*q)-r+np.minimum(np.maximum(np.abs(a)-w+r,np.abs(b)-h+r)-r,0)*0
def run():
    G=json.loads(open('/home/claude/v3/garm.js').read()[7:-1])
    def put(n,d,g,t):v,f=mesh_(d,*g[:4]);l=light(v,f,t);G[n]=pack([(l[0],l[1],0,(v,f))],v,f);P=np.array(G[n]['p']).reshape(-1,3);print(n,len(P),len(G[n]['i'])//3,P.min(0).round(3),P.max(0).round(3))
    # seat cushion
    g=grid(.32,.14,.40);x,y,z=g[4:];w,h,d=.28,.088,.35;b=1-np.clip((x/w)**2,0,1);c=1-np.clip((z/d)**2,0,1);crown=.024*b**.6*c**.6-.016*np.exp(-((x/.13)**2+((z-.03)/.16)**2));Yy=np.where(y>0,y-crown,y);D=rb(x,Yy,z,w,h,d,.045)
    e=np.minimum(np.abs(x)-w,0)*0;edge=np.abs(np.hypot(np.maximum(np.abs(x)-w+.045,0),np.maximum(np.abs(z)-d+.045,0))-.045)+(np.minimum(np.maximum(np.abs(x)-w+.045,np.abs(z)-d+.045),0)<0)*np.minimum(np.abs(np.abs(x)-w),np.abs(np.abs(z)-d))*((np.abs(x)<w-.045)|(np.abs(z)<d-.045))
    for s in(1,-1):D=smin(D,np.hypot(edge,y-s*(h-.018)-(crown*0))-.0085,.004)
    D+=.003*np.sin(np.arctan2(z,x)*11+y*20)*np.clip(np.hypot(x/w,z/d)-.45,0,1)*(np.abs(y)<h);put('seat',D,g,360)
    # back cushion: slumped, with a crease across it
    g=grid(.32,.33,.17);x,y,z=g[4:];w,h,d=.28,.255,.105;b=1-np.clip((x/w)**2,0,1);c=1-np.clip((y/h)**2,0,1);cr=.045*b**.5*c**.5*(1-.25*y/h);D=rb(x,y,np.sign(z)*np.maximum(np.abs(z)-cr,0),w-.012*np.clip(y/h,0,1),h-.018*(x/w)**2*(y>0),d*.72,.05);D+=.010*np.exp(-((y+.06+.03*np.cos(x*7))/.018)**2)*(z>0)*b**.5+.004*np.sin(x*26+y*14)*np.clip(-y/h,0,1)*(z>0)+.003*np.sin(x*17-y*31)*(z>0)
    ed=np.abs(rr2(x,y,w-.012*np.clip(y/h,0,1),h-.018*(x/w)**2*(y>0),.05));D=smin(D,np.hypot(ed,z-.058)-.0085,.004);put('back',D,g,340)
    # rolled arm, its middle at .38 above the floor
    g=grid(.17,.34,.50);x,y,z=g[4:];yy=y+.38;cyl=np.hypot(x-.012,yy-.545)-.105;pan=rb(x,yy-.33,z*0,.082,.24,1,.02);D=smin(cyl,pan,.05);D=np.maximum(D,np.abs(z)-.455);D=np.maximum(D,D+.0);D+=.003*np.sin(z*23+yy*9)*(np.abs(z)<.43)*np.exp(-((yy-.44)/.07)**2);fr=np.hypot(np.abs(smin(np.hypot(x-.012,yy-.545)-.098,rb(x,yy-.33,z*0,.075,.24,1,.02),.05)),np.abs(z)-.452)-.0085;D=smin(D,fr,.004);put('arm',D,g,420)
    # throw pillow with pointed corners
    g=grid(.24,.24,.11);x,y,z=g[4:];u,v=np.abs(x)/.205,np.abs(y)/.205;sh=np.maximum(np.abs(x)-.205+.022*(1-v**2),np.abs(y)-.205+.022*(1-u**2));T=.082*np.clip(1-u**2.4,0,1)**.62*np.clip(1-v**2.4,0,1)**.62+.006;D=np.maximum(np.abs(z)-T,sh)*.7;D+=.0035*np.sin(np.arctan2(y,x)*9+1)*np.clip(np.hypot(u,v)-.3,0,1)+.006*np.exp(-(x/.012)**2)*np.clip(y/.2,0,1)*(z>0);D=smin(D,np.hypot(sh,z)-.0055,.003);put('pillow',D,g,230)
    open('/home/claude/v3/garm.js','w').write('var GD='+json.dumps(G,separators=(',',':'))+';')
    from rend import clean,mat,shoot
run()
