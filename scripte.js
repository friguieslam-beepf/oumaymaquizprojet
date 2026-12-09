const questions = [
    {
        question: "Quel est le sport le plus populaire au monde ?",
        answers: ["Basketball", "Football", "Tennis", "Natation"],
        correct: "Football"
    },
    {
        question: "Quelle est la capitale de la France ?",
        answers: ["Rome", "Madrid", "Paris", "Londres"],
        correct: "Paris"
    },
    {
        question: "Combien de jours y a-t-il dans une semaine ?",
        answers: ["5", "6", "7", "8"],
        correct: "7"
    },
    {
        question: "Quelle planète est appelée la planète rouge ?",
        answers: ["Mars", "Jupiter", "Vénus", "Saturne"],
        correct: "Mars"
    },
    {
        question: "Combien font 8 x 7 ?",
        answers: ["48", "54", "56", "64"],
        correct: "56"
    }
];

let currentQuestion = 0;
let scoreValue = 0;
let timeLeft = 15;
let timerInterval;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionNumber = document.getElementById("question-number");
const questionTitle = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const timerText = document.getElementById("timer");
const scoreText = document.getElementById("score");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    clearInterval(timerInterval);
    currentQuestion = 0;
    scoreValue = 0;

    startScreen.hidden = true;
    resultScreen.hidden = true;
    quizScreen.hidden = false;

    showQuestion();
}

function showQuestion() {
    answered = false;
    nextBtn.disabled = true;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) +
        " / " + questions.length;

    questionTitle.textContent = q.question;
    answersContainer.innerHTML = "";

    q.answers.forEach(function(answer) {
        const button = document.createElement("button");
        button.textContent = answer;

        button.addEventListener("click", function() {
            selectAnswer(answer);
        });

        answersContainer.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 15;
    timerText.textContent = "Temps : " + timeLeft + " secondes";

    timerInterval = setInterval(function() {
        timeLeft--;

        timerText.textContent =
            "Temps : " + timeLeft + " secondes";

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectAnswer(null);
        }
    }, 1000);
}

function selectAnswer(selected) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const correct = questions[currentQuestion].correct;
    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.disabled = true;

        if (button.textContent === correct) {
            button.style.background = "#d6f5df";
            button.style.borderColor = "#269b50";
        } else if (button.textContent === selected) {
            button.style.background = "#ffdede";
            button.style.borderColor = "#e04444";
        }
    });

    if (selected === correct) {
        scoreValue++;
        timerText.textContent = "Bonne réponse !";
    } else {
        timerText.textContent = "La bonne réponse est : " + correct;
    }

    nextBtn.disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);

    quizScreen.hidden = true;
    resultScreen.hidden = false;

    let bestScore = Number(localStorage.getItem("bestScore")) || 0;

    if (scoreValue > bestScore) {
        bestScore = scoreValue;
        localStorage.setItem("bestScore", bestScore);
    }

    scoreText.textContent =
        "Votre score : " + scoreValue + " / " +
        questions.length + " | Meilleur score : " + bestScore;
}