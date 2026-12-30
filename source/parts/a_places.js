const Z={
 con:{n:'Main hall',b:[-26,-60,26,60],y:0,amb:[.42,.38,.35],sp:[-2.6,0,53,-.06],l:0},
 dept:{n:"Vesper's",b:[-26,-100,26,-60],y:0,amb:[.17,.175,.2],sp:[5,0,-64,0],l:0},
 food:{n:'Food Court',b:[26,-26,122,14],m:[26,-26,66,14],y:0,amb:[.36,.3,.27],sp:[29,0,-6,-1.57],l:0},
 river:{n:'Harlan Drug',b:[-4.9,60,42,142],m:[13,60,38,102],y:0,amb:[.4,.37,.43],sp:[6.4,0,64,3.14],l:0},
 cine:{n:'Cinema 8',b:[26,-26,66,14],y:6,amb:[.36,.27,.36],sp:[29,6,-6,-1.57],l:1},
 water:{n:'Water Park',b:[-66,-30,-26,14],y:0,amb:[.36,.44,.46],sp:[-28,0,-6,1.57],l:0},
 office:{n:'Offices',b:[-106,18,-26,54],y:6,amb:[.28,.21,.16],sp:[-28,6,36,1.57],l:1},
 halls:{n:'Hallways',b:[26,18,170,54],m:[26,18,66,54],y:0,amb:[.36,.38,.34],sp:[28,0,30,-1.57],l:0},
 beach:{n:'Indoor Beach',b:[26,18,66,54],y:6,amb:[.6,.46,.42],sp:[28,6,30,-1.57],l:1},
 wind:{n:'More mall',b:[-135,-110,-4.9,130],y:0,amb:[.1,.1,.1],sp:[-9.6,0,63,3.14],l:0},
 hollis:{n:'Hollis & Grant',b:[-50.63,102.98,-9.83,136.98],y:0,amb:[.16,.14,.11],sp:[-30.2,0,104.5,3.14],l:0},
 weldon:{n:"Weldon's",b:[-147.1,-16.67,-113.1,24.13],y:0,amb:[.14,.145,.16],sp:[-115,0,3.7,1.57],l:0},
 bright:{n:"Brightwell's",b:[-19.45,259.4,21.35,298],y:0,amb:[.16,.145,.12],m:[-5.6,60,11,102],sp:[.95,0,266,3.14],l:0}};
const ZK=Object.keys(Z);
/* the winding part wraps around the outside of everything else */
/* the two open department stores stand on the outer side of it, two floors each */
const AK=['hollis','weldon','bright'],inA=(x,z)=>{for(const k of AK){const b=Z[k].b;if(x>b[0]&&x<b[2]&&z>b[1]&&z<b[3])return true}return false};
const inW=(x,z)=>!inA(x,z)&&(z>60&&x<-4.9||x<-26&&(z<-30.5||z>54.5||x<-66.5));

