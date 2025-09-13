const questions = [
  {
    question: "Weti you chop?",
    options: [
      "rice",
      "beans",
      "koki",
      "equand"
    ],
    answer: 0
  },
  {
    question: "Weti you cook today?",
    options: ["eru", "rice", "koki", "ndole"],
    answer: 2
  },
  {
    question: "you dey go na which gym?",
    options: ["simbock", "nsimeyong", "jouvence", "tkc"],
    answer: 3
  }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.textContent = option;
    li.className = "list-group-item list-group-item-action bg-dark text-light";
    li.addEventListener("click", () => selectAnswer(index, li));
    optionsElement.appendChild(li);
  });
}

function resetState() {
  nextButton.disabled = true;
  optionsElement.innerHTML = "";
}

function selectAnswer(index, li) {
  const correctIndex = questions[currentQuestionIndex].answer;

  if (index === correctIndex) {
    li.classList.add("list-group-item-success");
    score++;
  } else {
    li.classList.add("list-group-item-danger");
  }

  Array.from(optionsElement.children).forEach((item, idx) => {
    item.classList.add(idx === correctIndex ? "list-group-item-success" : "list-group-item-danger");
    item.style.pointerEvents = "none"; // disable further clicks
  });

  nextButton.disabled = false;
}

function showResult() {
  quizContainer.style.display = "none";
  resultElement.textContent = `You scored ${score} out of ${questions.length}!`;
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

nextButton.addEventListener("click", nextQuestion);

const quizContainer = document.getElementById("quiz-container");
showQuestion();
