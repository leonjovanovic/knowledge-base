/* Where am I: the picture steps back, shows where you are in the whole, and goes in again. */
/* away = how far the camera is away, from 0 to 1. goingOut = is it on its way out, or already there? */
let away = 0, goingOut = false;

async function stepBack(isOut = !goingOut) {
  setAuto(false);
  ghostStrength = 0;
  goingOut = isOut;
  here();
  const aim = openAim(), from = away, step = now(), stopped = played, rest = 1 - played;
  const isFinished = await move(1000, p => {
    away = mix(from, +isOut, glide(p));
    for (const id in aim) O[id] = aim[id] * (1 - away);
  });
  if (isFinished && !isOut && played < 1) move(step.ms * rest, p => { played = stopped + rest * p; });
}

/* A frame around the block where you are, with its name on a flag. */
function flag(step, moment) {
  const a = smooth(clamp((away - .45) / .5)), id = a > 0 && TOPIC.blockOf(step, moment);
  if (!id) return;
  const k = cam.k, x0 = X(area.left), y0 = Y(R[id].b + R[id].h), w = area.wide * k, h = R[id].h * k;
  const names = trail(step).map(x => plain(x.name)), size = clamp(k * 44, 13, 19);
  const isBeside = area.free && box.right - (x0 + w) > 190, lines = isBeside ? names : [names.slice(-2).join(' › ')];
  withA(a, () => {
    rect(x0 - 5, y0 - 5, w + 10, h + 10, { s: P.go, lw: 4, r: 9 });
    const wide = Math.max(...lines.map(words => measure(words, size))) + 26, high = lines.length * size * 1.4 + 16;
    const x = isBeside ? x0 + w + 34 : clamp(x0 + w / 2 - wide / 2, 6, vw - wide - 6);
    const y = isBeside ? clamp(y0 + h / 2 - high / 2, 8, box.bottom - high - 8) : y0 - high - 14;
    line(isBeside ? [[x0 + w + 5, y0 + h / 2], [x + 4, y0 + h / 2]] : [[x0 + w / 2, y0 - 5], [x0 + w / 2, y + high - 3]], P.go, 3);
    rect(x, y, wide, high, { f: P.go, r: 9 });
    lines.forEach((words, i) => text(words, x + 13, y + 8 + size * .7 + i * size * 1.4, size, { al: 'left', col: P.plate, a: i === lines.length - 1 ? 1 : .8 }));
  });
}

/* Refreshes the path above the note and the timeline. */
function here() {
  $('path').textContent = trail(now()).slice(0, -1).map(x => plain(x.short || x.name)).join(' › ');
  timeline();
  paint();
}
