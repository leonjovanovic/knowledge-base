/* The smallest topic there is: a thermostat, 3 steps in a loop. It is only for topic.py, and never in the app.
   If it runs, nothing in app/js/shared needs the Transformer. It also shows what a topic has to bring. What each entry means is explained in shared/lesson.js. */
const COLD = 17, WANTED = 21, WARM = 19;
setColours(['#3b82dd', '#f0862a'].map(rgb), [1, 1]);
/* A temperature has a mix of cold and warm. */
const warmth = degrees => { const share = clamp((degrees - 15) / 8); return [1 - share, share]; };

/* Every block is an area of its own, so the three can stand in a ring. */
const block = dx => ({ dx, left: -340, wide: 640, first: -60, last: 180 });
const AREAS = { measure: block(0), compare: block(400), heat: block(800) };
const GROUND = area = AREAS.measure;
const CLOSED = 150, OPEN = 520, ABOVE = 260;
function place() {
  const high = mix(CLOSED, OPEN, smooth(o('compare')));
  R = { measure: { b: 0, h: CLOSED }, heat: { b: 0, h: CLOSED }, compare: { b: ABOVE, h: high } };
}
const COMPARE_ROWS = { Now: .2, Difference: .52, Switch: .84 };
const compareRow = row => rowIn('compare', COMPARE_ROWS, row);
const ring = () => [
  { from: 'measure', points: [[0, CLOSED], [0, mid('compare')], [60, mid('compare')]] },
  { from: 'compare', points: [[700, mid('compare')], [800, mid('compare')], [800, CLOSED]] },
  { from: 'heat', points: [[800, 0], [800, -70], [0, -70], [0, 0]] },
];

const seen = y => () => [area.last, y(), y()];
plantTree({ id: 'thermostat', name: 'Thermostat', kids: [
  { id: 'measure', name: 'Measure', ms: 1500, say: 'The thermometer reads how warm the room is.', w: 'none', run: t => ({ measure: t }), at: seen(() => mid('measure')) },
  { id: 'compare', name: 'Compare', ms: 2500, say: 'The thermostat compares the temperature with the one you want.', w: 'none', f: `${sz('wanted', '21°')}${op_('−')}${sz('now', '17°')}`, op: 'Subtraction',
    run: t => ({ compare: 2 * t }), at: goes(() => [area.last, compareRow('Now')], () => [area.last, compareRow('Switch')]), kids: [
      { id: 'compare.minus', name: 'Subtract', ms: 1500, say: 'The difference says how much is missing.', w: 'none', run: t => ({ compare: t }), at: seen(() => compareRow('Difference')) },
      { id: 'compare.switch', name: 'Switch on or off', short: 'Switch', ms: 1500, say: 'When something is missing, the heater goes on.', w: '1, the limit', run: t => ({ compare: 1 + t }), at: seen(() => compareRow('Switch')) }] },
  { id: 'heat', name: 'Heat', ms: 2500, say: 'The heater warms the room, and then everything starts again.', w: 'none', run: t => ({ heat: t }), at: seen(() => mid('heat')) }] });

/* Three rows: what comes in, the difference, and the decision. p from 0 to 1 makes the first result, from 1 to 2 the second one. */
function drawCompare(p) {
  const w = win(p), open = smooth(o('compare')), [low, middle, high] = Object.keys(COMPARE_ROWS).map(compareRow);
  withA(open, () => {
    rowBand('Now', low, 104);
    rowBand('Difference', middle, 104, w(.5, .8));
    rowBand('Switch', high, 60, w(1.5, 1.8));
    rowLabel('Now', `${COLD}°`, low);
    rowLabel('Difference', `${WANTED - COLD}°`, middle, w(.5, .8));
    rowLabel('Switch', 'on', high, w(1.5, 1.8));
    rowLine(60, low + 44, middle - 44, rgb(P.mute), { a: w(.1, .5) });
    rowLine(60, middle + 44, high - 26, rgb(P.mute), { a: w(1.1, 1.5) });
    weights(-10, (middle + high) / 2, 40, 40, { rows: 1, cols: 1, a: w(1, 1.2) });
    sign(60, (middle + high) / 2, '×', w(1, 1.2));
  });
  tile(60, low, warmth(COLD), { a: mix(1 - w(.9, 1), 1, open) });
  tile(60, middle, warmth(WANTED - COLD + 15), { a: w(.6, 1) * mix(1 - w(1.6, 1.9), 1, open) });
  withA(w(1.5, 1.9), () => dot(X(60), Y(high), 12, css(ownColour(1))));
}
const PLAYS = {
  measure: t => tile(60, mid('measure'), warmth(COLD), { a: win(t)(.2, .6) }),
  compare: drawCompare,
  heat: t => tile(60, mid('heat'), warmth(mix(COLD, WARM, smooth(t)))),
};
function drawThermostat(step, moment) {
  inArea(GROUND, () => ring().forEach(({ from, points }) => {
    const isNow = chain(step)[1].id === from;
    rail(points, rgb(P.go), 7, isNow ? line01(played, .5, 1) : done(from) ? 1 : 0);
  }));
  for (const id in AREAS) inArea(AREAS[id], () => {
    plate(X(area.left), Y(R[id].b + R[id].h), area.wide * cam.k, R[id].h * cam.k);
    blockLabel(id, BY[id].name, id === 'compare' && o(id) > .5 ? R[id].b + R[id].h - 30 / cam.k : mid(id), 1);
    if (moment[id] != null) PLAYS[id](moment[id]);
    else if (done(id)) withA(PALE, () => PLAYS[id](2));
  });
}

const inAndOut = (goal, from, to) => ({ goal, in: [from], out: [to] });
startLesson({
  about: {
    measure: inAndOut('Know how warm it is.', ['the room', 'air'], ['the temperature', '17°']),
    compare: inAndOut('Find out if the room is too cold.', ['the temperature', '17°'], ['on or off', '1 signal']),
    'compare.minus': inAndOut('See how much is missing.', ['the temperature', '17°'], ['the difference', '4°']),
    'compare.switch': inAndOut('Decide.', ['the difference', '4°'], ['on or off', '1 signal']),
    heat: inAndOut('Make the room warmer.', ['on or off', '1 signal'], ['a warmer room', '19°']),
  },
  letters: {},
  signs: { measure: { '#measure': ['Out', '17°'] }, compare: { Now: 'In', Switch: 'Out', '@compare': ['In', '17°'] }, 'compare.minus': { Now: 'In', Difference: 'Out' }, 'compare.switch': { Difference: 'In', Switch: 'Out' }, heat: { '#heat': ['Out', '19°'] } },
  questions: { measure: ['often', 'inside'], heat: ['often'] },
  answers: { often: { show: 'days', q: 'How often does it measure?', a: 'It measures again and again, also when the heater is off.' }, inside: { star: 1, q: 'Where it hangs matters', a: 'Next to a window it would measure the wrong thing.' } },
  drawings: { days: () => ({ rows: [{ name: 'Per hour', size: 'made up', draw: (x, y, w) => barChart(x, y, w, [['night', .3, 0, '3'], ['day', .9, 1, '9']]) }] }) },
  place, draw: drawThermostat,
  areaOf: step => AREAS[chain(step)[1].id],
  overviewDepth: 1, showsWhole: isOverview,
  whole: () => inArea(GROUND, () => shot([-380, 1140, -110, ABOVE + R.compare.h + 40])),
  camera: (step, t, isOverview) => isOverview ? TOPIC.whole() : VIEW.zone(chain(step)[1].id),
  blockOf: step => chain(step)[1].id,
  stepAt(x, y) {
    const id = Object.keys(AREAS).find(name => Math.abs(x - AREAS[name].dx + 20) < 320 && y >= R[name].b && y <= R[name].b + R[name].h);
    return BY[id];
  },
});
