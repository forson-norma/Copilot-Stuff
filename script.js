// Theme toggle
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// Countdown logic
function countdown(id, targetDate) {
  const now = new Date();
  const end = new Date(targetDate);
  const diff = Math.floor((end - now) / (1000 * 60 * 60 * 24)) + 1;
  document.getElementById(id).textContent = `${diff} days remaining`;
}
countdown("fastCountdown", "2025-10-26");
countdown("appCountdown", "2026-01-31");
countdown("feCountdown", "2025-12-15");

// Save checkbox state
const form = document.getElementById("taskForm");
const inputs = form.querySelectorAll("input[type='checkbox']");
inputs.forEach((input) => {
  const saved = localStorage.getItem(input.name);
  if (saved === "true") input.checked = true;
  input.addEventListener("change", () => {
    localStorage.setItem(input.name, input.checked);
  });
});

// Log daily progress
document.getElementById("logDay").addEventListener("click", () => {
  const total = inputs.length;
  let completed = 0;
  inputs.forEach((input) => {
    if (input.checked) completed++;
  });

  const percent = Math.round((completed / total) * 100);
  const today = new Date().toISOString().split("T")[0];
  const log = { date: today, completed, total, percent };

  let history = JSON.parse(localStorage.getItem("progressHistory") || "[]");
  history = history.filter((entry) => entry.date !== today);
  history.push(log);
  localStorage.setItem("progressHistory", JSON.stringify(history));
  renderHistory();
});

// Render history
function renderHistory() {
  const table = document.getElementById("historyTable");
  const history = JSON.parse(localStorage.getItem("progressHistory") || "[]");
  table.innerHTML = "<tr><th>Date</th><th>Completed</th><th>Total</th><th>%</th></tr>";
  history.forEach((entry) => {
    const row = document.createElement("tr");
    row.className = entry.percent === 100 ? "full" : entry.percent > 0 ? "partial" : "none";
    row.innerHTML = `<td>${entry.date}</td><td>${entry.completed}</td><td>${entry.total}</td><td>${entry.percent}%</td>`;
    table.appendChild(row);
  });
}
renderHistory();
