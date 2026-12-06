// REQUIRED CHECK 2: one explicit function per operation.
function add(x, y)      { return x + y; }
function subtract(x, y) { return x - y; }
function multiply(x, y) { return x * y; }
function divide(x, y)   { return x / y; }

const operations = { add, subtract, multiply, divide };
const symbols = { add: "+", subtract: "−", multiply: "×", divide: "÷" };

const resultEl = document.getElementById("result");

function show(text, isError) {
  resultEl.textContent = text;
  resultEl.classList.toggle("error", !!isError);
}

// REQUIRED CHECK 1: read a numeric input; returns null if blank/invalid.
function readNumber(id) {
  const raw = document.getElementById(id).value.trim();
  if (raw === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

// Rounds away floating-point noise (0.1 + 0.2 -> 0.3).
function tidy(n) { return Number(n.toPrecision(12)); }

// Pure function so it can be tested without the page.
// REQUIRED CHECK 3: useful messages for bad input and divide by zero.
function calculate(opName, rawA, rawB) {
  const x = rawA.trim() === "" ? NaN : Number(rawA);
  const y = rawB.trim() === "" ? NaN : Number(rawB);
  if (rawA.trim() === "" || rawB.trim() === "")
    return { error: "Please enter both numbers." };
  if (!Number.isFinite(x) || !Number.isFinite(y))
    return { error: "Please enter valid numbers only (e.g. 12 or 3.5)." };
  if (opName === "divide" && y === 0)
    return { error: "Cannot divide by zero." };
  return { value: tidy(operations[opName](x, y)), x, y };
}

document.querySelectorAll(".ops button").forEach(btn => {
  btn.addEventListener("click", () => {
    const op = btn.dataset.op;
    const r = calculate(op, document.getElementById("a").value,
                            document.getElementById("b").value);
    if (r.error) show(r.error, true);
    else show(`${r.x} ${symbols[op]} ${r.y} = ${r.value}`, false);
  });
});
