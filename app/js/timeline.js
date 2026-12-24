/* The timeline: the whole way from input to output at one side. It runs from bottom to top, like the picture.
   It always fills the bar: the first step is at the bottom, the last one at the top. Only the part you are in is unfolded,
   and the rows share the height, so more steps means less space for each. */
const ROWS={};
function buildTimeline(){const make=n=>{const l=chain(n).slice(1,-1).filter(x=>!x.flat).length;return`<div class="tl l${l}${n.flat?' flat':''}" data-id="${n.id}" style="--d:${l}"><button class="row" data-id="${n.id}" title="${plain(n.name)}"><i class="dot"></i><span>${plain(n.short||n.name)}</span></button>${n.kids?`<div class="in">${[...n.kids].reverse().map(make).join('')}</div>`:''}</div>`};
  $('way').insertAdjacentHTML('beforeend',[...TREE.kids].reverse().map(make).join(''));document.querySelectorAll('#way .tl').forEach(e=>ROWS[e.dataset.id]=e)}

/* The last moment inside a node, so we know if it is already behind us. */
const ending=n=>n.kids?ending(n.kids.at(-1)):ORDER[n.id];
/* The dots you can see now, from the first step to the last. */
let dots=[];
const LABEL=.8;
function timeline(){const me=now(),path=new Set(chain(me)),i=ORDER[me.id],open=n=>path.has(n)&&n!==me,seen=n=>open(n)?n.kids.flatMap(seen):[n];dots=TREE.kids.flatMap(seen);
  /* Every step gets one share of the height. The first and the last get half a share and a few pixels, because their dots sit at the very end. */
  const share=n=>{const e=ROWS[n.id],own=open(n)?(n.flat?0:n.depth===1?.7:LABEL):n===dots[0]||n===dots.at(-1)?.5:1,kids=(n.kids||[]).reduce((s,k)=>s+share(k),0),inner=open(n)?kids:0,below=seen(n),ends=(below.includes(dots[0])?20:0)+(below.includes(dots.at(-1))?12:0)+'px';e.style.setProperty('--own',own);e.style.setProperty('--in',inner);e.style.setProperty('--ends',ends);return own+inner},all=TREE.kids.reduce((s,n)=>s+share(n),0);$('way').style.setProperty('--all',all);
  for(const id in ROWS){const n=BY[id],e=ROWS[id];e.classList.toggle('open',open(n));e.classList.toggle('on',n===me);e.classList.toggle('past',!path.has(n)&&ending(n)<i);e.classList.toggle('first',n===dots[0]);e.classList.toggle('last',n===dots.at(-1));const b=e.firstElementChild;b.toggleAttribute('aria-current',n===me);b.tabIndex=chain(n).slice(1,-1).every(open)?0:-1}
  const whole=$('whole');whole.disabled=bothTowers(me)&&!goingOut;whole.lastElementChild.textContent=goingOut?'Go back in':'See the whole';whole.setAttribute('aria-label',whole.lastElementChild.textContent);settle()}

/* While parts fold and unfold, the line follows the dots, and the current row stays in sight if the bar has to scroll. */
let until=0;
function settle(){const idle=performance.now()>until;until=performance.now()+(still?60:560);if(idle)follow()}
function follow(){fillTimeline();const box1=$('rows'),r=ROWS[now().id].firstElementChild.getBoundingClientRect(),q=box1.getBoundingClientRect();if(box1.scrollHeight>box1.clientHeight+1)box1.scrollTop+=Math.min(0,r.top-q.top-30)+Math.max(0,r.bottom-q.bottom+30);if(performance.now()<until)requestAnimationFrame(follow)}
/* The line grows from this dot to the next one while the step plays. */
function fillTimeline(){const top=$('way').getBoundingClientRect().top,y=n=>{const r=ROWS[n.id].querySelector('.dot').getBoundingClientRect();return r.top+r.height/2-top},i=dots.indexOf(now());if(i<0)return;const y0=y(dots[0]),y1=y(dots.at(-1)),me=y(dots[i]),up=i<dots.length-1?mix(me,y(dots[i+1]),t):me;$('track').style.cssText=`top:${y1}px;height:${y0-y1}px`;$('done').style.cssText=`top:${up}px;height:${y0-up}px`}

/* On the phone the back button closes the names first, and not the whole app. */
let backCloses=null;
const unfold=v=>{if(v&&!backCloses&&window.CloseWatcher){backCloses=new CloseWatcher();backCloses.onclose=()=>{backCloses=null;unfold(false)}}if(!v&&backCloses){const w=backCloses;backCloses=null;w.destroy()}document.body.classList.toggle('names',v);settle()};
$('time').addEventListener('click',e=>{const slim=document.body.classList.contains('slim'),shown=document.body.classList.contains('names')||matchMedia('(hover:hover)').matches;if(slim&&!shown)return unfold(true);
  if(e.target.closest('#whole')){unfold(false);return stepBack()}const b=e.target.closest('.row');if(b){unfold(false);setAuto(false);jump(BY[b.dataset.id])}});
$('stage').addEventListener('pointerdown',e=>{if(!e.target.closest('#time'))unfold(false)});
