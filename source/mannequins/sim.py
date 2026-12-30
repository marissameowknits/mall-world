"""drop a garment onto its mannequin: sim.py in.npz out.npz. arms come down while the cloth hangs"""
import bpy,sys,numpy as np,time
a=np.load(sys.argv[1]);o_=dict(a);bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.gravity=(0,-9.81,0)
P=lambda k,d:float(a[k]) if k in a.files else d
N1=int(P('move',40));N2=int(P('end',85))
def ob(n,V,V2,F):
    m=bpy.data.meshes.new(n);m.from_pydata(V.tolist(),[],F.tolist());m.update();o=bpy.data.objects.new(n,m);sc.collection.objects.link(o)
    if V2 is not None:
        o.shape_key_add(name='a');k=o.shape_key_add(name='b');k.data.foreach_set('co',V2.astype(np.float32).ravel());k.value=0;k.keyframe_insert('value',frame=1);k.value=1;k.keyframe_insert('value',frame=N1)
    return o
B=ob('body',a['BA'],a['BR'],a['BF']);B.modifiers.new('c','COLLISION');B.collision.thickness_outer=P('gap',.004);B.collision.thickness_inner=.02;B.collision.cloth_friction=P('fric',8)
G=ob('g',a['V'],a['VR'],a['F']);vg=G.vertex_groups.new(name='pin');p=a['pin']
for q in np.unique(np.round(p,2)):
    if q>0:vg.add(np.nonzero(np.round(p,2)==q)[0].tolist(),float(q),'REPLACE')
c=G.modifiers.new('cloth','CLOTH');s=c.settings;s.quality=int(P('q',7));s.mass=P('mass',.25);s.tension_stiffness=s.compression_stiffness=P('ten',18);s.shear_stiffness=P('shear',6);s.bending_stiffness=P('bend',.6);s.tension_damping=s.compression_damping=6;s.shear_damping=5;s.bending_damping=.5;s.air_damping=1.5
s.vertex_group_mass='pin';s.pin_stiffness=1;s.shrink_min=-P('grow',.0)
if 'gr' in a.files:
    v2=G.vertex_groups.new(name='gr');g=a['gr']
    for q in np.unique(np.round(g,2)):v2.add(np.nonzero(np.round(g,2)==q)[0].tolist(),float(q),'REPLACE')
    s.vertex_group_shrink='gr';s.shrink_min=0;s.shrink_max=-P('grow',.05)
k=c.collision_settings;k.collision_quality=int(P('cq',3));k.distance_min=P('gap',.004);k.use_self_collision=bool(P('self',1));k.self_distance_min=.004;k.self_friction=4
c.point_cache.frame_start=1;c.point_cache.frame_end=N2;sc.frame_start=1;sc.frame_end=N2;t=time.time()
for f in range(1,N2+1):
    sc.frame_set(f)
    if f in(2,10,40,N2):
        e=G.evaluated_get(bpy.context.evaluated_depsgraph_get());m=e.to_mesh();v=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',v);v=v.reshape(-1,3);print(f,round(time.time()-t,1),'lo',v.min(0).round(3),'hi',v.max(0).round(3),flush=True)
np.savez(sys.argv[2],V=v,**{k:o_[k] for k in o_ if k not in('V','BA','BR','BF')})
