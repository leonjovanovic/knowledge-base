/* Which step you see, how it plays, and how one step turns into the next one. */

/* ---------- where you are ---------- */
/* start and depth = the part and the depth you chose. show = the steps that gives, current = the one you are at, played = how much of it has played, from 0 to 1. */
let start = null, depth = 1, show = [], current = 0, played = 0;
/* Parts opened or closed by hand. Changing the depth clears them. */
const byHand = new Map();

const isOpen = step => !!step.kids && (step === start || (byHand.get(step.id) ?? step.depth - start.depth < depth));
const flatten = step => isOpen(step) ? step.kids.flatMap(flatten) : [step];
const now = () => show[current];
/* At low depth the camera shows a whole area. Deeper, every step has its own camera. */
const isOverview = step => step.depth === TOPIC.overviewDepth && start.depth + depth <= TOPIC.overviewDepth;
const cameraOf = (step, t) => inArea(TOPIC.areaOf(step), () => TOPIC.camera(step, t, isOverview(step)));

/* Finds the step that shows a node, or the nearest one that contains it. */
function find(step) {
  const ways = [s => s === step, s => chain(s).includes(step), s => chain(step).includes(s)];
  for (const fits of ways) {
    const i = show.findIndex(fits);
    if (i >= 0) return i;
  }
  return 0;
}

/* ---------- one movement at a time ---------- */
/* job = what moves right now. needsPaint = the picture has to be drawn again. */
let job = null, needsPaint = true, lastFrame = 0, speed = 1;
const paint = () => { needsPaint = true; };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Resolves true when it finished, false when something newer took over. */
function move(ms, onChange) {
  if (job) job.end(false);
  return new Promise(end => {
    job = { ms: still ? 1 : ms, done: 0, onChange, end };
    paint();
  });
}
function onFrame(time) {
  const passed = Math.min(50, time - lastFrame);
  lastFrame = time;
  if (job) {
    const mine = job;
    mine.done += passed * speed;
    const share = clamp(mine.done / mine.ms);
    mine.onChange(share);
    paint();
    if (share >= 1) {
      job = null;
      mine.end(true);
    }
  }
  if (needsPaint) {
    needsPaint = false;
    draw();
  }
  requestAnimationFrame(onFrame);
}

/* ---------- one picture ---------- */
/* While the camera moves to a new step: where it comes from, and how far it is, from 0 to 1. */
let cameraFrom = null, cameraShare = 1, dpr = 1;

function draw() {
  TOPIC.place();
  const step = now(), goal = cameraOf(step, played), isMoving = cameraFrom && cameraShare < 1;
  cam = isMoving ? between(cameraFrom(), goal, cameraShare) : goal;
  if (away > 0) cam = between(goal, TOPIC.whole(), away);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  A = 1;
  c.globalAlpha = 1;
  c.fillStyle = P.bg;
  c.fillRect(0, 0, vw, vh);

  const moment = step.run(played);
  TOPIC.draw(step, moment, isMoving ? cameraShare : 1);
  if (away < .35) inArea(TOPIC.areaOf(step), () => pointAt(step));
  TOPIC.drawOver?.();
  inArea(TOPIC.areaOf(step), () => flag(step, moment));
  drawAnswer();
  drawGhost();
  fillTimeline();
}

/* When a part opens or closes, or after a jump, the old picture fades out softly before the camera really moves. */
const ghost = document.createElement('canvas');
let ghostStrength = 0;
function keepPicture() {
  ghost.width = cv.width;
  ghost.height = cv.height;
  ghost.getContext('2d').drawImage(cv, 0, 0);
  ghostStrength = 1;
}
function drawGhost() {
  if (ghostStrength <= 0) return;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = ghostStrength;
  c.drawImage(ghost, 0, 0);
}
const fadeGhost = share => { ghostStrength = Math.min(ghostStrength, 1 - clamp(share)); };

/* ---------- from step to step ---------- */
/* Which parts have to be open at this step: { id: 0 or 1 }. */
function openAim() {
  const me = now(), open = new Set(chain(me).filter(step => step.kids && step !== me).map(step => step.id));
  if (me.opens && !isOverview(me)) open.add(me.id);
  if (me.closed) open.delete(me.up.id);
  return Object.fromEntries(Object.values(BY).filter(step => step.kids || step.opens).map(step => [step.id, +open.has(step.id)]));
}
const openAll = aim => { for (const id in aim) O[id] = aim[id]; };

const OPEN_MS = 1050, CAMERA_MS = 750, FADE_MS = 300, WAIT_MS = 900;
/* The step that was on screen last, and the choice it belonged to. When the part or the depth changed, the camera starts from what you saw. */
let shown = null, shownChoice = '', shownList = null;

/* Is the camera far enough away from where it has to be, so that it has to move? */
const isElsewhere = (a, b) => Math.abs(Math.log(a.k / b.k)) > .02 || Math.hypot(a.x - b.x, a.y - b.y) * b.k > 6;

/* Goes to a step: parts open and close, the camera moves, and then the step plays. */
async function go(index) {
  const choice = start.id + depth, isNext = shown && !job && shownList === show && index === current + 1 && played >= 1;
  if (shown && !still) keepPicture();
  const old = shownChoice === choice ? shown : null, oldPlayed = played, wasOpen = { ...O }, seen = { ...cam }, wasAway = away > 0, wasMoving = !!job;
  away = 0;
  goingOut = false;
  current = clamp(index, 0, show.length - 1);
  played = 0;
  [shown, shownChoice, shownList] = [now(), choice, show];
  write();
  remember();

  const step = now(), aim = openAim(), changesOpen = Object.keys(aim).some(id => Math.abs((wasOpen[id] || 0) - aim[id]) > .01);
  if (isNext && !changesOpen && !step.fades) ghostStrength = 0;
  TOPIC.leave?.(wasAway);
  cameraFrom = wasMoving || !old || wasAway ? () => seen : () => cameraOf(old, oldPlayed);
  TOPIC.place();
  if (changesOpen || isElsewhere(cameraFrom(), cameraOf(step, 0))) {
    cameraShare = 0;
    const isThere = await move(changesOpen ? OPEN_MS : CAMERA_MS, p => {
      cameraShare = glide(p);
      fadeGhost(p / .3);
      for (const id in aim) O[id] = mix(wasOpen[id] || 0, aim[id], cameraShare);
    });
    if (!isThere) return;
  }
  openAll(aim);
  cameraShare = 1;
  cameraFrom = null;
  const isFinished = await move(step.ms, p => {
    played = p;
    fadeGhost(p * step.ms / FADE_MS);
  });
  if (isFinished && isPlayingAll) await goOn();
}
async function goOn() {
  if (current === show.length - 1) return setAuto(false);
  if (await move(WAIT_MS, () => {})) go(current + 1);
}

/* Jumps to the end of the step that is playing. */
function finishStep() {
  if (!job) return;
  job.end(false);
  job = null;
  played = 1;
  cameraShare = 1;
  ghostStrength = 0;
  openAll(openAim());
  paint();
}

/* ---------- choosing ---------- */
/* Reads the steps again after a choice, and goes to one of them. */
function rebuild(step) {
  show = flatten(start);
  writeControls();
  go(step ? find(step) : 0);
}
function setDepth(wanted) {
  depth = clamp(wanted, 1, start.deep);
  byHand.clear();
  rebuild(now());
}
function setStart(step) {
  const old = now();
  start = step;
  depth = Math.min(Math.max(1, depth), step.deep);
  byHand.clear();
  rebuild(chain(old).includes(step) ? old : step.kids[0]);
}
/* From the timeline or the picture: goes to a part, even when it is outside the part you chose. */
function jump(step) {
  if (!chain(step).includes(start)) {
    start = TREE;
    byHand.clear();
    depth = Math.max(depth, step.depth);
  } else if (step.depth - start.depth > depth) {
    chain(step).slice(0, -1).forEach(outer => byHand.set(outer.id, true));
  }
  rebuild(step);
}
function openStep() {
  const step = now();
  byHand.set(step.id, true);
  rebuild(step.kids[0]);
}
function closePart() {
  const { up } = now();
  byHand.set(up.id, false);
  rebuild(up);
}
/* Back to the very beginning: the whole topic, depth 1, first step. The look stays, because that is a matter of taste. */
function startAgain() {
  setAuto(false);
  unfold(false);
  start = TREE;
  depth = 1;
  byHand.clear();
  rebuild(null);
}
const next = () => go(current === show.length - 1 ? 0 : current + 1);
const back = () => go(current - 1);
const replay = () => go(current);

/* 1 is the normal speed. The button goes from one to the next. */
const SPEEDS = [1, .5, 2];
function changeSpeed() {
  speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
  writeSpeed();
}
function writeSpeed() {
  $('slow').textContent = `${speed}×`;
  $('slow').setAttribute('aria-label', `Speed ${speed}`);
}
