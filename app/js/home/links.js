/* Which booklets belong together, and how close they are. */
const areaColour = id => AREAS[BOOKLETS[id].area].colour;
const inFolder = (area, folder) => Object.keys(BOOKLETS).filter(id => BOOKLETS[id].area === area && BOOKLETS[id].folder === folder);
/* Only areas and folders with something in them: [[area, [folder, …]], …] */
const filledAreas = () => Object.keys(AREAS)
  .map(area => [area, AREAS[area].folders.filter(folder => inFolder(area, folder).length)])
  .filter(([, folders]) => folders.length);

/* Every connection once: { a comes before b, say = why, kind }. main = its line is always on the map, from = one more that comes before, near = just close. */
const LINKS = Object.entries(BOOKLETS).flatMap(([b, { from = [], near = [] }]) => {
  const exists = ([a]) => a in BOOKLETS;
  return [
    ...from.filter(exists).map(([a, say], i) => ({ a, b, say, kind: i ? 'from' : 'main' })),
    ...near.filter(exists).map(([a, say]) => ({ a, b, say, kind: 'near' })),
  ];
});
const linksOf = id => LINKS.filter(({ a, b }) => a === id || b === id);
const otherEnd = (link, id) => link.a === id ? link.b : link.a;

/* How many steps every booklet is away from this one. FAR = that far or farther. */
const FAR = 3;
function distances(id) {
  const away = { [id]: 0 };
  let ring = [id];
  for (let n = 1; n < FAR; n++) {
    ring = ring.flatMap(from => linksOf(from).map(link => otherEnd(link, from))).filter(other => !(other in away));
    for (const other of ring) away[other] ??= n;
  }
  return away;
}

/* The other booklets that have the same part. */
const alsoIn = (part, id) => Object.keys(BOOKLETS).filter(other => other !== id && part in BOOKLETS[other].parts);
const has = (id, words) => {
  const { name, parts, words: more = '' } = BOOKLETS[id];
  return [name, more, ...Object.keys(parts)].join('\n').toLowerCase().includes(words.toLowerCase());
};
