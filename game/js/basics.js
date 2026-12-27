/* ---------- basics ---------- */
const $=i=>document.getElementById(i),TAU=Math.PI*2,INK='#2a1c4a';
/* I: how much of each edge the phone's notch or home bar covers */
const I={t:0,r:0,b:0,l:0};
let c,W=400,H=700,T=0,fx=[],later=[],P={x:0,y:0,down:false,id:null};
const R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>(t=cl(t),t*t*(3-2*t));
const hash=n=>{const s=Math.sin(n*127.1+31.7)*43758.5;return s-Math.floor(s)},mod=(a,n)=>((a%n)+n)%n;
const shade=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.round(k<0?v*(1+k):v+(255-v)*k);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
const rr=(x,y,w,h,r,f)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}};
const ci=(x,y,r,f,ry)=>{c.beginPath();c.ellipse(x,y,r,ry??r,0,0,TAU);c.fillStyle=f;c.fill()};
const po=(p,f)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const ln=(p,s,w)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const gr=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const at=(x,y,f,rot=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(sx,sy);f();c.restore()};
const after=(t,f)=>later.push({t,f});
