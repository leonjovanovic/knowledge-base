---
name: knowledge-topic
description: Turns what Leon learned into an animated lesson in his Knowledge app, widens or deepens a topic, or exports what he knows as text for an AI. Use it when he learned something and wants to keep it.
---

# Knowledge topic

Leon learns about machine learning by chatting with an AI. Months later the details are gone, and he doesn't want to read a long chat again. So every topic becomes a **booklet**: an animated picture that he can open at any depth, and the whole idea is back in his head after about 2 minutes. The home screen of the app is a map of all booklets.

You are the one who draws it. That means you first understand the topic really well, then find the picture that shows how it works, and only then write code. A page with text in boxes is what he gets everywhere else, and what he doesn't want.

## Where things are

The project is Leon's folder `knowledge-base`. If it isn't connected, ask him to connect it. The app is live at https://leonjovanovic.github.io/knowledge-base/.

Read these first, every time. This skill doesn't repeat what is in them:

1. `docs/01-brief.md`: where we are, how Leon likes to work, what is decided and what is still open.
2. `docs/03-rules.md`: how a topic looks and works.
3. `docs/02-ideas.md`: how we showed things before, and what failed. Look through the table at the top, then read the entries that fit your problem, with their pictures.

For the code, read the comments at the top of `app/js/shared/lesson.js` and `app/js/shared/tree.js`, and then `scripts/checks/topic/thermostat.js`. That is the smallest topic there is, in one file. `app/js/transformer` is the big example.

## Which job is it?

| Leon says something like | Job |
| --- | --- |
| "I learned about X, let's add it", or he gives you a chat | [A new topic](#a-new-topic) |
| "I know more about X now", "make this part deeper" | [Wider or deeper](#wider-or-deeper) |
| "Export X", "I want to learn more about X with an AI" | [Export](#export) |

## A new topic

Leon sees three things on the way: a plan, the first drawings, and the finished parts. **Stop after the plan and after the first drawings, and wait for his answer.** The first topic went wrong exactly here: a whole decoder was built before anybody saw that its most important step was unclear.

### 1. Understand it

- Read the whole chat or the notes. Look for two things: what Leon knows at the end, and **where he got stuck or asked twice**. These places are the best candidates for the hardest step.
- Don't trust the chat for facts. Check numbers, names and formulas against the paper or the official source. If the chat was wrong, tell Leon.
- Ask only what you can't find out: what he wants to be able to explain afterwards, and what he hasn't learned yet. At most 3 questions.
- Chats are private and the project is public. Save a chat in `sources/`, which git ignores, and never copy sentences from it into other files.

### 2. The plan, in words

Answer the questions in "How to start a new topic" at the end of `docs/02-ideas.md`. Then send a plan that fits on one screen:

- the main picture in 2 or 3 sentences: what flows, and what shape it has,
- the one example that the story follows, and why something visible happens to it,
- the steps as a tree, 2 levels deep,
- the hardest step, and how you would show it,
- its place on the map: the area and the folder, one sentence about it, which booklets it comes from and why, and which parts it has in common with others. If a new area or folder would fit better, say so,
- which ideas you take from the ideas book, and what is new,
- which rule doesn't fit, and what you would do instead.

**Stop. Go on after his yes.**

### 3. Draw the overview and the hardest step

- Only these two. Make 2 or 3 versions of the hardest step that are really different, not one version in three colours.
- Show them as pictures at the real size, 1440 × 755. The code behind them can be quick and ugly. It goes into the next folder in `drafts/`.
- Say in one sentence for each version what it does well and what is weak, and which one you would take.

**Stop. He chooses, or he mixes them.** Often the best one is a fourth one that he finds while he looks at the others. If something is still unclear, do another round. It is much cheaper here than later.

### 4. Build it

- Each topic gets its own folder with scripts, its own page and an entry in the list of booklets. The 4 steps are in the brief, under "The app". Do them early, because then the checks and the home screen work while you build.
- A script can't use a name that `app/js/shared` already has. If the page stays empty, look at the errors for "has already been declared".
- **Write the tree and all texts first.** Goal, In, Out, note, formula and questions of every step show you quickly if the story works. If you can't say in one sentence what the goal of a step is, it isn't a step.
- Then draw part by part, and look at pictures all the time with `sheet.py`.
- Put new code into `shared` only when a second topic really needs it, and then without any word from your topic. After a change in `shared`, run `topic.py`, and `same.py` to prove that the other topics still look the same.
- Show Leon the first finished part before you build the others in the same way.

### 5. Check it

- Run the checks from the brief. They run in your own workspace, on a copy of the folder. They look at the Transformer unless you put `BOOKLET=<name>` in front. `home.py` checks the entry in the list of booklets.
- Then look at every step yourself, in both looks and in both windows. The checks don't see "too much", "too empty" or "ugly".
- Go through `docs/03-rules.md` line by line. Tell Leon what you broke on purpose, and what is still weak.

### 6. Leave it better than you found it

- **Ideas book:** add what was new, fix what turned out to be wrong, and write down what failed. Replace a "could also fit" that you tried with what happened. Pictures come from `scripts/ideas.py`.
- **Rules:** when Leon said something that holds for every topic, it goes into `docs/03-rules.md`.
- **Brief:** where we are, new decisions, his verdict on each draft, and what the topic covers.
- **This skill:** if a step here was wrong or missing, suggest the change to Leon.
- Leon commits and pushes himself. Give him the commands.

## Wider or deeper

Leon learned more, often from a chat that started with an export.

1. Compare the new knowledge with what is in the topic. The export (below) shows you quickly what is already there.
2. Decide for every new thing where it belongs, and tell Leon in a short list:
   - **another booklet:** it tells a different story, even when it is about the same thing. RoPE is not a deeper level of the Transformer, because the Transformer doesn't have it. Ask yourself: is it still true for the example that this booklet follows?
   - **deeper:** steps inside a step that he only saw from outside until now,
   - **wider:** a new step next to the others,
   - **a question:** good to know, but not a part of the data flow. Most small things belong here.
   - **a correction:** something in the topic was wrong or is out of date.
3. After his yes, build it. If it needs a new kind of picture, draw it first and let him react, as with a new topic.
4. The rest has to stay as it was. `same.py` lists every step whose picture changed, and only the parts you worked on may be in that list. (The texts can differ everywhere, because the number of steps is a part of them.)
5. Finish with step 5 and 6 from above.

## Export

Leon gives this text to an AI, so it knows where he is and doesn't start from zero.

1. Ask what he wants to learn next, if he hasn't said it. A part of a topic is often better than everything: the whole Transformer has 12,000 words.
2. Run `python3 scripts/export.py OUT.md [PART] [DEPTH]` in your workspace, on a copy of the folder. PART is the id of a step, and the ids are in the tree files of the topic.
3. Put one paragraph at the top, after the first lines: what he wants to learn now, and what he doesn't need to know yet.
4. Send him the file. It doesn't go into the project.
5. Tell him to bring the chat back when he is done. Then the new knowledge comes in with "Wider or deeper".
