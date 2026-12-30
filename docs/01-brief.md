# Brief: what Leon wants (updated 30 Dec 2026)

A personal place to keep the ML knowledge Leon has learned. Storage only: no quiz, no streak.
We work in small steps: Claude shows a draft, Leon reacts, and we write down what we learned.

| File | What is in it |
| --- | --- |
| `docs/01-brief.md` (this one) | Where we are, how to work with Leon, what was decided, what comes next |
| `docs/02-ideas.md` | The ideas book: how we showed something as a picture, why, and what failed. It grows with every topic |
| `docs/03-rules.md` | How the Transformer booklet looks and works. Only for that booklet |
| `skills/knowledge-topic/SKILL.md` | How a booklet is built together with Leon |
| `booklets/` | The finished pages of a booklet that isn't in the app yet |
| `drafts/` | Only what Leon is choosing between right now. Everything he has decided is in `drafts/old/` |

**Don't overfit on Leon's words.** He thinks out loud and wants a second opinion. For every idea he brings, give one sentence with what Claude would do and why, also when it is something different.

## Start here in a new chat

**Where we are.** The Transformer (encoder and decoder, depth 1 to 6, up to 58 steps) is an installable app, live and in use since 24 Dec. On the Mac Leon finds it good. On the phone it failed: see "The phone". Steps 1 to 5 in "Order of work" are done. The last one was the home screen (27 Dec): a map of all booklets, for now with one stop. **Next is step 6:** "how LLMs are trained", from the beginning, with the new skill. The rough flow is decided (28 Dec), and the depth plan is made training by training. Choose every design together with Leon. The chat and the research in `sources/` are good and can be used.

**The booklet "How LLMs are trained", decided so far.** The board with the chosen designs: https://claude.ai/artifact/UXoLLxsW5H2sXnTBYegZGt. Look at it before you draw the next thing.

**Where its pages are (30 Dec).** `booklets/llm-training/pretraining.html` and `booklets/llm-training/sft.html` are finished. RLHF and the later trainings go into the same folder. `sft.html` is written by `booklets/llm-training/build/sft.py`, which takes the engine and the look from `pretraining.html`. So never change `sft.html` by hand: change the files in `build/`, run `python3 booklets/llm-training/build/sft.py`, and look at the page. New drafts go on with number 26 in `drafts/`, and move to `drafts/old/` when he has decided.

- **The flow is one line, year by year:** random weights → pretraining → SFT → RLHF → reasoning → tools → agents → now (end of 2026). A model and its data go into a training, a new model comes out, and that one goes into the next training.
- **Each training is a closed part.** Outside are only its inputs and its output. How it learns, and why, is explained inside. Leon said no to a column "who says what is good" next to the parts.
- **It ends with how models are trained at the end of 2026,** with tools, agents, the harness, and what labs are improving now. "The release" of a model is not a point in this story.
- **Real models stand at each training:** the highlights of that time, with a small note at the side that says what they did differently from the plain version. Deeper inside a part, it can show what exactly they changed and how.
- **What is not published may be inferred,** when it is the most plausible answer and rests on something published. It gets its own sign, so it never looks like a fact.
- **Depth belongs to a component and not to a whole training,** like in the Transformer. For each training we first look at its components, and then decide with Leon which of them open further. Examples he gave: the change of the weights down to its formula, the reward model, DPO.
- **The deepest level shows what fits the component:** numbers where the maths decides, a real example where the steps matter.
- **Pretraining has five components:** Clean → Tokens → Guess → Loss → Update, and the last three repeat with the next text. How far each one opens is a proposal on the board. Leon hasn't said yes or no to it.
- **SFT has five components:** Pick → Chat template → Guess → Loss → Update. Guess and Update are the same as in pretraining and don't open again.
- **RLHF has five components:** Rank → Reward model → Try → Advantage → Update, and the last three repeat. Only questions and the chat model go in, and the ranking happens inside. **DPO is a side way that is always visible:** from the ranked pair around the reward model and the critic.
- The boxes on the board only show the order and the depth. They are not the look of the booklet. **The order of work (29 Dec):** first pretraining gets its real look, then we go on training by training. The components of reasoning, tools, agents and now are planned later, because Leon sees better how deep to go once some parts are finished. The first piece is how the model looks, and how you see that a training changed it.
- **How the model looks (29 Dec):** one simple closed box that never changes its form or colour. Inside, every training it already had is a small tag with its name, and the newest tag is bright. Its name stands over the box: "Base model", "Chat model" and so on. Before the first training the box is dashed and says "randomly initialized decoder-only model". In a strip below stands a small piece of what the model writes. **Guess opens to bars for the next word,** flat at first and then clear. **Update opens to a grid of coloured weights,** noise that becomes a pattern, and SFT moves all of them only a little.
- Not chosen for the model: horizontal lines (he doesn't like them), a layer for each training (it looks like a head on top), grains, threads, a changing form, signs instead of names.
- **How a closed training looks (29 Dec):** a plain grey block with its name and one line about what happens in it. The data comes from above as small pages, the model goes in at the left, and the new model comes out at the right. Not chosen: the text as squares to scale, a road, a cover that closes.
- **The whole line goes from left to right.**
- **How the line fits into his window:** the training you are in is open wide, with the model at its left and the new model at its right. The other trainings are small blocks with their year on the same line. Chosen from four in `drafts/old/09-llm-training-line`.
- **Depth 1 moves (29 Dec, `drafts/old/10-llm-training-moves`), and he likes it:** the pages fall in, the model goes in, the block works, the new model comes out. The movement is right. A click on any training opens it, and Next still works. How much text there is isn't decided: Claude would take a short text under each thing.
- **Technical is not a goal.** He knows the topic, and the picture has to bring it back. Formulas come where they show it best, mostly at the lowest depth. Don't turn a wish like "more technical" into a rule for everything. When it isn't clear how deep something should go, ask him.
- **Pretraining opens to its five parts in a row** (chosen from four in `drafts/old/11-pretraining-open`), because it is the easiest to follow. The details of each part, for example batches, come deeper. He wants to click on a part and go into it. It moves in `booklets/llm-training/pretraining.html`, and he says it feels right.
- **A list doesn't help him decide what is too much or missing.** Claude decides the content of a part, builds it, and then he says if it is enough. One part after the other.
- **One small batch goes through Guess, Loss and Update** (4 texts, 24 guesses), so they stay connected. An opened part is wide, and the others stay small next to it. First versions of Guess, Loss and Update are built. **Guess is finished first,** then Loss, then Update, then Clean and Tokens.
- **What he wants from an opened part (29 Dec, about Guess):** a button that plays the animation again, and no replay when he clicks somewhere in the picture. Slower and prettier movement. The rows have numbers. A guess stands right below the word it had to find. Green is right and red is wrong, with a small legend. A click on a word shows how it was guessed. There are no buttons inside the parts, because they take too much space.
- **The controls stand outside, in one row at the bottom,** like in the Transformer: Back, slower, speed, faster, play again, pause, skip to the end, Next. Leon asked for pause, slower, faster and skip on 29 Dec, and he likes the row. The Transformer's "Pause" jumps to the end of the step and doesn't really pause, and it has no skip. When this booklet goes into the app, the new controls could go into `app/js/shared`, so that both booklets have them. Ask Leon first.
- **Guess is done (29 Dec): "very, very good".** It is the example for how good the other parts have to be. The controls at the bottom are "much better".
- **Every part has to show its input and its output,** because it stands in a pipeline (29 Dec). For Guess the input is the 4 texts, and the output is a list of chances for every place, not only the best word. **Chosen: things on the line** (from four in `drafts/old/13-in-and-out`): a blue box "In" stands before the open part and a green box "Out" after it. The Out of one part slides over and becomes the In of the next one. While a part is open, the two models at the far left and right disappear. The guesses below the model show only the word. Small bars next to each word were distracting, and the lists are only in the Out box.
- **The first versions of Loss and Update are not good enough.** Loss: "very bad", it isn't connected, and nothing can be clicked. Update: some pictures are nice, but its way jumps from the top right to the top left, then down, and that is confusing. Both are made again with what Guess taught us. **Loss is new now ("much better"):** the same places as in Guess, the formula where the model was, one loss for each place, and the average as bars that get levelled out. Then Update, with one clear direction, then Clean and Tokens.
- **The text of an open part must not change while the picture moves.** He would have to read fast and watch at the same time. Loss also needs more text, because short sentences don't explain everything. He wants notes that point to the things. **Chosen (from four in `drafts/old/14-notes`): the steps stand at the bottom left, and the one you are at is open.** There is no line to the thing. The same number stands in the picture. **The animation stops after every step** and waits for Next or Space. The line for the way back of the model goes over the top, so that the space below is free. Loss has three steps and Guess has four, and he agreed to have them in Guess too. Update comes next.
- **In and Out show everything that goes in and comes out, as a picture.** Nothing may stand there only as a sentence. Into Loss go two things: the 24 lists from Guess, and the right words from the same 4 texts. Step 1 shows all 24 pairs big, and the chance of the right word turns blue.
- **What goes from Loss to Update: only the loss, and the way it was calculated.** The lists are not passed on as an extra thing. The loss uses only the chance of the right word, and the others go down because a list always adds up to 100%. Update finds everything else on the way back: from the loss to the chances, and from there through the model. He said "looks very good", so **Guess and Loss are finished.**
- **Update is finished (29 Dec, "very happy").** It has one way, from top to bottom, in four steps: the push for each word, back through the 12 layers (the last one is on top), the weights of one layer with their gradients, and one weight in numbers. At the end the changed model goes to Out and along the line back to Guess. You can click on a word, a layer or a weight. The weights, the gradients and the step size are invented. The 94,000 steps of GPT-3 are worked out: 300 billion tokens divided by 3.2 million per batch. Clean comes next, then Tokens.
- **Every text has to answer the question that the picture raises.** He asked why whole lists go into Loss when only 24 chances are used. Now step 1 shows it. A remark that is only interesting (the first words are the hardest) is not a step. Every axis has its label.
- **What Guess, Loss and Update taught us (29 Dec). It counts for every part that comes:**
  - One real example that he can read, and the same example goes on into the next part.
  - The whole amount is visible (all 24 places), but first one of them goes slowly, and then all the others together.
  - What goes in is shown big and complete in the first step. Later it gets smaller and stays visible.
  - One clear direction through the picture, and no jumps.
  - Three or four steps. Each one has a short title that already says the point, and then a few full sentences with the reason.
  - Colour means one thing: green is good or right, red is bad or wrong, blue is the text.
  - A click on a thing shows how it came to its result.
  - When he asks "why do we need this?", the picture is missing something. The answer goes into the picture first, and then into the text.
- **Clean: he chose "24 pages, one question after the other"** (from four in `drafts/old/15-clean`). The flow is good: filter after filter, and then the final output. The labels and the text in the draft were not. **Don't make a game out of it:** no vague questions like "Where is the text?". Every filter has its real name and its rule, and the text says what it checks, how it works, and why. He wants to see how each check works, so a short paragraph is right.
- **The five parts have new names (29 Dec),** because names like "Clean" didn't say what happens: Data filtering (was Clean), Tokenization (Tokens), Next-token prediction (Guess), Loss calculation (Loss), Update (he said that one is fine). Claude chose these, and he said "love it". The older notes here still use the short names.
- **Clean is built with that (29 Dec): "overall great", not too long.** He wanted three changes, and they are built ("love it, looks great"). First, a start where only the raw web pages come in, with nothing at the right, and then it stops. Second, the unclear question under the title is gone. Third, a small timeline from 1 to 6 stands there instead, always visible, and a click on a step goes there. Below it stands one very plain sentence about what happens now. The explanation stays at the right. 18 pages (so that they can be read) and six steps: text extraction, address and language, quality rules, duplicates, marks from a small model, mix. Below the pages stands how one page is checked, and a click on a page shows its check. The text stands at the right, because there is no space at the left in the first part. Only the bad pages are red, and the ones that go to Tokens are green.
- **All five parts have the timeline (29 Dec, "I like it everywhere").** It stands under the title, one plain sentence below it, and only the explanation of the current step stays at the side. The first colours were too modern compared to the rest. He chose the circles and the line from five small designs, and **ochre** from five colours (#a2691a for the current step, #f8ebd2 and #dcb676 for the ones before). He doesn't like grey or dark blue there. Claude had picked grey without asking, and that was wrong: **also a colour is a visual decision, so show it with pictures and ask.** The numbers in the picture are gone, because the timeline shows the step.
- **Next and Back:** the timeline follows at once. Next plays the step. Back, and a click on an earlier step, show the finished step without playing it. "Play again" plays it.
- **Pretraining is finished (29 Dec, "everything works perfectly") and was read once as one story.** Saying something twice is fine when there is a reason. What the reading changed, and what counts for the next trainings: a dataset or a model gets half a sentence when it first appears (FineWeb, Olmo 3). A piece is called a token once, and after that "word" is fine. "Piece" isn't used for anything else. The batch is from a moment late in the training, and the loss of 1.81 stands next to the 11.5 of the start. The model guesses all places at once only in training, and when it writes, it goes word by word. **SFT comes next.**
- **SFT, decided so far (29 Dec).** It moves in `booklets/llm-training/sft.html`, its own page for now, with the engine of `pretraining.html`.
  - *The whole of SFT* has **a frame around the loop, "the same loop as in pretraining"**, and only the loss calculation has a colour, because it is the part that changes (from four designs). Its overview is only rough.
  - *A question with its answer* can be a chat: blue for the question, green for the answer. **But only for one example, and not as rows.** He chose the chat because it looks nice, and as a table full of bubbles it didn't work.
  - *Data preparation* (was Pick, then Example answers) is finished ("looks good"). The story is his: we have questions, we need answers, the base model would write this, so humans write them, we do it for many topics, and it goes out. The two ways for one question come from draft D and the table from draft C (`drafts/old/18-example-answers`). A label "human" and no icon, because an icon doesn't say much.
  - **What went wrong before (`drafts/old/17-example-answers`): he read all four drafts and didn't know what they wanted to say.** They had three messages at once. So first write the message of a part in one sentence, and put the sentence of each step into the draft itself. Then draw.
  - **The way back from Update to the prediction** is a low line with round corners and the text above it: "next batch, with the updated weights" (from four small options). It is the same in pretraining and SFT.
  - *Chat template:* he confirmed the message: "The model only sees one long line of tokens. So special tokens show who is speaking, and where an answer ends." Four drafts are in `drafts/old/20-chat-template`. He chose B with changes: no separate steps for the line, the start and the end. Step 1 "One chat" shows what we see on top and what the model sees below, and the note explains the special tokens. Step 2 "All chats" shows all six examples as rows of tokens, and they fly to Out. A click on a row shows it as a chat. Special tokens are purple, he confirmed it. It is built in `booklets/llm-training/sft.html`, and he said "all great". The tokens are real (cl100k_base): the cat chat has 20 tokens, <|im_start|> is 100264 and <|im_end|> is 100265.
  - *Next-token prediction:* the confirmed message is "The model guesses the next token at every place, exactly as in pretraining." He missed a clear flow, so it now has three steps: "Input" (the chat goes into the model), "Output" (the guesses come out) and "Lists". Input, model and output are boxes with arrows between them. A click on a guess also outlines its list in Out. The cat chat has 19 guesses. It is the start of SFT, so the model still guesses "Why" where the answer should start. The chances are invented. It is built in `booklets/llm-training/sft.html`.
  - *Loss calculation:* the confirmed message is "The model guesses everywhere, but only the guesses in the answer count. So it learns to answer, and not to write questions." The answer and its end token count, that is 6 of 19 guesses, and their average is 1.83. Four drafts are in `drafts/old/21-sft-loss`. He likes B, the mask (each loss times 0 or 1), as the general flow, but it was too chaotic. Three calmer versions are in `drafts/old/22-sft-mask`, but he liked none of them. He wants the real tokens, each with its own loss and its own mask (no joint block), a mask that explains itself, and no arrow to the average. Three new ideas are in `drafts/old/23-sft-mask`: C1 a line for each token, C2 a cover with windows, C3 a switch for each token. **He chose C1**, with the maths from C2 and C3 in two lines below it, and a label that says what 1.83 is. It is built in `booklets/llm-training/sft.html` with four steps: "Loss", "Mask", "What counts" and "Average". The bars move through the mask, and only those with a 1 come out. In shows the lists and the right tokens. A click on a line outlines its list in In. When you send him a page, always write where the file is and where to click.
  - *Update:* the confirmed message is "Every weight moves a tiny bit, as in pretraining. After many chats, the model answers the question and then stops." It has two steps. Step 1 shows the push: only the answer gets one, and the question gets 0 because of the mask. Step 2 shows what changed after many chats, and its three drafts are in `drafts/old/24-sft-update`: A before and after with a new question, B the chances, C on the way. **He chose C.** It is built in `booklets/llm-training/sft.html`: the changed model runs along the loop while the curve falls, and at three moments you see what the model writes. A click on a token of the answer in step 1 shows its list. He said it looks good. Fact: InstructGPT went 16 times through its SFT examples (2203.02155, C.1).
  - **All five parts and the overview of SFT are built in `booklets/llm-training/sft.html`. Leon is looking at everything now (29 Dec).** The overview: each closed part now has a small picture from its open version (he hasn't said yes or no to them yet). For the space below there are three drafts in `drafts/old/25-sft-overview`: A before and after with a new question, B the loss curve as in pretraining, C pretraining and SFT next to each other. **He chose C.** The overview plays once like in pretraining: the parts light up in their order, the loop runs, and then the chat model appears. The SFT designs are not on the board yet.
  - More facts for SFT. Facts: InstructGPT (2203.02155) had about 40 people and around 13,000 examples. NVIDIA's guide for Nemotron 3 Super has the mask: user 0, assistant 1, over 7 million examples.
- **Setting a picture and moving things are two different jobs (the cause of the flicker, 29 Dec).** `state(n)` sets the whole picture of a step. It first resets everything and then hides what doesn't belong there. The CSS fades made this reset visible, so old fields flashed for a third of a second. Now every `state()` goes through `inst()`, which switches the fades off while a picture is set. What a step prepares before it moves goes through `inst()` too. At the end of a step, the movement has to leave exactly the picture that `state(n)` sets, or it jumps. Don't use animations that stay (`fill: forwards`) for things that `state()` has to set back.
- **How to test it:** record the visibility of everything in every frame of a step, and look for things that appear and disappear again. A screenshot of the end doesn't show it. The user saw the flicker, and our screenshots didn't.
- **Tokenization is finished (29 Dec).** Four steps: make the list of pieces (the word "because" is joined piece by piece), cut the 4 texts, take the numbers (a click shows the place in the list), put them into rows. Pieces, numbers and the order of the joins are real: cl100k_base, the list of GPT-4, taken from the npm package `gpt-tokenizer`. The end mark is 100257.
- **The batch changed because of that.** In this list "100" and "(a" are cut in another way than we showed. Text 3 is now "Water boils at one hundred degrees Celsius", and text 4 is "def add(a, b): return". The chances are still invented and give the same loss of 1.81, and 13 of 24 guesses are right.
- **Facts in Clean.** FineWeb (arXiv 2406.17557): the order, the limits, 36, 20 and 15 trillion tokens, 1.3 for FineWeb-Edu, 460,000 pages with marks. It keeps only English, and that is a choice of this dataset: FineWeb2 (2506.20920) has over 1000 languages with their own limits, and Llama 3 has 8% of other languages in its mix (2407.21783). The mix is Olmo 3 (2512.13961): web 76.1%, science papers 13.6%, code 6.9%, maths 3.4%. The numbers for the rules "50 to 100,000 words" and "80% words with letters" come from Gopher. The pages, their addresses (.example) and their measured values are invented.
- **A "Look deeper" button from here to the Transformer booklet** (Leon's idea, 29 Dec). Claude's proposal for the place: on "the model" inside Guess, because everything below that is the Transformer. It leads to the decoder and back to the same guess. We build it when both booklets are in the app, and not as a button that goes nowhere. The example is "The cat slept because it was tired". The token numbers are real (GPT-2), the chances are still invented.
- **The same for Update: a "Look deeper" button to a booklet about how neural networks learn** (backpropagation, AdamW). That booklet doesn't exist yet. Leon sees it as its own topic (29 Dec), so here one sentence about each is enough. For now this is only a note.
- **How deep this booklet goes:** it stops where another topic begins. That topic is mentioned in one sentence, and later it gets a link.
- Still open: the years are rough and have to be checked.
- The line goes through the years, so it is fine that no single model went through all of it. The notes about the real models show the differences.
- Test-time training is not in this booklet. It is another story and could be its own booklet later (arXiv 2604.06169 and 2612.20740: still research, small gains).
- R1-Zero grew straight out of the base model. R1 itself had example answers and a reward model too.

**A booklet** is a topic in the app. That is Leon's word, and it is on the screen too.

**How to work with Leon**

- **Think first, build later.** When he brings a problem, first say what you understood and what you would do, in a few short lines. Build after his yes. He called the first chat "too rash". A new booklet is made in small rounds, as the skill says, because he knows what he wants when he sees it.
- **He decides what he wants to understand, Claude decides what is true and how to show it.** Ask him with the question tool. Everything visual is asked with pictures, no matter how small. Text is asked only when Claude isn't sure.
- For every point he makes: one sentence with what you would do and why. Disagree when you see it differently.
- Short, plain English. One idea at a time. He often dictates, so read for what he means. When he sends a screenshot, it is about that picture, but check where else the same problem exists.
- For everything visual in a booklet: 3 to 5 quick drafts that are really different, then he chooses. At most 2 of 5 come from an older booklet.
- During long work, send a short message now and then with the % done and one sentence.
- He commits and pushes himself. Never ask for a token or a password.
- Don't promise that something works on a device that nobody tried.

**Private files** are in `sources/`. Git ignores this folder, because the project is public. Never copy text from it into a file that goes to GitHub.

- `sources/llm-training-chat.md`: Leon's chat about how LLMs are trained, for step 6. It starts with where it stopped and where he got stuck.
- `sources/llm-training-research.md`: what most labs do in each training, with links. Most of it was checked against the papers.
- `sources/llm-training-data.md`: a real example, the amounts and the sources for every training.
- `sources/phone-screenshot.jpg`: how the app looks on his phone now, for step 7.

## Decisions

- It is one web app that you install from Chrome: own icon, own window, works offline. Always Chrome, so there is only one browser to get right.
- It lives on GitHub Pages: https://leonjovanovic.github.io/knowledge-base/. The project is public, because the free plan needs that. No private data in it.
- An update is a push. GitHub builds the app, and the app takes the new version when you open it, but never in the middle of a lesson.
- Rejected: Expo like the other three apps, because wide diagrams need space and new visuals would need a new APK.
- Two looks: Atlas and Blocks. Chalkboard is dropped.
- **A booklet tells its own story.** Depth means how deep that story is told, and not that another topic begins. The same thing (an embedding, positions) can be in several booklets, each time told in its own way. It can look the same when it is the same.
- **Booklets stay apart.** They don't link to each other in general. The exception is a "Look deeper" button in a question, when another booklet tells more, for example from the positions to RoPE. It has to lead back to the same place. Leon said yes to it in a draft. It isn't built yet, because there is only one booklet. The first real place for it is the model inside Guess, in "How LLMs are trained".
- **The home screen is a map:** areas and folders as strips, booklets as stops, and lines for "comes from". Leon chose it from 5 drafts. How it works is under "The home screen".
- **A booklet is a reminder, not a lesson.** Leon has already learned the topic. It brings back how everything fits together. An idea to try in the next booklet: everything is pale at the start and fills up while it plays.
- A skill adds topics, widens them and exports them. It is interactive, because every topic is a bit different.
- A topic can export what Leon knows so far as text for an AI. He uses it to learn more, and then the skill widens a part or adds a deeper layer. There is no button for it in the app: `scripts/export.py` writes the text.
- Order: Transformer, then how LLMs are trained, then we decide. Later candidates: reinforcement learning, agents, ML systems and test-time training.
- Pictures are redrawn in our own style, so colours always mean the same thing. The Illustrated Transformer is CC BY-NC-SA 4.0: if we ever reuse one of its pictures, it needs credit and the same licence.

## Not decided yet

- What the map does when it gets full. With 29 invented booklets it still works, but it scrolls a little in Leon's window. Ideas: close the areas you don't use, or give a big area its own map.
- How "Look deeper" looks exactly. There is a try in `drafts/old/08-home-map/source/lesson-extra.js`.

## The app

- `app/` is the app itself: plain files, no packages. `app/js/shared/install.js` and `app/sw.js` keep it on the device and update it. `app/app.css` holds what makes it feel like an app.
- **Every booklet has its own page:** `app/transformer.html`. The home screen is `app/index.html`. Two booklets can't be in one page, because all scripts share one space and both would have a `place()` or a `scene()`.
- `scripts/build.mjs` copies it to `dist/` and fills in the version and the list of files. GitHub runs it after every push (`.github/workflows/pages.yml`).
- `drafts/` and `sources/` stay on the Mac and don't go to GitHub. `booklets/` does.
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

## The home screen

- **No pictures of booklets.** Leon hated them: a small picture can't say what a booklet is about, but a name and one sentence can.
- **Every booklet is there once.** When it belongs to two areas, it stands in one, and a line leads to the other.
- An area is a heading, a folder is a strip under it. A click on the name of the area closes it. No arrow.
- **A line means "comes from",** and it goes from left to right. A dotted line only shows while you look at a booklet: the two are close, but none comes first.
- **Every connection has a sentence that says why.** "GPT is only the right tower, without the link to the left one" is worth more than a line.
- **The farther away a booklet is from the one you look at, the paler it gets.**
- Pointing shows a short note, a click keeps the full one. **Only a button opens a booklet,** never a click on the map.
- The same part has the same name in every booklet. Then the dots next to it show the other booklets that have it.
- The colours of the areas are for the home screen. In a lesson they mean nothing.

## Order of work

1. The Transformer in the app. (done, 24 Dec)
2. Polish the Mac version. (done, 27 Dec)
3. Separate the shared part from the Transformer. (done, 27 Dec: 21,707 moments compared before and after, all the same)
4. The skill `knowledge-topic`, and the rules in their own file. (done, 27 Dec. The skill was written new on 28 Dec, and the rules are now only about the Transformer)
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
| `drafts/old/01-transformer-map` | Zooming from the whole Transformer down to one multiplication | Good for a draft, liked most levels. Levels don't connect, some are underdeveloped. Wants a lesson that follows the data |
| `drafts/old/02-transformer-lesson` | A lesson with 4 connected levels, and 3 looks: Atlas, Chalkboard, Blocks | Visually good, likes Atlas and Blocks. Too simple, parts missing, too little text. Wants to choose the depth without leaving the view |
| `drafts/old/03-transformer-encoder` | The full encoder as one tree: part + depth (5 to 32 steps), notes, map | Very close to what he had in mind. The map is not intuitive |
| Same draft, three maps | Small picture (the whole encoder, small), Floor plan (named rooms inside rooms), Step back (the big picture zooms out and in) | Likes a mix of the three, but not ready to commit. Likes that the floor plan shows the previous steps. Asked for a vertical timeline |
| Same draft, timeline added | One line on the left from input to output. Only the part you are in unfolds. It replaces the progress bar at the bottom, and one button does the step back | Chosen. The black, orange and grey didn't fit the picture, and it has to fill the whole bar |
| Same draft, timeline redone | Colours of the look, always fills the bar, the other maps are gone | Colours are good. Inner groups showed bits of other greens and had the same shade as outer ones. The line from the note runs over the picture on a small screen |
| `drafts/old/04-transformer` | Encoder and decoder side by side, 2 to 54 steps, one timeline for both. Every level has its own shade. On a small screen a dot replaces the line | The way from encoder to decoder is unclear: where does the key come from? Wants goal, input and output for every part, and a home button |
| Same draft, second round | Goal, In and Out in every note and on the picture. The encoder's vector becomes a key and a value in slow steps. Home button | Grey bars were unclear: weights or results? No sizes. Letters in the text (E) were not on the picture. Data went up and down from the middle |
| Same draft, third round | Weights are a grey grid with name and size. Every letter of a formula is on the picture. X and E split and go up through × to V, K and Q. One number is made for the key and the value too. The full 7 × 7 scores | "Looks nice." Went into the app. In the app on the phone: grainy, badly placed names, not usable |
| `drafts/old/05-names-and-sizes` | Pictures only: today's version and three places for names, sizes and In/Out (A all left, B In/Out right, C next to the thing), in three moments | Chose A |
| `drafts/old/06-questions` | Three ways to show more knowledge: A a list of questions under the text, B questions inside the text, C the picture changes. Two steps: the waves, and the decoder | A mix: the list from A in every step, and the picture from C only where a drawing explains it better. The texts make sense |
| `drafts/old/07-home-screen` | Three home screens with small pictures as covers: 1 a shelf, 2 a metro map, 3 one big picture of how AI works | Hates the pictures: "completely worthless". Doesn't like 3. 1 is the closest, but too simple, and a booklet must not be there twice. Likes the idea of 2, but the lines were broken in his window. Wants folders, and to see how close things are. A click must not open a booklet |
| `drafts/old/08-home-map` | No pictures. 1 Map: folders as strips with metro lines between the booklets, 2 Folders: lists side by side. A note at the right says why two booklets belong together | Chose the map. The names of the folders stood in odd places, so an area became a heading and a folder a strip. No arrows for closing. Dots instead of "also in 4". Then: "yes", build it |

## Transformer: what is covered

Checked against the paper "Attention Is All You Need" (arXiv 1706.03762).

- **Encoder, done in draft 3:** tokenizer, embedding, scaling by √512, positions, dropout, 8 heads (query, key, value, scores, softmax, mixing the values, joining matrix), residual, layer normalisation, feed-forward, floors 2 to 6, output to the decoder.
- **Decoder, done in draft 4:** start token and shifted input, the shared embedding table, positions, masked attention (with the mask as a table), attention to the encoder, three times add and normalise, feed-forward, floors 2 to 6, scores for all 37,000 tokens, softmax, greedy choice, beam search, writing the word and starting again until [end]. In the questions: teacher forcing, sampling and temperature, length penalty, KV cache, BERT and GPT.
- Example: “The cat slept because it was tired” → “Mačka je spavala jer je bila umorna”. The ending of “umorna” shows why the decoder has to remember “Mačka”.
- **Left for the training topic:** loss, label smoothing, learning rate schedule.
