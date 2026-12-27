/* The parts that only the decoder has: the lines from the encoder, the mask, the scores for the next word, and the choice. */

/* ---------- the 7 lines from the encoder ---------- */
/* link = how far the lines have come, from 0 to 1. */
let link=0;
const busGap=id=>id==='d1'?mix(2.6,6.8,smooth(o('d1'))):2.6;
const busY=id=>id==='d1'?mix(part('d1',.4),mix(R.cross.b+165*R.cross.s,crossY(CROSS.lines),smooth(o('cross'))),smooth(o('d1'))):part(id,.45);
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
function arriving(big,st){const a=st.z==='cross'&&st.a!=null?st.a:done('cross')?6:1,back=clamp((a-5.8)/.2),came=win(a),fade=1-big*.6*smooth(clamp((a-2)/.25))*(1-back);if(link<=0||fade<=0)return;withA(link*fade,()=>{for(let j=0;j<7;j++)rail([[LEFT,lane('d1',j)],[mix(COL(6)-20,mix(LEFT+14,guestX(j)-20,arrival(came,j)),big*(1-back)),lane('d1',j)]],soft(j),mix(6,4.4,big))})}
/* From the lines up to a word: as a road, and as the way of a tile. */
function busLines(p,alpha,only1){for(let i=0;i<T.n;i++){const me=i===Z.me;if(only1&&!me)continue;Z.weights[i].forEach((s,j)=>{if(!me&&s<=.05)return;const y=lane('d1',j),x=COL(i);road([[x-90,y],[x-14,y],[x,y+14],[x,xout()-44]],HUE[j],Math.max(me?1.2:.6,s*(me?46:20)*cam.k),{p:me?p(j):1,a:(me?.9:.32)*alpha})})}}
const peel=(j,i,yf)=>[[LEFT+60,lane('d1',j)],[COL(i)-120,lane('d1',j)],[COL(i),lane('d1',j)],[COL(i),yf]];
/* ---------- the mask ---------- */
/* In training the next word already stands in the next place. The mask hides it. */
function peeking(t,hide){const w=win(hide),k=cam.k,x=COL(7),a=w(0,.14)*(1-win(t)(4,4.12)),shut=w(.5,.62),yb=row(ROW.bar),h=PEEK.score*UNIT*w(.12,.28)*(1-shut),px=X(x+4);if(a<=0)return;const base=y=>{ink(P.mute,1.2);c.beginPath();c.moveTo(px-28*k,Y(y));c.lineTo(px+28*k,Y(y));c.stroke()};
  withA(a,()=>{piece('k',x+18,row(ROW.k),PEEK.key,{a:mix(1,.25,shut)});text(SR[7],X(x+8),Y(row(ROW.k-59)),wordSize(100),{halo:P.plate,w:S.soft,a:mix(1,.6,shut)});
   if(h>0)rect(px-20*k,Y(yb+h),40*k,h*k,{f:css(HUE[6]),r:look==='blocks'?0:4*k});base(yb);
   text(num(PEEK.score),px,Y(yb+h)-10*TS,MID,{a:w(.22,.3)*(1-w(.48,.52))});text('−∞',px,Y(yb)-10*TS,MID,{a:w(.58,.66)});
   const e=win(t)(3.3,3.42),z=win(t)(3.78,3.88);if(e>0)withA(e,()=>{base(row(ROW.exp));text('0',px,Y(row(ROW.exp))-10*TS,MID)});if(z>0)withA(z,()=>{base(row(ROW.share));text('0%',px,Y(row(ROW.share))-10*TS,MID)})})}
/* The whole table S: a row asks, a column answers. For masked attention, everything right of the diagonal gets hidden. */
const tablePlace=()=>{const n=Z.id==='mask'?8:7;return{n,h:28,top:row(ROW.exp)+232}};
function allScores(hide){const w=win(hide),k=cam.k,masked=Z.id==='mask',{n,h,top}=tablePlace(),y=r=>top-r*h,W=94*k,H=(h-3)*k,f=Math.min(MID,H*.7),big=h*k>=13,me=Z.me;
  for(let r=0;r<n;r++)for(let j=0;j<n;j++){const later=masked&&j>r,v=later?(j===r+1?.95:.25+.5*rng(r*9+j)()):Math.sqrt(Z.weights[r][j]),x=X(KCOL(j))-W/2,next=later&&j===r+1;rect(x,Y(y(r)),W,H,{f:css(toward(rgb(P.plate),next?T.hue[7]:rgb(P.ink),next?.7:.06+.5*v)),r:3*k});
     if(!later&&r===me&&big)text(num(Z.score[j]),x+W/2,Y(y(r))+H/2,f);
     if(later){const u=w(.46+.018*(j-r),.6+.018*(j-r));withA(u,()=>{rect(x,Y(y(r)),W,H,{f:css(toward(rgb(P.plate),rgb(P.go),.13)),r:3*k});if(big)text('−∞',x+W/2,Y(y(r))+H/2,f,{col:P.mute})})}}
  rect(X(KCOL(0))-W/2-2,Y(y(me))-2,X(KCOL(n-1))-X(KCOL(0))+W+4,H+4,{s:P.go,lw:2.5,r:4*k});text(`“${T.words[me]}” asks`,X(KCOL(0))-W/2-10,Y(y(me))+H/2,SMALL,{al:'right'});
  text(`A row asks, a column answers. ${n} rows, one for each word.`,X(KCOL(0))-W/2,Y(y(n))+11*TS,SMALL,{al:'left',w:S.soft,col:P.mute});
  rowLabel('All scores',masked?'S  8 × 8':'S  7 × 7',top-h*1.3,1,{key:'All',until:X(KCOL(0))-W/2-4})}

/* ---------- the words so far ---------- */
/* p from 0 to 1. The words that are written move one place to the right, because the start token takes the first place. Then every token gets its number. */
function firstTokens(p,leaving=false){const w=win(p),op=smooth(o('dtok')),rows=smooth(clamp((o('dtok')-.5)/.5))*(leaving?op:1),y={Text:shiftRow('Text'),Tokens:shiftRow('Tokens'),Ids:shiftRow('Ids')},z=mix(.95,1,op);
  withA(rows,()=>{rowBand('Text',y.Text,70);rowBand('Ids',y.Ids,76,w(.7,.85))});
  for(let i=0;i<T.n;i++){const u=i?w(.12+i*.015,.42+i*.015,glide):w(.04,.16),from=i?COL(i-1):COL(0),go=w(.56,.8,glide),x=COL(i);
   withA(rows,()=>{if(i){text(T.words[i],X(from),Y(y.Text),MID,{a:mix(1,.55,w(.45,.6))});rail([[from,y.Text+16],[from,mix(y.Text,y.Tokens,.5)],[mix(from,x,clamp(u*1.4)),mix(y.Text,y.Tokens,.5)],[mix(from,x,clamp(u*1.4)),mix(y.Text,y.Tokens,u)-22]],T.hue[i],2.6,clamp(u*4))}link2(x,y.Tokens+22,mix(y.Tokens,y.Ids,go)-22,T.hue[i],{a:clamp(go*4)});chip(i,x,mix(y.Text,y.Tokens,u),i?clamp(u*4)*(u<1?1:1):u,0)});
   if(op>.02?go>0||op<.98:true){const yy=op>.5?mix(y.Tokens,y.Ids,go):mix(TEXT,mid('dtok'),w(.5+i*.02,.74+i*.02,glide)),a=op>.5?clamp(go*6):Math.min(1,w(.5+i*.02,.74+i*.02,glide)*4);if(!leaving)chip(i,x,yy,a,w(.74,.86),z)}}
  withA(rows,()=>{rowLabel('Text','6 words',y.Text,mix(1,.65,w(.45,.6)),{key:'Text'});rowLabel('Shifted','[start] first',y.Tokens,w(.2,.35),{key:'Tokens'});rowLabel('Ids','7',y.Ids,w(.72,.86))})}

/* ---------- the next word ---------- */
/* p from 0 to 1: the last vector meets every column of the table. From 1 to 2: scores become shares. While the part is open, both have their own row. */
const LIN={seat:.075,table:.25,word:.385,base:.42,share:.7};
const SCORES=()=>{const g=smooth(o('lin'));return{g,table:part('lin',mix(.115,LIN.table,g)),high:mix(26,TH,g),word:part('lin',mix(.355,LIN.word,g)),base:part('lin',mix(.465,LIN.base,g)),share:part('lin',mix(.465,LIN.share,g)),unit:mix(5.4,15,g),full:mix(70,190,g),seat:part('lin',mix(.1,LIN.seat,g))}};
const SX=j=>COL(j)+40;
const passed=(p,n)=>win(p)(.22+.56*n.column/67,.32+.56*n.column/67);
function scores(p){const q=SCORES(),w=win(p),k=cam.k,s=line01(p,.22,.8),turn=w(1.12,1.7,glide),roomy=100*k>62*TS;
  if(p>0&&p<2.01&&towerOf(now())===DEC)withA(q.g,()=>{rowBand('Last',q.seat,96);band('Scores',q.word,q.base+NEXT[0].score*q.unit,w(.5,.62),{up:20,down:12});band('Shares',q.share,q.share+NEXT[0].share*q.full,w(1.15,1.35),{up:20,down:9})});
  table(null,{y:q.table,h:q.high,pick:NEXT.map(n=>n.column),hue:NEXT.map(n=>colour(n.m)),label:q.g,lit:j=>passed(p,NEXT[j])*mix(1,.5,w(1,1.2))});
  if(s>0&&s<1){const x=-335+s*670;rect(X(x)-7*k,Y(q.table+q.high/2+7),14*k,(q.high+14)*k,{s:P.ink,lw:2,r:3*k});tile(x,q.table-q.high/2-mix(16,34,q.g),T.mean[6][T.me],{id:T.me,w:11,h:mix(20,48,q.g)})}
  [...NEXT,null].forEach((n,j)=>{const u=n?passed(p,n):w(.7,.8),x=SX(j),col=n?colour(n.m):rgb(P.mute),share=n?n.share:REST/ALL,h0=(n?n.score*q.unit:0)*u,h1=share*q.full;if(u<=0)return;
   if(n)road(curve(-335+n.column*10,q.table+q.high/2,x,q.word-Math.max(13,8.5*TS/k)),col,Math.max(1,(.12+n.score/10)*7*k),{p:u,a:mix(.75,.3,turn)});
   const draw=(y,h,a)=>withA(a,()=>{rect(X(x)-22*k,Y(y+h),44*k,Math.max(1.5,h*k),{f:css(col),r:look==='blocks'?0:4*k});ink(P.mute,1.2);c.beginPath();c.moveTo(X(x)-30*k,Y(y));c.lineTo(X(x)+30*k,Y(y));c.stroke()});
   withA(u,()=>{const open=q.g>.5;draw(q.base,open?h0:mix(h0,h1,turn),open?mix(1,.55,w(1.5,1.7)):1);if(open&&turn>0)draw(mix(q.base,q.share,turn),mix(h0,h1,turn),Math.min(1,turn*5));
    if(k<.25)return;if(roomy||j===0)text(n?n.word:'+36,994',X(x),Y(q.word),roomy?MID:SMALL,{w:j?S.soft:S.w,col:j?P.mute:P.ink});if(!roomy&&j)return;if(n)text(num(n.score),X(x),Y(q.base+h0)-10*TS,MID,{a:open?mix(1,.6,w(1.5,1.7)):1-w(1.1,1.3)});text(share<.01?'<1%':Math.round(share*100)+'%',X(x),Y((open?q.share:q.base)+h1)-10*TS,MID,{a:w(1.6,1.78)})})})}
/* Only the last vector is needed. The others step back. */
function scoreTiles(p){const q=SCORES(),w=win(p),z0=seatSize('d6'),y0=seat('d6');rowLabel(`Vector of “${T.words[T.me]}”`,'x  1 × 512',q.seat,q.g*w(.1,.2),{key:'Last'});rowLabel('Scores','1 × 37,000',q.base+58,q.g*w(.5,.62)*mix(1,.75,w(1.5,1.7)));rowLabel('Shares','1 × 37,000',q.share+72,q.g*w(1.6,1.75));for(let i=0;i<T.n;i++){const me=i===T.me;straight(COL(i),seat(show.includes(BY.dmore)?'d1':'dpos'),y0,colour(T.mean[6][i]),Math.max(1.3,4*cam.k),.45*(1-w(.02,.25)));tile(COL(i),me?mix(y0,q.seat,w(.02,.18,glide)):y0,T.mean[6][i],{id:i,a:me?mix(1,q.g,w(.8,.95)):1-w(.02,.16),z:me?mix(z0,mix(.6,1,q.g),w(.02,.18)):z0})}}

/* The word that comes out has to stay readable from far away too. */
const outSize=()=>Math.max(1.1,60*TS/92/cam.k);
const OUTPUT=()=>[COL(T.me),mix(mid('pick'),part('pick',.09),smooth(o('pick')))];
/* The best word leaves its bar and goes to the output, above the vector that predicted it. */
function choose(st){const b=st.best??(done('pick')?1:0),q=SCORES(),w=win(b),[ox,oy]=OUTPUT();if(st.loop!=null&&st.loop>.02)return;
  if(b>0){const u=w(.25,.85,glide),small=cam.k<.3,frame=small?60*cam.k:Math.max(76*cam.k,57*TS),p=along([[SX(0),q.word],[SX(0),oy-20],[mix(SX(0),ox,.4),oy],[ox,oy]],u);withA(1-w(.9,1)*.6,()=>rect(X(SX(0))-frame/2,Y(q.base+NEXT[0].share*q.full)-(small?4:21*TS),frame,(q.base-(small?q.base:q.word)+NEXT[0].share*q.full)*cam.k+(small?8:29*TS),{s:P.ink,lw:2.5,r:6*cam.k}));if(u>0)withA(st.beam!=null?1-win(st.beam)(0,.06):1,()=>chip(7,p[0],p[1],Math.min(1,u*5),0,outSize()));if(cam.k<.25)text(SR[7],X(LEFT+T.wide)-38,Y(roof()+30),12.5,{al:'right',a:w(.85,1),halo:P.bg})}
  if(st.beam!=null)beam(st.beam);else if(o('pick')>.02&&done('pick.best'))withA(smooth(o('pick')),()=>beam(1))}
/* Two sentences stay after every word, the others are dropped. The tree grows from bottom to top, one row for each word. */
const levelY=l=>part('pick',.335+.165*l);
function beam(t){const w=win(t),k=cam.k,root=part('pick',.13),g=smooth(o('pick')),size=k>=.6*TS?MID:SMALL;
  withA(g,()=>{rowBand('So far',root,70);rowBand('Longer',levelY(3),92,w(.75,.85));rowLabel('So far','2 sentences stay',root,w(0,.06));['Word 4','Word 5','Word 6'].forEach((s,l)=>rowLabel(s,'the best 2 stay',levelY(l),w(.06+l*.23,.15+l*.23)*mix(1,.7,w(.29+l*.23,.35+l*.23))));rowLabel('Word 7','the best 2 stay',levelY(3),w(.75,.85),{key:'Longer'})});
  withA(g*w(0,.06),()=>{rect(X(30-130),Y(root+24),260*k,48*k,{f:P.plate,s:P.mute,lw:1.6,r:8*k});text('Mačka je spavala',X(30),Y(root),size)});
  BEAM.forEach((level,l)=>{const s=.06+l*.23,grow=w(s,s+.09,glide),drop=w(s+.13,s+.19);if(grow<=0)return;level.forEach(([word,,x,m,stays,from],n)=>{const px=l?BEAM[l-1][from][2]:30,py=l?levelY(l-1):root,a=g*(stays?1:mix(1,.28,drop)),col=HUE[m];
    road(curve(px,py+26,x,levelY(l)-26),col,Math.max(1.2,level[n].p*42*k),{p:grow,a:a*.75});const p=level[n].p*100,share=(p<1?'<1':Math.round(p))+'%';chip(0,x,levelY(l),a*w(s+.05,s+.1),1,1.12,word,share,col)})})}

/* ---------- write it and start again ---------- */
function again(t){const w=win(t),u=w(.02,.28),[ox,oy]=OUTPUT(),right=LEFT+T.wide+52,path=[[ox,oy],[right,oy],[right,TEXT],[COL(7),TEXT]],len=path.slice(1).map((p,i)=>Math.hypot(p[0]-path[i][0],p[1]-path[i][1])),all=len.reduce((a,b)=>a+b);let d=u*all,i=0;while(i<2&&d>len[i])d-=len[i++];const q=d/len[i];
  rail(path,rgb(P.go),4,u);chip(7,mix(path[i][0],path[i+1][0],q),mix(path[i][1],path[i+1][1],q),1-w(.27,.31),0,outSize());
  chip(7,COL(7)-6,oy,w(.84,.92),0,outSize(),'[end]','',HUE[7]);text('Mačka je spavala jer je bila umorna',X(-5),Y(roof()+64),clamp(34*cam.k,12.5,22),{a:w(.9,1),halo:P.bg})}
