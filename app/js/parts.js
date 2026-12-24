/* The parts around attention, for both towers: tokenizer, embedding, position, add and normalise, feed-forward and the closed floors. */
const NAMES={tok:'Tokenizer',emb:'Embedding',pos:'Position',f1:'Floor 1',f2:'Floor 2',f3:'Floor 3',f4:'Floor 4',f5:'Floor 5',f6:'Floor 6',out:'Output',dtok:'Words|so far',demb:'Embedding',dpos:'Position',d1:'Floor 1',d2:'Floor 2',d3:'Floor 3',d4:'Floor 4',d5:'Floor 5',d6:'Floor 6',lin:'Scores',pick:'Next|word'};
const gutter=(t,y,a=1)=>{const k=cam.k,f=clamp(k*24,10.5,19),l=t.split('|');l.forEach((s,n)=>text(s,X(LEFT+(k<.7?9:20)),Y(y)+(n-(l.length-1)/2)*f*1.12,f,{al:'left',a,halo:k<.42?P.plate:null}))};
const lanes=()=>({y0:part(T.pos,.3),h:R[T.pos].h*.36/6});
const TX=j=>-335+T.pick[j]*10, tableY=()=>part(T.emb,.46), tableH=()=>mix(38,TH,smooth(o(T.emb)));

/* The embedding table. There is only one: both towers read from it, and the scores at the end use it again. */
function table(p,{y=tableY(),h=tableH(),pick=T.pick,hue=T.hue,label=smooth(o(T.emb)),lit}={}){const k=cam.k;for(let n=0;n<68;n++){const j=pick.indexOf(n),r=rng(n+60),x=X(-340+n*10),on=j<0?0:lit?lit(j):p!==null?win(p)(.26,.4):0,gone=j>=0&&p!==null?win(p)(.5,.6):0;for(let i=0;i<6;i++){const v=r();c.globalAlpha=A*(j>=0?1-.75*gone:1);c.fillStyle=css(toward(rgb(P.plate),j>=0?toward(rgb(P.mute),hue[j],on):rgb(P.mute),(.12+.45*v)*(1+on*.6)));c.fillRect(x+.5,Y(y+h/2-i*h/6),Math.max(1,10*k-1),h/6*k-.5)}}c.globalAlpha=A;
  const f=clamp(16*k,11,15);withA(label,()=>{text('T = table, 512 × 37,000. One column per token',X(-340),lit?Y(y-h/2)+f*1.25:Y(y+h/2)-f*1.1,clamp(15*k,10.5,15),{al:'left'});rect(X(-340)-3,Y(y+h/2)-3,680*k+6,h*k+6,{s:P.mute,lw:1.5,r:4});})}
function waves(p,front){const k=cam.k,L=lanes();for(let n=0;n<6;n++){const y=q=>L.y0+(5.5-n)*L.h+wave(n,q)*L.h*.38;const draw=(end,a,lw)=>withA(a,()=>{ink(P.ink,lw);c.beginPath();for(let q=-.3;q<=end;q+=.08){const x=X(COL(q)),yy=Y(y(q));q===-.3?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()});if(!front)draw(6.35,.22,Math.max(.7,1.5*k));else if(p!==null&&p>.1&&p<1.6)draw(mix(-.2,6.35,line01(p,.12,.8)),.85*(1-win(p)(1.02,1.3)),Math.max(1.2,2.4*k))}}
function chip(i,x,y,a,ida,z=1,word=T.words[i],id=T.ids[i],col=T.hue[i]){withA(a,()=>{const k=cam.k*z,w=82*k,h=46*k;rect(X(x)-w/2,Y(y)-h/2,w,h,{f:css(toward(rgb(P.plate),col,.28)),s:css(col),lw:Math.max(1.2,2*k),r:8*k});if(17*k<9.5)text(ida>.5?id:word,X(x),Y(y),Math.min(23*k,13),{min:6});else{text(word,X(x),Y(y)-h*.2*ida,17*k);text(id,X(x),Y(y)+h*.24,15*k,{a:ida,col:P.mute})}})}

function tokenizer(p){const w=win(p),k=cam.k;PIECES.forEach((rounds,i)=>{const all=rounds[0],yy=[part('tok',.2),part('tok',.5),part('tok',.8)],lw=11.6,lay=seg=>{const out=[];let x=0;seg.forEach(s=>{for(const _ of s){out.push(x);x+=lw}x+=3.2});const t=x-3.2;return{xs:out.map(v=>v-t/2),seg}};
   const A0=lay(rounds[0]),A1=lay(rounds[1]),A2=lay(rounds[2]),j1=w(1.28,1.55),j2=w(1.7,1.96),up=w(1.02,1.28,glide),inn=w(.1+i*.03,.55+i*.03,glide),one=w(2.02,2.2),go=w(2.12,2.45,glide),y=mix(mix(mix(TEXT,yy[0],inn),yy[1],up),yy[2],go);
   if(p<2.3&&inn>0)withA(Math.min(1,inn*3)*(1-one),()=>{const xs=A0.xs.map((v,n)=>mix(mix(v,A1.xs[n],j1),A2.xs[n],j2)),bh=30*k;[[A0,1-j1],[A1,j1*(1-j2)],[A2,j2]].forEach(([L,a])=>{let n=0;for(const s of L.seg){const x0=xs[n],x1=xs[n+s.length-1]+lw;n+=s.length;withA(a,()=>rect(X(COL(i)+x0),Y(y)-bh/2,(x1-x0)*k,bh,{f:css(toward(rgb(P.plate),HUE[i],.22)),s:css(HUE[i]),lw:Math.max(1,1.5*k),r:4*k}))}});[...all.join('')].forEach((ch,n)=>text(ch,X(COL(i)+xs[n]+lw/2),Y(y),17*k,{min:5}))});
   if(p>2)chip(i,COL(i),mix(y,rest('emb'),w(2.72,3,glide)),one,w(2.45,2.65))})}

function embedding(p){const w=win(p),k=cam.k,y0=part(T.emb,.12),y1=part(T.emb,.8),h=tableH();for(let j=0;j<T.n;j++){const inn=w(0,.2,glide),lift=w(.5,.94,glide),drop=w(1.72,2,glide);
   if(p<1.6)chip(j,COL(j),mix(rest(T.emb),y0,inn),mix(1,.35,w(.5,.8))*(1-w(1.3,1.6)),1,mix(1,.86,inn));
   if(p>.18&&p<1)road(curve(COL(j),y0+22,TX(j),tableY()-h/2),T.hue[j],Math.max(1.4,4*k),{p:w(.2+j*.012,.38+j*.012),a:1-w(.75,1)});
   if(lift>0){const b=along([[TX(j),tableY()],[TX(j),tableY()+h*.9],[COL(j),y1-60],[COL(j),y1]],lift),s=mix(.34,1,w(1.12,1.5));tile(b[0],mix(b[1],rest(T.pos),drop),T.start[j],{id:j,w:mix(10,TW,w(.6,.94)),h:mix(h,TH,lift),s,z:1+.14*Math.sin(Math.PI*w(1.12,1.6,x=>x))})}}
  const op=smooth(o(T.emb));rowName('Ids','7',y0,op*w(.1,.25)*(1-w(1.3,1.6)));rowName('Vectors','X  7 × 512',y1,op*w(.86,1));text('1 block = 1 word. Its 6 cells stand for 512 numbers.',X(COL(0)-22),Y(y1-64),clamp(15*k,10.5,15),{al:'left',a:op*w(.86,1)*(1-w(1.02,1.1)),w:S.soft,col:P.mute});
  if(p>1.02&&p<1.75)text('× √512 = 22.6',X(COL(6)+38),Y(y1+58),clamp(20*k,12,20),{al:'right',a:w(1.05,1.2)*(1-w(1.6,1.75))})}

function position(p){const DOTTED=[];const w=win(p),k=cam.k,y0=part(T.pos,.13),y1=part(T.pos,.8),L=lanes(),full=L.h*6,mid0=L.y0+full/2,grey=rgb(P.mute);for(let i=0;i<T.n;i++){const x=COL(i),inn=w(0,.14,glide),seen=line01(p,.12,.8)*6.55-.2-i,read=clamp(seen*2.4),go=w(1.05,1.42,glide),meet=w(1.5,1.68),out=w(1.76,2,glide),done=w(1.6,1.72);
   if(p<1.74)tile(mix(x,x-21,go)+21*meet,mix(mix(rest(T.pos),y0,inn),y1,go),T.start[i],{id:i,z:mix(1,.8,go)+.2*meet,a:1-done});
   if(read>0&&p<1.74){const h=mix(full,TH,go);withA(read*(1-done),()=>tile(mix(x,x+21,go)-21*meet,mix(mid0,y1,go),null,{col:grey,h,id:i,vals:WAVE.map((_,n)=>(wave(n,i)+1)/2*mix(.5,.92,go)+.05),z:mix(1,.8,go)+.2*meet}));if(go<.05)DOTTED.push([i,read])}
   if(p>1.6)tile(x,mix(y1,rest(T.floors[0]),out),T.start[i],{id:i,a:done});if(p>1.3)plus(x,y1,14,w(1.36,1.46)*(1-w(1.52,1.62)))}
  const op=smooth(o(T.pos));rowName('Position','P  7 × 512',mid0,op*w(.3,.6)*(1-w(1.05,1.2)));rowName('Meaning','X  7 × 512',y0,op*w(.1,.2)*(1-w(1.02,1.1)));rowName('X + P','X  7 × 512',y1,op*w(1.6,1.75)*(1-w(1.86,1.98)));
  waves(p,true);for(const[i,read]of DOTTED)for(let n=0;n<6;n++)withA(read,()=>{c.beginPath();c.arc(X(COL(i)),Y(L.y0+(5.5-n)*L.h+wave(n,i)*L.h*.38),Math.max(2,4.4*k),0,7);c.fillStyle=P.ink;c.fill();ink(P.plate,1.4);c.stroke()})}

/* The tiles rise through closed floors, and each floor changes their colour a little. */
const stops=()=>[...T.floors,T.top].map(rest);
const meaning=(i,at)=>{const f=clamp(Math.floor(at),0,5),u=at-f;return blend(T.mean[f][i],T.mean[f+1][i],smooth(clamp(u*1.4-.2)))};
function climbing([a,b,t],n=T.n){const s=stops(),at=mix(a,b,t),f=Math.min(5,Math.floor(at)),u=at-f,y=mix(s[f],s[f+1],mix(u,smooth(u),.7));for(let i=0;i<n;i++){const m=meaning(i,at);if(t>0)straight(COL(i),s[a],y,colour(m),Math.max(1.3,4*cam.k),.45);tile(COL(i),y,m,{id:i})}}
/* The whole way in one go, from the words to the top: chips first, then vectors. */
function riding(t,n=T.n){const s=[TEXT,rest(T.emb),rest(T.pos),...stops()],at=t*(s.length-1),f=Math.min(s.length-2,Math.floor(at)),y=mix(s[f],s[f+1],at-f),born=win(at)(1.3,1.7);for(let i=0;i<n;i++){const m=meaning(i,clamp(at-3,0,6));if(at>2)straight(COL(i),s[2],y,colour(m),Math.max(1.2,4*cam.k),.4);chip(i,COL(i),y,(1-born)*win(at)(0,.2),1,.8);tile(COL(i),y,m,{id:i,a:born})}}
function floorPicture(id,f,glow){if(T===DEC)return decoderFloor(id,f,glow);const r=R[id],k=cam.k,q=1-o(id);if(q<=.02)return;withA(q,()=>{for(let i=0;i<N;i++){straight(COL(i),r.b,r.b+r.h,rgb(P.line),Math.max(1,3*k));funnel(COL(i),part(id,.62),part(id,.92))}SELF[f].forEach((line,i)=>line.forEach((w,j)=>{if(w>.06)road(curve(COL(j),part(id,.06),COL(i),part(id,.5)),HUE[j],w*mix(12,26,glow)*k,{a:mix(.3,.95,glow)})}));for(let i=0;i<N;i++)plus(COL(i),part(id,.56),7)})}

/* Where each "add and normalise" gets its two vectors: from = the old one, by = the new one. An exit means the floor ends here. */
const NORM={
 an1:{from:()=>xin('att'),by:()=>xout('att'),old:MEAN[0],add:TAKE,sum:ONE,lines:'att',part:'attention'},
 an2:{from:()=>mid('an1'),by:()=>part('ffn',.92),old:ONE,add:ONE,sum:MEAN[1],exit:'f2',part:'network'},
 dn1:{from:()=>xin('mask'),by:()=>xout('mask'),old:SAME,add:HEARD,sum:AFTER_BACK,lines:'mask',part:'attention'},
 dn2:{from:()=>xin('cross'),by:()=>xout('cross'),old:AFTER_BACK,add:SEEN,sum:AFTER_OVER,lines:'cross',part:'attention'},
 dn3:{from:()=>mid('dn2'),by:()=>part('dffn',.92),old:AFTER_OVER,add:AFTER_OVER,sum:DMEAN[1],exit:'d2',part:'network'}};
/* Old vector plus new vector, then the numbers become bars, get centred and scaled, and turn back into a tile. */
function addAndNorm(id,{u,v,leave=0}){const n=NORM[id],w=win(u),y=mid(id),y0=n.from(),y1=n.by();for(let i=0;i<T.n;i++){const x=COL(i),go=w(.05,.5,glide),meet=w(.64,.84),done=w(.78,.94);
   if(u>0)straight(x,y0,mix(y0,y,go),colour(n.old[i]),clamp(4*cam.k,1.2,5),.5*(1-win(v)(0,.06)));
   if(done<1){const z=mix(1,.8,go)+.2*meet,a=1-done;tile(mix(x,x-21,go)+21*meet,mix(y0,y,go),n.old[i],{id:i,a,z});tile(mix(x,x+21,go)-21*meet,mix(y1,y,go),n.add[i],{id:n.exit?i+7:30+i,a,z});plus(x,y,14,w(.46,.58)*(1-w(.7,.8)))}
   if(done>0)normal(i,x,n.exit?mix(y,rest(n.exit),glide(leave)):y,v,n.sum[i],done)}}
function normal(i,x,y,v,m,a){if(i===T.me&&closeUp())withA(a*win(v)(.68,.74)*(1-win(v)(.92,.98)),()=>{const n=(q,s,name)=>{sign(x+q-17,y,s,1,6);weights(x+q,y,15,TH,{name,size:'512',rows:6,cols:1,values:(s==='×'?GAMMA:BETA).map(v=>[Math.abs(v)*.6])})};n(96,'×','γ');n(136,'+','β')});if(i!==T.me&&closeUp())a*=1-.9*win(v)(.64,.72)*(1-win(v)(.92,.98));const w=win(v),k=cam.k,on=w(.015,.09)*(1-w(.9,.985));withA(a,()=>{tile(x,y,m,{id:i,a:1-on});if(on<=0)return;const cen=w(.14,.29),sc=w(.4,.6),gb=w(.73,.88),st=STAT[i],hue=colour(m),u=20*k,ch=TH/6*k,y0=Y(y+TH/2),px=X(x);
   withA(on,()=>{const line=(dx,t,col,dash)=>{ink(col,Math.max(1,1.3*k));c.setLineDash(dash);c.beginPath();c.moveTo(px+dx,y0-6*k);c.lineTo(px+dx,y0+TH*k+6*k);c.stroke();c.setLineDash([])};line(0,1,P.mute,[]);
     if(i===T.me&&closeUp()){const f=clamp(8*k,13,20);text('x, the vector of “'+T.words[i]+'”',px,y0-f*1.9,f);text('μ = '+num(st.m,2),px+st.m*u,y0+TH*k+f*1.5,f,{a:1-w(.12,.16)});text('σ = '+num(st.s,2),px+st.s*u,y0+TH*k+f*1.5,f,{a:w(.34,.4)*(1-w(.62,.68))})}
     withA(1-w(.31,.38),()=>line(st.m*(1-cen)*u,1,P.ink,[5,4]));const sp=mix(st.s,1,sc);withA(w(.34,.4)*(1-w(.66,.72)),()=>{line(sp*u,1,P.ink,[2,3]);line(-sp*u,1,P.ink,[2,3])});
     RAW[i].forEach((r,n)=>{let q=(r-st.m*cen)/mix(1,st.s,sc);q=mix(q,q*GAMMA[n]+BETA[n],gb);const bw=q*u*on;rect(bw>0?px:px+bw,y0+(n+.14)*ch,Math.abs(bw),ch*.72,{f:css(toward(rgb(P.plate),hue,.9)),r:2*k});if(ch>15&&(i===T.me||k>2.6))text(num(q,2),px+(q>0?-4*k:4*k),y0+(n+.5)*ch,Math.min(ch*.62,15),{al:q>0?'right':'left',col:i===T.me?P.ink:P.mute})})})})}

/* Feed-forward: a tile spreads into four columns, some cells switch off, and it closes again. */
const WIDEN={enc:{id:'ffn',from:'an1',m:ONE},dec:{id:'dffn',from:'dn2',m:AFTER_OVER}};
/* Where the two products and the two sums stand, as a part of the room. */
const FF={w1:.095,b1:.195,w2:.72,b2:.815};
function networkParts(id,a,f){const y=n=>part(id,FF[n]);meeting(y('w1'),'×',{name:'W₁',size:'512 × 2048',w:92,h:36,rows:4,cols:14,seed:21,label:'below'},a);meeting(y('b1'),'+',{name:'b₁',size:'2048',w:92,h:9,rows:1,cols:14,seed:22,label:'above'},a);
  meeting(y('w2'),'×',{name:'W₂',size:'2048 × 512',w:44,h:50,rows:9,cols:5,seed:23,label:'below'},a);meeting(y('b2'),'+',{name:'b₂',size:'512',w:44,h:9,rows:1,cols:5,seed:24,label:'above'},a);rowName('Detectors','H  7 × 2048',mid(id)-(cam.k<.6?78:0),a*win(f)(.3,.42))}
function feedForward(f){const{id,from,m}=WIDEN[T.id],w=win(f),y0=mid(from),ym=mid(id),y1=part(id,.92);for(let i=0;i<T.n;i++){const x=COL(i),up=w(.02,.36,glide),down=w(.62,.96,glide),wide=w(.2,.38)*(1-w(.7,.86)),off=w(.44,.57)*(1-w(.62,.72));tile(x,y0,m[i],{id:i});wideTile(x,mix(mix(y0,ym,up),y1,down),m[i],wide,off,i,w(0,.03),down)}}
function wideTile(x,y,m,wide,off,id,a,late){if(wide<.01)return tile(x,y,m,{id:late>.5?id+7:id,a});withA(a,()=>{const k=cam.k,W=mix(TW,21,wide)*k,ch=TH/6*k,col=colour(m);for(let q=0;q<4;q++)for(let i=0;i<6;i++){const v=PATTERN[(id*4+q)%40][i],dead=PATTERN[(id*5+q+9)%40][i]<.66;cell(X(x+(q-1.5)*23*wide)-W/2,Y(y)-TH/2*k+i*ch,W,ch,col,v*(dead?1-off:1),dead&&off>.5)}})}

/* The finished vectors wait at the top of the encoder. */
function output(t){const y=mix(rest('out'),mid('out'),win(t)(0,.28,glide));for(let i=0;i<T.n;i++){const m=MEAN[6][i];straight(COL(i),rest(show.includes(BY.more)?'f2':'f1'),y,colour(m),Math.max(1.3,4*cam.k),.45*(1-win(t)(.02,.35)));tile(COL(i),y,m,{id:i})}}

/* Everything that is always there, with or without data in it. */
function tower(st){const k=cam.k,cl=st.climb?mix(...st.climb):st.ride!=null?st.ride*9-3:null;T.slabs.forEach(id=>{const r=R[id],y=Y(r.b+r.h),h=r.h*k;if(y>vh+30||y+h<-30)return;plate(X(LEFT),y,T.wide*k,h);const open=smooth(o(id)),f=T.floors.indexOf(id);
   if(id===T.emb)table(st.emb??null);if(id===T.pos)waves(st.pos??null);
   if(id==='tok'&&st.tok==null||id==='dtok'&&st.shift==null)withA(.55,()=>T.words.forEach((w,i)=>{for(let n=0;n<3;n++)rect(X(COL(i)-24+n*17),Y(mid(id))-9*k,14*k,18*k,{s:P.mute,lw:1.1,r:3*k})}));
   if(id==='out'&&st.out==null)for(let i=0;i<T.n;i++)straight(COL(i),r.b,r.b+r.h,rgb(P.line),Math.max(1,3*k));
   if(f>=0)floorPicture(id,f,cl===null?0:clamp(1-Math.abs(cl-f-.5)*1.3));if(id==='lin')scores(st.lin??(done('lin')?2:0));if(id==='pick')choose(st);
   if((f!==0||open<1)&&k>.24)gutter(NAMES[id],mix(r.b+r.h/2,r.b+r.h-26,WIDEOPEN[id]?open:0),f===0?1-open:1)})
  const s=clamp(17*k,10.5,14);if(k>.3&&k<2)for(const[id,t]of[[T.emb,'7 ids'],...[T.pos,...T.floors.slice(0,2),T.top].map(id=>[id,'7 × 512'])])text(t,X(LEFT+T.wide-8),Y(rest(id)),s,{al:'right',w:S.soft,col:P.ink,halo:P.bg})}
/* The rooms of floor 1 while it is open. */
function rooms(st){const F=T.floors[0],a=smooth(clamp((o(F)-.3)/.7));if(a<=0)return;const k=cam.k,L=X(LEFT+16),W=(T.wide-32)*k;
  withA(a,()=>{for(let i=0;i<T.n;i++)straight(COL(i),R[F].b,R[F].b+R[F].h,rgb(P.line),clamp(3*k,1,4));
   for(const[id,name]of T.rooms){const r=R[id],y=r.b+r.h;
    if(name==='add'){gutter('Add +|norm',mid(id));if(st[id]&&k>.5&&!closeUp())text(`X + ${NORM[id].part}`,X(LEFT+20),Y(mid(id)-46),small(),{al:'left',w:S.soft,col:P.mute});if(!st[id])for(let i=0;i<T.n;i++)plus(COL(i),mid(id),14,.6);continue}
    if(name==='ffn'){const g=smooth(o(id));gutter('Feed-|forward',mix(mid(id),y-34,g));withA(1-.6*g,()=>{for(let i=0;i<T.n;i++)funnel(COL(i),part(id,.04),part(id,.96))});if(g>0)networkParts(id,g,st.ffn??0);continue}
    const big=smooth(o(id));if(big>0)for(let i=7;i>0;i--)withA(big,()=>rect(L+i*5*k,Y(y)-i*3*k,W,r.h*k,{f:P.tint,s:P.line,lw:1.3,r:12*k}));
    rect(L,Y(y),W,r.h*k,{f:P.tint,s:big>.02?P.line:null,lw:1.3,r:12*k});if(id==='cross')arriving(big,st);gutter(name,y-(30+10*(name.split('|').length-1))*r.s)}})}
