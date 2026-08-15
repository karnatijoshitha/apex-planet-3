
const questions = [

    {
        question: "Which language is used to structure a webpage?",

        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "Python"
        ],

        answer: "HTML"
    },

    {
        question: "Which language is used to style a webpage?",

        options: [
            "HTML",
            "CSS",
            "Java",
            "Python"
        ],

        answer: "CSS"
    },

    {
        question: "Which language is used to make webpages interactive?",

        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],

        answer: "JavaScript"
    },

    {
        question: "Which method is used to fetch data from an API?",

        options: [
            "getData()",
            "fetch()",
            "api()",
            "requestData()"
        ],

        answer: "fetch()"
    }

];


let currentQuestion = 0;

let score = 0;

let answerSelected = false;


const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const nextButton =
    document.getElementById("nextBtn");

const resultElement =
    document.getElementById("result");


/* Display Question */

function showQuestion() {

    answerSelected = false;

    const question = questions[currentQuestion];

    questionElement.textContent =
        question.question;

    optionsElement.innerHTML = "";

    question.options.forEach(function(option) {

        const button =
            document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.addEventListener(
            "click",
            function() {

                checkAnswer(
                    option,
                    button
                );

            }
        );

        optionsElement.appendChild(button);

    });

}


/* Check Answer */

function checkAnswer(selectedAnswer, button) {

    if (answerSelected) {
        return;
    }

    answerSelected = true;

    const correctAnswer =
        questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {

        score++;

        button.style.backgroundColor =
            "green";

        button.style.color =
            "white";

        resultElement.textContent =
            "Correct Answer!";

    } else {

        button.style.backgroundColor =
            "red";

        button.style.color =
            "white";

        resultElement.textContent =
            "Wrong Answer! Correct answer: "
            + correctAnswer;
    }

}


/* Next Question */

nextButton.addEventListener(
    "click",
    function() {

        if (!answerSelected) {

            alert(
                "Please select an answer first."
            );

            return;
        }

        currentQuestion++;

        resultElement.textContent = "";

        if (
            currentQuestion <
            questions.length
        ) {

            showQuestion();

        } else {

            questionElement.textContent =
                "🎉 Quiz Completed!";

            optionsElement.innerHTML = "";

            nextButton.style.display =
                "none";

            resultElement.textContent =
                "Your Score: "
                + score
                + " / "
                + questions.length;
        }

    }
);


/* Start Quiz */

showQuestion();



/* =========================
   EXTERNAL API
   RANDOM JOKE API
========================= */

const jokeButton =
    document.getElementById("jokeBtn");

const jokeText =
    document.getElementById("jokeText");


jokeButton.addEventListener(
    "click",
    getJoke
);


async function getJoke() {

    jokeText.textContent =
        "Loading joke...";

    try {

        const response =
            await fetch(
                "https://official-joke-api.appspot.com/random_joke"
            );

        if (!response.ok) {

            throw new Error(
                "Unable to fetch joke"
            );

        }

        const data =
            await response.json();

        jokeText.textContent =
            data.setup
            + " "
            + data.punchline;

    }

    catch (error) {

        jokeText.textContent =
            "Sorry! Unable to load a joke.";

        console.error(error);

    }

}