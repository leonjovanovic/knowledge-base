/* The canvas, the camera, and the way from a place in the picture to a place on the screen. In the picture, y goes up. */
const cv = $('cv'), c = cv.getContext('2d');

/* vw and vh = the size of the canvas. box = the free room between the timeline and the note. cam = what the camera looks at, and how close. */
let vw = 1, vh = 1, box = { w: 1, h: 1, cx: 0, cy: 0, bottom: 1 }, cam = { x: 0, y: 0, k: 1 };

/* The part of the picture that is being drawn, for example one of two towers. It has its own coordinates:
   dx = how far it is moved to the right, left and wide = its edges, first and last = the first and the last place where data stands.
   Between left and first is the column with the names. nest = the block that holds other blocks, free = nothing stands at its right. */
let area = { dx: 0, left: 0, wide: 1, first: 0, last: 1 };
const inArea = (other, draw) => {
  const old = area;
  area = other;
  try { return draw(); } finally { area = old; }
};

const X = x => (x + area.dx - cam.x) * cam.k + box.cx;
const Y = y => box.cy - (y - cam.y) * cam.k;

/* The size of the texts follows the window, just like the picture does, so what fits in one window fits in all of them. It doesn't follow the zoom.
   There are only three sizes: a block, a row, and the size of a row. TS = how much bigger or smaller than normal. */
let TS = 1, BIG = 18, MID = 14, SMALL = 12;
function textSizes() {
  TS = box.wide ? clamp(Math.min(box.w / 752, vh / 644), .84, 1.2) : 1;
  BIG = 18 * TS;
  MID = 14 * TS;
  SMALL = 12 * TS;
}

/* Is the camera so far away that a whole area is on the screen? Then there is no room for signs inside the blocks. */
const isFar = () => cam.k < (box.wide ? .372 * TS : .4);

/* ---------- cameras ---------- */
const shot = ([x0, x1, y0, y1]) => ({ x: (x0 + x1) / 2 + area.dx, y: (y0 + y1) / 2, k: Math.min(box.w / (x1 - x0), box.h / (y1 - y0)) });
const across = () => [area.left - 14, area.left + area.wide + 26];

/* From one camera to another. It zooms around one fixed point, so it reads as going straight into the picture. */
function between(a, b, t) {
  const k = a.k * (b.k / a.k) ** t;
  const share = Math.abs(b.k / a.k - 1) < .002 ? t : (1 - a.k / k) / (1 - a.k / b.k);
  return { x: mix(a.x, b.x, share), y: mix(a.y, b.y, share), k };
}
/* The same while a step plays: camera a until t0, camera b from t1 on. */
const zoomTo = (a, b, t, t0, t1) => between(a(), b(), win(t)(t0, t1, glide));

const VIEW = {
  /* Everything between two heights. */
  band: (y0, y1) => shot([...across(), y0, y1]),
  /* One block with a bit of what is above and below it. */
  zone: id => shot([...across(), R[id].b - 58, R[id].b + R[id].h + 44]),
  /* Stands on the ground: y0 is at the bottom of the screen. */
  foot(y0, y1) {
    const [a, b] = across(), k = Math.min(box.w / (b - a), (box.bottom - 14) / (y1 - y0));
    return { x: (a + b) / 2 + area.dx, y: y0 + (box.bottom - 4 - box.cy) / k, k };
  },
  /* Uses the full height, for blocks that need every bit of it. */
  full(y0, y1) {
    const [a, b] = across(), k = Math.min(box.w / (b - a), box.bottom / (y1 - y0));
    return { x: (a + b) / 2 + area.dx, y: (y0 + y1) / 2 + (box.bottom / 2 - box.cy) / k, k };
  },
};
