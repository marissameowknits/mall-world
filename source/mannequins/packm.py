"""put the finished figures into the game's people file, next to the skater"""
import numpy as np,json,shutil,os
from PIL import Image
V3='/home/claude/v3/';old=json.load(open(V3+'out/people_sk.json'));ob=open(V3+'out/people_sk.bin','rb').read();buf=bytearray();idx={}
def put(a):
    while len(buf)%4:buf.append(0)
    o=len(buf);buf.extend(a.tobytes());return o
k='hoodie_sk';d=dict(old[k]);nv,ni=d['nv'],d['ni']
for f,t,n in(('p','<i2',nv*3),('n','i1',nv*3),('c','u1',nv),('j','u1',nv*4),('w','u1',nv*4),('i','<u2',ni)):d[f]=put(np.frombuffer(ob,t,n,d[f]))
idx[k]=d;UP=.0115
for n in('mann0','mann1','hoodie','dress','jacket','coat','sheet','sheet2'):
    p=f'o/{n}_lo.npz'
    if not os.path.exists(p):print('no',n);continue
    r=np.load(p);J={k[2:]:[round(float(q),4) for q in r[k]+np.array([0,UP,0])] for k in r.files if k[:2]=='J_'}
    for L in range(3):
        g={k:r[k+str(L)] for k in('p','n','uv','u2','c','q','w','i')};P=g['p'].copy();P[:,1]+=np.where(g['c']==6,0,UP);j=np.argsort(-g['w'],1)[:,:4];w=np.take_along_axis(g['w'],j,1);w/=np.maximum(w.sum(1,keepdims=True),1e-9);w=np.round(w*255).astype(int);w[:,0]+=255-w.sum(1)
        u=np.clip(g['uv'],0,1);idx[n+(f'_{L}' if L else '')]=dict(nv=len(P),ni=int(g['i'].size),p=put(np.round(P/3*32767).astype('<i2')),n=put(np.round(np.clip(g['n'],-1,1)*127).astype('i1')),c=put(g['c'].astype('u1')),j=put(j.astype('u1')),w=put(w.astype('u1')),i=put(g['i'].astype('<u2')),uv=put(np.round(u*65535).astype('<u2')),u2=put(np.clip(np.round(g['u2']*2000),-32767,32767).astype('<i2')),q=put(g['q'].astype('i1')),J=J)
    im=Image.open(f'o/{n}.png');im.save(V3+f'out/mn_{n}.jpg',quality=90,subsampling=0)
open(V3+'out/people.bin','wb').write(buf);json.dump(idx,open(V3+'out/people.json','w'));print(len(buf)//1024,'KB',{k:(v['nv'],v['ni']//3) for k,v in idx.items()})
