// Theme toggle
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// Countdown logic (inclusive of Oct 11)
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
