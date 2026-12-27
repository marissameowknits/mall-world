const Z={
 con:{n:'The concourse',b:[-26,-60,26,60],y:0,amb:[.42,.38,.35],sp:[-2.6,0,53,-.06],l:0},
 dept:{n:"Vesper's",b:[-26,-100,26,-60],y:0,amb:[.17,.175,.2],sp:[5,0,-64,0],l:0,k:'One red shoe',h:'Up the stopped escalator, where Shoes used to be'},
 food:{n:'The endless food court',b:[26,-26,122,14],m:[26,-26,66,14],y:0,amb:[.36,.3,.27],sp:[29,0,-6,-1.57],l:0,k:'A birthday candle',h:'There is no last counter. Keep skating anyway'},
 river:{n:'The river',b:[-4.9,60,42,128],m:[-2,60,32,102],y:0,amb:[.4,.37,.43],sp:[1,0,66,3.14],l:0,k:'A paper boat',h:'On the island, under the willow'},
 cine:{n:'The big cinema',b:[26,-26,66,14],y:6,amb:[.36,.27,.36],sp:[29,6,-6,-1.57],l:1,k:'A ticket stub',h:'Back row of a movie about you'},
 water:{n:'Indoor water park',b:[-66,-30,-26,14],y:0,amb:[.36,.44,.46],sp:[-28,0,-6,1.57],l:0,k:'Swim goggles',h:'Top of the slide tower'},
 hotel:{n:'The hotel',b:[-66,18,-26,54],y:6,amb:[.28,.21,.16],sp:[-28,6,36,1.57],l:1,k:'A room key',h:'The only room with its door open'},
 school:{n:'Your old school',b:[26,18,66,54],y:0,amb:[.36,.38,.34],sp:[28,0,30,-1.57],l:0,k:'A report card',h:'The class you forgot you were taking'},
 train:{n:'The station',b:[-66,18,-26,54],y:0,amb:[.27,.3,.3],sp:[-28,0,30,1.57],l:0,k:'A pocket watch',h:'Across the tracks. Mind the train'},
 beach:{n:'The beach upstairs',b:[26,18,66,54],y:6,amb:[.6,.46,.42],sp:[28,6,30,-1.57],l:1,k:'A seashell',h:'End of the pier'},
 wind:{n:'The long way around',b:[-95,60,-4.9,400],m:[-62,62,-8,102],y:0,amb:[.1,.1,.1],sp:[-9.6,0,63,3.14],l:0}};
const ZK=Object.keys(Z),KEYS=ZK.filter(z=>Z[z].k),N=KEYS.length;
const KP={dept:[-16,6,-95.4],food:[64,.3,-6],river:[10.4,0,98.6],cine:[64.5,10.9,-8],water:[-60,8,-5],hotel:[-58,6,44],school:[60,0,48],train:[-46,0,50],beach:[63,6.6,30]};

