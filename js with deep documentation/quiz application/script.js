const questions = [
  {
    question: "which is largest animal in the world?",
    answer: [
      { text: "Shark", correct: false },
      { text: "Blue whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Girafee", correct: false },
    ],
  },
  {
    question: "which is largest time in the world?",
    answer: [
      { text: "big flage", correct: false },
      { text: "blue area islamabad", correct: true },
      { text: "green field", correct: false },
      { text: "indonesia", correct: false },
    ],
  },
  {
    question: "which is largest vegetable in the world?",
    answer: [
      { text: "kalhari", correct: false },
      { text: "gobi", correct: false },
      { text: " sahara", correct: false },
      { text: "antartica", correct: true },
    ],
  },
  {
    question: "which is smallest continent in the world?",
    answer: [
      { text: "asia", correct: false },
      { text: "australia", correct: true },
      { text: "arctic", correct: false },
      { text: "Africa", correct: false },
    ],
  },
];

const question = document.querySelector(".question");
const next = document.querySelector(".next");
const buttonbox = document.querySelector(".buttonouter");

let currentquestionIndex = 0;
let score = 0;

function startQuiz() {
  score = 0;
  currentquestionIndex = 0;
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentquestion = questions[currentquestionIndex];
  let questionNo = currentquestionIndex + 1;
  question.innerHTML = `${questionNo}. ${currentquestion.question}`;

  currentquestion.answer.forEach((answer) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    buttonbox.appendChild(button);
  });
}

function resetState() {
  next.style.display = "none";
  while (buttonbox.firstChild) {
    buttonbox.removeChild(buttonbox.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(buttonbox.children).forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
  });

  next.style.display = "block";
}

next.addEventListener("click", () => {
  currentquestionIndex++;
  if (currentquestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  question.innerHTML = `You scored ${score} out of ${questions.length}!`;
  next.innerText = "Play Again";
  next.classList.add("next");
  next.style.display = "block";
  next.addEventListener("click", startQuiz);
}

startQuiz();
