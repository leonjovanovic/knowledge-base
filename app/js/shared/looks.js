/* The two looks with their colours, and the colours of the things a topic is about. */
const LOOKS = {
  atlas: {
    name: 'Atlas', font: 'Overpass', w: 800, soft: 600,
    light: { way: '#84bda9', edge: '#a9d6c6', go: '#14785a', bg: '#bfe3d6', plate: '#ffffff', side: '#94c9b7', ink: '#16201d', mute: '#53625e', line: '#d3dcd9', tint: '#eef5f2' },
    dark: { way: '#4b7c6e', edge: '#28493f', go: '#63d2ac', bg: '#12382f', plate: '#161d1b', side: '#0a241e', ink: '#eef4f1', mute: '#a3b4af', line: '#3a4845', tint: '#1f2a27' },
  },
  blocks: {
    name: 'Blocks', font: 'Nunito', w: 800, soft: 600,
    light: { way: '#a59ee0', edge: '#c8c3ef', go: '#5b4cc4', bg: '#dcd9f6', plate: '#ffffff', side: '#aaa3e0', ink: '#241f3d', mute: '#5f5a7c', line: '#d8d4ee', tint: '#f3f1fc' },
    dark: { way: '#6a62a2', edge: '#3b3560', go: '#ab9fff', bg: '#1e1a36', plate: '#2b2648', side: '#120f24', ink: '#f2f0ff', mute: '#b4aed6', line: '#4b4573', tint: '#353057' },
  },
};
const LOOK_KEY = 'kb-look';

/* look = which one is on, S = its font, P = its colours, light or dark. */
let look = 'atlas', S, P;

/* Puts on the look that was chosen, in the drawing and in the page around it. */
function dress() {
  const wantsDark = matchMedia('(prefers-color-scheme:dark)').matches;
  const theme = document.documentElement.dataset.theme || (wantsDark ? 'dark' : 'light');
  S = LOOKS[look];
  P = S[theme];
  const root = document.documentElement.style;
  for (const name in P) root.setProperty('--' + name, P[name]);
  root.setProperty('--font', `"${S.font}"`);
  $('look').textContent = S.name;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', P.plate);
}

function changeLook() {
  look = look === 'atlas' ? 'blocks' : 'atlas';
  try { localStorage.setItem(LOOK_KEY, look); } catch {}
  dress();
}

function restoreLook() {
  try {
    const saved = localStorage.getItem(LOOK_KEY);
    if (LOOKS[saved]) look = saved;
  } catch {}
}

/* Colours as lists of red, green and blue, so they can be mixed. */
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const css = colour => `rgb(${colour.map(x => Math.round(x)).join()})`;
const toward = (a, b, t) => a.map((x, n) => mix(x, b[n], t));

/* Every thing a topic follows has a colour of its own, for example every word. strengths = how much each one counts in a mix. */
let OWN = [], STRENGTHS = [];
function setColours(colours, strengths) {
  OWN = colours;
  STRENGTHS = strengths;
}
/* The colour of the thing with this number. −1 = nobody's, so grey. */
const ownColour = n => n < 0 ? rgb(P.mute) : OWN[n];
/* The colour of a vector that carries a bit of several things. shares = how much it has of each. */
const colour = shares => {
  let all = 0;
  const sum = [0, 0, 0];
  shares.forEach((share, j) => {
    const weight = share ** 1.7 * STRENGTHS[j];
    all += weight;
    OWN[j].forEach((v, n) => sum[n] += v * weight);
  });
  return sum.map(v => v / all);
};
