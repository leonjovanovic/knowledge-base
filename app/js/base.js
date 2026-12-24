/* Small maths, the two looks, and the drawing tools every part uses. */
const $=id=>document.getElementById(id), cv=$('cv'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let c=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t), glide=t=>t<.5?4*t**3:1-(-2*t+2)**3/2;
const win=t=>(a,b,e=smooth)=>e(clamp((t-a)/(b-a)));
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const grid=(r,k,f)=>Array.from({length:r},(_,i)=>Array.from({length:k},(_,j)=>f(i,j)));
const num=(x,d=1)=>(x<=-.5*10**-d?'−':'')+Math.abs(x).toFixed(d);

const LOOKS={
 atlas:{name:'Atlas',font:'Overpass',w:800,soft:600,
  light:{way:'#84bda9',edge:'#a9d6c6',go:'#14785a',bg:'#bfe3d6',plate:'#ffffff',side:'#94c9b7',ink:'#16201d',mute:'#53625e',line:'#d3dcd9',tint:'#eef5f2'},
  dark:{way:'#4b7c6e',edge:'#28493f',go:'#63d2ac',bg:'#12382f',plate:'#161d1b',side:'#0a241e',ink:'#eef4f1',mute:'#a3b4af',line:'#3a4845',tint:'#1f2a27'}},
 blocks:{name:'Blocks',font:'Nunito',w:800,soft:600,
  light:{way:'#a59ee0',edge:'#c8c3ef',go:'#5b4cc4',bg:'#dcd9f6',plate:'#ffffff',side:'#aaa3e0',ink:'#241f3d',mute:'#5f5a7c',line:'#d8d4ee',tint:'#f3f1fc'},
  dark:{way:'#6a62a2',edge:'#3b3560',go:'#ab9fff',bg:'#1e1a36',plate:'#2b2648',side:'#120f24',ink:'#f2f0ff',mute:'#b4aed6',line:'#4b4573',tint:'#353057'}}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), css=a=>`rgb(${a.map(x=>Math.round(x)).join()})`;
const toward=(a,b,t)=>a.map((x,n)=>mix(x,b[n],t));
const HUE=['#9fabb2','#f0862a','#3b82dd','#9a63dc','#b3bcc1','#74aaa1','#1c9f70','#6f7a80'].map(rgb);
let look='atlas',S,P;
function dress(){const t=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');S=LOOKS[look];P=S[t];const r=document.documentElement.style;for(const k in P)r.setProperty('--'+k,P[k]);r.setProperty('--font',`"${S.font}"`);$('look').textContent=S.name;document.querySelector('meta[name=theme-color]')?.setAttribute('content',P.plate)}
/* The colour of a tile: the colours of the words whose meaning it carries, mixed. */
const colour=m=>{let t=0;const o=[0,0,0];m.forEach((w,j)=>{const g=w**1.7*WEIGHT[j];t+=g;HUE[j].forEach((v,n)=>o[n]+=v*g)});return o.map(v=>v/t)};

let A=1;
const withA=(a,f)=>{if(a<=.01)return;const o=A;A*=a;c.globalAlpha=A;f();A=o;c.globalAlpha=A};
const ink=(s,lw)=>{c.strokeStyle=s;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round'};
function rect(x,y,w,h,{f,s,lw=1.5,r=0,dash}={}){if(w<=0||h<=0)return;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));if(f){c.fillStyle=f;c.fill()}if(s){ink(s,lw);c.setLineDash(dash||[]);c.stroke();c.setLineDash([])}}
function text(t,x,y,size,{a=1,al='center',col=P.ink,w,halo,min=7}={}){if(size<min||a<=.02)return;withA(a,()=>{c.font=`${w??S.w} ${size}px "${S.font}","Segoe UI",system-ui,sans-serif`;c.textAlign=al;c.textBaseline='middle';const yy=y+size*(look==='atlas'?.07:.02);if(halo){ink(halo,Math.max(4,size*.3));c.strokeText(t,x,yy)}c.fillStyle=col;c.fillText(t,x,yy)})}
/* The top and the right side of a block that comes towards you. */
function solid(x,y,w,h,d,topCol,sideCol){c.fillStyle=topCol;c.beginPath();c.moveTo(x,y);c.lineTo(x+d,y-d);c.lineTo(x+w+d,y-d);c.lineTo(x+w,y);c.fill();c.fillStyle=sideCol;c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w+d,y-d);c.lineTo(x+w+d,y+h-d);c.lineTo(x+w,y+h);c.fill()}
/* A slab the tiles pass through. */
function plate(x,y,w,h){const k=cam.k;if(look==='blocks'){solid(x,y,w,h,clamp(20*k,5,20),P.tint,P.side);c.fillStyle=P.plate;c.fillRect(x,y,w,h);return}const d=clamp(8*k,2,9),r=clamp(16*k,4,20);rect(x,y+d,w,h,{f:P.side,r});rect(x,y,w,h,{f:P.plate,r})}
/* One number of a vector. v is how strong it is. */
function cell(x,y,w,h,col,v,hollow){const base=toward(rgb(P.plate),col,.12+.88*v),g=h>7?Math.min(2,h*.1):0;if(hollow){rect(x+.5,y+.5,w-1,h-g-1,{f:P.plate,s:css(toward(rgb(P.plate),col,.6)),lw:1.2,r:Math.min(3,h*.2)});return}
  if(look==='blocks'){c.fillStyle=css(base);c.fillRect(x,y,w,h+.5);if(h>4){c.fillStyle=css(toward(base,[255,255,255],.35));c.fillRect(x,y,w,Math.max(1,h*.12));c.fillStyle=css(toward(base,[20,12,60],.3));c.fillRect(x,y+h-Math.max(1,h*.1),w,Math.max(1,h*.1))}}else rect(x,y,w,h-g,{f:css(base),r:Math.min(2.5,h*.18)})}
const TW=44, TH=84;
/* A vector: a column of cells. x, y is its middle in the world. m says whose meaning it carries, or col gives a colour. */
function tile(x,y,m,{w=TW,h=TH,n=6,id=0,a=1,z=1,s=1,col,vals}={}){withA(a,()=>{const k=cam.k*z,W=w*k,H=h*k,x0=X(x)-W/2,y0=Y(y)-H/2;if(x0>vw||x0+W<0||y0>vh||y0+H<0)return;const hue=col||colour(m);
  if(look==='blocks'&&H>1.5)solid(x0,y0,W,H,Math.min(W*.3,11*k),css(toward(hue,[255,255,255],1-.55*s)),css(toward(toward(rgb(P.plate),hue,.3+.7*s),[20,12,60],.38)));
  if(look==='atlas'&&H>14)rect(x0+Math.max(1,2*k),y0+Math.max(1.5,3*k),W,H,{f:'rgba(10,30,25,.16)',r:4*k});
  const ch=H/n;for(let i=0;i<n;i++)cell(x0,y0+i*ch,W,ch,hue,(vals?vals[i]:PATTERN[id%40][i])*s)})}
const curve=(x0,y0,x1,y1)=>{const m=(y0+y1)/2;return[[x0,y0],[x0,m],[x1,m],[x1,y1]]};
const along=(b,t)=>{const u=1-t;return[0,1].map(n=>u*u*u*b[0][n]+3*u*u*t*b[1][n]+3*u*t*t*b[2][n]+t*t*t*b[3][n])};
/* A road between two places. Its thickness is the share that travels on it. */
function road(b,col,lw,{a=1,p=1}={}){if(p<=0)return;withA(a,()=>{const q=b.map(([x,y])=>[X(x),Y(y)]),len=Math.hypot(q[3][0]-q[0][0],q[3][1]-q[0][1])*1.35+40;const go=()=>{c.beginPath();c.moveTo(...q[0]);c.bezierCurveTo(...q[1],...q[2],...q[3]);c.lineCap='butt';if(p<1)c.setLineDash([p*len,len*2]);c.stroke();c.setLineDash([])};ink(css(col),Math.max(.6,lw));go();if(look==='blocks'&&lw>6){ink('#fff',lw*.22);c.globalAlpha=A*.4;go();c.globalAlpha=A}})}
const straight=(x,y0,y1,col,lw,a=1)=>road([[x,y0],[x,y0],[x,y1],[x,y1]],col,lw,{a});
function plus(x,y,r,a=1){withA(a,()=>{const px=X(x),py=Y(y),R=r*cam.k;if(R<1.4)return;c.beginPath();c.arc(px,py,R,0,7);c.fillStyle=P.plate;c.fill();ink(P.mute,Math.max(1,R*.16));c.stroke();if(R>4){c.beginPath();c.moveTo(px-R*.5,py);c.lineTo(px+R*.5,py);c.moveTo(px,py-R*.5);c.lineTo(px,py+R*.5);c.stroke()}})}
/* A label where ^X stands for a small raised letter, on a plate. */
function raised(label,x,y,f,{al='center',bare=true,col=P.ink}={}){const bits=label.split(/(\^.)/).filter(Boolean).map(s=>s[0]==='^'?[s[1],f*.7,-f*.34]:[s,f,0]),wide=([s,size])=>{c.font=`${S.w} ${size}px "${S.font}"`;return c.measureText(s).width},all=bits.reduce((s,q)=>s+wide(q),0);let at=al==='left'?x:x-all/2;if(!bare)rect(at-6,y-f*.75,all+12,f*1.5,{f:P.plate,r:5});for(const q of bits){text(q[0],at,y+q[2],q[1],{al:'left',min:5,col});at+=wide(q)}}
function funnel(x,y0,y1){const q=(dx,y)=>[X(x+dx),Y(y)],n=27,w=49,m=(y0+y1)/2;c.beginPath();c.moveTo(...q(-n,y0));c.bezierCurveTo(...q(-n,mix(y0,m,.6)),...q(-w,mix(y0,m,.5)),...q(-w,m));c.bezierCurveTo(...q(-w,mix(y1,m,.5)),...q(-n,mix(y1,m,.6)),...q(-n,y1));c.lineTo(...q(n,y1));c.bezierCurveTo(...q(n,mix(y1,m,.6)),...q(w,mix(y1,m,.5)),...q(w,m));c.bezierCurveTo(...q(w,mix(y0,m,.5)),...q(n,mix(y0,m,.6)),...q(n,y0));c.closePath();c.fillStyle=P.tint;c.fill();ink(P.line,Math.max(1,1.6*cam.k));c.stroke()}
