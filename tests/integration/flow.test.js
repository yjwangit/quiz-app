import { describe, it, expect } from "vitest";
import { questions } from "../../src/data/questions.js";
import { Quiz } from "../../src/core/Quiz.js";

/** Plays every question, choosing the answer with `pick(question)`. */
function playAll(quiz, pick) {
  while (!quiz.isFinished) {
    quiz.submit(pick(quiz.current));
    quiz.next();
  }
}

describe("built-in question bank", () => {
  it("has unique ids and non-empty text", () => {
    const ids = questions.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    questions.forEach((q) => expect(q.text.trim()).not.toBe(""));
  });

  it("contains both question types", () => {
    const types = new Set(questions.map((q) => q.type));
    expect(types).toEqual(new Set(["multiple-choice", "true-false"]));
  });

  it("has a valid answer for every question", () => {
    for (const q of questions) {
      if (q.type === "true-false") {
        expect(typeof q.answer).toBe("boolean");
      } else {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
      }
    }
  });
});

describe("complete quiz run with the real question bank", () => {
  it("scores 100% when every answer is correct, in fixed order", () => {
    const quiz = new Quiz(questions, { randomize: false });
    playAll(quiz, (q) => q.answer);
    expect(quiz.isFinished).toBe(true);
    expect(quiz.score).toBe(questions.length);
    expect(quiz.percentage).toBe(100);
    expect(quiz.mistakes).toHaveLength(0);
  });

  it("still scores 100% and asks every question once when the order is randomized", () => {
    for (let run = 0; run < 10; run++) {
      const quiz = new Quiz(questions, { randomize: true });
      const asked = [];
      playAll(quiz, (q) => {
        asked.push(q.id);
        return q.answer;
      });
      expect(quiz.score).toBe(questions.length);
      expect(new Set(asked).size).toBe(questions.length);
    }
  });

  it("scores 0 and lists every question as a mistake when all answers are wrong", () => {
    const quiz = new Quiz(questions, { randomize: true });
    playAll(quiz, (q) =>
      q.type === "true-false" ? !q.answer : (q.answer + 1) % q.options.length,
    );
    expect(quiz.score).toBe(0);
    expect(quiz.percentage).toBe(0);
    expect(quiz.mistakes).toHaveLength(questions.length);
  });
});
