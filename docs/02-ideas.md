# Ideas book: how to show something as a picture

What we learned about drawing knowledge, sorted by problem. It started with the Transformer and grows with every topic.

- **Before you draw something new:** look for your problem in the table. If an idea is close, start from it and change it.
- **After a topic:** add what was new, and fix what turned out to be wrong. How to do that is at the end.
- **The rules** that always hold are in `03-rules.md`. Here are the ideas, the reasons, and what failed before.
- "Could also fit" is a guess that nobody has tried yet.

## Find your problem

| I want to show… | Idea |
| --- | --- |
| something with many layers of detail | [1. One picture that opens in its place](#1-one-picture-that-opens-in-its-place) |
| where you are in something big | [2. A timeline, and a step back](#2-a-timeline-and-a-step-back) |
| several things on the same way | [3. Every thing keeps its column](#3-every-thing-keeps-its-column) |
| two machines that work together | [4. Two towers and metro lines](#4-two-towers-and-metro-lines) |
| the same thing many times | [5. Open one, keep the others closed](#5-open-one-keep-the-others-closed) |
| a calculation with many results on the way | [6. Every result gets its own row](#6-every-result-gets-its-own-row) |
| something that starts again with its own result | [7. A line around the outside](#7-a-line-around-the-outside) |
| a long list of numbers | [8. A tile](#8-a-tile) |
| where something comes from | [9. Colour is the origin](#9-colour-is-the-origin) |
| what is learned, and what is data | [10. Grey grid and coloured data](#10-grey-grid-and-coloured-data) |
| how well two things fit | [11. Puzzle pieces](#11-puzzle-pieces) |
| who gets how much | [12. Thick lines, and slices that fill one tile](#12-thick-lines-and-slices-that-fill-one-tile) |
| a table that is much too big to draw | [13. A strip where a few columns light up](#13-a-strip-where-a-few-columns-light-up) |
| how numbers change | [14. Bars that change step by step](#14-bars-that-change-step-by-step) |
| a pattern that depends on the place | [15. Real curves with dots](#15-real-curves-with-dots) |
| that only some things are active | [16. Hollow cells](#16-hollow-cells) |
| one thing that is used for two jobs | [17. Lines that split, one way after the other](#17-lines-that-split-one-way-after-the-other) |
| a big calculation, in detail | [18. The grid opens, one column at a time](#18-the-grid-opens-one-column-at-a-time) |
| one example, and that all others do the same | [19. Follow one, then show all](#19-follow-one-then-show-all) |
| that something is added and nothing gets lost | [20. Two tiles that meet](#20-two-tiles-that-meet) |
| that something is hidden on purpose | [21. Show it first, then take it away](#21-show-it-first-then-take-it-away) |
| small pieces that become big ones | [22. Pieces that grow together](#22-pieces-that-grow-together) |
| several ways that stay possible | [23. A tree where the losers fade](#23-a-tree-where-the-losers-fade) |
| names, sizes, input and output | [24. One column for all labels](#24-one-column-for-all-labels) |
| a formula | [25. The same letters as on the picture](#25-the-same-letters-as-on-the-picture) |
| why it is done like this | [26. Two rows: with and without](#26-two-rows-with-and-without) |
| how fast something grows, results, or partners | [27. Small drawings for a question](#27-small-drawings-for-a-question) |
| many things in groups, where one comes from another | [28. A map with strips and lines](#28-a-map-with-strips-and-lines) |

After the ideas: [what each direction and sign means](#what-each-direction-and-sign-means), [what to hide](#what-to-hide), [pitfalls](#pitfalls), and [how to start a new topic](#how-to-start-a-new-topic).

---

# The big layout

## 1. One picture that opens in its place

![Attention is open between closed parts](ideas/open-in-place.jpg)

- **Idea:** everything is one stack of blocks. A part opens where it stands, and the blocks above it move up. Going deeper never goes to a new page.
- **Why it works:** you always see what comes before and after. You don't have to remember it.
- **Hidden:** a closed block shows only a small picture of what it does (the strip of the table, the waves, the crossing lines). No text except its name.
- **What failed:** in draft 1, every level had its own kind of picture. Each one was fine, but together they felt like four different sources:

![Four levels of draft 1, each with its own look](ideas/before-levels.jpg)

- **Lesson:** decide on one set of objects first, and use it on every level.
- **Could also fit:** a program with functions inside functions, a company, a body with organs.
- **Code:** `shared/blocks.js`, and `place()` in the topic.

## 2. A timeline, and a step back

![The timeline at the left, and the whole picture with a flag](ideas/where-am-i.jpg)

- **Idea:** a line at the left with all steps, from bottom to top like the picture. Only the part you are in is unfolded. A button steps back to the whole picture and puts a flag where you are.
- **Why both:** the timeline shows the order, but not the shape. The step back shows the shape.
- **What failed:** columns of plain boxes, a small picture of the whole, a floor plan with rooms inside rooms, and only stepping back. The first timeline was black, orange and grey and didn't belong to the picture.
- **Lesson:** Leon asked for the timeline himself, after he saw three maps and liked a bit of each. Showing three options side by side found the fourth one.
- **Could also fit:** every topic. In a loop, the timeline shows one round.
- **Code:** `shared/timeline.js`, `shared/whole.js`.

## 3. Every thing keeps its column

![Seven words climb through the floors, each in its column](ideas/columns.jpg)

- **Idea:** every word has a place from left to right and keeps it all the way up. Only what the word knows changes, so only its colour changes.
- **Why it works:** your eye can follow one word without reading. A soft grey stripe marks the word that the story follows.
- **When to break it:** while queries, keys and values are made, they stand in three groups and not in the columns. Then the stripe disappears, because it would be wrong. At the end they fly back to their columns.
- **Could also fit:** several people in a process, packets in a network, examples in a batch.

## 4. Two towers and metro lines

![Encoder and decoder side by side, seven coloured lines between them](ideas/towers.jpg)

- **Idea:** two machines stand side by side, as in the picture of the paper that Leon already knew. What goes from one to the other are coloured lines with round corners, like on a metro map.
- **Why it works:** the 7 lines have the colours of the 7 words, so you see that all of them go into every floor.
- **What failed:** after the first round Leon asked: where does the key come from? The two towers were clear, but the way between them wasn't.
- **Lesson:** the connection between two parts is a part of its own. Draw it first.
- **Could also fit:** teacher and student, client and server, a model and the one that judges it.
- **Code:** `linkRoads()` in `transformer/decoder.js`, `rail()` in `shared/draw.js`.

## 5. Open one, keep the others closed

![Eight heads as sheets behind each other, and their results side by side](ideas/heads.jpg)

- **Idea:** 6 floors work the same way, so only floor 1 opens. "Floors 2 to 6" is one step, and the note says that they do the same. The 8 heads are 8 sheets of paper behind each other, and we look at the first one.
- **Why it works:** you see that there are more of them, but you learn it only once.
- **The moment they matter:** when the heads are joined, all 8 results appear side by side. That is the only step where you need to see all of them.
- **Also:** a part that works exactly like an earlier one (the norm in the decoder) is a single step.
- **Could also fit:** many layers, many workers, rounds of training.

## 6. Every result gets its own row

![Query, key, score, e to the score and share, one row above the other](ideas/rows.jpg)

- **Idea:** inside an open block, every new result goes one row higher. The old rows stay, but pale. The bars of a row grow out of the row below.
- **Why it works:** you can look back at any time. "Where did this number come from?" is always answered by the row below.
- **What failed:** before, new things replaced old ones. The block was big and nearly empty, and the finished tiles stood in the gap between two blocks.
- **Price:** an open block gets tall. The camera moves up with the rows.
- **Could also fit:** every calculation with 3 or more steps.
- **Code:** `rowIn()` and `PALE` in `shared/blocks.js`, `rowLabel()` and `rowBand()` in `shared/labels.js`.

## 7. A line around the outside

![The new word leaves at the top and goes back to the bottom](ideas/loop.jpg)

- **Idea:** the finished word leaves at the top, goes down on the outside, and takes the empty place at the bottom. Then everything runs once more, in one go.
- **Why it works:** inside the towers, data only goes up. The way back is outside, so it can't be confused with it.
- **An empty place waits:** the sentence has an empty place at its end from the beginning (a dashed box or a "?"). So you already know that something is missing there.
- **Could also fit:** a training loop, an agent that uses a tool and reads the result.
- **Not solved yet:** a topic that is a loop everywhere. In the thermostat test (three blocks in a ring), the line from the note crosses the block at the right.

---

# What stands for what

## 8. A tile

- **Idea:** a vector is always the same tile: a column of cells. 6 cells stand for 512 numbers, and 4 cells for 64.
- **Why it works:** you see that it is "a list of numbers" and never have to read it. Smaller vectors have fewer cells, so the size is visible too.
- **Say it once:** "1 tile = 1 word. Its 6 cells stand for 512 numbers." After that, only 7 × 512 in the label.
- **Real numbers only at one place:** when a number is calculated, the cells grow and show their values.
- **Could also fit:** every list of numbers. Not for a single number: use a bar.
- **Code:** `tile()` in `shared/draw.js`.

## 9. Colour is the origin

The picture of idea 3 shows it: "it" starts grey and gets more orange on every floor.

- **Idea:** every word has a colour. A vector is painted with the colours of the words it has taken from, mixed by how much. "it" is grey until it takes from "cat".
- **Why it works:** this shows the most important thing in the Transformer, that words share information, without a single word of text.
- **Across languages:** "Mačka" is orange like "cat", because it means the same. When the decoder gets close to the next word, its vector turns into the colour of "tired".
- **Rule:** the colour of a word is never used for anything else. Buttons are green or violet, never orange.
- **Trick:** the important words get strong colours, and the small ones ("The", "it") get grey. In a mix, the important ones count more.
- **Could also fit:** where a fact, an error or a reward comes from.
- **Code:** `setColours()` and `colour()` in `shared/looks.js`.

## 10. Grey grid and coloured data

- **Idea:** everything that is learned is a grey grid with a frame, a name and a size. Everything that flows is coloured. The note uses the same small grey grid as a sign.
- **The same weights for all words:** a level line goes from the grid through all 7 words, with a × on each of them. The picture of idea 16 shows it.
- **What failed:** grey bars. Nobody could tell if they were weights or results.
- **Could also fit:** everything with something fixed and something that moves: rules and cases, a recipe and the food.
- **Code:** `weights()` and `miniGrid()` in `shared/draw.js`.

## 11. Puzzle pieces

![The query of "it" fits into the key of "cat"](ideas/fit.jpg)

- **Idea:** a query and a key are two puzzle pieces. Their edges follow their 4 numbers. If the edges fit, the score is high.
- **Why it works:** you see the result of a dot product before you calculate it. And you see that a query and a key are made for each other.
- **Then the numbers:** the same two pieces grow, show their numbers, and the calculation goes from left to right.
- **Before:** draft 1 had a table full of numbers here (the picture at idea 1, bottom left).
- **Careful:** the edges are the real numbers of our example. Never draw a fit that the numbers don't have.
- **Could also fit:** search, matching a reward to a rule, an answer and its question.
- **Code:** `piece()` in `transformer/attention.js`.

## 12. Thick lines, and slices that fill one tile

![A thick orange line from "cat" to "it", and the slices stacked in one tile](ideas/shares.jpg)

- **Idea:** a share is the width of a line. 87% is a thick road, and 1% is a thread. Then every value shrinks to its share, travels to the word, and the slices stack up to exactly one tile.
- **Why it works:** "the shares add up to 100%" is something you see: the slices fill the tile, not more and not less.
- **Could also fit:** money, time, votes, mixing data sets.
- **Code:** `road()` in `shared/draw.js`, `mixValues()` in `transformer/attention.js`.

## 13. A strip where a few columns light up

![The ids take their columns from the table](ideas/lookup.jpg)

- **Idea:** a table with 37,000 columns is a strip of thin grey columns. Only the ones we use light up. A line goes from the id to its column, and the column comes out as a tile.
- **Used backwards:** at the end, the last vector slides along the same strip, and the columns that fit get a bar. It is the same table, so it looks the same.

![The last vector is compared with the whole table](ideas/big-table.jpg)

- **The rest has a name too:** "+36,994" is the last bar. So nobody thinks there are only 6 words.
- **Could also fit:** a memory, a library, a big data set where you take a few examples.
- **Code:** `table()` in `transformer/parts.js`.

## 14. Bars that change step by step

![The numbers of "it" as bars around a line](ideas/bars.jpg)

- **Idea:** to explain a calculation on many numbers, show 6 of them as bars around a line, and move them. Subtract the mean: all bars shift. Divide by the spread: all bars shrink. Dashed lines show the mean and the spread.
- **Why it works:** the formula has 3 parts, and every part is one movement.
- **Round numbers for the example:** the word we follow got numbers like 2.1 and −0.4, so you can check them in your head.
- **Could also fit:** every step that changes all numbers in the same way.
- **Code:** `numbersOf()` in `transformer/parts.js`.

## 15. Real curves with dots

![Six waves, and every word reads them at its place](ideas/waves.jpg)

- **Idea:** draw the real waves, and let every word read them at its own place. The 6 dots above a word are its position vector.
- **Why it works:** the strange formula becomes "read off 6 curves". Fast and slow waves are visible at once.
- **Rule:** the curves are calculated with the real formula, only fewer of them.
- **Could also fit:** learning rate over time, a loss curve, everything that is read off a curve.

## 16. Hollow cells

![Some detectors are filled and some are hollow](ideas/switched-off.jpg)

- **Idea:** a cell that is switched off keeps its place, but it is hollow. One tile becomes 4 narrow ones, because 2048 is 4 times 512.
- **Why it works:** you see that nothing was removed, and that every word has another pattern.
- **Could also fit:** dropout, frozen weights, experts that are not used.
- **Code:** `cell(…, hollow)` in `shared/draw.js`.

---

# How things happen

## 17. Lines that split, one way after the other

![Three ways: one is at work, and two are done](ideas/two-jobs.jpg)

- **Idea:** the same vector becomes a query, a key and a value. Its lines split, and you can follow all of them. The three ways are shown one after the other. The others are pale and say "next" or "done".
- **Why it works:** this was the hardest step of the whole topic. Everything at once was too much, and one alone hid that they come from the same vector.
- **Details that helped:** the results that are still missing are dashed empty boxes. The 7 lines of one way turn in an order in which they don't cross each other. V, K and Q stand in the same order as in the paper.
- **What failed:** it took three rounds. First the way was unclear, then the data went up and down from the middle.
- **Could also fit:** one answer that gets a reward and also trains the critic, one data set for training and testing.
- **Code:** `transformer/making.js`.

## 18. The grid opens, one column at a time

![The vector of "tired" times one column of the weights](ideas/weights-in-place.jpg)

- **Idea:** the small grid grows in its place and shows its numbers. One word comes up and meets the first column, slowly, number by number, and the sum counts along. The other columns go fast. Then the grid closes.
- **Why it works:** the first one teaches, the others only show that it goes on. The word stays connected with a line, so you know who it is.
- **What failed:** before, the camera zoomed in. The numbers were big, but the rest was cut off, and nobody knew where they were:

![The old version: zoomed in, without the rest](ideas/before-zoom.jpg)

- **Lesson:** open the thing, and don't move the camera.
- **The numbers are real:** a small program looks for weights that give exactly the result in the picture.
- **Could also fit:** every matrix product, one round of an update.
- **Code:** `opened()` in `transformer/making.js`, `transformer/data-weights.js`.

## 19. Follow one, then show all

![The row of "it" in the table of all scores](ideas/one-then-all.jpg)

- **Idea:** the story follows one word ("it", and "bila" in the decoder) through every calculation. Only at the end comes the table for all words, and the row you already know has a frame.
- **Why it works:** the table is not new. It is 7 times what you have just seen.
- **Before:** draft 1 started with the table for all words (the picture at idea 1, bottom left).
- **Choose the example well:** "it" has to find out what it stands for, so something visible happens. The Serbian ending of "umorna" shows why the decoder looks back. An example where nothing interesting happens explains nothing.
- **Could also fit:** every matrix, every batch.

## 20. Two tiles that meet

![The old and the new vector side by side, with a plus](ideas/adding.jpg)

- **Idea:** the old vector comes from below, the new one from the part, they stand side by side with a +, and become one tile with both colours.
- **Why it works:** "nothing gets lost" is visible: "it" is still "it", with some orange.
- **Could also fit:** an update that is added to a weight, a bonus that is added to a reward.

## 21. Show it first, then take it away

| Before | After |
| --- | --- |
| ![The next word has a high score](ideas/hidden-before.jpg) | ![The next word is hidden](ideas/hidden-after.jpg) |

- **Idea:** first the forbidden word is there, and it even gets the highest score. Then the mask covers it: the bar falls to −∞, and its row stays, but empty.
- **Why it works:** you see what would go wrong without the mask. If it were hidden from the start, you would ask what the mask is for.
- **Could also fit:** a test set that must stay secret, a penalty, a filter.
- **Code:** `peeking()` and `allScores()` in `transformer/decoder.js`.

## 22. Pieces that grow together

![Letters become tokens](ideas/pieces.jpg)

- **Idea:** letters are small tiles. They move together and their borders disappear, in two rounds.
- **Why it works:** joining is a movement, so show the movement. The rows below keep the letters, so you can compare.
- **Could also fit:** documents that become chunks, steps that become a plan.

## 23. A tree where the losers fade

![Two sentences stay after every word](ideas/paths.jpg)

- **Idea:** every new word is one row higher. The width of a branch is its probability. What is dropped fades, but it stays visible.
- **Why it works:** you see that a decision was made, and what it was made against.
- **Could also fit:** many answers to one question, where only the good ones are used.
- **Code:** `beam()` in `transformer/decoder.js`.

---

# Words and labels

## 24. One column for all labels

| Before | After |
| --- | --- |
| ![Labels on the edges and between the blocks](ideas/before-labels.jpg) | ![All labels in one column](ideas/labels.jpg) |

- **Idea:** at the left of every block is one column. There, and only there, stand the name, the size, and In or Out. A pale band connects the label with its things.
- **Why it works:** you always look at the same place. Nothing runs over the drawing, because no data comes into the column.
- **What failed:** labels next to their things. They hung between two blocks, covered tiles, and had many different sizes. Two other drafts (In and Out at the right, and the label next to the thing) lost.
- **Lesson:** plan the place for the text before the drawing. There are 3 text sizes, and that is enough.
- **Code:** `shared/labels.js`, and the list of signs in `transformer/signs.js`.

## 25. The same letters as on the picture

- **Idea:** a formula is a row of letters with the size under each one: X (7 × 512) × W (512 × 64) = Q (7 × 64). Every letter also stands on the picture, with the same colour or the same frame.
- **Why it works:** the sizes explain the formula. 512 disappears because it stands next to 512.
- **From far away there is no formula.** The letters aren't on the picture there, so it would explain nothing.
- **What failed:** a letter in the text (E) that was nowhere on the picture.
- **Code:** `shared/formula.js`. The check `letters.py` finds letters that are missing.

## 26. Two rows: with and without

![The correction gets weaker, or it goes straight to floor 1](ideas/question-two-rows.jpg)

- **Idea:** a "why" question gets a drawing with two rows. The upper one is without the trick and the lower one with it, or the other way round. Everything else is the same.
- **Why it works:** the difference is the answer.
- **What failed:** a fixed box called "Why?" in every step. About half of the texts in it were no reason at all.
- **Rule:** only draw when the drawing says more than two sentences.
- **Could also fit:** every "why do they do that?".
- **Code:** `panel()` in `shared/charts.js`, and `transformer/answers.js` with 22 examples.

## 27. Small drawings for a question

| How fast it grows: squares, drawn to scale | Who belongs to whom: lines, and a dashed box without a partner |
| --- | --- |
| ![7, 14 and 28 words](ideas/question-growth.jpg) | ![Serbian and English words](ideas/question-partners.jpg) |

| Results: points, and the chosen one is green | The same words, but another question |
| --- | --- |
| ![1 to 32 heads](ideas/question-results.jpg) | ![Two heads](ideas/question-one-thing.jpg) |

- **Points and not bars** when the scale doesn't start at 0. With bars, 25.8 would look many times bigger than 24.9.
- **Code:** `barChart`, `pointChart`, `squareTable`, `chipRow`, `bow`, `numberStrip`, `spreadLine` in `shared/charts.js`.

# Many things that belong together

## 28. A map with strips and lines

![Ten invented booklets on the home screen, while you look at GPT](ideas/home-map.jpg)

- **Idea:** a group is a box, a smaller group is a strip in it, and every thing is a stop in one strip. A line goes from left to right, from a thing to the one that comes out of it. It is a folder tree and a metro map in one.
- **Why it works:** the strips keep the groups calm, and the lines may cross them. So a thing can stand in one group and still belong to another one.
- **How close things are:** you look at one, and the others get paler with every step they are away. The note says for every connection why it is there.
- **Hidden:** connections that are only "close" are dotted, and you see them only while you look at one of the two.
- **What failed:** small pictures as covers, because nobody can tell from them what is inside. The same thing twice, in every group it belongs to. One big picture where everything has its place: easy to remember, but the groups were gone. A metro map with the lines as groups: all over the place. The names of the strips far away from them, so nobody knew what they were for.
- **Could also fit:** the history of models, where every model comes from an older one. The parts of a big system with several teams.
- **Code:** `js/home/map.js`. It finds the place of every stop by itself, and the lines only turn between two columns, because no name stands there.

---

# What each direction and sign means

Keep these. If a new topic needs another meaning, choose another sign.

| On the picture | It means |
| --- | --- |
| up | later, closer to the result |
| from the left, below the names | it comes from another machine |
| down on the outside | it goes back to the start |
| the width of a line | how much |
| a filled colour | whose information it is |
| grey grid with a frame | learned |
| pale | done, or not its turn |
| dashed and empty | missing, still to come |
| hollow | switched off |
| a dark frame that moves | this is being calculated now |
| a green or violet frame | this is the one we talk about |
| sheets behind a block | there are more of the same |

# What to hide

What we show depends on how deep you are. This is how much is on the screen at once:

| Depth | You see | Hidden |
| --- | --- | --- |
| the whole | blocks, names, the moving vectors | sizes and letters inside the blocks, formulas, numbers |
| one floor | what goes in and out of each part, thick lines | how the lines are calculated |
| one part | rows with names and sizes, bars with values | the numbers inside a vector |
| one calculation | the numbers of one word, one column of weights | the other words (pale), and most of the 512 numbers |

- **Say what you left out.** "4 of 64 numbers", "+36,994", "6 cells stand for 512". Then it is simple, but not wrong.
- **Only the part you are in has names and sizes.** With all of them it was too much text.
- **What can be asked goes into the questions,** so the note stays short. At most 4 for one step.

# Pitfalls

| What we saw | Why it happened | What we do now |
| --- | --- | --- |
| The decoder was finished, and its most important step was unclear | It was built from the start to the end | Draw the overview and the hardest step first, and show them |
| It felt like different sources | Every level had its own objects | One set of objects for all levels |
| Texts ran into the drawing on Leon's Mac, but not in Claude's pictures | Claude only looked at a window that is higher | Look at 1440 × 820 and 1440 × 755 |
| "No errors", and still ugly | The checks find cut text, not bad taste | Look at every picture as a person: what do I see first, what is too much, what is empty? |
| Big white blocks with nothing in them | Results left the block, or replaced each other | Data stops inside a block, and old rows stay pale |
| The line from the note ended in an empty place | It pointed to where the thing was, or would be | The line follows the thing |
| A hard jump between two steps | The new picture had other rows | The old picture fades out before the camera moves |
| Zooming in, and you were lost | The camera moved and the rest was cut off | The thing opens, and the camera stays |
| The phone version was "awful" | The Mac layout was squeezed | A small screen needs another layout, not a smaller one |
| Half of the "Why?" texts were no reason | A box that has to be filled gets filled | No list where there is nothing to ask |
| Lines that ended next to their stops, only in Leon's window | The lines and the stops were measured in two ways, and they agree only in some windows | One calculation gives the place of both, and a check measures them in 12 windows |
| Small pictures as covers were "completely worthless" | They looked nice, but nobody could tell from them what a booklet is about | Names and sentences. A picture has to explain something |
| Boxes with text in them | It is the easiest thing to draw | First understand how it works, then draw that |

# How to start a new topic

Answer these before you draw. The answers choose the layout.

1. **What flows?** It gets the tile, or something new if it isn't a list of numbers.
2. **What do we follow?** One example where something visible happens.
3. **What has a colour?** The things whose influence you want to see. We used 8 colours, and that was enough.
4. **What shape is it?** A stack (idea 1), two machines (4), a loop (7), or a tree (23). Most topics are one of these with another one inside.
5. **What repeats?** Open it once (5).
6. **What is learned or fixed, and what changes?** (10)
7. **Which step is the hardest?** Draw this one first, after the overview.
8. **What would a person get wrong?** Show the wrong way first (21), or put it into a question (26).

# How to add an idea

- Add an entry when a new topic needed something that isn't here. If it is a variation, add a line to the old entry.
- Keep the form: picture, idea, why it works, what failed, could also fit, code. What failed is the most valuable part.
- When a "could also fit" was tried, write down what happened.
- A picture is one line in `scripts/ideas.py`: part, depth, step, and how much of it has played. All pictures can be made again when the app changes, except the ones called `before-…`, which are from the old drafts.
- Only write what we did or what Leon said. No theory.
