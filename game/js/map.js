/* ================= THE TOWN MAP ================= */
const LM={homes:(x,y)=>house(x,y,1),shops:(x,y)=>shop(x,y,'pizza','#ffd98a','#e8432e'),lake:(x,y)=>house(x,y,5),farm:barn,forest:cabin,train:station,blossom:(x,y)=>{leafy(x-60,y,1.2,'#ff9dc4','#ffd0e2');leafy(x+50,y,1.4,'#ff9dc4','#ffd0e2')},school,civic:firehouse,city:(x,y)=>{tower(x-60,y,0);tower(x+70,y+10,3)}};
function map(lit){
  let segs=null,goal=-1,side=0,mv=1,grow=lit>=0?0:1,idle=0,hold=0,party=allDone()&&load()<.1?.01:0,boom=0,trees=null,key='',tip=0;
  const dp=()=>np(10),gp=()=>np(9),want=()=>load()>=8||allDone()&&load()>0;
  const plant=()=>{const k=W+'|'+H;if(k===key)return;key=k;trees=[];const pts=[];ST.forEach((s,e)=>{for(let t=0;t<=1;t+=.1)pts.push(on(e,t))});const lk=lake(),d=dp();for(let i=0;i<420&&trees.length<70;i++){const x=hash(i*1.7+3)*W,y=24+hash(i*2.9+8)*(H-24);if(pts.every(p=>Math.hypot(p[0]-x,p[1]-y+8)>58)&&Math.hypot((x-lk[0])/lk[2],(y-lk[1])/lk[3])>1.25&&Math.hypot(x-d[0],y-d[1])>86&&trees.every(q=>Math.hypot(q[0]-x,q[1]-y)>24))trees.push([x,y,i])}trees.sort((a,b)=>a[1]-b[1])};
  const lake=()=>{const p=np(1),q=np(4);return W>H?[(p[0]+q[0])/2,(p[1]+q[1])/2,(q[0]-p[0])*.3,H*.2]:[(p[0]+q[0])/2,(p[1]+q[1])/2,W*.185,(p[1]-q[1])*.25]};
  const go=e=>{const r=route(pos,e);segs=r.segs;goal=e;side=r.side;S.tap();S.horn(mine.horn);idle=0;tip=1};
  const strip=(e,t0,t1,w,col)=>{const p=[];for(let i=0;i<=6;i++)p.push(...on(e,mix(t0,t1,i/6)));ln(p,col,w)};
  return{
    down(x,y){idle=0;if(party){if(party>2.5)newDay();return}
      const g=gp(),d=dp();if(Math.hypot(x-g[0],y-g[1]+16)<46){hold=.01;return}
      if(Math.hypot(x-d[0],y-d[1])<66){if(load()>0)go(DUMP);else S.boing();return}
      let b=-1,m=64;for(let e=0;e<NS;e++)for(let t=.12;t<=.88;t+=.095){const p=on(e,t),q=Math.hypot(p[0]-x,p[1]-y);if(q<m){m=q;b=e}}
      if(b>=0)go(b)},
    up(){hold=0},
    tick(d){idle+=d;grow=Math.min(1,grow+d*.75);
      if(hold&&(hold+=d)>2){hold=0;S.yay();newDay();return}
      if(segs){let m=d*Math.max(230,Math.min(W,H)*.75);while(m>0&&segs.length){const s=segs[0],L=len(s[0]),l=Math.abs(s[2]-s[1])*L,dr=Math.sign(s[2]-s[1]);const a=on(s[0],s[1]);if(l<=m){m-=l;s[1]=s[2];pos={e:s[0],t:s[2]};segs.shift()}else{s[1]+=dr*m/L;m=0;pos={e:s[0],t:s[1]}}const b=on(pos.e,pos.t);if(Math.abs(b[0]-a[0])>.6)mv=b[0]>a[0]?1:-1}
        if(!segs.length){segs=null;toStreet(goal,side)}}
      engine(segs?.7:.06,.8);
      if(party){party+=d;if((boom-=d)<0){boom=R(.25,.6);const x=R(W*.1,W*.9),y=R(H*.08,H*.6);confetti(x,y,26);noise(.35,R(500,1200),.25,'lowpass',120);tone(R(500,900),.3,'triangle',.08,200)}}},
    draw(){plant();c.fillStyle='#86cf60';c.fillRect(0,0,W,H);for(let i=0;i<26;i++)ci(hash(i+5)*W,hash(i+31)*H,30+hash(i)*50,'#7cc557',18+hash(i)*26);
      const d=dp();ci(d[0],d[1]+10,92,'#c79a62',58);ci(d[0],d[1]+8,80,'#e0b97e',48);
      const lk=lake();ci(lk[0],lk[1],lk[2]+9,'#f1d29c',lk[3]+9);ci(lk[0],lk[1],lk[2],'#4fb6e6',lk[3]);ci(lk[0]-6,lk[1]-5,lk[2]*.78,'#6fcaf2',lk[3]*.74);
      const bright=(e,i)=>has(e,i)&&(e!==lit||grow*(ST[e].n+1)>i+1);
      for(let e=0;e<NS;e++){strip(e,.02,.98,86,'#b3a98f')}
      for(let e=0;e<NS;e++)for(let i=0;i<ST[e].n;i++)if(bright(e,i))strip(e,mix(.02,.98,i/ST[e].n),mix(.02,.98,(i+1)/ST[e].n),88,'#a4ea72');
      ST.forEach((s,e)=>strip(e,0,1,30,'#fff6e6'));ST.forEach((s,e)=>strip(e,0,1,23,'#6d6686'));ST.forEach((s,e)=>{for(let t=.08;t<.95;t+=.12)strip(e,t,t+.045,2.4,'#fff3a8')});
      const A=[];const add=(y,f)=>A.push([y,f]);
      for(const[x,y,i]of trees)add(y,()=>i%3?leafy(x,y,.27,'#4fae3b','#7cce5c'):pine(x,y,.27));
      for(let e=0;e<NS;e++){const s=ST[e];
        [[.22,1],[.78,1],[.2,-1],[.8,-1]].forEach(([t,q],j)=>{const p=on(e,t),v=nrm(e,t),x=p[0]+v[0]*q*33,y=p[1]+v[1]*q*33+9,i=Math.min(s.n-1,Math.floor(t*s.n)),b=bright(e,i),k=e*4+j;add(y,()=>{const pop=e===lit&&b?1+.35*Math.max(0,1-Math.abs(grow*(s.n+1)-i-1.5)):1;at(x,y,()=>{rr(-10,-14,20,14,2,b?HC[k%6]:'#cfc8c4');po([-13,-14,0,-25,13,-14],b?['#a5432f','#4a4f8a','#7a4a34'][k%3]:'#8f8790');rr(-3,-9,6,9,1,b?'#e8432e':'#8f8790');rr(4,-11,4,4,0,party?'#fff3a8':b?'#fff':'#e9e4e0');if(b){ci(-15,-1,2.6,'#ff7aa8');ci(15,0,2.6,'#ffcf1c')}},0,pop)})});
        {const p=on(e,.5),v=nrm(e,.5),q=Math.abs(v[1])>.5?(v[1]>0?-1:1):(p[0]>=W/2-4?-1:1)*Math.sign(v[0]),x=p[0]+v[0]*q*42,y=p[1]+v[1]*q*34+10;add(y,()=>at(x,y,()=>LM[s.k](0,0),0,.26))}
        for(let i=0;i<s.n;i++)if(!has(e,i)){const t=mix(.14,.86,(i+.5)/s.n),p=on(e,t),v=nrm(e,t),q=v[1]>=0?1:-1,x=p[0]+v[0]*q*17,y=p[1]+v[1]*q*17+9;add(y+3,()=>bin(x,y-Math.max(0,Math.sin(T*3+i*1.3+e))*2.5,.36,['#2f8f46','#2d6fc4','#8a4fd0'][i%3],{full:1}))}}
      const g=gp();add(g[1]+16,()=>at(g[0],g[1]+18,()=>depot(0,0,segs||pos.e!==GATE?1:.0),0,.36));
      const gl=want();if(gl)ci(d[0],d[1]-4,62+Math.sin(T*4)*7,'#ffe27a99',50+Math.sin(T*4)*6);
      add(d[1]+20,()=>{for(let n=0;n<26*day().pile+12;n++){const q=hash(n+2),r=hash(n+40);item([...MIX,'tv','couch','gear'][n%13],d[0]-22+(q-.5)*76*(1-r*.7),d[1]+10-r*(18+34*day().pile),8,hash(n+7)*6)}ln([d[0]+42,d[1]+18,d[0]+42,d[1]-26],INK,3);rr(d[0]+18,d[1]-52,48,32,6,'#ffcf1c');at(d[0]+42,d[1]-25,()=>truck(0,0,.13,{color:'#e8432e',tip:.75,top:'none',driver:0}))});
      const p=on(pos.e,pos.t);add(p[1]+9,()=>truck(p[0],p[1]+7+(segs?Math.sin(T*20)*.7:0),.235,{...mine,dir:mv,loose:day().loose,packed:day().packed,roll:segs?T*9:0}));
      A.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
      boat(lk[0]+Math.sin(T*.12)*lk[2]*.5,lk[1]+4,.55,'#e8432e');
      if(hold)c.beginPath(),c.arc(g[0],g[1]-10,40,-TAU/4,-TAU/4+TAU*cl(hold/2)),c.strokeStyle='#e8432e',c.lineWidth=7,c.stroke();
      if(party){const q=Math.min(5,Math.floor(party*2));for(let i=0;i<q;i++)kid(W/2+(i-2)*46,H*.55+(i%2)*10,i,1);item('crown',W/2,H*.55-128+Math.sin(T*3)*5,28)}
      fxD();
      if(party>4)hand(W/2,H*.62);
      else if(!segs&&!party&&grow>=1&&(idle>(tip||day().n||count(0)?5:.6))){if(gl)hand(d[0]-6,d[1]);else{const e=nearest(pos);if(e>=0){const q=on(e,.5);hand(q[0],q[1])}}}
      else if(gl&&!segs&&!party&&grow>=1&&idle>.8)hand(d[0]-6,d[1])},
    spot(){return on(pos.e,pos.t)}}}
