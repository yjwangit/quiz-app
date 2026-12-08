import { questions as builtInQuestions } from "./data/questions.js";
import { Quiz } from "./core/Quiz.js";
import { renderStart, renderQuestion, renderResults } from "./ui/render.js";

/**
 * Connects the Quiz logic to the screens.
 * `bank` and `random` can be injected so the app is easy to test.
 */
export function createApp(
  root,
  { bank = builtInQuestions, random = Math.random } = {},
) {
  let quiz = null;

  function showStart() {
    renderStart(root, { total: bank.length, onStart: start });
  }

  function start({ randomize }) {
    quiz = new Quiz(bank, { randomize, random });
    showQuestion();
  }

  function showQuestion(feedback = null) {
    renderQuestion(root, quiz, {
      feedback,
      onAnswer: (choice) => showQuestion(quiz.submit(choice)),
      onNext: () => {
        quiz.next();
        if (quiz.isFinished) showResults();
        else showQuestion();
      },
    });
  }

  function showResults() {
    renderResults(root, quiz, { onRestart: showStart });
  }

  showStart();
}
