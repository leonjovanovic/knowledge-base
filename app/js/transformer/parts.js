/* The parts around attention, for both towers: tokenizer, embedding, position, add and normalise, feed-forward and the closed floors. */
const NAMES={tok:'Tokenizer',emb:'Embedding',pos:'Position',f1:'Floor 1',f2:'Floor 2',f3:'Floor 3',f4:'Floor 4',f5:'Floor 5',f6:'Floor 6',out:'Output',dtok:'Words|so far',demb:'Embedding',dpos:'Position',d1:'Floor 1',d2:'Floor 2',d3:'Floor 3',d4:'Floor 4',d5:'Floor 5',d6:'Floor 6',lin:'Scores',pick:'Next|word'};
/* ---------- the rows of the parts below the floors ---------- */
/* Where every row stands, as a part of the height. While a part is closed, its rows all lie in its middle. */
const EMB={Ids:.092,Table:.312,Columns:.553,Vectors:.788}, POS={Meaning:.093,Places:.222,Position:.468,'X + P':.795}, SHIFT={Text:.13,Tokens:.46,Ids:.79};
const embRow=r=>rowIn(area.emb,EMB,r), posRow=r=>rowIn(area.pos,POS,r), shiftRow=r=>rowIn('dtok',SHIFT,r);
const lanes=()=>({y0:mix(part(area.pos,.32),part(area.pos,.318),smooth(o(area.pos))),h:R[area.pos].h*mix(.36,.3,smooth(o(area.pos)))/6});
const waveAt=(n,q)=>{const L=lanes();return L.y0+(5.5-n)*L.h+wave(n,q)*L.h*.38};
const TX=j=>-335+area.pick[j]*10, tableH=()=>mix(38,TH,smooth(o(area.emb)));

/* A closed feed-forward part: it gets wide in the middle and narrow again. */
function funnel(x,y0,y1){const q=(dx,y)=>[X(x+dx),Y(y)],n=27,w=49,m=(y0+y1)/2;c.beginPath();c.moveTo(...q(-n,y0));c.bezierCurveTo(...q(-n,mix(y0,m,.6)),...q(-w,mix(y0,m,.5)),...q(-w,m));c.bezierCurveTo(...q(-w,mix(y1,m,.5)),...q(-n,mix(y1,m,.6)),...q(-n,y1));c.lineTo(...q(n,y1));c.bezierCurveTo(...q(n,mix(y1,m,.6)),...q(w,mix(y1,m,.5)),...q(w,m));c.bezierCurveTo(...q(w,mix(y0,m,.5)),...q(n,mix(y0,m,.6)),...q(n,y0));c.closePath();c.fillStyle=P.tint;c.fill();ink(P.line,Math.max(1,1.6*cam.k));c.stroke()}

/* The embedding table. There is only one: both towers read from it, and the scores at the end use it again. */
function table(p,{y=embRow('Table'),h=tableH(),pick=area.pick,hue=area.hue,label=smooth(o(area.emb)),lit}={}){const k=cam.k;for(let n=p===null&&!lit&&k<.5?4:0;n<68;n++){const j=pick.indexOf(n),r=rng(n+60),x=X(-340+n*10),on=j<0?0:lit?lit(j):p!==null?win(p)(.26,.4)*(1-.55*win(p)(1,1.1)):0;for(let i=0;i<6;i++){const v=r();c.fillStyle=css(toward(rgb(P.plate),j>=0?toward(rgb(P.mute),hue[j],on):rgb(P.mute),(.12+.45*v)*(1+on*.9)));c.fillRect(x+.5,Y(y+h/2-i*h/6),Math.max(1,10*k-1),h/6*k-.5)}}
  withA(label,()=>{rect(X(-340)-3,Y(y+h/2)-3,680*k+6,h*k+6,{s:P.mute,lw:1.5,r:4});rowLabel('Table T','512 × 37,000',y,1,{until:X(-340)-6})})}
function waves(p,front){const k=cam.k;for(let n=0;n<6;n++){const y=q=>waveAt(n,q);const draw=(end,a,lw)=>withA(a,()=>{ink(P.ink,lw);c.beginPath();for(let q=-.3;q<=end;q+=.08){const x=X(COL(q)),yy=Y(y(q));q===-.3?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()});if(!front)draw(6.35,.22,Math.max(.7,1.5*k));else if(p!==null&&p>.1&&p<1.6)draw(mix(-.2,6.35,line01(p,.12,.8)),.85*(1-win(p)(1.02,1.3)),Math.max(1.2,2.4*k))}}
/* A token: first its word, then its number. With an id of its own it shows both. */
function chip(i,x,y,a,ida,z=1,word=area.words[i],id,col=area.hue[i]){withA(a,()=>{const k=cam.k*z,two=!!id&&id!==word,w=(two?82:92)*k,h=(two?46:42)*k,own=id??area.ids[i];rect(X(x)-w/2,Y(y)-h/2,w,h,{f:css(toward(rgb(P.plate),col,.28)),s:css(col),lw:Math.max(1.2,2*k),r:8*k});
  if(two&&17*k>=9.5){text(word,X(x),Y(y)-h*.2*ida,Math.min(17*k,MID));text(own,X(x),Y(y)+h*.24,Math.min(15*k,SMALL),{a:ida,col:P.mute});return}
  const f=Math.min(w>=60?MID:SMALL,w/4.5);text(word,X(x),Y(y),f,{a:1-ida,min:6});text(own,X(x),Y(y),f,{a:ida,min:6})})}

/* The four rows of the tokenizer, as a part of its height. While it is closed, they all lie on each other. */
const TOK={Text:.117,Letters:.332,Tokens:.556,Ids:.806};
const tokRow=r=>{const op=smooth(o('tok'));return r==='Text'?mix(TEXT,part('tok',TOK.Text),op):mix(mid('tok'),part('tok',TOK[r]),op)};
/* A word in pieces. j1 and j2 are the two rounds of joining. */
function pieces(i,y,j1,j2,a){const k=cam.k,lw=12.4,gap=1.4,rounds=PIECES[i],lay=seg=>{const xs=[];let x=0;seg.forEach(s=>{for(const _ of s){xs.push(x);x+=lw}x+=gap});return{xs:xs.map(v=>v-(x-gap)/2),seg}},[A0,A1,A2]=rounds.map(lay),xs=A0.xs.map((v,n)=>mix(mix(v,A1.xs[n],j1),A2.xs[n],j2)),h=30*k;
  withA(a,()=>{[[A0,1-j1],[A1,j1*(1-j2)],[A2,j2]].forEach(([L,b])=>{let n=0;for(const s of L.seg){const x0=xs[n],x1=xs[n+s.length-1]+lw;n+=s.length;withA(b,()=>rect(X(COL(i)+x0),Y(y)-h/2,(x1-x0)*k,h,{f:css(toward(rgb(P.plate),HUE[i],.22)),s:css(HUE[i]),lw:Math.max(1,1.4*k),r:4*k}))}});rounds[0].forEach((ch,n)=>text(ch,X(COL(i)+xs[n]+lw/2),Y(y),Math.min(SMALL,lw*k*1.05),{min:5}))})}
/* p from 0 to 1: cut into letters, to 2: join them, to 3: look up the number. What is done stays in its row, but pale.
   leaving = the next part is already at work, and the rows fade while the tokenizer closes. */
function tokenizer(p,leaving=false){const w=win(p),op=smooth(o('tok')),rows=smooth(clamp((o('tok')-.5)/.5))*(leaving?op:1),y=Object.fromEntries(Object.keys(TOK).map(r=>[r,tokRow(r)])),cut=w(.5,.72),joined=w(1.3,1.5),number=w(2.45,2.62),old=[w(1,1.12),w(2,2.12)].map(v=>mix(1,.5,v));
  withA(rows,()=>{rowBand('Text',y.Text,76);rowBand('Letters',y.Letters,76,cut);rowBand('Tokens',y.Tokens,76,joined);rowBand('Ids',y.Ids,76,number)});
  const up=w(1.02,1.28,glide),j1=w(1.3,1.55),j2=w(1.66,1.88),one=w(1.88,1.98),go=w(2.12,2.48,glide);
  for(let i=0;i<7;i++){const inn=w(.08+i*.03,.52+i*.03,glide),way=(a,b,strong,al=1)=>{if(b-a>4)straight(COL(i),a,b,HUE[i],mix(1.6,3,strong),mix(.4,.9,strong)*al)};
   withA(rows,()=>{way(y.Text+18,mix(y.Text,y.Letters,inn)-17,1-w(1,1.12),clamp(inn*4));way(y.Letters+17,mix(y.Letters,y.Tokens,up)-19,(1-w(2,2.12))*w(1,1.02),clamp(up*4));way(y.Tokens+22,mix(y.Tokens,y.Ids,go)-22,w(2,2.02),clamp(go*4));
    if(p>=1)pieces(i,y.Letters,0,0,old[1])});
   if(p<1)pieces(i,mix(y.Text,y.Letters,inn),0,0,Math.min(1,inn*3));else if(p<2)pieces(i,mix(y.Letters,y.Tokens,up),j1,j2,1-one);
   if(p>1.8){withA(rows,()=>chip(i,COL(i),y.Tokens,one,0));if(!leaving)chip(i,COL(i),mix(y.Tokens,y.Ids,go),one,w(2.48,2.64))}}
  withA(rows,()=>{rowLabel('Text','1 sentence',y.Text,old[0]);rowLabel('Letters','28',y.Letters,cut*old[1]);rowLabel('Tokens','7',y.Tokens,joined);rowLabel('Ids','7',y.Ids,number)})}


/* p from 0 to 1: every id takes its column. From 1 to 2: every number is multiplied by √512. */
function embedding(p){const w=win(p),k=cam.k,op=smooth(o(area.emb)),small1=seatSize(area.emb),ids=embRow('Ids'),tab=embRow('Table'),col=embRow('Columns'),vec=embRow('Vectors'),h=tableH(),old=w(1,1.12);
  withA(op,()=>{rowBand('Ids',ids,70);rowBand('Columns',col,104,w(.8,.95));rowBand('Vectors',vec,104,w(1.5,1.65))});
  for(let j=0;j<area.n;j++){const inn=w(0,.2,glide),lift=w(.5,.94,glide),up=w(1.1,1.5,glide),x=COL(j),hue=area.hue[j],born=w(.55,.75);
   withA(op,()=>{road(curve(x,ids+22,TX(j),tab-h/2),hue,3.2*k,{p:w(.2+j*.012,.38+j*.012),a:mix(.9,.35,old)});road(curve(TX(j),tab+h/2,x,col-46),hue,3.2*k,{p:w(.5,.8),a:mix(.9,.35,old)});rowLine(x,col+44,mix(col,vec,up)-44,hue,{a:w(1.1,1.2)});if(p>1.02)sign(x,(col+vec)/2,'×',w(1.02,1.12),13)});
   chip(j,x,mix(enters(area.emb),ids,inn),op>.02?mix(1,PALE,w(.8,1))*mix(1-w(.5,.75),1,op):1-w(.5,.75),1,mix(1,.9,inn));
   if(lift>0){const b=along([[TX(j),tab],[TX(j),tab+h*.9],[x,col-60],[x,col]],lift),weak=.42,s=op<.5?mix(weak,1,w(1.12,1.5)):weak;tile(b[0],b[1],area.start[j],{id:j,w:mix(10,TW,w(.6,.94)),h:mix(h,TH,lift),s,z:mix(1,small1,lift),a:mix(born,1,op)*mix(1,op>.5?mix(1,.7,w(1.5,1.7)):1,op)})}
   if(up>0&&op>.02)tile(x,mix(col,vec,up),area.start[j],{id:j,s:mix(.42,1,w(1.25,1.5)),a:op})}
  withA(op,()=>{rowLabel('Ids','7',ids,w(.05,.2)*mix(1,.6,old));rowLabel('Columns',X7,col,w(.8,.95)*mix(1,.75,w(1.5,1.7)));rowLabel('× √512','= 22.6',(col+vec)/2,w(1.05,1.2));rowLabel('Vectors',X7,vec,w(1.45,1.6));
   text('1 tile = 1 word. Its 6 cells stand for 512 numbers.',X(COL(0)-22),Y(col+(look==='blocks'?66:52))-10*TS,SMALL,{al:'left',a:w(.86,1)*(1-w(1,1.06)),w:S.soft,col:P.mute})})}
/* The rows stay while the part closes and the next one opens. */
function leavingRows(id,draw){const op=smooth(clamp((o(id)-.4)/.6));if(op>.02)withA(op,draw)}
const oldEmbedding=()=>{for(let j=0;j<area.n;j++){const x=COL(j),hue=area.hue[j];rowLine(x,embRow('Columns')+44,embRow('Vectors')-44,hue,{strong:.4});chip(j,x,embRow('Ids'),PALE,1,.9);tile(x,embRow('Columns'),area.start[j],{id:j,s:.42,a:.7})}};

/* p from 0 to 1: every word reads the waves at its place. From 1 to 2: meaning and position are added. */
function position(p){const DOTTED=[],w=win(p),k=cam.k,op=smooth(o(area.pos)),z0=seatSize(area.pos),y0=posRow('Meaning'),yp=posRow('Places'),L=lanes(),full=L.h*6,m0=L.y0+full/2,ys=posRow('X + P'),grey=rgb(P.mute),vals=i=>WAVE.map((_,n)=>(wave(n,i)+1)/2),used=w(1.55,1.75);
  withA(op,()=>{rowBand('Meaning',y0,100);rowBand('Places',yp,44);rowBand('Position',m0,full+16);rowBand('X + P',ys,104,w(1.5,1.65))});
  for(let i=0;i<area.n;i++){const x=COL(i),inn=w(0,.14,glide),read=clamp((line01(p,.12,.8)*6.55-.2-i)*2.4),go=w(1.05,1.42,glide),meet=w(1.5,1.68),done=w(1.6,1.72);
   withA(op,()=>{text(String(i),X(x),Y(yp),MID,{a:w(.05,.18)*mix(1,.55,w(1,1.1))});rowLine(x,yp+15,m0-full/2,rgb(P.mute),{strong:0,a:read});if(p>1)rowLine(x+21,m0+full/2,mix(m0,ys,go)-34,grey,{strong:.3,a:1-.5*done});if(p>1)rowLine(x-21,y0+44,mix(y0,ys,go)-34,area.hue[i],{strong:.5,a:1-.5*done})});
   if(op>.02&&p>=.14)tile(x,y0,area.start[i],{id:i,a:op*mix(1,PALE,Math.max(w(.14,.3)*(1-w(.98,1.02)),w(1.05,1.2)))});
   if(read>0){withA(read*(op>.5?mix(1,.6,w(1.05,1.2)):1-done),()=>tile(x,m0,null,{col:grey,h:full,id:i,vals:vals(i).map(v=>v*mix(.5,1,0)+.05)}));DOTTED.push([i,read])}
   if(p<.14||p>1.03&&done<1||op<.98&&done<1)tile(mix(x,x-21,go)+21*meet,p<.14?mix(enters(area.pos),y0,inn):mix(y0,ys,go),area.start[i],{id:i,z:mix(1,.8,go)*mix(z0,1,op)+.2*meet,a:p<.14||p>1.03?1-done:1-op});
   if(p>1.03&&done<1)tile(mix(x,x+21,go)-21*meet,mix(m0,ys,go),null,{col:grey,h:mix(full,TH,go),id:i,vals:vals(i).map(v=>v*mix(.5,.92,go)+.05),z:mix(1,.8,go)+.2*meet,a:1-done});
   if(p>1.6)tile(x,ys,area.start[i],{id:i,a:done,z:z0});if(p>1.3)plus(x,ys,14,w(1.36,1.46)*(1-w(1.52,1.62)))}
  withA(op,()=>{rowLabel('Meaning',X7,y0,w(.1,.2)*mix(1,.7,used));rowLabel('Places','0 to 6',yp,w(.05,.18)*mix(1,.6,w(1,1.1)));rowLabel('Position','P  7 × 512',m0,w(.3,.6)*mix(1,.7,used));rowLabel('X + P',X7,ys,w(1.55,1.7))});
  waves(p,true);for(const[i,read]of DOTTED)for(let n=0;n<6;n++)withA(read*mix(1-w(1.5,1.7),1,op)*mix(1,.5,w(1.1,1.3)),()=>{c.beginPath();c.arc(X(COL(i)),Y(waveAt(n,i)),Math.max(2,4.2*k),0,7);c.fillStyle=P.ink;c.fill();ink(P.plate,1.4);c.stroke()})}
const oldPosition=()=>{for(let i=0;i<area.n;i++){tile(COL(i),posRow('Meaning'),area.start[i],{id:i,a:PALE});text(String(i),X(COL(i)),Y(posRow('Places')),MID,{a:.5})}};

/* ---------- the floors while they are closed ---------- */
/* The tiles rise through closed floors, and each floor changes their colour a little. They wait inside a floor, never between two. */
const stops=()=>[area.pos,...area.floors];
const meaning=(i,at)=>{const f=clamp(Math.floor(at),0,5),u=clamp(at-f);return blend(area.mean[f][i],area.mean[f+1][i],smooth(clamp(u*1.4-.2)))};
function climbing([a,b,t],n=area.n){const s=stops(),at=mix(a,b,t),f=Math.min(5,Math.floor(at)),u=mix(at-f,smooth(at-f),.7),y=mix(seat(s[f]),seat(s[f+1]),u),z=mix(seatSize(s[f]),seatSize(s[f+1]),u);for(let i=0;i<n;i++){const m=meaning(i,at);if(t>0)straight(COL(i),seat(s[a]),y,colour(m),Math.max(1.3,4*cam.k),.45);tile(COL(i),y,m,{id:i,z})}}
/* The whole way in one go, from the words to the top: chips first, then vectors. */
const journey=()=>area===ENC?[...area.slabs]:area.slabs.slice(0,-2);
function riding(t,n=area.n){const ids=journey(),s=[TEXT,...ids.map(seat)],at=t*(s.length-1),f=Math.min(s.length-2,Math.floor(at)),y=mix(s[f],s[f+1],at-f),born=win(at)(1.3,1.8),z=seatSize(ids[Math.max(0,f-1)]);for(let i=0;i<n;i++){const m=meaning(i,clamp(at-3,0,6));if(at>2)straight(COL(i),s[2],y,colour(m),Math.max(1.2,4*cam.k),.4);chip(i,COL(i),y,(1-born)*win(at)(0,.2),1,.8);tile(COL(i),y,m,{id:i,a:born,z})}}
function floorPicture(id,f,glow){if(area===DEC)return decoderFloor(id,f,glow);const r=R[id],k=cam.k,q=1-o(id);if(q<=.02)return;withA(q,()=>{for(let i=0;i<N;i++){straight(COL(i),r.b,r.b+r.h,rgb(P.line),Math.max(1,3*k));funnel(COL(i),part(id,.62),part(id,.92))}SELF[f].forEach((line,i)=>line.forEach((w,j)=>{if(w>.06)road(curve(COL(j),part(id,.06),COL(i),part(id,.5)),HUE[j],w*mix(12,26,glow)*k,{a:mix(.3,.95,glow)})}));for(let i=0;i<N;i++)plus(COL(i),part(id,.56),7)})}


/* ---------- add and normalise ---------- */
/* The rows of an open norm: the sum, the numbers of one word, and the normalised vectors. */
const normSum=id=>mix(mid(id),part(id,.125),smooth(o(id))), normNumbers=id=>part(id,.43), normOut=id=>mix(mid(id),part(id,.79),smooth(o(id)));
/* Where each "add and normalise" gets its two vectors: from = the old one, by = the new one. room = the part that made the new one. */
const NORM={
 an1:{from:()=>xin('att'),by:()=>xout('att'),old:MEAN[0],add:TAKE,sum:ONE,room:'att'},
 an2:{from:()=>normOut('an1'),by:()=>ffnRow('ffn','back'),old:ONE,add:ONE,sum:MEAN[1],room:'ffn'},
 dn1:{from:()=>xin('mask'),by:()=>xout('mask'),old:SAME,add:HEARD,sum:AFTER_BACK,room:'mask'},
 dn2:{from:()=>xin('cross'),by:()=>xout('cross'),old:AFTER_BACK,add:SEEN,sum:AFTER_OVER,room:'cross'},
 dn3:{from:()=>normOut('dn2'),by:()=>ffnRow('dffn','back'),old:AFTER_OVER,add:AFTER_OVER,sum:DMEAN[1],room:'dffn'}};
const NET=id=>id==='an2'||id==='dn3';
/* Old vector plus new vector, and then the numbers get centred and scaled. While the part is closed, all this happens in one row. */
function addAndNorm(id,{u,v}){const n=NORM[id],w=win(u),q=win(v),op=smooth(o(id)),y=normSum(id),y0=n.from(),y1=n.by(),up=q(.93,1,glide);
  withA(op,()=>{rowBand('Sum',y,104,w(.7,.9));band('Numbers',normNumbers(id)-81,normNumbers(id)+90,q(.02,.08),{up:22,down:22});rowBand('Normal',normOut(id),104,q(.9,.98))});
  for(let i=0;i<area.n;i++){const x=COL(i),go=w(.05,.5,glide),meet=w(.64,.84),done=w(.78,.94),old=mix(1,PALE,q(.02,.1));
   if(u>0){rowLine(x-21,y0+40,mix(y0,y,go)-36,colour(n.old[i]),{strong:.7,a:1-.5*done});rowLine(x+21,y1+40,mix(y1,y,go)-36,colour(n.add[i]),{strong:.7,a:1-.5*done})}
   if(NET(id))tile(x,y0,n.old[i],{id:i,a:PALE});
   if(done<1){const z=mix(1,.8,go)+.2*meet,a=(1-done)*w(0,.04);tile(mix(x,x-21,go)+21*meet,mix(y0,y,go),n.old[i],{id:i,a,z});tile(mix(x,x+21,go)-21*meet,mix(y1,y,go),n.add[i],{id:NET(id)?i+7:30+i,a,z});plus(x,y,14,w(.46,.58)*(1-w(.7,.8)))}
   if(done>0){if(op<.5)normal(i,x,y,v,n.sum[i],done);else{tile(x,y,n.sum[i],{id:i,a:done*(i===area.me?mix(1,.75,q(.02,.1)):old)});if(up>0){const yn=mix(y,normOut(id),up),yc=normNumbers(id);rowLine(x,y+44,Math.min(yn-44,yc-108),colour(n.sum[i]),{strong:.4,a:i===area.me?0:1});rowLine(x,yc+108,yn-44,colour(n.sum[i]),{strong:.4});tile(x,mix(y,normOut(id),up),n.sum[i],{id:i,a:Math.min(1,up*6)})}}}}
  if(op>.5&&v>0)withA(smooth(clamp(op*2-1)),()=>numbersOf(id,v,n));
  withA(op,()=>{rowLabel('Sum','7 × 512',y,w(.74,.92)*mix(1,.75,q(.02,.1)));rowLabel(`Numbers of “${area.words[area.me]}”`,'x  512 numbers',normNumbers(id),q(.03,.09),{key:'Numbers',until:X(-205)});rowLabel('Result',X7,normOut(id),q(.94,.99),{key:'Normal'})})}
/* The six numbers of one word as bars. They get centred, then scaled, then stretched and shifted again. */
function numbersOf(id,v,n){const w=win(v),k=cam.k,me=area.me,st=STAT[me],hue=colour(n.sum[me]),yc=normNumbers(id),H=27,U=74,x0=-46,on=w(0,.08,glide)*mix(1,.5,w(.92,1)),top=yc+H*3,cen=w(.12,.28),sc=w(.4,.6),gb=w(.8,.9),learned=w(.68,.75);
  withA(on,()=>{rail([[COL(me),normSum(id)+44],[COL(me),normSum(id)+58],[x0,normSum(id)+58],[x0,yc-H*3-12]],hue,4,w(0,.07));
   const line=(x,col,dash,lw=1.4)=>{ink(col,lw);c.setLineDash(dash);c.beginPath();c.moveTo(X(x),Y(top+9));c.lineTo(X(x),Y(yc-H*3-9));c.stroke();c.setLineDash([])};line(x0,P.mute,[]);text('0',X(x0),Y(top+9)-10*TS,SMALL,{col:P.mute,a:1-(1-cen)*.4});
   withA(1-w(.31,.36),()=>{line(x0+st.m*(1-cen)*U,P.go,[6,4],2);text('mean μ = '+num(st.m,2),X(x0+st.m*(1-cen)*U)+8,Y(yc-H*3-9)+8*TS,SMALL,{al:'left',col:P.go})});
   withA(w(.34,.4)*(1-w(.66,.71)),()=>{const s=mix(st.s,1,sc)*U;line(x0+s,P.go,[3,4],2);line(x0-s,P.go,[3,4],2);text(sc<.5?'spread σ = '+num(st.s,2):'spread = 1',X(x0+s)+8,Y(yc-H*3-9)+8*TS,SMALL,{al:'left',col:P.go})});
   RAW[me].forEach((r,i)=>{let q=(r-st.m*cen)/mix(1,st.s,sc);q=mix(q,q*GAMMA[i]+BETA[i],gb);const bw=q*U*k,y=Y(top-i*H),f=H*k>=19?MID:SMALL;rect(bw>0?X(x0):X(x0)+bw,y+H*k*.12,Math.abs(bw),H*k*.76,{f:css(toward(rgb(P.plate),hue,.85)),r:3});text(num(q,2),X(x0)+bw+(q>0?7:-7),y+H*k/2,f,{al:q>0?'left':'right',halo:signOf('Numbers')?P.tint:P.plate})});
   withA(learned,()=>[['γ',196,GAMMA,'×'],['β',300,BETA,'+']].forEach(([l,x,vals,s])=>{sign(x-52,yc,s,1,14);rect(X(x-27)-2,Y(top)-2,54*k+4,H*6*k+4,{f:P.plate,s:P.mute,lw:1.5,r:4});vals.forEach((v2,i)=>{rect(X(x-27)+.7,Y(top-i*H)+.7,54*k-1.4,H*k-1.4,{f:css(toward(rgb(P.plate),rgb(P.ink),.06+.26*Math.min(1,Math.abs(v2))))});text(num(v2),X(x),Y(top-(i+.5)*H),H*k>=19?MID:SMALL)});text(l,X(x),Y(top)-13*TS,MID);text('512',X(x),Y(yc-H*3)+13*TS,SMALL,{col:P.mute,w:S.soft})}))})}
/* The same for a closed part: all seven tiles turn into bars and back. */
function normal(i,x,y,v,m,a){const w=win(v),k=cam.k,on=w(.015,.09)*(1-w(.9,.985));withA(a,()=>{tile(x,y,m,{id:i,a:1-on});if(on<=0)return;const cen=w(.14,.29),sc=w(.4,.6),gb=w(.73,.88),st=STAT[i],hue=colour(m),u=20*k,ch=TH/6*k,y0=Y(y+TH/2),px=X(x);
   withA(on,()=>{ink(P.mute,1.2);c.beginPath();c.moveTo(px,y0-5*k);c.lineTo(px,y0+TH*k+5*k);c.stroke();RAW[i].forEach((r,n)=>{let q=(r-st.m*cen)/mix(1,st.s,sc);q=mix(q,q*GAMMA[n]+BETA[n],gb);const bw=q*u*on;rect(bw>0?px:px+bw,y0+(n+.14)*ch,Math.abs(bw),ch*.72,{f:css(toward(rgb(P.plate),hue,.9)),r:2*k})})})})}

/* ---------- feed-forward ---------- */
const WIDEN={enc:{id:'ffn',from:'an1',m:ONE},dec:{id:'dffn',from:'dn2',m:AFTER_OVER}};
/* The rows: two products, two sums, the detectors between them, and the result. First closed, then open. */
const FFN={w1:[46,92],b1:[60,176],wide:[115,330],w2:[140,500],b2:[150,584],back:[168,676]};
const ffnRow=(id,r)=>R[id].b+mix(...FFN[r],smooth(o(id)))*R[id].s;
/* All words meet the same weights. The line goes from the small grid in the column to every word. */
function meeting(y,s,name,size,grid,a=1){withA(a,()=>{ink(P.mute,1.5);c.beginPath();c.moveTo(X(COL(0)-44),Y(y));c.lineTo(X(COL(area.n-1)),Y(y));c.stroke();rowLabel(name,size,y,1,{grid});for(let i=0;i<area.n;i++)sign(COL(i),y,s,1,12)})}
function networkParts(id,g,f){const y=r=>ffnRow(id,r),w=win(f),first=mix(1,.55,w(.5,.6)),then=mix(.4,1,w(.5,.6));rowBand('Detectors',y('wide'),108,g*w(.3,.42));rowBand('Back',y('back'),104,g*w(.9,.97));
  meeting(y('w1'),'×','W₁','512 × 2048',{rows:4,cols:14,seed:21},g*first);meeting(y('b1'),'+','b₁','2048',{rows:1,cols:14,seed:22,h:9},g*first);meeting(y('w2'),'×','W₂','2048 × 512',{rows:7,cols:7,seed:23},g*then);meeting(y('b2'),'+','b₂','512',{rows:1,cols:7,seed:24,h:9},g*then);
  rowLabel('Detectors','H  7 × 2048',y('wide'),g*w(.3,.42)*mix(1,.75,w(.7,.85)));rowLabel('Result','7 × 512',y('back'),g*w(.9,.98),{key:'Back'})}
function feedForward(f){const{id,from,m}=WIDEN[area.id],w=win(f),op=smooth(o(id)),y0=normOut(from),ym=ffnRow(id,'wide'),y1=ffnRow(id,'back');for(let i=0;i<area.n;i++){const x=COL(i),up=w(.02,.36,glide),down=w(.62,.96,glide),off=w(.44,.57),old=op*mix(1,.5,w(.62,.75));rowLine(x,y0+44,mix(y0,ym,up)-44,colour(m[i]),{strong:mix(1,.3,w(.5,.6)),a:op});rowLine(x,ym+44,mix(ym,y1,down)-44,colour(m[i]),{a:op*w(.62,.64)});
   tile(x,y0,m[i],{id:i,a:mix(1,PALE,w(.05,.2))});if(up>0&&(down<=0||op>.02))wideTile(x,mix(y0,ym,up),m[i],w(.2,.38),off,i,down>0?old:Math.min(1,up*8),0);if(down>0)wideTile(x,mix(ym,y1,down),m[i],1-w(.7,.86),off*(1-w(.62,.72)),i,1,down)}}
function wideTile(x,y,m,wide,off,id,a,late){if(wide<.01)return tile(x,y,m,{id:late>.5?id+7:id,a});withA(a,()=>{const k=cam.k,W=mix(TW,16,wide)*k,ch=TH/6*k,col=colour(m);for(let q=0;q<4;q++)for(let i=0;i<6;i++){const v=PATTERN[(id*4+q)%40][i],dead=PATTERN[(id*5+q+9)%40][i]<.66;cell(X(x+(q-1.5)*18*wide)-W/2,Y(y)-TH/2*k+i*ch,W,ch,col,v*(dead?1-off:1),dead&&off>.5)}})}


/* ---------- the top of the encoder ---------- */
/* The finished vectors go into the output and wait there. */
function output(t){const u=win(t)(0,.28,glide),y=mix(seat('f6'),seat('out'),u),z=mix(seatSize('f6'),seatSize('out'),u);for(let i=0;i<area.n;i++){const m=MEAN[6][i];straight(COL(i),seat(show.includes(BY.more)?'f1':'pos'),y,colour(m),Math.max(1.3,4*cam.k),.45*(1-win(t)(.02,.35)));tile(COL(i),y,m,{id:i,z})}}

/* ---------- everything that is always there, with or without data in it ---------- */
function tower(st){const k=cam.k,cl=st.climb?mix(...st.climb):st.ride!=null?st.ride*9-3:null;area.slabs.forEach(id=>{const r=R[id],y=Y(r.b+r.h),h=r.h*k;if(y>vh+30||y+h<-30)return;plate(X(LEFT),y,area.wide*k,h);const open=smooth(o(id)),f=area.floors.indexOf(id);
   if(id===area.emb){table(st.emb??null);if(st.emb==null)leavingRows(id,oldEmbedding)}if(id===area.pos){waves(st.pos??null);if(st.pos==null)leavingRows(id,oldPosition)}
   if(id==='tok'&&st.tok==null||id==='dtok'&&st.shift==null)withA(.55*(1-open),()=>area.words.forEach((w,i)=>{for(let n=0;n<3;n++)rect(X(COL(i)-24+n*17),Y(mid(id))-9*k,14*k,18*k,{s:P.mute,lw:1.1,r:3*k})}));
   if(id==='out'&&st.out==null)for(let i=0;i<area.n;i++)straight(COL(i),r.b,r.b+r.h,rgb(P.line),Math.max(1,3*k));
   if(f>=0)floorPicture(id,f,cl===null?0:clamp(1-Math.abs(cl-f-.5)*1.3));if(id==='lin')scores(st.lin??(done('lin')?2:0));if(id==='pick')choose(st);
   if(id==='tok'&&st.tok==null&&open>.02)tokenizer(3,true);if(id==='dtok'&&st.shift==null&&open>.02)firstTokens(1,true);
   if(k>.24&&(f!==0||open<1)){const high=area===DEC&&f>=0?r.b+r.h-clamp(h*.24,9,14)/k:mix(r.b+r.h/2,r.b+r.h-clamp(31*k,15,26)/k,WIDEOPEN[id]?open:0);blockLabel(id,id==='dtok'&&k<.5?'Words':NAMES[id],high-(area===DEC&&f>=0?11*ease(id+'Place',+!!(isFar()?null:placeSign(id)))/k:0),f===0||id==='tok'&&isFar()?1-open:1,{isCrossed:area===DEC&&f>=0})}})}
/* A finished closed room shows its first and its last row, pale. The next part takes its vectors from there. */
function finished(id){const a=done(id)&&live(id)?1-smooth(clamp(o(id)*3)):0;if(a<=0)return;const z=ROOM[id];withA(a,()=>using(id,()=>{withA(.5,()=>takeLines(()=>1,1));for(let i=0;i<area.n;i++){tile(COL(i),xin(),z.qm[i],{id:i,a:PALE});tile(COL(i),xout(),z.heard[i],{id:30+i,a:PALE})}}))}
/* Only the part right after a room needs to see what the room has made. */
const live=id=>{const next=area.rooms[area.rooms.findIndex(([r])=>r===id)+1]?.[0];return chain(now()).some(n=>n.id===next)};
/* The rooms of floor 1 while it is open. */
function rooms(st){const F=area.floors[0],a=smooth(clamp((o(F)-.3)/.7));if(a<=0)return;const k=cam.k,L=X(LEFT+16),W=(area.wide-32)*k,sky=cam.y+(box.cy-6)/k;
  withA(a,()=>{for(let i=0;i<area.n;i++)straight(COL(i),R[F].b,R[F].b+R[F].h,rgb(P.line),clamp(3*k,1,4));
   for(const[id,name]of area.rooms){const r=R[id],y=r.b+r.h,big=smooth(o(id));if(Y(r.b)<-40||Y(y)>vh+40)continue;
    if(name==='add'){if(big>0){rect(L,Y(y),W,r.h*k,{f:css(toward(rgb(P.plate),rgb(P.plate),1)),s:P.line,lw:1.3*big,r:12*k})}const top=Math.min(y,sky);withA(1-big,()=>blockLabel(id,'Add +|norm',mid(id)));if(big>0)gutter('Add +|norm',top,big,{top:true});if(!st[id]&&!done(id))for(let i=0;i<area.n;i++)plus(COL(i),mid(id),14,.6*(1-big));continue}
    if(name==='ffn'){rect(L,Y(y),W,r.h*k,{s:P.line,lw:1.3*big,r:12*k});withA(1-big,()=>{for(let i=0;i<area.n;i++)funnel(COL(i),part(id,.04),part(id,.96));gutter('Feed-|forward',ffnRow(id,'wide')-34*r.s,1,{end:COL(0)-60})});if(big>0){gutter('Feed-|forward',Math.min(y,sky),big,{top:true});networkParts(id,big,st.ffn??0)}
     if(done(id)&&live(id))withA(1-big,()=>{const m=WIDEN[area.id].m;for(let i=0;i<area.n;i++)tile(COL(i),ffnRow(id,'back'),m[i],{id:i+7,a:PALE})});rowLabel('Result','7 × 512',ffnRow(id,'back'),(1-big)*ease(id+'Back',+(signOf('Back')&&!st.ffn?1:0)),{key:'Back'});continue}
    if(big>0)for(let i=7;i>0;i--)withA(big,()=>rect(L+i*5*k,Y(y)-i*3*k,W,r.h*k,{f:P.tint,s:P.line,lw:1.3,r:12*k}));
    rect(L,Y(y),W,r.h*k,{f:css(toward(rgb(P.tint),rgb(P.plate),big)),s:big>.02?P.line:null,lw:1.3,r:12*k});if(big>0&&ROOM[id])withA(big,()=>using(id,()=>roomBands(st)));if(id==='cross')arriving(big,st);
    /* The name hangs at the top of the room. When the top of an open room is out of sight, the name stays at the top of the screen. */
    gutter(name,mix(y,Math.min(y,sky),big),big+(1-big)*clamp((Y(y)-2)/10),{top:true});finished(id);
    if(ROOM[id])closedLabels(id,1-big)}})}
/* The labels of a closed room: what goes in at the bottom, and what comes out at the top. */
function closedLabels(id,a){const on=ease(id+'Rows',+(now().id===id||done(id)&&live(id)&&!!signOf('Result')))*smooth(clamp(a*2-1));if(on<=.02)return;rowLabel('Words',X7,xin(id),on);if(id==='cross')rowLabel('Encoder',E7,R.cross.b+222*R.cross.s,on);rowLabel('Result','7 × 512',xout(id),on)}
