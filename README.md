# JavaScript Quiz

A quiz app built with plain JavaScript (ES modules) and Vite. It asks multiple-choice and true/false questions one at a time, gives instant feedback after each answer, and shows a final score with a review of mistakes.

![Demo](docs/demo.gif)

## The exercise I chose and why

I built a basic quiz app and covered all five core requirements, plus one optional feature: **randomized question order**.

I chose to keep the scope small and spend the time on code quality, testing and user experience instead of adding many features.

## What I built

- 10 JavaScript questions loaded dynamically from an array of objects (`src/data/questions.js`)
- Two question types: multiple-choice and true/false
- Instant feedback after every answer: correct/incorrect, the correct answer and a short explanation
- Final score and percentage, plus a review of the questions answered wrongly
- Optional randomized question order (a checkbox on the start screen, on by default)
- Progress bar and running score
- Responsive layout, keyboard-friendly (Tab/Enter), focus moves to the new content after each step for screen readers

## How to run

Requires Node.js 20 or newer.

```
npm install
npm run dev     # open the URL shown in the terminal (usually http://localhost:5173)
npm test        # run the test suites
npm run build   # production build
```

## Code structure

```
src/
  data/questions.js   question bank (the predefined dataset)
  core/shuffle.js     Fisher-Yates shuffle (does not mutate its input)
  core/Quiz.js        Quiz class: order, answers, score. No DOM code.
  ui/render.js        screens: start, question, results. Rendering only.
  app.js              connects Quiz and UI
  main.js             entry point
  styles.css
tests/
  quiz.test.js            functional tests for Quiz
  shuffle.test.js         functional tests for shuffle
  integration/flow.test.js  question bank + Quiz, full runs
  integration/app.test.js   Quiz + UI + app in jsdom (clicking through the quiz)
```

The key decision is separating logic from UI. `Quiz` knows nothing about the DOM, so it is easy to test. `render.js` never changes quiz state, it only draws it and calls handlers. `app.js` is the only place that connects the two.

## Testing

Run with `npm test` (Vitest + jsdom): 4 test files, 25 tests.

- **Functional:** `Quiz` (scoring, validation, answer rules, ordering) and `shuffle` (no mutation, same items, deterministic with an injected random function)
- **Integration:** the real question bank is validated and played end to end; the whole app is exercised in jsdom by clicking through start, answering, feedback, results and restart

## Decisions and assumptions

- Questions are a local array so the app works offline and is easy to demo.
- `random` is injected into `shuffle` and `Quiz`, which makes randomized behaviour testable.
- A question can only be answered once, and you cannot skip ahead; `Quiz` enforces this and throws otherwise.
- Question text is rendered with DOM APIs (no `innerHTML`), so questions cannot inject HTML.
- No score persistence: a score only matters inside one session.

## Libraries

- [Vite](https://vite.dev): dev server and build tool
- [Vitest](https://vitest.dev) and [jsdom](https://github.com/jsdom/jsdom): testing (dev dependencies only)

No runtime dependencies and no external APIs.

## Feedback and notes

- Testing the shuffle was tricky because the result is random. I solved it by passing the random function in as a parameter rather than using Math.random, so tests can use a fixed value.
- I kept the app simple and left out timers, categories and a leaderboard.

## What I would add with more time

- Question categories and a category picker
- A per-question timer
- Loading questions from an external API, falling back to the local bank when offline
