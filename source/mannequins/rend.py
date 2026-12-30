import bpy,sys,numpy as np,math
from mathutils import Vector,Matrix
def clean():bpy.ops.wm.read_factory_settings(use_empty=True)
def mesh(n,V,F,mat=None,smooth=True):
    m=bpy.data.meshes.new(n);m.from_pydata([tuple(map(float,v)) for v in V],[],[tuple(int(i) for i in f) for f in F]);m.update()
    if smooth:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(n,m);bpy.context.scene.collection.objects.link(o)
    if mat:m.materials.append(mat)
    return o
def mat(n,c,r=.5,sp=.5):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;return m
def shoot(path,eye,at,W=420,H=800,lens=60,samples=24,key=(2.5,3.5,3.0)):
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=samples;sc.cycles.use_denoising=False
    try:sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception as e:sc.cycles.use_denoising=False
    if 'cam' not in bpy.data.objects:
        c=bpy.data.cameras.new('cam');o=bpy.data.objects.new('cam',c);sc.collection.objects.link(o);sc.camera=o
        for n,p,e,s in(('k',key,160,.8),('f',(-3,2,2.5),35,2.),('b',(-1,3,-3),90,1.)):
            l=bpy.data.lights.new(n,'AREA');l.energy=e;l.size=s;q=bpy.data.objects.new(n,l);sc.collection.objects.link(q);q.location=p;q.rotation_mode='QUATERNION';q.rotation_quaternion=(Vector((0,1,0))-Vector(p)).to_track_quat('-Z','Y')
        w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.32,.32,.34,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7
    c=bpy.data.objects['cam'];c.data.lens=lens;f=(Vector(at)-Vector(eye)).normalized();r=f.cross(Vector((0,1,0))).normalized();u=r.cross(f);c.matrix_world=Matrix(((r.x,u.x,-f.x,eye[0]),(r.y,u.y,-f.y,eye[1]),(r.z,u.z,-f.z,eye[2]),(0,0,0,1)))
    sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.filepath=path;sc.view_settings.view_transform='AgX' if False else 'Standard';bpy.ops.render.render(write_still=True)
