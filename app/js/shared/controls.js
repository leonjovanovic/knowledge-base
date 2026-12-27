/* The buttons, the keys, and clicks on the picture. */
let isPlayingAll = false;
function setAuto(isOn) {
  isPlayingAll = isOn;
  $('auto').textContent = isOn ? 'Pause' : 'Play all';
  $('auto').setAttribute('aria-pressed', isOn);
}

/* The choice of the part and the depth, as it is now. */
function writeControls() {
  $('part').value = start.id;
  $('depth').innerHTML = Array.from({ length: start.deep }, (_, i) =>
    `<button data-d="${i + 1}" aria-label="Depth ${i + 1}" aria-pressed="${i + 1 === depth && !byHand.size}">${i + 1}</button>`).join('');
}
function buildParts() {
  $('part').innerHTML = Object.values(BY).filter(step => step.kids)
    .map(step => `<option value="${step.id}">${'\u00a0\u00a0'.repeat(step.depth)}${plain(step.name)}</option>`).join('');
}

/* Everything you do by hand stops "Play all". */
const byYourself = action => () => {
  setAuto(false);
  action();
};
$('part').onchange = event => setStart(BY[event.target.value]);
$('depth').onclick = event => {
  const button = event.target.closest('button');
  if (button) setDepth(+button.dataset.d);
};
$('next').onclick = byYourself(next);
$('back').onclick = byYourself(back);
$('auto').onclick = () => {
  setAuto(!isPlayingAll);
  if (!isPlayingAll) return finishStep();
  if (played < 1) go(current);
  else next();
};
$('more').onclick = openStep;
$('less').onclick = closePart;
$('again').onclick = byYourself(replay);
$('slow').onclick = changeSpeed;
$('look').onclick = () => {
  changeLook();
  paint();
};

const KEYS = {
  ArrowRight: byYourself(next),
  ArrowLeft: byYourself(() => { if (current) back(); }),
  ArrowUp: byYourself(() => setDepth(depth + 1)),
  ArrowDown: byYourself(() => setDepth(depth - 1)),
  Home: startAgain,
  h: () => $('home').click(),
  r: byYourself(replay),
  s: changeSpeed,
};
addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.target.tagName === 'SELECT') return;
  if (event.key === 'm') return $('whole').disabled || stepBack();
  if (event.key === 'Escape') return ask(-1);
  const action = KEYS[event.key];
  if (!action) return;
  event.preventDefault();
  action();
});

/* A click on a block goes to that part. While a drawing is open, it closes the drawing. */
const stepUnder = event => {
  const place = cv.getBoundingClientRect();
  return TOPIC.stepAt((event.clientX - place.left - box.cx) / cam.k + cam.x, (box.cy - (event.clientY - place.top)) / cam.k + cam.y);
};
const isHere = step => chain(now()).includes(step);
cv.onclick = event => {
  if (seeing()) return ask(-1);
  const step = stepUnder(event);
  if (!step || !away && isHere(step)) return;
  setAuto(false);
  jump(step);
};
cv.onpointermove = event => {
  const step = !seeing() && stepUnder(event);
  cv.style.cursor = step && !isHere(step) ? 'pointer' : '';
};
