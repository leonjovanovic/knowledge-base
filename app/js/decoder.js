/* The parts that only the decoder has: the lines from the encoder, the mask, the scores for the next word, and the choice. */

/* ---------- the 7 lines from the encoder ---------- */
/* link = how far the lines have come, from 0 to 1. */
let link=0;
const busGap=id=>id==='d1'?mix(2.6,mix(11,6,o('cross')),smooth(o('d1'))):2.6;
const busY=id=>id==='d1'?mix(part('d1',.49),mix(mid('cross'),row(E_ROW,'cross'),smooth(o('cross'))),smooth(o('d1'))):part(id,.49);
const lane=(id,j)=>busY(id)+(3-j)*busGap(id);
const soft=(j,s=.8)=>toward(rgb(P.plate),HUE[j],s);
/* A line with rounded corners, like on a metro map. p = how much of it is drawn. */
function rail(points,col,lw,p=1){if(p<=0)return;const q=points.map(([x,y])=>[X(x),Y(y)]);let len=0;q.forEach((a,i)=>{if(i)len+=Math.abs(a[0]-q[i-1][0])+Math.abs(a[1]-q[i-1][1])});c.beginPath();c.moveTo(...q[0]);for(let i=1;i<q.length-1;i++)c.arcTo(...q[i],...q[i+1],Math.min(16*cam.k,Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])/2,Math.hypot(q[i][0]-q[i+1][0],q[i][1]-q[i+1][1])/2));c.lineTo(...q.at(-1));ink(css(col),Math.max(.9,lw*cam.k));c.lineCap='butt';if(p<1)c.setLineDash([p*len,len*2]);c.stroke();c.setLineDash([])}
/* Between the towers: up from the encoder, over to the right, and into all 6 decoder floors. */
function linkRoads(){const bg=rgb(P.bg),p=link;if(p<=0)return;inside(ENC,()=>{const y0=part('out',.5)+TH/2,y1=R.out.b+R.out.h+24;for(let j=0;j<7;j++){const x=LEFT+ENC.wide+92+(6-j)*12,h=y1+(6-j)*12;DEC.floors.forEach(id=>rail([[COL(j),y0],[COL(j),h],[x,h],[x,lane(id,j)],[DEC.dx+LEFT,lane(id,j)]],toward(bg,HUE[j],.85),7,p))}})}
/* Inside a decoder floor the 7 lines pass all words, and every word takes its share from them. */
function decoderFloor(id,f,glow){const r=R[id],k=cam.k,q=1-o(id);if(q<=.02)return;withA(q,()=>{const y=busY(id);
  for(let i=0;i<T.n;i++){straight(COL(i),r.b,r.b+r.h,rgb(P.line),Math.max(1,3*k));funnel(COL(i),part(id,.74),part(id,.96));LOOK_BACK[f][i].forEach((w,j)=>{if(w>.08)road(curve(COL(j),part(id,.05),COL(i),part(id,.33)),T.hue[j],w*mix(11,24,glow)*k,{a:mix(.3,.95,glow)})})}
  withA(link,()=>{for(let j=0;j<7;j++)rail([[LEFT,lane(id,j)],[COL(6)-16,lane(id,j)]],soft(j,mix(.45,.9,glow)),2);
   for(let i=0;i<T.n;i++)LOOK_OVER[f][i].forEach((w,j)=>{if(w>.2)road([[COL(i)-44,y],[COL(i)-8,y],[COL(i),y+4],[COL(i),part(id,.66)]],HUE[j],w*mix(11,22,glow)*k,{a:mix(.5,1,glow)})})});
  for(let i=0;i<T.n;i++){plus(COL(i),part(id,.38),6);plus(COL(i),part(id,.68),6)}})}

/* The lines inside the room "attention to the encoder". While the room is open, they end where the English words get off. */
function arriving(big,st){const a=st.z==='cross'&&st.a!=null?st.a:done('cross')?6:1,back=clamp((a-5.8)/.2),fade=1-big*.6*smooth(clamp((a-2)/.25))*(1-back);if(link<=0||fade<=0)return;withA(link*fade,()=>{for(let j=0;j<7;j++)rail([[LEFT,lane('d1',j)],[mix(COL(6)-20,using('cross',()=>guestX(j)),big*(1-back)),lane('d1',j)]],soft(j),6)})}
/* From the lines up to a word: as a road, and as the way of a tile. */
function busLines(p,alpha,only1){for(let i=0;i<T.n;i++){const me=i===Z.me;if(only1&&!me)continue;Z.weights[i].forEach((s,j)=>{if(!me&&s<=.05)return;const y=lane('d1',j),x=COL(i);road([[x-90,y],[x-14,y],[x,y+14],[x,xout()-44]],HUE[j],Math.max(me?1.2:.6,s*(me?46:20)*cam.k),{p:me?p(j):1,a:(me?.9:.32)*alpha})})}}
const peel=(j,i,yf)=>[[LEFT+60,lane('d1',j)],[COL(i)-120,lane('d1',j)],[COL(i),lane('d1',j)],[COL(i),yf]];
/* ---------- the mask ---------- */
/* In training the next word already stands in the next place. The mask hides it. */
function peeking(t,hide,done){const w=win(hide),k=cam.k,x=COL(7),a=w(0,.14)*(1-win(t)(4,4.12))*done,shut=w(.5,.62),yb=row(ROW.bar),h=PEEK.score*23*w(.12,.28)*(1-shut),px=X(x+4),f=clamp(17*k,10.5,18);if(a<=0)return;
  withA(a,()=>{piece('k',x+18,row(ROW.k),PEEK.key,{a:mix(1,.25,shut)});text(SR[7],X(x+8),Y(row(ROW.k-59)),clamp(17*k,10.5,17),{halo:P.tint,a:mix(1,.6,shut)});
   if(h>0)rect(px-20*k,Y(yb+h),40*k,h*k,{f:css(HUE[6]),r:look==='blocks'?0:4*k});ink(P.mute,1.2);c.beginPath();c.moveTo(px-28*k,Y(yb));c.lineTo(px+28*k,Y(yb));c.stroke();
   text(num(PEEK.score),px,Y(yb+h)-f*.8,f,{a:w(.22,.3)*(1-w(.48,.52))});text('−∞',px,Y(yb)-f*.8,f*1.15,{a:w(.58,.66)*(1-win(t)(3.12,3.35))});text('0%',px,Y(yb)-f*.8,f,{a:win(t)(3.5,3.75)})})}
/* The whole table S: a row asks, a column answers. For masked attention, everything right of the diagonal gets hidden. */
function allScores(hide){const w=win(hide),k=cam.k,masked=Z.id==='mask',n=masked?8:7,h=31,y=r=>row(ROW.v+186)-r*h,W=94*k,H=(h-3)*k,f=clamp(15*k,10.5,16),big=h*k>=13,me=Z.me;
  for(let r=0;r<n;r++){for(let j=0;j<n;j++){const later=masked&&j>r,v=later?(j===r+1?.95:.25+.5*rng(r*9+j)()):Math.sqrt(Z.weights[r][j]),x=X(KCOL(j))-W/2,next=later&&j===r+1;rect(x,Y(y(r)),W,H,{f:css(toward(rgb(P.plate),next?T.hue[7]:rgb(P.ink),next?.7:.06+.5*v)),r:3*k});
     if(!later&&r===me&&big)text(num(Z.score[j]),x+W/2,Y(y(r))+H/2,f);
     if(later){const u=w(.46+.018*(j-r),.6+.018*(j-r));withA(u,()=>{rect(x,Y(y(r)),W,H,{f:css(toward(rgb(P.bg),rgb(P.side),.35)),r:3*k});if(big)text('−∞',x+W/2,Y(y(r))+H/2,f,{col:P.mute})})}}
    if(big||r===me)text(T.words[r],X(COL(0)-60),Y(y(r))+H/2,f,{al:'right',w:r===me?S.w:S.soft,col:r===me?P.ink:P.mute})}
  rect(X(KCOL(0))-W/2-2,Y(y(me))-2,X(KCOL(n-1))-X(KCOL(0))+W+4,H+4,{s:P.go,lw:2.5,r:4*k});
  const g=clamp(17*k,11,17);raised(`${masked?'S + mask':'S = Q × K^T / √64'}, ${n} × ${n}. A row asks, a column answers`,X(KCOL(0))-W/2,Y(y(0))-g*.9,g,{al:'left'})}

/* ---------- the words so far ---------- */
function firstTokens(p){const w=win(p);for(let i=0;i<T.n;i++){const u=w(.5+i*.02,.74+i*.02,glide);chip(i,COL(i),mix(mix(TEXT,mid('dtok'),u),rest('demb'),w(.9,1,glide)),Math.min(1,u*4),w(.72,.84))}}

/* ---------- the next word ---------- */
/* p from 0 to 1: the last vector meets every column of the table. From 1 to 2: scores become shares. */
const SCORES=()=>{const g=smooth(o('lin'));return{g,table:part('lin',mix(.19,.31,g)),high:mix(30,TH,g),word:part('lin',mix(.42,.52,g)),base:part('lin',mix(.5,.56,g)),unit:mix(7,17,g),full:mix(92,200,g),seat:part('lin',mix(.1,.12,g))}};
const SX=j=>COL(j)+40;
const passed=(p,n)=>win(p)(.22+.56*n.column/67,.32+.56*n.column/67);
function scores(p){const q=SCORES(),w=win(p),k=cam.k,s=line01(p,.22,.8),turn=w(1.12,1.7,glide),roomy=100*k>46,f=clamp(17*k,10.5,18);
  table(null,{y:q.table,h:q.high,pick:NEXT.map(n=>n.column),hue:NEXT.map(n=>colour(n.m)),label:q.g,lit:j=>passed(p,NEXT[j])});
  if(s>0&&s<1){const x=-335+s*670;rect(X(x)-7*k,Y(q.table+q.high/2+7),14*k,(q.high+14)*k,{s:P.ink,lw:2,r:3*k});tile(x,q.table-q.high/2-mix(16,42,q.g),T.mean[6][T.me],{id:T.me,w:11,h:mix(20,58,q.g)})}
  [...NEXT,null].forEach((n,j)=>{const u=n?passed(p,n):w(.7,.8),x=SX(j),col=n?colour(n.m):rgb(P.mute),share=n?n.share:REST/ALL,h=mix(n?n.score*q.unit:0,share*q.full,turn)*u;if(u<=0)return;
   if(n)road(curve(-335+n.column*10,q.table+q.high/2,x,q.word-14),col,Math.max(1,(.12+n.score/10)*7*k),{p:u,a:mix(.75,.3,turn)});
   withA(u,()=>{rect(X(x)-22*k,Y(q.base+h),44*k,Math.max(1.5,h*k),{f:css(col),r:look==='blocks'?0:4*k});ink(P.mute,1.2);c.beginPath();c.moveTo(X(x)-30*k,Y(q.base));c.lineTo(X(x)+30*k,Y(q.base));c.stroke();
    if(k<.25)return;if(roomy||j===0)text(n?n.word:'+36,994',X(x),Y(q.word),f,{w:j?S.soft:S.w,col:j?P.mute:P.ink});if(!roomy&&j)return;const y=Y(q.base+h)-f*.8;if(n)text(num(n.score),X(x),y,f,{a:1-w(1.1,1.3)});text(share<.01?'<1%':Math.round(share*100)+'%',X(x),y,f,{a:w(1.5,1.72)})})})}
/* Only the last vector is needed. The others step back. */
function scoreTiles(p){const q=SCORES(),w=win(p),f=clamp(19*cam.k,11.5,19),x0=X(COL(T.me)+30);withA(q.g*w(.1,.2),()=>{text('x',x0,Y(q.seat)-f*.5,f,{al:'left'});text('1 × 512',x0,Y(q.seat)+f*.62,small(),{al:'left',w:S.soft,col:P.mute})});rowName(p>1.4?'Shares':'Scores','1 × 37,000',q.base+30,q.g*w(.5,.62));for(let i=0;i<T.n;i++){const me=i===T.me;straight(COL(i),rest(show.includes(BY.dmore)?'d2':'d1'),rest('lin'),colour(T.mean[6][i]),Math.max(1.3,4*cam.k),.45*(1-w(.02,.25)));tile(COL(i),me?mix(rest('lin'),q.seat,w(.02,.18,glide)):rest('lin'),T.mean[6][i],{id:i,a:me?mix(1,q.g,w(.8,.95)):1-w(.02,.16),z:me?mix(1,mix(.6,1,q.g),w(.02,.18)):1})}}

const OUTPUT=()=>[COL(T.me),mix(mid('pick'),part('pick',.09),smooth(o('pick')))];
/* The best word leaves its bar and goes to the output, above the vector that predicted it. */
function choose(st){const b=st.best??(done('pick')?1:0),q=SCORES(),w=win(b),[ox,oy]=OUTPUT();if(st.loop!=null&&st.loop>.02)return;
  if(b>0){const u=w(.25,.85,glide),p=along([[SX(0),q.word],[SX(0),oy-20],[mix(SX(0),ox,.4),oy],[ox,oy]],u);withA(1-w(.9,1)*.6,()=>rect(X(SX(0))-30*cam.k,Y(q.base+NEXT[0].share*q.full+26),60*cam.k,(q.base-q.word+NEXT[0].share*q.full+40)*cam.k,{s:P.ink,lw:2.5,r:6*cam.k}));if(u>0)withA(st.beam!=null?1-win(st.beam)(0,.06):1,()=>chip(7,p[0],p[1],Math.min(1,u*5),0,1.1));if(cam.k<.25)text(SR[7],X(LEFT+T.wide)-38,Y(roof()+30),12.5,{al:'right',a:w(.85,1),halo:P.bg})}
  if(st.beam!=null)beam(st.beam);else if(o('pick')>.02&&done('pick.best'))withA(smooth(o('pick')),()=>beam(1))}
/* Two sentences stay after every word, the others are dropped. */
const levelY=l=>part('pick',.4+.16*l);
function beam(t){const w=win(t),k=cam.k,root=part('pick',.25),g=smooth(o('pick'));
  withA(g*w(0,.06),()=>{rect(X(30-130),Y(root+24),260*k,48*k,{f:P.tint,s:P.mute,lw:1.6,r:8*k});text('Mačka je spavala',X(30),Y(root),clamp(18*k,10.5,19))});
  BEAM.forEach((level,l)=>{const s=.06+l*.23,grow=w(s,s+.09,glide),drop=w(s+.13,s+.19);if(grow<=0)return;level.forEach(([word,,x,m,stays,from],n)=>{const px=l?BEAM[l-1][from][2]:30,py=l?levelY(l-1):root,a=g*(stays?1:mix(1,.28,drop)),col=HUE[m];
    road(curve(px,py+26,x,levelY(l)-26),col,Math.max(1.2,level[n].p*42*k),{p:grow,a:a*.75});const p=level[n].p*100,share=(p<1?'<1':Math.round(p))+'%',small=k<.5,b=a*w(s+.05,s+.1);chip(0,x,levelY(l),b,small?0:1,small?1.5:1.12,word,share,col);if(small)text(share,X(x),Y(levelY(l)-52),10.5,{a:b,halo:P.plate})})})}

/* ---------- write it and start again ---------- */
function again(t){const w=win(t),u=w(.02,.28),[ox,oy]=OUTPUT(),right=LEFT+T.wide+52,path=[[ox,oy],[right,oy],[right,TEXT],[COL(7),TEXT]],len=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1])),all=len.reduce((a,b)=>a+b);let d=u*all,i=0;while(i<2&&d>len[i])d-=len[i++];const q=d/len[i];
  rail(path,rgb(P.go),4,u);chip(7,mix(path[i][0],path[i+1][0],q),mix(path[i][1],path[i+1][1],q),1-w(.27,.31),0,1.1);
  chip(7,COL(7)-6,oy,w(.84,.92),0,1.1,'[end]','',HUE[7]);text('Mačka je spavala jer je bila umorna',X(-5),Y(roof()+64),clamp(34*cam.k,12.5,22),{a:w(.9,1),halo:P.bg})}
