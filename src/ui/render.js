/**
 * Rendering only: these functions draw a screen and call the handlers they are given.
 * They never change quiz state themselves.
 * Text is added with append (never innerHTML), so question text cannot inject HTML.
 */

/** Tiny element builder: h("button", { className: "x", onClick: fn }, "Label") */
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "className") el.className = value;
    else if (key === "disabled") el.disabled = true;
    else if (key.startsWith("on"))
      el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat()) {
    if (child === undefined || child === null || child === false) continue;
    el.append(child);
  }
  return el;
}

/** Replaces the screen and moves focus to the element marked data-autofocus (for screen readers). */
function mount(root, ...nodes) {
  root.replaceChildren(...nodes);
  const target = root.querySelector("[data-autofocus]");
  if (target) {
    target.setAttribute("tabindex", "-1");
    target.focus();
  }
}

/** Human-readable text of an answer value, for feedback and review. */
function answerLabel(question, value) {
  if (question.type === "true-false") return value ? "True" : "False";
  return question.options[value];
}

export function renderStart(root, { total, onStart }) {
  const form = h(
    "form",
    {
      className: "card",
      onSubmit: (event) => {
        event.preventDefault();
        onStart({ randomize: new FormData(form).get("randomize") !== null });
      },
    },
    h("h1", { "data-autofocus": true }, "JavaScript Quiz"),
    h(
      "p",
      { className: "muted" },
      `${total} questions, multiple-choice and true/false, with instant feedback.`,
    ),
    h(
      "label",
      { className: "toggle" },
      h("input", { type: "checkbox", name: "randomize", checked: true }),
      h("span", {}, "Randomize question order"),
    ),
    h(
      "button",
      { className: "primary start-btn", type: "submit" },
      "Start quiz",
    ),
  );
  mount(root, form);
}

export function renderQuestion(
  root,
  quiz,
  { feedback = null, onAnswer, onNext },
) {
  const question = quiz.current;
  const answered = quiz.results.length;

  const optionButton = (label, value) => {
    let state = "";
    let mark = "";
    if (feedback) {
      if (value === feedback.correctAnswer) {
        state = " correct";
        mark = " ✓";
      } else if (value === feedback.choice) {
        state = " incorrect";
        mark = " ✗";
      }
    }
    return h(
      "button",
      {
        className: `option${state}`,
        type: "button",
        disabled: Boolean(feedback),
        onClick: () => onAnswer(value),
      },
      label + mark,
    );
  };

  const choices =
    question.type === "true-false"
      ? [optionButton("True", true), optionButton("False", false)]
      : question.options.map((text, i) => optionButton(text, i));

  const feedbackPanel =
    feedback &&
    h(
      "div",
      {
        className: `feedback ${feedback.correct ? "is-correct" : "is-incorrect"}`,
        "data-autofocus": true,
      },
      h("strong", {}, feedback.correct ? "Correct!" : "Incorrect."),
      !feedback.correct &&
        h(
          "p",
          {},
          `Correct answer: ${answerLabel(question, feedback.correctAnswer)}`,
        ),
      feedback.explanation && h("p", {}, feedback.explanation),
    );

  const isLast = quiz.index === quiz.total - 1;

  mount(
    root,
    h(
      "section",
      { className: "card" },
      h(
        "div",
        { className: "progress-row" },
        h("span", {}, `Question ${quiz.index + 1} of ${quiz.total}`),
        h("span", {}, `Score: ${quiz.score}`),
      ),
      h(
        "div",
        {
          className: "progress",
          role: "progressbar",
          "aria-valuemin": "0",
          "aria-valuemax": String(quiz.total),
          "aria-valuenow": String(answered),
        },
        h("div", {
          className: "progress-fill",
          style: `width: ${(answered / quiz.total) * 100}%`,
        }),
      ),
      h(
        "h2",
        { className: "question", "data-autofocus": !feedback },
        question.text,
      ),
      h("div", { className: "options" }, choices),
      feedbackPanel,
      feedback &&
        h(
          "button",
          { className: "primary next-btn", type: "button", onClick: onNext },
          isLast ? "See results" : "Next question",
        ),
    ),
  );
}

export function renderResults(root, quiz, { onRestart }) {
  const pct = quiz.percentage;

  const review = quiz.mistakes.map((result) => {
    const question = quiz.questions.find((q) => q.id === result.questionId);
    return h(
      "li",
      { className: "review-item" },
      h("p", { className: "review-question" }, question.text),
      h("p", {}, `Your answer: ${answerLabel(question, result.choice)}`),
      h(
        "p",
        {},
        `Correct answer: ${answerLabel(question, result.correctAnswer)}`,
      ),
      result.explanation && h("p", { className: "muted" }, result.explanation),
    );
  });

  mount(
    root,
    h(
      "section",
      { className: "card" },
      h("h1", { "data-autofocus": true }, "Quiz complete"),
      h("p", { className: "result-score" }, `${quiz.score} / ${quiz.total}`),
      h("p", {}, `${pct}% correct`),
      review.length > 0
        ? h(
            "div",
            {},
            h("h2", {}, "Review your mistakes"),
            h("ul", { className: "review" }, review),
          )
        : h("p", { className: "muted" }, "You did not miss a single question."),
      h(
        "button",
        {
          className: "primary restart-btn",
          type: "button",
          onClick: onRestart,
        },
        "Play again",
      ),
    ),
  );
}
