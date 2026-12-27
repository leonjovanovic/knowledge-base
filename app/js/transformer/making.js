/* How queries, keys and values are made. Everything goes from bottom to top: the vectors, the × with the weights, the result.
   The three ways stand in the same order as in the picture of the paper: V, K, Q. When one input is used twice, its lines split.
   In the attention to the encoder, X comes from below and E from the left. Everything stays in its place:
   to show one word, the weights open where they are, and the other two ways step back. */
const LANE={v:-1,k:0,q:1}, madeSize=()=>area===ENC?.64:.74;
/* Heights below the rows of the scores: the words, the weights and the results. In the room of the encoder also its 7 vectors and their lines. */
const LOW={att:{words:60,node:378,made:522},cross:{words:60,e:290,lines:271,node:505,made:650}}, low=()=>Z.id==='cross'?LOW.cross:LOW.att;
const CROSS=LOW.cross, crossY=y=>plainRow(y,'cross');
/* Each way gets a third of the place beside the column with the names. */
const nodeX=l=>{const a=COL(0)-(area===ENC?28:40),wide=(LEFT+area.wide-18-a)/3;return a+(LANE[l]+1.36)*wide};
const madeAt=(l,i)=>[nodeX(l)+(i-3)*(area===ENC?25:27),plainRow(low().made)];
/* The 7 vectors of the encoder stand between the names and the way of the queries. */
const guestX=j=>COL(0)-8+j*(nodeX('q')-64-COL(0))/6;
const arrival=(w,j)=>w(1.26+.004*(6-j),1.31+.004*(6-j),glide);
/* When each way is at work, on the clock of the room (1 to 2). */
const PHASE={q:[1.02,1.26],k:[1.28,1.54],v:[1.56,1.8]};
const phase=(l,t,from,to)=>{const[a,b]=PHASE[l];return win(t)(mix(a,b,from),mix(a,b,to))};
/* Which of the three ways is at work. The others are pale until all three are ready. */
const working=(l,t)=>{const w=win(t),all=w(1.77,1.82);return Math.max(all,l==='q'?1-w(1.26,1.3):l==='k'?w(1.26,1.3)*(1-w(1.54,1.58)):w(1.54,1.58))};
const askLit=t=>mix(.5,1,working('q',t));
/* When the results leave for their rows. openAttention moves them from there. */
const LEAVES={q:1.82,k:1.86,v:1.88}, CALLED={q:'Query',k:'Key',v:'Value'};
function madePiece(l,i,x,y,a,z){if(l==='v')tile(x,y,Z.km[i],{id:i+10,w:32,h:SH,n:4,a,z});else piece(l,x,y,Z[l==='q'?'query':'key'][i],{a,z})}

function makingBands(t){const w=win(t),cross=Z.id==='cross',rows=w(1.86,1.95),left=w(1.77,1.84),end=1-w(2.05,2.2);rowBand('Words',plainRow(110),128,end);if(cross)rowBand('Encoder',crossY(286),126,end);
  for(const l in CALLED)rowBand(CALLED[l],plainRow(low().made),70,1-left,{up:20});if(rows>0&&t<2.01)rowBand('Value',row(ROW.wait),100,rows);if(rows>0&&t<=2){rowBand('Query',row(ROW.q),100,rows);rowBand('Key',row(cross?ROW.k-10:ROW.k),cross?124:100,rows)}}

/* Lines that turn twice and never cross each other: the ones that go furthest turn last. */
function turning2(xs,node,y0,base,step,hue,grow){const left=xs.filter(x=>x<node).length;xs.forEach((x,i)=>{const h=plainRow(base+(i<left?left-1-i:i-left)*step),x1=node+(i-3)*6;rail([[x,y0],[x,h],[x1,h],[x1,plainRow(low().node-18)]],toward(rgb(P.plate),hue(i),.9),4.2,grow)})}

function making(t,one){const k=cam.k,w=win(t),late=mix(1,.4,w(2,2.3)),cross=Z.id==='cross',L=low(),z=one?opening(one):0,me=Z.me,asked=cross?askLit(t):1,yMade=plainRow(L.made),yNode=plainRow(L.node),rows=w(1.84,1.94),still3=w(1.77,1.82),answers=cross?EN:area.words;
  withA(late,()=>{
   const near=clamp((box.bottom-12-Y(plainRow(L.words)))/16),bold=i=>i===me&&one&&(!cross||one.l==='q');area.words.slice(0,7).forEach((s,i)=>text(s,X(COL(i)),Y(plainRow(L.words)),wordSize(100),{a:near*asked*w(1,1.015),w:bold(i)?S.w:S.soft,col:bold(i)?P.ink:P.mute}));
   const xs={q:Array.from({length:7},(_,i)=>COL(i))};xs.k=xs.v=cross?Array.from({length:7},(_,i)=>guestX(i)):xs.q;
   for(const l of['v','k','q']){const nx=nodeX(l),q=l==='q',guest=cross&&!q,lit=mix(.4,1,working(l,t)),grow=phase(l,t,guest&&l==='k'?.24:.12,.5),born=phase(l,t,.56,.86),hue=i=>guest?HUE[i]:area.hue[i],[start]=PHASE[l],base=cross?q?176:l==='k'?352:386:q?174:l==='k'?204:234,step=guest?l==='k'?8:7:3.6;
    withA(lit*(1-z),()=>{turning2(xs[l],nx,guest?crossY(L.e+39):xin()+42,base,step,hue,grow);
     if(born>0)withA(1-rows,()=>{for(let i=0;i<7;i++){const[mx,my]=madeAt(l,i),x1=nx+(i-3)*6,y0=plainRow(L.node+18),ym=plainRow(L.node+76);road([[x1,y0],[x1,ym],[mx,ym],[mx,my-31]],hue(i),Math.max(1,3.6*k),{p:born,a:.85})}});
     ink(P.mute,1.5);c.beginPath();c.moveTo(X(nx+18),Y(yNode));c.lineTo(X(nx+50),Y(yNode));c.stroke();sign(nx,yNode,'×',1,18);
     if(!one||one.l!==l||z===0)weights(nx+90,yNode,77,83,{name:'W^'+l.toUpperCase(),size:'512 × 64',values:MAKE[Z.id][l].W});
     /* What comes next has empty places, and what is finished says so. */
     const wait=1-w(start-.01,start+.02),over=q?w(1.26,1.3):l==='k'?w(1.54,1.58):0;if(wait>0)withA(wait,()=>{for(let i=0;i<7;i++){const[mx,my]=madeAt(l,i);rect(X(mx)-10*k,Y(my)-29*k,20*k,58*k,{s:P.mute,lw:1.2,r:3*k,dash:[3,3]})}});
     const said=Math.max(wait,over)*(1-still3);if(said>0)text(`${l.toUpperCase()}, ${wait>over?'next':'done'}`,X(nx),Y(yMade+32)-10*TS,SMALL,{a:said})});
    if(born>0)withA(lit*(1-z),()=>{for(let i=0;i<7;i++)if(t<LEAVES[l]+.004*i)madePiece(l,i,...madeAt(l,i),born,madeSize())})}
   if(cross)guests(t,z,one);if(z>0)opened(one,z);
   /* The names of the rows. */
   const next={q:w(1.26,1.29),k:w(1.54,1.57),v:still3};rowLabel(cross?'Decoder':'Words',X7,xin(),cross?mix(.6,1,working('q',t)):1,{key:'Words'});if(cross)rowLabel('Encoder',E7,crossY(L.e),w(1.3,1.33),{dy:-18*TS});
   for(const l in CALLED)rowLabel(CALLED[l],`${l.toUpperCase()}  7 × 64`,yMade,phase(l,t,.56,.86)*(1-next[l])*(1-z));
   if(z>0){const{who}=MAKE[Z.id][one.l],O2=openPlace();rowLabel(`${CALLED[one.l]} of ${who}`,`${one.l}  64 numbers`,yMade,z,{key:CALLED[one.l]});rowLabel(`Vector of ${who}`,'x  512 numbers',plainRow(O2.mid),smooth(clamp(z*2-1)),{key:'x',until:X(O2.x-O2.xw/2)-6})}})}

/* The vectors of the encoder travel along their lines to their places. They keep their name E until the weights turn them into keys and values. */
function guests(t,z,one){const w=win(t),asks=one?.l==='q';for(let j=0;j<7;j++){const u=arrival(w,j),a=Math.min(1,u*6)*(j===6||asks?1:mix(1,.45,z)),x=mix(LEFT-10,guestX(j),u);tile(x,crossY(CROSS.e),ENGLISH[j],{id:j,w:40,h:78,a});
  text(EN[j],X(x),Y(crossY(CROSS.e-55)),wordSize(86),{a:a*w(1.3,1.33),w:j===6&&z>.5&&!asks?S.w:S.soft,col:j===6&&z>.5&&!asks?P.ink:P.mute})}}

/* One word against the weights. The small grid opens, and every column gives one number of the result.
   only = 'first' stops after the first number, and 'rest' goes on from there. */
const openPlace=()=>{const top=low().made-54;return{x:-216,xw:104,left:-88,cell:75,ch:38,top,mid:top-114,turn:Z.id==='cross'?349:200}};
const opening=({t:u,only})=>only==='first'?win(u)(0,.17,glide):only==='rest'?1-win(u)(.86,1,glide):win(u)(0,.19,glide)*(1-win(u)(.88,1,glide));
const columnTime=(u,n,only)=>only==='first'?n?0:line01(u,.24,.94):only==='rest'?n?line01(u,.04+(n-1)*.26,.26+(n-1)*.26):1:n?line01(u,.44+(n-1)*.12,.55+(n-1)*.12):line01(u,.2,.42);
function opened({l,t:u,only},z){const k=cam.k,me=Z.me,{vec,out,W}=MAKE[Z.id][l],guest=Z.id==='cross'&&l!=='q',{x,xw,left,cell:cw,ch,top:t0,mid:m0,turn:r0}=openPlace(),top=plainRow(t0),mid=plainRow(m0),turn=plainRow(r0),made=plainRow(low().made),sx=guest?guestX(6):COL(me),sy=guest?crossY(CROSS.e):xin(),m=guest?Z.km[6]:Z.qm[me],hue=colour(m),full=smooth(clamp((z-.55)/.45)),end=only==='first'?0:win(u)(only?.86:.88,1,glide),f=ch*k>=20?MID:Math.min(SMALL,ch*k*.72);
  /* The vector takes the way up into the calculation. */
  rail([[sx,sy+(guest?40:44)],[sx,turn],[x,turn],[x,mid-ch*3]],hue,5,z);
  const at=along([[sx,sy],[sx,turn],[x,turn],[x,mid]],z);tile(at[0],at[1],m,{id:me,w:mix(40,xw,full),h:mix(78,ch*6,full),a:u<.5&&only!=='rest'?(1-full)*Math.min(1,z*8):0});
  withA(full,()=>{for(let r=0;r<6;r++){const y=Y(top-r*ch);rect(X(x-xw/2),y+1,xw*k,ch*k-2,{f:css(toward(rgb(P.plate),hue,.28+.13*Math.abs(vec[r]))),r:4});text(num(vec[r]),X(x),y+ch*k/2,f)}text('×',X((x+xw/2+left)/2),Y(mid),BIG)});
  /* The grid of the weights grows from its small place. */
  const gx=mix(nodeX(l)+90,left+cw*2,z),gy=mix(plainRow(low().node),mid,z),gw=mix(77,cw*4,z),gh=mix(83,ch*6,z),x0=X(gx-gw/2),y0=Y(gy+gh/2),w1=gw*k/4,h1=gh*k/6;rect(x0-3,y0-3,gw*k+6,gh*k+6,{f:P.plate,s:P.mute,lw:1.5,r:4});
  const s=[0,1,2,3].map(n=>columnTime(u,n,only)),busy=s.findIndex(v=>v>0&&v<1),last=s[3]>=1?-1:s.findLastIndex(v=>v>0),row0=busy<0?-1:Math.min(5,Math.floor(s[busy]*6));
  for(let r=0;r<6;r++)for(let n=0;n<4;n++){const cx=x0+n*w1,cy=y0+r*h1,on=n===last||s[3]>=1;c.fillStyle=css(toward(rgb(P.plate),rgb(P.ink),.06+mix(.42,.3,z)*Math.abs(W[r][n])));c.fillRect(cx+.7,cy+.7,w1-1.4,h1-1.4);text(num(W[r][n]),cx+w1/2,cy+h1/2,f,{a:full*(on||last<0?1:.62)})}
  withA(full,()=>{raised('W^'+l.toUpperCase(),X(left+cw*4+18),Y(mid)-9,MID,{al:'left'});text('512 × 64',X(left+cw*4+18),Y(mid)+9,SMALL,{al:'left',w:S.soft,col:P.mute});
   if(last>=0){const px=X(left+(last+.5)*cw);rect(X(left+last*cw),Y(top),cw*k,ch*6*k,{s:P.go,lw:3,r:4});rect(X(x-xw/2)-1,Y(top)-1,xw*k+2,ch*6*k+2,{s:P.go,lw:3,r:5});ink(P.go,3);c.beginPath();c.moveTo(px,Y(top)-2);c.lineTo(px,Y(made-25));c.stroke()}
   if(row0>=0)for(const[a,b]of[[x-xw/2,xw],[left+busy*cw,cw]])rect(X(a),Y(top-row0*ch),b*k,ch*k,{s:P.ink,lw:2.5,r:3})});
  /* The result has one place for every column. At the end it folds up and becomes one of the 7. */
  const[mx]=madeAt(l,guest?6:me);for(let n=0;n<4;n++){const born=s[n]>0,px=mix(left+(n+.5)*cw,mx+(n-1.5)*5,end),W0=mix(cw-5,5,end)*k,H0=mix(50,58,end)*k;let sum=0;if(born)for(let r=0;r<Math.min(6,Math.floor(s[n]*6+.001));r++)sum+=vec[r]*W[r][n];
   withA(Math.min(1,full+end*z*2),()=>{rect(X(px)-W0/2,Y(made)-H0/2,W0,H0,{f:!born||l==='q'?P.plate:l==='k'?P.ink:css(toward(rgb(P.plate),hue,.55)),s:n===last&&end<=0?P.go:l==='v'&&born?css(hue):P.ink,lw:n===last&&end<=0?3:1.4,r:4,dash:born?null:[4,4]});if(born)text(num(s[n]>=1?out[n]:sum),X(px),Y(made),f,{a:1-clamp(end*3),col:l==='k'?P.plate:P.ink})})}}

/* ---------- what the note points to ---------- */
/* All three ways in one step: the line shows the results of the query, and at the end the rows. */
const allWays=id=>t=>using(id,()=>{const a=1+line01(t,.07,1),w=win(a);if(a<1.84){const y=plainRow(low().made);return[madeAt('q',6)[0]+16,y,y,w(1.18,1.22)*(1-w(1.77,1.82))]}const y=row(ROW.k);return[KCOL(6)+36,y,y,w(1.95,1.99)]});
/* One way: first the vector that goes in, then the number that is made, then the results. The line comes from the side and turns down. */
const wayPoint=(id,l,t,s,e)=>using(id,()=>{const{made}=low(),guest=id==='cross'&&l!=='q',[mx]=madeAt(l,6),show=(...p)=>1-Math.max(...p.map(v=>1-clamp(Math.abs(t-v)/.025-.2)));
  if(t<s+.05){const y=guest?crossY(CROSS.e):xin();return[(guest?guestX(6):COL(6))+22,y,y,show(s+.05)*(l==='q'?line01(t,.04,.06):1)]}if(t<e-.03){const y=plainRow(made);return[openPlace().left+4*openPlace().cell+2,y,y,show(s+.05,e-.03)]}
  return[mx,plainRow(made+(l==='q'?0:30)),plainRow(made+(l==='q'?0:72)),show(e-.03)]});
