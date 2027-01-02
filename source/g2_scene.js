/* ---------- people, swans, water and everything else that moves ---------- */
let L_,you,shade,screenM,wheel,cabins=[],steps=[],tubesM=[],fallM,jets,flies,dust,ball,rtFilm,koi,shadowG,shadowM;
const stalls=[],mann=[],drift=[],ride=[],waters=[],blobs=[],beams=[],puffs=[],lifts=[],conv=[],solids=[];let boatC,boatL;
const SK=[0xe9bf9c,0xb98560,0x8a5a3e,0xf3d3b4];
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c},ctex=(w,h,f,rep)=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=maxA;return t},fill=(g,c,w=256,h=256)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
/*FOOD*/
function buildScene(){
 const J=W.j,b=W.bin;W.grids=J.grids;W.pr=new Uint8Array(b,J.probes,J.np*18).slice();const so=new Float32Array(b,J.solids,J.ns*6);for(let i=0;i<J.ns;i++)solids.push([...so.subarray(i*6,i*6+6)]);conv.push(...J.conv);lifts.push(...J.lifts);U.uEM.value=J.EM*DIM;
 for(const e of J.mesh)e.z=='dyn'?dynE[e.m]=e:place(e,b);
 const D=o=>{root.add(o);return o};
 /* water */
 const wm=(flow,deep,clear)=>new T.ShaderMaterial({vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:SH.water,uniforms:{...U,tWater:{value:TXR.water},uFlow:{value:new T.Vector2(...flow)},uDeep:{value:V3(...deep)},uClear:{value:clear},uRp:RP},transparent:true,depthWrite:false});
 const cw=wm([0,.5],[.012,.075,.1],.5),rw=wm([0,.42],[.008,.034,.042],1.5),pw=wm([.03,.02],[.035,.23,.24],.36),sw=wm([-.3,.05],[.02,.12,.14],1.2);pw.defines={POOLS:1};pw.uniforms.uPb=U.uPb;pw.uniforms.uPk=U.uPk;const flat=(z,m,x0,z0,x1,z1,y=-.3)=>{const q=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),m);q.rotation.x=-HP;q.position.set((x0+x1)/2,y,(z0+z1)/2);q.renderOrder=10;q.onBeforeRender=(r,s,c,g,mt)=>{U.uPm.value=pMode(z);mt.uniformsNeedUpdate=true};G[z].add(q);waters.push(q)};
 for(const r of[[-2.2,-60,2.2,-6],[-4.6,-6,4.6,6],[-2.2,6,2.2,40],[2.2,36,13.2,40],[9.2,40,13.2,60]])flat('con',cw,...r);flat('river',rw,9.2,60,13.2,62);flat('river',rw,8.2,62,14.2,141.4);flat('water',pw,-170,-30,-26.1,14,-.16);flat('beach',sw,49.5,18,65.8,54,5.86);
 /* you, seen when you look down */
 you=youMake();D(you);ghostInit();{const c=new T.Mesh(new T.SphereGeometry(1,24,8),dynMat({pal:[0x8e2622,0x8e2622]})),n=c.geometry.attributes.position.count;c.material.defines.MSK='0.';c.geometry.setAttribute('pid',new T.BufferAttribute(new Uint8Array(n).fill(1),1));c.scale.set(.142,.03,.108);c.position.set(0,.035,.004);you.cap=c;you.b[0].add(c)}
 /* mannequins */
 standInit();
 const put=(p,o,x)=>{const k=x.k||0,m=new T.Mesh(mGeo(o.b,k,0,x.mi||0),mannMat(o,x.wr,x.sk));G[x.zn].add(m);const q={x:p[0],y:p[1],z:p[2],y0:p[1],hx:p[0],hz:p[2],r:p[4],hr:p[4],b:o.b,k,m,mi:x.mi||0,mi0:x.mi||0,rg:x.rg||6.5,loose:x.loose,t:0,seen:0,n:0,...x};m.onBeforeRender=()=>{U.uPm.value=pMode(x.zn);U.uSd.value=q.gid&&stD[q.gid]||1};mann.push(q)};
 /* Vesper's: old, chipped, some without a head or an arm, some still under dust sheets */
 {const C=[0xc4b59e,0xb9ab98,0xcabfae,0xb09f88,0xd0c4b0],V=['0','s','d','0','t','0','0','s','d','0','0','t','0','s','c','0','d','0','s','0','t','0'],MI=[0,0,0,1,0,2,0,0,0,0,17,0,4,0,0,8,1,0,0,3,0,0];let q=0;
 J.spots.mann.forEach((p,i)=>{const t=V[i%V.length],o=t=='0'?bareM(C[i%5]):t=='s'?shM(6):t=='t'?shM(7):t=='c'?OUT.ladies[4]:OUT.ladies[[0,3,5][q++%3]];put(p,o,{zn:'dept',k:i%NS,mi:MI[i%22],wr:.62+.38*((i*7)%5)/4,loose:1,sk:t=='s'||t=='t'?0:C[i%5]})})}
 if(J.spots.wrap)for(const p of J.spots.wrap)put([p[0],p[1],p[2],0,p[3]],bareM(0xc4b59e),{zn:'dept',kd:2,ps:[0,7,8,1],wr:.8,mi:p[4]});
 {const L={hollis:[...OUT.ladies.slice(0,3),...OUT.mens.slice(0,3),OUT.coats[0],OUT.ladies[4]],bright:[OUT.ladies[1],OUT.mens[1],OUT.ladies[2],OUT.coats[2],OUT.ladies[3],OUT.mens[2],OUT.casual[1],OUT.ladies[5]],weldon:[...OUT.casual,OUT.denim[0],OUT.mens[3],OUT.coats[3],OUT.denim[2]]},n={},SK={hollis:0xe4dcd0,bright:0xefe9e0,weldon:0xd8d0c4};
 J.spots.mann2.forEach((p,i)=>{const z=p[5],j=n[z]=(n[z]||0)+1,bare=j%6==0,o=bare?bareM(SK[z]):L[z][j%L[z].length];put(p,o,{zn:z,k:[0,1,3,4,7,2][i%6],mi:j%5==3?1:bare&&j%4==0?8:0,wr:z=='weldon'?.4:.22,loose:1,sk:SK[z]})});
 /* the smaller stores along both halls */
 const SH_={},st=j=>j%10;for(const q of J.spots.shops)SH_[q[0]]=[q[1],0,14*q[1],q[3]];const WI=[];(J.spots.shopm||[]).forEach(p=>{if(p.length>9){const k=p[11]+'|'+p[12];let i=WI.indexOf(k);if(i<0){i=WI.length;WI.push(k)}p[8]=4000+i;SH_[p[8]]=p.slice(9,13)}});
 const TY=['casual','ladies','mens','casual','mens','ladies','denim','coats','night','bridal'];
 (J.spots.shopm||[]).forEach((p,i)=>{const[,,,,,zn,kd,sty,sh]=p,ty=OUT[TY[st(sty)]],sl=Math.floor(sty/10),o=kd==3?OUT.mens[(sl+1)%5]:ty[sl%ty.length],v=(i*5+sl)%7;put(p,o,{zn,kd,sh,fr:SH_[sh],k:kd==3?0:[0,1,3,7][i%4],mi:kd==3?0:v==2?1:0,wr:.15+.3*((i*3)%4)/4,sk:[0xe8e0d4,0xf0ece6,0xcfc0aa,0xe0d6ca][sh%4],loose:kd!=3,rg:2.6,ps:kd==0?[0,1,3,7,8,11,5]:kd==3?[0,7,8]:kd==2?[0,1,7,8,5]:undefined})});MAV.con=MAV.wind=()=>false}
 for(const k in J.spots.anch){const a=J.spots.anch[k],w=a.well,e=a.way;MAV[k]=(x,z)=>x>w[0]&&x<w[2]&&z>w[1]&&z<w[3]||x>e[0]&&x<e[2]&&z>e[1]&&z<e[3];const q=a.gate;dbox[k]=new T.Box3(V3(q[0],-.1,q[1]),V3(q[2],4.3,q[3]))}dbox.bright=new T.Box3(V3(-4.55,0,PZ-.3),V3(6.45,4,PZ+.7));you.onBeforeRender=()=>{U.uPm.value=0};poseMann();
 /* swans */
 boatC=new T.CatmullRomCurve3([[0,-59.4],[0,-40],[0,-10],[2.9,-4.6],[3.15,0],[2.9,4.6],[0,10],[0,30],[.5,36.6],[2.6,38.1],[7,38.1],[10.4,38.9],[11.2,42],[11.2,62],[11.2,72],[11.9,84],[10.5,97],[11.8,110],[11.2,121],[11.2,129],[11.2,139.6]].map(p=>V3(p[0],-.3,p[1])),false,'centripetal');boatC.arcLengthDivisions=600;boatL=boatC.getLength();for(let i=0;i<6;i++){const g=thing('swan');D(g);ride.push({g,u:(i+.42)/6})}
 seatInit(put,J);picInit(J);dollInit(J);
 /* moving stairs */
 J.spots.esc.forEach(([x,z0,d,v=1,zn='con'])=>{const m=thing('step',0,31);G[zn].add(m);steps.push({m,x,z0,d,v,zn})});
 /* trains */
 /* wheel on the beach */
 wheel=new T.Group();wheel.add(thing('wheel'));const st=thing('stand');const wg=new T.Group();wg.add(wheel,st);for(let i=0;i<12;i++){const c=thing('cabin',dynMat());c.material.vertexColors=false;c.userData.c=[0xd9583f,0x2f9a90,0xe8b04a][i%3];wg.add(c);cabins.push(c)}wg.position.set(57,12,48.4);wg.rotation.y=-.5;G.beach.add(wg);

 /* the car: lacquered paint that mirrors the hall, dark glass, a simpler one for far away */

 /* lilies, koi, floating lanterns */
 const spread=(n,list,z)=>{const m=thing(n,0,list.length),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();list.forEach((p,i)=>m.setMatrixAt(i,M.compose(V3(p[0],p[1],p[2]),q.setFromEuler(e.set(0,p[3],0)),V3(p[4]||1,p[4]||1,p[4]||1))));G[z].add(m);return m};
 const l1=[];for(let i=0;i<30;i++){const z=-57+i*3.1,s=i%2?1:-1;if(z>34||Math.abs(z)<7)continue;l1.push([s*(1.6+R()*.2),-.285,z,R()*6,.8+R()*.4])}const s1=spread('lily',l1,'con');lily.push(s1);shine(s1.material,1,0,20,'con');
 koi=thing('koi',0,26);koi.d=[...Array(26)].map((_,i)=>({z:-50+R()*84,x:(R()-.5)*2.6,v:(R()<.5?-1:1)*(.25+R()*.45),p:R()*9,s:.8+R()*.9}));G.con.add(koi);
 /* baskets that floated off when the drugstore closed */
 for(let i=0;i<9;i++){const m=thing('basket');m.userData.z='river';G.river.add(m);drift.push({m,x:i%2?8.75+(i%3)*.25:13.65-(i%3)*.25,z:64+i*7.1,p:R()*9})}
 /* failing ceiling lights: the lens of each one, brighter where the tubes sit behind it */
 for(const[zn,LL]of[['dept',J.spots.tubes],['river',J.spots.tubes2]])LL.forEach((l,c)=>{if(!l.length)return;const u=tubesM[c]||(tubesM[c]={value:1}),m=new T.InstancedMesh(new T.PlaneGeometry(1.12,.51).rotateX(HP),new T.ShaderMaterial({vertexShader:'varying vec2 v;void main(){v=uv;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'precision highp float;varying vec2 v;uniform float f;void main(){float b=.72+.5*(exp(-pow((v.y-.27)*9.,2.))+exp(-pow((v.y-.73)*9.,2.)));gl_FragColor=vec4(vec3(.93,1.,.92)*(.05+f*f*1.9*b),1.);}',uniforms:{f:u},side:T.DoubleSide}),Math.max(1,l.length)),M=new T.Matrix4();l.forEach((p,k)=>m.setMatrixAt(k,M.makeTranslation(p[0],p[1],p[2])));m.count=l.length;m.frustumCulled=false;m.userData.z=zn;m.onBeforeRender=()=>{U.uPm.value=0};G[zn].add(m)});
 /* the water that comes down through the store */
 fallM=new T.MeshBasicMaterial({map:ctex(128,256,g=>{g.clearRect(0,0,128,256);for(let i=0;i<120;i++){g.fillStyle=['#e8ffff44','#7fb0b433','#ffffff33'][i%3];const x=R()*128,y=R()*256,h=40+R()*110;for(const o of[0,-256])g.fillRect(x,y+o,1+R()*3,h)}},1),transparent:true,opacity:.75,side:T.DoubleSide,depthWrite:false,color:0x8fb0b0});
 /* sprays, fireflies, dust */
 const dot=ctex(32,32,g=>{const d=g.createRadialGradient(16,16,0,16,16,16);d.addColorStop(0,'#fff');d.addColorStop(.4,'#fff9');d.addColorStop(1,'#fff0');fill(g,d,32,32)});const pts=(n,c,s,o,z,k=1)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const m=new T.Points(g,new T.PointsMaterial({color:new T.Color(c).multiplyScalar(k),map:dot,size:s,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));m.frustumCulled=false;m.renderOrder=25;G[z].add(m);return m};
 /* fountain water: a tall jet, eight low arcs, and a sheet running down the tiled block */
 const jm=new T.MeshBasicMaterial({map:fallM.map,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false,color:new T.Color(1.05,1.15,1.22)}),jp=[],swap=(q,a,b)=>{const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*a,-u.getX(i)*b);return q},arc=(f,r0,r1,n=14)=>{const c=[];for(let i=0;i<=n;i++)c.push(new T.Vector3(...f(i/n)));const q=new T.TubeGeometry(new T.CatmullRomCurve3(c),n*2,1,7,false),p=q.attributes.position;for(let i=0;i<=n*2;i++){const o=new T.Vector3();for(let k=0;k<7;k++)o.add(new T.Vector3().fromBufferAttribute(p,i*8+k));o.multiplyScalar(1/7);const s=r0+(r1-r0)*i/(n*2);for(let k=0;k<8;k++){const v=new T.Vector3().fromBufferAttribute(p,i*8+k).sub(o).multiplyScalar(s).add(o);p.setXYZ(i*8+k,v.x,v.y,v.z)}}return swap(q,.5,1.4)};
 jp.push(arc(u=>[0,1.25+4.6*u,0],.06,.13));for(let k=0;k<6;k++){const a=k*1.0472;jp.push(arc(u=>[Math.cos(a)*1.0*u,5.5+1.9*u-5.4*u*u,Math.sin(a)*1.0*u],.06,.025,10))}
 for(let k=0;k<8;k++){const a=k*Math.PI/4+.39;jp.push(arc(u=>[Math.cos(a)*(3.1-1.0*u),-.24+3.2*u-3.4*u*u,Math.sin(a)*(3.6-1.2*u)],.028,.05))}
 {const q=new T.CylinderGeometry(1.03,2.1,2.12,4,1,true).toNonIndexed();q.rotateY(Math.PI/4);q.translate(0,.07,0);const u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*5,u.getY(i)*.8);jp.push(q)}
 for(const q of jp){const m=new T.Mesh(q,jm);m.renderOrder=24;m.matrixAutoUpdate=false;G.con.add(m)}
 jets=pts(260,0xffffff,.075,.85,'con');jets.material.blending=T.NormalBlending;flies=pts(260,0xe8e0cc,.03,.5,'river');dust=pts(420,0xe8e0cc,.03,.5,'dept');const motes=pts(380,0xffd9a8,.03,.55,'con');for(const[m,b]of[[flies,[-4,.3,63,41,4,126]],[dust,[-24,.3,-98,24,9,-61]],[motes,[-9,.4,-50,9,15,56]]]){m.base=[];for(let i=0;i<m.geometry.attributes.position.count;i++)m.base.push([b[0]+R()*(b[3]-b[0]),b[1]+R()*(b[4]-b[1]),b[2]+R()*(b[5]-b[2]),R()*9])}motesM=motes;
 /* sun through the glass roof */
 const bm=new T.ShaderMaterial({vertexShader:'varying vec2 v;varying vec3 w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'precision highp float;varying vec2 v;varying vec3 w;uniform vec3 uCam;uniform float k;void main(){float a=sin(v.x*3.14159);a*=a*smoothstep(0.,.25,v.y)*smoothstep(1.,.86,v.y)*smoothstep(1.,7.,distance(uCam,w))*.05*k;gl_FragColor=vec4(vec3(1.,.72,.42)*a,1.);}',uniforms:{uCam:U.uCam,k:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
 /* mirror ball */
 ball=new T.Mesh(new T.IcosahedronGeometry(.8,3),dynMat({pal:[0xffffff]}));{const p=ball.geometry.attributes.position,n=[],id=[];for(let i=0;i<p.count;i+=3){const c=V3(0,0,0);for(let k=0;k<3;k++)c.add(V3(p.getX(i+k),p.getY(i+k),p.getZ(i+k)));c.normalize();c.x+=(R()-.5)*.12;c.y+=(R()-.5)*.12;c.normalize();for(let k=0;k<3;k++){n.push(c.x,c.y,c.z);id.push(6)}}ball.geometry.setAttribute('normal',new T.Float32BufferAttribute(n,3));ball.geometry.setAttribute('pid',new T.Float32BufferAttribute(id,1));ball.material.uniforms.uPal.value[6].set(.95,.95,1);ball.material.defines.BALL=1;ball.material.fragmentShader=ball.material.fragmentShader.replace('if(me>.3&&me<.7)','ro=.05;me=1.;if(false)')}ball.position.set(0,12.4,38);ball.scale.setScalar(1.35);G.con.add(ball);const rd=new T.Mesh(new T.CylinderGeometry(.02,.02,3.6,5),new T.MeshBasicMaterial({color:0x333333}));rd.position.set(0,15.2,38);G.con.add(rd);
 /* the shadow at the edge of your eye */
 const bs=ctex(64,64,g=>{const d=g.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'rgb(70,66,64)');d.addColorStop(.5,'rgb(150,146,142)');d.addColorStop(1,'#fff');fill(g,d,64,64)});bs.colorSpace=T.NoColorSpace;shadowM=new T.MeshBasicMaterial({map:bs,blending:T.MultiplyBlending,transparent:true,depthWrite:false});shadowG=new T.PlaneGeometry(1,1).rotateX(-HP);shade=shadeRig();D(shade);for(const m of mann){const q=new T.Mesh(shadowG,shadowM);q.position.y=.014;q.scale.set(.78,1,.62);q.renderOrder=1;m.m.add(q)}
 /* the film */
 rtFilm=new T.WebGLRenderTarget(Q.lvl>1?1024:640,Q.lvl>1?448:280,{type:T.HalfFloatType});screenM=new T.Mesh(new T.PlaneGeometry(27.4,12.2),new T.ShaderMaterial({vertexShader:SH.quadW,fragmentShader:SH.screen,uniforms:{...U,tV:{value:null},tL:{value:rtFilm.texture},uM:{value:1},uV:{value:0},uFade:{value:1}}}));screenM.position.set(37.8,13.2,-9);screenM.rotation.y=HP;G.cine.add(screenM);
 /* food stands */
 designs();J.spots.stalls.forEach(([x,z1,z2,ry,i])=>{const f=(w,h,z,y,X)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0xffffff}));m.position.set(X,y,z);m.rotation.y=ry;G.food.add(m);return m};stalls.push([f(9.6,1.17,z1,4.63,x),f(10.6,1.75,z2,3.15,x-.2),i])});setStalls(0);lapInit(J);mvInit(J);liftInit(J);groupInit();useInit(J);
}
let motesM;/* what makes rings on the water: six boats and the fountain */const RP={value:[...Array(7)].map((_,i)=>new T.Vector4(0,0,i<6?.16:.1,i<6?.6:3.2))};const lily=[];
