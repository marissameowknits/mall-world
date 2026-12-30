import sys;from people import *
ONLY=[a for a in sys.argv[1:] if a.isdigit()];ST=[int(a[1:]) for a in sys.argv[1:] if a[0]=='s'] or [0,1,2,3];import os;Q=int(os.environ.get('Q',48))
BR,BLK,BLN,RED,GRY=(.75,.3),(.95,.2),(.28,.35),(.55,.85),(.10,.1)
def show(P,on):
    for _,_,o in P.parts:o.hide_render=not on
    if getattr(P,'H',None):P.H.hide_render=not on
def seam(c,ry=0,z=-1.6,rough=.95,b=.25):m=mat('bg',c,rough,b,1.1);box(-6,-1,z-.1,6,6,z,m);box(-6,-.06,z,6,0,6,m);return m
def stool(x,z,h=.47):w=mat('w',(.16,.08,.04),.4);cyl((x,h-.04,z),.17,.04,w);[cyl((x+.11*a,0,z+.11*b),.015,h-.04,w,10) for a in(-1,1) for b in(-1,1)]
def begin():clean();small(n=Q)
want=lambda k:not ONLY or str(k) in ONLY
T3=dict(REST)
if want(0):# a family, in front of a painted cloth
    begin();seam((.20,.25,.33),b=.5);A=[Person('jacket',((.06,.07,.10),(.06,.07,.10),(.75,.76,.8),(.03,.02,.02),(.28,.05,.06)),dict(skin=SK['fair'],stub=.18,old=.35),(-.25,0,-.35),.08,{**REST},HAIR['short'],BR,1,sm=.55),Person('dress',((.36,.12,.16),(.30,.10,.14),(.36,.12,.16)),dict(skin=SK['fair'],lip=(.55,.17,.17)),(.27,0,-.32),-.12,{**REST,2:(0,0,.05)},HAIR['wavy'],RED,2,sm=.6),
     Person('hoodie',((.50,.40,.20),(.10,.13,.20),(.5,.4,.2)),dict(skin=SK['fair']),(-.33,0,.20),.15,head(SIT,-.10),HAIR['short'],BR,3,sm=.55),Person('dress',((.14,.24,.36),(.12,.18,.28),(.14,.24,.36)),dict(skin=SK['fair'],lip=(.5,.2,.2)),(.30,0,.22),-.15,head(SIT,.10),HAIR['bob'],BR,4,sm=.6)]
    stool(-.33,.16);stool(.30,.18);look((0,1.42,3.75),(0,1.10,-.1),58);area((-1.7,2.9,2.6),(0,1.2,0),105,1.1,(1,.93,.84));area((2.4,1.9,2.2),(0,1.2,0),26,1.8,(.85,.92,1));area((0,1.2,-1.0),(0,1.4,-1.6),14,.6)
    for s in ST:
        for i,P in enumerate(A):show(P,s in(0,3) or s==1 and i in(1,3))
        for i,(P,b) in enumerate(zip(A,[.08,-.12,.15,-.15])):P.ry=b+(np.pi if s==3 else 0);P.set({**(REST if i<2 else head(SIT,0 if s==3 else [-.1,.1][i-2]))})
        out(f'p0_{s}')
if want(1):# three coats. then only the coats
    begin();seam((.62,.55,.45),b=.06);C=[('coat',((.42,.30,.17),(.75,.7,.6),(.75,.7,.6),(.05,.03,.02),(.2,.12,.06)),dict(skin=SK['dark'],lip=(.34,.09,.10)),'afro',BLK,(-.56,0,-.12),.2),('jacket',((.10,.13,.11),(.13,.12,.11),(.7,.68,.62),(.05,.03,.02),(.35,.22,.08)),dict(skin=SK['light'],stub=.4),'back',BR,(.01,0,-.12),0),('dress',((.45,.40,.32),(.33,.10,.09),(.45,.40,.32),(.05,.03,.02)),dict(skin=SK['fair'],lip=(.52,.12,.13)),'bob',BLN,(.58,0,-.06),-.25)]
    A=[Person(n,c,l,at,ry,{**REST,2:(0,-ry*.6,0)},HAIR[h],hc,i+5,sm=.25) for i,(n,c,l,h,hc,at,ry) in enumerate(C)];look((0,1.15,4.3),(0,1.0,-.1),58);area((-1.8,3.0,2.4),(0,1.1,0),120,1.4,(1,.95,.88));area((2.4,1.6,2.4),(0,1.1,0),40,1.8,(.95,.97,1))
    for s in ST:
        if s==3:
            for i,P in enumerate(A):show(P,i==2)
            A[2].at=np.array([.0,0,.35]);A[2].ry=0;A[2].set({**REST,2:(.10,0,.14)});look((0,1.66,1.12),(0,1.625,.35),50);out('p1_3');continue
        for i,P in enumerate(A):
            show(P,s!=1 or i!=1)
            if s==2:
                P.H.hide_render=True
                for _,_,o in P.parts:
                    if o.data.materials[0].name[:3] in('ski','eye'):o.hide_render=True
        out(f'p1_{s}')
if want(2):# skate night
    begin();seam((.10,.05,.16),rough=.35,b=.05);yc=lambda t:{0:SKIN(),1:mat('t',t,.9,.5,240,cloth=1),2:mat('b',(.08,.12,.22),.9,.5,240,cloth=1),3:mat('s',t,.85,.3,240),4:mat('sh',(.8,.78,.72),.35),5:mat('ac',(.75,.25,.08),.4),6:mat('hr',(.05,.025,.015),.5),7:mat('m',(.6,.6,.62),.25,metal=1),8:mat('lip',(.45,.13,.14),.4),9:mat('pu',(.01,.01,.01),.2),10:mat('sc',(.8,.78,.74),.2),11:mat('ir',(.12,.07,.04),.2)}
    G={**REST,3:(.25,0,.35),4:(-.7,0,0),5:(-.15,0,-.40),6:(-.8,0,0),7:(-.35,0,0),8:(.45,0,0),10:(.18,0,0),11:(.25,0,0)}
    class You(Man):pass
    A=[]
    for i,(x,z,ry,t) in enumerate([(-.42,-.1,.45,(.55,.10,.08)),(.08,-.45,.1,(.10,.38,.36)),(.50,.05,-.35,(.62,.42,.10))]):
        M=yc(t);M[0]=skinmat('skin',img('sk'+str(i),np.ones((8,8,3))*np.array(SK[['fair','brown','light'][i]])));A.append(Man('you',M,(x,0,z),ry,{**G,2:(0,-ry*.8,.06*(i-1))}))
    look((0,1.0,3.9),(0,.95,-.1),58);area((-2,3,1.8),(0,1,0),90,.8,(1,.35,.6));area((2.2,2.6,1.8),(0,1,0),80,.8,(.3,.65,1));area((0,2.2,3),(0,1,0),26,1.2,(1,.92,.85))
    for s in ST:
        for i,P in enumerate(A):
            on=s in(0,3) or s==1 and i==1
            for _,_,o in P.parts:o.hide_render=not on
            if s==2:
                for _,_,o in P.parts:o.hide_render=o.data.materials[0].name[:2] not in('sh','ac','m') or o.data.materials[0].name=='m' and False
            if s==3:
                P.ry=0;P.set({**REST,2:(.05,0,0)})
                for _,_,o in P.parts:
                    if o.data.materials[0].name[:2] in('li','pu','sc','ir'):o.hide_render=True
        out(f'p2_{s}')
if want(3):# the swim center
    begin();tl=bpy.data.materials.new('tile');tl.use_nodes=True;t=tl.node_tree;b=t.nodes['Principled BSDF'];bk=t.nodes.new('ShaderNodeTexBrick');bk.offset=0;bk.inputs['Color1'].default_value=(.62,.78,.76,1);bk.inputs['Color2'].default_value=(.56,.74,.73,1);bk.inputs['Mortar'].default_value=(.35,.45,.44,1);bk.inputs['Scale'].default_value=1;bk.inputs['Mortar Size'].default_value=.006;bk.inputs['Brick Width'].default_value=.12;bk.inputs['Row Height'].default_value=.12;tc=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');t.links.new(tc.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],bk.inputs[0]);t.links.new(bk.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.15
    box(-4,-1,-5.1,4,4,-5,tl);fl=tl.copy();fl.node_tree.nodes['Mapping'].inputs['Rotation'].default_value=(np.pi/2,0,0);box(-4,-.3,-5,4,-.2,4,fl);sd=tl.copy();sd.node_tree.nodes['Mapping'].inputs['Rotation'].default_value=(0,np.pi/2,0);[box(x,-1,-5,x+.1,4,4,sd) for x in(-3.1,3)]
    w=bpy.data.materials.new('wa');w.use_nodes=True;t=w.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.16,.52,.56,1);b.inputs['Roughness'].default_value=.03;b.inputs['Transmission Weight'].default_value=1;b.inputs['IOR'].default_value=1.2;no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=2.6;no.inputs['Detail'].default_value=2;bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.6;bp.inputs['Distance'].default_value=.09;tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],no.inputs[0]);t.links.new(no.outputs[0],bp.inputs['Height']);t.links.new(bp.outputs[0],b.inputs['Normal']);obj('w',[(-3,.86,-5),(3,.86,-5),(3,.86,3.4),(-3,.86,3.4)],[(0,3,2,1)],w)
    sw=lambda c:(c,c,c);A=[Person('mann1',((.7,.16,.12),(.7,.16,.12),(.7,.16,.12)),dict(skin=SK['tan'],lip=(.5,.18,.16)),(-.52,-.2,-.6),.2,{**REST,5:(-2.5,0,-.3),6:(-.3,0,0)},HAIR['long'],BLK,11,sm=.7),Person('hoodie',((.75,.72,.62),(.1,.2,.4),(.7,.7,.6)),dict(skin=SK['fair'],stub=.2),(.05,-.2,-1.3),0,REST,HAIR['short'],BLN,12,sm=.6),Person('mann1',((.10,.30,.45),(.10,.30,.45),(.1,.3,.45)),dict(skin=SK['fair'],lip=(.55,.2,.2)),(.62,-.2,-.5),-.25,REST,HAIR['bob'],RED,13,sm=.7)]
    look((0,1.75,2.9),(0,1.12,-1.2),44);area((0,3.9,-1),(0,0,-1.2),330,3,(.95,1,.98));area((-1.5,2.4,2.6),(0,1.2,-1),40,1,(1,.95,.9))
    for s in ST:
        for i,P in enumerate(A):show(P,s==0 or s==1 and i==1)
        if s==3:P=A[0];show(P,1);P.at=np.array([.12,-.78,-3.4]);P.ry=0;P.set({**REST,2:(.03,0,0)})
        out(f'p3_{s}')
if want(4):# the film
    begin();wh=mat('wh',(.78,.79,.79),.7,.03,200);cr=mat('cr',(.62,.64,.64),.35);box(-1.15,-.1,-26,1.15,0,6,cr);box(-1.25,0,-26,-1.15,2.5,6,wh);box(1.15,0,-26,1.25,2.5,6,wh);box(-1.15,2.42,-26,1.15,2.5,6,wh);dk=mat('dk',(.01,.01,.012),.9);box(-.55,0,-26.1,.55,2.1,-25.9,dk)
    for k in range(10):o=box(-.42,2.405,1.4-k*2.7,.42,2.415,2.6-k*2.7,emit('e',(1,1,1),5.2));area((0,2.38,2-k*2.7),(0,0,2-k*2.7),24,.8,(1,1,1),1.1)
    P=Person('mann1',((.42,.03,.04),(.42,.03,.04),(.4,.03,.03),(.02,.02,.02)),dict(skin=(.62,.52,.46),lip=(.36,.14,.14),blush=0),(0,0,-20),0,{**REST,2:(.06,0,0)},HAIR['long'],BLK,21,also=[('eye-left-opened-up',.9),('eye-right-opened-up',.9)])
    for s in ST:
        z=[-21,-9.5,-2.6,1.55][s];P.at=np.array([0,0,z]);P.set({**REST,2:([.05,.05,.12,.02][s],0,[0,0,.1,.0][s])});look((0,1.5,3.6) if s<3 else (0,1.66,2.36),(0,1.2,-6) if s<3 else (0,1.63,1.5),44 if s<3 else 52);out(f'p4_{s}')
if want(5):# one hour photo
    begin();bg=seam((.30,.42,.50),b=.5);mk=lambda sm,al,sd:Person('dress',((.55,.36,.12),(.2,.1,.1),(.55,.36,.12)),dict(skin=SK['light'],lip=(.55,.15,.17)),(0,0,0),.12,{**REST,2:(0,-.05,.05)},HAIR['wavy'],BR,31,sm=sm,also=al);A=[mk(.9,(),0),mk(-.35,(),0),None,mk(1.75,[('eye-left-opened-up',1.3),('eye-right-opened-up',1.3)],0)]
    look((0,1.655,1.42),(0,1.615,0),62);area((-1.2,2.4,1.7),(0,1.6,0),52,.8,(1,.95,.88));area((1.7,1.6,1.5),(0,1.6,0),16,1.2,(.85,.93,1));area((0,1.3,-1.1),(0,1.6,-1.6),14,.4)
    for s in ST:
        for i,P in enumerate(A):
            if P:show(P,i==s)
        out(f'p5_{s}')
if want(6):# employee of the month
    begin();seam((.42,.38,.32),b=.12);cl=((.05,.08,.18),(.05,.05,.08),(.78,.78,.8),(.03,.02,.02),(.45,.08,.06));A=[Person('jacket',cl,dict(skin=SK['light'],stub=.2),(0,0,0),-.15,{**REST,2:(0,.12,0)},HAIR['short'],BLK,41,sm=.7),Person('dress',((.05,.08,.18),(.05,.05,.08),(.7,.7,.75)),dict(skin=SK['brown'],lip=(.42,.13,.13)),(0,0,0),.1,{**REST,2:(0,-.1,.03)},HAIR['curly'],BLK,42,sm=.6),None,Man('jacket',clothes(*cl),(0,0,0),0,{**REST,2:(.03,0,0)})]
    for s in ST:
        for i,P in enumerate(A):
            if P:show(P,i==s)
        y=1.72 if s!=1 else 1.62;look((0,y+.03,1.6),(0,y-.03,0),62);L=[area((-1.1,2.6,1.6),(0,1.65,0),50,.7,(1,.95,.88)),area((1.7,1.7,1.4),(0,1.6,0),15,1.2,(.9,.95,1))] if s==ST[0] else 0;out(f'p6_{s}')
