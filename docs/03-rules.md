# The Transformer booklet: how it looks and works

These rules are only for the Transformer booklet. Leon chose them or said yes to them on a picture. The reasons and the failed tries are in `02-ideas.md`.

**Other booklets don't follow them.** Every booklet starts fresh, and its design is made together with Leon (see `skills/knowledge-topic/SKILL.md`). Leon: "I don't want to reuse previous stuff if it will force us to show worse example."

## The story

- **Main job: bring it back fast.** Leon opens a topic he already learned and gets the mental picture back in about 2 minutes.
- **One story, from the start to the end.** It follows one thing the whole way, and every step is there because the step before left something unsolved. A step shows what comes in, with a real example, what is done to it, and what comes out, and the next step works with that. Leon: "The idea is for all of it to be somehow connected." What isn't connected belongs in another booklet.
- **Real names stay.** They are what Leon wants to remember. Only the explanation is in plain English.
- **Every booklet tells its own story.** It doesn't become a deeper level of another one: RoPE belongs into a booklet about newer models, and not into the Transformer. It can mention others ("GPT has only this tower").
- **A topic is one tree of steps.** You choose a part and a depth. Depth 1 plays only the steps right below that part. Every extra depth replaces a step by the steps inside it, still in the same view.
- The steps are always read from the tree, never written by hand for one depth.
- **Every story follows the data from input to output.** This is true on every level: the whole, one part, one calculation.
- **Every part has depths.** Depth 1 is what goes in, what comes out and what is different. Then come the parts, then the inside of a part, and at the bottom the formula with real numbers, down to one single number.
- **Show how most people do it.** One company or one paper is an example, not the story.
- Complex things are welcome, as long as the data flow and the picture carry them. Don't oversimplify.
- All levels need the same quality. Better a narrow path that is finished than a wide one with weak spots.
- A part that works exactly like an earlier one is a single step, and its note says so.

## The picture

- **Never text in boxes.** Understand the idea first, then draw how it works. This is Leon's biggest complaint about pages made by LLMs.
- Leon remembers diagrams and pictures of architectures. If a famous picture exists (like the one in the paper), keep its shape and its order, and redraw it in our style.
- **One set of objects on all levels.** A thing looks the same everywhere, and two different things never look the same.
- A list of numbers is a column of cells. Its colour says whose information it carries. Say once how many real numbers a cell stands for.
- A line is information moving. Its thickness is the share.
- **Data has colour, learned weights are a grey grid** with a frame, a name and a size. The note uses the same grey grid as a sign. One level deeper the grid shows its numbers.
- A × or + on the line of the data shows the operation. The weights stand next to it.
- **Data has one direction in the whole booklet,** and it is the one that fits the topic. The way back looks different from the way there. If a thing is used twice, its lines split, and you can follow both.
- **A picture shows how it works.** A chart or a table that only sorts things, or squares with a legend, is not a picture of a topic. Leon about one: "Insanely bad."
- **When one thing is used for two jobs,** show the two ways one after the other, with the weights visible.
- **Data stops inside a block,** never between two. Finished rows stay, but pale, so a block is never empty.
- Things that mean the same have the same colour (a Serbian word has the colour of the English one).
- What failed before: losing the big picture, unclear connections, too much text or scrolling, everything looking the same.

## Letters, formulas and sizes

- **Text and picture use the same letters.** A letter never means two things. If a letter is in the formula, it is on the picture.
- Formulas are hard to remember, because the symbols look alike. So their letters look like the things on the picture, with the same colour or frame.
- **Every block has its size,** and in a formula the size stands under each letter. Only the part you are in gets names and sizes, otherwise it is too much text.

## Names, In and Out

- **One column at the left of every block** holds the names. No data is drawn there, only lines that come in from another machine pass at the bottom.
- **One label for each row:** the sign (In or Out), the name, and below it the letter with its size. Nothing is said twice. The sign stands in the middle of the row, level with the things at the right.
- **A pale band** goes from the label to its things, only for the rows that go in and out. It holds everything that belongs to the row, also the numbers above the bars.
- **Only one place for each sign.** In stands at the row the step reads from, Out at the row it makes.
- A closed block says under its name what goes in or comes out.
- **Weights keep their name and size next to their grid,** because several of them can stand side by side.
- **A text never runs over something else.** It needs one calm colour behind it. When there is no room, it gets a bit smaller or shorter. Things that move may cover a text for less than a second: that is fine, don't report or fix it.
- **3 text sizes:** 18 for a block, 14 for a row, 12 for a size. They follow the size of the window, but not the zoom. So what fits in one window fits in all of them.

## The note

- **Every step says three things first: its goal, what goes in, and what comes out.** Goal is one sentence. In and Out have the same two signs in the note and on the picture. How it works comes after that.
- Then 2 to 4 simple sentences, the formula, what flows (for example 7 × 512) and how many weights. One sentence is too little.
- Short, plain English. One idea in a sentence.
- **A line goes from the note to the thing it explains.** It runs level, ends at In first and then at Out, and follows that thing. The note doesn't move while a step plays. On a small screen there is no line: the same dot stands on the picture and next to the title.

## Questions

- What else there is to know stands under the note as questions. **The title is the question itself.** It fits on one line, and you click it to read the answer.
- **Every answer stands alone.** The first sentence makes sense without the question, and one answer explains one thing, in 2 to 4 sentences.
- **At most 4 questions and 1 star for each step.** A star marks something good to know that is not a question.
- **No list just to have one.** A step without anything worth asking has no questions.
- **A drawing answers when it explains better than words.** It has 1 or 2 rows, and 2 rows are a comparison. Otherwise there is only text.
- Opening a question folds the explanation away, so the note never gets long. Escape or "Back to the explanation" brings it back.
- When a part is open, you don't see its own questions any more. So the step inside where they fit best has them too.
- Numbers from a paper are drawn as points and not as bars, because the scale doesn't start at 0.

## Moving

- **Going deeper opens the part in its place.** The things on screen stay on screen while the part opens around them.
- **The camera stays, and the thing opens.** To show one calculation, the grid of the weights grows and the rest fades.
- **No hard cuts.** When a part opens or closes, the old picture fades out before the camera moves.
- Animations are smooth and show where things go. They carry the explanation, they are not decoration.

## The timeline and the controls

- **Replay** plays the same step again, and **speed** goes from 1× to 0.5× to 2×. They stand next to "Play all". The keys are R and S.
- **A booklet goes on where you stopped,** also after you closed the app. "From the start" is on the home screen.

- **The timeline** shows what came before, where you are and what comes next. It runs from bottom to top. The first step is at the bottom of the bar and the last one at the top, and the rows share the height.
- Only the current part is unfolded. The line grows from this dot to the next one while a step plays. On a small screen only the dots stay, and the names open on tap.
- Every level deeper has its own shade, closer to the colour of the slabs. The bands go from edge to edge, so no other colour shows between them.
- "See the whole" steps back to the full picture, because a timeline shows order but not shape.
- **Controls use the colours of the look:** green in Atlas, violet in Blocks, with white slabs on the colour of the look. One strong tone for "you are here" and the main button. The colour of a thing in the story (orange for "cat") is never used for controls.

## Before Leon sees it

- **Draw the hardest step first,** right after the overview. In the first chat the whole decoder was built before its hardest step was clear.
- **Look at every picture as a person:** what do I see first, what is too much, what is empty, what touches an edge? The checks only find errors, cut text and things outside the screen. They don't see "too much", "too empty" or "ugly".
- **Look at two windows:** 1440 × 820 and 1440 × 755. The second one is Leon's.
- **Say what is weak, before Leon has to.**
- Taste is where Claude is weak, and clear rules are where it is strong. So agree on a rule with Leon on one or two pictures, then use it everywhere. To choose a look, small samples are enough.
- Check the facts against the paper, and not only against the chat. Say in the note when a number is made up.

## Its shape and its letters

- **It is a building.** Slabs lie on top of each other, data moves from bottom to top, and every word keeps its column.
- Letters: X = vectors that come in, T = table, P = positions, Q K V, S = scores, A = shares, Z = one head, C = all heads, H = detectors, E = result of the encoder.
- 6 cells = 512 numbers, 4 cells = 64.
- "it" is grey until it takes from "cat".
- Query and key are puzzle pieces. A good fit gives a high score. The value is a coloured tile, because it carries the content.
- V, K, Q stand from left to right, as in the picture of the paper.
- The towers stand side by side, as in the paper. The encoder's 7 vectors are 7 coloured lines, like on a metro map, that go into every decoder floor. In the timeline the encoder is below, because it runs first.
