import { shuffle } from "./shuffle.js";

export class Quiz {
  /**
   * @param {Array} questions  the question bank (it is copied, never modified)
   * @param {{ randomize?: boolean, random?: () => number }} options
   */
  constructor(questions, { randomize = true, random = Math.random } = {}) {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("A quiz needs at least one question.");
    }
    this.questions = randomize ? shuffle(questions, random) : [...questions];
    this.index = 0;
    this.results = [];
  }

  get total() {
    return this.questions.length;
  }

  get score() {
    return this.results.filter((r) => r.correct).length;
  }

  get isFinished() {
    return this.index >= this.total;
  }

  get current() {
    return this.isFinished ? null : this.questions[this.index];
  }

  get percentage() {
    return Math.round((this.score / this.total) * 100);
  }

  get mistakes() {
    return this.results.filter((r) => !r.correct);
  }

  /**
   * Records the learner's answer for the current question.
   * @param {number|boolean} choice  option index, or true/false
   * @returns {{ correct: boolean, choice: number|boolean, correctAnswer: number|boolean, explanation: string }}
   */
  submit(choice) {
    const question = this.current;
    if (!question) throw new Error("The quiz is already finished.");
    if (this.results.length > this.index)
      throw new Error("This question was already answered.");
    if (!this.#isValidChoice(question, choice))
      throw new Error("Invalid answer for this question.");

    const result = {
      questionId: question.id,
      choice,
      correct: choice === question.answer,
      correctAnswer: question.answer,
      explanation: question.explanation ?? "",
    };
    this.results.push(result);
    return result;
  }

  /** Moves to the next question. Only allowed after the current one is answered. */
  next() {
    if (this.isFinished) throw new Error("The quiz is already finished.");
    if (this.results.length <= this.index)
      throw new Error("Answer the question first.");
    this.index += 1;
    return this.current;
  }

  #isValidChoice(question, choice) {
    if (question.type === "true-false") return typeof choice === "boolean";
    return (
      Number.isInteger(choice) &&
      choice >= 0 &&
      choice < question.options.length
    );
  }
}
