/* The home screen: what you look at, what you search for, and every click. */
/* chosen = the booklet you clicked, pointed = the one under the mouse, words = what you search for, glance = the part whose dots are under the mouse. */
let chosen = null, pointed = null, words = '', glance = '';
const closed = new Set();
const seen = () => pointed || chosen;
const sought = () => glance || words;

const WIDE_FROM = 820, FIND_FROM = 4;
let isMap = null;

/* How pale every booklet is: the farther away from the one you look at, the paler. While you search, only the hits stay. */
function paint() {
  const id = seen(), wanted = sought(), away = id ? distances(id) : null, last = lastBooklet(), all = places();
  const paleness = other => wanted ? (has(other, wanted) ? 0 : FAR) : away ? away[other] ?? FAR : 0;
  for (const booklet of document.querySelectorAll('#shelf [data-id]')) {
    const own = booklet.dataset.id;
    booklet.dataset.away = paleness(own);
    booklet.classList.toggle('on', own === id);
    booklet.classList.toggle('last', !id && !wanted && own === last && !!all[own]);
  }
  if (isMap) paintMap();
}
/* The note too. Not while you only glance at some dots, because they are in the note themselves. */
function show() {
  paint();
  writeNote();
  const hits = Object.keys(BOOKLETS).filter(id => has(id, words)).length;
  $('found').textContent = words ? `in ${hits} booklet${hits === 1 ? '' : 's'}` : '';
  $('clear').hidden = !words;
}

/* Draws again when the window gets too narrow for the map, or wide enough. Otherwise the map only finds its new places. */
function fit() {
  const isWide = innerWidth >= WIDE_FROM;
  document.body.classList.toggle('wide', isWide);
  if (isWide === isMap) return isMap && layMap();
  isMap = isWide;
  isMap ? drawMap() : drawList();
  show();
}

function search(text) {
  $('words').value = words = text;
  pointed = null;
  show();
}
function choose(id) {
  chosen = id;
  search('');
}

/* ---------- mouse, touch and keys ---------- */
/* A short wait, so that nothing flickers on the way to the note. */
const POINT_MS = 60, LEAVE_MS = 140;
let waiting = 0;
function pointAt(id) {
  clearTimeout(waiting);
  if (id === pointed) return;
  waiting = setTimeout(() => {
    pointed = id;
    show();
  }, id ? POINT_MS : LEAVE_MS);
}
function glanceAt(part) {
  if (part === glance) return;
  glance = part;
  paint();
}
document.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse') return;
  pointAt(event.target.closest('#shelf [data-id]')?.dataset.id || null);
  glanceAt(event.target.closest('[data-part]')?.dataset.part || '');
});
document.documentElement.addEventListener('pointerleave', () => {
  pointAt(null);
  glanceAt('');
});

document.addEventListener('click', event => {
  const find = name => event.target.closest(`[data-${name}]`)?.dataset[name];
  clearTimeout(waiting);
  glance = '';
  const booklet = find('id') || find('go'), part = find('part'), area = find('area');
  if (booklet) return choose(booklet);
  if (part) return search(part === words ? '' : part);
  if (area) {
    closed.has(area) ? closed.delete(area) : closed.add(area);
    return layMap();
  }
  if (event.target.closest('#shelf')) choose(null);
});
$('clear').onclick = () => search('');
$('words').oninput = event => {
  words = event.target.value.trim();
  pointed = null;
  show();
};
$('look').onclick = () => {
  changeLook();
  fit();
};
addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  words ? search('') : choose(null);
});

/* ---------- start ---------- */
restoreLook();
dress();
$('find').hidden = Object.keys(BOOKLETS).length < FIND_FROM;
fit();
new ResizeObserver(fit).observe($('stage'));
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', dress);
document.fonts.ready.then(fit);
/* Back from a lesson: the browser may show this page as it was before. */
addEventListener('pageshow', event => {
  if (!event.persisted) return;
  restoreLook();
  dress();
  chosen = pointed = null;
  search('');
});
