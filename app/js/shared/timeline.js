/* The timeline: the whole way from input to output at one side. It runs from bottom to top, like the picture.
   It always fills the bar: the first step is at the bottom, the last one at the top. Only the part you are in is unfolded,
   and the rows share the height, so more steps means less space for each. */
const ROWS = {};
function timelineRow(step) {
  const level = chain(step).slice(1, -1).filter(x => !x.flat).length;
  const inner = step.kids ? `<div class="in">${[...step.kids].reverse().map(timelineRow).join('')}</div>` : '';
  return `<div class="tl l${level}${step.flat ? ' flat' : ''}" data-id="${step.id}" style="--d:${level}">`
    + `<button class="row" data-id="${step.id}" title="${plain(step.name)}"><i class="dot"></i><span>${plain(step.short || step.name)}</span></button>${inner}</div>`;
}
function buildTimeline() {
  $('way').insertAdjacentHTML('beforeend', [...TREE.kids].reverse().map(timelineRow).join(''));
  document.querySelectorAll('#way .tl').forEach(row => ROWS[row.dataset.id] = row);
}

/* The dots you can see now, from the first step to the last. */
let dots = [];
/* How much height a row takes: an open part has only its name, the big groups a bit less, and the first and the last row half,
   because their dots sit at the very end. For that they also get a few pixels. */
const OPEN_ROW = .8, OPEN_GROUP = .7, END_ROW = .5, END_PIXELS = { first: 20, last: 12 };

function timeline() {
  const me = now(), path = new Set(chain(me)), isUnfolded = step => path.has(step) && step !== me;
  const visible = step => isUnfolded(step) ? step.kids.flatMap(visible) : [step];
  dots = TREE.kids.flatMap(visible);

  const ownShare = step => {
    if (isUnfolded(step)) return step.flat ? 0 : step.depth === 1 ? OPEN_GROUP : OPEN_ROW;
    return step === dots[0] || step === dots.at(-1) ? END_ROW : 1;
  };
  const share = step => {
    const own = ownShare(step), kids = (step.kids || []).reduce((sum, kid) => sum + share(kid), 0), inner = isUnfolded(step) ? kids : 0, below = visible(step), { style } = ROWS[step.id];
    style.setProperty('--own', own);
    style.setProperty('--in', inner);
    style.setProperty('--ends', (below.includes(dots[0]) ? END_PIXELS.first : 0) + (below.includes(dots.at(-1)) ? END_PIXELS.last : 0) + 'px');
    return own + inner;
  };
  $('way').style.setProperty('--all', TREE.kids.reduce((sum, step) => sum + share(step), 0));

  for (const id in ROWS) {
    const step = BY[id], { classList, firstElementChild: button } = ROWS[id];
    classList.toggle('open', isUnfolded(step));
    classList.toggle('on', step === me);
    classList.toggle('past', !path.has(step) && ending(step) < ORDER[me.id]);
    classList.toggle('first', step === dots[0]);
    classList.toggle('last', step === dots.at(-1));
    button.toggleAttribute('aria-current', step === me);
    button.tabIndex = chain(step).slice(1, -1).every(isUnfolded) ? 0 : -1;
  }
  writeWholeButton(me);
  settle();
}
function writeWholeButton(step) {
  const button = $('whole'), words = goingOut ? 'Go back in' : 'See the whole';
  button.disabled = TOPIC.showsWhole(step) && !goingOut;
  button.lastElementChild.textContent = words;
  button.setAttribute('aria-label', words);
}

/* While parts fold and unfold, the line follows the dots, and the current row stays in sight if the bar has to scroll. */
const FOLD_MS = 560;
let foldsUntil = 0;
function settle() {
  const isIdle = performance.now() > foldsUntil;
  foldsUntil = performance.now() + (still ? 60 : FOLD_MS);
  if (isIdle) follow();
}
function follow() {
  fillTimeline();
  const bar = $('rows');
  if (bar.scrollHeight > bar.clientHeight + 1) {
    const row = ROWS[now().id].firstElementChild.getBoundingClientRect(), frame = bar.getBoundingClientRect();
    bar.scrollTop += Math.min(0, row.top - frame.top - 30) + Math.max(0, row.bottom - frame.bottom + 30);
  }
  if (performance.now() < foldsUntil) requestAnimationFrame(follow);
}
/* The line grows from this dot to the next one while the step plays. */
function fillTimeline() {
  const top = $('way').getBoundingClientRect().top, i = dots.indexOf(now());
  if (i < 0) return;
  const middle = step => {
    const place = ROWS[step.id].querySelector('.dot').getBoundingClientRect();
    return place.top + place.height / 2 - top;
  };
  const first = middle(dots[0]), last = middle(dots.at(-1)), mine = middle(dots[i]);
  const reached = i < dots.length - 1 ? mix(mine, middle(dots[i + 1]), played) : mine;
  $('track').style.cssText = `top:${last}px;height:${first - last}px`;
  $('done').style.cssText = `top:${reached}px;height:${first - reached}px`;
}

/* On a phone the names open on tap, and the back button closes them first, and not the whole app. */
let backCloses = null;
function unfold(isOpened) {
  if (isOpened && !backCloses && window.CloseWatcher) {
    backCloses = new CloseWatcher();
    backCloses.onclose = () => {
      backCloses = null;
      unfold(false);
    };
  }
  if (!isOpened && backCloses) {
    const watcher = backCloses;
    backCloses = null;
    watcher.destroy();
  }
  document.body.classList.toggle('names', isOpened);
  settle();
}
$('time').addEventListener('click', event => {
  const { classList } = document.body, seesNames = classList.contains('names') || matchMedia('(hover:hover)').matches;
  if (classList.contains('slim') && !seesNames) return unfold(true);
  if (event.target.closest('#whole')) {
    unfold(false);
    return stepBack();
  }
  const row = event.target.closest('.row');
  if (!row) return;
  unfold(false);
  setAuto(false);
  jump(BY[row.dataset.id]);
});
$('stage').addEventListener('pointerdown', event => {
  if (!event.target.closest('#time')) unfold(false);
});
