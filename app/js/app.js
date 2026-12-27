/* Time, buttons and the note. */
const list=[];
let start=TREE, depth=1, at=0, t=0, show=[];
/* Parts opened or closed by hand. Changing the depth clears them. */
const byHand=new Map();
const isOpen=n=>!!n.kids&&(n===start||(byHand.get(n.id)??(n.depth-start.depth<depth)));
const flatten=n=>isOpen(n)?n.kids.flatMap(flatten):[n];
const now=()=>show[at];
/* The overview: at low depth the camera shows a whole tower, or both. Deeper, every step has its own camera. */
const overview=n=>n.depth===2&&start.depth+depth<=2, bothTowers=n=>n.depth===1||n.id==='out';
const camOf=(n,p)=>inside(towerOf(n),()=>overview(n)&&!bothTowers(n)&&n.id!=='loop'?VIEW.tower():n.cam(p));

/* ---------- drawing one moment ---------- */
let camFrom=null, camMix=1, noteY=null;
const ORDER={};{let n=0;(function walk(x){ORDER[x.id]=n++;(x.kids||[]).forEach(walk)})(TREE)}
/* Is this part already behind us? */
const done=id=>ORDER[now().id]>ending(BY[id]);
/* What is on screen: the tower you are in, and the other one when the two work together. */
const sightOf=n=>towerOf(n)===DEC?[1,1]:bothTowers(n)?[1,1]:[1,0];
let sightFrom=null;
function draw(){place();const n=now(),W=towerOf(n),to=camOf(n,t),moving=camFrom&&camMix<1;cam=moving?between(camFrom(),to,camMix):to;if(away>0)cam=between(to,VIEW.both(),away);c.setTransform(dpr,0,0,dpr,0,0);A=1;c.globalAlpha=1;c.fillStyle=P.bg;c.fillRect(0,0,vw,vh);
  const st=n.run(t),sight=sightOf(n).map((v,i)=>mix(moving&&sightFrom?mix(sightFrom[i],v,camMix):v,1,away));link=st.link??(W===DEC?1:0);SIGHT=sight;
  withA(sight[0],()=>inside(ENC,()=>{scene(W===ENC?st:{out:W===DEC?1:null});}));
  withA(sight[1],()=>{linkRoads();inside(DEC,()=>scene(W===DEC?st:{}))});
  [ENC,DEC].forEach((w,i)=>withA(sight[i],()=>inside(w,()=>names(w===W,st))));titles(sight);
  inside(W,()=>{if(away<.35)pointer(n)});if(away<.3)outerTags();inside(W,()=>flag(n,st));answer();if(ghostA>0){c.setTransform(1,0,0,1,0,0);c.globalAlpha=ghostA;c.drawImage(ghost,0,0)}fillTimeline()}
/* When a part opens or closes, or after a jump, the old picture fades out softly before the camera really moves. */
const ghost=document.createElement('canvas');
let ghostA=0;
function keepPicture(){ghost.width=cv.width;ghost.height=cv.height;ghost.getContext('2d').drawImage(cv,0,0);ghostA=1}
let SIGHT=[1,0];
/* One tower with everything that happens in it. The keys of st say which parts are at work. */
function scene(st){const k=cam.k,F=T.floors[0];tower(st);rooms(st);/* The stripe follows one word up its column. While queries, keys and values are made, there is none, because they don't stand in the columns. In the attention to the encoder there is none either, because the columns belong to English words. */
  const room0=st.z||T.rooms[0][0],stripe=o(F)*(1-smooth(o('cross')))*(st.a!=null?1-smooth(o(room0))*(1-win(st.a)(2,2.2)):1);if(stripe>.02)withA(stripe,()=>rect(X(COL(T.me)-48),Y(R[F].b+R[F].h),96*k,R[F].h*k,{f:'rgba(128,128,128,.10)',r:10*k}));
  if(st.tok!=null)tokenizer(st.tok);if(st.shift!=null)firstTokens(st.shift);if(st.emb!=null)embedding(st.emb);if(st.pos!=null)position(st.pos);if(st.climb)climbing(st.climb);
  if(st.loop!=null){if(st.loop>.34)withA(1-win(st.loop)(.83,.9),()=>riding(st.ride,8));again(st.loop)}else if(st.ride!=null&&!st.lin)riding(st.ride);
  if(st.lin!=null&&st.loop==null&&(st.ride==null||st.lin>0))scoreTiles(st.lin);else if(T===DEC&&towerOf(now())===DEC&&done('lin')&&st.loop==null)scoreTiles(2);
  for(const[id]of T.rooms)if(ROOM[id])using(id,()=>{const live=(st.z||'att')===id;if(live&&st.shut!=null)closedAttention(st.shut);if(live&&st.a!=null)openAttention(st,true);else if(o(id)>0)openAttention({a:done(id)?6:1},false)});
  for(const id in NORM)if(st[id])addAndNorm(id,st[id]);
  if(st.ffn!=null)feedForward(st.ffn);if(st.out!=null)output(st.out)}
/* The names of the towers, while you can see both. */
function titles(sight){const k=cam.k,y=Math.max(R.enc.h,R.dec.h)+162,a=clamp((1.4-k/VIEW.both().k)/.25)*sight[1];[[ENC,'Encoder'],[DEC,'Decoder']].forEach(([w,name])=>inside(w,()=>text(name,X(LEFT),Y(y),clamp(64*k,15,26),{al:'left',a})))}

/* The words: under the tower, or on a strip at the bottom when the tower's foot is out of sight.
   In the decoder they move one place to the right first, and the last place stays empty until the next word is written. */
const wrap=(words,size,wide)=>{c.font=`${S.w} ${size}px "${S.font}"`;const lines=[''];for(const w of words){const l=lines.at(-1),more=l?l+' '+w:w;if(l&&c.measureText(more).width>wide)lines.push(w);else lines[lines.length-1]=more}return lines};
function names(active,st){const k=cam.k,gap=100*k,yb=Y(TEXT),dec=T===DEC,landed=dec&&st.loop!=null?win(st.loop)(.27,.3):0,first=T.slabs[0],open=smooth(o(first));if(!active&&(dec||X(LEFT)<box.left-20))return;const shift=st.shift!=null?win(st.shift):null;
  const list=T.words.slice(0,T.n).map((w,i)=>[w,!shift?COL(i):i?mix(COL(i-1),COL(i),shift(.12,.4,glide)):COL(0),!shift||i?1:shift(.34,.46)]);if(landed)list.push([T.words[7],COL(7),landed]);
  const sign0=signs()['@words'], v=ease(T.id+'footTag',+!!(active&&sign0&&(first!==now().id||open<.5))), said=sign0||['In','text'];
  /* While the first part is open, the words stand inside it. */
  if(first==='tok'&&open>0){const y=Y(tokRow('Text')),old=mix(1,.6,st.tok!=null?win(st.tok)(1,1.12):1);if(open>.5)list.forEach(([w,x])=>text(w,X(x),y,Math.min(MID,gap/4.1),{a:old*open}))}
  if(yb<box.bottom-8)withA(1-(open>.5?1:open*2),()=>{const y=yb+6;if(gap>=46*TS){if(v>.02&&!isFar())tag(said[0],said[1],columnStart(),y,v);list.forEach(([w,x,a])=>text(w,X(x),y,Math.min(gap>=62*TS?MID:SMALL,gap/4.1),{halo:P.bg,a}));if(dec&&landed<1)withA(1-landed,()=>rect(X(COL(7))-gap*.36,y-11,gap*.72,22,{s:P.mute,lw:1.4,r:6,dash:[4,4]}));return}
   const size=clamp(k*46,11.5*TS,MID),lines=wrap(list.filter(([,,a])=>a>.5).map(([w])=>w),size,T.wide*k+10);lines.forEach((l,i)=>text(l,X(LEFT+T.wide/2)+22*v,yb+(isFar()?16:6)+i*size*1.25,size,{halo:P.bg}));if(v>.02)pill(said[0],X(LEFT+T.wide/2)+22*v-measure(lines[0],size)/2-44*TS,yb+(isFar()?16:6),v)});
  /* The strip at the bottom. A room that shows its own words doesn't need it. */
  if(!active||yb<box.bottom-8)return;const z=st.z?ROOM[st.z]:o(T.rooms[0][0])>.5?ROOM[T.rooms[0][0]]:null,own=z&&st.a!=null?using(z.id,()=>smooth(o(z.id))*clamp((box.bottom-12-Y(plainRow(low().words)))/16)):0,a=smooth(clamp((box.w/gap-3.6)/1.6))*(1-own);withA(a,()=>{const f=MID,h=f+15*TS,y=box.bottom-h/2,x0=X(LEFT),later=dec&&(st.hide>0);/* What lies behind the strip fades out softly above it. */const g=c.createLinearGradient(0,box.bottom-h-18,0,box.bottom-h);g.addColorStop(0,css(rgb(P.plate)).replace('rgb','rgba').replace(')',',0)'));g.addColorStop(1,P.plate);c.fillStyle=g;c.fillRect(x0,box.bottom-h-18,T.wide*k,18);c.fillStyle=P.plate;c.fillRect(x0,box.bottom-h,T.wide*k,h+2);ink(P.line,1.2);c.beginPath();c.moveTo(x0,box.bottom-h);c.lineTo(x0+T.wide*k,box.bottom-h);c.stroke();list.forEach(([w,x],i)=>text(w,X(x),y,Math.min(f,gap/4.1),{w:i===T.me?S.w:S.soft,col:i===T.me?P.ink:P.mute}));if(dec)text(later?SR[7]:'?',X(COL(7)),y,Math.min(f,gap/4.1),{w:S.soft,col:P.mute,a:later?st.hide<.14?st.hide/.14:1:.7})})}

/* What the note talks about. With enough space a line goes there from the note. On a small screen a line would run over the picture,
   so the place gets a dot instead, and the title of the note has the same dot. */
let noPointer=false;
/* A place can have a third number: the height at which the line leaves the note. The line then runs level and turns down at the end, so it doesn't cross anything. The note itself stands where the line ends, and doesn't move while the step plays. The fourth is how visible it is. */
function pointer(n){if(noPointer||seeing())return;const el=$('note'),[ax,ay,az=ay,seen=1]=n.at(t),px=clamp(X(ax),box.left+8,box.right-6),py=clamp(Y(ay),8,box.bottom-8),level=az==null?null:clamp(Y(az),8,box.bottom-8);let x1,y1;if(box.wide){const lo=12,want=noteTop(level===null?py-70:Y(n.at(1)[2]??n.at(1)[1])-34,level??py);el.style.maxHeight=vh-lo-12+'px';noteY=noteY===null||still?want:Math.abs(want-noteY)<.6?want:mix(noteY,want,.16);/* A longer note must not run out of the screen while it still moves. */noteY=Math.min(noteY,Math.max(lo,vh-el.offsetHeight-12));if(noteY!==want)paint();el.style.top=noteY+'px';x1=el.offsetLeft+2;y1=level===null?noteY+34:clamp(level,noteY+16,noteY+el.offsetHeight-16)}else{el.style.top='';el.style.maxHeight='';const x=Math.min(px+9,vw-14),dot=(r,col)=>{c.beginPath();c.arc(x,py,r,0,7);c.fillStyle=col;c.fill()};dot(11.5,P.plate);dot(9.5,P.go);dot(7.5,P.plate);return dot(4.5,P.go)}
  const line=()=>{c.beginPath();c.moveTo(x1,y1);if(level!==null&&Math.abs(level-py)>2)c.arcTo(px,level,px,py,Math.min(12,Math.abs(level-py)));c.lineTo(px,py);c.stroke()};
  withA(seen,()=>{ink(level===null?P.bg:P.plate,5);line();ink(P.ink,2);line();c.beginPath();c.arc(px,py,5,0,7);c.fillStyle=P.ink;c.fill();ink(P.plate,2);c.stroke()})}

/* Where the note stands: at the height it wants, but always whole on the screen. While an answer is open, it stays where it was, as long as its line still reaches it. */
function noteTop(want,line){const h=$('note').offsetHeight,lo=12,hi=Math.max(lo,vh-h-12);if(asked>=0&&keepTop!==null)want=clamp(keepTop,line-h+26,line-26);return clamp(want,lo,hi)}

/* ---------- time: one movement at a time ---------- */
let job=null, dirty=true, lastT=0, dpr=1, speed=1;
const paint=()=>{dirty=true};
/* Resolves true when it finished, false when something newer took over. */
function move(ms,fn){if(job)job.end(false);return new Promise(end=>{job={ms:still?1:ms,done:0,fn,end};paint()})}
function loop(n){const dt=Math.min(50,n-lastT);lastT=n;if(job){const j=job;j.done+=dt*speed;const p=clamp(j.done/j.ms);j.fn(p);dirty=true;if(p>=1){job=null;j.end(true)}}if(dirty){dirty=false;draw()}requestAnimationFrame(loop)}

/* Parts that open already when you are at them, so that their weights and letters are visible. */
const OPENS=['emb','pos','dtok','demb','dpos','ffn','dffn','lin'];
const targets=()=>{const me=now(),on=new Set(chain(me).filter(n=>n.kids&&n!==me).map(n=>n.id));if(OPENS.includes(me.id)&&!overview(me))on.add(me.id);/* The best word needs no more place than a closed part. */if(me.id==='pick.best')on.delete('pick');return Object.fromEntries(Object.keys(BY).filter(id=>BY[id].kids||OPENS.includes(id)).map(id=>[id,+on.has(id)]))};
/* Goes to a step: parts open and close, the camera moves, and then the step plays. */
/* The step that was on screen last. When the part or the depth changed, the camera starts from what you saw. */
let shown=null, shownFrom='', oldList=null;
/* A part of floor 1 as one step. The next one shows other rows, so there the old picture fades too. */
const isRoom=n=>[...ENC.rooms,...DEC.rooms].some(([r])=>r===n.id);
async function go(i,{play=true}={}){const place0=start.id+depth,smoothly=shown&&!job&&oldList===show&&i===at+1&&t>=1;if(shown&&!still)keepPicture();const old=shownFrom===place0?shown:null,oldT=t,from0={...O},seen={...cam},out=away>0;away=0;goingOut=false;at=clamp(i,0,show.length-1);t=0;oldList=show;shown=now();shownFrom=place0;write();const aim=targets(),n=now(),opens=Object.keys(aim).some(id=>Math.abs((from0[id]||0)-aim[id])>.01);if(smoothly&&!opens&&!isRoom(now()))ghostA=0;
  sightFrom=out?[1,1]:[...SIGHT];camFrom=job||!old||out?()=>seen:()=>camOf(old,oldT);place();const a=camFrom(),b=camOf(n,0),far=Math.abs(Math.log(a.k/b.k))>.02||Math.hypot(a.x-b.x,a.y-b.y)*b.k>6;
  if(opens||far){camMix=0;if(!await move(opens?1050:750,p=>{const e=glide(p);camMix=e;ghostA=Math.min(ghostA,1-clamp(p/.3));for(const id in aim)O[id]=mix(from0[id]||0,aim[id],e)}))return}
  for(const id in aim)O[id]=aim[id];camMix=1;camFrom=null;if(!play){t=1;return paint()}
  if(!await move(n.ms,p=>{t=p;ghostA=Math.min(ghostA,1-clamp(p*n.ms/300))}))return;if(auto){if(at===show.length-1)return setAuto(false);if(await move(900,()=>{}))go(at+1)}}
let auto=false;
function setAuto(v){auto=v;$('auto').textContent=v?'Pause':'Play all';$('auto').setAttribute('aria-pressed',v)}

/* Finds the step that shows a node, or the nearest one that contains it. */
function find(n){let i=show.indexOf(n);if(i<0)i=show.findIndex(s=>chain(s).includes(n));if(i<0)i=show.findIndex(s=>chain(n).includes(s));return Math.max(0,i)}
function rebuild(n){show=flatten(start);controls();go(find(n))}
const setDepth=d=>{depth=clamp(d,1,start.deep);byHand.clear();rebuild(now())};
const setStart=n=>{const keep=now();start=n;depth=Math.min(Math.max(1,depth),n.deep);byHand.clear();rebuild(chain(keep).includes(n)?keep:n.kids[0])};
/* From the timeline: jump to a part, even when it is outside the part you chose. */
function jump(n){if(!chain(n).includes(start)){start=TREE;byHand.clear();depth=Math.max(depth,n.depth)}else if(n.depth-start.depth>depth)chain(n).slice(0,-1).forEach(p=>byHand.set(p.id,true));show=flatten(start);controls();go(find(n))}

/* ---------- the note and the buttons ---------- */
const plain=s=>s.replace(/<[^>]+>/g,'');
const letter=l=>l?`<b class="sym">${l}</b> `:'';
function writeAbout(n){const{goal,in:ins,out}=ABOUT[n.id],[li=[],lo=[],learned]=LETTERS[n.id]||[],rows=(list,letters,kind,name)=>list.map(([what,size],i)=>`<dt><span class="sign ${kind}">${name}</span></dt><dd>${letter(letters[i])}${what} <span>${size}</span></dd>`).join('');
  const own=learned||(n.w&&!n.w.startsWith('none')?['',n.w]:null);
  $('goal').innerHTML=`<b>Goal</b> ${goal}`;$('io').innerHTML=rows(ins,li,'input','In')+(own?`<dt><span class="sign grid" role="img" aria-label="Learned weights"></span></dt><dd>weights ${letter(overview(n)?'':own[0])}<span>${own[1]}</span></dd>`:'')+rows(out,lo,'output','Out')}
function write(){const n=now(),up=n.up;$('title').innerHTML=n.name;$('say').innerHTML=n.say;const far=overview(n);$('formula').innerHTML=n.f&&!far?`<small class="op">${n.op||''}</small>${n.f}`:'';$('formula').hidden=!n.f||far;writeAbout(n);asked=-1;writeQuestions();
  $('more').hidden=!n.kids;if(n.kids)$('more').textContent=`Open ${n.kids.length} steps`;const c1=up&&up!==start&&isOpen(up);$('less').hidden=!c1;if(c1)$('less').innerHTML='Close<span> '+plain(up.short||up.name).toLowerCase()+'</span>';$('note').scrollTop=0;
  $('back').disabled=at===0;$('next').textContent=at===show.length-1?'Start again':'Next';$('count').innerHTML=`<span>Step </span>${at+1} of ${show.length}`;here()}
function controls(){$('part').value=start.id;$('depth').innerHTML=Array.from({length:start.deep},(_,i)=>`<button data-d="${i+1}" aria-label="Depth ${i+1}" aria-pressed="${i+1===depth&&!byHand.size}">${i+1}</button>`).join('');}

$('part').innerHTML=Object.values(BY).filter(n=>n.kids).map(n=>`<option value="${n.id}">${'\u00a0\u00a0'.repeat(n.depth)}${plain(n.name)}</option>`).join('');
$('part').onchange=e=>setStart(BY[e.target.value]);
$('depth').onclick=e=>{const b=e.target.closest('button');if(b)setDepth(+b.dataset.d)};
const next=()=>go(at===show.length-1?0:at+1), back=()=>go(at-1);
$('next').onclick=()=>{setAuto(false);next()};$('back').onclick=()=>{setAuto(false);back()};
$('auto').onclick=()=>{setAuto(!auto);if(auto)go(t>=1?(at===show.length-1?0:at+1):at);else atOnce()};
/* Jumps to the end of the step that is playing. */
function atOnce(){if(!job)return;job.end(false);job=null;t=1;camMix=1;ghostA=0;const aim=targets();for(const id in aim)O[id]=aim[id];paint()}
$('more').onclick=()=>{const n=now();byHand.set(n.id,true);show=flatten(start);controls();go(find(n.kids[0]))};
$('less').onclick=()=>{const n=now().up;byHand.set(n.id,false);show=flatten(start);controls();go(find(n))};
/* Back to the very beginning: the whole Transformer, depth 1, first step. The look stays, because that is a matter of taste. */
function goHome(){setAuto(false);unfold(false);start=TREE;depth=1;byHand.clear();show=flatten(start);controls();go(0)}
$('home').onclick=goHome;
$('look').onclick=()=>{look=look==='atlas'?'blocks':'atlas';try{localStorage.setItem('kb-look',look)}catch{}dress();paint()};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='SELECT')return;const f={ArrowRight:next,ArrowLeft:()=>at&&back(),ArrowUp:()=>setDepth(depth+1),ArrowDown:()=>setDepth(depth-1)}[e.key];if(e.key==='Home'||e.key==='h'){e.preventDefault();return goHome()}if(e.key==='m')return $('whole').disabled||stepBack();if(e.key==='Escape')return ask(-1);if(f){e.preventDefault();setAuto(false);f()}});
/* Tapping a slab goes to that part. */
const slab=e=>{const r=cv.getBoundingClientRect(),y=(box.cy-(e.clientY-r.top))/cam.k+cam.y,wx=(e.clientX-r.left-box.cx)/cam.k+cam.x;for(const[i,W]of[ENC,DEC].entries()){const x=wx-W.dx;if(!SIGHT[i]||x<LEFT||x>LEFT+W.wide)continue;const F=W.floors[0],here=id=>y>=R[id].b&&y<=R[id].b+R[id].h,id=o(F)>.9&&W.rooms.map(([r])=>r).find(here)||W.slabs.find(here);if(id)return BY[id]||BY[W===ENC?'more':'dmore']}};
cv.onclick=e=>{if(seeing())return ask(-1);const n=slab(e);if(n&&(away||!chain(now()).includes(n))){setAuto(false);jump(n)}};
cv.onpointermove=e=>{const n=!seeing()&&slab(e);cv.style.cursor=n&&!chain(now()).includes(n)?'pointer':''};

function size(){const r=$('stage').getBoundingClientRect(),wide=r.width>=820,slim=r.width<1060,on=document.body.classList;vw=r.width;vh=r.height;dpr=Math.min(3,devicePixelRatio||1);ghostA=0;cv.width=vw*dpr;cv.height=vh*dpr;on.toggle('wide',wide);on.toggle('slim',slim);
  const left=slim?44:244,right=wide?vw-$('note').offsetWidth-44:vw,bottom=wide?vh:$('note').offsetTop;box={wide,left,right,bottom,w:right-left-8,h:bottom-44,cx:(left+right)/2,cy:(bottom-32)/2+2};textSizes();document.documentElement.style.setProperty('--foot',vh-bottom+'px');noteY=null;settle();paint()}
try{const l=localStorage.getItem('kb-look');if(LOOKS[l])look=l}catch{}
buildTimeline();dress();
show=flatten(start);controls();write();size();
new ResizeObserver(size).observe($('stage'));
new MutationObserver(()=>{dress();paint()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{dress();paint()});
Promise.all(['800 16px Overpass','600 16px Overpass','800 16px Nunito','600 16px Nunito'].map(f=>document.fonts.load(f))).then(paint,paint);
requestAnimationFrame(n=>{lastT=n;requestAnimationFrame(loop);go(at)});
/* For checking: jumps straight to one moment without playing. */
window.lessonTest={speed(v){speed=v},
  /* How much of the picture changes between the end of step i and the start of the next one. When a part opens or closes, the old picture fades, so nothing jumps. */
  jump(i){const pic=()=>{const p=pointer;const s=document.createElement('canvas');s.width=cv.width/4;s.height=cv.height/4;const g=s.getContext('2d');g.drawImage(cv,0,0,s.width,s.height);return g.getImageData(0,0,s.width,s.height).data};this.set(start.id,depth,i,1);noPointer=true;draw();const a=pic(),keep={...cam},was={...O};sightFrom=[...SIGHT];at=i+1;t=0;const aim=targets();if(isRoom(now())||Object.keys(aim).some(id=>Math.abs((was[id]||0)-aim[id])>.01)){noPointer=false;return[show[i].id,show[i+1].id,0]}camFrom=()=>keep;camMix=0;for(const id in was)O[id]=was[id];draw();const b=pic();noPointer=false;let n=0;for(let q=0;q<a.length;q+=4)if(Math.abs(a[q]-b[q])+Math.abs(a[q+1]-b[q+1])+Math.abs(a[q+2]-b[q+2])>60)n++;camFrom=null;camMix=1;return[show[i].id,show[i+1].id,+(n/(a.length/4)*100).toFixed(2)]},set(part,d,step,time,lk){if(job){job.end(false);job=null}start=BY[part];depth=d;byHand.clear();show=flatten(start);at=typeof step==='number'?step:find(BY[step]);t=time;if(lk){look=lk;dress()}controls();write();const aim=targets();for(const id in aim)O[id]=aim[id];camFrom=null;camMix=1;noteY=null;EASE.clear();draw();draw();return[show.length,now().id]},count:(p,d)=>{const s=start,e=depth;start=BY[p];depth=d;const n=flatten(start).map(x=>x.id);start=s;depth=e;return n},where:()=>[at,now().id,+t.toFixed(2),!!job,show.length]};
