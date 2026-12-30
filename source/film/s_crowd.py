from stage import *
clean();T='test' in sys.argv
fl=mat('f',(.25,.25,.24),.35,.15,12);box(-12,-.1,-20,12,0,4,fl)
M={0:SKIN(),6:mat('st',(.3,.3,.3),.3,metal=1),7:mat('m7',(.6,.58,.5),.3,metal=1)};R=np.random.default_rng(5);src=[]
for k,p in enumerate([{},{2:(.12,0,0)},{2:(0,0,.22),1:(0,0,.03)}]):src.append(Man('mann0',M,(0,0,0),0,p,stand=True))
obs=[]
for r in range(9):
    for i in range(-5,6):
        x=i*1.02+(r%2)*.5+R.uniform(-.1,.1);z=-2.6-r*1.25+R.uniform(-.12,.12);k=int(R.integers(3))
        for V,w,o in src[k].parts:
            q=bpy.data.objects.new('i',o.data);bpy.context.scene.collection.objects.link(q);obs.append((q,x,z,R.uniform(-.05,.05)))
for s in src:
    for V,w,o in s.parts:o.hide_render=True
def turn(a):
    for q,x,z,j in obs:q.matrix_world=Matrix.Translation((x,0,z))@Matrix.Rotation(a(x,z)+j,4,'Y')
E=(0,1.62,.9);look(E,(0,1.42,-6),30);L=spot((.3,1.75,1.2),(0,1.3,-6),1700,.44,.75,.03,(1,.95,.86));area((0,6,-8),(0,0,-8),30,8,(.6,.7,1))
back=lambda x,z:math.pi;me=lambda x,z:math.atan2(E[0]-x,E[2]-z)
for s,f in((0,back),(1,me)):
    turn(f)
    for j in ([9] if T else range(20)):
        t=j/19;a=(-.62+1.24*t)*(1 if s==0 else -1);aim(L,(.3,1.75,1.2),(math.sin(a)*6,1.25,1.2-math.cos(a)*6));shot(f'crowd{s}_{j:02d}',14)
