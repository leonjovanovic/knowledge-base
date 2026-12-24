# Brief: what Leon wants (updated 24 Dec 2026)

A personal place to keep the ML knowledge Leon has learned. Storage only: no quiz, no streak.
We work in small steps: Claude shows a draft, Leon reacts, and this file keeps what we learned.

**Don't overfit on Leon's words.** He thinks out loud and wants a second opinion. For every idea he brings, give one sentence with what Claude would do and why, also when it is something different.

## The idea

- **A topic is one tree of steps.** You choose a part and a depth. Depth 1 plays only the steps right below that part. Every extra depth replaces a step by the steps inside it, still in the same view.
- The steps are always read from the tree, never written by hand for one depth.
- It has to work for someone who knows nothing (low depth) and for Leon, who wants the full data flow (high depth).
- **Every story follows the data from input to output.** This is true on every level: the whole model, one floor, one attention head, one multiplication.
- **Going deeper opens the part in its place.** The things on screen stay on screen while the part opens around them.
- **You always know where you are.** This is the job of the timeline (below). Four other tries lost: columns of plain boxes, a small picture, a floor plan, and only stepping back.
- **The timeline (Leon's idea, chosen).** It shows what came before, where you are and what comes next, so nobody has to remember it.
  - It runs from bottom to top, like the picture. The first step is always at the bottom of the bar and the last one at the top. The rows share the height, so it stretches with the number of steps.
  - Only the current part is unfolded. The line grows from this dot to the next one while a step plays.
  - On a small screen only the dots stay, and the names open on tap.
  - Every level deeper has its own shade, closer to the colour of the slabs. The bands go from edge to edge, so no other colour shows between them.
  - Encoder and decoder are the two outer groups. The encoder is below, because it runs first.
  - "See the whole" steps back to the full picture, because a timeline shows order but not shape.
- **Main job: bring it back fast.** Leon opens a topic he already learned and gets the mental picture back in about 2 minutes.
- **The map goes as deep as Leon has learned.** No fixed bottom layer.

## How to draw knowledge

- **Never text in boxes.** Understand the idea first, then draw how it works. This is Leon's biggest complaint about pages made by LLMs.
- Leon remembers diagrams and pictures of architectures (for example the encoder and decoder blocks).
- Formulas are hard to remember, because the symbols look alike. Show a formula as shapes, with the same colours as the picture.
- What failed before: losing the big picture, unclear connections, too much text or scrolling, everything looking the same.
- **One set of objects on all levels.** In draft 1 every level had its own kind of picture, and it felt like different sources. Now a vector is always the same tile.
- All levels need the same quality. Better a narrow path that is finished than a wide one with weak spots.
- **Controls use the colours of the look.** One strong tone for "you are here" and the main button (green in Atlas, violet in Blocks). Orange belongs to the word "cat" and is never used for controls. White slabs on the colour of the look, like in the picture.
- Animations must be smooth and show where things go. They carry the explanation, they are not decoration.
- To choose a look, small samples are enough.
- With enough space, a line goes from the note to the thing it explains. On a small screen the line would run over the picture, so the same dot stands on the picture and next to the title.
- **Every part says three things first: its goal, what goes in, and what comes out.** Goal is one sentence. In and Out have the same two signs in the note and on the picture. How it works comes after that. This holds for parts and for their steps, on every level.
- When one thing is used for two jobs (the encoder's vector becomes a key and a value), show the two ways one after the other, with the matrices visible.
- One sentence per step is too little. Each step has a note that points at the thing it explains: 2 to 4 simple sentences, the formula, what flows (for example 7 × 512) and how many weights. The reason behind it opens on tap, and inside it there can be an "Even deeper" layer. Only add that where there really is something more to say.
- Complex things are welcome, as long as the data flow and the picture carry them. Don't oversimplify.

## Picture language

- A vector is a column of cells. Its colour says whose meaning it carries, so "it" is grey until it takes from "cat".
- A line is information moving. Its thickness is the share.
- Query and key are puzzle pieces. A good fit gives a high score. The value is a coloured tile, because it carries the content.
- **Data has colour, learned weights are a grey grid** with a frame, a name and a size. The note uses the same grey grid as a sign. One level deeper the grid shows its numbers.
- A × or + on the line of the data shows the operation. The weights stand next to it.
- **Text and picture use the same letters.** X = vectors that come in, T = table, P = positions, Q K V, S = scores, A = shares, Z = one head, C = all heads, H = detectors, E = result of the encoder. A letter never means two things. If a letter is in the formula, it is on the picture.
- **Every block has its size,** and in a formula the size stands under each letter. Only the part you are in gets names and sizes, otherwise it is too much text.
- **Data always moves from bottom to top.** If it is used twice, its lines split, and you can follow both.
- V, K, Q stand from left to right, as in the picture of the paper.
- Say once how many real numbers a cell stands for (6 cells = 512, 4 cells = 64).
- Input is at the bottom, output is at the top, and every word keeps its column.
- The towers stand side by side, as in the paper. The encoder's 7 vectors are 7 coloured lines, like on a metro map, that go into every decoder floor.
- A Serbian word has the colour of the English word with the same meaning.
- A part that works exactly like an earlier one is a single step, and its note says so.

## Decisions

- It is one web app that you install from Chrome, on the phone and on the computer: own icon, own window, works offline. Chrome on both, so there is only one browser to get right.
- It lives on GitHub Pages: https://leonjovanovic.github.io/knowledge-base/. The project is public, because the free plan needs that. No private data in it.
- An update is a push. GitHub builds the app, and the app takes the new version when you open it, but never in the middle of a lesson.
- Rejected: Expo like the other three apps, because wide diagrams need space and new visuals would need a new APK. If the phone still feels clunky, the same pages go inside an Android app.
- Two looks: Atlas and Blocks. Chalkboard is dropped.
- A skill adds topics. It is interactive, because every topic is a bit different.
- A topic can export what Leon knows so far as text for an AI. He uses it to learn more, and then the skill widens a part or adds a deeper layer.
- Order: Transformer, then how LLMs are trained, then we decide. Later candidates: reinforcement learning, agents and ML systems.
- Pictures are redrawn in our own style, so colours always mean the same thing. The Illustrated Transformer is CC BY-NC-SA 4.0: if we ever reuse one of its pictures, it needs credit and the same licence.

## Not decided yet

- The content format, and how topics connect to each other.
- The code inside `app/js` is still draft code. It gets cleaned when the shared part is separated from the Transformer.

## The app

- `app/` is the app itself: plain files, no packages. `app/js/install.js` and `app/sw.js` keep it on the device and update it. `app/app.css` holds what makes it feel like an app.
- `scripts/build.mjs` copies it to `dist/` and fills in the version and the list of files. GitHub runs it after every push (`.github/workflows/pages.yml`).
- `drafts/` stays on the Mac and doesn't go to GitHub.

## Order of work

1. The Transformer in the app, tested by Leon on the phone. (now)
2. Separate the shared part (timeline, notes, zoom, weights) from the Transformer. Today only about a fifth of the code is shared.
3. Write the skill from that and from the rules in this file.
4. Use it for "how LLMs are trained", then fix what was missing.

## How a new topic goes

1. Leon gives the chat about the topic, what he knows and what he will learn.
2. Claude sends a short plan in words: the main picture, the steps and one example.
3. Claude draws only the overview and the hardest step. In the Transformer, the hardest part (from encoder to decoder) was found after the whole decoder was built. That was too late.
4. After Leon's reaction, Claude builds the rest and checks it against the rules in this file before Leon sees it.

- Parts that Leon hasn't learned yet can be pale dots on the timeline.
- Not every rule fits every topic. Training is a loop where gradients go back, so "always from bottom to top" won't work there.

## Drafts

| Draft | What it tests | Leon's verdict |
| --- | --- | --- |
| `drafts/01-transformer-map` | Zooming from the whole Transformer down to one multiplication | Good for a draft, liked most levels. Levels don't connect, some are underdeveloped. Wants a lesson that follows the data |
| `drafts/02-transformer-lesson` | A lesson with 4 connected levels, and 3 looks: Atlas, Chalkboard, Blocks | Visually good, likes Atlas and Blocks. Too simple, parts missing, too little text. Wants to choose the depth without leaving the view |
| `drafts/03-transformer-encoder` | The full encoder as one tree: part + depth (5 to 32 steps), notes, map | Very close to what he had in mind. The map is not intuitive |
| Same draft, three maps | Small picture (the whole encoder, small), Floor plan (named rooms inside rooms), Step back (the big picture zooms out and in) | Likes a mix of the three, but not ready to commit. Likes that the floor plan shows the previous steps. Asked for a vertical timeline |
| Same draft, timeline added | One line on the left from input to output. Only the part you are in unfolds. It replaces the progress bar at the bottom, and one button does the step back | Chosen. The black, orange and grey didn't fit the picture, and it has to fill the whole bar |
| Same draft, timeline redone | Colours of the look, always fills the bar, the other maps are gone | Colours are good. Inner groups showed bits of other greens and had the same shade as outer ones. The line from the note runs over the picture on a small screen |
| `drafts/04-transformer` | Encoder and decoder side by side, 2 to 54 steps, one timeline for both. Every level has its own shade. On a small screen a dot replaces the line | The way from encoder to decoder is unclear: where does the key come from? Wants goal, input and output for every part, and a home button |
| Same draft, second round | Goal, In and Out in every note and on the picture. The encoder's vector becomes a key and a value in slow steps. Home button | Grey bars were unclear: weights or results? No sizes. Letters in the text (E) were not on the picture. Data went up and down from the middle |
| Same draft, third round | Weights are a grey grid with name and size. Every letter of a formula is on the picture. X and E split and go up through × to V, K and Q. One number is made for the key and the value too. The full 7 × 7 scores | "Looks nice." Goes into the app |

## Transformer: what is covered

Checked against the paper "Attention Is All You Need" (arXiv 1706.03762).

- **Encoder, done in draft 3:** tokenizer, embedding, scaling by √512, positions, dropout, 8 heads (query, key, value, scores, softmax, mixing the values, joining matrix), residual, layer normalisation, feed-forward, floors 2 to 6, output to the decoder.
- **Decoder, done in draft 4:** start token and shifted input, the shared embedding table, positions, masked attention (with the mask as a table), attention to the encoder, three times add and normalise, feed-forward, floors 2 to 6, scores for all 37,000 tokens, softmax, greedy choice, beam search, writing the word and starting again until [end]. In the deeper notes: teacher forcing, sampling and temperature, length penalty, KV cache, BERT and GPT.
- Example: “The cat slept because it was tired” → “Mačka je spavala jer je bila umorna”. The ending of “umorna” shows why the decoder has to remember “Mačka”.
- **Left for the training topic:** loss, label smoothing, learning rate schedule.
