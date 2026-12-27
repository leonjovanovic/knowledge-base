/* The map: an area is a heading, a folder is a strip under it, a booklet is a stop, and a line means "comes from".
   One calculation gives the place of the strips, the stops and the lines, in pixels. So they can't drift apart. */
const MAP = {
  left: 142,                                      // room for the names of the folders
  head: 29, gap: 9, pad: 5,                       // the name of an area, between two areas, inside an area
  row: [58, 112], column: [112, 230],             // the smallest and the biggest size of a strip and of a column
  closedRow: 13, closedArea: 40,                  // a closed area shows its booklets as small dots
};
/* The place of everything, from the last time it was calculated. */
let plan = null;

/* A booklet stands one column to the right of the one it comes from. When that place is taken, it moves on. */
function findColumns() {
  const column = {}, taken = {};
  const place = id => {
    if (id in column) return column[id];
    const { area, folder } = BOOKLETS[id], row = taken[area + folder] ||= {}, before = LINKS.find(({ b, kind }) => b === id && kind === 'main');
    let wanted = before ? place(before.a) + 1 : 0;
    while (row[wanted]) wanted++;
    row[wanted] = id;
    return column[id] = wanted;
  };
  Object.keys(BOOKLETS).forEach(place);
  return { column, taken };
}

function makePlan(width, height) {
  const { column, taken } = findColumns(), areas = filledAreas(), { left, head, gap, pad } = MAP;
  const columns = 1 + Math.max(...Object.values(column));
  const closedHeight = folders => Math.max(MAP.closedArea - 2 * pad, folders.length * MAP.closedRow + 8);
  const openRows = areas.reduce((sum, [area, folders]) => sum + (closed.has(area) ? 0 : folders.length), 0);
  const used = areas.reduce((sum, [area, folders]) => sum + 2 * pad + (closed.has(area) ? closedHeight(folders) : head), gap * (areas.length - 1));
  const rowH = clamp((height - used) / Math.max(1, openRows), ...MAP.row), columnW = clamp((width - left - 6) / columns, ...MAP.column);
  const isTight = rowH < 76 || columnW < 136, stops = {}, bands = [];
  let y = 0;
  for (const [area, folders] of areas) {
    const isClosed = closed.has(area), inner = isClosed ? closedHeight(folders) : folders.length * rowH, top = y, first = top + pad + (isClosed ? 0 : head);
    const rows = folders.map((folder, i) => {
      const h = isClosed ? MAP.closedRow : rowH, rowTop = first + (isClosed ? (inner - folders.length * h) / 2 : 0) + i * h;
      const line = rowTop + (isClosed ? h / 2 : Math.max(13, h / 2 - 15));
      for (const id of inFolder(area, folder)) stops[id] = { x: left + columnW * (column[id] + .5), y: line, column: column[id], row: area + folder, top: rowTop, isClosed };
      return { top: rowTop - top, h, line: line - rowTop };
    });
    y = first + inner + pad;
    bands.push({ area, top, h: y - top, rows, isClosed });
    y += gap;
  }
  return { bands, stops, taken, columnW, isTight, nameW: columnW - (isTight ? 13 : 26), w: left + columnW * columns, h: y - gap };
}

/* ---------- the lines ---------- */
/* Straight pieces with round corners. */
const CORNER = 12;
function roundPath(points) {
  const p = points.filter(([x, y], i) => !i || Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) > .5);
  const toward = ([x, y], [x1, y1], r) => {
    const length = Math.hypot(x1 - x, y1 - y);
    return [x + (x1 - x) / length * r, y + (y1 - y) / length * r];
  };
  return p.map((corner, i) => {
    if (!i) return `M${corner}`;
    if (i === p.length - 1) return `L${corner}`;
    const [before, after] = [p[i - 1], p[i + 1]], r = Math.min(CORNER, ...[before, after].map(([x, y]) => Math.hypot(x - corner[0], y - corner[1]) / 2));
    return `L${toward(corner, before, r)} Q${corner} ${toward(corner, after, r)}`;
  }).join(' ');
}

/* How a line gets from one stop to the other, and after which columns it turns. It never runs through a third stop. */
function findWay(link) {
  let a = plan.stops[link.a], b = plan.stops[link.b];
  if (a.column > b.column) [a, b] = [b, a];
  const isFree = row => {
    for (let n = a.column + 1; n < b.column; n++) if (plan.taken[row][n]) return false;
    return true;
  };
  const isSameRow = a.row === b.row, last = b.column - 1;
  if (a.column === b.column) return { link, a, b, turns: [a.column] };
  if (isSameRow && isFree(a.row)) return { link, a, b, turns: [] };
  if (!isSameRow && isFree(b.row)) return { link, a, b, turns: [a.column] };
  if (!isSameRow && isFree(a.row)) return { link, a, b, turns: [last] };
  return { link, a, b, turns: a.column === last ? [last] : [a.column, last] };
}

/* A line only turns between two columns, because no name stands there. From one stop, lines of the same colour are one line that branches,
   and a line of another colour runs next to it. */
function findRoads() {
  const ways = LINKS.map(findWay), nameOf = ({ a, b }) => a + areaColour(b), lanes = {};
  for (const { link, b, turns } of ways) {
    if (link.kind !== 'main') continue;
    for (const column of turns) {
      const lane = lanes[column] ||= {}, name = nameOf(link);
      lane[name] = Math.max(lane[name] || 0, b.y);
    }
  }
  /* The line that goes down the most is at the left, so they don't cross. */
  for (const column in lanes) lanes[column] = Object.entries(lanes[column]).sort((p, q) => q[1] - p[1]).map(([name]) => name);

  return ways.map(({ link, a, b, turns }) => {
    const isMain = link.kind === 'main', step = plan.isTight ? 5.5 : 7;
    const x = turns.map(column => {
      const lane = lanes[column] || [], middle = MAP.left + plan.columnW * (column + 1);
      if (isMain) return middle + (lane.indexOf(nameOf(link)) - (lane.length - 1) / 2) * step;
      return middle + (lane.length && (lane.length / 2 + (plan.isTight ? .05 : .4)) * step);
    });
    const isBeside = isMain && turns.length && areaColour(link.a) !== areaColour(link.b), startY = a.y + (isBeside ? Math.sign(b.y - a.y) * 6 : 0);
    const between = x.length === 2 ? [[x[0], startY], [x[0], b.top - 1], [x[1], b.top - 1], [x[1], b.y]] : x.length ? [[x[0], startY], [x[0], b.y]] : [];
    return { ...link, d: roundPath([[a.x, startY], ...between, [b.x, b.y]]) };
  });
}

/* ---------- on the page ---------- */
let roads = [];
const roadPath = ({ a, b, d }) => `<path d="${d}" data-a="${a}" data-b="${b}" stroke="${areaColour(b)}"/>`;

function drawMap() {
  const bands = filledAreas().map(([area, folders]) => `<div class="band" data-band="${area}" style="--c:${AREAS[area].colour}">`
    + `<button class="area" data-area="${area}">${AREAS[area].name}</button>`
    + folders.map(folder => `<div class="strip"><span>${folder}</span></div>`).join('') + '</div>');
  const stops = Object.keys(BOOKLETS).map(id => `<button class="stop" data-id="${id}" style="--c:${areaColour(id)}"><i></i><span>${BOOKLETS[id].name}</span></button>`);
  $('shelf').innerHTML = `<div class="map">${bands.join('')}<svg aria-hidden="true"><g id="lines"></g><g id="near"></g></svg>${stops.join('')}</div>`;
  layMap();
}

/* Puts everything in its place. Called again when the window changes, or when an area opens or closes. */
function layMap() {
  const shelf = $('shelf'), map = shelf.firstElementChild, svg = map.querySelector('svg');
  const width = shelf.clientWidth - 2, height = shelf.clientHeight - 4;
  plan = makePlan(width, height);
  map.classList.toggle('tight', plan.isTight);
  map.style.cssText = `width:${Math.max(plan.w, width)}px;height:${plan.h}px;margin-top:${Math.max(0, (height - plan.h) / 2)}px`;
  for (const { area, top, h, rows, isClosed } of plan.bands) {
    const band = map.querySelector(`[data-band=${area}]`), name = band.firstElementChild;
    band.classList.toggle('closed', isClosed);
    band.style.top = top + 'px';
    band.style.height = h + 'px';
    name.setAttribute('aria-expanded', !isClosed);
    name.title = isClosed ? 'Click to open' : 'Click to close';
    band.querySelectorAll('.strip').forEach((strip, i) => {
      strip.style.cssText = `top:${rows[i].top}px;height:${rows[i].h - (isClosed ? 0 : 4)}px`;
      strip.firstElementChild.style.top = rows[i].line + 'px';
    });
  }
  for (const stop of map.querySelectorAll('.stop')) {
    const { x, y, isClosed } = plan.stops[stop.dataset.id];
    stop.style.width = plan.nameW + 'px';
    stop.style.transform = `translate(${x - plan.nameW / 2}px,${y - 13}px)`;
    stop.classList.toggle('small', isClosed);
  }
  svg.setAttribute('width', plan.w);
  svg.setAttribute('height', plan.h);
  roads = findRoads();
  $('lines').innerHTML = roads.filter(({ kind }) => kind === 'main').map(roadPath).join('');
  paintMap();
}

/* The lines of the booklet you look at get strong. Its other connections only show now. */
function paintMap() {
  const id = seen(), isFinding = !!sought();
  for (const line of $('lines').children) {
    const isMine = line.dataset.a === id || line.dataset.b === id;
    line.classList.toggle('strong', !isFinding && isMine);
    line.classList.toggle('pale', isFinding || !!id && !isMine);
  }
  $('near').innerHTML = isFinding ? '' : roads.filter(({ kind, a, b }) => kind !== 'main' && (a === id || b === id)).map(roadPath).join('');
}
