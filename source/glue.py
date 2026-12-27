import re,json,os
v2=open('legacy/index.html').read()
def seg(a,b):
    i=v2.index(a);return v2[i:v2.index(b,i)]
logic=seg('/* ---------- collision ---------- */','/* ---------- loop ---------- */')
step=seg('const zoneOf=','let last=0,fr=0')
sk=seg('/* skates, swans, failing lights */','function world(dt)')
def r(s,a,b,n=1):
    assert s.count(a)>=1,(a[:80]);return s.replace(a,b)
i=logic.index("let is8=null");j=logic.index("function warp(",i)
logic=logic[:i]+"let is8=null,lean=0,stride=0;function lift8(on){if(on===is8)return;is8=on;const m=Object.values(mats).find(m=>m.name.startsWith('neonExit'));if(m)m.uniforms.uFl.value.set(...(on?[.12,1.6,.5]:[1,1,1]))}\n"+logic[j:]
logic=r(logic,"shade=0;","shade=0;")
logic=r(logic,"wob(X(cz)-5*s,t?Y(26):Y(-14),10*s,12*s)","wob(X(cz)-5*s,t?Y(26):Y(-14),10*s,12*s)")
sk=re.sub(r"const poseMann=.*?\n","const poseMann=()=>{for(const m of mann){m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()}};\n",sk)
i=sk.index(" let a=0;FS.forEach");sk=sk[:i]+" FS.forEach((f,i)=>{FU[i]=f.v;tubesM[i].value=f.v});U.uF.value.set(...FU);const n=mats['neonV|-1|0'];if(n)n.uniforms.uFl.value.setScalar(.12+1.05*FS[0].v)}\n"
step=r(step,"|0]);\n","|0]);\n") if "|0]);\n" in step else step
# Vesper's is a real store now: normal gravity, and wheels roll on the waxed aisle but not on carpet
step=r(step,"low=zoneNow=='dept',","low=false,shop=zoneNow=='dept',")
step=r(step,"glide=S.sk&&!wet&&!low&&!rough","glide=S.sk&&!wet&&!rough&&!(shop&&!waxed(S.x,S.z,S.y))")
step=r(step,"if(low)for(const m of mann)","if(shop)for(const m of mann)")
step=r(step,"say('Nobody has shopped here in years. Dust grabs your wheels, but you feel lighter. Try a long jump.',5)","say('This store closed years ago. Somebody still pays for most of the lights. Wheels only roll on the waxed aisle.',6)")
step=r(step,'const zoneOf=','const waxed=(x,z,y)=>{const a=Math.abs(x);return a<2.1&&z>-73.5&&y<3||a<12.1&&(z<-70.5&&z>-73.5||z<-91.5&&z>-94.5)||a>9.1&&a<12.1&&z<-70.5&&z>-94.5||x<-12&&z<-80.5&&z>-83.1||y<3&&x>12&&(z<-62.3&&z>-80.7||z<-82.9)};\nconst zoneOf=')
# seat back
step=r(step,'S.x=g.x-Math.sin(q)*.3;S.z=g.z-Math.cos(q)*.3;S.y=-.62+g.y+.3;','S.x=g.x-Math.sin(q)*.5;S.z=g.z-Math.cos(q)*.5;S.y=-.44+g.y+.3;')
places=open('parts/a_places.js').read()+"\n"
fd=seg("/* food designs */","const swarm=").replace("tex(","ctex(").replace("},false)","})").replace("${F1}","Shrikhand,Georgia,serif")
fd=re.sub(r"const setStalls=.*","const setStalls=n=>stalls.forEach(([a,b,i])=>{const d=DS[(i+2*n)%12];if(!a.material.map){a.material.map=d.s;b.material.map=d.m;a.material.needsUpdate=b.material.needsUpdate=true}a.material.map=d.s;b.material.map=d.m;a.material.color.setScalar(1.9);b.material.color.setScalar(.95)});",fd)
g=open('g1_boot.js').read().replace('/*PLACES*/',places)
import base64
for a,b in(('mall','site/data/mall-data.json'),('people','site/data/people-data.json')):
    q=f'site/data/{a}.bin'
    if os.path.exists(q):open(b,'w').write('"'+base64.b64encode(open(q,'rb').read()).decode()+'"');os.replace(q,f'out/{a}_site.bin')
sz={}
for d,_,fs in os.walk('site'):
    for f in fs:
        p=os.path.join(d,f)[5:]
        if p.startswith(('data','tex')):sz[p]=os.path.getsize('site/'+p)
g=g.replace('/*SIZES*/{}',json.dumps(sz,separators=(',',':')))
js='(()=>{\n'+g+open('g2_scene.js').read().replace('/*FOOD*/',fd)+logic+step+sk+open('g3_loop.js').read()+'})();\n'
open('site/game.js','w').write(js);open('site/shaders.js','w').write(open('shaders.js').read())
h=v2[:v2.index('<script src=')]
h=h.replace('A first-person 3D roller skating','A realistic first-person 3D roller skating')
h+='''<script src="https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js"></script>
<script src="people.js"></script><script src="shaders.js"></script><script src="game.js"></script></body></html>
'''
open('site/index.html','w').write(h);print(len(js),len(h))
