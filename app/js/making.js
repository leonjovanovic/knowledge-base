/* How queries, keys and values are made. Everything goes from bottom to top: the vectors, the × with the weights, the result.
   The three ways stand in the same order as in the picture of the paper: V, K, Q. When one input is used twice, its lines split. */
const LANE={v:-1,k:0,q:1}, NODE=358, MADE=490, E_ROW=190;
const nodeX=l=>LEFT+T.wide/2-48+LANE[l]*T.wide*.305;
const madeAt=(l,i)=>[nodeX(l)+(i-3)*20,row(MADE)];
/* What the note points to: the numbers while we are zoomed in, then all 7 results. out = when the camera zooms out. */
const madeAtTime=(l,t,out)=>{const u=line01(t,out,out+.18),x=nodeX(l);return[mix(x+124,x,u),mix(row(NODE)+64,row(MADE)+34,u)]};
const guestX=j=>(nodeX('v')+nodeX('k'))/2+(j-3)*42;
/* When each way is at work, on the clock of the room (1 to 2). */
const PHASE={q:[1.02,1.26],k:[1.28,1.54],v:[1.56,1.8]};
const phase=(l,t,from,to)=>{const[a,b]=PHASE[l];return win(t)(mix(a,b,from),mix(a,b,to))};

function making(t,done,one){const k=cam.k,cross=Z.id==='cross',w=win(t),zoom=one?win(one.t)(.02,.12)*(1-win(one.t)(one.hold?2:.94,one.hold?3:1)):0,late=1-.65*w(2,2.4);
  withA(done*late,()=>{
   if(cross)guests(t);
   for(const l of['v','k','q']){const nx=nodeX(l),fromE=cross&&l!=='q',grow=phase(l,t,.12,.5),born=phase(l,t,.56,.86),busy=one&&one.l===l?1-zoom:1,seen=mix(.35,1,phase(l,t,0,.12));
    for(let i=0;i<7;i++){const x0=fromE?guestX(i):COL(i),y0=fromE?row(E_ROW)+30:xin()+42,h=row(fromE?234+i*5:116+i*5),x1=nx+(i-3)*4.5,hue=fromE?HUE[i]:T.hue[i];
     withA(1-zoom,()=>rail([[x0,y0],[x0,h],[x1,h],[x1,row(NODE)-10]],toward(rgb(P.tint),hue,.85),3.4,grow));
     if(born>0){const[mx,my]=madeAt(l,i);road([[x1,row(NODE)+10],[x1,row(NODE)+50],[mx,row(NODE)+50],[mx,my-24]],hue,Math.max(1,3*k),{p:born,a:.8});madePiece(l,i,mx,my,born,.5)}}
    withA(busy,()=>{withA(seen,()=>{ink(P.mute,1.5);c.beginPath();c.moveTo(X(nx+42),Y(row(NODE)));c.lineTo(X(nx+16),Y(row(NODE)));c.stroke();const set=MAKE[Z.id][l];weights(nx+82,row(NODE),76,84,{name:'W^'+l.toUpperCase(),size:'512 × 64',values:set.W});sign(nx,row(NODE),'×',1,16)});
     withA(born,()=>{const f=clamp(18*k,11,18),x=X(nx+80);text(l.toUpperCase(),x,Y(row(MADE))-f*.5,f,{al:'left'});text('7 × 64',x,Y(row(MADE))+f*.62,small(),{al:'left',w:S.soft,col:P.mute})})})}
   if(zoom>0)oneMade(one,zoom)})}
/* A small query, key or value. */
function madePiece(l,i,x,y,a,z){if(l==='v')tile(x,y,Z.km[i],{id:i+10,w:32,h:SH,n:4,a,z});else piece(l,x,y,Z[l==='q'?'query':'key'][i],{a,z})}

/* The 7 vectors of the encoder arrive from the left. They keep their name E until the weights turn them into keys and values. */
function guests(t){const w=win(t),k=cam.k;for(let j=0;j<7;j++){const u=w(1.26+.003*(6-j),1.31+.003*(6-j),glide);tile(mix(LEFT-30,guestX(j),u),row(E_ROW),ENGLISH[j],{id:j,w:30,h:60,a:Math.min(1,u*6)})}
  const a=w(1.3,1.33),f=clamp(18*k,11,18),x=X(LEFT+22),y=Y(row(E_ROW+58));text('E',x,y-f*.5,f,{al:'left',a});text('7 × 512',x,y+f*.62,small(),{al:'left',a,w:S.soft,col:P.mute})}

/* One word against the weights: every column gives one number. slow = the first column takes its time, and the others wait for the next step. */
function oneMade({l,t,slow},a){const k=cam.k,{who,vec,out,W}=MAKE[Z.id][l],ch=14,cw=19,nx=nodeX(l),gx=nx+44,top0=row(NODE)+42,yr=top0+22,f=6.6*k,cap=clamp(5.6*k,11,18),scan=n=>slow?n===0?line01(t,.2,.86):line01(t,1.06+(n-1)*.24,1.28+(n-1)*.24):line01(t,.16+n*.18,.32+n*.18),
   from=Z.id==='cross'&&l!=='q'?[guestX(6),row(E_ROW)]:[COL(Z.me),xin()],u=win(t)(.02,.14,glide),tx=nx-6,hue=l==='q'||Z.id!=='cross'?Z.qm[Z.me]:Z.km[6];
  tile(mix(from[0],tx,u),mix(from[1],row(NODE),u),hue,{id:Z.me,a});
  withA(a*win(t)(.08,.16),()=>{weights(nx+82,row(NODE),76,84,{values:W});
   vec.forEach((v,r)=>text(num(v),X(tx),Y(top0-(r+.5)*ch),f));text('×',X(nx+30),Y(row(NODE)),cap*1.3);
   text(`x, vector of ${who}`,X(tx-22),Y(row(NODE)-42)+cap*.95,cap,{al:'left'});text('512 numbers',X(tx-22),Y(row(NODE)-42)+cap*2.1,cap*.9,{al:'left',w:S.soft,col:P.mute});
   raised('W^'+l.toUpperCase()+', weights',X(gx),Y(row(NODE)-42)+cap*.95,cap,{al:'left',bare:true});text('512 × 64',X(gx),Y(row(NODE)-42)+cap*2.1,cap*.9,{al:'left',w:S.soft,col:P.mute});
   for(let n=0;n<4;n++){const s=scan(n),busy=s>0&&s<1;for(let r=0;r<6;r++){const hot=busy&&Math.floor(s*6)===r;text(num(W[r][n]),X(gx+n*cw+cw/2),Y(top0-(r+.5)*ch),f*.92,{a:s*6>r?1:.62});
      if(hot){rect(X(gx+n*cw),Y(top0-r*ch),cw*k,ch*k,{s:P.ink,lw:2.5,r:3});rect(X(tx-22)-1,Y(top0-r*ch)-1,TW*k+2,ch*k,{s:P.ink,lw:2.5,r:3})}}
     if(busy)rect(X(gx+n*cw)-1,Y(top0)-1,cw*k+2,84*k+2,{s:P.go,lw:2.2,r:4});
     if(s>0){let sum=0;for(let r=0;r<Math.min(6,Math.floor(s*6+.001));r++)sum+=vec[r]*W[r][n];rect(X(gx+n*cw+1),Y(yr+ch/2),(cw-2)*k,ch*k,{f:P.plate,s:P.ink,lw:s>=1?2.2:1.2,r:2*k,dash:s>=1?null:[4,3]});text(num(s>=1?out[n]:sum),X(gx+n*cw+cw/2),Y(yr),f)}}
   const some=scan(0)>=1;withA(win(t)(.18,.28),()=>{text(`${l}, ${RESULT[l]} of ${who}`,X(gx),Y(yr+ch/2)-cap*2,cap,{al:'left'});text('64 numbers',X(gx),Y(yr+ch/2)-cap*.85,cap*.9,{al:'left',w:S.soft,col:P.mute})})})}
