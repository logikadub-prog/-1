// Cкопіюй код з минулого уроку
document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
    const questions = [
        {
            question: "Яка марка автомобіля має емблему у вигляді чотирьох переплетених кілець?",
            answers: ["BMW", "Audi", "Mercedes-Benz", "Volkswagen"],
            correct: 1
        },
           {
            question: "що треба робити при тумані",
            answers: ["снизить швидкість і включить фари", "їхать як можно бистріше",],
            correct: 0
        },
         {
            question: "що робить якщо вилетів з моста у воду в машині?",
            answers: ["питаться вилезти і вибить двері!", "ждать поки машина опуститься на дно. токо тоді давлення позволить відкрить двері."],
            correct: 1
        },
             {
            question: "Що означає абревіатура ABS в автомобілі?",
            answers: ["Автоматична система безпеки", " Антиблокувальна система гальм", "Адаптивний блок швидкості", "Автоматичне балансування салону"],
            correct: 1
             },
                {
            question: "Яка країна є батьківщиною бренду Toyota?",
            answers: ["Південна Корея", "Китай", "Японія", "Німеччина"],
            correct: 2
            },  //   Додай свої запитання
    ];
    
   const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');

    let questionIndex = 0;
    let score = 0;
    let timer = 15; 
    const timerDisplay = document.querySelector('#timer');
    let interval; 
    
    function showQuestion(question) {

        clearInterval(interval); 
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    showQuestion(questions[questionIndex]);
   
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }
    
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
       
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
    
        setTimeout(nextQuestion, 1000);
    }


    
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        const finalScore = document.querySelector('#final-score');
        finalScore.innerText = score;
    }
    // Завдання 3 - Керування екранами (JS)
    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        showQuestion(questions[questionIndex]);
    }

    startBtn.addEventListener('click', startGame);


  
    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });

});
