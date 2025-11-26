const questions = [
  {
    questions: "What is the capital of France?",
    answers: [
      {
        Text: "Berlin",
        correct: false,
      },
      {
        Text: "Madrid",
        correct: false,
      },
      {
        Text: "london",
        correct: false,
      },

      {
        Text: "Paris",
        correct: true,
      },
    ],
  },

  {
    questions: "What is the smallest containent in the world?",
    answers: [
      {
        Text: "Asia",
        correct: false,
      },
      {
        Text: "Arctic",
        correct: false,
      },
      {
        Text: "Africa",
        correct: false,
      },

      {
        Text: "Australia",
        correct: true,
      },
    ],
  },
  {
    questions: "What is the largest desert in the world?",
    answers: [
      {
        Text: "kalahari",
        correct: false,
      },
      {
        Text: "gobi",
        correct: false,
      },
      {
        Text: "Sahara",
        correct: true,
      },
      {
        Text: "Antarctic",
        correct: false,
      },
    ],
  },
  {
    questions: "Who is the bigest animal in the world?",
    answers: [
      {
        Text: "Blue whale",
        correct: true,
      },
      {
        Text: "Elephant",
        correct: false,
      },
      {
        Text: "Giraffe",
        correct: false,
      },

      {
        Text: "king kong",
        correct: false,
      },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");
const scoreText = document.getElementById("score-text");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.questions;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.Text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}
function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
  });
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  document.querySelector(".quiz").style.display = "none";
  scoreContainer.style.display = "block";
  const wrongAnswers = questions.length - score;
  scoreText.innerHTML = `आपका Score: <strong>${score}</strong> / ${questions.length}<br>
  <span style="color: green;">सही: ${score}</span> | <span style="color: red;">गलत: ${wrongAnswers}</span>`;
}

restartButton.addEventListener("click", () => {
  document.querySelector(".quiz").style.display = "block";
  scoreContainer.style.display = "none";
  startQuiz();
});

startQuiz();
