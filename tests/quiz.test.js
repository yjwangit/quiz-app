import { describe, it, expect } from "vitest";
import { Quiz } from "../src/core/Quiz.js";

const bank = [
  {
    id: 1,
    type: "multiple-choice",
    text: "Q1",
    options: ["a", "b", "c"],
    answer: 1,
  },
  { id: 2, type: "true-false", text: "Q2", answer: true },
  { id: 3, type: "true-false", text: "Q3", answer: false },
];

const ordered = () => new Quiz(bank, { randomize: false });

describe("Quiz", () => {
  it("rejects an empty question bank", () => {
    expect(() => new Quiz([])).toThrow();
  });

  it("starts at the first question with a score of 0", () => {
    const quiz = ordered();
    expect(quiz.current.id).toBe(1);
    expect(quiz.total).toBe(3);
    expect(quiz.score).toBe(0);
  });

  it("marks a correct answer and reports it", () => {
    const quiz = ordered();
    const result = quiz.submit(1);
    expect(result.correct).toBe(true);
    expect(quiz.score).toBe(1);
  });

  it("marks a wrong answer and exposes the correct one", () => {
    const quiz = ordered();
    const result = quiz.submit(0);
    expect(result.correct).toBe(false);
    expect(result.correctAnswer).toBe(1);
    expect(quiz.mistakes).toHaveLength(1);
  });

  it("supports true/false questions", () => {
    const quiz = ordered();
    quiz.submit(1);
    quiz.next();
    expect(quiz.submit(true).correct).toBe(true);
  });

  it("does not allow answering twice or skipping ahead", () => {
    const quiz = ordered();
    expect(() => quiz.next()).toThrow();
    quiz.submit(1);
    expect(() => quiz.submit(1)).toThrow();
  });

  it("rejects invalid answers", () => {
    const quiz = ordered();
    expect(() => quiz.submit(99)).toThrow();
    expect(() => quiz.submit("b")).toThrow();
  });

  it("finishes after the last question and computes the percentage", () => {
    const quiz = ordered();
    quiz.submit(1);
    quiz.next();
    quiz.submit(true);
    quiz.next();
    quiz.submit(true); // wrong
    quiz.next();
    expect(quiz.isFinished).toBe(true);
    expect(quiz.current).toBeNull();
    expect(quiz.score).toBe(2);
    expect(quiz.percentage).toBe(67);
  });

  it("keeps the original order when randomize is off", () => {
    expect(ordered().questions.map((q) => q.id)).toEqual([1, 2, 3]);
  });

  it("changes the order when randomize is on (random function injected)", () => {
    const quiz = new Quiz(bank, { randomize: true, random: () => 0 });
    expect(quiz.questions.map((q) => q.id)).toEqual([2, 3, 1]);
  });

  it("does not modify the original question bank", () => {
    const copy = JSON.parse(JSON.stringify(bank));
    new Quiz(bank, { randomize: true });
    expect(bank).toEqual(copy);
  });
});
