/* One whole picture of the Transformer: both towers, everything that moves in them, and the words below them. */
/* What is on screen: the tower you are in, and the other one when the two work together. */
const bothTowers=n=>n.depth===1||n.id==='out';
const sightOf=n=>bothTowers(n)||towerOf(n)===DEC?[1,1]:[1,0];
/* How visible the two towers are now, and how visible they were when the step began. */
let SIGHT=[1,0], sightBefore=null;
const leave=wasAway=>{sightBefore=wasAway?[1,1]:[...SIGHT]};

function drawTransformer(n,st,share){const W=towerOf(n);SIGHT=sightOf(n).map((v,i)=>mix(share<1&&sightBefore?mix(sightBefore[i],v,share):v,1,away));link=st.link??(W===DEC?1:0);
  withA(SIGHT[0],()=>inArea(ENC,()=>scene(W===ENC?st:{out:W===DEC?1:null})));
  withA(SIGHT[1],()=>{linkRoads();inArea(DEC,()=>scene(W===DEC?st:{}))});
  [ENC,DEC].forEach((w,i)=>withA(SIGHT[i],()=>inArea(w,()=>names(w===W,st))));titles(SIGHT)}

/* One tower with everything that happens in it. The keys of st say which parts are at work. */
function scene(st){const k=cam.k,F=area.floors[0];tower(st);rooms(st);/* The stripe follows one word up its column. While queries, keys and values are made, there is none, because they don't stand in the columns. In the attention to the encoder there is none either, because the columns belong to English words. */
  const room0=st.z||area.rooms[0][0],stripe=o(F)*(1-smooth(o('cross')))*(st.a!=null?1-smooth(o(room0))*(1-win(st.a)(2,2.2)):1);if(stripe>.02)withA(stripe,()=>rect(X(COL(area.me)-48),Y(R[F].b+R[F].h),96*k,R[F].h*k,{f:'rgba(128,128,128,.10)',r:10*k}));
  if(st.tok!=null)tokenizer(st.tok);if(st.shift!=null)firstTokens(st.shift);if(st.emb!=null)embedding(st.emb);if(st.pos!=null)position(st.pos);if(st.climb)climbing(st.climb);
  if(st.loop!=null){if(st.loop>.34)withA(1-win(st.loop)(.83,.9),()=>riding(st.ride,8));again(st.loop)}else if(st.ride!=null&&!st.lin)riding(st.ride);
  if(st.lin!=null&&st.loop==null&&(st.ride==null||st.lin>0))scoreTiles(st.lin);else if(area===DEC&&towerOf(now())===DEC&&done('lin')&&st.loop==null)scoreTiles(2);
  for(const[id]of area.rooms)if(ROOM[id])using(id,()=>{const live=(st.z||'att')===id;if(live&&st.shut!=null)closedAttention(st.shut);if(live&&st.a!=null)openAttention(st,true);else if(o(id)>0)openAttention({a:done(id)?6:1},false)});
  for(const id in NORM)if(st[id])addAndNorm(id,st[id]);
  if(st.ffn!=null)feedForward(st.ffn);if(st.out!=null)output(st.out)}
/* The names of the towers, while you can see both. */
function titles(sight){const k=cam.k,y=Math.max(R.enc.h,R.dec.h)+162,a=clamp((1.4-k/VIEW.both().k)/.25)*sight[1];[[ENC,'Encoder'],[DEC,'Decoder']].forEach(([w,name])=>inArea(w,()=>text(name,X(LEFT),Y(y),clamp(64*k,15,26),{al:'left',a})))}

/* The words: under the tower, or on a strip at the bottom when the tower's foot is out of sight.
   In the decoder they move one place to the right first, and the last place stays empty until the next word is written. */
function names(active,st){const k=cam.k,gap=100*k,yb=Y(TEXT),dec=area===DEC,landed=dec&&st.loop!=null?win(st.loop)(.27,.3):0,first=area.slabs[0],open=smooth(o(first));if(!active&&(dec||X(LEFT)<box.left-20))return;const shift=st.shift!=null?win(st.shift):null;
  const list=area.words.slice(0,area.n).map((w,i)=>[w,!shift?COL(i):i?mix(COL(i-1),COL(i),shift(.12,.4,glide)):COL(0),!shift||i?1:shift(.34,.46)]);if(landed)list.push([area.words[7],COL(7),landed]);
  const sign0=signs()['@words'], v=ease(area.id+'footTag',+!!(active&&sign0&&(first!==now().id||open<.5))), said=sign0||['In','text'];
  /* While the first part is open, the words stand inside it. */
  if(first==='tok'&&open>0){const y=Y(tokRow('Text')),old=mix(1,.6,st.tok!=null?win(st.tok)(1,1.12):1);if(open>.5)list.forEach(([w,x])=>text(w,X(x),y,Math.min(MID,gap/4.1),{a:old*open}))}
  if(yb<box.bottom-8)withA(1-(open>.5?1:open*2),()=>{const y=yb+6;if(gap>=46*TS){if(v>.02&&!isFar())tag(said[0],said[1],columnStart(),y,v);list.forEach(([w,x,a])=>text(w,X(x),y,Math.min(gap>=62*TS?MID:SMALL,gap/4.1),{halo:P.bg,a}));if(dec&&landed<1)withA(1-landed,()=>rect(X(COL(7))-gap*.36,y-11,gap*.72,22,{s:P.mute,lw:1.4,r:6,dash:[4,4]}));return}
   const size=clamp(k*46,11.5*TS,MID),lines=wrap(list.filter(([,,a])=>a>.5).map(([w])=>w),size,area.wide*k+10);lines.forEach((l,i)=>text(l,X(LEFT+area.wide/2)+22*v,yb+(isFar()?16:6)+i*size*1.25,size,{halo:P.bg}));if(v>.02)pill(said[0],X(LEFT+area.wide/2)+22*v-measure(lines[0],size)/2-44*TS,yb+(isFar()?16:6),v)});
  /* The strip at the bottom. A room that shows its own words doesn't need it. */
  if(!active||yb<box.bottom-8)return;const z=st.z?ROOM[st.z]:o(area.rooms[0][0])>.5?ROOM[area.rooms[0][0]]:null,own=z&&st.a!=null?using(z.id,()=>smooth(o(z.id))*clamp((box.bottom-12-Y(plainRow(low().words)))/16)):0,a=smooth(clamp((box.w/gap-3.6)/1.6))*(1-own);withA(a,()=>{const f=MID,h=f+15*TS,y=box.bottom-h/2,x0=X(LEFT),later=dec&&(st.hide>0);/* What lies behind the strip fades out softly above it. */const g=c.createLinearGradient(0,box.bottom-h-18,0,box.bottom-h);g.addColorStop(0,css(rgb(P.plate)).replace('rgb','rgba').replace(')',',0)'));g.addColorStop(1,P.plate);c.fillStyle=g;c.fillRect(x0,box.bottom-h-18,area.wide*k,18);c.fillStyle=P.plate;c.fillRect(x0,box.bottom-h,area.wide*k,h+2);ink(P.line,1.2);c.beginPath();c.moveTo(x0,box.bottom-h);c.lineTo(x0+area.wide*k,box.bottom-h);c.stroke();list.forEach(([w,x],i)=>text(w,X(x),y,Math.min(f,gap/4.1),{w:i===area.me?S.w:S.soft,col:i===area.me?P.ink:P.mute}));if(dec)text(later?SR[7]:'?',X(COL(7)),y,Math.min(f,gap/4.1),{w:S.soft,col:P.mute,a:later?st.hide<.14?st.hide/.14:1:.7})})}
