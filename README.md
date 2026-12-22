# AIS exam revision

**Open the site:** https://wafa-lgtm.github.io/ais-exam-revision/

A free, interactive revision site for the **Administration of Information Systems** (AIS) module. It is made for third-year computer science students (Licence, L3 ISIL) who want to understand the module and prepare for the exam.

It does more than say "right" or "wrong". Every option is explained, with a hint when you are stuck and a simpler example when you still don't understand.

![Home screen with the five exam parts](docs/screenshots/home.png)

## The problem

A quiz that only says "right" or "wrong" does not help a student who misunderstood the course. Here, every option is explained, wrong or guessed answers come back the same day, and drawing exercises can be compared with a solution.

![After an answer, each option says why it is right or wrong](docs/screenshots/feedback.png)

## What you can study

| Part | What you learn | Questions |
|---|---|---|
| **Chapter 1** | What an information system is, and its informational, technological and organizational dimensions | 37 |
| **MOT** | Drawing who does what in a process, and when | 15 |
| **BPMN** | Modeling a process with events, activities, gateways and messages | 17 |
| **SWOT** | Sorting strengths, weaknesses, opportunities and threats; strategic or operational management | 41 |
| **Ishikawa** | Finding the causes of a problem with the 5 Ms (fishbone diagram) | 26 |

That makes 136 questions, many of them based on tutorial (TD) exercises.

## How it works

1. **Choose a part.** Each one has its own colour and a memory trick.
2. **Say it first.** Answer a few questions aloud before you see the answers.
3. **Take the quiz.** Use hints, and read why each option is right or wrong.
4. **Draw on paper, then compare.** MOT, BPMN, SWOT and Ishikawa have exercises with solutions. For MOT, BPMN and Ishikawa, "Exam view" shows the drawing in black and white.
5. **Come back.** Wrong and guessed answers return the same day. Correct ones return after 1, 3 and 7 days.
6. **Mix all five parts** before the exam.

## Why it works this way

The site uses ideas from research on learning: testing yourself, spacing your study over several days, mixing similar topics, and explaining wrong answers. The sources are linked at the bottom of the home page.

## Open it

1. Click **Code**, then **Download ZIP**.
2. Unzip the folder.
3. Open `index.html` in your browser.

There is nothing to install. Your progress is saved only in the browser you use.

## Files

| File | Content |
|---|---|
| `index.html` | The page |
| `style.css` | Colours and layout |
| `data-chapter1.js` | Chapter 1 questions |
| `data.js` | The other questions, memory tricks and one-page sheets |
| `draw.js` | The diagrams |
| `app.js` | How the quiz works |

It is built with plain HTML, CSS and JavaScript, with no framework or build step. The questions live in data files, apart from the code. For each question, the browser stores a review step and the next date it is due.

## Testing and known limitations

- There are no automated tests. The site was opened in Chromium at desktop and phone sizes, without errors.
- Progress stays in one browser. Clearing its data deletes it.
- Drawings are compared by eye. The site does not mark them.

## Please note

The site and its questions were made with the help of Claude (AI), from the course slides, tutorials and classes. They are not real exam questions, and they may contain mistakes. If something differs from what your teacher says, follow your teacher.
