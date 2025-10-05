// tracking seconds
let seconds = 0;

// interval id
let intervalId = null;

// Get DOM elements
const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");
const themeToggle = document.getElementById("themeTog");
const body = document.body;
const messageBox = document.getElementById("messageBox");

// attach message box (optional)
document.body.appendChild(messageBox);

function showMessage(text, type) {
  messageBox.textContent = text;

  // Color themes
  if (type === "success") messageBox.style.backgroundColor = "#28a745";
  else if (type === "error") messageBox.style.backgroundColor = "#dc3545";
  else messageBox.style.backgroundColor = "#007bff";

  messageBox.classList.add("show");

  // Hide automatically after 2 seconds
  setTimeout(() => messageBox.classList.remove("show"), 2000);
}

// Function to update display to time format (HH:MM:SS)
function updateDisplay() {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  display.textContent = `${hrs.toString().padStart(2, "0")}:${mins
    .toString()
    .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// start button listener
startBtn.addEventListener("click", () => {
  if (intervalId !== null) return; // already running

  intervalId = setInterval(() => {
    seconds++;
    updateDisplay();
  }, 1000);

  display.style.border = "3px solid #28a745";
  display.style.color = "#28a745";
  showMessage("Started", "success");
});

// stop button listener
stopBtn.addEventListener("click", () => {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }

  display.style.border = "3px solid #dc3545";
  display.style.color = "#dc3545";
  showMessage("Stopped", "error");
});

// reset button listener — ALWAYS reset seconds
resetBtn.addEventListener("click", () => {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }

  seconds = 0;
  updateDisplay();

  display.style.border = "3px solid #007bff";
  display.style.color = "#007bff";
  showMessage("Reset to 00:00:00", "info");
});

// theme toggle (call themeChanged only if defined)
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  themeToggle.textContent = body.classList.contains("dark-theme") ? "☀" : "🌙";
  if (typeof themeChanged === "function") themeChanged(themeToggle);
});

// initialize
updateDisplay();
