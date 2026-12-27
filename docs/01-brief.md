# Brief: what Leon wants (updated 27 Dec 2026)

A personal place to keep the ML knowledge Leon has learned. Storage only: no quiz, no streak.
We work in small steps: Claude shows a draft, Leon reacts, and this file keeps what we learned.

**Don't overfit on Leon's words.** He thinks out loud and wants a second opinion. For every idea he brings, give one sentence with what Claude would do and why, also when it is something different.

## Start here in a new chat

**Where we are.** The Transformer (encoder and decoder, depth 1 to 6, up to 58 steps) is an installable app, live and in use since 24 Dec. On the Mac Leon finds it good. On the phone it failed: see "The phone". Steps 2 and 3 in "Order of work" are done: Leon said yes to the polished Mac version, and the shared part is separated from the Transformer (27 Dec). **Next is step 4, the skill.** Nothing of it is started. First say in a few short lines how you would build it, and start after his yes.

**Read `docs/02-ideas.md` too.** It is the ideas book: how we showed something as a picture, why, what we hid, and what failed. Leon wants it to grow with every topic, so that nobody invents the wheel again.

**How to work with Leon**

- **Think first, build later.** When he brings a problem, first say what you understood and what you would do, in a few short lines. Build after his yes. He called the first chat "too rash".
- For every point he makes: one sentence with what you would do and why. Disagree when you see it differently.
- Short, plain English. One idea at a time. He often dictates, so read for what he means. When he sends a screenshot, it is about that picture, but check where else the same problem exists.
- For anything visual: 2 or 3 drafts as pictures at the real size, then he chooses. Few questions at a time.
- During long work, send a short message now and then with the % done and one sentence.
- He commits and pushes himself. Never ask for a token or a password.
- Don't promise that something works on a device that nobody tried.

**Private files** are in `sources/`. Git ignores this folder, because the project is public. Never copy text from it into a file that goes to GitHub.

- `sources/llm-training-chat.md`: Leon's chat about how LLMs are trained, for step 5. It starts with where it stopped and where he got stuck.
- `sources/phone-screenshot.jpg`: how the app looks on his phone now, for step 6.

**What went wrong in the first chat**

- The whole decoder was built before its hardest step was clear. Draw the hardest step first.
- Claude looked at the pictures only in a window of 1440 × 820. Leon's window is lower (about 1440 × 755), and there the texts ran into the drawings. So always look at both.
- The checks only find errors, cut text and things outside the screen. They don't see "too much", "too empty" or "ugly". Claude looked at the phone screens and called them fine, and Leon saw at once that they weren't. So look at every picture as a person: what do I see first, what is too much, what is empty, what touches an edge? Say what is weak, before Leon has to.
- Taste is where Claude is weak. Clear rules that hold for every step are where it is strong. So: agree on a rule with Leon on one or two pictures, then use it everywhere.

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
- One sentence per step is too little. Each step has a note that points at the thing it explains: 2 to 4 simple sentences, the formula, what flows (for example 7 × 512) and how many weights. What else there is to know stands under it as questions (see below).
- Complex things are welcome, as long as the data flow and the picture carry them. Don't oversimplify.

## Names, sizes, In and Out (draft A, chosen 27 Dec)

- **One column at the left of every block** holds the names. No data is drawn there, only the lines that come from the encoder pass at the bottom.
- **One label for each row:** the sign (In or Out), the name, and below it the letter with its size. Nothing is said twice. The sign stands in the middle of the row, level with the things at the right.
- **A pale band** goes from the label to its things, only for the rows that go in and out. It holds everything that belongs to the row, also the numbers above the bars.
- **A text never runs over something else.** It needs one calm colour behind it. When there is no room, it gets a bit smaller or shorter.
- **Weights keep their name and size next to their grid,** because W^V, W^K and W^Q stand side by side.
- **3 text sizes on the screen:** 18 for a block, 14 for a row, 12 for a size. They follow the size of the window, like the picture does, but not the zoom. So what fits in one window fits in all of them.
- **Data stops inside a block,** never between two. Finished rows stay, but pale, so a block is never empty.
- **The camera stays, and the thing opens in its place.** To show one word, the grid of the weights grows and the other ways fade. Before, the camera zoomed in and the rest was cut off.
- **The line from the note runs level and ends on a thing.** It follows that thing, and the note doesn't move while a step plays.
- A closed block says under its name what goes in or comes out.
- **Only one place for each sign.** In stands at the row the step reads from, Out at the row it makes. When a new step starts, the line from the note ends at In first and then at Out.
- **No hard cuts.** When a part opens or closes, the old picture fades out before the camera moves.

## Questions instead of "Why?" (chosen 27 Dec: a mix of draft A and C)

- **The problem:** "Why?" and "Even deeper" were answers without a question. Only 6 of 49 texts said what they answered, and about half were no reason at all. The cause: a fixed box in every step, filled with anything interesting.
- **The title is the question itself.** You see the list of questions under the explanation, and click one to read it.
- **Every answer stands alone.** The first sentence makes sense without the question, and one answer explains one thing.
- **At most 4 questions and 1 note for each step.** A star marks a note: something good to know that is not a question.
- **No list just to have one.** A step without anything worth asking has no questions.
- **The picture answers when a drawing explains it better.** Then a block with the drawing opens in front of the pale picture. It has 1 or 2 rows, and 2 rows are a comparison. Otherwise the picture stays as it is.
- **Opening a question folds the explanation away,** so the note never gets long. Escape or "Back to the explanation" brings it back.
- When a part is open, you don't see its own questions any more. So the step inside where they fit best has them too.
- Numbers from the paper are drawn as points and not as bars, because the scale doesn't start at 0.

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

- It is one web app that you install from Chrome: own icon, own window, works offline. Always Chrome, so there is only one browser to get right.
- It lives on GitHub Pages: https://leonjovanovic.github.io/knowledge-base/. The project is public, because the free plan needs that. No private data in it.
- An update is a push. GitHub builds the app, and the app takes the new version when you open it, but never in the middle of a lesson.
- Rejected: Expo like the other three apps, because wide diagrams need space and new visuals would need a new APK.
- Two looks: Atlas and Blocks. Chalkboard is dropped.
- A skill adds topics. It is interactive, because every topic is a bit different.
- A topic can export what Leon knows so far as text for an AI. He uses it to learn more, and then the skill widens a part or adds a deeper layer.
- Order: Transformer, then how LLMs are trained, then we decide. Later candidates: reinforcement learning, agents and ML systems.
- Pictures are redrawn in our own style, so colours always mean the same thing. The Illustrated Transformer is CC BY-NC-SA 4.0: if we ever reuse one of its pictures, it needs credit and the same licence.

## Not decided yet

- How topics connect to each other.
- How a second topic gets into the app. Two topics can't be loaded into the same page, because all scripts share one space and both would have a `place()` or a `scene()`. So each topic needs its own page, or the page loads only the topic you chose. Careful: `app/sw.js` answers every page with `index.html`. This is part of step 5.

## The app

- `app/` is the app itself: plain files, no packages. `app/js/install.js` and `app/sw.js` keep it on the device and update it. `app/app.css` holds what makes it feel like an app.
- `scripts/build.mjs` copies it to `dist/` and fills in the version and the list of files. GitHub runs it after every push (`.github/workflows/pages.yml`).
- `drafts/` and `sources/` stay on the Mac and don't go to GitHub.
- The scripts share one global space and load in the order of `app/index.html`. No build step while working: open `app/index.html`.
- **`app/js/shared` works for every topic and never mentions the Transformer.** It is clean code. `app/js/transformer` is everything about the Transformer. Its code is still dense draft code: it works, and Leon said yes to the pictures, so it was only changed where the split needed it.
- **A topic is a folder of plain scripts** that hands one object to `startLesson()`. What has to be in it stands at the top of `shared/lesson.js`, and what a step has stands at the top of `shared/tree.js`. The smallest example is `scripts/checks/topic/thermostat.js`.

| Files in `app/js/shared` | What they do |
| --- | --- |
| `page.js` | The page around the picture: buttons, timeline, note |
| `maths.js`, `looks.js` | Small helpers, the two looks, the colours of a topic and how they mix |
| `screen.js`, `blocks.js` | The camera, areas with their own coordinates, the 3 text sizes, how open a block is |
| `draw.js`, `charts.js` | The drawing tools: vectors, lines, weights, signs. The simple charts for questions |
| `tree.js` | What a step has, and the order of the steps |
| `labels.js`, `formula.js`, `note.js` | Names, sizes, In and Out. Formulas with sizes. The note and its line |
| `ask.js`, `timeline.js`, `whole.js` | The questions, the timeline, and stepping back to see the whole |
| `player.js`, `controls.js`, `lesson.js` | Moving from step to step, buttons and keys, the start |
| `testing.js`, `install.js` | For the checks. Saves the app on the device and updates it |

| Files in `app/js/transformer` | What they do |
| --- | --- |
| `data*.js` | The example sentence, its colours and its numbers |
| `world.js` | Where everything stands, and how high a part is when it is open |
| `tree.js`, `tree-decoder.js` | The steps: name, text, formula, what the camera sees, what moves |
| `about.js`, `formulas.js`, `signs.js` | Goal, In, Out, letters, formulas with sizes, and which rows carry In and Out |
| `parts.js`, `attention.js`, `decoder.js`, `making.js` | Draw the parts. `making.js`: query, key and value, with the weights that open in their place |
| `questions.js`, `answers.js` | The questions with their answers, and the drawings for them |
| `scene.js`, `topic.js` | One whole picture, and what the topic hands over |

The look of the page is in `app/style.css`. `app/transformer.css` has only the signs for Q, K and V and two special formulas.

**Checks** are in `scripts/checks` (Python with Playwright and Pillow, run in Claude's workspace on a copy of the folder):

- `sheet.py` makes pictures of chosen moments. Use it all the time and look at them.
- `walk.py` clicks through every step in four sizes. `use.py` uses the app like a person.
- `jumps.py` finds jumps between steps. `letters.py` looks for letters that are in a formula but not on the picture. `names.py` checks the names in the timeline. `touch.py` finds every text that runs over something, in several window sizes. `ask.py` opens every question and makes pictures of all drawings.
- `install.py` tests installing, offline use and updates.
- `topic.py` runs a tiny topic (a thermostat, 3 steps in a loop) on the shared part alone. Run it after every change in `shared`.
- `same.py OLD NEW` compares two copies of the project, picture by picture. Run it when a change should not be visible.

`scripts/ideas.py` makes the pictures of the ideas book from the app.

**Good to know**

- Claude's tools can't write into `.github/`. Put the file somewhere else and Leon moves it.
- Git inside this folder needs his permission to delete lock files, so give him the commands instead.
- After a push: Actions → "Update the app" has to be green, then the app updates when it opens.

## Order of work

1. The Transformer in the app. (done, 24 Dec)
2. Polish the Mac version. (done, 27 Dec)
3. Separate the shared part from the Transformer. (done, 27 Dec: 21,707 moments compared before and after, all the same)
4. Write the skill from that, from the rules in this file and from the ideas book. It reads the ideas before it draws, and adds new ones after a topic. The `recipes` folder has an example of how Leon's skills look: `skills/recipe-skill/SKILL.md`.
5. Use it for "how LLMs are trained" in a fresh chat, because that is the real test of the skill. Then fix what was missing.
6. The phone test, with a limit. See "The phone". Leon decided on 27 Dec: ignore the phone until the Mac version is finished, and then turn the finished content into a new layout.

## To polish on the Mac (done, 27 Dec)

Leon said on 25 Dec, mostly about the phone: the picture looks grainy, the font looks a bit weird, names are too close to the edges or over them. "7 ids" and In/Out are placed weirdly on the Mac too. Claude's pictures of the Mac version show the same:

- Sizes like "7 ids" and "7 × 512" hang in the gap between two blocks, so it isn't clear what they belong to.
- The In and Out signs sit on the edge of a block and can cover a tile ("Out" covers "tired" in the tokenizer).
- Names touch the content (the name "Embedding" touches its grey strip).
- Tiles stand half in the gap between two blocks (the vectors between Embedding and Position).
- Names inside the picture have many different sizes, and some are tiny (the name of table T).
- Some blocks are very big and nearly empty (Tokenizer, Embedding). Sometimes the line from the note ends in an empty place.
- **Chosen: draft A.** The rules are in "Names, sizes, In and Out".
- **Done in all steps (27 Dec):** everything above, the level line from the note, the questions, and the soft change between two parts.
- **After Leon's test:** the In and Out signs stand in the middle of their row, and no text runs over a drawing any more, because the texts follow the size of the window.
- Known: in a window lower than about 800 px, the longest notes scroll a little. In a narrow window (about 1100 px) the sign takes the place of a row's name.
- Why it looks grainy: `size()` drew at 2 times the sharpness at most (`Math.min(2, devicePixelRatio)`). A phone needs almost 3 times, so the picture gets stretched. On a Mac with zoom above 100% the same can happen. Since 27 Dec it goes up to 3.

## The phone

- **Verdict (25 Dec, Galaxy S21+, 384 × 854):** "awful". The Mac layout was squeezed into the phone. The picture gets about 40% of the height, blocks are mostly empty, and names are tiny and blurry.
- **Decision: the full lesson stays on the Mac.** The phone only has to bring the picture back fast: about depth 3 (20 steps), one tower at a time, no matrix products.
- What fits a phone: one tower, because it is tall and narrow, and 7 words next to each other. What doesn't: two towers, V, K and Q side by side, a long text under the picture.
- Ideas: the picture takes almost the whole screen and shows only the part you are in. The note is a title and one sentence, and you swipe up for the rest. Part, depth and look sit behind one button.
- **The test has a limit:** drawings of two screens (no code), at most two rounds. If Leon still wouldn't use it, the phone is dropped.
- It would help to have 2 or 3 screenshots from Leon of phone apps that show a lot but feel calm. Ask for them when the test starts.
- Rejected: a separate or native phone app. It would have the same layout problem.

## How a new topic goes

1. Leon gives the chat about the topic, what he knows and what he will learn.
2. Claude looks into the ideas book, and sends a short plan in words: the main picture, the steps, one example, and which ideas it takes from there.
3. Claude draws only the overview and the hardest step. In the Transformer, the hardest part (from encoder to decoder) was found after the whole decoder was built. That was too late.
4. After Leon's reaction, Claude builds the rest and checks it against the rules in this file before Leon sees it.
5. Claude adds to the ideas book what was new, and what failed.

- Parts that Leon hasn't learned yet can be pale dots on the timeline.
- Not every rule fits every topic. Training is a loop where gradients go back, so "always from bottom to top" won't work there. The shared part can do a loop: the thermostat has three blocks in a ring. But when blocks stand side by side, the line from the note crosses the one at the right. Solve this in the first draft.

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
| Same draft, third round | Weights are a grey grid with name and size. Every letter of a formula is on the picture. X and E split and go up through × to V, K and Q. One number is made for the key and the value too. The full 7 × 7 scores | "Looks nice." Went into the app. In the app on the phone: grainy, badly placed names, not usable |
| `drafts/05-names-and-sizes` | Pictures only: today's version and three places for names, sizes and In/Out (A all left, B In/Out right, C next to the thing), in three moments | Chose A |
| `drafts/06-questions` | Three ways to show more knowledge: A a list of questions under the text, B questions inside the text, C the picture changes. Two steps: the waves, and the decoder | A mix: the list from A in every step, and the picture from C only where a drawing explains it better. The texts make sense |

## Transformer: what is covered

Checked against the paper "Attention Is All You Need" (arXiv 1706.03762).

- **Encoder, done in draft 3:** tokenizer, embedding, scaling by √512, positions, dropout, 8 heads (query, key, value, scores, softmax, mixing the values, joining matrix), residual, layer normalisation, feed-forward, floors 2 to 6, output to the decoder.
- **Decoder, done in draft 4:** start token and shifted input, the shared embedding table, positions, masked attention (with the mask as a table), attention to the encoder, three times add and normalise, feed-forward, floors 2 to 6, scores for all 37,000 tokens, softmax, greedy choice, beam search, writing the word and starting again until [end]. In the questions: teacher forcing, sampling and temperature, length penalty, KV cache, BERT and GPT.
- Example: “The cat slept because it was tired” → “Mačka je spavala jer je bila umorna”. The ending of “umorna” shows why the decoder has to remember “Mačka”.
- **Left for the training topic:** loss, label smoothing, learning rate schedule.
