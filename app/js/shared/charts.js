/* Drawings that answer a question. A block with 1 or 2 rows opens in front of the picture, and ask.js decides when.
   Every row has a name and a second line on the left, like the rows in the open parts. Everything here takes places on the screen. */
const panelPlace = () => {
  const free = box.right - box.left, w = Math.min(716, free - 20), h = Math.min(396, box.bottom - 24);
  return { x: box.left + (free - w) / 2, y: Math.max(12, (box.bottom - h) / 2), w, h, isWide: w >= 560 };
};

/* rows = [{ name, size, draw(x, y, w) }], where x is the left edge of the drawing and y its middle. at = the height of a row, from 0 to 1.
   flow = the rows belong together, so there is no line between them. join(x, heights, w) draws what connects them. */
function panel({ rows, flow, join }) {
  const { x, y, w, h, isWide } = panelPlace(), left = x + (isWide ? 162 : 14), room = w - (isWide ? 182 : 28);
  const heights = rows.map((row, n) => y + h * (row.at ?? (n + .5) / rows.length) + (isWide ? 0 : 9));
  plate(x, y, w, h);
  if (!flow) rows.slice(1).forEach((_, n) => rect(x + 16, y + h * (n + 1) / rows.length - .75, w - 32, 1.5, { f: P.line }));
  if (join) join(left, heights, room);
  rows.forEach((row, n) => {
    if (isWide) nameBeside(row, x + 20, heights[n]);
    else nameAbove(row, x + 14, row.at == null ? y + h * n / rows.length + 15 : n ? heights[n] + (row.under || 34) : heights[n] - 34);
    if (row.draw) row.draw(left, heights[n], room);
  });
}
function nameBeside({ name, size }, x, y) {
  text(name, x, y - 9, MID, { al: 'left' });
  text(size, x, y + 9, SMALL, { al: 'left', col: P.mute, w: S.soft });
}
function nameAbove({ name, size }, x, y) {
  text(name, x, y, MID, { al: 'left' });
  text(size, x + 8 + measure(name, MID), y, SMALL, { al: 'left', col: P.mute, w: S.soft });
}

/* n places side by side: slots(x, w, n)(i) is the middle of place i. */
const slots = (x, w, n) => i => x + w * (i + .5) / n;
const remark = (words, x, y, more = {}) => text(words, x, y, SMALL, { col: P.mute, w: S.soft, ...more });

/* A word in a small plate. owner = whose colour it has, −1 = grey. */
function wordChip(word, x, y, owner, { w = 70, h = 34, dash, a = 1, bold, size = MID } = {}) {
  withA(a, () => {
    const own = ownColour(owner), white = rgb(P.plate);
    rect(x - w / 2, y - h / 2, w, h, { f: dash ? P.plate : css(toward(white, own, bold ? .45 : .24)), s: css(own), lw: bold ? 2.6 : 1.6, r: 7, dash: dash ? [4, 4] : null });
    text(word, x, y, Math.min(size, w / 4.1));
  });
}
const chipWidth = (w, n, most = 70) => Math.min(most, w / n - 5);
const chipRow = (words, owners, x, y, w, more = () => ({})) => {
  const place = slots(x, w, words.length);
  words.forEach((word, i) => wordChip(word, place(i), y, owners[i], { w: chipWidth(w, words.length), ...more(i) }));
};

/* A bow from one thing in a row to another. */
function bow(x0, x1, y, h, colour, width = 2.5, hasTip = true) {
  ink(css(colour), width);
  c.beginPath();
  c.moveTo(x0, y);
  c.bezierCurveTo(x0, y - h, x1, y - h, x1, y - (hasTip ? 3 : 0));
  c.stroke();
  if (hasTip) arrow(x1, y, 0, 1, colour);
}

/* Bars from 0. list = [[name, value from 0 to 1, owner, text above]]. */
function barChart(x, y, w, list, { tall = 70 } = {}) {
  const place = slots(x, w, list.length), wide = Math.min(46, w / list.length * .6), ground = y + 30;
  list.forEach(([name, value, owner, label], i) => {
    const h = Math.max(2.5, value * tall), px = place(i);
    rect(px - wide / 2, ground - h, wide, h, { f: css(ownColour(owner)), r: 4 });
    rect(px - wide * .75, ground, wide * 1.5, 1.3, { f: P.mute });
    text(name, px, ground + 15, Math.min(MID, w / list.length / 4.3), { w: i === 0 ? S.w : S.soft });
    if (label) text(label, px, ground - h - 11, MID);
  });
}

/* Results as points. list = [[what was tried, result, is it the one that was chosen]]. The scale doesn't start at 0, so there are no bars. */
function pointChart(x, y, w, list, low, high) {
  const place = slots(x + 14, w - 14, list.length), H = 150, height = v => y + H / 2 - (v - low) / (high - low) * H;
  for (let v = low; v <= high; v++) {
    rect(x + 24, height(v), w - 24, 1, { f: P.line });
    remark(String(v), x + 10, height(v));
  }
  line(list.map(([, v], i) => [place(i), height(v)]), P.mute, 2.2);
  list.forEach(([name, v, isChosen], i) => {
    dot(place(i), height(v), isChosen ? 9 : 6, isChosen ? P.go : P.ink);
    text(v.toFixed(1), place(i), height(v) - 20, MID, { halo: P.plate });
    text(name, place(i), y + H / 2 + 22, MID, { w: isChosen ? S.w : S.soft, col: isChosen ? P.go : P.ink });
  });
}

/* A square table with n × n places, drawn to scale, so you see how fast it grows. */
function squareTable(x, y, n, s, colour) {
  rect(x, y, n * s, n * s, { f: css(toward(rgb(P.plate), colour, .5)) });
  c.fillStyle = P.plate;
  const gap = s > 6 ? 1.2 : .7;
  for (let i = 1; i < n; i++) {
    c.fillRect(x + i * s - gap / 2, y, gap, n * s);
    c.fillRect(x, y + i * s - gap / 2, n * s, gap);
  }
}

/* The numbers of one vector, from −1 to 1, shaded by their size. */
function numberStrip(name, values, owner, x, y, w) {
  const left = x + 72, s = (w - 72) / values.length;
  text(name, x, y, MID, { al: 'left' });
  values.forEach((v, i) => {
    rect(left + i * s + 1, y - 15, s - 2, 30, { f: css(toward(rgb(P.plate), ownColour(owner), .12 + .75 * (v + 1) / 2)), r: 4 });
    text(num(v), left + (i + .5) * s, y, Math.min(MID, s / 2.9), { w: S.soft });
  });
}

/* Numbers on a line, from low to high. The band is as wide as the spread to both sides of the mean. */
function spreadLine(x, y, w, values, low = -5, high = 7) {
  const px = v => x + w * (v - low) / (high - low), mean = values.reduce((a, b) => a + b) / values.length;
  const spread = Math.sqrt(values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length);
  rect(px(mean - spread), y - 26, px(mean + spread) - px(mean - spread), 52, { f: css(toward(rgb(P.plate), rgb(P.go), .22)), r: 5 });
  rect(x, y - .75, w, 1.5, { f: P.mute });
  for (let v = low + 1; v < high; v += 2) remark(num(v, 0), px(v), y + 42);
  line([[px(mean), y - 32], [px(mean), y + 28]], P.go, 2, [4, 4]);
  values.forEach(v => dot(px(v), y, 6, P.ink));
  text('mean', px(mean), y - 46, SMALL, { col: P.go });
  text('σ = ' + num(spread), px(mean + spread) + 10, y - 18, MID, { al: 'left', col: P.go, halo: P.plate });
}
