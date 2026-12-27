/* ================= ONE STREET ================= */
const BL={
  homes:(x,y,i)=>house(x,y,i),
  shops:(x,y,i)=>shop(x,y,['pizza','apple','duck','guitar','ball'][i],['#ffd98a','#c8e6a0','#ffb3cf','#a5d8f0','#c3a5ec'][i],['#e8432e','#4fae3b','#8a4fd0','#2d6fc4','#ff7a1a'][i]),
  lake:(x,y,i)=>house(x,y,i*2+3),
  farm:(x,y,i)=>i===0?barn(x,y):i===2?(field(x,y),cow(x-40,y+8)):i===3?(cow(x-60,y,1),cow(x+34,y+6,-1),rr(x-110,y-26,210,6,2,'#fff'),[-106,-38,30,94].forEach(q=>rr(x+q,y-34,7,38,2,'#fff'))):house(x,y,8),
  forest:(x,y,i)=>{pine(x-104,y,1.3);cabin(x,y)},
  train:(x,y,i)=>i===1?station(x,y):house(x,y,i*3+1),
  blossom:(x,y,i)=>house(x,y,i+7),
  school:(x,y,i)=>i===2?school(x,y):i===3?swings(x,y):house(x,y,i*2+1),
  civic:(x,y,i)=>[firehouse,fountain,hall,()=>shop(x,y,'paper','#ffd98a','#2d6fc4')][i](x,y),
  city:(x,y,i)=>tower(x,y,i)};
const TR={forest:(x,y)=>pine(x,y,1.15),blossom:(x,y)=>leafy(x,y,1,'#ff9dc4','#ffd0e2'),city:(x,y)=>leafy(x,y,.6,'#4fae3b','#7cce5c'),dump:(x,y)=>pine(x,y,.8)};
const KD={shops:i=>[['pizza','box'],['apple','banana','fish'],['box','paper'],['paper','can'],['box','bottle']][i],farm:()=>['apple','banana','tire','bag'],school:()=>['paper','paper','apple','banana','bottle'],train:()=>['paper','can','bottle','pizza']};
function street(e,from){
  const SD=ST[e],n=SD.n,isDump=e===DUMP,SL=330,END=n*SL,cat=save.finds,look=mine,A0=ARM[kindOf(look.type)],D=day(),PX=SL,PS=SL+150;
  let x=from?END+280:-280,dir=from?-1:1,v=0,cam=x-W*.5+dir*56,crush=0,tip=0,drive=false,roll=0,cheer=0,sh=0,fin=0,left=0,pr=isDump?1:count(e)/n,did={},full=0,dumped=0;
  let job={k:'enter',tx:isDump?SL*.6:from?END-60:30,t:0};
  const dog={x:x-40*dir,y:0,d:dir},birds=[],g=()=>H*.7,bins=[];
  if(!isDump)for(let i=0;i<n;i++)bins.push({i,x:i*SL+SL*.5+46,full:!has(e,i),coon:hash(e*7+i+D.n*17+2)>.72,tr:e%2===D.n%2&&i===2,col:['#2f8f46','#2d6fc4','#8a4fd0'][i%3]});
  for(let i=0;i<4;i++)birds.push({x:R(200,END),y:0,k:R(.05,.9),p:R(9),c:pick(['#2d8fe0','#e8432e','#8a4fd0','#f0628d'])});
  const honk=()=>{S.horn(look.horn);cheer=1.6;sh=1};
  const s={
    down(px,py){const wx=px+cam,gy=g();drive=false;if(job&&!['go','enter','dgo'].includes(job.k))return;
      const b=bins.find(b=>Math.abs(wx-b.x)<48);
      if(b&&py>gy-20&&py<gy+122){if(!b.full){S.tap();junk(b.x,gy+10,3,{k:'fish',t:.6});return}if(load()>CAP-.5){full=2;S.boing();sh=1;return}if(D.loose>2.5){full=1;S.boing();sh=1;return}job={k:'go',b,t:0};return}
      if(Math.abs(wx-x)<140&&py>gy-165&&py<gy+26){job=null;if(isDump&&load()>0){job={k:'dgo',tx:PS,t:0};return}
        if((wx-x)*dir>46||D.loose<.5)honk();else{job={k:'crush',t:0};S.hyd(1.1)}return}
      if(Math.hypot(wx-dog.x,py-dog.y+20)<44){S.bark();dog.j=1;return}
      job=null;drive=true},
    up(){drive=false},
    tick(d){const gy=g();let want=0,tx=null;
      if(drive&&P.down){const q=P.x+cam-x;if(Math.abs(q)>26)want=Math.sign(q)*cl(Math.abs(q)/110,.35,1)*340}
      if(job){job.t+=d;const b=job.b;
        if(job.k==='go'){const nd=Math.abs(b.x-dir*A0.off-x)<4?dir:Math.abs(b.x-x)>200?(b.x>x?1:-1):dir;dir=nd;tx=b.x-nd*A0.off}
        if(job.k==='dgo'||job.k==='enter')tx=job.tx;
        if(tx!==null){const q=tx-x;want=Math.sign(q)*cl(Math.abs(q)/70,.08,1)*340;if(Math.abs(q)<3){v=want=0;x=tx;S.hiss();if(job.k==='go'){job={k:'lift',b,t:0};S.hyd(.5)}else if(job.k==='enter')job=null;else{dir=1;job={k:'dump',t:0};S.beep(3);S.hyd(1.2)}}}
        else if(job.k==='lift'){const t=job.t;if(t>.45&&!job.a){job.a=1;S.clank();S.hyd(.7)}
          if(t>1.35&&!job.b1){job.b1=1;S.crash();const hx=x+dir*A0.b[0],hy=gy+A0.b[1]*.92,kd=KD[SD.k]?KD[SD.k](b.i):MIX;for(let q=0;q<8;q++)junk(hx,hy+10,1,{k:pick(kd),sp:.4,vy:-20,s:1.1,t:.55});sh=1;
            if(b.coon){S.squeak();s.coon={x:hx,y:hy-20,vx:dir*-160,vy:-330}}
            if(b.tr){const k=TREAS.find(q=>!cat.includes(q));if(k){cat.push(k);s.found={k,x:hx,y:hy-20,t:0};S.yay();confetti(hx,hy-20,24)}}
            b.full=b.coon=false;D.loose=Math.min(3,D.loose+1);D.got[e]|=1<<b.i;D.out=1;keep()}
          if(t>1.7&&!job.c){job.c=1;S.hyd(.5,0)}
          if(t>2.35){job=null;S.clank();cheer=1.2;if(done(e)&&!fin){fin=.01;cheer=3;S.yay();S.cheer();confetti(x,gy-190,60);dog.j=1}}}
        else if(job.k==='crush'){crush=Math.sin(cl(job.t/1.3)*Math.PI);if(job.t>.55&&!job.a){job.a=1;S.crunch();sh=1.4;dust(x-40,gy-150,8);D.packed+=D.loose/3;D.loose=0;full=0;did.crush=1;keep()}if(job.t>1.3){job=null;crush=0}}
        else if(job.k==='dump'){tip=ease(job.t/1.1)*(1-ease((job.t-2.9)/.9));
          if(job.t>1&&!job.s){job.s=1;job.r=S.pour();job.l=D.loose;job.p=D.packed}
          if(job.t>1&&job.t<2.8){if((job.n=(job.n||0)+d)>.04){job.n=0;junk(x-138,gy-44,1,{k:pick(MIX),sp:.45,vx:-70,vy:30,s:1.8,t:.8});if(!job.r&&R()<.4)noise(.12,R(500,2500),.25)}D.pile=Math.min(1,D.pile+d*.12);const f=cl(1-(job.t-1)/1.8);D.loose=job.l*f;D.packed=job.p*f}
          if(job.t>2.8&&!job.a){job.a=1;S.yay();confetti(x-150,gy-120,60);D.loose=D.packed=0;cheer=2;keep()}
          if(job.t>3.8){job=null;dumped=.01}}}
      v=mix(v,want,cl(d*7));if(Math.abs(v)>14&&!(job&&job.k==='go'&&Math.abs(tx-x)<200))dir=v>0?1:-1;x+=v*d;roll+=v*d/23*dir;
      if(Math.abs(v)>150&&R()<d*9)dust(x-dir*130,gy-6,1);if(R()<d*(Math.abs(v)>40?7:job&&job.k!=='enter'?4:1.2))puffs(x,gy+18,.92,dir,look);engine(Math.abs(v)/340+.1,1,job&&['lift','crush','dump'].includes(job.k)?1:0);
      pr=mix(pr,isDump?1:count(e)/n,cl(d*2.5));cheer=Math.max(0,cheer-d);sh=Math.max(0,sh-d*3);
      if(s.coon){const q=s.coon;q.vy+=800*d;q.x+=q.vx*d;q.y+=q.vy*d;if(q.y>gy-20){q.y=gy-20;q.vy=-230}if(Math.abs(q.x-x)>W)s.coon=null}
      const dt=x-dir*30-dog.x,dr=Math.abs(dt)>40;if(dr){dog.x+=Math.sign(dt)*Math.min(Math.abs(dt)*2.4,370)*d;dog.d=Math.sign(dt)}else dog.d=dir;dog.run=dr;dog.j=Math.max(0,(dog.j||0)-d*2);dog.y=gy+128-Math.sin(dog.j*Math.PI)*34;
      for(const b of birds){if(!b.fly){b.y=gy+106+b.k*(H-gy-130);if(Math.abs(b.x-x)<90&&Math.abs(v)>60){b.fly=1;b.d=R()<.5?-1:1;b.vy=-R(150,230);S.chirp()}}else if(b.y>-60){b.x+=b.d*170*d;b.y+=b.vy*d}}
      if(s.found&&(s.found.t+=d)>1.7)s.found=null;
      /* leaving: a finished street or an emptied truck goes to the map, the end of the road leads to the next street */
      if(fin&&(fin+=d)>2.3&&!left){left=1;pos={e,t:cl(x/END)};toMap(e);return}
      if(dumped&&(dumped+=d)>.8&&!left){left=1;pos={e,t:1};toMap(-1);return}
      if(!left&&(x<-440||x>END+440)){left=1;const z=x<0?0:1;pos={e,t:isDump?1-z:z};if(isDump||load()>=CAP-.5||allDone())toMap(-1);else{const f=nearest(pos.t===z&&done(e)?pos:pos);let nx=f;if(f===e||f<0){const nd=z?SD.b:SD.a,o=[];for(let i=0;i<NS;i++)if(i!==e&&(ST[i].a===nd||ST[i].b===nd))o.push(i);nx=o.find(i=>!done(i))??o[0]}
        const q=route(pos,nx);toStreet(nx,q.side)}return}
      let ahead=x-W*.5+dir*Math.min(W*.14,150);if(job&&job.b)ahead=cl(ahead,job.b.x-W+64,job.b.x-64);if(isDump&&(dumped||job&&job.k==='dump'))ahead=x-W*.5-Math.min(W*.2,150);cam=mix(cam,ahead,cl(d*4.5))},
    draw(){const gy=g(),k=SD.k;sky();ci(W*.8,H*.17,34,'#fff3a8');clouds(cam);
      if(k==='city')for(let i=0;i<12;i++){const w=54,q=mod(i*70-cam*.2,840)-100,h=120+hash(i+4)*150;rr(q,gy-60-h,w,h+60,3,i%2?'#b5c6ea':'#c6d4f0')}
      if(k==='forest'||k==='dump')for(let i=0;i<9;i++){const q=mod(i*170-cam*.12,1530)-260;po([q-150,gy-60,q,gy-230-hash(i)*70,q+150,gy-60],'#9fb8dc');po([q-34,gy-190-hash(i)*70,q,gy-230-hash(i)*70,q+34,gy-190-hash(i)*70],'#fff')}
      hills(cam,gy-90,'#a7dc8b',30,.008,.25);
      if(k==='lake'){c.fillStyle='#4fb6e6';c.fillRect(0,gy-112,W,80);for(let i=0;i<16;i++){const q=mod(i*97-cam*.4,1552)-60;rr(q,gy-102+hash(i)*50,30,3,1.5,'#a9e2fa')}for(let i=0;i<4;i++)boat(mod(i*300-cam*.4+T*8,1200)-80,gy-84+i%2*22,1,['#e8432e','#ffcf1c','#8a4fd0','#ff7a1a'][i]);rr(0,gy-40,W,14,0,'#f1d29c')}
      else hills(cam,gy-50,'#7cce5c',16,.012,.5);
      if(k==='train'){c.fillStyle='#b98f6f';c.fillRect(0,gy-64,W,12);c.fillStyle='#8f98aa';c.fillRect(0,gy-66,W,4);train(mod(T*120-cam*.6,W+1100)-120,gy-66)}
      c.save();c.translate(-cam,0);const vis=q=>q>cam-260&&q<cam+W+260;
      for(const[X,o]of[[-280,-1],[END+280,1]])if(vis(X)){po([X-34,gy-62,X+34,gy-62,X+66,gy-28,X-66,gy-28],'#6d6686');ln([X,gy-58,X,gy-34],'#fff3a8',4);ln([X-o*88,gy-26,X-o*88,gy-128],'#8f98aa',6);rr(X-o*88-32,gy-160,64,44,10,'#4fae3b');at(X-o*88,gy-138,()=>{rr(-17,-5,22,10,2,'#fff');po([2,-14,20,0,2,14],'#fff')},0,o,1);for(const q of[95,190,290])(TR[k]||((a,b)=>tree(a,b,.95)))(X+o*q,gy-26)}
      if(isDump){const hx=PX;rr(hx-210,gy-62,390,42,8,'#c79a62');for(let q=0;q<60*D.pile+22;q++){const u=hash(q+2),r=hash(q+40);item([...MIX,'tv','couch','gear','fridge','tub'][q%15],hx-14+(u-.5)*330*(1-r*.7),gy-42-r*170*D.pile-14,20,hash(q+7)*6)}ln([hx+190,gy-28,hx+190,gy-200],INK,9);rr(hx+144,gy-246,92,64,12,'#ffcf1c');at(hx+190,gy-196,()=>truck(0,0,.27,{color:'#e8432e',tip:.75,top:'none',driver:0}));for(let i=0;i<4;i++){const q=T*.7+i*1.6;at(hx+Math.cos(q)*140,gy-250+Math.sin(q*1.7)*34,()=>ln([-14,-Math.sin(T*8+i)*7,0,0,14,-Math.sin(T*8+i)*7],'#fff',4))}for(const q of[-60,30,560,650])pine(q,gy-26,.9)}
      else for(let i=0;i<n;i++){const hx=i*SL+SL*.5;if(!vis(hx))continue;(TR[k]||((a,b)=>tree(a,b,.95)))(hx+124,gy-26);BL[k](hx-24,gy-28,i);kid(hx+62,gy-24,(i+e)%4,Math.abs(hx-x)<(fin?9999:260)?cl(cheer):0)}
      c.restore();
      c.fillStyle='#e9dfd0';c.fillRect(0,gy-30,W,12);c.fillStyle='#6d6686';c.fillRect(0,gy-18,W,58);c.fillStyle='#5f587a';c.fillRect(0,gy-18,W,5);
      for(let i=-1;i<W/90+1;i++)rr(i*90-mod(cam,90),gy+24,46,6,3,'#fff3a8');
      c.fillStyle='#fff6e6';c.fillRect(0,gy+40,W,8);c.fillStyle='#e0d4c2';c.fillRect(0,gy+48,W,42);for(let i=-1;i<W/110+1;i++)rr(i*110-mod(cam,110),gy+48,3,42,0,'#c9bba6');
      c.fillStyle=gr(gy+90,H,'#7cce5c','#4fae3b');c.fillRect(0,gy+90,W,H);
      if(pr<.99){c.fillStyle=`rgba(128,112,98,${.24*(1-pr)})`;c.fillRect(0,0,W,H)}
      for(let i=Math.floor(cam/46)-1;i<(cam+W)/46+1;i++){if(hash(i+90)>.12+.88*pr)continue;const X=i*46+hash(i)*34-cam,Y=gy+112+hash(i+4)*(H-gy-130);ln([X,Y,X,Y+14],'#2f8f46',3);for(let q=0;q<5;q++)ci(X+Math.cos(q*TAU/5)*5,Y+Math.sin(q*TAU/5)*5,4,HC[mod(i,6)]);ci(X,Y,3.5,'#fff3a8')}
      c.save();c.translate(-cam,0);
      for(const b of bins)if(b.full&&vis(b.x))for(let q=0;q<6;q++)item(MIX[(q*3+b.i+e)%10],b.x-70+q*27+hash(q+b.i)*14,gy+66+hash(q*3+b.i)*52,9,hash(q+b.i*5)*6);
      pup(dog.x,dog.y,dog.d,dog.run);for(const b of birds)if(!b.fly)bird(b);
      const tw=x+Math.sin(T*60)*sh*3,bob=Math.sin(T*(10+Math.abs(v)*.06))*(.6+Math.abs(v)/340),L=job&&job.k==='lift'?job:null,ty=kindOf(look.type);
      truck(tw,gy+18,.92,{...look,dir,roll,bob,loose:D.loose,packed:D.packed,crush,tip});
      const ax=tw+dir*A0.a[0]*.92,ay=gy+18+A0.a[1]*.92;let q;
      if(L){const t=L.t,by=gy+70,X=t=>{t=ease(t);const ex=tw+dir*A0.b[0]*.92,ey=gy+18+A0.b[1]*.92+22,kx=tw+dir*A0.k[0]*.92,ky=gy+A0.k[1]*.92,u=1-t;return[u*u*L.b.x+2*u*t*kx+t*t*ex,u*u*(by-30)+2*u*t*ky+t*t*ey]};
        const rest=[ax+dir*20,ay+40];if(t<.45){const m=ease(t/.45),p=X(0);q=[mix(rest[0],p[0],m),mix(rest[1],p[1],m)]}else if(t<1.15)q=X((t-.45)/.7);else if(t<1.7)q=X(1);else if(t<2.2)q=X(1-(t-1.7)/.5);else q=X(0);
        q.rot=t>1.05&&t<1.8?ease((t-1.05)/.22)*(1-ease((t-1.6)/.2)):0}
      if(ty==='claw'){ln([tw+dir*42,gy-30,ax,ay],INK,15);ln([tw+dir*42,gy-30,ax,ay],'#ffcf1c',9)}
      for(const b of bins)if(vis(b.x)&&!(L&&L.b===b))bin(b.x,gy+72,1.12,b.col,{full:b.full,coon:b.coon&&b.full&&Math.sin(T*1.3+b.i)>-.2});
      if(L){if(L.t<.45)bin(L.b.x,gy+72,1.12,L.b.col,{full:L.b.full,coon:L.b.coon});else at(q[0],q[1],()=>bin(0,32,1.12,L.b.col,{full:L.b.full,coon:L.b.coon,lid:q.rot>.3,air:1}),q.rot*2.2*(ty==='rear'?dir:-dir));
        arm(ax,ay,q[0],q[1],ty,dir*(ty==='rear'?1:-1));rr(q[0]-15,q[1]-6,30,12,5,INK)}
      else if(ty==='claw'){arm(ax,ay,ax-dir*74,ay+18,ty,-dir);ln([ax-dir*84,ay+36,ax-dir*74,ay+18,ax-dir*62,ay+36],INK,6)}
      else if(ty==='front'){ln([ax,ay,tw+dir*96,gy-114,tw+dir*134,gy-60],INK,13);ln([ax,ay,tw+dir*96,gy-114,tw+dir*134,gy-60],'#cdd3dc',7)}
      else if(ty==='side')arm(ax,ay,ax-dir*4,ay+30,ty,-dir);
      if(s.coon)raccoon(s.coon.x,s.coon.y,1);for(const b of birds)if(b.fly)bird(b);fxD();
      if(!job&&!drive&&!fin&&!dumped){if(isDump&&load()>0)hand(x-dir*30,gy-60);else if(D.loose>2.5&&(full===1||!did.crush))hand(x-dir*30,gy-60);else if(!D.out&&bins.length){const b=bins.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a);hand(b.x,gy+30)}}
      c.restore();
      if(full===2)hand(36+I.l,56+I.t);
      /* this street's bins, ticked off */
      if(!isDump){const w=n*37+18,X=W/2-w/2+6;rr(X,14+I.t,w,50,25,'#fff');bins.forEach((b,i)=>{const q=X+27.5+i*37;if(b.full)bin(q,57+I.t,.52,b.col,{air:1});else{ci(q,39+I.t,14.5,'#4fae3b');ln([q-6,39+I.t,q-1.5,44+I.t,q+7,33.5+I.t],'#fff',4)}})}
      if(s.found){const f=s.found,t=f.t,a=ease(t/.35),b=ease((t-1.15)/.5);item(f.k,mix(mix(f.x-cam,W/2,a),W-36-I.r,b),mix(mix(f.y,H*.3,a),94+I.t,b),mix(14+46*a,14,b)*(1-ease((t-1.6)/.1)),Math.sin(t*9)*.15*(1-b))}}};
  s.spot=()=>[cl(x-cam,40,W-40),g()-60];s.dbg=()=>({e,x,cam,k:job&&job.k,dir,bins:bins.filter(b=>b.full).map(b=>b.x),fin,END});
  return s}
