/* Starts a lesson. The topic brings everything that is about the topic, and nothing in this folder knows what it is.
   A topic has:
   about, letters = goal, In and Out for every step, and their letters (note.js),
   signs = where In and Out stand on the picture (labels.js),
   questions, answers, drawings = what else there is to know (ask.js),
   place() = fills R: where every block stands, from how open it is (blocks.js),
   draw(step, moment, share) = draws the picture. moment is what step.run(t) returned, share = how far the camera is on its way to a new step,
   drawOver() = what has to stand above the line from the note,
   leave(wasAway) = a new step begins. The topic can remember what was visible,
   areaOf(step) = the area a step belongs to (screen.js),
   camera(step, t, isOverview) = where the camera looks, whole() = the camera for the full picture, showsWhole(step) = this step shows it anyway,
   overviewDepth = up to this depth the camera shows a whole area,
   blockOf(step, moment) = the closed block a step belongs to, for "See the whole",
   stepAt(x, y) = the step for a click at this place in the picture.
   Before that, the topic calls plantTree() with its steps and setColours() with the colours of its things. */
let TOPIC = null;

const WIDE_FROM = 820, NARROW_BAR_BELOW = 1060, BAR = { wide: 244, narrow: 44 };

/* Measures the window again, and finds the free room for the picture. */
function size() {
  const { width, height } = $('stage').getBoundingClientRect(), isWide = width >= WIDE_FROM, hasNarrowBar = width < NARROW_BAR_BELOW;
  vw = width;
  vh = height;
  dpr = Math.min(3, devicePixelRatio || 1);
  ghostStrength = 0;
  cv.width = vw * dpr;
  cv.height = vh * dpr;
  document.body.classList.toggle('wide', isWide);
  document.body.classList.toggle('slim', hasNarrowBar);
  const left = hasNarrowBar ? BAR.narrow : BAR.wide, right = isWide ? vw - $('note').offsetWidth - 44 : vw, bottom = isWide ? vh : $('note').offsetTop;
  box = { wide: isWide, left, right, bottom, w: right - left - 8, h: bottom - 44, cx: (left + right) / 2, cy: (bottom - 32) / 2 + 2 };
  textSizes();
  document.documentElement.style.setProperty('--foot', vh - bottom + 'px');
  noteY = null;
  settle();
  paint();
}

function dressAgain() {
  dress();
  paint();
}

/* The lesson goes on in the middle: everything is open already, and the camera is there. */
function standAt() {
  openAll(openAim());
  TOPIC.place();
  cam = cameraOf(now(), 0);
}

function startLesson(topic) {
  TOPIC = topic;
  start = TREE;
  restoreLook();
  buildParts();
  buildTimeline();
  dress();
  const place = recall();
  show = flatten(start);
  if (place) current = find(place);
  writeControls();
  writeSpeed();
  write();
  size();
  if (place) standAt();
  new ResizeObserver(size).observe($('stage'));
  new MutationObserver(dressAgain).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', dressAgain);
  const fonts = Object.values(LOOKS).flatMap(({ font, w, soft }) => [w, soft].map(weight => document.fonts.load(`${weight} 16px ${font}`)));
  Promise.all(fonts).then(paint, paint);
  requestAnimationFrame(time => {
    lastFrame = time;
    requestAnimationFrame(onFrame);
    go(current);
  });
}
