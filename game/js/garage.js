/* ================= THE GARAGE ================= */
const hornI=(x,y,s,k)=>at(x,y,()=>{const tr=(q,l,f,g)=>{rr(-20,q-3,l,6,3,f);po([l-21,q-3,l-7,q-8,l-7,q+8,l-21,q+3],g);rr(l-9,q-9,4,18,2,f)};
  if(k===0){tr(-8,40,'#9aa5b8','#dfe6f0');tr(9,32,'#9aa5b8','#dfe6f0');rr(-22,-13,6,27,2,INK)}
  if(k===1){rr(-22,-16,34,24,4,'#e8432e');rr(-4,-11,12,10,2,'#d9f3ff');ci(-14,10,6,INK);ci(4,10,6,INK);for(const q of[-6,1,8])ln([16,q-2,22,q*1.8-3],INK,3)}
  if(k===2){for(const q of[-12,0,12])tr(q,q?34:42,'#d4a017','#ffd95a');rr(-22,-17,6,34,2,INK)}
  if(k===3){rr(-20,-6,34,18,5,'#e8432e');rr(-20,-19,15,18,3,'#c4301d');rr(-16,-15,8,8,1,'#d9f3ff');rr(4,-16,7,11,2,INK);for(const q of[-13,-1,10])ci(q,14,5.5,INK)}
  if(k===4){po([-23,2,23,2,15,16,-16,16],'#c4301d');rr(-14,-7,26,9,1,'#fff');rr(-8,-19,8,13,1,INK);rr(3,-15,7,9,1,INK);for(const q of[-9,-1,7])ci(q,-2,1.8,INK)}
  if(k===5){ci(-3,2,14,'#dfe6f0');ci(-3,2,9,'#6b7488');for(let i=0;i<8;i++)at(-3,2,()=>rr(-1.4,-13,2.8,8,1,'#c4141c'),i*TAU/8+T);ln([10,2,18,2,18,-9],INK,4);ci(18,-11,4,'#e8432e');rr(-13,15,20,5,2,INK)}
  if(k===6){rr(-18,6,36,8,3,INK);rr(-15,-10,14,17,[7,7,0,0],'#e8432e');rr(1,-10,14,17,[7,7,0,0],'#2d8fe0')}
  if(k===7){c.beginPath();c.moveTo(-20,14);c.quadraticCurveTo(-20,-17,4,-17);c.lineTo(22,-9);c.lineTo(20,-2);c.lineTo(-1,1);c.lineTo(19,7);c.lineTo(17,13);c.lineTo(-4,16);c.closePath();c.fillStyle='#3f9a35';c.fill();for(const q of[3,9,15]){po([q,-1,q+5,-1.6,q+2.5,4],'#fff');po([q-1,6,q+4,7,q+2,1.5],'#fff')}ci(3,-10,3.4,'#ffe14a');ci(4,-10,1.6,INK);ln([-1,-15,8,-13],'#246b1d',2.5)}},0,s);
function garage(){
  const tabs=['type','cab','color','cabc','pat','wheel','top','face','bump','puff','horn','dice'];
  let tab=0,hop=0,out=0,x=-460,jig={},dice=0;
  const SH=()=>{const w=Math.min(W-36,470),x=W/2-w/2;return{x,w,y:78+I.t,cw:w/8}};
  const L=()=>{const wide=W>700,ph=H*(wide?.43:.47)+I.b*.7,py=H-ph,w=Math.min(W-20,wide?1000:520),x0=W/2-w/2,nt=wide?12:6,th=wide?58:52,top=py+10+(wide?1:2)*(th+4)+6;return{wide,ph,py,w,x0,nt,tw:w/nt,th,top,gy:py-84,ts:Math.min((W-20)/335,(py-218-I.t)/190,1.9)}};
  const tabAt=i=>{const l=L();return{x:l.x0+(i%l.nt)*l.tw+2,y:l.py+10+(i/l.nt|0)*(l.th+4),w:l.tw-4,h:l.th}};
  const cells=()=>{const l=L(),o=OPT[tabs[tab]],m=o.length,n=l.wide?(m===15?8:m):m===6?3:m===8?4:5,rows=Math.ceil(m/n),cw=l.w/n,h=(H-10-I.b*.7-l.top)/rows;return o.map((v,i)=>({v,x:l.x0+(i%n)*cw+3,y:l.top+(i/n|0)*h,w:cw-6,h:h-6}))};
  const armR=(X,Y,s,o)=>{const k=kindOf(o.type),a=ARM[k].a;at(X,Y,()=>{const lift=-wr(o.wheel)[1],ax=a[0],ay=a[1]+lift;if(k==='claw'){ln([42,-46+lift,ax,ay],INK,15);ln([42,-46+lift,ax,ay],'#ffcf1c',9);arm(ax,ay,ax-74,ay+18,'claw',-1);ln([ax-86,ay+38,ax-74,ay+18,ax-62,ay+38],INK,6)}if(k==='front'){ln([ax,ay,98,-138+lift,138,-74+lift],INK,13);ln([ax,ay,98,-138+lift,138,-74+lift],'#cdd3dc',7)}if(k==='side')arm(ax,ay,ax-4,ay+30,'side',-1)},0,s)};
  const goB=()=>{const l=L();return[Math.min(W-48,W/2+230),l.py-44]},info=()=>{const l=L();return[Math.max(24,W/2-l.w/2+14),l.py-24]};
  /* zoom one part of a truck into a cell */
  const zoom=(X,Y,s,o,fx,fy)=>at(X-fx*s,Y-fy*s,()=>truck(0,0,1,{...mine,type:'side',top:'none',face:'none',bump:'none',puff:'none',wheel:0,...o}),0,s);
  const swatch=(X,Y,w,h,p,col)=>{c.save();c.beginPath();c.roundRect(X-w/2,Y-h/2,w,h,9);c.clip();c.fillStyle=col;c.fillRect(X-w/2,Y-h/2,w,h);pattern(p,X-w/2,Y-h/2,w,h,col);c.restore()};
  const brush=(X,Y,col,s=1)=>at(X,Y,()=>{rr(-4,2,8,20,4,'#8a5a3c');rr(-12,-6,24,10,3,'#cdd3dc');po([-12,-6,12,-6,8,-22,-6,-20],col)},.4,s);
  const none=(X,Y,r)=>{c.beginPath();c.arc(X,Y,r,0,TAU);c.strokeStyle='#b7aecb';c.lineWidth=5;c.stroke();ln([X-r*.68,Y+r*.68,X+r*.68,Y-r*.68],'#b7aecb',5)};
  const die=(X,Y,r,a)=>at(X,Y,()=>{rr(-r,-r,2*r,2*r,r*.35,'#e8432e');for(const[p,q]of[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]])ci(p*r,q*r,r*.18,'#fff')},a);
  const pic=document.createElement('canvas');let pkey='';
  const panel=l=>{rr(-10,l.py,W+20,l.ph+20,[26,26,0,0],'#fff');
      for(let i=0;i<12;i++){const q=tabAt(i),X=q.x+q.w/2,Y=q.y+q.h/2;rr(q.x,q.y,q.w,q.h,16,i===tab?'#ffcf1c':'#efe9f8');c.save();c.beginPath();c.roundRect(q.x,q.y,q.w,q.h,16);c.clip();
        if(i===0)truck(X,Y+14,.19,{...mine,top:'none',puff:'none'});if(i===1)zoom(X,Y,.42,{},85,-80);if(i===2)brush(X,Y+1,mine.color);if(i===3){at(X-9,Y+16,()=>{},0,1);zoom(X-11,Y,.3,{},85,-80);brush(X+15,Y+2,mine.cabc||shade(mine.color,.35),.8)}
        if(i===4)swatch(X,Y,34,32,mine.pat==='none'?'flames':mine.pat,mine.color);if(i===5)mine.wheel===9?track(X,Y,8,13,0):wheel(X,Y,17,mine.wheel,0);if(i===6)item('dino',X,Y,16);
        if(i===7)for(const e of[-10,10]){ci(X+e,Y,10,INK);ci(X+e,Y,8,'#fff');ci(X+e+2,Y,4,INK)}if(i===8){ln([X-12,Y+13,X+8,Y+13,X+8,Y-13,X-12,Y-13],'#8f98aa',6);ln([X-10,Y,X+8,Y],'#8f98aa',5)}
        if(i===9){item('coal',X-6,Y+5,12);item('fire',X+9,Y-6,11)}if(i===10)hornI(X,Y,.75,0);c.restore()}
      const k=tabs[tab];for(const q of cells()){const on=mine[k]===q.v,X=q.x+q.w/2,Y=q.y+q.h/2,m=Math.min(q.w,q.h);rr(q.x,q.y,q.w,q.h,18,on?INK:'#efe9f8');rr(q.x+4,q.y+4,q.w-8,q.h-8,14,on?'#fff3c4':'#efe9f8');
        c.save();c.beginPath();c.roundRect(q.x+4,q.y+4,q.w-8,q.h-8,14);c.clip();
        if(q.v==='none')none(X,Y,Math.min(18,m*.26));
        else if(k==='type'){const s=Math.min((q.w-14)/310,(q.h-10)/225),o={...mine,type:q.v,top:'none',face:'none',wheel:0,bump:'none',puff:'none',loose:q.v==='glass'?2:0};truck(X,Y+92*s,s,o);armR(X,Y+92*s,s,o)}
        else if(k==='cab')zoom(X,Y,Math.min(q.w/112,(q.h-6)/134),{cab:q.v},84,-86);
        else if(k==='color'||k==='cabc'){ci(X,Y,m*.34+1.5,'#0002');ci(X,Y,m*.34,q.v);ci(X-m*.1,Y-m*.12,m*.08,'#fff9')}
        else if(k==='pat')swatch(X,Y,q.w-22,q.h-20,q.v,mine.color);
        else if(k==='wheel')q.v===9?track(X,Y,m*.17,m*.27,T*.6):wheel(X,Y,m*(q.v===1?.36:.39),q.v,T*.6);
        else if(k==='top')zoom(X,Y,Math.min(q.w/92,q.h/84),{top:q.v},CAB[mine.cab].x+3,CAB[mine.cab].y-20);
        else if(k==='face')zoom(X,Y,Math.min(q.w/104,q.h/114),{face:q.v},98,CAB[mine.cab].y/2-32);
        else if(k==='bump')zoom(X,Y,Math.min(q.w/108,q.h/96),{bump:q.v},124,-46);
        else if(k==='puff')item(q.v,X,Y+Math.sin(T*2+X)*3,m*.3);
        else if(k==='horn')hornI(X,Y,m/62,q.v);
        c.restore()}};
  return{
    down(px,py){if(out)return;const sh=SH();if(py<sh.y+14){const k=save.finds[Math.floor((px-sh.x)/sh.cw)];if(k&&px>sh.x){jig[k]=1;k==='dino'?tone(120,.5,'sawtooth',.2,70):k==='guitar'?[330,440,554].forEach((f,i)=>tone(f,.7,'triangle',.14,f,i*.05)):k==='robot'?S.beep(1):k==='ball'?S.boing():S.squeak()}return}
      const l=L(),[gx,gy]=goB(),[ix,iy]=info();
      if(Math.hypot(px-gx,py-gy)<50){out=.01;S.horn(mine.horn);S.door();after(.75,()=>{day().out=1;pos={e:GATE,t:0};keep();toMap(-1)});return}
      if(Math.hypot(px-ix,py-iy)<20){$('credits').hidden=false;return}
      for(let i=0;i<12;i++){const q=tabAt(i);if(px>q.x&&px<q.x+q.w&&py>q.y&&py<q.y+q.h+3){
        if(i===11){for(const k of tabs)if(OPT[k])mine[k]=pick(OPT[k]);dice=1;hop=1;keep();S.clank();S.horn(mine.horn);confetti(W/2,l.gy-90,36)}else{tab=i;S.tap()}return}}
      for(const q of cells())if(px>q.x&&px<q.x+q.w&&py>q.y&&py<q.y+q.h){const k=tabs[tab];mine[k]=q.v;keep();hop=1;
        if(k==='horn'){S.horn(q.v);return}
        if(k==='color'||k==='cabc'||k==='pat'){noise(.45,3000,.2,'bandpass',5000);dust(W/2+(k==='cabc'?80*l.ts:0),l.gy-90*l.ts,16,[k==='pat'?'#fff':shade(q.v,.2)]);return}
        k==='type'||k==='cab'||k==='bump'?S.clank():k==='wheel'?S.boing():S.pop();junk(W/2,l.gy-90,12,{col:['#fff','#ffcf1c'],sp:1.4});return}
      if(py<l.py-30){S.horn(mine.horn);hop=1}},
    tick(d){const l=L();hop=Math.max(0,hop-d*2.4);dice=Math.max(0,dice-d*1.8);for(const k in jig)jig[k]=Math.max(0,jig[k]-d*1.6);
      if(out){out+=d;x+=out*out*1500*d}else x=mix(x,0,cl(d*5));if(R()<d*(out||hop?14:2.4))puffs(W/2-8*l.ts+x,l.gy+10,l.ts,1,mine);engine(out?cl(out+.3):x<-6?.4:.05,.8)},
    draw(){const l=L();c.fillStyle=gr(0,l.py,'#ff9b85','#ffd0a8');c.fillRect(0,0,W,H);
      const wy=Math.max(112+I.t,l.gy-190*l.ts),ww=Math.min(W-8,350*l.ts);rr(W/2-ww/2,wy,ww,l.gy-wy,[18,18,0,0],'#fff');const a=wy+7;c.save();c.beginPath();c.roundRect(W/2-ww/2+7,a,ww-14,l.gy-a,[13,13,0,0]);c.clip();c.fillStyle=gr(a,l.gy,'#6fc9f5','#d9f3ff');c.fillRect(0,0,W,l.gy);ci(W/2-60*l.ts,l.gy+30,110*l.ts,'#a7dc8b',70*l.ts);ci(W/2+90*l.ts,l.gy+30,130*l.ts,'#7cce5c',60*l.ts);c.restore();
      {const s=SH();rr(s.x-6,s.y,s.w+12,11,4,'#8a5a3c');rr(s.x-6,s.y+7,s.w+12,4,2,'#6b4a22');for(const e of[s.x+22,s.x+s.w-32])po([e,s.y+11,e+10,s.y+11,e+5,s.y+25],'#6b4a22');TREAS.forEach((k,i)=>{const f=save.finds[i],X=s.x+(i+.5)*s.cw;if(f)item(f,X,s.y-21-Math.abs(Math.sin((jig[f]||0)*Math.PI*2))*16,Math.min(18,s.cw*.4),Math.sin((jig[f]||0)*20)*.2);else ci(X,s.y-4,9,'#00000012',2.5)})}
      c.fillStyle='#cfa98a';c.fillRect(0,l.gy-4,W,l.py-l.gy+30);c.fillStyle='#b98f6f';c.fillRect(0,l.gy+22,W,100);
      const y=l.gy+10-Math.abs(Math.sin(hop*TAU))*hop*24,X=W/2-8*l.ts+x;truck(X,y,l.ts,{...mine,roll:x/23,loose:0});armR(X,y,l.ts,mine);fxD();
      {const[ix,iy]=info();ci(ix,iy,11,'#ffffff66');ci(ix,iy-5,1.7,'#8a5a3c');rr(ix-1.6,iy-1.5,3.2,8,1.5,'#8a5a3c')}
      /* the picker: drawn once, then reused until something changes */
      const key=JSON.stringify(mine)+tab+'|'+W+'|'+H+'|'+I.b+'|'+cv.width;if(key!==pkey){pkey=key;const z=cv.width/W,o=c;pic.width=cv.width;pic.height=Math.ceil((H-l.py)*z);c=pic.getContext('2d');c.setTransform(z,0,0,z,0,-l.py*z);panel(l);c=o}
      c.drawImage(pic,0,l.py,W,pic.height*W/cv.width);{const q=tabAt(11);die(q.x+q.w/2,q.y+q.h/2,15,.2+Math.sin(T*2)*.08+ease(dice)*6.3)}
      if(!out){const[gx,gy]=goB();ci(gx,gy+4,40,'#1d6b33');ci(gx,gy,40+Math.sin(T*3)*1.5,'#4fae3b');po([gx-12,gy-18,gx+20,gy,gx-12,gy+18],'#fff')}},
    spot(){const l=L();return[W/2+(out?90:0),l.gy-60]}}}
