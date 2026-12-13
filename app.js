const questions = [
  { category: "SCIENCE", question: "Which planet has the most visible rings?", answers: ["Jupiter", "Saturn", "Neptune", "Uranus"], correct: 1, explanation: "Saturn is famous for its extensive and bright ring system." },
  { category: "NATURE", question: "What is the largest animal known to have ever lived?", answers: ["African elephant", "Blue whale", "Megalodon", "Whale shark"], correct: 1, explanation: "The blue whale is larger than any known dinosaur or other animal." },
  { category: "GENERAL KNOWLEDGE", question: "How many sides does a hexagon have?", answers: ["Five", "Six", "Seven", "Eight"], correct: 1, explanation: "The prefix “hex” means six, so a hexagon has six sides." },
  { category: "GEOGRAPHY", question: "Which is the smallest continent by land area?", answers: ["Europe", "Antarctica", "Australia", "South America"], correct: 2, explanation: "Australia is the smallest continent by land area." },
  { category: "ART & CULTURE", question: "Which instrument typically has 88 keys?", answers: ["Accordion", "Piano", "Harpsichord", "Organ"], correct: 1, explanation: "A standard modern piano has 88 keys: 52 white and 36 black." },
  { category: "SPACE", question: "What is the name of our galaxy?", answers: ["Andromeda", "Whirlpool", "Milky Way", "Sombrero"], correct: 2, explanation: "Our solar system is part of the Milky Way galaxy." },
  { category: "TECHNOLOGY", question: "What does HTML stand for?", answers: ["HyperText Markup Language", "High Transfer Machine Language", "Hyperlink Text Management Logic", "Home Tool Markup Language"], correct: 0, explanation: "HTML means HyperText Markup Language; it structures content on the web." },
  { category: "HISTORY", question: "The ancient city of Petra is located in which modern country?", answers: ["Egypt", "Jordan", "Greece", "Turkey"], correct: 1, explanation: "Petra is an archaeological city in southern Jordan." },
  { category: "FOOD", question: "Which of these is botanically a berry?", answers: ["Strawberry", "Raspberry", "Banana", "Cherry"], correct: 2, explanation: "Botanically, bananas are berries, while strawberries are aggregate accessory fruits." },
  { category: "LANGUAGE", question: "How many letters are in the English alphabet?", answers: ["24", "25", "26", "27"], correct: 2, explanation: "The modern English alphabet contains 26 letters." },
  { category: "OCEANS", question: "What is the deepest known ocean trench?", answers: ["Tonga Trench", "Java Trench", "Mariana Trench", "Puerto Rico Trench"], correct: 2, explanation: "The Mariana Trench in the western Pacific contains the deepest known point in the ocean." },
  { category: "MATHEMATICS", question: "What is the value of pi rounded to two decimal places?", answers: ["3.12", "3.14", "3.16", "3.18"], correct: 1, explanation: "Pi is approximately 3.14159, which rounds to 3.14." }
];

const $ = (selector) => document.querySelector(selector);
const answerGrid = $("#answer-grid");
let deck = [];
let current = null;
let answered = 0;
let correctTotal = 0;
let selected = false;
let authMode = "signin";

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startRound() {
  deck = shuffle(questions);
  answered = 0;
  correctTotal = 0;
  updateStats();
  showNextQuestion();
}

function showNextQuestion() {
  if (deck.length === 0) deck = shuffle(questions);
  current = deck.pop();
  selected = false;
  $("#category-label").textContent = current.category;
  $("#question-count").textContent = `Question ${answered + 1}`;
  $("#question-kicker").textContent = "TAKE A MOMENT";
  $("#question-text").textContent = current.question;
  $("#feedback").hidden = true;
  $("#feedback").textContent = "";
  $("#next-button").disabled = true;
  $("#next-button").innerHTML = 'Next question <span aria-hidden="true">→</span>';
  const totalDone = answered % questions.length;
  $("#progress-fill").style.width = `${(totalDone / questions.length) * 100}%`;
  $("#progress-track").setAttribute("aria-valuenow", String(Math.round(totalDone / questions.length * 100)));
  answerGrid.replaceChildren();
  current.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);
    const label = document.createElement("span");
    label.textContent = answer;
    button.append(letter, label);
    button.addEventListener("click", () => chooseAnswer(index, button));
    answerGrid.append(button);
  });
  $("#question-area").animate([{ opacity: .45, transform: "translateY(7px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 280, easing: "ease-out" });
}

function chooseAnswer(index, clickedButton) {
  if (selected) return;
  selected = true;
  const buttons = [...answerGrid.querySelectorAll("button")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === current.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("incorrect");
  });
  const isCorrect = index === current.correct;
  if (isCorrect) correctTotal++;
  answered++;
  updateStats();
  const feedback = $("#feedback");
  feedback.hidden = false;
  feedback.innerHTML = `<strong>${isCorrect ? "That’s right!" : "Not quite — keep going."}</strong> ${current.explanation}`;
  $("#question-kicker").textContent = isCorrect ? "NICE WORK" : "GOOD TO KNOW";
  $("#next-button").disabled = false;
  $("#next-button").innerHTML = 'Next question <span aria-hidden="true">→</span>';
  $("#progress-fill").style.width = `${(answered % questions.length) / questions.length * 100}%`;
  $("#progress-track").setAttribute("aria-valuenow", String(Math.round((answered % questions.length) / questions.length * 100)));
}

function updateStats() {
  $("#answered-count").textContent = answered;
  $("#streak-count").textContent = correctTotal;
}

function skipQuestion() {
  if (!current) return;
  showNextQuestion();
  showToast("Skipped — here comes another question.");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function setView(view) {
  document.querySelectorAll(".view").forEach(section => section.classList.toggle("active", section.id === `${view}-view`));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === view));
}

document.querySelectorAll(".nav-link").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
$("#back-to-questions").addEventListener("click", () => setView("quiz"));
$("#next-button").addEventListener("click", () => { if (selected) showNextQuestion(); });
$("#skip-button").addEventListener("click", skipQuestion);
$("#restart-button").addEventListener("click", () => { startRound(); showToast("A fresh round is ready."); });

$("#theme-toggle").addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("curio-theme", nextTheme);
  $("#theme-toggle").setAttribute("aria-label", nextTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
});
const savedTheme = localStorage.getItem("curio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";

function openAuth() {
  $("#auth-modal").hidden = false;
  $("#auth-message").textContent = "";
  $("#auth-email").focus();
}
function closeAuth() { $("#auth-modal").hidden = true; }
$("#open-auth").addEventListener("click", openAuth);
$("#close-auth").addEventListener("click", closeAuth);
$("#auth-modal").addEventListener("click", event => { if (event.target === $("#auth-modal")) closeAuth(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeAuth(); });

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "register";
  document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.authMode === mode));
  $("#auth-title").textContent = registering ? "Create your space." : "Welcome back.";
  $("#auth-subtitle").textContent = registering ? "A little curiosity, all your own." : "Sign in to make this space yours.";
  $("#name-label").hidden = !registering;
  $("#auth-name").hidden = !registering;
  $("#auth-name").required = registering;
  $("#auth-password").autocomplete = registering ? "new-password" : "current-password";
  $("#auth-submit").innerHTML = `${registering ? "Create account" : "Sign in"} <span aria-hidden="true">→</span>`;
  $("#auth-message").textContent = "";
}
document.querySelectorAll(".auth-tab").forEach(tab => tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode)));

$("#auth-form").addEventListener("submit", event => {
  event.preventDefault();
  const email = $("#auth-email").value.trim().toLowerCase();
  const password = $("#auth-password").value;
  const name = $("#auth-name").value.trim();
  const accounts = JSON.parse(localStorage.getItem("curio-demo-accounts") || "{}");
  if (authMode === "register") {
    if (!name) return;
    if (accounts[email]) {
      $("#auth-message").textContent = "An account with this email already exists.";
      return;
    }
    // Demo only. Do not use this client-side storage approach for real credentials.
    accounts[email] = { name, password };
    localStorage.setItem("curio-demo-accounts", JSON.stringify(accounts));
    localStorage.setItem("curio-demo-user", JSON.stringify({ name, email }));
    finishAuth(name);
  } else {
    if (!accounts[email] || accounts[email].password !== password) {
      $("#auth-message").textContent = "No matching demo account. Create an account first.";
      return;
    }
    localStorage.setItem("curio-demo-user", JSON.stringify({ name: accounts[email].name, email }));
    finishAuth(accounts[email].name);
  }
});

function finishAuth(name) {
  $("#user-avatar").textContent = name.charAt(0).toUpperCase();
  $("#open-auth").textContent = "Account";
  closeAuth();
  showToast(`Welcome, ${name}!`);
}
const existingUser = JSON.parse(localStorage.getItem("curio-demo-user") || "null");
if (existingUser?.name) {
  $("#user-avatar").textContent = existingUser.name.charAt(0).toUpperCase();
  $("#open-auth").textContent = "Account";
}

startRound();
