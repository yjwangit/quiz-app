import { describe, it, expect, beforeEach } from "vitest";
import { createApp } from "../../src/app.js";

const bank = [
  {
    id: 1,
    type: "multiple-choice",
    text: "Pick b",
    options: ["a", "b", "c"],
    answer: 1,
    explanation: "b is right",
  },
  { id: 2, type: "true-false", text: "Is it true?", answer: true },
];

let root;

function setup(options = {}) {
  document.body.innerHTML = '<main id="app"></main>';
  root = document.getElementById("app");
  createApp(root, { bank, ...options });
}

function startQuiz({ randomize }) {
  root.querySelector('input[name="randomize"]').checked = randomize;
  root.querySelector(".start-btn").click();
}

beforeEach(() => setup());

describe("quiz app", () => {
  it("shows the start screen with randomize on by default", () => {
    expect(root.textContent).toContain("2 questions");
    expect(root.querySelector('input[name="randomize"]').checked).toBe(true);
  });

  it("plays a full quiz: question, feedback, next, results, restart", () => {
    startQuiz({ randomize: false });

    // Question 1 (multiple choice): answer wrongly
    expect(root.textContent).toContain("Question 1 of 2");
    expect(root.textContent).toContain("Pick b");
    root.querySelectorAll(".option")[0].click();

    const feedback = root.querySelector(".feedback");
    expect(feedback.textContent).toContain("Incorrect.");
    expect(feedback.textContent).toContain("Correct answer: b");
    expect(feedback.textContent).toContain("b is right");
    expect([...root.querySelectorAll(".option")].every((b) => b.disabled)).toBe(
      true,
    );

    root.querySelector(".next-btn").click();

    // Question 2 (true/false): answer correctly
    expect(root.textContent).toContain("Question 2 of 2");
    const buttons = root.querySelectorAll(".option");
    expect(buttons).toHaveLength(2);
    buttons[0].click();
    expect(root.querySelector(".feedback").textContent).toContain("Correct!");
    expect(root.querySelector(".next-btn").textContent).toBe("See results");
    root.querySelector(".next-btn").click();

    // Results
    expect(root.querySelector(".result-score").textContent).toBe("1 / 2");
    expect(root.textContent).toContain("50% correct");
    expect(root.textContent).toContain("Review your mistakes");
    expect(root.textContent).toContain("Pick b");

    // Restart goes back to the start screen
    root.querySelector(".restart-btn").click();
    expect(root.querySelector(".start-btn")).not.toBeNull();
  });

  it("keeps the original order when randomize is unchecked", () => {
    setup({ random: () => 0 });
    startQuiz({ randomize: false });
    expect(root.textContent).toContain("Pick b");
  });

  it("shuffles the question order when randomize is checked", () => {
    // random() => 0 moves the first item to the end, so the second question comes first
    setup({ random: () => 0 });
    startQuiz({ randomize: true });
    expect(root.textContent).toContain("Is it true?");
    expect(root.textContent).not.toContain("Pick b");
  });
});
