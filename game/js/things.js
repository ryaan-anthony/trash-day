/* ---------- things ---------- */
const DR={
  bag(){po([-.25,-.72,.25,-.72,.12,-.95,.4,-1.05,0,-.9,-.4,-1.05,-.12,-.95],'#3a3350');c.beginPath();c.moveTo(-.2,-.75);c.bezierCurveTo(-1.1,-.3,-1.1,.95,-.6,.95);c.lineTo(.6,.95);c.bezierCurveTo(1.1,.95,1.1,-.3,.2,-.75);c.fillStyle='#4a4266';c.fill();ln([-.45,-.05,-.55,.45],'#7a71a0',.13);ln([-.2,-.74,.2,-.74],'#ffcf1c',.14)},
  box(){rr(-.9,-.65,1.8,1.5,.08,'#d99a55');po([-.9,-.65,-1.1,-.98,-.1,-.95,0,-.65],'#eab877');po([.9,-.65,1.1,-.98,.1,-.95,0,-.65],'#c4833f');rr(-.16,-.65,.32,.55,0,'#f3d9a4')},
  pizza(){rr(-1,-1,2,2,.12,'#f4efe2');rr(-1,.75,2,.25,.1,'#d8cdb4');ci(0,-.1,.7,'#d98b3a');ci(0,-.1,.58,'#ffd257');for(const[a,b]of[[-.25,-.35],[.25,-.2],[-.1,.2],[.3,.22]])ci(a,b,.13,'#e0402c')},
  can(){rr(-.55,-.9,1.1,1.8,.16,'#e8432e');rr(-.55,-.35,1.1,.6,0,'#fff');ci(0,-.05,.2,'#e8432e');rr(-.5,-.95,1,.2,.1,'#cdd3dc');rr(-.5,.75,1,.2,.1,'#a8afbd');rr(-.4,-.7,.14,1.4,.07,'#fff8')},
  bottle(){rr(-.2,-1.1,.4,.25,.06,'#ff7a1a');c.beginPath();c.moveTo(-.18,-.85);c.bezierCurveTo(-.2,-.5,-.52,-.5,-.52,-.1);c.lineTo(-.5,.95);c.lineTo(.5,.95);c.lineTo(.52,-.1);c.bezierCurveTo(.52,-.5,.2,-.5,.18,-.85);c.fillStyle='#5cc5ee';c.fill();rr(-.52,.02,1.04,.45,0,'#fff');rr(-.34,-.25,.12,1.05,.06,'#fff9')},
  banana(){c.beginPath();c.moveTo(-.85,-.5);c.quadraticCurveTo(-.5,.95,.95,.35);c.quadraticCurveTo(.05,.35,-.5,-.65);c.fillStyle='#ffd21f';c.fill();ln([-.68,-.6,-.75,-.85],'#7a5a22',.18);ci(.9,.36,.1,'#7a5a22');ln([-.55,-.2,-.1,.4,.45,.52],'#e2a90e',.07)},
  apple(){ci(-.3,.05,.6,'#e8432e',.75);ci(.3,.05,.6,'#d5331f',.75);ci(.75,.05,.42,'#fff1cf');ln([0,-.6,.1,-.95],'#6b4a22',.13);ci(.35,-.85,.25,'#4fae3b',.13)},
  paper(){po([-.7,-.95,.45,-.95,.75,-.65,.75,.95,-.7,.95],'#fff');po([.45,-.95,.75,-.65,.45,-.65],'#c9d3e2');for(const y of[-.4,-.1,.2,.5])ln([-.45,y,.45,y],'#9aa8c0',.09)},
  tv(){ln([-.1,-.6,-.5,-1.05],INK,.08);ln([.1,-.6,.5,-1.05],INK,.08);rr(-1,-.65,2,1.5,.2,'#8a5a3c');rr(-.82,-.48,1.25,1.15,.2,'#bdf0ee');po([-.7,.5,-.1,-.4,.15,-.4,-.45,.5],'#fff8');ci(.7,-.2,.14,'#ffcf1c');ci(.7,.2,.14,'#ffcf1c')},
  couch(){rr(-1.2,-.75,2.4,1.2,.3,'#d63f6e');rr(-1.05,-.05,1.05,.55,.15,'#f0628d');rr(0,-.05,1.05,.55,.15,'#f0628d');rr(-1.45,-.3,.5,1.05,.22,'#b92f5a');rr(.95,-.3,.5,1.05,.22,'#b92f5a');rr(-1.1,.45,2.2,.3,.1,'#b92f5a');rr(-1.1,.72,.2,.22,0,'#6b4a22');rr(.9,.72,.2,.22,0,'#6b4a22')},
  tub(){ln([-1,-.3,-1,-.85,-.7,-.85],'#a8afbd',.13);c.beginPath();c.moveTo(-1.25,-.25);c.lineTo(1.25,-.25);c.bezierCurveTo(1.2,.9,.8,.75,0,.75);c.bezierCurveTo(-.8,.75,-1.2,.9,-1.25,-.25);c.fillStyle='#f4f8ff';c.fill();rr(-1.35,-.4,2.7,.24,.12,'#cfdcf0');ci(-.7,.82,.15,'#ffcf1c');ci(.7,.82,.15,'#ffcf1c');for(const[a,b,r]of[[-.4,-.5,.22],[0,-.6,.28],[.45,-.48,.2]])ci(a,b,r,'#fff')},
  melon(){ci(0,0,1,'#2f8f46',.85);for(const x of[-.55,0,.55]){c.beginPath();c.ellipse(x,0,.12,.78*(1-Math.abs(x)*.5),0,0,TAU);c.fillStyle='#1d6b33';c.fill()}ci(-.4,-.4,.15,'#8fd68f')},
  tire(){ci(0,0,1,'#3a3350');ci(0,0,.55,'#8f86ad');ci(0,0,.3,'#3a3350');for(let i=0;i<8;i++){const a=i*TAU/8;ln([Math.cos(a)*.85,Math.sin(a)*.85,Math.cos(a),Math.sin(a)],'#5b5278',.12)}},
  fish(){ln([-.4,0,.6,0],'#fff',.12);for(const x of[-.1,.2,.45])ln([x,-.35,x,.35],'#fff',.1);po([.6,0,1,-.4,1,.4],'#fff');ci(-.6,0,.38,'#fff',.33);ci(-.7,-.06,.08,INK)},
  gear(){for(let i=0;i<8;i++)at(0,0,()=>rr(-.18,-1,.36,.5,.06,'#9aa3b5'),i*TAU/8);ci(0,0,.75,'#9aa3b5');ci(0,0,.3,'#5b5278')},
  fridge(){rr(-.7,-1.1,1.4,2.2,.16,'#aee3df');rr(-.7,-.35,1.4,.08,0,'#6fb7b2');rr(.35,-.85,.12,.4,.06,'#fff');rr(.35,-.1,.12,.6,.06,'#fff');rr(-.55,-.95,.12,1.8,.06,'#fff8')},
  /* treasures */
  teddy(){ci(-.45,-.8,.24,'#a86b34');ci(.45,-.8,.24,'#a86b34');ci(0,.45,.6,'#c4833f',.55);ci(-.6,.25,.22,'#a86b34');ci(.6,.25,.22,'#a86b34');ci(0,-.4,.58,'#c4833f');ci(0,-.22,.25,'#f3d9a4');ci(0,-.32,.08,INK);ci(-.22,-.5,.08,INK);ci(.22,-.5,.08,INK);ci(0,.5,.32,'#f3d9a4')},
  robot(){ln([0,-.8,0,-1.1],INK,.08);ci(0,-1.1,.12,'#e8432e');rr(-.5,-.85,1,.75,.14,'#5cc5ee');ci(-.2,-.5,.14,'#fff');ci(.2,-.5,.14,'#fff');ci(-.2,-.5,.06,INK);ci(.2,-.5,.06,INK);rr(-.6,-.02,1.2,.85,.12,'#2d8fc4');ci(0,.35,.18,'#ffcf1c');rr(-.45,.83,.3,.2,0,INK);rr(.15,.83,.3,.2,0,INK)},
  duck(){ci(-.05,.35,.8,'#ffd21f',.52);ci(.35,-.3,.46,'#ffd21f');po([.72,-.35,1.12,-.22,.72,-.1],'#ff7a1a');ci(.45,-.42,.08,INK);ci(-.25,.3,.35,'#f0b400',.24)},
  crown(){po([-.9,.6,-1,-.5,-.45,.05,0,-.8,.45,.05,1,-.5,.9,.6],'#ffcf1c');rr(-.9,.45,1.8,.3,.08,'#f0a800');ci(0,.6,.12,'#e8432e');ci(-.5,.6,.1,'#5cc5ee');ci(.5,.6,.1,'#5cc5ee');for(const[x,y]of[[-1,-.55],[0,-.85],[1,-.55]])ci(x,y,.13,'#fff3a8')}
};
const fl=k=>k.forEach((f,i)=>{const q=1-i*.3;c.beginPath();c.moveTo(0,-1.15*q+i*.12);c.bezierCurveTo(.25*q,-.5*q,.85*q,-.1*q,.68*q,.5*q+.2);c.bezierCurveTo(.5*q,1.05,-.5*q,1.05,-.68*q,.5*q+.2);c.bezierCurveTo(-.85*q,0,-.35*q,-.1*q,-.3*q,-.55*q);c.bezierCurveTo(-.1*q,-.45*q,-.05*q,-.8*q,0,-1.15*q+i*.12);c.fillStyle=f;c.fill()});
Object.assign(DR,{
  smoke(){ci(-.3,.1,.62,'#cfc9dc');ci(.35,.15,.55,'#bdb6cc');ci(0,-.3,.6,'#e4dfee')},
  coal(){ci(-.35,.1,.65,'#3a3644');ci(.38,.12,.58,'#2a2733');ci(0,-.32,.62,'#524d5f')},
  fire(){fl(['#e8432e','#ff9d1a','#fff3a8'])},bfire(){fl(['#1f4fd8','#36b6ff','#eafcff'])},
  bolt(){po([.25,-1.1,-.6,.15,-.08,.15,-.3,1.1,.62,-.22,.08,-.22],'#ffcf1c');po([.12,-.7,-.3,.02,.02,.02],'#fff8')},
  slime(){ci(0,.1,.8,'#4fd12f',.72);ci(-.55,.62,.24,'#4fd12f',.34);ci(.35,.72,.2,'#4fd12f',.36);ci(-.25,-.12,.22,'#c9ff9e');ci(.35,.2,.12,'#c9ff9e')},
  rocket(){po([-.35,.3,-.8,.8,-.35,.75],'#e8432e');po([.35,.3,.8,.8,.35,.75],'#e8432e');c.beginPath();c.moveTo(0,-1.1);c.bezierCurveTo(.6,-.5,.5,.4,.35,.75);c.lineTo(-.35,.75);c.bezierCurveTo(-.5,.4,-.6,-.5,0,-1.1);c.fillStyle='#fff';c.fill();ci(0,-.15,.22,'#5cc5ee');po([-.2,.78,.2,.78,0,1.15],'#ffb400')},
  ball(){ci(0,0,.95,'#fff');for(const[a,k]of[[0,'#e8432e'],[TAU/3,'#2d8fe0'],[TAU*2/3,'#ffcf1c']]){c.beginPath();c.moveTo(0,0);c.arc(0,0,.95,a,a+TAU/3);c.closePath();c.fillStyle=k;c.fill()}ln([0,0,.95,0],'#fff',.1);ln([0,0,-.47,.82],'#fff',.1);ln([0,0,-.47,-.82],'#fff',.1);ci(0,0,.24,'#fff');ci(-.4,-.45,.14,'#fff9')},
  guitar(){ln([.15,-.1,.65,-.95],'#6b4a22',.2);ln([.6,-.88,.75,-1.1],INK,.3);ci(-.2,.45,.6,'#d98b3a',.55);ci(.08,.02,.4,'#d98b3a',.38);ci(-.05,.25,.2,INK);ln([-.38,.72,.62,-.9],'#fff',.05)},
  dino(){c.beginPath();c.moveTo(-1.1,.55);c.quadraticCurveTo(-.5,-.5,.15,-.1);c.lineTo(.3,-.85);c.quadraticCurveTo(1.05,-1.1,1,-.5);c.lineTo(.6,-.4);c.quadraticCurveTo(.75,.3,.5,.55);c.closePath();c.fillStyle='#4fae3b';c.fill();rr(-.4,.4,.28,.55,.1,'#3c9130');rr(.2,.4,.28,.55,.1,'#3c9130');for(const[a,b]of[[-.7,-.05],[-.35,-.32],[0,-.32]])po([a-.15,b+.15,a,b-.2,a+.15,b+.12],'#ffcf1c');ci(.68,-.72,.09,INK)}
});
const TREAS=['teddy','robot','duck','crown','rocket','ball','guitar','dino'],MIX=['bag','box','pizza','can','bottle','banana','apple','paper','fish','tire'];
const item=(k,x,y,s,rot=0,sx=1,sy=1)=>at(x,y,DR[k],rot,s*sx,s*sy);

/* particles */
const junk=(x,y,n,o={})=>{for(let i=0;i<n;i++)fx.push({x,y,vx:R(-90,90)*(o.sp||1)+(o.vx||0),vy:R(-240,-60)*(o.sp||1)+(o.vy||0),g:o.g??620,r:R(4,8)*(o.s||1),k:o.k,col:o.col?pick(o.col):'#fff',a:R(TAU),va:R(-6,6),t:R(.6,1.1)*(o.t||1)})};
const dust=(x,y,n=5,col=['#fff9'])=>{for(let i=0;i<n;i++)fx.push({x:x+R(-14,14),y,vx:R(-45,45),vy:R(-40,-8),g:-10,r:R(5,11),puff:1,col:pick(col),a:0,va:0,t:R(.4,.8)})};
const confetti=(x,y,n=40)=>junk(x,y,n,{sp:2.1,s:.9,t:1.6,g:420,col:['#e8432e','#ffcf1c','#5cc5ee','#fff','#f0628d','#4fae3b']});
function fxT(d){for(const p of fx){p.t-=d;p.vy+=p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;p.a+=p.va*d}fx=fx.filter(p=>p.t>0)}
function fxD(){for(const p of fx){c.globalAlpha=cl(p.t*3);if(p.k)item(p.k,p.x,p.y,p.r*2,p.a);else if(p.puff)ci(p.x,p.y,p.r*(1.6-p.t),p.col);else at(p.x,p.y,()=>rr(-p.r/2,-p.r/2,p.r,p.r*.7,1.5,p.col),p.a)}c.globalAlpha=1}

/* pointing hand, only until the first go */
function hand(x,y){const b=Math.sin(T*5)*7;at(x+4,y+10+b,()=>{for(const[col,g]of[[INK,3],['#fff',0]]){rr(-7-g,-g,14+2*g,40+g,7+g,col);rr(-9-g,24-g,38+2*g,34+2*g,13+g,col)}ln([10,30,10,40],'#cfc8e2',2);ln([19,30,19,40],'#cfc8e2',2)},-.25)}
const shelf=(list)=>{const x=W-18;list.slice(-5).forEach((k,i)=>{ci(x-24-i*50,39,23,'#fff');item(k,x-24-i*50,40,14)})};

/* raccoon and kids */
function raccoon(x,y,s){at(x,y,()=>{ci(-13,-18,7,'#5b5278');ci(13,-18,7,'#5b5278');ci(0,-4,20,'#9d95b8',18);ci(-8,-5,8,'#3a3350',6.5);ci(8,-5,8,'#3a3350',6.5);ci(-7,-6,3.4,'#fff');ci(7,-6,3.4,'#fff');ci(-6,-6,1.7,INK);ci(6,-6,1.7,INK);ci(0,5,7,'#e6e1f2',5.5);ci(0,2,2.6,INK);ci(-17,13,5,'#5b5278');ci(17,13,5,'#5b5278')},0,s)}
function kid(x,y,n,j){const s=['#e8432e','#5cc5ee','#8a4fd0','#ff7a1a'][n%4],k=['#f5c49a','#8a5434','#d99a66','#5f3a26'][n*3%4|0],h=['#5a3420','#1f1a2c','#e0a032','#1f1a2c'][n%4],w=Math.sin(T*11+n)*.5;
  at(x,y-Math.abs(Math.sin(T*9+n))*j*26,()=>{ln([-6,-2,-6,-20],INK,7);ln([6,-2,6,-20],INK,7);rr(-13,-46,26,30,10,s);ln([-11,-38,-20,-24],k,7);ln([11,-38,21+w*7,-60],k,7);ci(0,-60,15,k);c.beginPath();c.arc(0,-62,15.5,Math.PI,TAU);c.fillStyle=h;c.fill();ci(-5,-58,2,INK);ci(5,-58,2,INK);c.beginPath();c.arc(0,-54,5,0,Math.PI);c.fillStyle='#a02a2a';c.fill()})}
