// REQUIRED CHECK 1: the question array.
// If your starter pack already supplies a questions array, paste it here
// (keep the same field names, or adjust render() below to match them).
const questions = [
  { text: "Which language adds behaviour to a web page?",
    options: ["HTML", "CSS", "JavaScript", "SQL"], answer: 2 },
  { text: "Which HTML tag creates a button?",
    options: ["<btn>", "<button>", "<input-button>", "<click>"], answer: 1 },
  { text: "What does 2 + '2' give in JavaScript?",
    options: ["4", "'22'", "NaN", "Error"], answer: 1 }
];

let current = 0;
let score = 0;
let answered = false; // guards against counting a question twice

const $ = id => document.getElementById(id);

// REQUIRED CHECK 2: show one question and its answer buttons.
function render() {
  const q = questions[current];
  answered = false;
  $("progress").textContent = `Question ${current + 1} of ${questions.length}`;
  $("question").textContent = q.text;
  $("feedback").textContent = "";
  $("next").hidden = true;
  const box = $("answers");
  box.innerHTML = "";
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.textContent = opt;
    b.addEventListener("click", () => choose(i, b));
    box.appendChild(b);
  });
}

// REQUIRED CHECK 3: count each question once, show correct/incorrect.
function choose(i, btn) {
  if (answered) return;          // ignore repeat clicks
  answered = true;
  const q = questions[current];
  const buttons = [...$("answers").children];
  buttons.forEach(b => (b.disabled = true));
  if (i === q.answer) {
    score++;
    btn.classList.add("correct");
    $("feedback").textContent = "Correct!";
  } else {
    btn.classList.add("wrong");
    buttons[q.answer].classList.add("correct");
    $("feedback").textContent = "Incorrect.";
  }
  $("next").textContent = current === questions.length - 1 ? "See score" : "Next";
  $("next").hidden = false;
}

$("next").addEventListener("click", () => {
  current++;
  if (current < questions.length) render();
  else showResult();
});

// REQUIRED CHECK 4: score out of three after the final answer.
function showResult() {
  $("progress").textContent = "";
  $("question").textContent = "";
  $("answers").innerHTML = "";
  $("feedback").textContent = "";
  $("next").hidden = true;
  $("score").textContent = `Score: ${score} / ${questions.length}`;
  $("result").hidden = false;
}

render();
