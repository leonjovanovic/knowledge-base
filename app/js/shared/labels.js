/* Names, sizes, and In and Out. They stand in one column at the left of a block, and no data is drawn there.
   The topic says in "signs" which rows of a step carry a sign: { step: { row: 'In' } }. A row can also be
   @block = a closed block that shows its sign under its name, but only while the step is closed itself, or #block = it always shows it.
   These two also say their text: ['In', '7 ids']. */
const signs = () => TOPIC.signs[now().id] || {};
const signOf = row => {
  const sign = signs()[row];
  return Array.isArray(sign) ? sign[0] : sign;
};
const placeSign = id => signs()['#' + id] || (o(now().id) < .5 ? signs()['@' + id] : null);

/* A value that changes softly from picture to picture, also between two steps. */
const EASE = new Map();
function ease(key, goal) {
  let v = EASE.get(key) ?? goal;
  if (v !== goal) {
    v = still || Math.abs(v - goal) < .02 ? goal : mix(v, goal, .16);
    if (v !== goal) paint();
  }
  EASE.set(key, v);
  return v;
}

/* Is the block open that holds other blocks? Then the column stands a bit further to the right. */
const isNested = () => !!area.nest && o(area.nest) > .5;
const columnWide = () => (area.first - 22 - area.left) * cam.k;
const columnStart = (nested = isNested()) => X(area.left) + clamp(20 * cam.k, 5, 16) + (nested ? 14 * cam.k : 0);

/* The sign itself. In is empty, Out is filled. */
function pill(kind, x, y, a = 1, h = 20) {
  const high = h * TS;
  withA(a, () => {
    rect(x, y - high / 2, 36 * TS, high, { f: kind === 'In' ? P.plate : P.go, s: P.go, lw: 1.8, r: high / 2 });
    text(kind, x + 18 * TS, y, SMALL, { col: kind === 'In' ? P.go : P.plate });
  });
}
/* A sign with its text in one line, for everything that has no row of its own. back = a calm ground, when something passes behind it. */
function tag(kind, label, x, y, a = 1, back, h = 20) {
  withA(a, () => {
    if (back) rect(x - 3, y - h * TS / 2 - 1, 50 * TS + measure(label, SMALL, S.soft), h * TS + 2, { f: back, r: h / 2 + 1 });
    pill(kind, x, y, 1, h);
    text(label, x + 43 * TS, y, SMALL, { al: 'left', w: S.soft, col: P.ink });
  });
}

/* One row: its sign, its name, and below it the letter of the formula with its size.
   key = its name in "signs", dy moves it on the screen, until = where the drawing starts, grid = it shows weights instead of a sign.
   A text never runs into the drawing: when there is not enough room, it gets a bit smaller.
   In a small window there is no place for a sign and a name side by side. Then the sign takes the place of the name. */
function rowLabel(name, size, y, a = 1, { key = name, dy = 0, until = X(area.first - 27), grid } = {}) {
  if (a <= .02) return;
  const x = columnStart(), py = Y(y) + dy, isRoomy = columnWide() >= 132 * TS, at = isRoomy ? x + 45 * TS : x, room = until - at - 3, shown = { In: 0, Out: 0 };
  if (py < -30 || py > vh + 30) return;
  withA(a, () => {
    for (const kind in shown) {
      shown[kind] = ease(key + kind, +(signOf(key) === kind));
      pill(kind, x, isRoomy ? py : py - 9 * TS, shown[kind]);
    }
    const signed = grid ? 0 : Math.max(shown.In, shown.Out), hasLetter = /^\w  /.test(size);
    const below = isRoomy || signed < .5 || hasLetter ? size : `${name} ${size}`;
    if (grid && isRoomy) miniGrid(x, py, grid);
    withA(isRoomy ? 1 : 1 - signed, () => raised(name, at, py - 9 * TS, fitted(name.replace('^', ''), MID, S.w, room), { al: 'left' }));
    if (isRoomy || measure(below, SMALL, S.soft) * .72 <= room)
      text(below, at, py + (isRoomy || signed < .5 ? 9 : 11) * TS, fitted(below, SMALL, S.soft, room), { al: 'left', col: P.mute, w: S.soft });
  });
}

/* A soft band connects the label with its things. Only the rows that go in and out have one.
   It goes from y0 to y1, and up and down are the room for texts above and below, on the screen. So everything of the row lies inside. */
function band(key, y0, y1, a = 1, { up = 0, down = 0 } = {}) {
  const k = cam.k, pad = 8 + (isNested() ? 16 * k : 0), top = Y(y1) - up * TS;
  withA(a * ease(key + 'Band', +!!signOf(key)), () => rect(X(area.left) + pad, top, area.wide * k - 2 * pad, Y(y0) + down * TS - top, { f: P.tint, r: 10 }));
}
const rowBand = (key, y, h, a, room) => band(key, y - h / 2, y + h / 2, a, room);

/* Words side by side. They only get smaller when the places are too narrow. */
const wordSize = place => clamp(place * cam.k / 4.1, 7, SMALL);

const nameSize = zoom => {
  const k = zoom / TS;
  if (k < .36) return SMALL;
  if (k < .42) return mix(SMALL, MID, (k - .36) / .06);
  if (k < .5) return MID;
  return k < .6 ? mix(MID, BIG, (k - .5) / .1) : BIG;
};
/* The name of a block. A | in the name says where it may break, and it takes two lines only when one doesn't fit.
   top = it hangs below y and doesn't stand around it, end = where the drawing starts, isCrossed = lines pass under the name, so it needs a calm ground. */
function gutter(name, y, a = 1, { top = false, dy = 0, end = (top ? area.last : area.first) - (cam.k < .36 * TS ? 44 : 26), isCrossed } = {}) {
  const size = nameSize(cam.k), x = columnStart(), one = name.replace('-|', '-').replaceAll('|', ' ');
  const lines = measure(one, size) <= X(end) - x ? [one] : name.split('|');
  if (isCrossed) rect(x - 4, Y(y) + dy - size * .62, measure(one, size) + 9, size * 1.24, { f: P.plate, r: 4 });
  lines.forEach((words, n) => {
    const down = top ? size * 1.4 + n * size * 1.16 : (n - (lines.length - 1) / 2) * size * 1.16;
    text(words, x, Y(y) + dy + down, size, { al: 'left', a, halo: cam.k < .42 * TS ? P.plate : null });
  });
}

/* A sign that leaves keeps its text until it is gone. */
const LAST_SIGN = {};
/* A closed block: its name, and below it what goes in or comes out. */
function blockLabel(id, name, y, a = 1, { isCrossed } = {}) {
  const down = clamp(R[id].h * cam.k * .24, 8 * TS, 11 * TS), sign = isFar() ? null : placeSign(id), v = ease(id + 'Place', +!!sign);
  if (sign) LAST_SIGN[id] = sign;
  gutter(name, y, a, { dy: -down * v, isCrossed });
  const last = LAST_SIGN[id];
  if (v <= .02 || !last) return;
  /* Next to the first vector there is sometimes no room for the letter. */
  const isTooLong = measure(last[1], SMALL, S.soft) > X(area.first - 24) - columnStart() - 41 * TS;
  tag(last[0], isTooLong ? last[1].replace(/^\w  ?/, '') : last[1], columnStart(), Y(y) + down, a * v, isCrossed ? P.plate : null, R[id].h * cam.k < 42 * TS ? 16 : 20);
}
