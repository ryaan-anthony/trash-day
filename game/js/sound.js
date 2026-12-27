/* ---------- sound ---------- */
let A,out,nb,eng;
function audio(){
  if(A){if(A.state!=='running')A.resume().catch(()=>{});return}
  try{
    A=new (window.AudioContext||window.webkitAudioContext)();
    out=A.createDynamicsCompressor();const m=A.createGain();m.gain.value=.8;out.connect(m).connect(A.destination);
    nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const g=A.createGain(),f=A.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=190;
    const o=A.createOscillator(),o2=A.createOscillator(),n=A.createBufferSource(),ng=A.createGain();
    o.type='sawtooth';o2.type='square';o.frequency.value=42;o2.frequency.value=63;n.buffer=nb;n.loop=true;ng.gain.value=.7;
    o.connect(f);o2.connect(f);n.connect(ng).connect(f);f.connect(g).connect(out);o.start();o2.start();n.start();eng={g,o,o2,f};for(const n in raw)decode(n);
  }catch(e){A=null}
}
/* real recordings, decoded after the first touch */
const SND=['idle','drive','work','crash0','crash1','crash2','clank0','clank1','clank2','crunch0','crunch1','pour','hydu','hydd','brake','horn0','horn1','horn2','horn3','horn4','horn5','horn6','horn7','bark','cheer','door'],LOOP={idle:4.32054,drive:4.34034,work:4.34694},raw={},buf={};
for(const n of SND)fetch('sound/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b){raw[n]=b;if(A)decode(n)}}).catch(()=>{});
function decode(n){const b=raw[n];if(!b)return;delete raw[n];try{A.decodeAudioData(b,q=>{buf[n]=q;if(LOOP[n])startLoop(n)},()=>{})}catch(e){}}
const LG={};
function startLoop(n){const q=A.createBufferSource(),g=A.createGain();q.buffer=buf[n];q.loop=true;q.loopStart=.2;q.loopEnd=.2+LOOP[n];g.gain.value=0;q.connect(g).connect(out);q.start(0,.2);LG[n]={q,g}}
const vary=n=>n+(Math.random()*({crash:3,clank:3,crunch:2}[n])|0);
function play(n,v=1,rate=1,max=0){if(!A||!buf[n])return false;const t=A.currentTime,q=A.createBufferSource(),g=A.createGain();q.buffer=buf[n];q.playbackRate.value=rate;g.gain.value=v;q.connect(g).connect(out);q.start(t);if(max){g.gain.setValueAtTime(v,t+max);g.gain.linearRampToValueAtTime(0,t+max+.16);q.stop(t+max+.2)}return true}
/* v is speed, w is how hard the arm and crusher are working. The engine climbs through three gears. */
let rev=0,revT=0;
function engine(v,soft=1,w=0){if(!A)return;v=cl(v);const t=A.currentTime,all=LG.idle&&LG.drive&&LG.work;
  if(eng){const u=all?0:v;eng.g.gain.setTargetAtTime(u<.01?0:(.1+.2*u)*soft,t,.12);eng.o.frequency.setTargetAtTime(36+40*v,t,.2);eng.o2.frequency.setTargetAtTime(54+61*v,t,.2);eng.f.frequency.setTargetAtTime(150+260*v*soft,t,.2)}
  if(!all)return;
  const d=cl(t-revT,0,.1);revT=t;rev+=cl(v-rev,-1.3*d,.5*d);
  const go=cl((rev-.14)/.3),gear=Math.min(2,Math.floor(rev*3)),sl=rev*3-gear,on=v<.001?0:soft,set=(n,g,r)=>{LG[n].g.gain.setTargetAtTime(g*on,t,.09);LG[n].q.playbackRate.setTargetAtTime(r,t,.07)};
  set('idle',.34*(1-go*.8)*(1-w*.6),1+rev*.25+w*.1);set('drive',.5*go*(1-w*.5),.84+gear*.07+sl*.26);set('work',.55*w,1+w*.05)}
function tone(f,d=.2,type='sine',v=.2,f2=f,w=0){if(!A)return;const t=A.currentTime+w,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05)}
function noise(d=.2,f=800,v=.3,type='lowpass',f2=f,w=0,q=1){if(!A)return;const t=A.currentTime+w,s=A.createBufferSource(),b=A.createBiquadFilter(),g=A.createGain();s.buffer=nb;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(out);s.start(t,Math.random());s.stop(t+d+.05)}
const S={
  horn(k=0){if(S.on){try{S.on.stop()}catch(e){}S.on=null}
    if(A&&buf['horn'+k]){const q=A.createBufferSource(),g=A.createGain();q.buffer=buf['horn'+k];g.gain.value=[.85,.75,.85,.8,.85,.7,.6,.95][k];q.connect(g).connect(out);q.start();S.on=q;return}
    for(const f of[185,233])tone(f,.7,'sawtooth',.14)},
  bark(){if(play('bark',.7,R(.92,1.08)))return;for(const w of[0,.2]){tone(420,.11,'sawtooth',.16,190,w);noise(.09,1100,.2,'bandpass',500,w)}},
  chirp(){for(let i=0;i<4;i++)tone(R(2300,3000),.07,'sine',.07,R(3200,3900),i*.07)},
  door(){if(play('door',.7))return;for(let i=0;i<9;i++)noise(.06,R(700,1300),.16,'bandpass',600,i*.075,4)},
  hyd(d=.6,up=1){if(play(up?'hydu':'hydd',.42,up?1:1.05,d+.1))return;tone(up?170:300,d,'sawtooth',.045,up?300:160);noise(d,1400,.05,'bandpass',up?2200:1000,0,4)},
  hiss(){if(play('brake',.55,R(.94,1.06)))return;noise(.4,5000,.13,'highpass',2500)},
  clank(){if(play(vary('clank'),.65,R(.94,1.08)))return;for(const f of[310,467,733,1130])tone(f*R(.94,1.06),.28,'triangle',.09,f*.97);noise(.08,3000,.25)},
  crash(){if(play(vary('crash'),.8,R(.93,1.08)))return;noise(.5,2600,.5,'lowpass',260);for(let i=0;i<6;i++)noise(.07,R(700,3800),.25,'bandpass',900,R(.45),5);tone(95,.25,'sine',.4,45)},
  crunch(){if(play(vary('crunch'),.9,R(.95,1.05)))return;for(let i=0;i<7;i++)noise(.06,R(500,3000),.35,'bandpass',500,i*.035+R(.03),3);tone(80,.2,'sine',.3,42)},
  pop(){tone(420,.11,'sine',.35,1300)},
  pick(){tone(520,.08,'triangle',.18,780)},
  boing(){tone(150,.45,'triangle',.3,420);tone(300,.4,'sine',.12,130,.05)},
  splat(){noise(.25,900,.5,'lowpass',160);tone(220,.18,'sine',.3,70)},
  glass(){for(let i=0;i<7;i++)tone(R(1800,4600),.18,'sine',.05,R(1800,4000),R(.18))},
  beep(n=3){for(let i=0;i<n;i++)for(const[f,v]of[[1250,.13],[2500,.03],[3750,.02]]){const w=i*.92;if(!A)return;const t=A.currentTime+w,o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setValueAtTime(v,t+.44);g.gain.linearRampToValueAtTime(0,t+.46);o.connect(g).connect(out);o.start(t);o.stop(t+.5)}},
  cheer(){play('cheer',.4)},
  pour(){return play('pour',.95)},
  yay(){[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.18,f,i*.09))},
  squeak(){tone(900,.12,'triangle',.14,1500);tone(1200,.14,'triangle',.14,850,.13)},
  tap(){tone(660,.07,'triangle',.15)},
  soft(i){const n=[262,294,330,392,440,523,587,659][mod(i,8)];tone(n,1.3,'sine',.13);tone(n*2,.8,'sine',.03);noise(.25,1500,.05,'bandpass',600)}
};
