from stage import *
clean();T='test' in sys.argv;bpy.context.scene.render.resolution_x=1080;bpy.context.scene.render.resolution_y=480
fl=mat('f',(.28,.22,.17),.6,.2,12)
# a painted studio backdrop, rolled out under their feet
n=60;V=[];ys=[];
for i in range(n+1):
    t=i/n;ang=t*math.pi/2
    if t<.4:y,z=0,2.5-t/.4*3.6
    elif t<.6:a=(t-.4)/.2*math.pi/2;y,z=.6-.6*math.cos(a),-1.1-.6*math.sin(a)
    else:y,z=.6+(t-.6)/.4*3.2,-1.7
    for k in range(41):V.append((-4+8*k/40,y,z+.012*math.sin(k*1.3+t*9)*(t>.6)))
F=[(i*41+k,i*41+k+1,(i+1)*41+k+1,(i+1)*41+k) for i in range(n) for k in range(40)];obj('bd',V,F,mat('bd',(.36,.33,.29),.95,.2,2.2))
wd=mat('wd',(.2,.11,.06),.3,.3,8);box(-.27,.42,-.2,.27,.47,.28,wd);box(-.27,.47,-.24,.27,1.12,-.2,wd)
for x in(-.24,.24):
    for z in(-.2,.24):box(x-.025,0,z-.025,x+.025,.42,z+.025,wd)
G=[('dress',clothes((.62,.58,.5),(.16,.13,.12),(.62,.58,.5)),(-.86,-.42,.22),{3:(.05,0,.0),4:(-.35,0,0)}),('hoodie',clothes((.05,.055,.07),(.05,.05,.055),(.05,.055,.07)),(.1,-.62,-.02),{3:(-.05,0,0),5:(-.1,0,0)}),('mann0',{0:SKIN(2)},(0,.02,0),{**SIT}),('coat',clothes((.30,.24,.18),(.09,.09,.1),(.5,.5,.5)),(.92,-.38,-.24),{4:(-.3,0,0),6:(-.3,0,0)}),('mann1',clothes((.10,.05,.055),(.1,.05,.055),(.8,.8,.8)),(-1.62,-.1,.42),{})]
E=(0,1.38,5.4);look(E,(-.30,1.17,-.2),50);area((-2.4,3.0,3.2),(0,1.2,0),260,1.1);area((3.2,1.8,3.4),(0,1.1,0),40,2.2);area((0,3.2,-1.2),(0,1.6,0),30,.7)
M=[(Man(n,m,(x,0,z),r,p),p) for n,m,(x,z,r),p in G]
def set_(i,on):
    m,p=M[i]
    if on:
        a=math.atan2(E[0]-m.at[0],E[2]-m.at[2])-m.ry;q=head(p,a,.0)
        if i==1:q=head(p,a,.02,.34)
    else:q=head(p,-.95-(m.ry),-.06)
    m.set(q)
o=[4,0,3,1,2]
for i in range(5):set_(i,0)
shot('port0',20)
for k,i in enumerate(o):
    set_(i,1)
    if not T or k==4:shot(f'port{k+1}',20)
