# Brief: what Leon wants (updated 27 Dec 2026)

A personal place to keep the ML knowledge Leon has learned. Storage only: no quiz, no streak.
We work in small steps: Claude shows a draft, Leon reacts, and we write down what we learned.

| File | What is in it |
| --- | --- |
| `docs/01-brief.md` (this one) | Where we are, how to work with Leon, what was decided, what comes next |
| `docs/02-ideas.md` | The ideas book: how we showed something as a picture, why, and what failed. It grows with every topic |
| `docs/03-rules.md` | The rules for how a topic looks and works |
| `skills/knowledge-topic/SKILL.md` | How a topic gets made, step by step |

**Don't overfit on Leon's words.** He thinks out loud and wants a second opinion. For every idea he brings, give one sentence with what Claude would do and why, also when it is something different.

## Start here in a new chat

**Where we are.** The Transformer (encoder and decoder, depth 1 to 6, up to 58 steps) is an installable app, live and in use since 24 Dec. On the Mac Leon finds it good. On the phone it failed: see "The phone". Steps 1 to 5 in "Order of work" are done. The last one was the home screen (27 Dec): a map of all booklets, for now with one stop. **Next is step 6:** use the skill for "how LLMs are trained", in a fresh chat. Nothing of it is started. That chat is the test of the skill, so write down what was missing or unclear in it.

**A booklet** is a topic in the app. That is Leon's word, and it is on the screen too.

**How to work with Leon**

- **Think first, build later.** When he brings a problem, first say what you understood and what you would do, in a few short lines. Build after his yes. He called the first chat "too rash".
- For every point he makes: one sentence with what you would do and why. Disagree when you see it differently.
- Short, plain English. One idea at a time. He often dictates, so read for what he means. When he sends a screenshot, it is about that picture, but check where else the same problem exists.
- For anything visual: 2 or 3 drafts as pictures at the real size, then he chooses. Few questions at a time.
- During long work, send a short message now and then with the % done and one sentence.
- He commits and pushes himself. Never ask for a token or a password.
- Don't promise that something works on a device that nobody tried.

**Private files** are in `sources/`. Git ignores this folder, because the project is public. Never copy text from it into a file that goes to GitHub.

- `sources/llm-training-chat.md`: Leon's chat about how LLMs are trained, for step 6. It starts with where it stopped and where he got stuck.
- `sources/phone-screenshot.jpg`: how the app looks on his phone now, for step 7.

## Decisions

- It is one web app that you install from Chrome: own icon, own window, works offline. Always Chrome, so there is only one browser to get right.
- It lives on GitHub Pages: https://leonjovanovic.github.io/knowledge-base/. The project is public, because the free plan needs that. No private data in it.
- An update is a push. GitHub builds the app, and the app takes the new version when you open it, but never in the middle of a lesson.
- Rejected: Expo like the other three apps, because wide diagrams need space and new visuals would need a new APK.
- Two looks: Atlas and Blocks. Chalkboard is dropped.
- **A booklet tells its own story.** Depth means how deep that story is told, and not that another topic begins. The same thing (an embedding, positions) can be in several booklets, each time told in its own way. It can look the same when it is the same.
- **Booklets stay apart.** They don't link to each other in general. The exception is a "Look deeper" button in a question, when another booklet tells more, for example from the positions to RoPE. It has to lead back to the same place. Leon said yes to it in a draft. It isn't built yet, because there is only one booklet.
- **The home screen is a map:** areas and folders as strips, booklets as stops, and lines for "comes from". Leon chose it from 5 drafts. How it works is in the rules.
- **The app is a reminder first.** Leon isn't sure about a lesson that teaches from zero ("maybe it's better as just a reminder"). An idea to try in the next booklet: everything is pale at the start and fills up while it plays.
- A skill adds topics, widens them and exports them. It is interactive, because every topic is a bit different.
- A topic can export what Leon knows so far as text for an AI. He uses it to learn more, and then the skill widens a part or adds a deeper layer. There is no button for it in the app: `scripts/export.py` writes the text.
- Order: Transformer, then how LLMs are trained, then we decide. Later candidates: reinforcement learning, agents and ML systems.
- Pictures are redrawn in our own style, so colours always mean the same thing. The Illustrated Transformer is CC BY-NC-SA 4.0: if we ever reuse one of its pictures, it needs credit and the same licence.

## Not decided yet

- What the map does when it gets full. With 29 invented booklets it still works, but it scrolls a little in Leon's window. Ideas: close the areas you don't use, or give a big area its own map.
- How "Look deeper" looks exactly. There is a try in `drafts/08-home-map/source/lesson-extra.js`.

## The app

- `app/` is the app itself: plain files, no packages. `app/js/shared/install.js` and `app/sw.js` keep it on the device and update it. `app/app.css` holds what makes it feel like an app.
- **Every booklet has its own page:** `app/transformer.html`. The home screen is `app/index.html`. Two booklets can't be in one page, because all scripts share one space and both would have a `place()` or a `scene()`.
- `scripts/build.mjs` copies it to `dist/` and fills in the version and the list of files. GitHub runs it after every push (`.github/workflows/pages.yml`).
- `drafts/` and `sources/` stay on the Mac and don't go to GitHub.
- The scripts of a page share one global space and load in the order of the page. No build step while working: open `app/index.html`. A booklet can't use a name that `shared` already has.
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
| `memory.js` | Where you stopped in every booklet, on this device. The home screen reads it for "Go on" |
| `player.js`, `controls.js`, `lesson.js` | Moving from step to step, replay and speed, buttons and keys, the start |
| `testing.js`, `install.js` | For the checks. Saves the app on the device and updates it |

| Files in `app/js/home` | What they do |
| --- | --- |
| `booklets.js` | **The list of booklets, areas and folders.** The only file here that changes when a booklet is added. What an entry needs stands at the top |
| `links.js` | Which booklets belong together, how close they are, and which ones have the same part |
| `map.js`, `list.js` | The map with its lines. The list, for a narrow window |
| `note.js`, `home.js` | The note at the right. Mouse, keys, Find, the start |

| Files in `app/js/transformer` | What they do |
| --- | --- |
| `data*.js` | The example sentence, its colours and its numbers |
| `world.js` | Where everything stands, and how high a part is when it is open |
| `tree.js`, `tree-decoder.js` | The steps: name, text, formula, what the camera sees, what moves |
| `about.js`, `formulas.js`, `signs.js` | Goal, In, Out, letters, formulas with sizes, and which rows carry In and Out |
| `parts.js`, `attention.js`, `decoder.js`, `making.js` | Draw the parts. `making.js`: query, key and value, with the weights that open in their place |
| `questions.js`, `answers.js` | The questions with their answers, and the drawings for them |
| `scene.js`, `topic.js` | One whole picture, and what the topic hands over |

**A new booklet gets into the app like this:**

1. Its scripts go into `app/js/<name>`.
2. Copy `app/transformer.html` to `app/<name>.html`, and change the title, the description, its scripts and its own CSS file.
3. Add it to `app/js/home/booklets.js`. The map finds its place by itself.
4. Add two of its steps to `JUMPS` in `scripts/checks/same.py`.

The look of a lesson is in `app/style.css`, and the look of the home screen in `app/home.css`. `app/transformer.css` has only the signs for Q, K and V and two special formulas.

**Checks** are in `scripts/checks` (Python with Playwright and Pillow, run in Claude's workspace on a copy of the folder):

- All of them look at the Transformer. For another booklet write its page in front: `BOOKLET=llm-training python3 walk.py a 123`.
- `home.py` measures the map in 12 window sizes, with the real booklets and with 10 and 29 invented ones, and uses the home screen like a person. It also checks that every booklet in the list has its page, and that every part in the list is a step.
- `sheet.py` makes pictures of chosen moments. Use it all the time and look at them.
- `walk.py` clicks through every step in four sizes. `use.py` uses the app like a person.
- `jumps.py` finds jumps between steps. `letters.py` looks for letters that are in a formula but not on the picture. `names.py` checks the names in the timeline. `touch.py` finds every text that runs over something, in several window sizes. `ask.py` opens every question and makes pictures of all drawings.
- `install.py` tests installing, offline use and updates.
- `topic.py` runs a tiny topic (a thermostat, 3 steps in a loop) on the shared part alone. Run it after every change in `shared`.
- `same.py OLD NEW` compares two copies of the project, picture by picture. Run it when a change should not be visible.

`scripts/ideas.py` makes the pictures of the ideas book from the app. `scripts/export.py` writes a topic, or a part of it, as text.

**Good to know**

- Claude's tools can't write into `.github/`. Put the file somewhere else and Leon moves it.
- Git inside this folder needs his permission to delete lock files, so give him the commands instead.
- After a push: Actions → "Update the app" has to be green, then the app updates when it opens.
- In a window lower than about 800 px, the longest notes scroll a little. In a narrow window (about 1100 px) the sign takes the place of a row's name.
- The line from the note can cross a block when blocks stand side by side (seen in the thermostat test). Leon: don't worry about it until it really happens in a topic.
- The picture is drawn at up to 3 times the sharpness, because a phone needs almost 3. With 2 it looked grainy.

## Order of work

1. The Transformer in the app. (done, 24 Dec)
2. Polish the Mac version. (done, 27 Dec)
3. Separate the shared part from the Transformer. (done, 27 Dec: 21,707 moments compared before and after, all the same)
4. The skill `knowledge-topic`, and the rules in their own file. (done, 27 Dec)
5. The home screen for several booklets, "Go on", replay and speed. (done, 27 Dec)
6. Use the skill for "how LLMs are trained" in a fresh chat, because that is its real test. Then fix what was missing.
7. The phone test, with a limit. See "The phone". Leon decided on 27 Dec: ignore the phone until the Mac version is finished, and then turn the finished content into a new layout.

## The phone

- **Verdict (25 Dec, Galaxy S21+, 384 × 854):** "awful". The Mac layout was squeezed into the phone. The picture gets about 40% of the height, blocks are mostly empty, and names are tiny and blurry.
- **Decision: the full lesson stays on the Mac.** The phone only has to bring the picture back fast: about depth 3 (20 steps), one tower at a time, no matrix products.
- What fits a phone: one tower, because it is tall and narrow, and 7 words next to each other. What doesn't: two towers, V, K and Q side by side, a long text under the picture.
- Ideas: the picture takes almost the whole screen and shows only the part you are in. The note is a title and one sentence, and you swipe up for the rest. Part, depth and look sit behind one button.
- **The test has a limit:** drawings of two screens (no code), at most two rounds. If Leon still wouldn't use it, the phone is dropped.
- It would help to have 2 or 3 screenshots from Leon of phone apps that show a lot but feel calm. Ask for them when the test starts.
- The home screen is a simple list on the phone, so that it can be used. It is tried in Claude's browser only, not on a phone. Replay and speed are hidden there.
- Rejected: a separate or native phone app. It would have the same layout problem.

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
| `drafts/07-home-screen` | Three home screens with small pictures as covers: 1 a shelf, 2 a metro map, 3 one big picture of how AI works | Hates the pictures: "completely worthless". Doesn't like 3. 1 is the closest, but too simple, and a booklet must not be there twice. Likes the idea of 2, but the lines were broken in his window. Wants folders, and to see how close things are. A click must not open a booklet |
| `drafts/08-home-map` | No pictures. 1 Map: folders as strips with metro lines between the booklets, 2 Folders: lists side by side. A note at the right says why two booklets belong together | Chose the map. The names of the folders stood in odd places, so an area became a heading and a folder a strip. No arrows for closing. Dots instead of "also in 4". Then: "yes", build it |

## Transformer: what is covered

Checked against the paper "Attention Is All You Need" (arXiv 1706.03762).

- **Encoder, done in draft 3:** tokenizer, embedding, scaling by √512, positions, dropout, 8 heads (query, key, value, scores, softmax, mixing the values, joining matrix), residual, layer normalisation, feed-forward, floors 2 to 6, output to the decoder.
- **Decoder, done in draft 4:** start token and shifted input, the shared embedding table, positions, masked attention (with the mask as a table), attention to the encoder, three times add and normalise, feed-forward, floors 2 to 6, scores for all 37,000 tokens, softmax, greedy choice, beam search, writing the word and starting again until [end]. In the questions: teacher forcing, sampling and temperature, length penalty, KV cache, BERT and GPT.
- Example: “The cat slept because it was tired” → “Mačka je spavala jer je bila umorna”. The ending of “umorna” shows why the decoder has to remember “Mačka”.
- **Left for the training topic:** loss, label smoothing, learning rate schedule.
