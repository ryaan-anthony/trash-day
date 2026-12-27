/* ================= running ================= */
const cv=$('cv');c=cv.getContext('2d');
let cur=null,scale=1,last=0,wipe=null;
const fit=()=>{const p=getComputedStyle($('safe'));const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(!w)return;scale=Math.min(w/400,h/640);W=w/scale;H=h/scale;I.t=(parseFloat(p.paddingTop)||0)/scale;I.r=(parseFloat(p.paddingRight)||0)/scale;I.b=(parseFloat(p.paddingBottom)||0)/scale;I.l=(parseFloat(p.paddingLeft)||0)/scale;cv.width=w*d;cv.height=h*d;c.setTransform(scale*d,0,0,scale*d,0,0)};
const swap=f=>{if(wipe)return;P.down=false;P.id=null;wipe={t:0,f}};
const btn=v=>{$('back').hidden=!v};
const toStreet=(e,side)=>swap(()=>{cur=street(e,side);btn(1)});
const toMap=lit=>swap(()=>{cur=map(lit);btn(0)});
const newDay=()=>swap(()=>{save.day=fresh(save.day.n+1);keep();pos={e:GATE,t:0};cur=garage();btn(0)});
function drawWipe(){const s=cur.spot(),m=Math.hypot(W,H),r=wipe.t<.5?m*(1-ease(wipe.t/.45)):m*ease((wipe.t-.55)/.45);c.beginPath();c.rect(-5,-5,W+10,H+10);c.arc(s[0],s[1],Math.max(.01,r),0,TAU,true);c.fillStyle='#ffcf1c';c.fill('evenodd')}
const pt=e=>{const r=cv.getBoundingClientRect();P.x=(e.clientX-r.left)/scale;P.y=(e.clientY-r.top)/scale};
/* a new touch always takes over from the old one, so a resting thumb never blocks play */
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(wipe)return;if(P.down&&cur.up)cur.up();P.id=e.pointerId;P.down=true;pt(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}cur.down(P.x,P.y)});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==P.id||!P.down)return;pt(e)});
const end=e=>{if(e.pointerId!==P.id)return;P.down=false;P.id=null;cur.up&&cur.up()};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
for(const t of['touchstart','contextmenu'])$('play').addEventListener(t,e=>{if(e.target===cv)e.preventDefault()},{passive:false});
const leave=()=>{if(!cur.dbg||wipe)return;const s=cur.dbg();pos={e:s.e,t:s.e===DUMP?1:cl(s.x/s.END)};S.tap();toMap(-1)};
$('back').onclick=leave;$('back').addEventListener('touchend',e=>{e.preventDefault();leave()});
$('shut').onclick=()=>{$('credits').hidden=true};
document.addEventListener('visibilitychange',()=>{if(document.hidden){engine(0);if(A)A.suspend()}else if(A)A.resume().catch(()=>{})});
const loop=t=>{const d=Math.min(.04,(t-last)/1000||0);last=t;T+=d;
  for(const l of later)l.t-=d;const r=later.filter(l=>l.t<=0);later=later.filter(l=>l.t>0);r.forEach(l=>l.f());
  cur.tick(d);fxT(d);
  if(wipe){const b=wipe.t;wipe.t+=d*1.25;if(b<.5&&wipe.t>=.5){fx=[];later=[];wipe.f()}}
  cur.draw();if(wipe){drawWipe();if(wipe.t>=1)wipe=null}
  requestAnimationFrame(loop)};
const ro=new ResizeObserver(fit);ro.observe(cv);fit();cur=save.day.out?map(-1):garage();wipe={t:.5,f(){}};requestAnimationFrame(loop);
