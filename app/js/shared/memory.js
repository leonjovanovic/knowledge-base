/* Remembers where you stopped in every booklet, on this device. The home screen reads it for "Go on". */
const PLACES_KEY = 'kb-places';

/* { id of the booklet: { step, name, depth, part, byHand, when } } */
function places() {
  try {
    return JSON.parse(localStorage.getItem(PLACES_KEY)) || {};
  } catch {
    return {};
  }
}

/* Called at every new step. */
function remember() {
  const step = now(), place = { step: step.id, name: plain(step.name), depth, part: start.id, byHand: [...byHand], when: Date.now() };
  try {
    localStorage.setItem(PLACES_KEY, JSON.stringify({ ...places(), [TREE.id]: place }));
  } catch {}
}

/* Where the lesson starts, or null for the very beginning. The address can ask for a place: #start, or the id of a step, for example #att.
   Without one, the lesson goes on where you stopped, with the same part, the same depth and the same parts open. */
function recall() {
  const wanted = decodeURIComponent(location.hash.slice(1)), last = places()[TREE.id];
  if (wanted) {
    /* So that a reload goes on where you are, and not back to this place. */
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  }
  if (wanted === 'start') return null;
  if (BY[wanted]) {
    depth = Math.max(1, BY[wanted].depth);
    return BY[wanted];
  }
  /* A booklet can change, so the old place may be gone. */
  if (!last || !BY[last.step] || !BY[last.part]?.kids) return null;
  start = BY[last.part];
  depth = clamp(last.depth, 1, start.deep);
  for (const [id, isOpened] of last.byHand) if (BY[id]) byHand.set(id, isOpened);
  return BY[last.step];
}
