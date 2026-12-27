/* The questions in the note. They stand under the explanation as a list. Opening one folds the explanation away,
   and when the question has a drawing, a block with it opens in front of the picture.
   The topic gives questions = { step: [keys] }, answers = { key: { q, a, f = a formula, show = a drawing, star = a note and not a question } }
   and drawings = { name: () => what panel() needs }. */

/* asked = the open question, or −1. keepTop = where the note stood before. drawing = what stands in front of the picture. */
let asked = -1, keepTop = null, drawing = null;
const questions = () => (TOPIC.questions[now().id] || []).map(key => TOPIC.answers[key]);
/* Is a drawing in front of the picture? */
const seeing = () => asked >= 0 && !!questions()[asked].show;

const MARK_QUESTION = '<i class="qi">?</i>';
const MARK_STAR = '<i class="qi star"><svg viewBox="0 0 20 20" role="img" aria-label="Good to know"><path d="M10 2.6l2.2 4.7 5.1.6-3.8 3.5 1 5.1L10 14l-4.5 2.5 1-5.1L2.7 7.9l5.1-.6z"/></svg></i>';

function questionRow({ q, a, f = '', star }, i) {
  const isOpened = i === asked;
  const row = `<button class="qr${isOpened ? ' open' : ''}" data-q="${i}" aria-expanded="${isOpened}">${star ? MARK_STAR : MARK_QUESTION}<span>${q}</span><b></b></button>`;
  return row + (isOpened ? `<div class="qa">${a}${f}</div>` : '');
}
function writeQuestions() {
  if (asked < 0) keepTop = null;
  $('note').classList.toggle('asking', asked >= 0);
  $('qs').innerHTML = (asked >= 0 ? '<button class="qback" data-q="-1">‹ Back to the explanation</button>' : '') + questions().map(questionRow).join('');
}

/* Opens a question. −1, or the one that is open already, goes back to the explanation. */
function ask(i) {
  if (i === asked) i = -1;
  if (i < 0 && asked < 0) return;
  const note = $('note');
  if (asked < 0) keepTop = note.offsetTop;
  setAuto(false);
  finishStep();
  asked = i;
  writeQuestions();
  note.scrollTop = 0;
  if (seeing()) drawing = TOPIC.drawings[questions()[i].show]();
  $('qs').querySelector(i < 0 ? '.qr' : `[data-q="${i}"].qr`)?.focus({ preventScroll: true });
  paint();
}
$('qs').onclick = event => {
  const button = event.target.closest('[data-q]');
  if (button) ask(+button.dataset.q);
};

/* The drawing, with the picture pale behind it, and the line from the note to it. */
function drawAnswer() {
  const a = ease('answer', +seeing());
  if (a <= .01) return;
  withA(a * .86, () => rect(0, 0, vw, vh, { f: P.bg }));
  withA(a, () => panel(drawing));
  if (!seeing() || !box.wide) return;
  const place = panelPlace(), note = $('note'), y = clamp((keepTop ?? NOTE_GAP) + 34, place.y + 26, place.y + place.h - 26);
  const top = noteTop(y - 34, y);
  note.style.maxHeight = vh - 2 * NOTE_GAP + 'px';
  note.style.top = top + 'px';
  noteY = top;
  withA(a, () => {
    const from = [note.offsetLeft + 2, y], to = [place.x + place.w - 2, y];
    line([from, to], P.bg, 5);
    line([from, to], P.ink, 2);
    dot(...to, 5, P.ink);
  });
}
