/* ---------- the truck: side view, faces right, origin on the ground ---------- */
const TK={color:'#ff7a1a',type:'side',wheel:0,top:'beacon',face:'none',horn:0,cab:0,cabc:'',pat:'none',bump:'none',puff:'none'};
/* radius and how far it lifts the truck: big mud and monster tyres sit higher */
const WR={1:[31,13],5:[27,6],12:[26,5]},wr=k=>WR[k]||[23,0];
function wheel(x,y,r,k,a){const D='#24202f',C='#e9eef5',G='#9aa5b8',ray=(n,f,o=0)=>{for(let i=0;i<n;i++)at(0,0,f,o+i*TAU/n)},ring=(q,w,f)=>{c.beginPath();c.arc(0,0,q*r,0,TAU);c.strokeStyle=f;c.lineWidth=w*r;c.stroke()},lug=(n,w,h)=>ray(n,()=>rr(-w*r/2,-r*1.03-h*r*.5,w*r,h*r+r*.12,r*.05,D)),bolts=(n,q,b,f)=>ray(n,()=>ci(0,-q*r,b*r,f));
  if(k===9){track(x,y,r*1.15,r,a);return}
  at(x,y,()=>{if(k===1)lug(13,.24,.16);if(k===5)lug(16,.17,.13);if(k===12)lug(20,.12,.1);
    ci(0,0,r,D);ring(.9,.03,'#4d475e');ring(.76,.02,'#3f394f');
    if(k===0){ci(0,0,r*.62,'#d9dee8');ring(.5,.05,G);bolts(5,.38,.08,'#7a7196');ci(0,0,r*.18,'#7a7196')}
    if(k===1){ci(0,0,r*.5,'#ff7a1a');ci(0,0,r*.38,D);ray(5,()=>rr(-r*.07,-r*.42,r*.14,r*.42,1,'#ff7a1a'));ci(0,0,r*.14,C)}
    if(k===2){ci(0,0,r*.7,C);ci(0,0,r*.6,'#3a3548');ray(5,()=>{po([-r*.1,0,-r*.17,-r*.63,r*.17,-r*.63,r*.1,0],C);po([0,0,0,-r*.63,r*.17,-r*.63,r*.1,0],G)});ci(0,0,r*.17,C);ci(0,0,r*.08,'#e8432e')}
    if(k===3){ci(0,0,r*.7,'#e0a82a');ci(0,0,r*.6,'#3a2c10');ray(10,()=>ln([0,-r*.12,-r*.09,-r*.62],'#ffd95a',r*.06));ray(10,()=>ln([0,-r*.12,r*.09,-r*.62],'#c98d15',r*.06));ci(0,0,r*.17,'#ffe88f')}
    if(k===4){ci(0,0,r*.7,'#e8202a');ci(0,0,r*.61,'#15121c');ray(7,()=>po([-r*.05,-r*.1,-r*.12,-r*.6,r*.05,-r*.6,r*.07,-r*.1],'#4a4458'));ci(0,0,r*.16,'#e8202a')}
    if(k===5){ci(0,0,r*.66,G);bolts(14,.58,.045,'#3a3548');ci(0,0,r*.48,'#23202c');ray(6,()=>rr(-r*.08,-r*.46,r*.16,r*.36,2,'#c6ff00'));ci(0,0,r*.15,G)}
    if(k===6){ci(0,0,r*.72,C);ci(0,0,r*.64,'#123a9c');ci(0,0,r*.52,'#1f5be0');ci(0,0,r*.38,'#2f86ff');ray(6,()=>po([-r*.05,-r*.1,-r*.13,-r*.34,-r*.04,-r*.63,r*.06,-r*.63,r*.05,-r*.1],C));ci(0,0,r*.12,'#fff')}
    if(k===7){ring(.8,.16,'#f7f4ec');ci(0,0,r*.6,C);ring(.46,.05,G);ci(0,0,r*.34,'#c6cfdd');ci(-r*.1,-r*.12,r*.1,'#fff')}
    if(k===8){ci(0,0,r*.66,'#6b7488');ray(8,()=>{po([-r*.1,-r*.42,0,-r*.96,r*.1,-r*.42],C);po([0,-r*.42,0,-r*.96,r*.1,-r*.42],G)});ci(0,0,r*.36,'#3a3548');po([-r*.2,r*.06,0,-r*.24,r*.2,r*.06,0,r*.22],C)}
    if(k===10){ci(0,0,r*.7,C);ci(0,0,r*.62,'#2b2735');ray(14,()=>{c.beginPath();c.moveTo(0,-r*.14);c.quadraticCurveTo(r*.22,-r*.3,r*.1,-r*.62);c.lineTo(-r*.03,-r*.62);c.quadraticCurveTo(r*.08,-r*.32,-r*.05,-r*.14);c.fillStyle='#b8c3d4';c.fill()});ci(0,0,r*.17,'#ff7a1a')}
    if(k===11){ci(0,0,r*1.12,'#39ff6a26');ci(0,0,r*.68,'#111018');ring(.66,.09,'#39ff6a');ring(.66,.03,'#d8ffe0');ray(5,()=>{po([-r*.08,0,-r*.19,-r*.6,-r*.06,-r*.6,0,-r*.2,r*.06,-r*.6,r*.19,-r*.6,r*.08,0],'#5a5468')});ci(0,0,r*.12,'#39ff6a')}
    if(k===12){ci(0,0,r*.62,'#6b7a3a');ring(.54,.05,'#4c5828');bolts(8,.38,.085,'#2c331a');ci(0,0,r*.2,'#8c9c52')}
    if(k===13){ci(0,0,r*.72,C);ring(.66,.03,G);bolts(10,.5,.085,'#3a3548');ci(0,0,r*.34,'#c6cfdd');bolts(10,.27,.035,'#6b7488');ci(0,0,r*.15,C)}
    if(k===14){ring(.86,.07,'#ffcf1c');ci(0,0,r*.66,'#8f98aa');ci(0,0,r*.58,'#1d1a26');ray(5,()=>{ln([-r*.06,-r*.12,-r*.16,-r*.56],C,r*.08);ln([r*.06,-r*.12,r*.16,-r*.56],C,r*.08)});ci(0,0,r*.17,'#e8202a');ci(0,0,r*.08,C)}
  },a)}
/* tank tracks: half is the distance from the middle to each end wheel */
function track(x,y,half,r,a){at(x,y,()=>{rr(-half-r*.55,-r,half*2+r*1.1,r*2,r,'#24202f');const p=2*half+r*.4;for(let i=0;i<Math.ceil(p*2/9);i++){const q=mod(i*9+a*r,p*2);q<p?rr(-p/2+q-3,-r-2.5,5,5,1,'#4d475e'):rr(p/2-(q-p)-3,r-2.5,5,5,1,'#4d475e')}
  rr(-half-r*.3,-r*.74,half*2+r*.6,r*1.48,r*.74,'#5b5570');const n=Math.max(2,Math.round(half*2/(r*1.15))+1);for(let i=0;i<n;i++){const X=-half+i*half*2/(n-1);ci(X,0,r*.56,'#9aa5b8');at(X,0,()=>{for(let j=0;j<5;j++)at(0,0,()=>ci(0,-r*.34,r*.08,'#3a3548'),j*TAU/5)},a);ci(X,0,r*.16,'#e9eef5')}})}
/* paint jobs: drawn inside whatever shape is clipped */
function pattern(k,x,y,w,h,col){const X=x+w,Y=y+h,wt=['#f7f4ec','#b9c4d2'].includes(col)?'#e8202a':'#fff',dk=shade(col,-.4);
  if(k==='racing'){c.fillStyle=wt;c.fillRect(x,y+h*.1,w,h*.13);c.fillRect(x,y+h*.28,w,h*.05);c.fillRect(x,Y-h*.2,w,h*.09);c.fillStyle='#15121c';c.fillRect(x,Y-h*.09,w,h*.09)}
  if(k==='checks')for(let r=0,b=y;b<Y;b+=12,r++)for(let a=x,q=0;a<X;a+=12,q++){c.fillStyle=(r+q)%2?'#15121c':'#fff';c.fillRect(a,b,12.5,12.5)}
  if(k==='hazard'){c.fillStyle='#ffcf1c';c.fillRect(x,y,w,h);for(let i=x-h;i<X;i+=34)po([i,Y,i+h,y,i+h+17,y,i+17,Y],'#15121c')}
  if(k==='flames'||k==='bflames'){const hot=['#ff7a1a','#ffcf1c','#d4a017','#c6ff00'].includes(col),L=k==='bflames'?[['#1238c4',1],['#27a5ff',.68],['#dff8ff',.36]]:[[hot?'#c4141c':'#ff5a14',1],['#ffb01c',.68],['#fff0a0',.36]];for(const[f,l]of L){c.beginPath();c.moveTo(X+2,y-2);for(let i=0;i<4;i++){const a=y+i*h/4,b=a+h/4,q=X-w*l*[.98,.66,.9,.6][i];c.bezierCurveTo(X-w*l*.45,a-h*.02,q+w*l*.3,a+h*.2,q,a+h*.05);c.bezierCurveTo(q+w*l*.12,b+h*.06,X-w*l*.4,b+h*.05,X-w*l*.3,b)}c.lineTo(X+2,Y+2);c.closePath();c.fillStyle=f;c.fill()}}
  if(k==='bolts'){c.fillStyle=shade(col,-.55);c.fillRect(x,y,w,h);const z=(o,f,t)=>{for(let q=0;q<Math.ceil(w/62);q++){const a=x+q*62+o;ln([a+34,y-4,a+16,y+h*.38,a+36,y+h*.42,a+12,Y+4],f,t);ln([a+22,y+h*.4,a+2,y+h*.7],f,t*.6)}};z(0,'#36b6ff',6);z(0,'#e6fbff',2.2)}
  if(k==='camo')for(let i=0;i<34;i++)ci(x+hash(i+3)*w,y+hash(i+41)*h,9+hash(i+7)*11,[shade(col,-.45),shade(col,.3),'#2b2a24'][i%3],6+hash(i+9)*6);
  if(k==='tiger'){for(let q=0,a=x+4;a<X;a+=17,q++){const m=y+h*(q%2?.58:.5);po([a,y-2,a+11,y-2,a+7+(q%3)*2,m,a+3,m-h*.18],'#15121c');po([a+8,Y+2,a+19,Y+2,a+13,m+h*.1,a+11,m+h*.26],'#15121c')}}
  if(k==='scales'){const z=13;for(let r=Math.ceil(h/8)+1;r>=0;r--)for(let q=-1;q<w/z+1;q++){const a=x+q*z+(r%2)*z/2,b=y+r*8-4;ci(a,b,z*.62,dk);ci(a,b-1.8,z*.52,r%3===0?shade(col,.28):col);ci(a-2,b-4,1.6,'#ffffff66')}}
  if(k==='lava'){c.fillStyle='#1b1620';c.fillRect(x,y,w,h);const p=[];for(let r=0;r<=4;r++)for(let q=0;q<=Math.ceil(w/24);q++)p.push([x+(q+(hash(r*17+q)-.5)*.8)*24,y+(r+(hash(r*7+q*3+2)-.5)*.7)*h/4]);const n=Math.ceil(w/24)+1;for(const[f,t]of[['#e8320e',5],['#ffb01c',2]])p.forEach((e,i)=>{if((i+1)%n&&hash(i+5)>.2)ln([...e,...p[i+1]],f,t);if(p[i+n]&&hash(i+90)>.3)ln([...e,...p[i+n]],f,t)})}
  if(k==='mud')for(let i=0;i<46;i++){const q=hash(i+3)**1.9;ci(x+hash(i+61)*w,Y-q*h*1.05,(1-q)*13+2,['#6b4a26','#53381b','#7d5a32'][i%3],(1-q)*10+1.6)}
  if(k==='plate'){c.fillStyle='#9aa5b8';c.fillRect(x,y,w,h);for(let r=0,b=y+6;b<Y+6;b+=10,r++)for(let q=0,a=x+4;a<X+6;a+=13,q++)at(a,b,()=>{ci(0,1,5,'#6b7488',1.9);ci(0,0,5,'#dfe6f0',1.6)},(r+q)%2?.78:-.78)}
  if(k==='claws')for(let q=0;q<Math.ceil(w/84);q++)for(let i=0;i<4;i++){const a=x+q*84+14+i*15,l=[.7,.95,.9,.65][i];po([a+12,y+h*(.5-l/2),a+17,y+h*(.5-l/2)+6,a-2,y+h*(.5+l/2),a+4,y+h*.5],'#15121c');po([a+12,y+h*(.5-l/2)+3,a+14,y+h*(.5-l/2)+7,a+1,y+h*(.5+l/2)-8,a+7,y+h*.5],'#c3ccd8')}
  if(k==='web'){const p=[X+4,y-4],R=Math.hypot(w,h),n=9,L=(i,q)=>{const a=Math.PI/2+i*(Math.PI/2+.1)/(n-1)-.05;return[p[0]+Math.cos(a)*q,p[1]+Math.sin(a)*q]};for(let i=0;i<n;i++)ln([...p,...L(i,R)],wt,1.8);for(let q=16;q<R;q+=17)for(let i=0;i<n-1;i++){const a=L(i,q),b=L(i+1,q),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];c.beginPath();c.moveTo(...a);c.quadraticCurveTo(mix(m[0],p[0],.12),mix(m[1],p[1],.12),...b);c.strokeStyle=wt;c.lineWidth=1.8;c.stroke()}}}
const AT={drum:'side',glass:'side'},kindOf=t=>AT[t]||t;
/* cab shapes: outline, glass, roof height and where the roof things sit */
const CAB=[
  {y:-122,x:76,p:()=>{c.moveTo(50,-36);c.lineTo(50,-112);c.quadraticCurveTo(50,-122,60,-122);c.lineTo(92,-122);c.quadraticCurveTo(102,-122,106,-112);c.lineTo(118,-76);c.lineTo(120,-36)},g:[[62,-110,92,-110,97,-106,107,-76,62,-76]],d:[80,-84]},
  {y:-128,x:82,p:()=>{c.moveTo(50,-36);c.lineTo(50,-120);c.quadraticCurveTo(50,-128,58,-128);c.lineTo(112,-128);c.quadraticCurveTo(121,-128,121,-119);c.lineTo(121,-36)},g:[[60,-118,84,-118,84,-74,60,-74],[90,-118,115,-118,115,-74,90,-74]],d:[102,-83]},
  {y:-120,x:68,p:()=>{c.moveTo(50,-36);c.lineTo(50,-112);c.quadraticCurveTo(50,-120,58,-120);c.lineTo(80,-120);c.quadraticCurveTo(87,-120,89,-112);c.lineTo(95,-80);c.lineTo(118,-77);c.quadraticCurveTo(127,-75,127,-64);c.lineTo(127,-36)},g:[[58,-110,80,-110,87,-78,58,-78]],d:[72,-85]},
  {y:-132,x:80,p:()=>{c.moveTo(50,-36);c.lineTo(50,-104);c.bezierCurveTo(52,-140,108,-142,118,-98);c.quadraticCurveTo(124,-72,122,-36)},o:[86,-94,25,21],d:[86,-87]},
  {y:-152,x:80,p:()=>{c.moveTo(50,-36);c.lineTo(50,-143);c.quadraticCurveTo(50,-152,59,-152);c.lineTo(100,-152);c.quadraticCurveTo(110,-152,112,-142);c.lineTo(120,-76);c.lineTo(121,-36)},g:[[60,-141,101,-141,105,-116,60,-116],[60,-106,107,-106,111,-76,60,-76]],d:[84,-84]},
  {y:-122,x:63,p:()=>{c.moveTo(50,-36);c.lineTo(50,-114);c.quadraticCurveTo(50,-122,58,-122);c.lineTo(72,-122);c.quadraticCurveTo(80,-122,86,-114);c.lineTo(126,-64);c.lineTo(128,-36)},g:[[58,-111,74,-111,104,-74,58,-74]],d:[74,-82]}];
function truck(x,y,s,o){
  const t={...TK,...o},col=t.color,dk=shade(col,-.22),lt=shade(col,.35),[r,up]=wr(t.wheel),kd=kindOf(t.type),pt=t.pat&&t.pat!=='none'?t.pat:0,K=CAB[t.cab]||CAB[0],cc=t.cabc||lt,cd=t.cabc?shade(t.cabc,-.22):col;
  at(x,y,()=>{
    ci(0,2,140,'#0003',9);
    c.save();c.translate(0,-up+(t.bob||0));
    rr(-122,-48,236,16,5,'#4a4266');
    /* body */
    c.save();c.translate(-116,-46);c.rotate(-(t.tip||0)*.75);c.translate(116,46);
    const T0=t.type==='claw'?-116:-140,shape=()=>{c.beginPath();c.roundRect(-122,T0,166,-46-T0,t.type==='claw'?[4,8,6,6]:t.type==='drum'?[46,30,30,46]:t.type==='glass'?[46,46,8,8]:[22,8,6,6])};
    if(t.type==='rear'){c.beginPath();c.moveTo(-112,T0+6);c.quadraticCurveTo(-160,-130,-156,-78);c.lineTo(-140,-50);c.lineTo(-110,-50);c.fillStyle=dk;c.fill();rr(-152,-92,34,30,6,INK)}
    shape();c.fillStyle=col;c.fill();
    c.save();shape();c.clip();
    if(pt)pattern(pt,-122,T0,166,-46-T0,col);
    if(t.type==='drum')for(let i=-1;i<6;i++){const q=-122+i*38+mod((t.roll||0)*6,38);c.beginPath();c.moveTo(q,T0);c.quadraticCurveTo(q+34,-93,q+8,-46);c.strokeStyle=shade(col,-.3);c.lineWidth=6;c.stroke()}
    else if(!pt)rr(-122,-66,166,22,0,dk);
    c.fillStyle='#ffffff55';c.fillRect(-122,T0,166,7);c.restore();
    if(t.type==='claw')for(const q of[-122,-68,-14,36])rr(q,T0-6,9,76,3,dk);
    if(kd==='side'||kd==='front'){rr(-22,T0-9,60,14,5,dk);rr(-16,T0-5,48,8,3,INK)}
    /* the window onto the load */
    const gl=t.type==='glass',wx=gl?-112:pt?-92:-108,ww=gl?146:pt?106:136,wy=gl?-131:T0===-116?-104:pt?-120:-126,wh=gl?74:T0===-116?42:pt?48:56,rad=gl?[38,38,10,10]:t.type==='drum'?24:11;
    rr(wx,wy,ww,wh,rad,'#fff');c.save();c.beginPath();c.roundRect(wx+5,wy+5,ww-10,wh-10,gl?[33,33,7,7]:t.type==='drum'?19:8);c.clip();c.fillStyle=gl?'#5a6fa8':'#3a3057';c.fillRect(-122,wy,170,wh);
    const sl=(t.crush||0)*78,bot=wy+wh-5,pk=Math.min(30,(t.packed||0)*7.5),lo=(t.loose||0)*(gl?16:12);
    if(pk)for(let i=0;i<15;i++)rr(-110+i*10,bot-pk+hash(i)*3,11,pk+4,2,['#8a5a3c','#5b5278','#4fae3b','#d63f6e','#d99a55'][i%5]);
    if(lo>0){const sq=(126-sl)/126,n=17;for(let i=0;i<n;i++){const q=hash(i+3);item(MIX[i%10],-101+i*7.8*sq,bot-pk-(q*.85+.1)*lo-3,gl?10:8.5,q*6,sq,1)}}
    if(sl)rr(wx+ww-5-sl,wy,16,wh,2,'#cdd3dc'),rr(wx+ww+11-sl,wy+wh/2-5,90,10,0,'#8f98aa');
    if(gl){po([-84,wy,-62,wy,-92,wy+wh,-114,wy+wh],'#fff3');po([-50,wy,-42,wy,-72,wy+wh,-80,wy+wh],'#fff3')}
    c.restore();
    if(t.type==='claw'&&lo>0)for(let i=0;i<9;i++)item(MIX[(i*3)%10],-104+i*17,T0-hash(i)*lo*.35,11,hash(i)*6);
    c.restore();
    /* exhaust stack */
    if(t.puff&&t.puff!=='none'){rr(43,-150,9,80,3,'#cdd3dc');rr(41,-156,13,9,3,'#8f98aa')}
    /* cab */
    const out=()=>{c.beginPath();K.p();c.closePath()};out();c.fillStyle=cc;c.fill();
    c.save();out();c.clip();if(pt)pattern(pt,48,K.y,82,-36-K.y,t.cabc||col);else{c.fillStyle=cd;c.fillRect(48,-60,84,26)}c.restore();
    if(K.o){ci(K.o[0],K.o[1],K.o[2]+3,'#fff',K.o[3]+3);ci(K.o[0],K.o[1],K.o[2],'#bdeafc',K.o[3]);po([74,-111,84,-114,72,-78,66,-84],'#fff9')}
    else for(const g of K.g){c.beginPath();for(let i=0;i<g.length;i+=2)c.lineTo(g[i],g[i+1]);c.closePath();c.strokeStyle='#fff';c.lineWidth=pt?6:0.01;c.lineJoin='round';c.stroke();po(g,'#bdeafc');const a=g[0],b=g[1],h=g[g.length-1]-b;po([a+4,b,a+13,b,a+4,b+h,a,b+h,a,b+h*.5],'#fff9')}
    if(t.driver!==0){const[a,b]=K.d;ci(a,b,8,'#e0a87a');c.beginPath();c.arc(a,b-3,9,Math.PI,TAU);c.fillStyle='#e8432e';c.fill();rr(a,b-5,13,4,2,'#e8432e')}
    rr(112,-54,10,12,4,'#fff3a8');rr(108,-40,18,9,4,'#d9dee8');
    /* roof: a face sits toward the front, everything else behind it */
    const X=K.x,Y=K.y,on=Math.sin(T*9)>0,F=t.face,hx=X-2,e1=X+16,e2=X+36,eye=(q,y,r,ic='#15121c')=>{ci(q,y,r,'#fff');ci(q+r*.3,y+Math.sin(T*2)*r*.1,r*.45,ic)};
    if(F==='eyes'){eye(e1,Y-2,11);eye(e2,Y-2,11)}
    if(F==='angry'){for(const q of[e1,e2]){ci(q,Y-2,11,'#ffe14a');ci(q+3,Y-1,4.5,'#c4141c');ci(q+3.5,Y-1,2.2,'#15121c')}po([e1-13,Y-17,e1+12,Y-9,e1+12,Y-3,e1-13,Y-9],'#15121c');po([e2-12,Y-9,e2+13,Y-17,e2+13,Y-9,e2-12,Y-3],'#15121c');rr(82,-60,42,20,6,'#15121c');for(let q=0;q<5;q++)rr(85+q*7.6,-57,6,14,1.5,'#dfe6f0');ln([85,-50,121,-50],'#15121c',2)}
    if(F==='teeth'){po([82,-58,122,-58,124,-38,86,-38],'#a0141c');for(let i=0;i<4;i++){po([84+i*10,-58,94+i*10,-58,89+i*10,-49],'#fff');po([87+i*10,-38,97+i*10,-38,92+i*10,-46],'#fff')}po([84,-70,104,-66,102,-62,86,-65],'#15121c')}
    if(F==='shark'){c.beginPath();c.moveTo(62,-40);c.quadraticCurveTo(92,-70,126,-66);c.lineTo(126,-37);c.quadraticCurveTo(94,-34,62,-40);c.fillStyle='#c4141c';c.fill();c.strokeStyle='#15121c';c.lineWidth=2.5;c.stroke();for(let i=0;i<7;i++){const q=i/7,a=72+i*8,b=-47-q*17;po([a,b,a+8,b-2.4,a+4.4,b+8+q*3],'#fff');po([a,-38.5,a+8,-37.5,a+4,-46],'#fff')}ci(114,-74,5.5,'#fff');ci(115.5,-74,2.6,'#15121c');ln([107,-81,121,-77],'#15121c',3);for(const q of[54,59,64])ln([q,-64,q-3,-50],'#15121c',2)}
    if(F==='shades'){ln([e1-14,Y-9,e2+12,Y-9],'#15121c',5);for(const q of[e1-11,e2-9]){rr(q,Y-14,21,16,[3,3,9,9],'#15121c');ln([q+5,Y-9,q+10,Y-3],'#7fd0ff',3)}c.beginPath();c.moveTo(94,-48);c.quadraticCurveTo(108,-40,118,-52);c.strokeStyle='#15121c';c.lineWidth=3;c.stroke()}
    if(F==='cyclops'){ci(X+24,Y-6,17,'#fff');ci(X+28,Y-6+Math.sin(T*2)*1.5,9,'#e8202a');ci(X+29,Y-6+Math.sin(T*2)*1.5,5,'#15121c');ci(X+26,Y-10,2.4,'#fff');for(const q of[-1,1])ln([X+14,Y-6+q*4,X+9,Y-6+q*7],'#ff9aa0',1.5);po([82,-58,122,-58,124,-38,86,-38],'#a0141c');for(let i=0;i<4;i++)po([84+i*10,-58,94+i*10,-58,89+i*10,-46],'#fff')}
    if(F==='robot'){rr(X+4,Y-18,44,20,7,'#6b7488');rr(X+9,Y-13,35,10,5,'#15121c');const q=X+16+(Math.sin(T*3)*.5+.5)*20;ci(q,Y-8,8,'#ff2a3a55');rr(q-6,Y-11,12,6,3,'#ff2a3a');ln([X+12,Y-18,X+8,Y-30],'#6b7488',3);ci(X+8,Y-31,3.5,on?'#39ff6a':'#1f7a3a');rr(84,-60,38,20,4,'#6b7488');for(let i=0;i<5;i++)rr(88+i*7,-57,4,14,1,i%2===Math.floor(T*4)%2?'#36e0ff':'#15121c')}
    if(F==='ninja'){const w=Math.sin(T*7)*5;po([X+2,Y-9,X-24,Y-20+w,X-20,Y-9+w],'#c4141c');po([X+2,Y-6,X-26,Y-4-w,X-18,Y+3-w],'#8f0f16');rr(X,Y-16,48,19,8,'#15121c');rr(X,Y-14,48,4,0,'#c4141c');for(const q of[e1,e2]){po([q-8,Y-8,q+8,Y-5,q+6,Y,q-6,Y],'#fff');ci(q+2,Y-3,2.6,'#15121c')}}
    if(F==='monster'){[[X+10,-14],[X+26,-24],[X+42,-13]].forEach(([q,l],i)=>{ln([q-2,Y+2,q,Y+l],'#2f9e2a',6);ci(q,Y+l,9,'#4fd12f');ci(q+1,Y+l,6.4,'#fff');ci(q+3+Math.sin(T*2+i),Y+l,3,'#15121c')});po([80,-60,124,-60,122,-37,86,-40],'#3a0f3f');for(let i=0;i<5;i++)po([82+i*8.4,-60,90+i*8.4,-60,86+i*8.4,i%2?-52:-44],'#f4ffd8');po([90,-40,100,-39,95,-49],'#f4ffd8');po([108,-38,118,-38,113,-49],'#f4ffd8')}
    const tp=t.top,B1='#15121c';
    if(tp==='beacon'){rr(hx-12,Y-6,24,6,2,B1);rr(hx-8,Y-17,16,12,[7,7,0,0],on?'#ffe27a':'#ff9d1a');if(on)ci(hx,Y-11,19,'#ffcf1c55')}
    if(tp==='siren'){rr(hx-18,Y-7,40,7,2,B1);rr(hx-16,Y-16,17,10,3,on?'#ff8a7a':'#c4301d');rr(hx+3,Y-16,17,10,3,on?'#2d6fc4':'#8fd3ff');ci(hx+(on?-8:12),Y-11,18,on?'#ff5a4a44':'#5cc5ee55')}
    if(tp==='lightbar'){for(const q of[-14,22])ln([hx+q,Y,hx+q,Y-8],B1,4);rr(hx-20,Y-20,50,13,4,B1);for(let i=0;i<5;i++)rr(hx-17+i*9.4,Y-17,7.4,7.4,2,'#fffbe0');ci(hx+5,Y-13,26,'#fff8c022')}
    if(tp==='flag'||tp==='pirate'){const w=Math.sin(T*6)*4,b=tp==='pirate';ln([hx-10,Y,hx-10,Y-58],'#8f98aa',4);if(b){po([hx-10,Y-58,hx+16,Y-60+w,hx+36,Y-56-w,hx+36,Y-26-w,hx+16,Y-30+w,hx-10,Y-28],B1);const u=hx+13,v=Y-45;ln([u-9,v+4,u+9,v+12],'#fff',3);ln([u+9,v+4,u-9,v+12],'#fff',3);ci(u,v,7.5,'#fff');rr(u-4,v+4,8,6,2,'#fff');ci(u-3,v,2,B1);ci(u+3,v,2,B1)}else{po([hx-10,Y-58,hx+34+w,Y-44,hx-10,Y-30],'#e8202a');po([hx-10,Y-50,hx+14,Y-44,hx-10,Y-38],'#fff')}}
    if(tp==='fin'){c.beginPath();c.moveTo(hx-22,Y+2);c.quadraticCurveTo(hx-12,Y-36,hx+20,Y-42);c.quadraticCurveTo(hx+8,Y-20,hx+20,Y+2);c.closePath();c.fillStyle='#7f93b0';c.fill();c.beginPath();c.moveTo(hx+2,Y+2);c.quadraticCurveTo(hx+2,Y-22,hx+20,Y-42);c.quadraticCurveTo(hx+8,Y-20,hx+20,Y+2);c.fillStyle='#5f7290';c.fill()}
    if(tp==='spikes')for(let i=0;i<5;i++){const q=hx-22+i*11,h=[17,26,32,26,17][i];po([q-6,Y+1,q,Y-h,q+6,Y+1],'#e9eef5');po([q,Y+1,q,Y-h,q+6,Y+1],'#8f98aa')}
    if(tp==='dino')item('dino',hx,Y-22,25);
    if(tp==='rocket'){for(const[a,b]of[[-2,-9],[2,-23]]){const u=hx+a,v=Y+b;at(u-26,v,()=>item('fire',-7-Math.sin(T*30)*2,0,8+Math.sin(T*23)*2,-Math.PI/2));rr(u-24,v-6,36,12,4,'#e9eef5');rr(u-24,v,36,6,[0,0,4,4],'#b4bfd0');po([u+11,v-6,u+28,v,u+11,v+6],'#e8202a');rr(u-28,v-5,6,10,2,'#4a4458');rr(u-8,v-6,5,12,0,'#e8202a')}rr(hx-14,Y-4,24,5,1,B1)}
    if(tp==='radar'){ln([hx,Y,hx,Y-14],'#8f98aa',5);const q=Math.cos(T*2.2);at(hx,Y-26,()=>{c.beginPath();c.ellipse(0,0,Math.max(3,17*Math.abs(q)),15,0,0,TAU);c.fillStyle=q>0?'#dfe6f0':'#9aa5b8';c.fill();c.beginPath();c.ellipse(0,0,Math.max(2,11*Math.abs(q)),10,0,0,TAU);c.fillStyle=q>0?'#b4bfd0':'#7f8aa0';c.fill();ln([0,0,q*20,-3],'#e8202a',3);ci(q*20,-3,3,on?'#ff6a5a':'#e8202a')})}
    if(tp==='cannon'){rr(hx-15,Y-8,30,8,3,B1);ci(hx-3,Y-12,9,'#c4141c');at(hx-3,Y-14,()=>{rr(0,-5,30,10,2,'#e8202a');rr(26,-7,9,14,2,'#ffcf1c');rr(4,-5,4,10,0,'#8f0f16')},-.42+Math.sin(T*1.2)*.12)}
    if(tp==='rotor'){ln([hx,Y,hx,Y-17],'#8f98aa',5);rr(hx-9,Y-6,18,7,3,B1);const w=Math.cos(T*20)*50;ln([hx-w,Y-18,hx+w,Y-18],B1,5);ci(hx,Y-18,50,'#ffffff2e',4);ci(hx,Y-18,4.5,'#e8202a')}
    if(tp==='laser'){rr(hx-13,Y-7,26,8,3,B1);ci(hx,Y-14,10,'#4a4458');at(hx,Y-15,()=>{rr(2,-4,28,8,2,'#8f98aa');for(const q of[9,16,23])rr(q,-6,3,12,1,'#36e0ff');ci(32,0,4.5,'#39ff6a');if(Math.sin(T*4)>.3){ln([36,0,74,0],'#39ff6a66',7);ln([36,0,74,0],'#eaffee',2.4)}},-.2)}
    if(tp==='horns'){for(const q of[-1,1]){c.beginPath();c.moveTo(hx+q*4,Y+2);c.bezierCurveTo(hx+q*30,Y+2,hx+q*36,Y-12,hx+q*29,Y-34);c.bezierCurveTo(hx+q*28,Y-18,hx+q*20,Y-12,hx+q*4,Y-12);c.closePath();c.fillStyle=q<0?'#d8c08a':'#f3e3b8';c.fill();po([hx+q*29,Y-34,hx+q*33,Y-19,hx+q*28,Y-18],'#5a4630')}rr(hx-8,Y-13,16,15,4,'#6b4a26')}
    c.restore();
    const a=t.roll||0;if(t.wheel===9){track(-60,-r,32,r,a);track(86,-r,16,r,a)}else for(const q of[-86,-34,86])wheel(q,-r,r,t.wheel,a);
    /* the front */
    const B=t.bump,by=-up,St='#e9eef5',Sd='#8f98aa',Bk='#15121c';
    if(B==='bar'){ln([124,by-70,135,by-64,135,by-24,124,by-20],Bk,8);ln([124,by-70,135,by-64,135,by-24,124,by-20],'#5a5468',4);ln([135,by-44,120,by-44],Bk,6);ci(138,by-57,6,'#ffcf1c');ci(139,by-57,3.5,'#fffbe0')}
    if(B==='plow'){ln([112,by-26,138,by-26],INK,7);c.beginPath();c.moveTo(136,by-66);c.quadraticCurveTo(122,by-30,146,-3);c.lineTo(156,-3);c.quadraticCurveTo(136,by-32,150,by-66);c.closePath();c.fillStyle='#ffcf1c';c.fill();ln([146,-4,156,-4],INK,4)}
    if(B==='lights')for(let i=0;i<3;i++){ci(124,by-66+i*17,8,INK);ci(126,by-66+i*17,6,'#fff3a8');ci(130,by-66+i*17,12,'#fff3a833')}
    if(B==='horns'){for(const q of[0,1]){c.beginPath();c.moveTo(112+q*8,by-66);c.quadraticCurveTo(138+q*8,by-64,140+q*9,by-92);c.quadraticCurveTo(126+q*8,by-78,110+q*8,by-78);c.closePath();c.fillStyle=q?'#f3e3b8':'#d8c08a';c.fill()}}
    if(B==='ram'){rr(116,by-62,14,40,3,'#5a5468');for(let i=0;i<4;i++){const q=by-59+i*10;po([129,q,150,q+4.5,129,q+9],St);po([129,q+4.5,150,q+4.5,129,q+9],Sd)}for(const q of[by-56,by-29])ci(122,q,2.2,St)}
    if(B==='drill'){rr(114,by-58,12,32,3,Bk);c.save();c.beginPath();c.moveTo(125,by-60);c.lineTo(168,by-42);c.lineTo(125,by-24);c.closePath();c.fillStyle='#b4bfd0';c.fill();c.clip();for(let i=-1;i<6;i++){const q=125+mod(i*10+T*26,60);ln([q,by-62,q-9,by-20],'#6b7488',3.4)}c.fillStyle='#ffffff55';c.fillRect(124,by-54,46,5);c.restore()}
    if(B==='saw'){ln([112,by-34,136,by-34],Bk,8);at(143,by-34,()=>{c.beginPath();for(let i=0;i<16;i++){const q=i*TAU/16;c.lineTo(Math.cos(q)*24,Math.sin(q)*24);c.lineTo(Math.cos(q+.12)*18,Math.sin(q+.12)*18)}c.closePath();c.fillStyle=St;c.fill();ci(0,0,14,'#b4bfd0');for(let i=0;i<4;i++)at(0,0,()=>ci(0,-9,2.4,Bk),i*TAU/4);ci(0,0,4.5,'#e8202a')},T*7)}
    if(B==='jaws'){const q=(Math.sin(T*3)*.5+.5)*.32;ci(122,by-42,8,Bk);for(const m of[-1,1])at(122,by-42,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(12,m*26,40,m*14);c.lineTo(38,m*7);c.quadraticCurveTo(18,m*14,8,0);c.closePath();c.fillStyle=m<0?'#ff9d1a':'#d97a0a';c.fill();for(let i=0;i<3;i++)po([16+i*8,m*(15-i*1.2),23+i*8,m*(13-i*1.5),18+i*8,m*5],St)},m*q)}
    if(B==='hook'){rr(114,by-56,18,20,4,Bk);ci(124,by-46,7,'#c9a24a');ln([128,by-43,140,by-40],'#c9a24a',3);c.beginPath();c.arc(145,by-30,8,-Math.PI*.6,Math.PI*.75);c.strokeStyle='#e8202a';c.lineWidth=5;c.lineCap='round';c.stroke()}
  },0,s*(t.dir||1),s)}
/* what comes out of the stack */
const puffs=(x,y,s,dir,o)=>{if(!o.puff||o.puff==='none')return;fx.push({x:x+dir*47*s,y:y-(156+wr(o.wheel)[1])*s,vx:-dir*R(20,60),vy:R(-90,-50),g:-14,r:R(5,8)*s,k:o.puff,a:/gear|fish|can/.test(o.puff)?R(6):0,va:/gear|fish|can/.test(o.puff)?R(-3,3):0,t:R(.9,1.5)})};
/* arm per truck type: where it is fixed, where it empties, where the bin sits when it stops */
const ARM={side:{a:[22,-66],b:[8,-172],k:[40,-90],off:22},front:{a:[34,-84],b:[12,-186],k:[190,-190],off:172},rear:{a:[-122,-128],b:[-146,-128],k:[-190,-90],off:-176},claw:{a:[46,-164],b:[-40,-196],k:[-40,-150],off:-34}};
function arm(ax,ay,bx,by,type,bend=1){const d=Math.hypot(bx-ax,by-ay)||1,l=Math.max(62,d/2+4),h=Math.sqrt(Math.max(0,l*l-d*d/4)),ex=(ax+bx)/2+(by-ay)/d*h*bend,ey=(ay+by)/2-(bx-ax)/d*h*bend;ln([ax,ay,ex,ey,bx,by],INK,15);ln([ax,ay,ex,ey,bx,by],type==='claw'?'#ffcf1c':'#cdd3dc',9);ci(ax,ay,9,INK);ci(ex,ey,8,INK);ci(ex,ey,3.5,'#fff')}
function bin(x,y,s,col,o={}){at(x,y,()=>{if(!o.air)ci(0,1,25,'#0003',5);po([-21,-56,21,-56,17,-4,-17,-4],col);po([5,-56,21,-56,17,-4,6,-4],shade(col,-.2));for(const q of[-10,0,10])ln([q,-46,q*.86,-12],shade(col,-.3),2.5);ci(-13,-3,5,INK);ci(13,-3,5,INK);if(o.full&&!o.coon){ci(-9,-60,10,'#4a4266');ci(6,-62,11,'#5b5278')}if(o.coon)raccoon(0,-66,.85);at(-22,-57,()=>rr(-2,-5,48,8,4,shade(col,-.3)),o.lid?-1.1:o.full?-.35:0)},o.rot||0,s)}
