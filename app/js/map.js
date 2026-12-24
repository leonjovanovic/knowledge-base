/* Where am I: the place of a step in the whole picture. */
let away=0, goingOut=false;
/* The names from outside to inside: Encoder, Floor 1, Attention, Scores. "6 floors" is left out when we are on one of them. */
const trail=n=>chain(n).slice(1).filter((x,i,a)=>!x.flat||i===a.length-1);

/* Where the data is in the closed tower: the slab, and the height inside it. */
const INSIDE={att:.28,an1:.56,ffn:.77,an2:.92,mask:.2,dn1:.38,cross:.49,dn2:.67,dffn:.82,dn3:.95};
function spot(n,st){if(n.depth===1)return null;if(st.climb){const s=stops(),at=mix(...st.climb),f=Math.min(5,Math.floor(at));return{id:T.floors[f],y:mix(s[f],s[f+1],at-f)}}const ids=chain(n).map(x=>x.id),F=T.floors[0];if(ids.includes(F)){const r=Object.keys(INSIDE).find(k=>ids.includes(k));return{id:F,y:part(F,INSIDE[r]||.5)}}const id=BY[ids[2]].flat?F:ids[2]==='loop'?'pick':ids[2];return{id,y:mid(id)}}

/* The picture steps back, shows where you are, and goes in again. */
async function stepBack(out=!goingOut){setAuto(false);ghostA=0;goingOut=out;here();const aim=targets(),a0=away,n=now(),left=1-t,t0=t;if(!await move(1000,p=>{away=mix(a0,+out,glide(p));for(const id in aim)O[id]=aim[id]*(1-away)}))return;if(!out&&t<1)move(n.ms*left,p=>{t=t0+left*p})}
function flag(n,st){const a=smooth(clamp((away-.45)/.5));if(a<=0)return;const s=spot(n,st);if(!s)return;const r=R[s.id],k=cam.k,x0=X(LEFT),y0=Y(r.b+r.h),w=T.wide*k,h=r.h*k;withA(a,()=>{rect(x0-5,y0-5,w+10,h+10,{s:P.go,lw:4,r:9});const names=trail(n).map(x=>plain(x.name)),f=clamp(k*44,13,19),side=T===DEC&&box.right-(x0+w)>190,lines=side?names:[names.slice(-2).join(' › ')];c.font=`${S.w} ${f}px "${S.font}"`;const mw=Math.max(...lines.map(l=>c.measureText(l).width))+26,mh=lines.length*f*1.4+16,x=side?x0+w+34:clamp(x0+w/2-mw/2,6,vw-mw-6),y=side?clamp(y0+h/2-mh/2,8,box.bottom-mh-8):y0-mh-14;
   ink(P.go,3);c.beginPath();side?(c.moveTo(x0+w+5,y0+h/2),c.lineTo(x+4,y0+h/2)):(c.moveTo(x0+w/2,y0-5),c.lineTo(x0+w/2,y+mh-3));c.stroke();rect(x,y,mw,mh,{f:P.go,r:9});lines.forEach((l,i)=>text(l,x+13,y+8+f*.7+i*f*1.4,f,{al:'left',col:P.plate,a:i===lines.length-1?1:.8}))})}

/* Refreshes the path above the note and the timeline. */
function here(){$('path').textContent=trail(now()).slice(0,-1).map(x=>plain(x.short||x.name)).join(' › ');timeline();paint()}
