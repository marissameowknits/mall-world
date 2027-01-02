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
sk=r(sk,'darkT=12+R()*9;creep=1','darkT=12+R()*9')
i=sk.index(" let a=0;FS.forEach");sk=sk[:i]+" FS.forEach((f,i)=>{FU[i]=f.v;tubesM[i].value=f.v});U.uF.value.set(...FU);const n=mats['neonV|-1|0'];if(n)n.uniforms.uFl.value.setScalar(.12+1.05*FS[0].v)}\n"
step=r(step,"|0]);\n","|0]);\n") if "|0]);\n" in step else step
# Vesper's is a real store now: normal gravity, and wheels roll on the waxed aisle but not on carpet
step=r(step,"low=zoneNow=='dept',","low=false,shop=zoneNow=='dept',")
step=r(step,"glide=S.sk&&!wet&&!low&&!rough","glide=S.sk&&!wet&&!rough&&!(shop&&!waxed(S.x,S.z,S.y))")
step=r(step,"if(low)for(const m of mann)if(Math.abs(m.y-S.y)<1.2)bump(m.x,m.z,.62);","for(const m of mann)if(Math.abs(m.y-S.y)<1.2)mBump(m);")
step=r(step,"say('Nobody has shopped here in years. Dust grabs your wheels, but you feel lighter. Try a long jump.',5)","say('This store closed years ago. Somebody still pays for most of the lights. Wheels only roll on the waxed aisle.',6)")
step=r(step,'const zoneOf=','const waxed=(x,z,y)=>{const a=Math.abs(x);return a<2.1&&z>-73.5&&y<3||a<12.1&&(z<-70.5&&z>-73.5||z<-91.5&&z>-94.5)||a>9.1&&a<12.1&&z<-70.5&&z>-94.5||x<-12&&z<-80.5&&z>-83.1||y<3&&x>12&&(z<-62.3&&z>-80.7||z<-82.9)};\nconst zoneOf=')
step=r(step,"const zoneOf=()=>{","const zoneOf=()=>{if(inPool(S.x,S.z,S.y))return'water';")
step=r(step,"(zoneNow=='water'&&S.y<-.3&&S.x>-52&&S.x<-30)","(zoneNow=='water'&&S.y<-.3)")
# nobody chases you, nothing runs out, nothing to collect, nothing pops up, and no way out
def cut(s,a,b,new=''):
    i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
step=cut(step," /* floorwalker */"," if(msgT>0&&(msgT-=dt)<=0)")
step=step.replace(" if(msgT>0&&(msgT-=dt)<=0)$('msg').style.opacity=0;","")
step=cut(step," /* pickups */"," /* places that move you */")
i=step.index("title(Z[z].n);");j=step.index("}}",i);step=step[:i]+"if(!S.seen.includes(z))S.seen.push(z);if(z!='food'&&S.loop){S.loop=0;setStalls(0)}"+step[j+1:]
step=r(step,";if(fw.visible)fw.position.x-=24","")
step=r(step,"if(cake.visible)bump(cake.position.x,-6,1.4);","")
i=step.index("  if(zoneNow=='con'&&S.z>58.9");j=step.index("\n",i);step=step[:i]+step[j+1:]
i=step.index("  if(zoneNow=='train'&&S.y<-.2");j=step.index("\n",i);step=step[:i]+"}"+step[j:]
i=step.index("warp(away(),['You pressed 2.");j=step.index("|0]);",i)+5;step=step[:i]+"warp(away());"+step[j:]
step=r(step,"warp(away(),'The river let out somewhere else.')","warp(away())")
step=r(step,"for(const k of ZK){if(k=='con')continue;","for(const k of ZK){if(k=='con')continue;if(k=='wind'){if(S.y<5.6&&inW(S.x,S.z))return k;continue}")
logic=cut(logic,"const say=(s,t=4)","function hud()");logic=cut(logic,"function hud(){$('cnt').textContent=S.got.length+' of '+N;","$('sk').classList.toggle('on',S.sk)","function hud(){")
i=logic.index("$('lucw').style.visibility");j=logic.index("lift8(S.got.length==N)}",i);logic=logic[:i]+"}"+logic[j+len("lift8(S.got.length==N)}"):]
i=logic.index("let is8=null");j=logic.index("function warp(",i);logic=logic[:i]+"let lean=0,stride=0;\n"+logic[j:]
logic=r(logic,"fw.visible=false;fwT=16+R()*10;","");logic=r(logic,"fw.visible=false;fwT=22;","");logic=r(logic,"eye=1.62,fwT=20,fwL=0,","eye=1.62,");logic=r(logic,"msgT=0,shade=0","msgT=0")
logic=r(logic,"loop:0,luc:100,t:0,got:[],seen:['con'],tok:[],calm:calmMode","loop:0,t:0,seen:['con']");logic=r(logic,"const fresh=calmMode=>","const fresh=()=>")
logic=r(logic,"if(m)say(m,5)","");logic=r(logic,"is8=null;","");i=logic.index("if(!S.got.length&&S.t<1)say(");j=logic.index(",6)}",i);logic=logic[:i]+logic[j+3:]
i=logic.index("const away=()=>");j=logic.index("\n",i);logic=logic[:i]+"const away=()=>{const l=ZK.filter(z=>z!=zoneNow);return l[R()*l.length|0]};"+logic[j:]
logic=r(logic,"say(S.sk?'Skates on.':'Skates off. Just socks now.',2)","")
logic=r(logic,"begin(fresh(true));say('No Floorwalker and no waking up. Take your time.',5);if(!document.body.classList.contains('touch'))lock()","")
logic=r(logic,"$('wander').textContent='Start over';","$('wander').textContent='Start over';$('wander').style.display='';");logic=r(logic,"$('wander').textContent='Just wander';","$('wander').style.display='none';")
i=logic.index("function finish(win)");j=logic.index("/* ---------- map ---------- */",i);logic=logic[:i]+logic[j:]
sk=r(sk,"say(S.rd?'':'The Floorwalker can\\'t follow you on the water.',S.rd?.01:5);S.rd=1","")
logic=r(logic,"$('end').classList.toggle('on',mode=='end');","")
logic=r(logic,"$('again').onclick=()=>{S=null;mode='title';show()};","")
# map: the loop is drawn as it really is
logic=r(logic,"s=W/208,ph=138*s,h=ph*2+60","s=W/250,ph=218*s,h=ph+142*s+60");logic=r(logic,"X=z=>(z+104)*s","X=z=>(z+110)*s");logic=r(logic,"S.got.includes(k)?'#8fd0a666':","")
logic=r(logic,"for(const k of ZK){const a=Z[k];if(k!='con'&&a.l!=l)continue;","if(!l){const p=self.__wind.pts,sn=S.seen.includes('wind');g.lineJoin=g.lineCap='round';for(const[w,c]of sn?[[12.5,'#22335c'],[11,'#f3d28a']]:[[12,'#22335c22']]){g.lineWidth=w*s;g.strokeStyle=c;g.beginPath();for(let i=0;i<p.length;i+=6)g[i?'lineTo':'moveTo'](X(p[i+1]),Y(p[i]));g.lineTo(X(-42),Y(-14));g.stroke();for(const k of AK)if(S.seen.includes(k)){const b=Z[k].b;g.lineCap='butt';g.beginPath();k=='hollis'?(g.moveTo(X(92),Y(-30.2)),g.lineTo(X(b[1]),Y(-30.2))):(g.moveTo(X(3.7),Y(-102)),g.lineTo(X(3.7),Y(b[2])));g.stroke();g.lineCap='round'}}g.lineWidth=2}for(const k of ZK){const a=Z[k];if(k=='wind'||k!='con'&&a.l!=l)continue;")
logic=r(logic,"const mx=Math.min(66,S.x),mz=Math.min(100,S.z);","const mx=Math.max(-146,Math.min(66,S.x)),mz=Math.max(-102,Math.min(136,S.z));")
i=logic.index(" $('list').innerHTML=KEYS.map");j=logic.index("\n",i);logic=logic[:i]+"}"+logic[j:]
# the loop: curved walls
logic=r(logic,"const blocked=(x,z,y,r=.35)=>{","""const WX={};function wloc(x,z){const w=W.j.spots.wind,p=w.pts,n=p.length/3;let b=1e9,bi=0;for(let i=0;i<n;i++){const dz=p[i*3+1]-z,dx=p[i*3]-x;if(dz>13||dz<-13||dx>13||dx<-13)continue;const d=dx*dx+dz*dz;if(d<b){b=d;bi=i}}const a=p[bi*3+2];WX.s=bi*.5;WX.u=b>400?99:(x-p[bi*3])*Math.cos(a)-(z-p[bi*3+1])*Math.sin(a);return WX}
const wmods=[];function wblock(x,z,y,r){if(!wmods.length)for(const m of W.j.spots.wind.mods)wmods.push(m);const w=wloc(x,z),t=Math.max(0,Math.min(1,(w.s-2)/11)),h=3.86+1.62*t*t*(3-2*t);let ok=Math.abs(w.u)<h-r;for(const m of wmods){const dx=x-m[2],dz=z-m[3];if(dx*dx+dz*dz>150)continue;const px=14+m[0]*dx+m[1]*dz,pz=m[4]-m[1]*dx+m[0]*dz;if(m[5]&&px>12.6&&px<21.95-r&&Math.abs(pz)<5.48-r)ok=true;else if(px>25||px<7)continue;for(const b of m[6])if(b[4]>y+.56&&b[1]<y+1.72&&b[0]<px+r&&b[3]>px-r&&b[2]<pz+r&&b[5]>pz-r)return true}return!ok}
const blocked=(x,z,y,r=.35)=>{if(gateHit(x,z,y,r)||doorHit(x,z,y,r))return true;if(y<5&&!inA(x,z)&&(z>60.1&&x<-4.9||x<-26.1&&(z<-30.5||z>54.5||x<-66.5))&&wblock(x,z,y,r))return true;""")
# seat back
step=r(step,'S.x=g.x-Math.sin(q)*.3;S.z=g.z-Math.cos(q)*.3;S.y=-.62+g.y+.3;','S.x=g.x-Math.sin(q)*.5;S.z=g.z-Math.cos(q)*.5;S.y=-.44+g.y+.3;')
places=open('parts/a_places.js').read()+"\n"
fd=seg("/* food designs */","const swarm=").replace("tex(","ctex(").replace("},false)","})").replace("${F1}","Shrikhand,Georgia,serif")
fd=re.sub(r"const setStalls=.*","const setStalls=n=>stalls.forEach(([a,b,i])=>{const d=DS[(i+2*n)%12];if(!a.material.map){a.material.map=d.s;b.material.map=d.m;a.material.needsUpdate=b.material.needsUpdate=true}a.material.map=d.s;b.material.map=d.m;a.material.color.setScalar(1.35);b.material.color.setScalar(.62)});",fd)
# believable food stands, combos and prices
for a,b in[("['Wok This Way',","['Golden Wok',"),("['Hot Dog Forever',","['Boardwalk Dogs',"),("['Big Soup',","['Soup & Salad',"),("['Corn',","['Roasted Corn',"),("['Orange Something',","['China Garden',"),("['Slice',","['Napoli Pizza',"),("['The Usual',","['Burger Grill',"),("['Cinnamon Situation',","['Cinnamon Rolls',"),("['Potato 2',","['Baked Potatoes',"),("['Sushi, Maybe',","['Sakura Sushi',"),("['Taco Thursday',","['Taco Fiesta',"),("['Cold Cone',","['Frosty Cone',"),
 ("cap=['Number 4','Number 4 again','The big one','What she\\'s having'],pr=['$3.07','a secret','$0','later','your shoes','yes']","cap=['Combo 1','Combo 2','Combo 3','Kids meal'],pr=['$3.99','$4.49','$5.25','$2.79','$6.50','$3.25']"),("k==3&&!q?s+\"'s\":s","s")]:fd=r(fd,a,b)
g=open('g1_boot.js').read().replace('/*PLACES*/',places)
import base64,gzip
gz=lambda b:b if b[:2]==b'\x1f\x8b' else gzip.compress(b,9,mtime=0)
for a,b in(('mall','site/data/mall-data.json'),('people','site/data/people-data.json')):
    q=f'site/data/{a}.bin'
    if os.path.exists(q):
        z=gz(open(q,'rb').read());h=len(z)//2 if a=='mall' else len(z)# the mall comes in two halves: one file may not be over 32 MB
        for n,(i,j) in enumerate([(0,h),(h,len(z))]):
            if j>i:open(b.replace('.json','2.json') if n else b,'w').write('"'+base64.b64encode(z[i:j]).decode()+'"')
        os.replace(q,f'out/{a}_site.bin')
sz={}
for d,_,fs in os.walk('site'):
    for f in fs:
        p=os.path.join(d,f)[5:]
        if p.startswith(('data','tex')):sz[p]=os.path.getsize('site/'+p)
step=r(step,"k=='dept'||k=='water'||","k=='dept'||k=='water'||AK.includes(k)||");logic=r(logic,"(S.y>4&&zoneNow!='dept'&&","(S.y>4&&!AK.includes(zoneNow)&&zoneNow!='dept'&&");logic=r(logic,"if(k!='con'&&k!='dept'&&k!='river')","if(k!='con'&&k!='dept'&&k!='river'&&!AK.includes(k))")
# the hallways: walls are looked up in whichever piece stands there
logic=r(logic,"if(y<5&&!inA(x,z)&&(","if(!inPool(x,z,y)&&y<5&&!inA(x,z)&&(")
logic=r(logic,"for(const b of near(x,z,r))if(b[4]>y+.56&&b[1]<y+1.72)return true;return false};","if(y<5&&x>26&&x<170&&z>18&&z<54)x=lpX('halls',x);else if(y>5&&x<-26&&x>-166&&z>18&&z<54&&zoneNow=='office')x=lpX('office',x);let up=.56;if(inPool(x,z,y)){if(lpDz(x)){z+=400}x=lpX('water',x);if(y<-.6)up=1.45/* you can always climb out at the edge */}for(const b of near(x,z,r))if(b[4]>(b[4]<.12?y+up:y+.56)&&b[1]<y+1.72)return true;return false};")
logic=r(logic,"const floorAt=(x,z,y)=>{let f=-99;","const floorAt=(x,z,y)=>{let f=-99;if(y<5&&x>26&&x<170&&z>18&&z<54)x=lpX('halls',x);else if(y>5&&x<-26&&x>-166&&z>18&&z<54&&zoneNow=='office')x=lpX('office',x);")
logic=r(logic,"let f=-99;if(y<5&&x>26","let f=-99;if(inPool(x,z,y)){if(lpDz(x))z+=400;x=lpX('water',x);const u=y<-.6?1.45:.56;for(const b of near(x,z,.2))if(b[4]<=(b[4]<.12?y+u:y+.56)&&b[4]>f)f=b[4];return Math.max(f,-1.32)/* deeper than that, you float */}if(y<5&&x>26")
logic=r(logic,"sk:true,ride:-1,loop:0}","sk:true,ride:-1,loop:0,hl:0,ol:0,wl:0}")
step=r(step,"if(z!='food'&&S.loop){S.loop=0;setStalls(0)}","if(z!='food'&&S.loop){S.loop=0;setStalls(0)}if(z!='halls')S.hl=0;if(z!='office')S.ol=0;if(z!='water')S.wl=0;")
step=r(step," if(zoneNow=='food'&&S.x>70)"," if(zoneNow=='halls'){if(S.x>98){S.x-=24;S.hl++;cp.x-=24;moved('halls',-24)}else if(S.hl>0&&S.x<74){S.x+=24;S.hl--;cp.x+=24;moved('halls',24);if(S.hl>=12)S.hl-=8/* the way back is shorter than the way in */}}if(zoneNow=='water'){if(S.x<-98){S.x+=24;S.wl++;cp.x+=24;moved('water',24)}else if(S.wl>0&&S.x>-74){S.x-=24;S.wl--;cp.x-=24;moved('water',-24);if(S.wl>=15)S.wl-=10}}if(zoneNow=='office'){if(S.x<-90){S.x+=20;S.ol++;cp.x+=20;moved('office',20)}else if(S.ol>0&&S.x>-66){S.x-=20;S.ol--;cp.x-=20;moved('office',-20);if(S.ol>=9)S.ol-=6}}\n if(zoneNow=='food'&&S.x>70)")
step=r(step,"act();else if(b.u>.965)warp(away())}","act()}")
step=r(step,"S.y<(c[7]===undefined?8.1:c[7])){","S.y<(c[7]===undefined?8.1:c[7])&&(c[9]===undefined||Math.abs(S.y-escF(c[9]*(S.z-c[8])))<.8)){")
step=r(step," eye+=(S.y+1.62-eye)*Math.min(1,dt*14);"," /* on a moving stair you glide, not climb */let ey=S.y;for(const c of conv)if(c[9]&&S.x>c[0]&&S.x<c[1]&&S.z>c[2]&&S.z<c[3]){const y=escF(c[9]*(S.z-c[8]));if(Math.abs(S.y-y)<.4)ey=y}\n eye+=(ey+1.62-eye)*Math.min(1,dt*14);")
step=r(step,"rough=zoneNow=='hotel'||zoneNow=='cine'||zoneNow=='beach'&&S.y<6.1||zoneNow=='river'&&(S.x<-4||S.x>27||S.x>8&&S.x<13&&S.z>94&&S.z<104)","rough=zoneNow=='cine'||zoneNow=='beach'&&S.y<6.1||zoneNow=='river'&&S.x<4.9")
# Brightwell's on the map: drawn at its own front door, with the river moved over a little to make room
logic=r(logic,"for(const k of AK)if(S.seen.includes(k)){const b=Z[k].b;","for(const k of AK)if(k!='bright'&&S.seen.includes(k)){const b=Z[k].b;")
logic=r(logic,"const mx=Math.max(-146,Math.min(66,S.x)),mz=Math.max(-102,Math.min(136,S.z));","const B_=zoneNow=='bright',mx=B_?2.7+(S.x-.95)*.38:zoneNow=='water'?Math.max(-62,S.x):zoneNow=='river'?13.4+(S.x+4.9)*.52:Math.max(-146,Math.min(66,S.x)),mz=B_?60+(S.z-260)*1.08:Math.max(-102,Math.min(136,S.z));")
logic=r(logic,"g.lineTo(X(38),Y(11));g.lineTo(X(98),Y(11));g.stroke()","g.lineTo(X(38),Y(11));g.lineTo(X(56),Y(11));g.lineTo(X(56),Y(18));g.lineTo(X(98),Y(18));g.stroke()")
logic=r(logic,"const ws=lab.length*6>w?lab.split(' '):[lab];","const ws=lab.length*6>w?lab.split(' '):[lab];{const m=Math.max(...ws.map(t=>g.measureText(t).width));if(m>w-6)g.font=((W<500?14:18)*(w-6)/m).toFixed(1)+'px \"Gochi Hand\",cursive'}")
lms=sorted(int(f[2:-4]) for f in os.listdir('site/tex') if f.startswith('lm') and f.endswith('.jpg'))
lks=sorted(int(f[2:-4]) for f in os.listdir('site/tex') if f.startswith('lk') and f.endswith('.jpg'))
g=g.replace('/*SIZES*/{}',json.dumps(sz,separators=(',',':')))
logic=logic.replace('Nine things you lost are somewhere in the mall. Find them all and the front doors will finally let you leave.','The mall goes around in a circle, and there is no way out.')
js='(()=>{\n'+g+open('g2_scene.js').read().replace('/*FOOD*/',fd)+logic+step+sk+open('g4_shade.js').read()+open('g0_lod.js').read()+open('g5_mann.js').read()+open('g6_creep.js').read()+open('g7_dolls.js').read()+open('g8_laps.js').read()+open('g9_things.js').read()+open('g10_lift.js').read()+open('g11_use.js').read()+open('g12_glide.js').read()+open('g3_loop.js').read().replace('[0,1,2])add(\'lm\'+k',json.dumps(lms)+')add(\'lm\'+k').replace('/*LKS*/[1]',json.dumps(lks))+'})();\n'
# things that you can use
js=r(js,"al=S.ride>=0?'Hop off':nb>=0?'Ride the swan':''","al=S.ride>=0?'Hop off':nb>=0&&!US.on?'Ride the swan':useLabel()")
js=r(js,"function act(){if(busy||mode!='play')return;","function act(){if(busy||mode!='play')return;if(S.ride<0&&(US.on||nearBoat()<0)&&useAct())return;")
js=r(js,"lean*=.9;if(K.Space||K.tj)act()}\n else{","lean*=.9;if(K.Space||K.tj)act()}\n else if(US.on)useMove(dt,f,r);\n else{")
js=r(js,"let ey=S.y;for(const c of conv)","let ey=S.y-(US.sit?.42:0);for(const c of conv)")
# floor 3
js=r(js,"const ZK=Object.keys(Z)","Z.third={n:'Floor 3',b:[-26,-60,26,60],y:24,amb:[.2,.17,.16],sp:[11,24,-42,1.57],l:2};const ZK=Object.keys(Z)")
js=r(js,"const zoneOf=()=>{","const zoneOf=()=>{if(S.y>18)return'third';")
js=r(js,"h=ph+142*s+60","h=ph+226*s+92");js=r(js,"for(const l of[0,1]){const oy=l*(ph+30)+26,","for(const l of[0,1,2]){const oy=l==2?ph+112*s+88:l*(ph+30)+26,");js=r(js,"g.fillText(l?'Upstairs':'Downstairs',4,oy-6)","g.fillText(['Downstairs','Upstairs','Floor 3'][l],4,oy-6+(l==2?34*s:0))")
js=r(js,"if(k=='wind'||k!='con'&&a.l!=l)continue;","if(k=='wind'||k=='con'?l>1||k=='wind':a.l!=l)continue;")
js=r(js,"if(k!='con'&&k!='dept'&&k!='river'&&!AK.includes(k)){const cz=","if(k!='con'&&k!='dept'&&k!='river'&&k!='third'&&!AK.includes(k)){const cz=")
js=r(js,"&&zoneNow!='dept'&&zoneNow!='water')==!!l)","&&zoneNow!='dept'&&zoneNow!='water'?zoneNow=='third'?2:1:0)==l)")
js,n=re.subn(r"for\(const e of lifts\)if\([^;]*?<1\)warp\(away\(\)\);",'',js);assert n==1
js=r(js,"const los=(ax,ay,az,bx,by,bz)=>{","const mapZ=(x,y,z)=>inPool(x,z,y)&&lpDz(x)?z+400:z,mapX=(x,y,z)=>inPool(x,z,y)?lpX('water',x):y<5?x>26&&x<170&&z>18&&z<54?lpX('halls',x):x:x<-26&&x>-166&&z>18&&z<54&&zoneNow=='office'?lpX('office',x):x;\nconst los=(ax,ay,az,bx,by,bz)=>{");js=r(js,"for(const b of near(x,z,.02))if(b[1]<y&&b[4]>y","for(const b of near(mapX(x,y,z),mapZ(x,y,z),.02))if(b[1]<y&&b[4]>y")
js=r(js,"$('sk').classList.toggle('on',S.sk);$('sk').setAttribute('aria-pressed',S.sk);","");js=r(js,"if(e.code=='KeyR')skates();","");js=r(js,"const skates=()=>{S.sk=!S.sk;hud();};$('sk').onclick=skates;","");js=r(js,", R for skates on or off","")
# the glide: see g12_glide.js
js=r(js,"const turn=(dx,dy,k)=>{S.yaw-=dx*k;S.pitch=Math.max(-1.35,Math.min(1.35,S.pitch-dy*k))};","const turn=(dx,dy,k)=>{GL.lx-=dx*k;GL.ly-=dy*k};")
js=r(js,"if(K.ArrowLeft)S.yaw+=1.9*dt;if(K.ArrowRight)S.yaw-=1.9*dt;const l=Math.hypot(f,r);","lookStep(dt);if(stick.id!==null&&S.sk&&S.ride<0&&!US.on)r*=.5;const l=Math.hypot(f,r);")
js=r(js,"let kk=glide?(push?(wx*S.hx+wz*S.hz<0?3.6:1.8):.45):13;if(!S.on)kk*=glide?.3:.5;const kf=1-Math.exp(-dt*kk),ax=(wx-S.hx)*kf,az=(wz-S.hz)*kf;S.hx+=ax;S.hz+=az;","if(!(glide&&push&&S.on&&carve(dt,wx,wz))){let kk=glide?(push?(wx*S.hx+wz*S.hz<0?3.6:1.8):.45):13;if(!S.on)kk*=glide?.3:.5;const kf=1-Math.exp(-dt*kk);S.hx+=(wx-S.hx)*kf;S.hz+=(wz-S.hz)*kf}")
i=js.index(" const spd=Math.hypot(S.hx,S.hz),side=");j=js.index("\n",i);js=js[:i]+" leanStep(dt,glide,push,r);"+js[j:]
i=js.index(" const n=Math.ceil(Math.hypot(vx,vz)*dt/.2)||1;");j=js.index("\n",i);js=js[:i]+" glideMove(vx,vz,dt);"+js[j:]
js=r(js,"S.y=Math.max(g,ny);if(S.y<=g)S.vy=0}","S.y=Math.max(g,ny);if(S.y<=g){if(!calm)GL.ev+=S.vy*.8;S.vy=0}}")
js=r(js,"let ey=S.y-(US.sit?.42:0);for(const c of conv)","GL.esc=0;let ey=S.y-(US.sit?.42:0);for(const c of conv)");js=r(js,"if(Math.abs(S.y-y)<.4)ey=y}","if(Math.abs(S.y-y)<.4){ey=y;GL.esc=1}}")
js=r(js,"eye+=(ey+1.62-eye)*Math.min(1,dt*14);if(Math.abs(eye-S.y-1.62)>3)eye=S.y+1.62;","eyeStep(dt,ey+1.62);if(Math.abs(eye-S.y-1.62)>3){eye=S.y+1.62;GL.ev=0}")
# round shoulders: corners are slid around instead of caught on
js=r(js,"for(const b of near(x,z,r))if(b[4]>(b[4]<.12?y+up:y+.56)&&b[1]<y+1.72)return true;return false};","for(const b of near(x,z,r))if(b[4]>(b[4]<.12?y+up:y+.56)&&b[1]<y+1.72&&rnd_(b[0]-x,x-b[3],b[2]-z,z-b[5],r))return true;return false};")
js=r(js,"const blocked=(x,z,y,r=.35)=>{","const rnd_=(a,b,c,d,r)=>{const u=a>b?a>0?a:0:b>0?b:0,v=c>d?c>0?c:0:d>0?d:0;return u*u+v*v<r*r};\nconst blocked=(x,z,y,r=.35)=>{")
js=r(js,"&&b[0]<px+r&&b[3]>px-r&&b[2]<pz+r&&b[5]>pz-r)return true}return!ok}","&&b[0]<px+r&&b[3]>px-r&&b[2]<pz+r&&b[5]>pz-r&&rnd_(b[0]-px,px-b[3],b[2]-pz,pz-b[5],r))return true}return!ok}")
i=js.index("const near=function*(x,z,r){");j=js.index("\n",i);js=js[:i]+"/* the boxes near a spot. The lists are used over and over, so nothing has to be thrown away */\nconst nP=[...Array(8)].map(()=>[]);let nI=0;const near=(x,z,r)=>{const o=nP[nI=nI+1&7];o.length=0;const i0=Math.floor((x-r)/CS),i1=Math.floor((x+r)/CS),j0=Math.floor((z-r)/CS),j1=Math.floor((z+r)/CS),one=i0==i1&&j0==j1;for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const L=H.get(hk(i,j));if(L)for(let k=0;k<L.length;k++){const b=L[k];if(b[0]<x+r&&b[3]>x-r&&b[2]<z+r&&b[5]>z-r&&(one||!o.includes(b)))o.push(b)}}return o};"+js[j:]
open('site/game.js','w').write(js);open('site/shaders.js','w').write(open('shaders.js').read())
h=v2[:v2.index('<script src=')]
h=h.replace('A first-person 3D roller skating','A realistic first-person 3D roller skating').replace(', station and beach, finds nine lost keepsakes, avoids the Floorwalker and gets out',' and beach. The mall is one big circle with no exits')
i=h.index('The player skates polish');j=h.index('Hand-drawn dream map',i);h=h[:i]+'The player skates polished wood floors beside an indoor canal with swan boats that float through an abandoned drugstore and furniture store, past an endless food court, four department stores, an office floor, white hallways and dreamlike tiled pools that never end, a cinema with its own eerie film, and an indoor beach. Mannequins move only when unseen. One big circle, no exits, no sky. '+h[j:]
i=h.index('<div id="lucw">');j=h.index('<div id="btns">',i);h=h[:i]+'<div></div>'+h[j:]
h=re.sub(r'#lucw\{[^}]*\}#lucw span\{[^}]*\}\n?','',h);h=re.sub(r'#bar\{[^}]*\}#bar i\{[^}]*\}\n?','',h).replace('<div id="warn"></div>','').replace('<div id="zone"></div><div id="msg"></div>','')
i=h.index('<div class="scr" id="end">');j=h.index('<div class="scr" id="map">',i);h=h[:i]+h[j:];h=h.replace('<ul id="list"></ul>','').replace('What I remember so far','The mall so far')
h=h.replace("Nine things you lost are somewhere in the mall. Find them all and the front doors will finally let you leave.","The mall goes around in a circle, and there is no way out.")
h=h.replace('<h1>Mall<br>World','<h1>Mall <br>World');h=h.replace('id="wander" disabled>Just wander','id="wander" style="display:none" disabled>Start over')
h=h.replace('<button id="sk" class="on" aria-pressed="true">Skates</button>','').replace(',.touch #sk','');h=re.sub(r'#sk\{[^}]*\}','',h);h=re.sub(r'#sk\.on,','',h);assert '"sk"' not in h and '#sk' not in h
h+='''<script src="https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js"></script>
<script src="people.js"></script><script src="shaders.js"></script><script src="game.js"></script></body></html>
'''
h=h.replace('<div id="stick">','<div id="lift" role="group" aria-label="Elevator buttons"><b id="liftn">1</b><div></div><small id="liftk"></small></div><div id="stick">');assert 'id="lift"' in h
# the look of the title screen and the buttons
i=h.index('</style>');h=h[:i]+'''
:root{--ink:#f7ebd8;--deep:#08090a;--lamp:#ffc27a}
html,body{background:#08090a}
#title{justify-content:flex-end;padding-bottom:max(28px,env(safe-area-inset-bottom));background:linear-gradient(to top,#070809f0 0,#070809c4 30%,#07080938 62%,#07080900 80%),radial-gradient(120% 90% at 50% 40%,#07080900 55%,#070809a8 100%)}
#title>*{position:relative}
h1{font-size:clamp(60px,12.5vw,150px);line-height:.9;margin:0 0 .16em;color:#fff3df;text-shadow:0 0 1px #fff8,0 0 28px #ffb26e66,0 4px 40px #000c}
@media(min-width:760px){h1 br{display:none}}
#title p{max-width:50ch;color:#f7ebd8e6;text-shadow:0 1px 10px #000}
#hud button,.alt{background:#0b0c0dc7;color:var(--ink);box-shadow:inset 0 0 0 1px #f7ebd833,0 6px 22px #0006;-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}
#hud button:hover,.alt:hover{box-shadow:inset 0 0 0 1px #f7ebd880,0 6px 22px #0006}
.go{background:var(--lamp);color:#1c1005;box-shadow:0 0 34px #ffb26e40}.go:hover{background:#ffd29a}
#hud #run.on{background:var(--lamp)!important;color:#1c1005}
#stick{border-color:#f7ebd859;background:#0b0c0d59}#stick i{background:#f7ebd8d9}
#lift{position:absolute;display:none;right:max(20px,env(safe-area-inset-right));top:50%;transform:translateY(-50%);flex-direction:column;align-items:center;gap:12px;padding:14px 14px 12px;border-radius:14px;background:linear-gradient(115deg,#a7aaaaf2,#858989f2 55%,#9da0a0f2);box-shadow:inset 0 0 0 1px #ffffff66,inset 0 0 0 3px #5b5f5f55,0 10px 30px #0009;pointer-events:auto;text-shadow:none}
#lift.on{display:flex}#lift div{display:flex;flex-direction:column;gap:12px}
#liftn{min-width:64px;padding:5px 8px;text-align:center;border-radius:5px;background:#080607;color:#ff8a4c;font:700 26px/1.1 "Courier New",monospace;box-shadow:inset 0 0 0 1px #0008}
#hud #lift button{width:64px;height:64px;padding:0;border-radius:50%;background:#e6e3d8;color:#1b1c1c;font:700 26px/1 Arial,sans-serif;box-shadow:0 0 0 5px #5d6161,0 2px 5px 5px #0005;-webkit-backdrop-filter:none;backdrop-filter:none}
#hud #lift button.sel{background:#ffb75f;box-shadow:0 0 0 5px #5d6161,0 0 18px 6px #ffae5088}#hud #lift button:focus-visible{outline:3px solid #fff;outline-offset:6px}
.using #act,.touch.using #act{bottom:max(26px,env(safe-area-inset-bottom))}.using #jump,.using #run{display:none!important}.touch.using #act{left:auto;right:max(22px,env(safe-area-inset-right));transform:none;bottom:max(44px,env(safe-area-inset-bottom))}
#liftk{color:#1b1c1c;font-size:13px}#liftk:empty{display:none}.touch #lift{top:auto;transform:none;bottom:calc(max(34px,env(safe-area-inset-bottom)) + 96px)}
@media(max-height:480px){.touch #lift{right:200px;bottom:max(20px,env(safe-area-inset-bottom));flex-direction:row}#lift div{flex-direction:row-reverse}}
.lid{background:#050606}#map{background:#050606d9}
'''+h[i:]
open('site/index.html','w').write(h);print(len(js),len(h))
