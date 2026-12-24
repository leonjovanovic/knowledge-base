/* Attention, closed as one step or open with all its rows. a runs from 1 (vectors came in) to 6 (new vectors are ready).
   There are three of them. Z is the one that is being drawn. All three use the same code, so they look and move the same.
   me = the word we follow, star = the word it takes most from, heard = the vectors that come out, below = where the vectors come from,
   qm and km = the meanings of the words that ask and that answer, shift = keys and values stand between the columns, because they are other words. */
const SW=26, SH=80, TOOTH=5.5;
const ROOM={
 att:{id:'att',me:IT,star:CAT,query:QUERY,key:KEY,score:SCORE,expo:EXPO,total:TOTAL,share:SHARE,weights:SELF[0],heard:TAKE,below:()=>rest('f1'),qm:MEAN[0],km:MEAN[0],shift:0},
 mask:{id:'mask',star:1,...BACK,weights:LOOK_BACK[0],heard:HEARD,below:()=>rest('d1'),qm:SAME,km:SAME,shift:0},
 cross:{id:'cross',star:6,...OVER,weights:LOOK_OVER[0],heard:SEEN,below:()=>mid('dn1'),qm:AFTER_BACK,km:ENGLISH,shift:50}};
let Z=ROOM.att;
const using=(id,f)=>{const old=Z;Z=ROOM[id];try{return f()}finally{Z=old}};
/* Places inside a room: where vectors come in, where they go out, and the rows between. */
const xin=(id=Z.id)=>R[id].b+55*R[id].s, xout=(id=Z.id)=>R[id].b+R[id].h-55*R[id].s;
const row=(y,id=Z.id)=>R[id].b+y*R[id].h/HATT;
const KCOL=j=>COL(j)+Z.shift, ZX=()=>COL(Z.me);
const takeLines=(p,alpha,only)=>{if(Z.id==='cross')return busLines(p,alpha,only);for(let i=0;i<T.n;i++){const me=i===Z.me;if(only&&!me)continue;Z.weights[i].forEach((s,j)=>{if(s===0||!me&&s<=.05)return;road(curve(COL(j),xin()+38,COL(i),xout()-44),T.hue[j],Math.max(me?1.2:.6,s*(me?46:20)*cam.k),{p:me?p(j):1,a:(me?.9:.32)*alpha})})}};

function closedAttention(t){const w=win(t),y0=xin(),y1=xout();let sum=0;
  if(t>.14){withA(w(.7,.95),()=>takeLines(()=>1,1));withA(1-w(.7,.95),()=>takeLines(j=>w(.14+j*.012,.34+j*.012),1,true))}
  for(let i=0;i<T.n;i++)tile(COL(i),mix(Z.below(),y0,w(0,.12,glide)),Z.qm[i],{id:i});
  const cross=Z.id==='cross';Z.weights[Z.me].forEach((s,j)=>{if(!s)return;const d=(cross?6-j:Math.abs(j-Z.me))*.02,u=w(.34+d,.68+d,glide),hh=TH*s,yf=y1-TH/2+sum+hh/2;sum+=hh;if(u<=0||t>.9)return;const p=along(cross?peel(j,Z.me,yf):curve(COL(j),y0,ZX(),yf),u);tile(p[0],p[1],Z.km[j],{id:j,h:mix(TH,hh,clamp(u*2.5)),n:s>.12?Math.max(1,Math.round(s*6)):1,a:1-w(.78,.88)})});
  for(let i=0;i<T.n;i++){const born=i===Z.me?w(.78,.88):w(.74+i*.015,.92+i*.01);tile(COL(i),y1,Z.heard[i],{id:30+i,a:born,z:mix(.7,1,born)})}}

/* Query and key are puzzle pieces: their edge follows their 4 numbers. */
function piece(kind,x,y,v,{a=1,z=1,nums=0}={}){withA(a,()=>{const k=cam.k*z,ch=SH/4*k,W=SW*k,px=X(x),py=Y(y)-SH/2*k,q=kind==='q',e=v.map(n=>n*TOOTH*k),pts=[];
  if(q){pts.push([px-W/2,py]);e.forEach((d,i)=>pts.push([px+W/2+d,py+i*ch],[px+W/2+d,py+(i+1)*ch]));pts.push([px-W/2,py+4*ch])}else{pts.push([px+W/2,py]);e.forEach((d,i)=>pts.push([px-W/2+d,py+i*ch],[px-W/2+d,py+(i+1)*ch]));pts.push([px+W/2,py+4*ch])}
  c.beginPath();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath();c.fillStyle=q?P.plate:P.ink;c.fill();ink(P.ink,clamp(1.6*k,1.2,4));c.stroke();
  if(ch>6){ink(q?P.line:P.mute,1);for(let i=1;i<4;i++){c.beginPath();c.moveTo(px-W/2+(q?2:Math.max(e[i],e[i-1])+2),py+i*ch);c.lineTo(px+W/2+(q?Math.min(e[i],e[i-1])-2:-2),py+i*ch);c.stroke()}}
  if(nums>0)v.forEach((n,i)=>text(num(n),px+e[i]/2,py+(i+.5)*ch,ch*.4,{a:nums,col:q?P.ink:P.plate}))})}
const gapFor=(j,key=Z.key[j])=>TOOTH*Math.max(...Z.query[Z.me].map((x,d)=>x-key[d]));

/* The label at the left of a row: the name, and below it the letter of the formula with its size. */
function rowName(name,size,y,a=1){const k=cam.k,f=clamp(19*k,11.5,19),x=X(LEFT+(k<.7?20:30));text(name,x,Y(y)-f*.5,f,{al:'left',a});text(size,x,Y(y)+f*.62,clamp(15*k,10,15),{al:'left',a,col:P.mute,w:S.soft})}

function openAttention({a:t=1,ent=1,m=0,one=null,pair=0,hide=0,grid=0},live){const seen=smooth(clamp((o(Z.id)-.35)/.65));if(seen<=0&&!live)return;
  const w=win(t),wm=win(m),me=Z.me,meX=ZX(),y0=xin(),q=y=>row(y),dim=1-.97*pair,done=1-.75*w(5.6,5.95),VY=mix(ROW.wait,ROW.v,w(2.02,2.5,glide)),quiet=1-grid;
  if(live)for(let i=0;i<T.n;i++)tile(COL(i),mix(Z.below(),y0,glide(ent)),Z.qm[i],{id:i});
  withA(seen,()=>{
   const D=dim*done,who=`row of “${T.words[me]}”`;rowName('X','7 × 512',y0,done);making(t,done,one);
   rowName('Query','Q  7 × 64',q(ROW.q),w(1.86,1.94)*D);rowName('Key','K  7 × 64',q(ROW.k),w(1.9,1.97)*D);rowName('Value','V  7 × 64',q(VY),w(1.93,2)*D*quiet);
   const label=t<3.05?['Score','S  7 × 7']:o('soft')>.5&&(soften(t)<1||t<3.55)?['e to the score',who]:['Share','A  7 × 7'];rowName(...label,q(ROW.bar+32),w(2.68,2.85)*D);
   withA(mix(.22,1,w(5.15,5.4))*done*quiet,()=>meeting(q(ROW.gate),'×',{name:'W^O',size:'512 × 512',w:58,h:50,rows:6,cols:6,seed:9}));
   for(let j=0;j<7;j++){const kx=KCOL(j),mine=j===me,ds=j===Z.star?1:dim,go=.004*j,fq=w(1.82+go,1.93+go,glide),fk=w(1.86+go,1.97+go,glide),fv=w(1.88+go,1.97+go,glide),fly=(l,x,y,u)=>{const p=madeAt(l,j);return[mix(p[0],x,u),mix(p[1],y,smooth(u))]};
    if(fq>0)piece('q',...fly('q',COL(j)-20,q(ROW.q),fq),Z.query[j],{a:fq*dim*done*(mine?1:mix(1,.2,w(2.02,2.2))),z:mix(.5,1,fq)});
    if(fk>0)piece('k',...fly('k',kx+18,q(ROW.k),fk),Z.key[j],{a:fk*ds*done,z:mix(.5,1,fk),nums:j===Z.star&&Z.id==='att'?pair:0});
    if(Z.id==='cross')text(EN[j],X(kx+8),Y(q(ROW.k-59)),clamp(17*cam.k,9,17),{a:w(1.94,2)*done*dim,halo:P.tint});
    const s0=2.04+Math.abs(j-me)*.03,u=w(s0,s0+.38,glide),dock=w(s0+.36,s0+.48),far=kx+18-SW-26,near=kx+18-SW-gapFor(j);
    if(t>2){const p=along([[meX-20,q(ROW.q)],[meX-20,q(ROW.q+72)],[far,q(ROW.q+72)],[far,q(ROW.k)]],u);piece('q',mix(p[0],Math.max(near,far),dock),p[1],Z.query[me],{a:Math.min(1,u*5)*ds*done*mix(1,.55,w(3,3.3)),nums:j===Z.star&&Z.id==='att'?pair:0})}
    bar(j,t,Math.max(w(s0+.66,s0+.8),j===Z.star&&m>3?wm(3.42,3.85):0),ds*done);
    if(fv>0&&t<4.02)tile(...fly('v',kx+4,q(VY),fv),Z.km[j],{id:j+10,w:32,h:SH,n:4,a:fv*dim*quiet,z:mix(.5,1,fv)})}
   if(hide>0)peeking(t,hide,done);if(grid>0)withA(grid,()=>allScores(hide));
   if(t>4)mixValues(t,done);
   if(pair>0||m>0)onePair(m,pair)});
  if(t>5.76&&live)withA(w(5.8,6),()=>takeLines(()=>1,1))}

/* How far the bars have moved from score heights to share heights. */
const soften=t=>win(t)(3.12,mix(3.8,3.48,smooth(o('soft'))),glide);
function bar(j,t,grow,a){if(grow<=0||a<=0)return;const w=win(t),k=cam.k,h=mix(Z.score[j]*23,Z.share[j]*100,soften(t))*grow,bw=40*k,yb=Y(row(ROW.bar)),px=X(KCOL(j)+4),op=smooth(o('soft')),pct=Z.share[j]*100,f=clamp(17*k,10.5,18);
  withA(a,()=>{rect(px-bw/2,h>0?yb-h*k:yb,bw,Math.max(1.5,Math.abs(h)*k),{f:css(colour(Z.km[j])),r:look==='blocks'?0:4*k});ink(P.mute,1.2);c.beginPath();c.moveTo(px-bw*.7,yb);c.lineTo(px+bw*.7,yb);c.stroke();const ty=yb-Math.max(h,0)*k-f*.8;
   text(num(Z.score[j]),px,ty,f,{a:1-w(3.12,3.35)});text(num(Z.expo[j]),px,ty,f,{a:op*w(3.25,3.42)*(1-w(3.6,3.72))});text((pct<1?'<1':Math.round(pct))+'%',px,ty,f,{a:w(mix(3.5,3.7,op),mix(3.75,3.88,op))})});
  if(j===6&&op>0)text('sum '+num(Z.total),X(LEFT+T.wide-26),Y(row(ROW.bar+122)),clamp(17*k,11,18),{al:'right',a:op*w(3.52,3.66)*(1-w(3.9,4))})}

/* Values shrink to their share, travel to "it", stack up to one tile, and then 8 heads are joined. */
function mixValues(t,done){const w=win(t),k=cam.k,q=y=>row(y),z=q(ROW.z),v=q(ROW.v),yn=xout(),meX=ZX(),mine=through([Z.share],Z.km)[0],hue=j=>colour(Z.km[j]),roads=1-w(5.55,5.85);let sum=0;
  Z.share.forEach((s,j)=>road(curve(KCOL(j)+4,v+44,meX,z-44),hue(j),Math.max(1,s*40*k),{p:w(4.27,4.46),a:.6*roads}));
  Z.share.forEach((s,j)=>{const d=Math.abs(j-Z.me)*.015,shrink=w(4.02,4.24),u=w(4.28+d,4.68+d,glide),hh=SH*s,yf=z-SH/2+sum+hh/2,x=KCOL(j)+4;sum+=hh;tile(x,v,Z.km[j],{id:j+10,w:32,h:SH,n:4,a:.2*done});const p=along([[x,v],[x,(v+z)/2],[meX,(v+z)/2],[meX,yf]],u);tile(p[0],p[1],Z.km[j],{id:j+10,w:32,h:mix(SH,hh,shrink),n:s>.2?4:1,a:1-w(4.78,4.92)});if(shrink>0&&u<.05)text(pc(s),X(x),Y(v+SH*s/2)-10,clamp(15*k,10.5,15),{a:w(4.1,4.22)*(1-u*20),halo:P.tint})});
  const born=w(4.78,4.92),all=w(5.04,5.18),fan=w(5.18,5.42,glide),join=w(5.58,5.86,glide);
  for(let i=0;i<T.n;i++){const me=i===Z.me,a=me?born:all,m=me?mine:Z.heard[i];if(a<=0)continue;if(!me&&t<5.7)Z.weights[i].forEach((s,j)=>{if(s>.08)road(curve(KCOL(j)+4,v+44,COL(i),z-44),hue(j),s*20*k,{a:.3*all*roads})});
   if(join<1)for(let h=7;h>=0;h--){if(h&&!fan)continue;const x=COL(i)+(h-3.5)*10.6*fan*(1-join);tile(x,mix(z,yn,join),blend(blend(m,Z.heard[i],h/7),Z.heard[i],join),{id:i*3+h,w:mix(mix(32,9.4,fan),TW,join),h:mix(SH,TH,join),n:join>.5?6:4,a})}
   if(join>.6)tile(COL(i),yn,Z.heard[i],{id:30+i,a:w(5.78,5.88)})}
  rowName('1 head','Z  7 × 64',z,w(4.7,4.85)*(1-w(5.16,5.26))*done);rowName('8 heads','C  7 × 512',z,w(5.3,5.42)*done);text('Z₁ … Z₈ side by side: 8 × 64 = 512',X(meX),Y(z-SH/2)+14,clamp(16*k,11,16),{a:w(5.3,5.42)*(1-w(5.55,5.65)),halo:P.tint})}

/* One query against one key, number by number. */
function onePair(t,near){const w=win(t),k=cam.k,yk=row(ROW.k),ch=SH/4,qx=KX-SW-gapFor(CAT),f=8*k,px=KX+40,top=yk+SH/2+13,fade=1-w(3.3,3.5),cap=clamp(5.4*k,11,20);
  withA(near*(1-w(1.9,2.1)),()=>{const y=Y(yk+SH/2+6);text('query of “it”',X(qx-SW/2),y,cap,{al:'left'});text('key of “cat”',X(KX+SW/2+14),y,cap)});
  const fold=w(2.05,2.5,glide);PRODUCT.forEach((p,d)=>{const y=yk+SH/2-(d+.5)*ch,u=w(1.04+d*.2,1.24+d*.2,glide),yy=mix(y,top,fold),x=mix(KX-8,px,u);if(u<=0)return;const box1=(x,y,fill)=>{rect(X(x)-12*k,Y(y)-ch*.35*k,24*k,ch*.7*k,{f:fill,s:P.mute,lw:1.3,r:3*k});text(n2(p),X(x),Y(y),f)};
   text('=',X(KX+SW/2+6),Y(y),f*.8,{a:u*fade,col:P.mute});if(fold>0)withA(.4*fade,()=>box1(px,y));withA(u*(1-w(2.42,2.56)),()=>box1(x,yy,P.tint));if(d<3)text('+',X(px),Y(y-ch/2),f*.8,{a:w(1.95,2.1)*fade,col:P.mute})});
  if(t>2.4){const half=w(3.1,3.3),fly=w(3.42,3.85,glide),x=X(mix(px,COL(CAT)+4,fly)),y=Y(mix(top,row(ROW.bar)+SCORE[CAT]*23+12,fly));withA(w(2.44,2.6)*(1-w(3.86,3.98)),()=>{text(n2(DOT),x,y,f*1.5,{a:1-half});text(fly>.05?n2(SCORE[CAT]):`${n2(DOT)} ÷ 2 = ${n2(SCORE[CAT])}`,x,y,clamp(f*1.3,15,32),{a:half,halo:P.tint})})}}
