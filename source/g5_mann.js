/* ---------- the mannequins in the department store ---------- */
/* They only move while you are not looking. Every time one leaves your view it takes a new pose, turns, and shifts a little. */
const MP=[{},L_poses('hip'),{3:[-1.35,0,.1],4:[-.25,0,0],5:[.1,0,-.05],6:[-.5,0,0],2:[-.05,.1,0]},{3:[0,0,.05],5:[-.3,0,-1.6],6:[-.9,0,-.5],2:[0,.2,0]},
 /* pointing */{5:[-1.52,0,-.04],6:[-.04,0,0],2:[0,-.12,0],3:[.12,0,.05],4:[-.15,0,0]},
 /* hands over the face */{3:[-1.06,-0.3,-0.4],4:[-2.13,-0.05,-0.39],5:[-1.06,0.3,0.4],6:[-2.13,0.05,0.39],2:[.3,0,0],1:[.08,0,0]},
 /* leaning towards you */{1:[.42,0,0],2:[-.38,0,0],3:[-.36,0,.12],4:[-.3,0,0],5:[-.36,0,-.12],6:[-.3,0,0]},
 /* head on one side */{2:[.04,0,.4],1:[0,0,.05],3:[0,0,.06],5:[0,0,-.06]},
 /* head down */{1:[.26,0,0],2:[.62,0,0],3:[-.26,0,.05],5:[-.26,0,-.05]},
 /* both arms out */{3:[-1.42,0,.12],4:[-.12,0,0],5:[-1.42,0,-.12],6:[-.12,0,0],2:[-.08,0,0]},
 /* arms up */{3:[-2.6,0,.22],4:[-.3,0,0],5:[-2.6,0,-.22],6:[-.3,0,0],2:[-.28,0,0]},
 /* looking back over the shoulder */{0:[0,.25,0],1:[0,.35,0],2:[0,.85,0],3:[.1,0,.05],5:[-.15,0,-.05]}],mg=[];
function L_poses(n){return{hip:{5:[.35,0,-.62],6:[-.9,.9,.9],0:[0,0,.05],1:[0,.1,-.05],2:[0,-.3,.05]}}[n]}
const mS=new T.Sphere(new T.Vector3(),1.12);let mi=0;
/* true when no part of something standing there could be on screen */
const unseen=(x,y,z,occ=1)=>{if(!G.dept.visible||!S)return true;const P=cam.position;mS.center.set(x,y+.95,z);if(!fr_.intersectsSphere(mS))return true;if(!occ)return false;const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz)||1,a=-dz/d*.5,b=dx/d*.5;for(const h of[.35,1.1,1.75])for(const e of[-1,0,1])if(los(P.x,P.y,P.z,x+a*e,y+h,z+b*e))return false;return true};
const mFree=(m,x,z)=>{if(Math.abs(x)<3.2&&z<-70.2&&z>-90.4||Math.abs(x)<5&&z>-63||Math.hypot(x-S.x,z-S.z)<2.3&&Math.abs(m.y-S.y)<2)return false;const f=floorAt(x,z,m.y+.2);if(Math.abs(f-m.y)>.06||blocked(x,z,m.y,.42))return false;for(const o of mann)if(o!=m&&Math.abs(o.y-m.y)<1&&Math.hypot(o.x-x,o.z-z)<.95)return false;return true};
function shuffle(m){m.k=(m.k+1+(R()*(MP.length-1)|0))%MP.length;m.m.geometry=mg[m.b][m.k];const near=Math.abs(m.y-S.y)<2,q=Math.atan2(S.x-m.x,S.z-m.z);
 for(let i=0;i<16;i++){const a=near&&R()<.6?q+(R()-.5)*1.2:R()*6.283,r=.7+R()*2.8,x=m.x+Math.sin(a)*r,z=m.z+Math.cos(a)*r;if(Math.hypot(x-m.hx,z-m.hz)<8.5&&mFree(m,x,z)&&unseen(x,m.y,z)){m.x=x;m.z=z;break}}
 m.r=near&&R()<.7?Math.atan2(S.x-m.x,S.z-m.z)+(R()-.5)*.3:R()*6.283;m.n++;m.m.position.set(m.x,m.y,m.z);m.m.rotation.y=m.r;m.m.updateMatrixWorld()}
function mannStep(){if(!S||mode=='title')return;const n=mann.length;for(let i=0;i<n;i++){const m=mann[i],turn=i%6==mi;/* what stands behind a pillar is checked a few at a time */if(unseen(m.x,m.y,m.z,0)||m.hid){if(m.hid&&turn)m.hid=unseen(m.x,m.y,m.z);if(m.seen&&unseen(m.x,m.y,m.z)){m.seen=0;shuffle(m)}}else{m.seen=1;if(turn)m.hid=unseen(m.x,m.y,m.z)}}mi=(mi+1)%6}
