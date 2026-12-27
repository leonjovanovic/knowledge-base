/* The drawing tools. Everything with x and y in the picture goes through X and Y. Tools that take places on the screen say so. */

/* Draws something paler. Inside another withA, both count. */
let A = 1;
const withA = (a, draw) => {
  if (a <= .01) return;
  const old = A;
  A *= a;
  c.globalAlpha = A;
  draw();
  A = old;
  c.globalAlpha = A;
};

const ink = (colour, width) => {
  c.strokeStyle = colour;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.lineJoin = 'round';
};

/* ---------- on the screen ---------- */
/* f = fill, s = colour of the edge, lw = its width, r = how round the corners are. */
function rect(x, y, w, h, { f, s, lw = 1.5, r = 0, dash } = {}) {
  if (w <= 0 || h <= 0) return;
  c.beginPath();
  c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
  if (s) {
    ink(s, lw);
    c.setLineDash(dash || []);
    c.stroke();
    c.setLineDash([]);
  }
}

/* A line through places on the screen. */
function line(places, colour, width, dash) {
  ink(colour, width);
  if (dash) c.setLineDash(dash);
  c.beginPath();
  places.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.stroke();
  if (dash) c.setLineDash([]);
}

/* A dot with an edge in the colour of the plate, so it stands out on everything. */
function dot(x, y, radius, colour, edge = 2) {
  c.beginPath();
  c.arc(x, y, radius, 0, 7);
  c.fillStyle = colour;
  c.fill();
  ink(P.plate, edge);
  c.stroke();
}

/* The tip of an arrow at x, y. dx and dy say where it points. */
function arrow(x, y, dx, dy, colour, s = 6) {
  c.fillStyle = css(colour);
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x - dx * s * 1.7 - dy * s, y - dy * s * 1.7 - dx * s);
  c.lineTo(x - dx * s * 1.7 + dy * s, y - dy * s * 1.7 + dx * s);
  c.fill();
}

/* a = how visible, al = where x is in the text, w = how bold, halo = a calm edge around the letters. Texts smaller than min are left out. */
function text(words, x, y, size, { a = 1, al = 'center', col = P.ink, w, halo, min = 7 } = {}) {
  if (size < min || a <= .02) return;
  withA(a, () => {
    c.font = `${w ?? S.w} ${size}px "${S.font}","Segoe UI",system-ui,sans-serif`;
    c.textAlign = al;
    c.textBaseline = 'middle';
    const middle = y + size * (look === 'atlas' ? .07 : .02);
    if (halo) {
      ink(halo, Math.max(4, size * .3));
      c.strokeText(words, x, middle);
    }
    c.fillStyle = col;
    c.fillText(words, x, middle);
  });
}

const measure = (words, size, weight = S.w) => {
  c.font = `${weight} ${size}px "${S.font}"`;
  return c.measureText(words).width;
};
/* The size a text needs to fit into the room. It never gets smaller than 72%. */
const fitted = (words, size, weight, room) => size * clamp(room / measure(words, size, weight), .72, 1);

/* Puts words into lines that are not wider than this. */
const wrap = (words, size, wide) => {
  c.font = `${S.w} ${size}px "${S.font}"`;
  const lines = [''];
  for (const word of words) {
    const last = lines.at(-1), longer = last ? last + ' ' + word : word;
    if (last && c.measureText(longer).width > wide) lines.push(word);
    else lines[lines.length - 1] = longer;
  }
  return lines;
};

/* A text where ^Q stands for a small raised Q. */
function raised(label, x, y, size, { al = 'center', col = P.ink } = {}) {
  const pieces = label.split(/(\^.)/).filter(Boolean).map(s => s[0] === '^' ? [s[1], size * .7, -size * .34] : [s, size, 0]);
  const widths = pieces.map(([s, own]) => measure(s, own));
  let left = al === 'left' ? x : x - widths.reduce((sum, w) => sum + w, 0) / 2;
  pieces.forEach(([s, own, up], i) => {
    text(s, left, y + up, own, { al: 'left', min: 5, col });
    left += widths[i];
  });
}

/* The top and the right side of a block that comes towards you. */
function solid(x, y, w, h, depth, top, side) {
  c.fillStyle = top;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + depth, y - depth);
  c.lineTo(x + w + depth, y - depth);
  c.lineTo(x + w, y);
  c.fill();
  c.fillStyle = side;
  c.beginPath();
  c.moveTo(x + w, y);
  c.lineTo(x + w + depth, y - depth);
  c.lineTo(x + w + depth, y + h - depth);
  c.lineTo(x + w, y + h);
  c.fill();
}

/* The slab of a block. The data passes in front of it. */
function plate(x, y, w, h) {
  const k = cam.k;
  if (look === 'blocks') {
    solid(x, y, w, h, clamp(20 * k, 5, 20), P.tint, P.side);
    c.fillStyle = P.plate;
    c.fillRect(x, y, w, h);
    return;
  }
  const depth = clamp(8 * k, 2, 9), r = clamp(16 * k, 4, 20);
  rect(x, y + depth, w, h, { f: P.side, r });
  rect(x, y, w, h, { f: P.plate, r });
}

/* ---------- vectors ---------- */
const TW = 44, TH = 84;
/* How strong the cells of a vector are, when it doesn't show real numbers. */
const PATTERN = Array.from({ length: 40 }, (_, i) => {
  const random = rng(i * 31 + 5);
  return Array.from({ length: 24 }, () => .35 + .65 * random());
});

/* One number of a vector. v is how strong it is. hollow = it is switched off. */
function cell(x, y, w, h, colour, v, hollow) {
  const white = rgb(P.plate), base = toward(white, colour, .12 + .88 * v), gap = h > 7 ? Math.min(2, h * .1) : 0;
  if (hollow) {
    rect(x + .5, y + .5, w - 1, h - gap - 1, { f: P.plate, s: css(toward(white, colour, .6)), lw: 1.2, r: Math.min(3, h * .2) });
    return;
  }
  if (look !== 'blocks') {
    rect(x, y, w, h - gap, { f: css(base), r: Math.min(2.5, h * .18) });
    return;
  }
  c.fillStyle = css(base);
  c.fillRect(x, y, w, h + .5);
  if (h <= 4) return;
  c.fillStyle = css(toward(base, [255, 255, 255], .35));
  c.fillRect(x, y, w, Math.max(1, h * .12));
  c.fillStyle = css(toward(base, [20, 12, 60], .3));
  c.fillRect(x, y + h - Math.max(1, h * .1), w, Math.max(1, h * .1));
}

/* A vector: a column of n cells with its middle at x, y. shares says whose meaning it carries, or col gives a colour.
   z = how big, s = how strong, id = which pattern, vals = real numbers instead of a pattern. */
function tile(x, y, shares, { w = TW, h = TH, n = 6, id = 0, a = 1, z = 1, s = 1, col, vals } = {}) {
  withA(a, () => {
    const k = cam.k * z, W = w * k, H = h * k, left = X(x) - W / 2, top = Y(y) - H / 2;
    if (left > vw || left + W < 0 || top > vh || top + H < 0) return;
    const hue = col || colour(shares);
    if (look === 'blocks' && H > 1.5) {
      const light = toward(hue, [255, 255, 255], 1 - .55 * s), dark = toward(toward(rgb(P.plate), hue, .3 + .7 * s), [20, 12, 60], .38);
      solid(left, top, W, H, Math.min(W * .3, 11 * k), css(light), css(dark));
    }
    if (look === 'atlas' && H > 14) rect(left + Math.max(1, 2 * k), top + Math.max(1.5, 3 * k), W, H, { f: 'rgba(10,30,25,.16)', r: 4 * k });
    const high = H / n;
    for (let i = 0; i < n; i++) cell(left, top + i * high, W, high, hue, (vals ? vals[i] : PATTERN[id % 40][i]) * s);
  });
}

/* ---------- lines: information that moves ---------- */
/* A road along a curve. Its width is the share that travels on it, and p is how much of it is drawn. */
function road(points, colour, width, { a = 1, p = 1 } = {}) {
  if (p <= 0) return;
  withA(a, () => {
    const q = points.map(([x, y]) => [X(x), Y(y)]), length = Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]) * 1.35 + 40;
    const stroke = () => {
      c.beginPath();
      c.moveTo(...q[0]);
      c.bezierCurveTo(...q[1], ...q[2], ...q[3]);
      c.lineCap = 'butt';
      if (p < 1) c.setLineDash([p * length, length * 2]);
      c.stroke();
      c.setLineDash([]);
    };
    ink(css(colour), Math.max(.6, width));
    stroke();
    if (look === 'blocks' && width > 6) {
      ink('#fff', width * .22);
      c.globalAlpha = A * .4;
      stroke();
      c.globalAlpha = A;
    }
  });
}
const straight = (x, y0, y1, colour, width, a = 1) => road([[x, y0], [x, y0], [x, y1], [x, y1]], colour, width, { a });

/* A line from one row up to the next. strong = how much it matters right now. */
const rowLine = (x, y0, y1, colour, { strong = 1, a = 1, w = [1.6, 3] } = {}) => {
  if (y1 - y0 > 3) straight(x, y0, y1, colour, mix(w[0], w[1], strong) * clamp(cam.k * 1.2, .6, 1), mix(.35, .9, strong) * a);
};

/* A line with round corners, like on a metro map. p = how much of it is drawn. */
function rail(points, colour, width, p = 1) {
  if (p <= 0) return;
  const q = points.map(([x, y]) => [X(x), Y(y)]), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  let length = 0;
  for (let i = 1; i < q.length; i++) length += Math.abs(q[i][0] - q[i - 1][0]) + Math.abs(q[i][1] - q[i - 1][1]);
  c.beginPath();
  c.moveTo(...q[0]);
  for (let i = 1; i < q.length - 1; i++) c.arcTo(...q[i], ...q[i + 1], Math.min(16 * cam.k, far(q[i], q[i - 1]) / 2, far(q[i], q[i + 1]) / 2));
  c.lineTo(...q.at(-1));
  ink(css(colour), Math.max(.9, width * cam.k));
  c.lineCap = 'butt';
  if (p < 1) c.setLineDash([p * length, length * 2]);
  c.stroke();
  c.setLineDash([]);
}

/* ---------- operations ---------- */
/* A plus where two things are added while they move. */
function plus(x, y, radius, a = 1) {
  withA(a, () => {
    const px = X(x), py = Y(y), r = radius * cam.k;
    if (r < 1.4) return;
    c.beginPath();
    c.arc(px, py, r, 0, 7);
    c.fillStyle = P.plate;
    c.fill();
    ink(P.mute, Math.max(1, r * .16));
    c.stroke();
    if (r <= 4) return;
    c.beginPath();
    c.moveTo(px - r * .5, py);
    c.lineTo(px + r * .5, py);
    c.moveTo(px, py - r * .5);
    c.lineTo(px, py + r * .5);
    c.stroke();
  });
}

/* A sign on the way of the data: × for a product, + for a sum. What it is multiplied by stands next to it. */
function sign(x, y, kind, a = 1, radius = 13) {
  withA(a, () => {
    const r = Math.max(radius * cam.k, 5.5), px = X(x), py = Y(y), d = r * .42;
    c.beginPath();
    c.arc(px, py, r, 0, 7);
    c.fillStyle = P.plate;
    c.fill();
    ink(P.mute, 1.5);
    c.stroke();
    ink(P.ink, Math.max(1.4, r * .2));
    c.beginPath();
    if (kind === '×') {
      c.moveTo(px - d, py - d);
      c.lineTo(px + d, py + d);
      c.moveTo(px - d, py + d);
      c.lineTo(px + d, py - d);
    } else {
      c.moveTo(px - d, py);
      c.lineTo(px + d, py);
      c.moveTo(px, py - d);
      c.lineTo(px, py + d);
    }
    c.stroke();
  });
}

/* ---------- learned weights ---------- */
/* Learned weights look the same everywhere: a grey grid in a frame, with the name above and the size below. Data has colour, weights are grey. */
const weightColour = v => css(toward(rgb(P.plate), rgb(P.ink), .06 + .42 * v));

function weights(x, y, w, h, { name, size, rows = 6, cols = 4, seed = 1, values, a = 1 } = {}) {
  withA(a, () => {
    const k = cam.k, left = X(x - w / 2), top = Y(y + h / 2), W = w * k, H = h * k, cw = W / cols, ch = H / rows, random = rng(seed);
    rect(left - 3, top - 3, W + 6, H + 6, { f: P.plate, s: P.mute, lw: 1.5, r: 4 });
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      c.fillStyle = weightColour(values ? Math.abs(values[i][j]) : random());
      c.fillRect(left + j * cw + .5, top + i * ch + .5, Math.max(1, cw - 1), Math.max(1, ch - 1));
    }
    if (name) raised(name, left + W / 2, top - 15, MID);
    if (size) text(size, left + W / 2, top + H + 15, SMALL, { w: S.soft, col: P.mute, halo: P.plate });
  });
}

/* The same as a small sign in the column with the names, on the screen. */
function miniGrid(x, y, { rows = 5, cols = 6, seed = 1, h = 26 }) {
  const w = 36 * TS, high = h * TS, random = rng(seed);
  rect(x - 1.5, y - high / 2 - 1.5, w + 3, high + 3, { f: P.plate, s: P.mute, lw: 1.5, r: 3 });
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    c.fillStyle = weightColour(random());
    c.fillRect(x + j * w / cols + .4, y - high / 2 + i * high / rows + .4, w / cols - .8, high / rows - .8);
  }
}
