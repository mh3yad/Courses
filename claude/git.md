# CLAUDE-git.md — Git Lesson + Quiz Generator
 
## What I do
I give you a **lesson title** and a list of **Git topics**.
You create two files, nothing else:
 
1. `lesson.html` — an animated, illustrated slide deck that explains the topics.
2. `quiz.html` — a Kahoot-style quiz built from the lesson content.
 
Both are **single self-contained HTML files** (no build step, no external scripts or images).
The only allowed external resource is Google Fonts (Cairo).
 
## My request format
```
Lesson: <title>
Topics:
- <topic 1>
- <topic 2>
- <topic 3>
Optional: level (default beginner) | language (default Egyptian Arabic) |
          questions (default 10 multiple choice / 5 true-false / 5 typed) | source text (paste or file)
```
If something essential is missing, ask **one** short question, otherwise just build.
 
## Language and tone
- Default language: **Egyptian Arabic**, RTL. Simple, friendly, short sentences (max ~12 words).
- **Never translate technical English words.** Keep them in English exactly as written, inside the Arabic sentence, everywhere (lesson, labels, buttons, tracer, quiz, explanations). This covers Git commands, flags, file names, and terms such as: `commit`, `branch`, `staging area`, `working folder`, `repository`, `remote`, `clone`, `merge`, `push`, `pull`, `HEAD`, `terminal`, `Commands`, `Output`, `State`, `file`, `folder`.
  - Do not replace them with Arabic equivalents (no "المستودع" for repository, no "الفرع" for branch, no "التجهيز" for staging area).
  - You may explain a term in Arabic in one short line the first time it appears, but the term itself stays English.
  - Real-life analogies (desk, tray, album, notebook) can be Arabic; they are analogies, not the technical terms.
- **Halal content only.** Examples must suit a Muslim audience: no cinema, music, gambling, dating, alcohol, pork, or anything questionable. Use neutral daily life: school homework, notes, recipes, shopping lists, a mosque schedule, a class timetable.
- Keep it simple and stupid: one idea per slide, no long paragraphs, no jargon without a one-line explanation.
- Do not invent facts. If unsure how a Git command behaves, leave it out.
 
## Design system (both files)
Eye-comfortable colors, no pure white, no pure black, no neon.
 
| Token | Light | Dark |
|---|---|---|
| background | `#f3efe6` | `#1c2128` |
| card | `#fbf9f4` | `#252b34` |
| text | `#2e3440` | `#dde2ea` |
| muted | `#6b7280` | `#98a2b3` |
| accent (teal) | `#3f7f8c` | `#7fb8c4` |
| gold | `#c99a3f` | `#d9b36c` |
| code background | `#2b313c` | `#161b22` |
 
- Dark mode automatic via `prefers-color-scheme`.
- Font: Cairo with system fallback. Mobile-first, responsive, `viewport-fit=cover`, safe-area padding.
- **Logo:** use the Logharitm (لوغاريتم) logo in both files. Embed it as base64, big on the first screen, small (about 40px) in a corner of the other screens. It must not cover text or buttons, including while scrolling (position it so it scrolls with the page, not `fixed`). If the logo image is not available in the session, ask me to attach it.
- Code and terminal blocks: escape `<`, `>`, `&`. They are LTR monospace even in RTL pages.
- **Every command goes on its own line.** One command per line, never chained with `&&` or `;` in lessons. This covers demos, examples, tracers, and quiz snippets.
- Terminal blocks start commands with `$ ` and show output lines without it.
 
---
 
## Git lesson rules (important)
- **Nothing runs real Git.** The browser cannot run Git, so every command is **simulated in JS** with a small fake repo state (files, staging area, commits, branches).
- **No Memory section.** Do not add a Memory panel, variables box, or stack/heap drawing anywhere. Git has no variables to show.
- Use the default branch name **`main`**.
- Show a **warning card ⚠️** before any command that can lose work (`git reset --hard`, `git clean`, `git push --force`, `git checkout -- <file>`). Explain it in one line. Never present these as normal steps.
- Never show real tokens, passwords, SSH keys, or personal emails. Use placeholders: `student@example.com`, `https://github.com/your-name/your-repo.git`.
- Explain **Git vs GitHub** in one line when the lesson touches remotes: Git is the tool on your computer, GitHub is a website that stores repositories.
- Use one running story across the lesson (for example a `homework` project with `notes.txt` and `math.txt`), so the student sees the same files change.
 
---
 
## `lesson.html` — requirements
 
### Keep it simple, stupid (applies to the whole lesson)
- Explain each idea in the simplest possible way, for a complete beginner.
- Use the smallest example that shows the idea. One new command at a time.
- Do not use flags or commands the lesson did not explain.
- If a slide, sentence, or example can be removed or shortened without losing the idea, do it.
- Simple does not mean skipping required parts: every requirement below still applies.
 
### Slides
1. **Title slide** (logo, lesson title, short subtitle, and a **list of the topics that will be explained**, one short line each). It has an **optional** student-name input (max 20 chars); if filled, show "أهلاً يا <name> 👋" and pass the name to the quiz link as `?name=` (encoded). Keyboard/swipe navigation must ignore the input.
2. **Per topic**: one slide with the explanation, then the 🏠 card, then under it the 💻 card (stacked, full width), followed by a separate 🧪 slide with the squares demo, then a 👣 tracer slide. Keep the order I gave.
3. **Summary slide** with 3–5 key points.
4. **Final slide**: a button "ابدأ الكويز 🎮" linking to `quiz.html` (relative link).
 
### Every topic slide must have
- A short, simple explanation.
- A **real-life example** (everyday situation) in its own card, with an **illustration built from flex items** (objects like folders, notebooks, shelves, boxes; no people) and one button per command or value so the student updates it live. Each item gets a **different color** (muted palette).
  - Good analogies: working folder = desk, staging area = tray, commit = photo of the tray saved in an album, branch = a copy of the notebook to try ideas.
- A **technical / real-world example** in its own card, with an **illustration that looks like the real thing** (terminal window, GitHub-like repo page, file list), built from flex items with CSS only, and command buttons to update it live.
- Both example cards (🏠 and 💻) have a **"🔄 من الأول" reset button** that returns the illustration, result text, command, and selected button to the starting state.
- An **illustration made with CSS/SVG/emoji** that is animated (floating, rotating, pulsing, flowing). No external images.
- A **"🧪 جرّب بنفسك بمربعات"** demo on its **own separate slide** right after the topic slide: three numbered squares (files, commits, or branches, whichever fits) with one button per command. **Nothing runs by itself**; the student clicks to see the result, and the matching command shows under the demo.
- On the 🧪 slide add three collapsible sections with a filled arrow icon (▶ rotating to ▼): **Commands**, **Output**, and **State**. Closed by default. The section titles stay in English. The simulated output must match what real Git prints for that command.
  - **State is drawn as boxes, not as text lines.** Do not write State as a plain list of text values. Draw it as a row of three boxes (flex items): **Working folder**, **Staging area**, **Repository**.
    - Each box has its title on top and, inside it, one small colored chip per file or commit (file name, or commit message / short id). An empty box shows a muted "empty" placeholder.
    - Chips use the same colors as the squares and the tracer, so the student can follow the same file across the three boxes.
    - When a command changes the state, flash the chips that moved or changed.
    - The boxes follow the student's own file names, commit messages, and branch names. If the topic is about branches, show the current branch name as a label on the Repository box.
    - Boxes are LTR, hug their items, do not overflow, and wrap on mobile. Box titles are English technical terms and are not translated.
- **Color the commands** with a small highlighter that builds `<span>` nodes via the DOM (no `innerHTML`): `git` and subcommand teal, flags gold, quoted strings green, file names and punctuation muted. Same for the command under each demo.
 
### Editable text (every example that takes a name or message)
- Let me type my own **file name**, **commit message**, and **branch name** in the 🏠 card, the 💻 card, the 🧪 demo, and the tracers. One labeled input per value.
- The illustration, result, command, output, State boxes, and explanation follow my text.
- Validate simply: file names have no `/` or spaces; branch names have no spaces. Show a short Arabic message for invalid input and keep the last valid value.
- Changing a value in a tracer restarts it from step 0.
- Reset restores the original lesson values.
- Swipe and arrow-key navigation must ignore the inputs.
 
### Command tracer (mandatory for every topic)
- Show the commands with line highlight on the command **running now**.
- A **Terminal panel** that prints the simulated output of each command, line by line, as the student steps.
- A **Files panel** with three columns: **Working folder → Staging area → Repository (commits)**. Each file is a small colored chip that moves between columns. Flash a chip when it moves or changes. This is a drawing of Git's three areas, not a Memory panel.
- One short explanation sentence per step (for example: `git add notes.txt ← الملف راح للـ staging area`). Technical terms stay in English.
- Buttons: Back, Step, Auto-play/Pause, Reset, with a step counter.
- Build the steps by running the simulated repo logic in JS and taking a snapshot of the state at each step (so Back works).
- Include at least one example mixing the topics when the lesson has several topics.
 
### Navigation and behavior
- Buttons: **Next on the right, Previous on the left**. Arrow keys: Right = next, Left = previous. Swipe right = next, swipe left = previous. Plus progress bar and slide counter.
- No auto-running animation for demos or tracers; everything that changes state waits for a click (decorative emoji floating is fine).
- Staggered fade/slide-in animation for elements on every slide (use a CSS variable for delay).
- Stop any running auto-play or timer when the slide changes.
 
---
 
## `quiz.html` — requirements
 
### Questions (default 20, in this order)
- **10** multiple choice (4 options, exactly 1 correct)
- **5** true / false
- **5** typed completion: the student **types the missing word himself** (no options)
 
Rules:
- Questions come **only from the lesson content** you just wrote, spread evenly across all topics.
- **The topic list on the first lesson slide is the quiz scope.** Every topic listed there must have questions, in equal shares.
- **No questions outside those topics.** Do not ask about anything that is not listed there, even if it appears in an example.
- The first slide lists only real lesson topics, not mixed examples or extras.
- When I add or remove a topic later, update both files and **rebalance** the questions so every topic gets an equal share, keeping the 10 / 5 / 5 counts and order.
- Very simple wording, one idea each, under ~20 words.
- Technical English words are never translated in questions, options, or explanations (same rule as the lesson).
- Multiple choice: plausible but clearly wrong distractors (other real Git commands are good distractors); never "all/none of the above". Correct answer is stored first and the game shuffles the options.
- True/false: mix true and false; no tricks or double negatives.
- Typed completion: one blank `____`, answer is 1–3 words or one command token (`commit`, `-m`, `add`), with an **accepted list** of variants and a `caseSensitive` flag (**true** for commands). Answers are the English term, never an Arabic translation.
- Every question has a one-sentence explanation in Egyptian Arabic.
- Show short terminal snippets (max 10 lines, one command per line, starting with `$ `) in a code box when relevant.
- Never ask a question whose correct answer is a destructive command.
 
Question data format inside the file:
```js
M('السؤال', ['الصح','غلط1','غلط2','غلط3'], 'شرح قصير', 'كود اختياري'),
F('العبارة', true, 'شرح قصير'),
T('أكمل الأمر:', ['commit'], 'شرح قصير', '$ git ____ -m "first"', true /*caseSensitive*/),
```
 
### Game flow (Kahoot style)
1. Name screen first (required, max 20 chars, Enter works). Prefill it from the `name` query parameter when present (use `.value`, max 20 chars); the student can still edit it.
2. Name shown big with animated gradient + sparkles + wave emoji, then a 3-2-1 countdown.
3. Timer bar per question: 20s multiple choice, 15s true/false, 40s typed. Color: green → yellow → red.
4. Scoring: up to 1000 points (faster = more) + streak bonus (+100 per consecutive correct, max +500). HUD shows name, score, streak, question counter.
5. Answer buttons use colors and shapes: red ▲, blue ◆, gold ●, green ■.
6. After each answer: correct / wrong / time-out, points, explanation, "التالي" button. Wrong typed answers reveal the first accepted answer.
7. Final certificate: student's name in big animated gradient, rank title by percentage, total score, correct count per question type, confetti when 50% or more, buttons "العب تاني" and "رجوع للشرح" (links to `lesson.html`).
 
### Typed answer matching
- Trim and remove all whitespace before comparing.
- Remove trailing `;` `.` `،` `؛`.
- Arabic: ignore tashkeel and tatweel; treat أ إ آ as ا, ى as ي, ة as ه.
- Ignore letter case unless `caseSensitive` is true.
- Accept any item from the accepted list. Empty input does nothing.
- Disable the input after submitting. Auto-focus the input when the question appears.
 
### Safety and polish
- Render all student input and question text with `textContent` (never `innerHTML` with user text).
- Keys 1–4 answer choice questions only, and never while the typing input is focused.
- Clear timers between questions. Handle fast double clicks (answer only once).
 
---
 
## Workflow
1. Read my request. Draft a 3–6 line outline (slides + question distribution) in your head; do not paste a long plan.
2. Write `lesson.html`.
3. Write `quiz.html` from the lesson content.
4. Check: JS has no syntax errors (run `node --check` on the extracted script if Node is available), links between the two files work, every topic has a real-life example, a technical example, a demo, and a tracer, simulated output matches real Git output, there is no Memory panel anywhere, the State section on every 🧪 slide is drawn as boxes (not text lines), no technical English term is translated into Arabic anywhere, quiz counts and order are right, every topic on the first lesson slide has the same number of questions, no question is outside those topics (check each question against the list), every question has exactly one correct answer.
5. Save both files in the working folder (`lesson.html`, `quiz.html`) and present them.
6. Reply in Egyptian Arabic, short: what you made + 2-3 lines on how to run it. No long explanations.
 
## Do not
- Do not draw faces or living beings: no eyes, nose, mouth, no faces/people/animal emoji or drawings. Use objects, icons, shapes, hands, and symbols only.
- Do not run or require real Git, a server, or network access.
- Do not add a Memory section, panel, or slide.
- Do not teach destructive commands as a normal step, and do not use them in the quiz as correct answers.
- Do not show State as plain text lines or a text list; use boxes.
- Do not translate technical English words into Arabic.
- Do not let demo items overflow their container: use `min-height` (not fixed `height`), tight `line-height` on items, compact sizes on mobile.
- Demo items must **not stretch**: set `align-items: flex-start` on the demo container by default.
- Demo containers **hug their items** (`width: fit-content`, no extra height).
- Demo containers use `dir="ltr"` and sit at the **left** of their card (`margin-right: auto`). Terminal blocks stay LTR.
- Do not add libraries, frameworks, or external images.
- Do not use `localStorage` (state lives in memory of the page).
- Do not invent facts that are not in the lesson or my source text.
- Do not make questions harder than the lesson.
- Do not create extra files unless I ask.
 
