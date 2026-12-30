from stage import *
import body
from lib import Body,tri
T='test' in sys.argv;os.chdir('/home/claude/mann3');X=['eye-left-closure','eye-right-closure'];Y=['mouth-corner-puller'];Zz=['eyebrows-left-down','eyebrows-right-down']
def V(mix):
    VA,v,F,G,w,J=body.make('f',body.FEM+mix,1.79);return v,F,G,J
v0,F,G,J=V([]);vc=V([(n,1.0) for n in X])[0];vs=V([(n,1.0) for n in Y])[0];vb=V([(n,1.) for n in Zz])[0]
F=np.array(F);G=np.array(G);B=tri(F[G=='body']);Ey=tri(F[(G=='helper-l-eye')|(G=='helper-r-eye')]);clean()
import stage;stage.CK=.55;m=mat('skin',(.80,.77,.71),.3,.22,70,0,13);ey=mat('ey',(.84,.83,.80),.08);c=v0[B].mean(1);B=B[c[:,1]>1.30]
o=obj('b',v0,B,m);e=obj('e',v0,Ey,ey);s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=2
s2=e.modifiers.new('s','SUBSURF');s2.levels=s2.render_levels=2
box(-3,0,-2.2,3,4,-2,mat('bk',(.05,.05,.052),1))
h=np.array([0,1.655,.09]);area((-.75,2.05,.95),tuple(h),13,.28);area((.9,1.3,.6),tuple(h),1.6,.5);area((.2,2.3,-.6),tuple(h),9,.3)
sm=lambda t:(lambda q:q*q*(3-2*q))(min(1,max(0,t)))
def st(cl,smi,br,z,r):
    P=v0+(vc-v0)*cl+(vs-v0)*smi+(vb-v0)*br;o.data.vertices.foreach_set('co',P.astype(np.float32).ravel());o.data.update();look((.0,1.655,.09+z),(0,1.652,.09),62,r)
if T:
    st(1,0,0,.62,0);shot('faceA',16);st(0,0,0,.6,0);shot('faceB',16);st(0,1.5,.8,.55,.05);shot('faceC',16);sys.exit()
for i in range(56):
    st(1-sm((i-8)/12),1.45*sm((i-30)/22),.9*sm((i-26)/20),.64-.10*i/55,.07*sm((i-20)/36));shot(f'face{i:02d}',14)
