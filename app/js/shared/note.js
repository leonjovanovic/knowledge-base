/* The note: what it says about a step, and the line from it to the thing it explains. */
const letterOf = letter => letter ? `<b class="sym">${letter}</b> ` : '';

/* Goal, In, Out and the weights. The same two signs stand on the picture. */
function writeAbout(step) {
  const { goal, in: ins, out: outs } = TOPIC.about[step.id], [inLetters = [], outLetters = [], ownWeights] = TOPIC.letters[step.id] || [];
  const rows = (list, letters, kind, name) => list.map(([what, size], i) =>
    `<dt><span class="sign ${kind}">${name}</span></dt><dd>${letterOf(letters[i])}${what} <span>${size}</span></dd>`).join('');
  const learned = ownWeights || (step.w && !step.w.startsWith('none') ? ['', step.w] : null);
  const weightsRow = learned
    ? `<dt><span class="sign grid" role="img" aria-label="Learned weights"></span></dt><dd>weights ${letterOf(isOverview(step) ? '' : learned[0])}<span>${learned[1]}</span></dd>`
    : '';
  $('goal').innerHTML = `<b>Goal</b> ${goal}`;
  $('io').innerHTML = rows(ins, inLetters, 'input', 'In') + weightsRow + rows(outs, outLetters, 'output', 'Out');
}

/* From far away the letters are not on the picture, so the formula would explain nothing. */
function writeFormula(step) {
  const isShown = step.f && !isOverview(step);
  $('formula').innerHTML = isShown ? `<small class="op">${step.op || ''}</small>${step.f}` : '';
  $('formula').hidden = !isShown;
}

function writeButtons(step) {
  const { up } = step, canClose = up && up !== start && isOpen(up), isLast = current === show.length - 1;
  $('more').hidden = !step.kids;
  if (step.kids) $('more').textContent = `Open ${step.kids.length} steps`;
  $('less').hidden = !canClose;
  if (canClose) $('less').innerHTML = 'Close<span> ' + plain(up.short || up.name).toLowerCase() + '</span>';
  $('back').disabled = current === 0;
  $('next').textContent = isLast ? 'Start again' : 'Next';
  $('count').innerHTML = `<span>Step </span>${current + 1} of ${show.length}`;
}

function write() {
  const step = now();
  $('title').innerHTML = step.name;
  $('say').innerHTML = step.say;
  writeFormula(step);
  writeAbout(step);
  asked = -1;
  writeQuestions();
  writeButtons(step);
  $('note').scrollTop = 0;
  here();
}

/* ---------- the line from the note ---------- */
const NOTE_GAP = 12;
/* noteY = the height of the note right now. The checks can switch the line off. */
let noteY = null, noPointer = false;

/* Where the note stands: at the height it wants, but always whole on the screen. While an answer is open, it stays where it was,
   as long as its line still reaches it. */
function noteTop(wanted, lineAt) {
  const h = $('note').offsetHeight, lowest = Math.max(NOTE_GAP, vh - h - NOTE_GAP);
  if (asked >= 0 && keepTop !== null) wanted = clamp(keepTop, lineAt - h + 26, lineAt - 26);
  return clamp(wanted, NOTE_GAP, lowest);
}

/* The note stands where the line ends at the end of the step. So it doesn't move while the step plays. */
function moveNote(step, level) {
  const note = $('note'), [, y, leaves = y] = step.at(1), wanted = noteTop(Y(leaves) - 34, level);
  note.style.maxHeight = vh - 2 * NOTE_GAP + 'px';
  const isThere = noteY === null || still || Math.abs(wanted - noteY) < .6;
  noteY = isThere ? wanted : mix(noteY, wanted, .16);
  /* A longer note must not run out of the screen while it still moves. */
  noteY = Math.min(noteY, Math.max(NOTE_GAP, vh - note.offsetHeight - NOTE_GAP));
  if (noteY !== wanted) paint();
  note.style.top = noteY + 'px';
}

/* On a small screen a line would run over the picture. So the place gets a dot instead, and the title of the note has the same dot. */
function pointWithDot(px, py) {
  const x = Math.min(px + 9, vw - 14);
  for (const [radius, colour] of [[11.5, P.plate], [9.5, P.go], [7.5, P.plate], [4.5, P.go]]) {
    c.beginPath();
    c.arc(x, py, radius, 0, 7);
    c.fillStyle = colour;
    c.fill();
  }
}

/* The line leaves the note level and turns at the end, so it doesn't cross anything. */
function pointWithLine(px, py, level, seen) {
  const note = $('note'), x = note.offsetLeft + 2, y = clamp(level, noteY + 16, noteY + note.offsetHeight - 16), turn = Math.abs(level - py);
  const stroke = () => {
    c.beginPath();
    c.moveTo(x, y);
    if (turn > 2) c.arcTo(px, level, px, py, Math.min(12, turn));
    c.lineTo(px, py);
    c.stroke();
  };
  withA(seen, () => {
    ink(P.plate, 5);
    stroke();
    ink(P.ink, 2);
    stroke();
    dot(px, py, 5, P.ink);
  });
}

function pointAt(step) {
  if (noPointer || seeing()) return;
  const [x, y, leaves = y, seen = 1] = step.at(played);
  const px = clamp(X(x), box.left + 8, box.right - 6), py = clamp(Y(y), 8, box.bottom - 8), level = clamp(Y(leaves), 8, box.bottom - 8);
  if (box.wide) {
    moveNote(step, level);
    pointWithLine(px, py, level, seen);
    return;
  }
  $('note').style.top = '';
  $('note').style.maxHeight = '';
  pointWithDot(px, py);
}
