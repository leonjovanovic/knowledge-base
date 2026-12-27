/* Small maths. The names are short, because they stand in almost every line of a drawing. */
const $ = id => document.getElementById(id);

const clamp = (v, low = 0, high = 1) => Math.max(low, Math.min(high, v));
const mix = (a, b, t) => a + (b - a) * t;
/* Two ways to get from 0 to 1: smooth for things that appear, glide for things that travel. */
const smooth = t => t * t * (3 - 2 * t);
const glide = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

/* From 0 to 1 while t goes from a to b. line01 is even, win(t) is soft: const w = win(t); w(.2, .5) */
const line01 = (t, a, b) => clamp((t - a) / (b - a));
const win = t => (a, b, ease = smooth) => ease(clamp((t - a) / (b - a)));

/* Random numbers that are the same every time. */
const rng = seed => () => {
  seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};

const grid = (rows, columns, value) => Array.from({ length: rows }, (_, i) => Array.from({ length: columns }, (_, j) => value(i, j)));

/* A number as text, with a real minus sign, and never "−0.0". */
const num = (x, digits = 1) => (x <= -.5 * 10 ** -digits ? '−' : '') + Math.abs(x).toFixed(digits);
const n2 = x => num(x, 2);
const pc = x => x < .01 ? '<1%' : Math.round(x * 100) + '%';

/* A soft curve from one place up to another, as 4 points, and the place at t on it. */
const curve = (x0, y0, x1, y1) => {
  const middle = (y0 + y1) / 2;
  return [[x0, y0], [x0, middle], [x1, middle], [x1, y1]];
};
const along = (points, t) => {
  const u = 1 - t;
  return [0, 1].map(n => u * u * u * points[0][n] + 3 * u * u * t * points[1][n] + 3 * u * t * t * points[2][n] + t * t * t * points[3][n]);
};
