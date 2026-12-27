/* Attention, closed as one step or open with all its rows. a runs from 1 (vectors came in) to 6 (new vectors are ready).
   There are three of them. Z is the one that is being drawn. All three use the same code, so they look and move the same.
   me = the word we follow, star = the word it takes most from, heard = the vectors that come out, below = where the vectors come from,
   qm and km = the meanings of the words that ask and that answer, shift = keys and values stand between the columns, because they are other words. */
const SW=26, SH=80, TOOTH=5.5;
const ROOM={
 att:{id:'att',me:IT,star:CAT,query:QUERY,key:KEY,score:SCORE,expo:EXPO,total:TOTAL,share:SHARE,weights:SELF[0],heard:TAKE,below:()=>enters('f1'),qm:MEAN[0],km:MEAN[0],shift:0},
 mask:{id:'mask',star:1,...BACK,weights:LOOK_BACK[0],heard:HEARD,below:()=>enters('d1'),qm:SAME,km:SAME,shift:0},
 cross:{id:'cross',star:6,...OVER,weights:LOOK_OVER[0],heard:SEEN,below:()=>normOut('dn1'),qm:AFTER_BACK,km:ENGLISH,shift:50}};
let Z=ROOM.att;
const using=(id,f)=>{const old=Z;Z=ROOM[id];try{return f()}finally{Z=old}};
/* Places inside a room: where vectors come in and go out, and the rows between. Every result has its own row, and finished rows stay, but pale.
   plain = a height as it is, row = the same for the rows above the results of the weights, which stand higher in the attention to the encoder. */
const plainRow=(y,id=Z.id)=>R[id].b+y*R[id].h/openHeight(id), row=(y,id=Z.id)=>plainRow(y>555?y+LIFT[id]:y,id);
const xin=(id=Z.id)=>R[id].b+mix(60,120,smooth(o(id)))*R[id].s, xout=(id=Z.id)=>R[id].b+R[id].h-105*R[id].s;
const KCOL=j=>COL(j)+Z.shift, ZX=()=>COL(Z.me);
const takeLines=(p,alpha,only)=>{if(Z.id==='cross')return busLines(p,alpha,only);for(let i=0;i<area.n;i++){const me=i===Z.me;if(only&&!me)continue;Z.weights[i].forEach((s,j)=>{if(s===0||!me&&s<=.05)return;road(curve(COL(j),xin()+38,COL(i),xout()-44),area.hue[j],Math.max(me?1.2:.6,s*(me?46:20)*cam.k),{p:me?p(j):1,a:(me?.9:.32)*alpha})})}};

function closedAttention(t){const w=win(t),y0=xin(),y1=xout();let sum=0;
  if(t>.14){withA(w(.7,.95),()=>takeLines(()=>1,1));withA(1-w(.7,.95),()=>takeLines(j=>w(.14+j*.012,.34+j*.012),1,true))}
  for(let i=0;i<area.n;i++)tile(COL(i),mix(Z.below(),y0,w(0,.12,glide)),Z.qm[i],{id:i});
  const cross=Z.id==='cross';Z.weights[Z.me].forEach((s,j)=>{if(!s)return;const d=(cross?6-j:Math.abs(j-Z.me))*.02,u=w(.34+d,.68+d,glide),hh=TH*s,yf=y1-TH/2+sum+hh/2;sum+=hh;if(u<=0||t>.9)return;const p=along(cross?peel(j,Z.me,yf):curve(COL(j),y0,ZX(),yf),u);tile(p[0],p[1],Z.km[j],{id:j,h:mix(TH,hh,clamp(u*2.5)),n:s>.12?Math.max(1,Math.round(s*6)):1,a:1-w(.78,.88)})});
  for(let i=0;i<area.n;i++){const born=i===Z.me?w(.78,.88):w(.74+i*.015,.92+i*.01);tile(COL(i),y1,Z.heard[i],{id:30+i,a:born,z:mix(.7,1,born)})}}

/* Query and key are puzzle pieces: their edge follows their 4 numbers. */
function piece(kind,x,y,v,{a=1,z=1,nums=0}={}){withA(a,()=>{const k=cam.k*z,ch=SH/4*k,W=SW*k,px=X(x),py=Y(y)-SH/2*k,q=kind==='q',e=v.map(n=>n*TOOTH*k),pts=[];
  if(q){pts.push([px-W/2,py]);e.forEach((d,i)=>pts.push([px+W/2+d,py+i*ch],[px+W/2+d,py+(i+1)*ch]));pts.push([px-W/2,py+4*ch])}else{pts.push([px+W/2,py]);e.forEach((d,i)=>pts.push([px-W/2+d,py+i*ch],[px-W/2+d,py+(i+1)*ch]));pts.push([px+W/2,py+4*ch])}
  c.beginPath();pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath();c.fillStyle=q?P.plate:P.ink;c.fill();ink(P.ink,clamp(1.6*k,1.2,4));c.stroke();
  if(ch>6){ink(q?P.line:P.mute,1);for(let i=1;i<4;i++){c.beginPath();c.moveTo(px-W/2+(q?2:Math.max(e[i],e[i-1])+2),py+i*ch);c.lineTo(px+W/2+(q?Math.min(e[i],e[i-1])-2:-2),py+i*ch);c.stroke()}}
  if(nums>0){/* All numbers of a piece have the same size: the one that fits into its narrowest place. */const f=Math.min(MID,ch*.5),nf=Math.min(...v.map((n,i)=>fitted(num(n),f,S.w,W+(q?e[i]:-e[i])-5)));v.forEach((n,i)=>text(num(n),px+e[i]/2,py+(i+.5)*ch,nf,{a:nums,col:q?P.ink:P.plate}))}})}

const gapFor=(j,key=Z.key[j])=>TOOTH*Math.max(...Z.query[Z.me].map((x,d)=>x-key[d]));

/* How high a bar is for a score of 1. */
const UNIT=21;
/* Which rows go in and out of the step. The bands lie behind everything else. */
function roomBands(st){if((st.z||'att')!==Z.id||st.a==null)return;const t=st.a,w=win(t);makingBands(t);
  if(t>2){rowBand('Query',row(ROW.q),100);rowBand('Key',row(Z.id==='cross'?ROW.k-10:ROW.k),Z.id==='cross'?124:100);const bars=(key,y,low,high,a)=>band(key,row(y)+low,row(y)+high,a,{up:20,down:9});bars('Score',ROW.bar,Math.min(...Z.score)*UNIT,Math.max(...Z.score,st.hide>0?PEEK.score:0)*UNIT,w(2.6,2.8));bars('Power',ROW.exp,0,Math.max(...Z.expo.map((_,j)=>powerHeight(j))),w(3.05,3.2));bars('Share',ROW.share,0,Math.max(...Z.share.map((_,j)=>shareHeight(j))),w(3.5,3.65));rowBand('Value',row(ROW.v),100,w(2.5,2.6));rowBand('Smaller',row(ROW.small),84,w(4.02,4.1));rowBand('Head',row(ROW.z),100,w(4.7,4.85));rowBand('Heads',row(ROW.cat),100,w(5.05,5.2));rowBand('Result',xout(),104,w(5.75,5.85))}}

function openAttention({a:t=1,ent=1,m=0,one=null,pair=0,hide=0,grid=0},live){const seen=smooth(clamp((o(Z.id)-.35)/.65));if(seen<=0&&!live)return;
  const w=win(t),wm=win(m),me=Z.me,meX=ZX(),y0=xin(),q=y=>row(y),cross=Z.id==='cross',dim=1-.62*pair,VY=mix(ROW.wait,ROW.v,w(2.02,2.5,glide)),old=(a,b,p=PALE)=>mix(1,p,w(a,b)),who=`row of “${area.words[me]}”`;
  if(live)for(let i=0;i<area.n;i++)tile(COL(i),mix(Z.below(),y0,glide(ent)),Z.qm[i],{id:i,a:cross?mix(1,askLit(t),seen):1});
  withA(seen,()=>{making(t,one);
   const qk=old(3,3.2),done=old(5.6,5.95,.6);
   rowLabel('Query','Q  7 × 64',q(ROW.q),w(1.86,1.94)*mix(1,.7,1-qk));rowLabel('Key','K  7 × 64',q(ROW.k),w(1.9,1.97)*mix(1,.7,1-qk));rowLabel('Value','V  7 × 64',q(VY),w(1.93,2)*old(4.3,4.5,.7));
   rowLabel('Score',hide>0?'S  8 × 8':'S  7 × 7',q(ROW.bar+38),w(2.68,2.85)*old(3.4,3.5,.7));rowLabel('e to the score',who,q(ROW.exp+42),w(3.1,3.3)*old(3.95,4,.7),{key:'Power'});rowLabel('Share',t<3.98&&t>3.5&&o('soft')>.5?`sum was ${num(Z.total)}`:'A  7 × 7',q(ROW.share+42),w(3.55,3.7)*old(4.6,4.8,.7));
   rowLabel('Smaller values','share × value',q(ROW.small),w(4.05,4.2)*old(4.9,5,.7),{key:'Smaller'});rowLabel('Result','7 × 512',xout(),w(5.7,5.85));
   for(let j=0;j<7;j++){const kx=KCOL(j),mine=j===me,star=j===Z.star,ds=star?1:dim,go=.004*j,fq=w(1.82+go,1.93+go,glide),fk=w(1.86+go,1.97+go,glide),fv=w(1.88+go,1.97+go,glide),fly=(l,x,y,u)=>{const p=madeAt(l,j);return[mix(p[0],x,u),mix(p[1],y,smooth(u))]},born=u=>Math.min(1,u*1e4);
    if(fq>0)piece('q',...fly('q',COL(j)-20,q(ROW.q),fq),Z.query[j],{a:born(fq)*dim*(mine?1:mix(1,.3,w(2.02,2.2)))*mix(1,qk,.6),z:mix(madeSize(),1,fq)});
    if(fk>0)piece('k',...fly('k',kx+18,q(ROW.k),fk),Z.key[j],{a:born(fk)*ds*qk,z:mix(madeSize(),1,fk)});
    if(cross)text(EN[j],X(kx+8),Y(q(ROW.k-59)),wordSize(100),{w:S.soft,a:w(1.94,2)*qk,halo:P.plate});
    const s0=2.04+Math.abs(j-me)*.03,u=w(s0,s0+.38,glide),dock=w(s0+.36,s0+.48),far=kx+18-SW-26,near=kx+18-SW-gapFor(j);
    if(t>2){const p=along([[meX-20,q(ROW.q)],[meX-20,q(ROW.q+72)],[far,q(ROW.q+72)],[far,q(ROW.k)]],u);piece('q',mix(p[0],Math.max(near,far),dock),p[1],Z.query[me],{a:Math.min(1,u*5)*ds*qk})}
    bars(j,t,Math.max(w(s0+.66,s0+.8),star&&m>3?wm(3.42,3.85):0),ds);
    if(fv>0)tile(...fly('v',kx+4,q(VY),fv),Z.km[j],{id:j+10,w:32,h:SH,n:4,a:born(fv)*mix(1,.7,pair)*mix(1,PALE,w(4.02,4.2)),z:mix(madeSize(),1,fv)})}
   if(hide>0)peeking(t,hide);if(grid>0)withA(grid,()=>allScores(hide));
   if(t>4)mixValues(t,done);
   if(pair>0||m>0)onePair(m,pair)})}

/* Three rows of bars: the scores, e to the score, and the shares. Each one grows out of the row below it. */
const powerHeight=j=>Math.max(1.5,Z.expo[j]/Math.max(...Z.expo)*74), shareHeight=j=>Math.max(1.5,Z.share[j]*96);
function bars(j,t,grow,a){if(grow<=0||a<=0)return;const w=win(t),k=cam.k,bw=40*k,x=KCOL(j)+4,px=X(x),col=colour(Z.km[j]),f=MID,pct=Z.share[j]*100,up=w(3.1,3.38,glide),turn=w(3.55,3.85,glide),round=look==='blocks'?0:4*k;
  const draw=(y,h,label,al,la=1)=>withA(al,()=>{const yb=Y(row(y));rect(px-bw/2,h>0?yb-h*k:yb,bw,Math.max(1.5,Math.abs(h)*k),{f:css(col),r:round});ink(P.mute,1.2);c.beginPath();c.moveTo(px-bw*.7,yb);c.lineTo(px+bw*.7,yb);c.stroke();text(label,px,yb-Math.max(h,0)*k-10*TS,f,{a:la,w:S.w})}),
   s=Z.score[j]*UNIT*grow;
  draw(ROW.bar,s,num(Z.score[j]),a*mix(1,.55,w(3.35,3.5)));
  if(up>0){const y=mix(ROW.bar,ROW.exp,up);draw(y,mix(s,powerHeight(j),w(3.2,3.42)),num(Z.expo[j]),a*Math.min(1,up*5)*mix(1,.55,w(3.85,4)),w(3.3,3.42))}
  if(turn>0){const y=mix(ROW.exp,ROW.share,turn);draw(y,mix(powerHeight(j),shareHeight(j),turn),(pct<1?'<1':Math.round(pct))+'%',a*Math.min(1,turn*5)*mix(1,.6,w(4.6,4.8)),w(3.78,3.88))}}

/* The values shrink to their share, travel to the word that asked, and stack up to one tile. Then 8 heads stand side by side, and the weights mix them. */
function mixValues(t,done){const w=win(t),k=cam.k,q=y=>row(y),z=q(ROW.z),v=q(ROW.v),sm=q(ROW.small),cat=q(ROW.cat),gate=q(ROW.gate),yn=xout(),meX=ZX(),mine=through([Z.share],Z.km)[0],hue=j=>colour(Z.km[j]),shrink=w(4.02,4.26,glide),all=w(4.9,5),fan=w(5.08,5.42,glide),join=w(5.5,5.88,glide);let sum=0;
  Z.share.forEach((s,j)=>{const x=KCOL(j)+4,hh=SH*s,d=Math.abs(j-Z.me)*.015,u=w(4.28+d,4.68+d,glide),yf=z-SH/2+sum+hh/2;sum+=hh;const y1=mix(v,sm,shrink)-hh/2-3,said=w(4.1,4.22),yl=v+58,free=9*TS/k*said;/* The share stands on the line, and the line leaves room for it. */rowLine(x,v+42,Math.min(yl-free,y1),hue(j),{strong:.4,a:shrink});if(y1>yl+free)rowLine(x,yl+free,y1,hue(j),{strong:.4,a:shrink});
   road(curve(x,sm+hh/2+3,meX,z-44),hue(j),Math.max(1,s*40*k),{p:w(4.27,4.46),a:.55*mix(1,.5,all)});
   tile(x,mix(v,sm,shrink),Z.km[j],{id:j+10,w:32,h:mix(SH,Math.max(hh,2),shrink),n:s>.2?4:1,a:mix(1,PALE,w(4.5,4.8))});text('× '+pc(s),X(x),Y(yl),SMALL,{a:said*mix(1,.7,w(4.5,4.8)),w:S.soft});
   if(u>0&&t<4.94){const p=along([[x,sm],[x,(sm+z)/2],[meX,(sm+z)/2],[meX,yf]],u);tile(p[0],p[1],Z.km[j],{id:j+10,w:32,h:Math.max(hh,2),n:s>.2?4:1,a:1-w(4.8,4.92)})}});
  for(let i=0;i<area.n;i++){const me=i===Z.me,a=me?w(4.78,4.92):all,m=me?mine:Z.heard[i],x=COL(i);if(a<=0)continue;if(!me)Z.weights[i].forEach((s,j)=>{if(s>.08)road(curve(KCOL(j)+4,sm+20,x,z-44),hue(j),s*18*k,{a:.22*all})});
   tile(x,z,m,{id:i*3,w:32,h:SH,n:4,a:a*(t<5.02?me?1:.7:mix(1,PALE,w(5.1,5.3)))});
   if(fan>0){rowLine(x,z+42,mix(z,cat,fan)-44,colour(Z.heard[i]),{strong:.3,a:fan});for(let h=7;h>=0;h--)tile(x+(h-3.5)*10.6*fan,mix(z,cat,fan),blend(m,Z.heard[i],h/7),{id:i*3+h,w:mix(32,9.4,fan),h:SH,n:4,a:(h?Math.min(1,fan*3):Math.min(1,fan*8))*mix(1,PALE,w(5.7,5.88))})}
   if(join>0){rowLine(x,cat+42,mix(cat,yn,join)-46,colour(Z.heard[i]),{strong:.6});tile(x,mix(cat,yn,join),Z.heard[i],{id:30+i,a:Math.min(1,join*6)*1})}}
  if(t>5)withA(w(5.02,5.15)*mix(1,.75,w(5.85,6)),()=>meeting(gate,'×','W^O','512 × 512',{rows:6,cols:6,seed:9}));
  rowLabel('1 head','Z  7 × 64',z,w(4.7,4.85)*mix(1,.75,w(5.1,5.3)),{key:'Head'});rowLabel('8 heads','C  7 × 512',cat,w(5.15,5.35)*mix(1,.75,w(5.7,5.88)),{key:'Heads'});
  if(area.id==='enc')text('Z₁ … Z₈ side by side: 8 × 64 = 512',X(COL(0)-46),Y(cat+50)-10*TS,SMALL,{al:'left',w:S.soft,col:P.mute,a:w(5.32,5.42)*(1-w(5.5,5.6)),halo:P.plate})}

/* One query against one key, number by number. The two pieces grow between the rows, and the calculation goes from left to right. */
const PAIR={y:905,z:2.3,key:-190,product:-28,sum:112,score:268};
function onePair(t,near){const w=win(t),k=cam.k,z=mix(1,PAIR.z,near),yk=mix(row(ROW.k),row(PAIR.y),near),kx=mix(KCOL(Z.star)+18,PAIR.key,near),ch=SH/4*z,qx=kx-(SW+gapFor(Z.star))*z,f=Math.min(MID,ch*k*.55),fade=near,cap=Y(yk+SH/2*z)-12*TS,gone=w(3.42,3.85,glide),x2=PAIR.sum;
  withA(clamp(near*6),()=>{piece('q',qx,yk,Z.query[Z.me],{z,nums:near});piece('k',kx,yk,Z.key[Z.star],{z,nums:near});
   withA(near,()=>{const y=cap;text(`query of “${area.words[Z.me]}”`,X(kx-SW*z/2)-5,y,SMALL,{al:'right',w:S.soft,col:P.mute});text('key of “cat”',X(kx-SW*z/2)+3,y,SMALL,{al:'left',w:S.soft,col:P.mute});rowLabel('Query × key','4 of 64 numbers',yk,1,{key:'Pair',until:X(qx-SW*z/2)-6})})});
  const number=(s,x,y,a,{big=false,W=76,go=false}={})=>withA(a,()=>{rect(X(x)-W*k/2,Y(y)-(big?19:15)*Math.min(1,k*1.2),W*k,(big?38:30)*Math.min(1,k*1.2),{f:go?css(toward(rgb(P.plate),HUE[Z.star],.3)):P.tint,s:go?css(HUE[Z.star]):P.mute,lw:big?2:1.3,r:6});text(s,X(x),Y(y),big?BIG:f)}),
   title=(kind,s,x,a)=>withA(a*fade,()=>{/* The sign stands above the name of the column. */for(const key of kind){const v=signOf(key),a1=ease(key+'Sign',+!!v);if(v)pill(v,X(x)-18*TS,cap-20*TS,a1)}text(s,X(x),cap,SMALL,{w:S.soft,col:P.mute})});
  PRODUCT.forEach((p,d)=>{const y=yk+SH/2*z-(d+.5)*ch,u=w(1.04+d*.2,1.24+d*.2,glide);if(u<=0)return;withA(u*fade,()=>{text('=',X(mix(kx+SW*z/2+16,(kx+SW*z/2+PAIR.product-38)/2,1)),Y(y),MID,{col:P.mute});number(n2(p),mix(kx,PAIR.product,u),y,1)})});
  title(['products'],'4 products',PAIR.product,w(1.1,1.3));
  if(t>2.05){const u=w(2.1,2.5,glide);withA(fade*w(2.1,2.3),()=>{ink(P.mute,1.6);c.beginPath();const xl=X(PAIR.product+46),h=ch*1.5*k,y=Y(yk);c.moveTo(xl,y-h);c.lineTo(xl+7,y-h);c.lineTo(xl+7,y+h);c.lineTo(xl,y+h);c.moveTo(xl+7,y);c.lineTo(mix(xl+7,X(x2-46),u),y);c.stroke()});number(n2(DOT),x2,yk,fade*w(2.4,2.6),{big:true,W:84});title(['sum'],'sum',x2,w(2.45,2.6))}
  if(t>3){withA(fade*w(3,3.15),()=>text('÷ √4 =',X((PAIR.sum+PAIR.score)/2),Y(yk),MID));const x=mix(PAIR.score,KCOL(Z.star)+4,gone),y=mix(yk,row(ROW.bar)+Z.score[Z.star]*UNIT+10*TS/k,gone);number(n2(SCORE[CAT]),x,y,w(3.12,3.28)*(1-w(3.86,3.98)),{big:true,W:84,go:true});title(['score'],'score',PAIR.score,w(3.12,3.28)*(1-gone))}}
