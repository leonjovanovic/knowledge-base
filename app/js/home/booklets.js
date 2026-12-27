/* All booklets, and the areas and folders they are in. This is the only file that changes when a booklet is added:
   the map finds the place of a booklet by itself.

   An area has a name, a colour, and its folders from top to bottom. A folder only shows when a booklet is in it.
   Colours for the next areas: orange #f0862a, blue #3b82dd, grey #8b95a1.

   A booklet has:
   its key = the id of the first step of its tree, for example tf. The lesson remembers under this id where you stopped,
   page = its own page, area and folder = where it is, name, line = one sentence about it,
   from = the booklets that come before it, each with one full sentence that says why. Only the first one gets a line on the map,
   near = booklets that are close, but don't come before it. Also with a sentence,
   parts = what is in it: { name: id of the step }. The same thing has the same name in every booklet, because that is how the note finds the others,
   words = more words that Find should know. */
const AREAS = {
  llm: { name: 'LLMs', colour: 'var(--go)', folders: ['The model', 'How it learns', 'Running it'] },
};

const BOOKLETS = {
  tf: {
    page: 'transformer.html',
    area: 'llm',
    folder: 'The model',
    name: 'Transformer',
    line: 'The model from the paper of 2017. It translates a sentence.',
    from: [],
    near: [],
    parts: { Tokenizer: 'tok', Embedding: 'emb', Position: 'pos', Attention: 'att', 'Feed-forward': 'ffn', 'Choosing a word': 'pick' },
    words: 'encoder decoder query key value softmax residual normalisation mask cross-attention dropout beam search one-hot BPE',
  },
};
