# Git Course Build Instructions

This file explains how the Git lessons and quizzes in `Git/01` are built. Every other Git folder should follow the same pattern.

## Files in each folder

- Two lessons: `lesson1ar.html` and `lesson1en.html` (part 1), `lesson2ar.html` and `lesson2en.html` (part 2).
- Two quizzes: `quiz1ar.html` and `quiz1en.html` (part 1), `quiz2ar.html` and `quiz2en.html` (part 2).
- Each lesson links to its own quiz, and each quiz links back to its lesson.

## Topics

- Part 1 (lesson 1 and quiz 1) covers topics 1 to 3.
- Part 2 (lesson 2 and quiz 2) covers topics 4 and 5.
- The topic list on the first lesson slide sets the quiz scope.

## Languages

- Arabic files are right to left and use the Cairo font.
- English files are left to right and use the Inter font.
- Both versions have the same topics, slides and quiz questions.

## Lesson style

- Keep explanations simple for a complete beginner.
- Each topic has an explanation slide, then a try-it slide with squares, then a step-by-step slide.
- The explanation slide has a real-life example card, marked 🏠💻.
- The step-by-step slide shows commands, output and state in collapsible sections.
- The state is drawn as three boxes in a row: Working folder, Staging area, Repository.
- Show the three areas left to right with arrows between them: Working folder → Staging area → Repository.
- Files are shown as small colored chips that move between the boxes.
- Commands are simulated on the page. Nothing runs real Git.
- The title slide has an optional name box, which is passed to the quiz.

## Quiz style

- Each quiz has 20 questions:
  - 10 multiple choice (four answers, one correct)
  - 5 true or false
  - 5 typed completion (the player types the missing word)
- Questions come only from the topics in that quiz, spread across all of them.
- Each question has a short explanation.

## Look and layout

- Each file is one self-contained HTML page with the logo embedded.
- Lesson pages use Previous and Next buttons, and the left and right arrow keys.
- Quiz pages use a Next button.
- Pages switch automatically between light and dark colors.

## Rule for other folders

- Git/02 to Git/06 follow the Git/01 files: same file set, same two-part split, same lesson and quiz style.
- Git/02 to Git/06 are still in the old single-file format. They will be split only after the owner says yes.
