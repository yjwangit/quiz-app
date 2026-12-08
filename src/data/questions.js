export const questions = [
  {
    id: 1,
    type: "multiple-choice",
    text: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 1,
    explanation:
      "`let` is block-scoped and can be reassigned. `const` cannot be reassigned.",
  },
  {
    id: 2,
    type: "true-false",
    text: 'In JavaScript, `typeof null` returns "null".',
    answer: false,
    explanation:
      'It returns "object". This is a long-standing quirk of the language.',
  },
  {
    id: 3,
    type: "multiple-choice",
    text: "What does `Array.prototype.map` return?",
    options: [
      "The original array",
      "A new array",
      "A single value",
      "undefined",
    ],
    answer: 1,
    explanation:
      "`map` returns a new array with the results of calling the callback on every item.",
  },
  {
    id: 4,
    type: "true-false",
    text: "`===` compares values without converting their types.",
    answer: true,
    explanation: "`===` is strict equality: no type coercion happens.",
  },
  {
    id: 5,
    type: "multiple-choice",
    text: "Which method converts a JSON string into a JavaScript object?",
    options: ["JSON.stringify", "JSON.convert", "Object.from", "JSON.parse"],
    answer: 3,
    explanation:
      "`JSON.parse` turns a JSON string into an object. `JSON.stringify` does the reverse.",
  },
  {
    id: 6,
    type: "true-false",
    text: "A Promise can be in three states: pending, fulfilled and rejected.",
    answer: true,
    explanation:
      "A promise starts pending, then settles as fulfilled or rejected.",
  },
  {
    id: 7,
    type: "multiple-choice",
    text: "What is the result of `[1, 2, 3].includes(2)`?",
    options: ["2", "1", "true", "false"],
    answer: 2,
    explanation:
      "`includes` returns a boolean: true if the value is found in the array.",
  },
  {
    id: 8,
    type: "true-false",
    text: "Arrow functions have their own `this` binding.",
    answer: false,
    explanation: "Arrow functions use the `this` of the surrounding scope.",
  },
  {
    id: 9,
    type: "multiple-choice",
    text: "Which statement correctly waits for a promise inside an async function?",
    options: [
      "await promise",
      "wait promise",
      "promise.sync()",
      "pause promise",
    ],
    answer: 0,
    explanation: "`await` pauses the async function until the promise settles.",
  },
  {
    id: 10,
    type: "multiple-choice",
    text: "What does `Array.prototype.filter` do?",
    options: [
      "Changes every item in place",
      "Returns items that pass a test",
      "Sorts the array",
      "Removes the first item",
    ],
    answer: 1,
    explanation:
      "`filter` returns a new array with only the items for which the callback is truthy.",
  },
];
