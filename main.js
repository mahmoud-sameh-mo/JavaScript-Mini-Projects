// ==============================
// 🌗 Theme Toggle (Light/Dark)
// ==============================
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved mode
if (localStorage.getItem("theme") === "light") body.classList.add("light");

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  localStorage.setItem("theme", body.classList.contains("light") ? "light" : "dark");
});

// ==============================
// 📂 Menu Navigation
// ==============================
const menuItems = document.querySelectorAll(".menu-item");
const panels = document.querySelectorAll(".panel");
const pageTitle = document.getElementById("pageTitle");

menuItems.forEach(btn => {
  btn.addEventListener("click", () => {
    // تفعيل الزر المختار
    menuItems.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // إظهار البانل المطلوبة
    panels.forEach(panel => panel.classList.remove("active"));
    document.getElementById(btn.dataset.target).classList.add("active");

    // تغيير العنوان
    pageTitle.textContent = btn.textContent.replace(/^\d+\.\s*/, '');
  });
});

// ==============================
// 🧮 Calculator
// ==============================
const calcFirst = document.getElementById("calc-first");
const calcSecond = document.getElementById("calc-second");
const calcResult = document.getElementById("calc-result");
const calcOps = document.querySelectorAll(".calc-op");

calcOps.forEach(btn => {
  btn.addEventListener("click", () => {
    const a = parseFloat(calcFirst.value);
    const b = parseFloat(calcSecond.value);
    if (isNaN(a) || isNaN(b)) return calcResult.textContent = "Result: Invalid input";
    let result;
    switch (btn.dataset.op) {
      case "add": result = a + b; break;
      case "sub": result = a - b; break;
      case "mul": result = a * b; break;
      case "div": result = b !== 0 ? a / b : "∞"; break;
    }
    calcResult.textContent = `Result: ${result}`;
  });
});

// ==============================
// 🔢 Counter
// ==============================
let count = 0;
const counterVal = document.getElementById("counter-value");
document.getElementById("counter-incr").onclick = () => counterVal.textContent = ++count;
document.getElementById("counter-decr").onclick = () => counterVal.textContent = --count;
document.getElementById("counter-reset").onclick = () => { count = 0; counterVal.textContent = count; };

// ==============================
// ✅ To-Do List
// ==============================
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoAdd = document.getElementById("todo-add");

todoAdd.onclick = () => {
  const task = todoInput.value.trim();
  if (!task) return;
  const li = document.createElement("li");
  li.textContent = task;
  li.onclick = () => li.remove();
  todoList.appendChild(li);
  todoInput.value = "";
};

// ==============================
// ⏰ Digital Clock
// ==============================
function updateClock() {
  const display = document.getElementById("clock-display");
  const now = new Date();
  display.textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// ==============================
// 🌡️ Temp Converter
// ==============================
const tempInput = document.getElementById("temp-input");
const tempFrom = document.getElementById("temp-from");
const tempTo = document.getElementById("temp-to");
const tempBtn = document.getElementById("temp-convert");
const tempResult = document.getElementById("temp-result");

tempBtn.onclick = () => {
  const val = parseFloat(tempInput.value);
  if (isNaN(val)) return tempResult.textContent = "Enter valid number!";
  let res = val;
  if (tempFrom.value === "C" && tempTo.value === "F") res = (val * 9/5) + 32;
  else if (tempFrom.value === "F" && tempTo.value === "C") res = (val - 32) * 5/9;
  tempResult.textContent = `${val}°${tempFrom.value} = ${res.toFixed(2)}°${tempTo.value}`;
};

// ==============================
// 🎯 Guess Number
// ==============================
let secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;
const guessInput = document.getElementById("guess-input");
const guessMsg = document.getElementById("guess-msg");
const guessTries = document.getElementById("guess-tries");

document.getElementById("guess-check").onclick = () => {
  const val = parseInt(guessInput.value);
  tries++;
  if (isNaN(val)) return guessMsg.textContent = "أدخل رقم صحيح!";
  if (val === secret) guessMsg.textContent = `🎉 صح! الرقم هو ${secret}`;
  else if (val < secret) guessMsg.textContent = "⬆️ أكبر من كده";
  else guessMsg.textContent = "⬇️ أصغر من كده";
  guessTries.textContent = `عدد المحاولات: ${tries}`;
};

document.getElementById("guess-reset").onclick = () => {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  guessMsg.textContent = "";
  guessTries.textContent = "";
  guessInput.value = "";
};

// ==============================
// 🎨 Random Color
// ==============================
const colorBox = document.getElementById("color-box");
const colorCode = document.getElementById("color-code");
const colorGen = document.getElementById("color-gen");
const colorCopy = document.getElementById("color-copy");

colorGen.onclick = () => {
  const color = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  colorBox.style.background = color;
  colorCode.textContent = color;
};

colorCopy.onclick = () => {
  navigator.clipboard.writeText(colorCode.textContent);
  colorCopy.textContent = "Copied!";
  setTimeout(() => colorCopy.textContent = "Copy", 1000);
};

// ==============================
// ❓ Quiz App
// ==============================
const questions = [
  { q: "What does JS stand for?", a: ["Java System", "JavaScript", "Just Script"], c: 1 },
  { q: "Which symbol is used for comments in JS?", a: ["//", "<!-- -->", "##"], c: 0 },
  { q: "Which keyword declares a variable?", a: ["int", "var", "define"], c: 1 },
];
let currentQ = 0, score = 0;
const quizStart = document.getElementById("quiz-start");
const quizArea = document.getElementById("quiz-area");
const quizQ = document.getElementById("quiz-question");
const quizAns = document.getElementById("quiz-answers");
const quizNext = document.getElementById("quiz-next");
const quizResult = document.getElementById("quiz-result");

document.getElementById("quiz-start-btn").onclick = () => {
  quizStart.style.display = "none";
  quizArea.style.display = "block";
  showQ();
};

function showQ() {
  const q = questions[currentQ];
  quizQ.textContent = q.q;
  quizAns.innerHTML = "";
  q.a.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = () => selectAnswer(i);
    quizAns.appendChild(btn);
  });
}

function selectAnswer(i) {
  const correct = questions[currentQ].c === i;
  if (correct) score++;
  currentQ++;
  if (currentQ < questions.length) showQ();
  else finishQuiz();
}

function finishQuiz() {
  quizArea.style.display = "none";
  quizResult.textContent = `✅ النتيجة: ${score} من ${questions.length}`;
}

// ==============================
// ⏱️ Stopwatch
// ==============================
let swInterval, seconds = 0;
const swDisplay = document.getElementById("sw-display");
document.getElementById("sw-start").onclick = () => {
  clearInterval(swInterval);
  swInterval = setInterval(() => {
    seconds++;
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    swDisplay.textContent = `${h}:${m}:${s}`;
  }, 1000);
};
document.getElementById("sw-stop").onclick = () => clearInterval(swInterval);
document.getElementById("sw-reset").onclick = () => { clearInterval(swInterval); seconds = 0; swDisplay.textContent = "00:00:00"; };

// ==============================
// 🗒️ Notes App
// ==============================
const notesInput = document.getElementById("notes-input");
const notesAdd = document.getElementById("notes-add");
const notesClear = document.getElementById("notes-clear");
const notesList = document.getElementById("notes-list");

function loadNotes() {
  notesList.innerHTML = "";
  const data = JSON.parse(localStorage.getItem("notes") || "[]");
  data.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";
    div.textContent = note;
    notesList.appendChild(div);
  });
}

notesAdd.onclick = () => {
  const txt = notesInput.value.trim();
  if (!txt) return;
  const data = JSON.parse(localStorage.getItem("notes") || "[]");
  data.push(txt);
  localStorage.setItem("notes", JSON.stringify(data));
  notesInput.value = "";
  loadNotes();
};

notesClear.onclick = () => {
  localStorage.removeItem("notes");
  loadNotes();
};

loadNotes();
