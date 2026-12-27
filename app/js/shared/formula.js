/* Formulas in the note. A formula is a row of letters with the size under each of them. The letters are the same as on the picture. */
/* A letter with its size: sz('X', '7 × 512'). */
const sz = (letter, size) => `<span class="sz"><b>${letter}</b><small>${size}</small></span>`;
/* Learned weights have a grey ground, like on the picture. B_ is for a plain name, W_ for a W with a small raised letter. */
const B_ = (name, size) => sz(`<i class="w">${name}</i>`, size);
const W_ = (letter, size) => B_(`W<sup>${letter}</sup>`, size);

const op_ = sign => `<span class="d">${sign}</span>`;
const X_ = op_('×'), DOT_ = op_('·'), EQ = op_('='), PL = op_('+');
const T_ = x => X_ + x;
const fr = (top, bottom) => `<span class="fr"><span>${top}</span><span>${bottom}</span></span>`;
const rt = x => `√<span class="rt">${x}</span>`;
