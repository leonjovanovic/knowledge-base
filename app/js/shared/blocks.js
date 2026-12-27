/* How open every block is, and where it stands. A block that opens grows in its place, and everything above it moves up. */

/* O[id] is how open a part is, from 0 to 1. The player changes it. */
const O = {};
const o = id => O[id] || 0;

/* R[id] is where a block stands: b = its bottom, h = its height. The topic fills it in place(), for every picture again. */
let R = {};
const part = (id, share) => R[id].b + R[id].h * share;
const mid = id => part(id, .5);

/* The height of a row in a block. rows = the place of each row as a share of the height. While the block is closed, all rows lie in its middle. */
const rowIn = (id, rows, row) => mix(mid(id), part(id, rows[row]), smooth(o(id)));

/* Finished rows stay, but pale. So a block is never empty, and you still see where something came from. */
const PALE = .45;
