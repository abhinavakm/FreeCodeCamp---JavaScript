
const questions = [
  {
    category: "Science",
    question: "What is the chemical symbol for water?",
    choices: ["H2O", "CO2", "O2"],
    answer: "H2O"
  },
  {
    category: "Technology",
    question: "What does CPU stand for?",
    choices: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility"],
    answer: "Central Processing Unit"
  },
  {
    category: "Geography",
    question: "What is the capital of Japan?",
    choices: ["Seoul", "Tokyo", "Beijing"],
    answer: "Tokyo"
  },
  {
    category: "Programming",
    question: "Which keyword declares a constant in JavaScript?",
    choices: ["var", "let", "const"],
    answer: "const"
  },
  {
    category: "Mathematics",
    question: "What is 8 multiplied by 7?",
    choices: ["54", "56", "64"],
    answer: "56"
  }
];

function getRandomQuestion(questions) {
  let randomIndex = Math.floor(Math.random() * questions.length);

  return questions[randomIndex];
}

function getRandomComputerChoice(choices) {
  let randomIndex = Math.floor(Math.random() * choices.length);

  return choices[randomIndex];
}

function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  }

  return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}
