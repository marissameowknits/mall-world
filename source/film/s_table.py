from stage import *
clean();T='test' in sys.argv
wl=mat('w',(.34,.33,.30),.9,.4,14);fl=mat('f',(.2,.18,.16),.5,.2,20);wd=mat('wd',(.22,.13,.08),.35,.3,8);wh=mat('wh',(.8,.79,.75),.2);mt=mat('mt',(.5,.5,.5),.25,metal=1);cl=mat('cl',(.75,.73,.68),.9,.35,200,cloth=1)
box(-6,-.1,-6,6,0,4,fl);box(-6,0,-5.2,6,4,-5,wl);box(-5.2,0,-6,-5,4,4,wl);box(5,0,-6,5.2,4,4,wl)
# a table laid for people who never eat
box(-.62,.70,-2.9,.62,.745,.35,wd);box(-.60,.745,-2.88,.60,.749,.33,cl)
for x in(-.55,.55):
    for z in(-2.8,.25):box(x-.03,0,z-.03,x+.03,.7,z+.03,wd)
P=[(-.98,-.55,math.pi/2),(-.98,-1.75,math.pi/2),(.98,-.55,-math.pi/2),(.98,-1.75,-math.pi/2),(0,-3.32,0)]
for x,z,r in P:
    px,pz=x+math.sin(r)*.64,z+math.cos(r)*.64;cyl((px,.749,pz),.09,.012,wh,40,.135);cyl((px+math.cos(r)*.2,.749,pz-math.sin(r)*.2),.03,.09,wh,24,.036)
    for q,y0 in((-1,.46),(1,.46)):pass
    cx,cz=x-math.sin(r)*.03,z-math.cos(r)*.03;box(cx-.22,.43,cz-.22,cx+.22,.46,cz+.22,wd);bx,bz=x-math.sin(r)*.24,z-math.cos(r)*.24;box(bx-(.02 if abs(math.sin(r))>.5 else .22),.46,bz-(.22 if abs(math.sin(r))>.5 else .02),bx+(.02 if abs(math.sin(r))>.5 else .22),.98,bz+(.22 if abs(math.sin(r))>.5 else .02),wd)
G=[('hoodie',clothes((.10,.10,.11),(.05,.06,.09),(.1,.1,.11))),('dress',clothes((.5,.44,.36),(.12,.05,.05),(.5,.44,.36))),('dress',clothes((.22,.25,.27),(.07,.07,.08),(.22,.25,.27))),('hoodie',clothes((.34,.31,.27),(.06,.07,.1),(.34,.31,.27))),('mann0',{0:SKIN(2)})]
D={**SIT,1:(.24,0,0),2:(.5,0,0),3:(-.72,0,.1),4:(-.72,-.2,0),5:(-.72,0,-.1),6:(-.72,.2,0)};M=[]
for (n,m),(x,z,r) in zip(G,P):M.append(Man(n,m,(x,-.02,z),r,D))
E=(.34,1.42,1.55);look(E,(-.02,1.06,-1.6),27)
L=spot((0,2,0),(0,0,0),520,2.35,.45,.05,(1,.9,.76));bu=emit('bu',(1,.92,.8),14);sh=mat('sh2',(.05,.09,.07),.3);bpy.ops.mesh.primitive_uv_sphere_add(radius=.034,location=(0,0,0));B=bpy.context.object;B.data.materials.append(bu);S=cyl((0,0,0),.19,.13,sh,40,.035);S.data.flip_normals();wr=cyl((0,.13,0),.005,2.2,sh,8)
area((0,2.6,3.5),(0,1,-1),10,2.5,(.7,.85,1))
def lamp(a):
    p=np.array([0,3.02,-1.25]);d=np.array([math.sin(a),-math.cos(a),0]);q=p+d*1.35;R=Matrix.Rotation(a,4,'Z')
    for o,k in((B,0),(S,0),(wr,0)):o.matrix_world=Matrix.Translation(Vector(q))@R
    aim(L,tuple(q-d*.02),tuple(q+d));bpy.context.view_layer.update()
cam=np.array(E)
def face(m):
    h=np.array([m.at[0],1.2,m.at[2]]);a=math.atan2(cam[0]-h[0],cam[2]-h[2])-m.ry;a=math.atan2(math.sin(a),math.cos(a));a=max(-1.45,min(1.45,a));q=dict(SIT);q[3],q[4],q[5],q[6]=D[3],D[4],D[5],D[6];q[1]=(.05,a*.3,0);q[2]=(-.02,a*.76,0);m.set(q)
for s in range(3):
    if s==1:face(M[3])
    if s==2:[face(m) for m in M]
    for j in ([4] if T else range(-9,10)):lamp(.62*math.sin(j/9*math.pi/2));shot(f'table{s}_{j+9:02d}',16)
