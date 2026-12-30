"""a small film studio: the mall's own mannequins, posed and lit in Blender"""
import bpy,sys,numpy as np,math,os
from mathutils import Vector,Matrix
O='/home/claude/mann3/o/';PAR=[-1,0,1,1,3,1,5,0,7,8,0,10,11];PIV=['hips','chest','neck','sL','eL','sR','eR','hL','kL','aL','hR','kR','aR'];W,H=720,320;CK=1.
sys.path.insert(0,'/home/claude/mann3')
def clean():
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=28;sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE';sc.cycles.max_bounces=5;sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='AgX';sc.render.image_settings.file_format='PNG';sc.render.use_persistent_data=True
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;return sc
def mat(n,c,r=.6,bump=0,sc_=60,metal=0,crack=0,cloth=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;b=t.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal
    if cloth:b.inputs['Sheen Weight'].default_value=.4
    if bump or crack:
        no=t.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=sc_;no.inputs['Detail'].default_value=8;bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.004;tc=t.nodes.new('ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],no.inputs['Vector']);t.links.new(no.outputs['Fac'],bp.inputs['Height']);t.links.new(bp.outputs['Normal'],b.inputs['Normal'])
        rp=t.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=(*[q*(.55 if crack else .8) for q in c],1);rp.color_ramp.elements[1].color=(*c,1);rp.color_ramp.elements[0].position=.33;rp.color_ramp.elements[1].position=.56;n2=t.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=sc_*.13;n2.inputs['Detail'].default_value=9;t.links.new(tc.outputs['Object'],n2.inputs['Vector']);t.links.new(n2.outputs['Fac'],rp.inputs['Fac'])
        if crack:
            v=t.nodes.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=crack;mx=t.nodes.new('ShaderNodeMath');mx.operation='LESS_THAN';mx.inputs[1].default_value=.17/crack*.9*CK;wd=t.nodes.new('ShaderNodeMixRGB');wd.blend_type='MULTIPLY';th=t.nodes.new('ShaderNodeTexNoise');th.inputs['Scale'].default_value=7;g=t.nodes.new('ShaderNodeMath');g.operation='GREATER_THAN';g.inputs[1].default_value=.56;ml=t.nodes.new('ShaderNodeMath');ml.operation='MULTIPLY'
            for q in(v,th):t.links.new(tc.outputs['Object'],q.inputs['Vector'])
            t.links.new(v.outputs['Distance'],mx.inputs[0]);t.links.new(th.outputs['Fac'],g.inputs[0]);t.links.new(mx.outputs[0],ml.inputs[0]);t.links.new(g.outputs[0],ml.inputs[1]);t.links.new(ml.outputs[0],wd.inputs[0]);t.links.new(rp.outputs['Color'],wd.inputs[1]);wd.inputs[2].default_value=(.16,.13,.1,1);t.links.new(wd.outputs[0],b.inputs['Base Color'])
        else:t.links.new(rp.outputs['Color'],b.inputs['Base Color'])
    return m
def emit(n,c,s):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.remove(t.nodes['Principled BSDF']);e=t.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*c,1);e.inputs[1].default_value=s;t.links.new(e.outputs[0],t.nodes['Material Output'].inputs[0]);return m
def obj(n,V,F,m,smooth=True):
    me=bpy.data.meshes.new(n);me.from_pydata([tuple(map(float,v)) for v in V],[],[tuple(int(i) for i in f) for f in F]);me.update()
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=bpy.data.objects.new(n,me);bpy.context.scene.collection.objects.link(o)
    if m:me.materials.append(m)
    return o
def box(x0,y0,z0,x1,y1,z1,m,n='b'):
    V=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)];return obj(n,V,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,False)
def cyl(p,r,h,m,n=32,r2=None):
    a=np.arange(n)/n*2*np.pi;r2=r if r2 is None else r2;V=[(p[0]+r*np.cos(t),p[1],p[2]+r*np.sin(t)) for t in a]+[(p[0]+r2*np.cos(t),p[1]+h,p[2]+r2*np.sin(t)) for t in a];F=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n)),tuple(range(2*n-1,n-1,-1))];return obj('c',V,F,m)
def look(eye,at,lens=50,roll=0):
    c=bpy.context.scene.camera;c.data.lens=lens;f=(Vector(at)-Vector(eye)).normalized();r=f.cross(Vector((math.sin(roll),math.cos(roll),0))).normalized();u=r.cross(f);c.matrix_world=Matrix(((r.x,u.x,-f.x,eye[0]),(r.y,u.y,-f.y,eye[1]),(r.z,u.z,-f.z,eye[2]),(0,0,0,1)))
def area(p,at,e,s,c=(1,1,1),s2=None):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=s;l.color=c
    if s2:l.shape='RECTANGLE';l.size_y=s2
    o=bpy.data.objects.new('l',l);bpy.context.scene.collection.objects.link(o);o.location=p;o.rotation_mode='QUATERNION';d=Vector(at)-Vector(p);o.rotation_quaternion=d.to_track_quat('-Z','Z' if abs(d.normalized().y)>.95 else 'Y');return o
def spot(p,at,e,ang=1.2,blend=.6,r=.04,c=(1,1,1)):
    l=bpy.data.lights.new('s','SPOT');l.energy=e;l.spot_size=ang;l.spot_blend=blend;l.shadow_soft_size=r;l.color=c;o=bpy.data.objects.new('s',l);bpy.context.scene.collection.objects.link(o);aim(o,p,at);return o
def aim(o,p,at):o.location=p;o.rotation_mode='QUATERNION';d=Vector(at)-Vector(p);o.rotation_quaternion=d.to_track_quat('-Z','Z' if abs(d.normalized().y)>.95 else 'Y')
def euler(r):
    a,b,c=r;ca,sa,cb,sb,cc,s=np.cos(a),np.sin(a),np.cos(b),np.sin(b),np.cos(c),np.sin(c);return np.array([[1,0,0],[0,ca,-sa],[0,sa,ca]])@np.array([[cb,0,sb],[0,1,0],[-sb,0,cb]])@np.array([[cc,-s,0],[s,cc,0],[0,0,1]])
_c={};
class Man:
    def __init__(s,n,mats,at=(0,0,0),ry=0,pose=None,stand=False,skip=(),lo=True):
        if n not in _c:
            a=np.load(O+n+'_hi.npy',allow_pickle=True)[0];d=np.load(O+n+'_lo.npz');J={k[2:]:d[k] for k in d.files if k[:2]=='J_'};_c[n]=(a,J)
        a,J=_c[n];s.P=np.array([J[k] for k in PIV]);s.parts=[];s.at=np.array(at,float);s.ry=ry;by={}
        for p in a:
            if p['c']==6 and p['kind']=='stand' and not stand or p['part'] in skip or -p['part'] not in skip and p['part']<0:continue
            by.setdefault(p['c'],[]).append(p)
        for c,L in by.items():
            V=np.vstack([p['V'] for p in L]);o=np.cumsum([0]+[len(p['V']) for p in L]);F=np.vstack([np.asarray(p['F'])+o[i] for i,p in enumerate(L)]);w=np.vstack([np.asarray(p['w']) for p in L]);s.parts.append([V,w,obj(n,V,F,mats.get(c,mats[0]))])
        s.set(pose or {})
    def set(s,pose):
        R=[];T=[]
        for i in range(13):
            r=euler(pose.get(i,(0,0,0)));p=s.P[i]
            if i==0:R.append(r);T.append(p+np.array([0,pose.get('y',0),pose.get('z',0)]))
            else:q=PAR[i];R.append(R[q]@r);T.append(T[q]+R[q]@(p-s.P[q]))
        c,k=np.cos(s.ry),np.sin(s.ry);Q=np.array([[c,0,k],[0,1,0],[-k,0,c]]);out=[]
        for V,w,o in s.parts:out.append(sum(w[:,i:i+1]*((V-s.P[i])@R[i].T+T[i]) for i in range(13) if w[:,i].max()>0))
        lo=min(v[:,1].min() for v in out) if pose.get('ground',1) else 0
        for v,(V,w,o) in zip(out,s.parts):v=(v-[0,lo,0])@Q.T+s.at;o.data.vertices.foreach_set('co',v.astype(np.float32).ravel());o.data.update()
SIT={0:(-.05,0,0),3:(-.52,0,.07),4:(-.86,-.32,0),5:(-.5,0,-.07),6:(-.9,.32,0),7:(-1.5,0,.06),8:(1.48,0,0),9:(.02,0,0),10:(-1.5,0,-.06),11:(1.48,0,0),12:(.02,0,0),'y':-.36}
def head(p,yaw,pitch=.02,roll=0):q=dict(p);q[1]=(q.get(1,(0,0,0))[0]+.04,yaw*.28,0);q[2]=(pitch,yaw*.8,roll);return q
def shot(name,samples=None):
    sc=bpy.context.scene
    if samples:sc.cycles.samples=samples
    p=f'/home/claude/cine/f/{name}.png'
    if os.path.exists(p) and '-f' not in sys.argv:return
    sc.render.filepath=p;bpy.ops.render.render(write_still=True);print('shot',name,flush=True)
SKIN=lambda k=0:mat('skin',[(.80,.77,.71),(.70,.66,.6),(.86,.84,.8)][k],.34,.25,70,0,26)
def clothes(top,bot,shirt=(.8,.8,.78),shoe=(.03,.025,.02),acc=(.08,.08,.09)):return {0:SKIN(),1:mat('t',top,.9,.5,240,cloth=1),2:mat('b',bot,.9,.5,240,cloth=1),3:mat('s',shirt,.85,.3,240),4:mat('sh',shoe,.3),5:mat('ac',acc,.6),6:mat('st',(.3,.3,.3),.3,metal=1),7:mat('m',(.6,.58,.5),.3,metal=1)}
