# ride both elevators in both directions, press buttons at bad moments, and walk through the doors while they close
from shot import *
serve('site',8200);js=open('node_modules/three/build/three.min.js').read()
with sync_playwright() as pw:
    b,pg=page(pw,900,500);pg.route('**/three.min.js',lambda r:r.fulfill(body=js,content_type='text/javascript'));pg.on('pageerror',lambda e:print('ERR',str(e)[:900],(e.stack or '')[:500]))
    pg.add_init_script("window._q=[];window.requestAnimationFrame=f=>{_q=[f];return 1};window._n=0;window.go=(n=1,dt=40)=>{for(let i=0;i<n;i++){const f=_q.pop();_n+=dt;f&&f(_n)}}")
    pg.goto('http://127.0.0.1:8200/index.html');pg.wait_for_function('window.__mw',timeout=90000,polling=200)
    pg.evaluate("window.__fast=1;go(1);__mw.begin(__mw.fresh());go(1);__mw.ren.render=()=>{};0")
    pg.evaluate("""window.walkTo=(x,z,sec)=>{const M=__mw,S=M.S;for(let i=0;i<sec*25;i++){const dx=x-S.x,dz=z-S.z,d=Math.hypot(dx,dz);if(d<.25){M.K.KeyW=0;S.hx=S.hz=0;return i/25}S.yaw=Math.atan2(-dx,-dz);M.K.KeyW=1;go(1,40)}M.K.KeyW=0;return -1};
    window.panel=()=>[...document.querySelectorAll('#lift button')].map(b=>b.textContent+(b.classList.contains('sel')?'*':'')).join(' ')+' | '+document.getElementById('liftn').textContent+' | '+document.getElementById('lift').classList.contains('on');
    window.ride_=(s,zc)=>{const M=__mw,S=M.S,o=[],L=M.cr.LFT.sh.find(q=>q.s==s);Object.assign(S,{x:11.5*s,y:0,z:zc,yaw:0,pitch:0,hx:0,hz:0,vy:0,ride:-1});go(40,40);o.push(['in',walkTo(17*s,zc,12),S.x.toFixed(2),S.y]);go(20,40);o.push(panel());const b=[...document.querySelectorAll('#lift button')];b[0].click();go(10,40);o.push(panel());
      for(let k=0;k<30;k++){b[k%2].click();go(10,40)}o.push(['now',S.y.toFixed(2),L.at,L.d.map(v=>v.toFixed(2)).join('/'),panel()]);o.push(['out',walkTo(11.6*s,zc,12),S.x.toFixed(2),S.y.toFixed(2)]);go(60,40);o.push(['closed?',L.d.map(v=>v.toFixed(2)).join('/'),panel()]);
      /* back down with the keyboard */o.push(['in',walkTo(17*s,zc,12),S.y.toFixed(2)]);dispatchEvent(new KeyboardEvent('keydown',{key:'1',code:'Digit1'}));go(1,40);o.push(panel());go(260,40);o.push(['down',S.y.toFixed(2),L.at]);o.push(['out',walkTo(11.6*s,zc,12),S.y.toFixed(2)]);
      /* wait for it from the other floor */Object.assign(S,{x:12*s,y:6,z:zc});L.at=0;let t=0;while(L.d[1]<.95&&t<400){go(1,40);t++}o.push(['comes in',t/25]);return JSON.stringify(o)};0""")
    for s,z in((1,-42),(-1,54)):print(pg.evaluate("([s,z])=>ride_(s,z)",[s,z]))
    print(pg.evaluate("""(()=>{const M=__mw,S=M.S,L=M.cr.LFT.sh.find(q=>q.s==1);let bad=[],rides=0,guest=0,seed=5,inw=0;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;Object.assign(S,{x:12,y:0,z:-42,hx:0,hz:0,vy:0});let was=null;
     for(let i=0;i<9000;i++){if(i%25==0){const r=rnd();window.tx=r<.45?17+(rnd()-.5)*2:r<.75?15.2+rnd()-.5:12;window.tz=-42+(rnd()-.5)*2}const dx=tx-S.x,dz=tz-S.z,d=Math.hypot(dx,dz);if(d>.3){S.yaw=Math.atan2(-dx,-dz);M.K.KeyW=1}else M.K.KeyW=0;if(rnd()<.03)M.cr.liftGo(rnd()*2|0);const r0=L.run&&L.run.in&&L.run.go;go(1,40);if(r0&&!L.run)rides++;
      const f=Math.abs(S.y)<.3?0:Math.abs(S.y-6)<.3?1:-1;if(f<0&&S.vy==0)bad.push(['y',i,S.y]);const inn=S.x>15.65&&S.x<18.6&&Math.abs(S.z+42)<1.3;if(inn)inw++;if(inn&&f>=0&&f!=L.at)bad.push(['wrong floor',i,S.x,S.y,L.at]);if(M.blocked(S.x,S.z,S.y,.2))bad.push(['stuck in door',i,S.x.toFixed(2),L.d.map(v=>v.toFixed(2)).join('/'),L.run?L.run.go:'-']);if(S.x>18.7||S.x<9&&S.y>5||Math.abs(S.z+42)>9)bad.push(['escaped',i,S.x,S.y,S.z]);if(M.cr.MV.L.some(t=>t.b&&t.x>15.5&&t.x<18.6&&Math.abs(t.z+42)<1.3))guest++}
     M.K.KeyW=0;return JSON.stringify({rides,inside:inw,guest,bad:bad.length,ex:bad.slice(0,6)})})()"""))
