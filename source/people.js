/* people: shared by the world builder and the game */
(function(root,f){typeof module=='object'?module.exports=f:root.PeopleLib=f})(this,function(T,buf,idx){
const PAR=[-1,0,1,1,3,1,5,0,7,8,0,10,11],PIV=['hips','chest','neck','sL','eL','sR','eR','hL','kL','aL','hR','kR','aR'],geos={};
const geo=n=>{if(geos[n])return geos[n];const d=idx[n],g=new T.BufferGeometry(),p=new Float32Array(new Int16Array(buf,d.p,d.nv*3)).map(v=>v/32767*3),w=new Float32Array(new Uint8Array(buf,d.w,d.nv*4)).map(v=>v/255);
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(buf,d.n,d.nv*3),3,true));g.setAttribute('pid',new T.BufferAttribute(new Uint8Array(buf,d.c,d.nv),1));g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(buf,d.j,d.nv*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(w,4));if(d.uv!==undefined){g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(buf,d.uv,d.nv*2),2,true));g.setAttribute('u2',new T.BufferAttribute(new Float32Array(new Int16Array(buf,d.u2,d.nv*2)).map(v=>v/2000),2));g.part=new Int8Array(buf,d.q,d.nv)}g.setIndex(new T.BufferAttribute(new Uint16Array(buf,d.i,d.ni),1));return geos[n]=g};
const bones=n=>{const J=idx[n].J,b=PIV.map((k,i)=>{const o=new T.Bone(),p=J[k],q=i?J[PIV[PAR[i]]]:[0,0,0];o.position.set(p[0]-q[0],p[1]-q[1],p[2]-q[2]);o.rest=o.position.clone();return o});b.forEach((o,i)=>i&&b[PAR[i]].add(o));return b};
const rig=(n,mat)=>{const m=new T.SkinnedMesh(geo(n),mat),b=bones(n);m.add(b[0]);b[0].updateMatrixWorld(true);m.bind(new T.Skeleton(b),new T.Matrix4());m.frustumCulled=false;m.b=b;return m};
/* pose: {bone:[rx,ry,rz], y:drop, z:shift} */
const set=(b,p)=>{for(let i=0;i<13;i++){const r=p[i];r?b[i].rotation.set(r[0],r[1]||0,r[2]||0):b[i].rotation.set(0,0,0)}b[0].position.copy(b[0].rest);b[0].position.y+=p.y||0;b[0].position.z+=p.z||0};
const mix=(a,b,t)=>a+(b-a)*t;
const skate=(ph,k=1)=>{const s=Math.sin(ph),L=Math.max(0,s)**.8*k,R=Math.max(0,-s)**.8*k,leg=(u,e)=>[[mix(-.52,.42,u),0,e*mix(.03,.36,u)],[mix(.78,.16,u),0,0],[mix(-.3,-.05,u),0,-e*mix(.03,.2,u)]],l=leg(L,1),r=leg(R,-1);
 return{0:[.2,s*.13*k,-s*.07*k],1:[.2,-s*.2*k,s*.05*k],2:[-.32,s*.08*k,0],3:[-.55*s*k+.1,0,.34],4:[-.75-.2*s*k,0,0],5:[.55*s*k+.1,0,-.34],6:[-.75+.2*s*k,0,0],7:l[0],8:l[1],9:l[2],10:r[0],11:r[1],12:r[2],y:-.075-.02*Math.cos(ph*2)*k,z:-.05}};
const sit=(v=0)=>({0:[-.08,0,0],1:[.16,v*.2,0],2:[.12+.1*v,v*.5,0],3:[-.62,0,.1],4:[-1.05-.1*v,-.5,0],5:[-.58,0,-.1],6:[-1.12+.2*v,.5,0],7:[-1.5,0,.07],8:[1.42+.1*v,0,0],9:[.02,0,0],10:[-1.5,0,-.07],11:[1.5-.15*v,0,0],12:[.02,0,0],y:-.36});
const stand=(v=0)=>({0:[0,v*.2,.03*v],1:[.02,-v*.15,-.03*v],2:[.08,v*.5,0],3:[-.08*v,0,.02],4:[-.3-.2*v,0,0],5:[.05,0,-.02],6:[-.25+.1*v,0,0],7:[-.04*v,0,.03],8:[.05,0,0],10:[.06*v,0,-.04],11:[.06,0,0]});
const poses={still:{},serve:{1:[.1,0,0],2:[.15,0,0],3:[-.55,0,.05],4:[-.95,-.2,0],5:[-.5,0,-.05],6:[-1,.2,0]},wave:{3:[0,0,.05],5:[-.3,0,-1.6],6:[-.9,0,-.5],2:[0,.2,0]},reach:{3:[-1.35,0,.1],4:[-.25,0,0],5:[.1,0,-.05],6:[-.5,0,0],2:[-.05,.1,0]},hip:{5:[.35,0,-.62],6:[-.9,.9,.9],0:[0,0,.05],1:[0,.1,-.05],2:[0,-.3,.05]},ride:sit(0)};
/* a posed, frozen copy as plain geometry */
const v=new T.Vector3(),q=new T.Vector3(),acc=new T.Vector3(),acn=new T.Vector3();
const bake=(n,p)=>{const g=geo(n),b=bones(n);set(b,{});b[0].updateMatrixWorld(true);const inv=b.map(o=>o.matrixWorld.clone().invert());set(b,p);b[0].updateMatrixWorld(true);const M=b.map((o,i)=>new T.Matrix4().multiplyMatrices(o.matrixWorld,inv[i])),P=g.attributes.position,Nn=g.attributes.normal,I=g.attributes.skinIndex,W=g.attributes.skinWeight,op=[],on=[];
 for(let i=0;i<P.count;i++){acc.set(0,0,0);acn.set(0,0,0);for(let k=0;k<4;k++){const w=W.getComponent(i,k);if(!w)continue;const m=M[I.getComponent(i,k)];v.fromBufferAttribute(P,i).applyMatrix4(m);acc.addScaledVector(v,w);q.set(Nn.getX(i),Nn.getY(i),Nn.getZ(i)).transformDirection(m);acn.addScaledVector(q,w)}acn.normalize();op.push(acc.x,acc.y,acc.z);on.push(acn.x,acn.y,acn.z)}
 return{p:op,n:on,id:g.attributes.pid,i:g.index}};
return{geo,rig,set,skate,sit,stand,poses,bake,idx}});
