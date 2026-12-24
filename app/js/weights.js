/* Learned weights look the same everywhere: a grey grid in a frame, with its name above and its size below.
   Data is coloured, weights are grey. */
/* Is the camera on one word only? */
const closeUp=()=>box.w/cam.k<520;
const small=()=>clamp(15*cam.k,10.5,15);
function weights(x,y,w,h,{name,size,rows=6,cols=4,seed=1,values,a=1,label='both'}={}){withA(a,()=>{const k=cam.k,l=X(x-w/2),t=Y(y+h/2),W=w*k,H=h*k,cw=W/cols,ch=H/rows,r=rng(seed),f=small();
  rect(l-3,t-3,W+6,H+6,{f:P.plate,s:P.mute,lw:1.5,r:4});for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const v=values?Math.abs(values[i][j]):r();c.fillStyle=css(toward(rgb(P.plate),rgb(P.ink),.06+.42*v));c.fillRect(l+j*cw+.5,t+i*ch+.5,Math.max(1,cw-1),Math.max(1,ch-1))}
  const mute={w:S.soft,col:P.mute,halo:P.tint},tight=k<.6;
  if(label==='both'){if(name)raised(name,l+W/2,t-f*.95-3,f);if(size)text(size,l+W/2,t+H+f*.95+3,f*.94,mute)}
  else if(label==='above')text(`${name}  ${size}`,l+W/2,t-f*.95-2,f*.94);
  else if(tight){text(name,l+W/2,t+H+f*.95+3,f);text(size,l+W/2,t+H+f*2.1+3,f*.94,mute)}else text(`${name}  ${size}`,l+W/2,t+H+f*.95+3,f*.94)})}
/* A sign on the way of the data: × for a product, + for a sum. */
function sign(x,y,s,a=1,r=13){withA(a,()=>{const R=Math.max(r*cam.k,5.5),px=X(x),py=Y(y);c.beginPath();c.arc(px,py,R,0,7);c.fillStyle=P.plate;c.fill();ink(P.mute,1.5);c.stroke();ink(P.ink,Math.max(1.4,R*.2));const d=R*.42;c.beginPath();if(s==='×'){c.moveTo(px-d,py-d);c.lineTo(px+d,py+d);c.moveTo(px-d,py+d);c.lineTo(px+d,py-d)}else{c.moveTo(px-d,py);c.lineTo(px+d,py);c.moveTo(px,py-d);c.lineTo(px,py+d)}c.stroke()})}
/* All words meet the same weights: the grid stands at the left, and its line reaches every word. */
const GRID_X=()=>LEFT+76;
function meeting(y,s,grid,a=1){withA(a,()=>{const k=cam.k,x0=GRID_X()+grid.w/2;ink(P.mute,1.5);c.beginPath();c.moveTo(X(x0)+4,Y(y));c.lineTo(X(COL(T.n-1)),Y(y));c.stroke();weights(GRID_X(),y,grid.w,grid.h,grid);for(let i=0;i<T.n;i++)sign(COL(i),y,s)})}
