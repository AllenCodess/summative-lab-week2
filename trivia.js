import { input } from '@inquirer/prompts';
import chalk from 'chalk';

const questions = [
  { question: "What is 2+2?", options: ["3", "4", "5"], answer: "4" },
  { question: "Capital of France?", options: ["Paris", "Rome", "Berlin"], answer: "Paris" },
];

let userScore = { correct: 0, incorrect: 0 };

async function askQuestion(qObj) {
  console.log(chalk.cyan(qObj.question));
  qObj.options.forEach((opt, i) => console.log(`${i + 1}. ${opt}`));

  const timer = setTimeout(() => {
    console.log(chalk.red("Time's up!"));
    userScore.incorrect++;
  }, 10000); // 10 seconds per question

  const answer = await input({ message: "Your answer:" });
  clearTimeout(timer);

  if (answer === qObj.answer) {
    console.log(chalk.green("Correct!"));
    userScore.correct++;
  } else {
    console.log(chalk.red(`Incorrect! The answer was: ${qObj.answer}`));
    userScore.incorrect++;
  }
}

async function startGame() {
  for (const q of questions) {
    await askQuestion(q);
  }
  console.log(chalk.yellow(`Game Over! Correct: ${userScore.correct}, Incorrect: ${userScore.incorrect}`));
}

startGame();