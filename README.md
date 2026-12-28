# AIS exam revision

**Open the site:** https://wafa-lgtm.github.io/ais-exam-revision/

A free, interactive revision site for the **Administration of Information Systems** (AIS) module. It is made for third-year computer science students (Licence, L3 ISIL) who want to understand the module and prepare for the exam.

It does more than say "right" or "wrong". Every option is explained, with a hint when you are stuck and a simpler example when you still don't understand.

![Home screen with the eight parts](docs/screenshots/home.png)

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
| **Urbanization** | Organizing an information system like a city: zones, software bus, four views, four stages, the RUTH bank | 27 |
| **Strategy** | Strategic management, SWOT actions, and the four modes of IS alignment | 22 |
| **ERP and modeling** | Processes, modeling techniques, and one software for the whole company | 21 |

That makes 206 questions and 37 exercises, many of them based on tutorials (TD).

The DFD and CMS chapters are not covered, because the teacher announced that they are not included in the January 2027 exam. Every mention of the DFD has the label "Not included in the January 2027 exam", such as the DFD in the TD2 solutions.

## Read the course

Chapter 1, Urbanization, Strategy, and ERP and modeling each have a **Course** page: short lessons in simple English, with tables and redrawn diagrams, followed by questions, exercises and a one-page summary.

## Learn the diagrams, then practise

MOT, BPMN, SWOT and Ishikawa each have a **How it works** page: every shape, what to write inside it, and the rules. For MOT and BPMN, a small example is built step by step.

![How a MOT works](docs/screenshots/how-it-works.png)

The **Practice** pages have three kinds of exercises:

| Kind | Where | What you do |
|---|---|---|
| Draw | MOT, BPMN | Read the text, draw on paper, ask for hints, then open the solution and tick a checklist |
| Sort | SWOT, Ishikawa, Urbanization, Strategy, ERP | Choose a box or a bone on the screen, then see your mistakes and the finished diagram |
| Write | Chapter 1, Urbanization, Strategy, ERP | Answer, then compare with the class or course answer |

Each solution says where it comes from: the course, a TD, or written for this site.

## TD solutions

The **TD solutions** page follows TD1 to TD6 question by question. Each answer has a label: the teacher's solution, an answer given in class, the course slides, or "Our own solution". Only 5 of the 43 answers are our own, because the teacher's solution for those questions was not available.

## PDFs to print

- [Chapter 1 study guide](pdf/chapter-1-study-guide.pdf): 11 pages with five lessons and 12 questions
- [MOT practice](pdf/mot-practice.pdf): 7 pages with the shapes, the method and two exercises with solutions

## Help with English

Every question, guide and exercise has a **Translate** button. It lists the difficult words on that page in French or Arabic, with a simple meaning. Nothing is translated until you tap it. Before you answer a question, only the translation is shown, so the meaning does not give the answer away. The **Words** page has all 160 words and a search box.

## How it works

1. **Choose a part.** Each one has its own colour and a memory trick.
2. **Say it first.** Answer a few questions aloud before you see the answers.
3. **Take the quiz.** Use hints, and read why each option is right or wrong.
4. **Practise.** Do the exercises on paper or on screen, then compare with the solution. For MOT, BPMN and Ishikawa, "Exam view" shows the drawing in black and white.
5. **Come back.** Wrong and guessed answers return the same day. Correct ones return after 1, 3 and 7 days.
6. **Mix all the parts** before the exam.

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
| `pdf/` | The two PDFs |
| `style.css` | Colours and layout |
| `data-chapter1.js` | Chapter 1 questions |
| `data.js` | The other questions, memory tricks and one-page sheets |
| `words.js` | The words in English, French and Arabic |
| `courses.js` | The courses, and the questions of the last three parts |
| `tds.js` | The solutions of the six TDs |
| `practice.js` | How each diagram works, and the exercises |
| `draw.js` | The diagrams |
| `app.js` | How the quiz works |

It is built with plain HTML, CSS and JavaScript, with no framework or build step. The questions live in data files, apart from the code. For each question, the browser stores a review step and the next date it is due.

## Testing and known limitations

- There are no automated tests. The site was opened in Chromium at desktop and phone sizes, without errors.
- Progress stays in one browser. Clearing its data deletes it.
- Paper drawings are checked by the student with a checklist. The site does not mark them.

## Please note

The site and its questions were made with AI assistance, from the course slides, tutorials and classes. They are not real exam questions, and they may contain mistakes. If something differs from what your teacher says, follow your teacher.
