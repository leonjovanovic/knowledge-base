/* 29 invented booklets, to see how the home screen looks when it is full. Only the Transformer is real. With #ten in the address there are only 10.
   They come from the draft in which Leon chose the map. */
const AREAS = {
  basics: { name: 'Basics', colour: '#8b95a1', folders: ['Words', 'Learning'] },
  llm: { name: 'LLMs', colour: 'var(--go)', folders: ['The model', 'How it learns', 'Running it'] },
  image: { name: 'Images', colour: '#f0862a', folders: ['Seeing', 'Making'] },
  build: { name: 'Building with LLMs', colour: '#3b82dd', folders: ['Finding facts', 'Acting', 'Checking'] },
};
const book = (area, folder, name, line, from, parts, more = {}) =>
  ({ page: 'example.html', area, folder, name, line, from, near: [], parts: Object.fromEntries(parts.map(part => [part, ''])), ...more });
const BOOKLETS = {
  words: book('basics', 'Words', 'Word vectors', 'Every word becomes a list of numbers. Similar words get similar lists.', [], ['Embedding'], { big: 1 }),
  net: book('basics', 'Learning', 'How a network learns', 'Look at the error, and move every weight a little.', [], ['Loss', 'Gradients'], { big: 1 }),
  rnn: book('basics', 'Words', 'Recurrent networks', 'Reads one word after the other and keeps a memory.', [['words', 'It reads the word vectors one after the other.']], ['Embedding', 'Memory'], { big: 1 }),
  optim: book('basics', 'Learning', 'Optimisers', 'Different ways to take the next step.', [['net', 'They decide how big each step is.']], ['Gradients'], { big: 1 }),
  tf: book('llm', 'The model', 'Transformer', 'The model from the paper of 2017. It translates a sentence.', [['rnn', 'The Transformer reads all words at once, not one after the other.']], ['Tokenizer', 'Embedding', 'Position', 'Attention', 'Feed-forward', 'Choosing a word'], { page: 'transformer.html' }),
  gpt: book('llm', 'The model', 'GPT', 'Only one tower. It writes the next word, again and again.', [['tf', 'GPT is only the right tower, without the link to the left one.']], ['Embedding', 'Position', 'Attention', 'Choosing a word']),
  better: book('llm', 'The model', 'Improvements over the years', 'The same tower as GPT, and what people changed in it since then.', [['gpt', 'The same tower with newer parts, for example RoPE.']], ['Position', 'Attention', 'Feed-forward', 'Normalisation'], { near: [['tf', 'RoPE does the job of the waves in the Transformer.']] }),
  moe: book('llm', 'The model', 'Mixture of experts', 'Many experts in each floor, and only a few work for one word.', [['better', 'One of the improvements, told in full.']], ['Feed-forward'], { big: 1 }),
  training: book('llm', 'How it learns', 'How LLMs are trained', 'From random numbers to a model that answers you.', [['gpt', 'Training finds the numbers inside GPT.']], ['Loss', 'Gradients', 'Rewards'], { near: [['net', 'The same small step, repeated on a huge amount of text.']] }),
  rewards: book('llm', 'How it learns', 'Learning from rewards', 'Good answers get points, and the model learns from them.', [['training', 'The last part of the training, told in full.']], ['Rewards', 'Loss']),
  lora: book('llm', 'How it learns', 'LoRA', 'Train a small addition, and leave the big weights alone.', [['training', 'Trains on, but only a small addition.']], ['Gradients'], { big: 1 }),
  sample: book('llm', 'Running it', 'How the next word is picked', 'The best one, or a bit of luck.', [['gpt', 'GPT gives the chances, and this picks one word.']], ['Choosing a word'], { big: 1 }),
  cache: book('llm', 'Running it', 'KV cache', 'Keep the keys and values, so nothing is calculated twice.', [['sample', 'Every new word needs the old keys and values again.']], ['Attention', 'Memory'], { big: 1 }),
  quant: book('llm', 'Running it', 'Quantisation', 'The same weights with fewer bits.', [['cache', 'Both save memory while the model runs.']], ['Memory'], { big: 1 }),
  cnn: book('image', 'Seeing', 'Convolutional networks', 'Small filters move over the picture.', [['net', 'The same way to learn, with filters as weights.']], ['Filters'], { big: 1 }),
  detect: book('image', 'Seeing', 'Finding objects', 'What is in the picture, and where.', [['cnn', 'Uses the filters to find things.']], ['Filters', 'Position'], { big: 1 }),
  vit: book('image', 'Seeing', 'Vision transformer', 'A picture is cut into pieces, and the pieces are read like words.', [['tf', 'The left tower again, but it reads pieces of a picture.']], ['Embedding', 'Position', 'Attention'], { near: [['cnn', 'Two ways to do the same job.']] }),
  clip: book('image', 'Seeing', 'CLIP', 'A picture and its sentence get similar numbers.', [['vit', 'One of its two halves is a vision transformer.']], ['Embedding', 'Loss'], { big: 1, near: [['words', 'The same idea, but for words and pictures together.']] }),
  mixed: book('image', 'Seeing', 'Pictures and words', 'One model that reads both at the same time.', [['clip', 'Its eyes often come from CLIP.'], ['vit', 'The part that sees is a vision transformer.']], ['Embedding', 'Attention'], { near: [['gpt', 'The part that writes the answer works like GPT.']] }),
  diffusion: book('image', 'Making', 'Diffusion', 'Start with noise and clean it, step by step.', [['cnn', 'The first ones cleaned the picture with a convolutional network.']], ['Loss'], { big: 1 }),
  t2i: book('image', 'Making', 'Text to image', 'A sentence says what the picture should show.', [['diffusion', 'Diffusion, but a sentence leads the way.']], ['Attention', 'Embedding'], { big: 1, near: [['clip', 'CLIP can read the sentence for it.']] }),
  video: book('image', 'Making', 'Video', 'Many pictures that fit together.', [['t2i', 'The same, with time added.']], ['Attention', 'Position'], { big: 1 }),
  rag: book('build', 'Finding facts', 'RAG', 'The model looks into your documents before it answers.', [['gpt', 'RAG puts your documents in front of the question.']], ['Embedding', 'Search'], { near: [['words', 'Whole texts become vectors here, not only words.']] }),
  graph: book('build', 'Finding facts', 'Knowledge graphs', 'Facts as points and lines, so a model can follow them.', [['rag', 'Follows lines between facts, where RAG looks for similar text.']], ['Search']),
  rerank: book('build', 'Finding facts', 'Better search', 'A second model sorts what was found.', [['rag', 'Makes the search part of RAG better.']], ['Search', 'Attention'], { big: 1 }),
  tools: book('build', 'Acting', 'Tools', 'The model writes a request, and a program does it.', [['gpt', 'A request is just text that GPT writes.']], ['Tools'], { big: 1 }),
  agents: book('build', 'Acting', 'Agents', 'The model uses tools, looks at the result, and goes on.', [['tools', 'An agent uses tools again and again.'], ['gpt', 'GPT in a loop, with tools.']], ['Tools', 'Search', 'Memory'], { near: [['rewards', 'Agents get better at tools with rewards.'], ['rag', 'Searching your documents can be one of the tools.']] }),
  many: book('build', 'Acting', 'Many agents', 'Several agents share the work.', [['agents', 'The same loop, but several at once.']], ['Tools', 'Memory'], { big: 1 }),
  evals: book('build', 'Checking', 'Testing LLM apps', 'How do you know that the answers are good?', [['rag', 'Checks if the answer is really in the documents.']], ['Test questions'], { big: 1, near: [['rewards', 'Both need a way to score an answer.']] }) };
if (location.hash === '#ten') for (const id in BOOKLETS) if (BOOKLETS[id].big) delete BOOKLETS[id];
