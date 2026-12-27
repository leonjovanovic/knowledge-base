/* The lesson is one tree of steps. The app never lists steps by hand: you choose a part and a depth, and the steps are read from the tree.
   A step has:
   id, name, short = a shorter name for the timeline, kids = the steps inside it, flat = it only groups its kids and gets no row of its own,
   say = the note, op and f = the operation and the formula, w = its learned weights,
   ms = how long it plays, run(t) = what the picture shows, cam(t) = where the camera looks, at(t) = what the note points to,
   opens = it is already open when you are at it, closed = its part stays closed at this step,
   fades = the old picture fades out before it, because it shows other rows. */
let TREE = null;
/* Every step by its id, and its place in the order of the story. */
const BY = {}, ORDER = {};

/* Takes over a tree. Every step learns its parent (up), its depth, and how many levels are below it (deep). */
function plantTree(tree) {
  let place = 0;
  const visit = (step, up, depth) => {
    Object.assign(step, { up, depth, deep: 0 });
    BY[step.id] = step;
    ORDER[step.id] = place++;
    for (const kid of step.kids || []) {
      visit(kid, step, depth + 1);
      step.deep = Math.max(step.deep, kid.deep + 1);
    }
  };
  visit(tree, null, 0);
  TREE = tree;
}

/* The way from the root to a step. */
const chain = step => {
  const way = [];
  for (; step; step = step.up) way.unshift(step);
  return way;
};
/* The last moment inside a step. */
const ending = step => step.kids ? ending(step.kids.at(-1)) : ORDER[step.id];
/* Is this part already behind us? */
const done = id => ORDER[now().id] > ending(BY[id]);

/* A name without its markup. */
const plain = html => html.replace(/<[^>]+>/g, '');
/* The names from outside to inside. A group like "6 floors" is left out when we are on one of its floors. */
const trail = step => chain(step).slice(1).filter((x, i, all) => !x.flat || i === all.length - 1);

/* What the note points to: first at what goes in, and then at what comes out. a and b give the two places, t0 to t1 is when it changes.
   A place is [x, y, where the line leaves the note, how visible it is]. */
const goes = (a, b, t0 = .45, t1 = .6) => t => {
  const middle = (t0 + t1) / 2, [x, y] = (t < middle ? a : b)();
  return [x, y, y, t < middle ? 1 - line01(t, t0, middle) : line01(t, middle, t1)];
};
