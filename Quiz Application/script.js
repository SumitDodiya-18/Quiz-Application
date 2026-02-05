let quizData = [
  {
  question: "Which method is used to add an element at the end of an array?",
  a: "push()",
  b: "pop()",
  c: "shift()",
  d: "unshift()",
  correct: "a",
},
{
  question: "Which operator is used to compare both value and type?",
  a: "==",
  b: "!=",
  c: "===",
  d: "=",
  correct: "c",
},
{
  question: "Which keyword is used to declare a variable in block scope?",
  a: "var",
  b: "let",
  c: "const",
  d: "static",
  correct: "b",
},
{
  question: "Which function is used to print output in JavaScript console?",
  a: "print()",
  b: "log()",
  c: "console.log()",
  d: "document.write()",
  correct: "c",
},
{
  question: "Which method converts JSON string into JavaScript object?",
  a: "JSON.stringify()",
  b: "JSON.parse()",
  c: "parseJSON()",
  d: "toObject()",
  correct: "b",
},
{
  question: "Which event occurs when a button is clicked?",
  a: "onload",
  b: "onmouseover",
  c: "onclick",
  d: "onchange",
  correct: "c",
},
{
  question: "Which loop is used when the number of iterations is known?",
  a: "while",
  b: "do-while",
  c: "for",
  d: "foreach",
  correct: "c",
},
{
  question: "Which method removes the last element from an array?",
  a: "push()",
  b: "pop()",
  c: "shift()",
  d: "splice()",
  correct: "b",
},
{
  question: "Which keyword is used to create a function?",
  a: "method",
  b: "function",
  c: "def",
  d: "create",
  correct: "b",
},
{
  question: "Which storage keeps data even after browser is closed?",
  a: "sessionStorage",
  b: "cookies",
  c: "localStorage",
  d: "cache",
  correct: "c",
},


];

let thequestion = document.getElementById("question");
let theoption = document.querySelectorAll(".option");
let a_text = document.getElementById("a_text");
let b_text = document.getElementById("b_text");
let c_text = document.getElementById("c_text");
let d_text = document.getElementById("d_text");

let score = 0;
let index = 0;

function deselectAnswer() {
  theoption.forEach((data) => (data.checked = false));
}

function getSelected() {
  let answer;
  theoption.forEach((data) => {
    if (data.checked == true) {
      answer = data.id;
    }
  });

  return answer;
}

function loadQuiz() {
  deselectAnswer();
  let current = quizData[index];

  thequestion.innerText = current.question;
  a_text.innerText = current.a;
  b_text.innerText = current.b;
  c_text.innerText = current.c;
  d_text.innerText = current.d;
}

loadQuiz();

document.getElementById("submit").addEventListener("click", () => {
  let answer = getSelected();

  if (answer) {
    if (answer === quizData[index].correct) {
      score++;
    }
    index++;

    if (index < quizData.length) {
      loadQuiz();
    } else {
      document.querySelector(".main").innerHTML = `
            <h1>Quiz Finished</h1>
            <p>Your Score = ${score} / ${quizData.length} </p>
            <button onclick ="window.location.reload()">Restart Quiz</button>
            `;
    }
  }
});