// Quiz Data
// Correct Answer represents the index of the right option
const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language",
    ],
    correctAnswer: 0,
    explanation:
      "HTML stands for Hyper Text Markup Language, the standard markup language for creating web pages.",
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["text-style", "font-style", "text-size", "font-size"],
    correctAnswer: 3,
    explanation:
      "The 'font-size' property is used to change the size of the text in CSS.",
  },
  {
    question: "Inside which HTML element do we put the JavaScript?",
    options: ["<javascript>", "<js>", "<script>", "<scripting>"],
    correctAnswer: 2,
    explanation:
      "The <script> tag is used to embed or reference executable code; this is typically used to embed or refer to JavaScript code.",
  },
  {
    question: "How do you declare a JavaScript variable?",
    options: [
      "v carName;",
      "variable carName;",
      "var carName;",
      "declare carName;",
    ],
    correctAnswer: 2,
    explanation:
      "In older JavaScript, 'var' is used. Modern JS also uses 'let' and 'const', but 'var' is the correct choice among these options.",
  },
];

// Application State Variables
let currentQuestionIndex = 0;
let score = 0;

// Seelct DOM Elements
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const feedbackDiv = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

// Elements for the result screen
const scoreText = document.getElementById("scoreText");
const totalText = document.getElementById("totalText");
const scoreMessage = document.getElementById("scoreMessage");
const restartBtn = document.getElementById("restartBtn");

// Load a Question
function loadQuestion() {
  // Reset the screen for the new question
  resetUI();

  // Get the current question
  const currentQuestion = quizData[currentQuestionIndex];

  // Update Progress Bar & Text
  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
  progressBar.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;

  // Populate the question text
  questionText.textContent = currentQuestion.question;

  // Create a button for each option
  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");

    // Add event listener to handle the user's selection
    button.addEventListener("click", () => selectAnswer(index, button));

    optionsContainer.appendChild(button);
  });
}

// Handle User Selection
function selectAnswer(selectedIndex, selectedButton) {
  const currentQuestion = quizData[currentQuestionIndex];
  const isCorrect = selectedIndex === currentQuestion.correctAnswer;

  // Disable all buttons so the user can't click twice
  const allButtons = optionsContainer.querySelectorAll(".option-btn");
  allButtons.forEach((btn) => btn.classList.add("disabled"));

  // If answer correct then add correct class and show greeen, else add wrong class and show red
  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");
    // Highlight the correct answer to show the user what they missed
    allButtons[currentQuestion.correctAnswer].classList.add("correct");
  }

  // Show the explanation
  feedbackDiv.textContent = currentQuestion.explanation;
  feedbackDiv.classList.remove("hidden");

  // Show the "Next" button
  nextBtn.classList.remove("hidden");
}

// Navigate to Next Question or Finish
function handleNextButton() {
  currentQuestionIndex++;

  // If questions are left then go on, else give the results
  if (currentQuestionIndex < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

// Final Results Screen
function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreText.textContent = score;
  totalText.textContent = quizData.length;

  // feedback message based on score
  const percentage = (score / quizData.length) * 100;
  if (percentage === 100) {
    scoreMessage.textContent = "Perfect score! You're a coding master!";
  } else if (percentage >= 50) {
    scoreMessage.textContent = "Good job! You passed the quiz.";
  } else {
    scoreMessage.textContent = "Keep practicing! You'll get it next time.";
  }
}

// clear the screen between questions
function resetUI() {
  optionsContainer.innerHTML = ""; // Clear old buttons
  feedbackDiv.classList.add("hidden"); // Hide explanation
  nextBtn.classList.add("hidden"); // Hide next button
}

// Restart Quiz
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
}

// Event Listeners for primary buttons
nextBtn.addEventListener("click", handleNextButton);
restartBtn.addEventListener("click", restartQuiz);

// Start the quiz for the first time
loadQuestion();
