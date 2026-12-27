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
# nobody chases you, nothing runs out, nothing to collect but the nine keepsakes
def cut(s,a,b,new=''):
    i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
step=cut(step," /* floorwalker */"," if(msgT>0&&(msgT-=dt)<=0)")
step=cut(step," coins.forEach((c,i)=>{if(c.visible&&"," /* places that move you */")
step=r(step,"S.seen.push(z);S.luc=Math.min(100,S.luc+6)","S.seen.push(z)");step=r(step,"S.got.push(k);S.luc=Math.min(100,S.luc+30);","S.got.push(k);")
step=r(step,";if(fw.visible)fw.position.x-=24","")
logic=r(logic,"coins.forEach((c,i)=>c.visible=!S.tok.includes(i));","");logic=r(logic,"$('lucw').style.visibility=S.calm?'hidden':'';","")
logic=r(logic,"fw.visible=false;fwT=16+R()*10;","");logic=r(logic,"fw.visible=false;fwT=22;","");logic=r(logic,"eye=1.62,fwT=20,fwL=0,","eye=1.62,");logic=r(logic,"loop:0,luc:100,t:0,got:[],seen:['con'],tok:[],calm:calmMode","loop:0,lap:0,t:0,got:[],seen:['con']")
logic=r(logic,"const fresh=calmMode=>","const fresh=()=>");logic=r(logic,"if(win&&!S.calm)try","if(win)try")
logic=r(logic,"begin(fresh(true));say('No Floorwalker and no waking up. Take your time.',5);if(!document.body.classList.contains('touch'))lock()","")
logic=r(logic,"$('wander').textContent='Start over';","$('wander').textContent='Start over';$('wander').style.display='';");logic=r(logic,"$('wander').textContent='Just wander';","$('wander').style.display='none';")
sk=r(sk,"say(S.rd?'':'The Floorwalker can\\'t follow you on the water.',S.rd?.01:5);S.rd=1","")
# there is no outside
logic=r(logic,"'You got out':'You woke up'","'You woke up':'You woke up'");logic=r(logic,"The doors open, and this time there\\'s a parking lot on the other side. Everything you lost is in your arms.","The doors open, and this time it isn\\'t more mall. It\\'s your own room, and everything you lost is in your arms.")
step=r(step,"The canal comes out here. It was night the whole time.","The canal comes out here. The night sky is only paint and little bulbs. It is still the mall.")
step=r(step,"S.z>58.9&&Math.abs(S.x)<7&&S.y<2","S.z>58.9&&Math.abs(S.x)<4.7&&S.y<2")
# the long way around: curved walls, and a stretch that repeats without a seam
logic=r(logic,"const blocked=(x,z,y,r=.35)=>{","""const WX={};function wloc(x,z){const w=W.j.spots.wind,p=w.pts,n=p.length/3,k=Math.max(0,Math.floor((z-w.z1-8)/w.L)),zz=z-k*w.L;let b=1e9,bi=0;for(let i=0;i<n;i++){const dz=p[i*3+1]-zz;if(dz>13||dz<-13)continue;const dx=p[i*3]-x,d=dx*dx+dz*dz;if(d<b){b=d;bi=i}}const a=p[bi*3+2];WX.s=w.S0+bi*.5;WX.u=(x-p[bi*3])*Math.cos(a)-(zz-p[bi*3+1])*Math.sin(a);WX.z=zz;WX.k=k;return WX}
const wmods=[];function wblock(x,z,y,r){if(!wmods.length)for(const m of W.j.spots.wind.mods)wmods.push(m);const w=wloc(x,z),t=Math.max(0,Math.min(1,(w.s-W.j.spots.wind.S0-2)/11)),h=3.86+1.62*t*t*(3-2*t);let ok=Math.abs(w.u)<h-r;for(const m of wmods){const dx=x-m[2],dz=w.z-m[3];if(dx*dx+dz*dz>150)continue;const px=14+m[0]*dx+m[1]*dz,pz=m[4]-m[1]*dx+m[0]*dz;if(m[5]&&px>12.6&&px<21.95-r&&Math.abs(pz)<5.48-r)ok=true;else if(px>25||px<7)continue;for(const b of m[6])if(b[4]>y+.56&&b[1]<y+1.72&&b[0]<px+r&&b[3]>px-r&&b[2]<pz+r&&b[5]>pz-r)return true}return!ok}
const blocked=(x,z,y,r=.35)=>{if(z>60.1&&x<-4.9&&wblock(x,z,y,r))return true;""")
step=r(step," const nb=S.ride>=0?-2:nearBoat()"," if(zoneNow=='wind'){const w=W.j.spots.wind;if(S.z>w.z1+w.L*1.5){S.z-=w.L;S.lap++;if(S.lap<5)say(['You have passed this store before. It was a different store.','Still more mall.','The signs keep saying straight ahead.','Somebody turned off more of the lights.'][S.lap-1],4)}}\n const nb=S.ride>=0?-2:nearBoat()")
step=r(step,"if(z=='food'&&!S.fc)","if(z=='con')S.lap=0;if(z=='wind'&&!S.wv){S.wv=1;say('This part of the mall only turns. It does not end. Turn around whenever you want to go back.',6)}if(z=='food'&&!S.fc)")
logic=r(logic,"if(k=='food'&&seen){g.lineWidth=2;","if(k=='wind'){g.lineWidth=5*s;g.lineCap='round';g.strokeStyle=seen?'#e0a83c':'#22335c33';g.beginPath();for(let t=0;t<=60;t++){const u=t/60;g[t?'lineTo':'moveTo'](X(60)+(w-3*s)*u+1.5*s,Y(-9.6)+(q*.42)*(1-Math.cos(u*9.4))*Math.min(1,u*2.2)+2*s)}g.stroke();g.lineWidth=2;g.strokeStyle='#22335c'}if(k=='food'&&seen){g.lineWidth=2;")
logic=r(logic,"if(k!='con'&&k!='dept'&&k!='river'){const cz","if(k!='con'&&k!='dept'&&k!='river'&&k!='wind'){const cz")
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
h=h.replace('A first-person 3D roller skating','A realistic first-person 3D roller skating').replace('finds nine lost keepsakes, avoids the Floorwalker and gets out','finds nine lost keepsakes and wakes up')
i=h.index('<div id="lucw">');j=h.index('<div id="cnt">',i);h=h[:i]+h[j:]
h=re.sub(r'#lucw\{[^}]*\}#lucw span\{[^}]*\}\n?','',h);h=re.sub(r'#bar\{[^}]*\}#bar i\{[^}]*\}\n?','',h).replace('<div id="warn"></div>','')
h=h.replace('id="wander" disabled>Just wander','id="wander" style="display:none" disabled>Start over')
h+='''<script src="https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js"></script>
<script src="people.js"></script><script src="shaders.js"></script><script src="game.js"></script></body></html>
'''
open('site/index.html','w').write(h);print(len(js),len(h))
