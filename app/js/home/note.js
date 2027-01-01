/* The note at the right: what a booklet is about, what is in it, and why others belong to it.
   When you point at a booklet it is short. After a click it stays, with everything in it. */
const MOST_DOTS = 8;

/* The booklet you were in last, or the first one. */
function lastBooklet() {
  const all = places(), opened = Object.keys(BOOKLETS).filter(id => all[id]).sort((a, b) => all[b].when - all[a].when);
  return opened[0] || Object.keys(BOOKLETS)[0];
}

/* A part opens the lesson right there. The dots next to it are the other booklets that have it, in the colours of the map. */
function partRow(id, part) {
  const { page, parts } = BOOKLETS[id], others = alsoIn(part, id), names = others.map(other => BOOKLETS[other].name).join(', ');
  const dots = others.slice(0, MOST_DOTS).map(other => `<i style="--c:${areaColour(other)}"></i>`).join('') + (others.length > MOST_DOTS ? `+${others.length - MOST_DOTS}` : '');
  const button = others.length
    ? `<button class="others" data-part="${part}" title="${names}" aria-label="Show ${part} in ${names}" aria-pressed="${words === part}">${dots}</button>`
    : '';
  const where = parts[part].endsWith('.html') ? page.replace(/[^/]*$/, parts[part]) : `${page}#${parts[part]}`;
  return `<div class="part"><a href="${where}">${part}</a>${button}</div>`;
}

const linkRow = (link, id) => {
  const other = otherEnd(link, id);
  return `<button class="link" data-go="${other}" style="--c:${areaColour(other)}"><b>${BOOKLETS[other].name}</b><span>${link.say}</span></button>`;
};
const linkGroup = (title, links, id) => links.length ? `<h3>${title}</h3>${links.map(link => linkRow(link, id)).join('')}` : '';

/* When parts were opened by hand, there is no single depth to name. */
function writeNote() {
  const id = seen() || lastBooklet(), { page, area, folder, name, line, parts } = BOOKLETS[id], links = linksOf(id);
  const isShort = !!pointed && pointed !== chosen, place = places()[id];
  const isShared = Object.keys(parts).some(part => alsoIn(part, id).length);
  const inside = isShort ? '' : `${place ? `<p class="was">You were at <b>${place.name}</b>${place.byHand.length ? '' : `, depth&nbsp;${place.depth}`}</p>` : ''}
<div class="acts"><a class="main" href="${page}">${place ? 'Go on' : 'Open'}</a>${place ? `<a href="${page}#start">From the start</a>` : ''}</div>
<h3>In it${isShared ? '<span>Also in</span>' : ''}</h3>${Object.keys(parts).map(part => partRow(id, part)).join('')}`;
  $('note').classList.toggle('short', isShort);
  $('note').innerHTML = `<p class="path" style="--c:${areaColour(id)}">${AREAS[area].name} › ${folder}</p>
<h2>${name}</h2>
<p>${line}</p>
${inside}
${linkGroup('Comes from', links.filter(({ kind, b }) => kind !== 'near' && b === id), id)}
${linkGroup('Leads to', links.filter(({ kind, a }) => kind !== 'near' && a === id), id)}
${linkGroup('Also close', links.filter(({ kind }) => kind === 'near'), id)}
${isShort ? '<p class="tip">Click to keep it here.</p>' : ''}`;
}
