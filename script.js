// 🌙 Theme toggle
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// 📆 Countdown logic
function countdown(id, targetDate) {
  const now = new Date();
  const end = new Date(targetDate);
  const diff = Math.floor((end - now) / (1000 * 60 * 60 * 24)) + 1;
  document.getElementById(id).textContent = `${diff} days remaining`;
}
countdown("fastCountdown", "2025-10-26");
countdown("appCountdown", "2026-01-31");
countdown("feCountdown", "2025-12-15");

// 🧠 Dynamic checklist logic
const form = document.getElementById("taskForm");
const dayLabel = document.getElementById("dayLabel");
const today = new Date();
const dayOfWeek = today.getDay(); // 0 = Sunday, 6 = Saturday
const dateStr = today.toISOString().split("T")[0];
dayLabel.textContent = dateStr;

const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
const isFasting = today <= new Date("2025-10-26");

const checklist = {
  weekday_fast: [
    ["piano", "Piano Practice 5:00–5:30 AM"],
    ["breakfast", "Breakfast 5:30–6:00 AM"],
    ["study1", "FE Exam Study 6:00–6:45 AM"],
    ["shower", "Shower 6:45–7:00 AM"],
    ["commute", "Trip to Work 7:00–7:30 AM"],
    ["work_morning", "Work 8:00–11:00 AM"],
    ["prayer2", "Prayer 11:00 AM–12:00 PM"],
    ["work_afternoon", "Work 12:00–5:00 PM"],
    ["prayer3", "Prayer 5:00–6:00 PM"],
    ["dev", "App Development 6:00–7:00 PM"],
    ["workout", "Workout 6:00–7:00 PM (Wed–Fri)"],
    ["dinner", "Dinner + Wind Down 7:00–8:30 PM"],
    ["sleep", "Sleep 9:00 PM–5:00 AM"]
  ],
  weekend_fast: [
    ["workout", "Light Workout 5:00–5:30 AM"],
    ["study1", "FE Exam Study 5:30–6:30 AM"],
    ["dev", "App Development 6:30–9:30 AM"],
    ["piano_lesson", "Piano Lesson 10:00 AM–12:00 PM"],
    ["prayer2", "Prayer 11:00 AM–12:00 PM"],
    ["prayer3", "Prayer 5:00–6:00 PM"],
    ["sleep", "Sleep 9:00 PM–5:00 AM"]
  ],
  weekday_post: [
    ["piano", "Piano Practice 5:00–5:30 AM"],
    ["breakfast", "Breakfast 5:30–6:00 AM"],
    ["study1", "FE Exam Study 6:00–6:45 AM"],
    ["shower", "Shower 6:45–7:00 AM"],
    ["commute", "Trip to Work 7:00–7:30 AM"],
    ["work_morning", "Work 8:00–11:00 AM"],
    ["work_afternoon", "Work 12:00–5:00 PM"],
    ["dev", "App Development 6:00–7:00 PM"],
    ["workout", "Workout 6:00–7:00 PM (Wed–Fri)"],
    ["dinner", "Dinner + Wind Down 7:00–8:30 PM"],
    ["sleep", "Sleep 9:00 PM–5:00 AM"]
  ],
  weekend_post: [
    ["workout", "Light Workout 5:00–5:30 AM"],
    ["study1", "FE Exam Study 5:30–6:30 AM"],
    ["dev", "App Development 6:30–9:30 AM"],
    ["piano_lesson", "Piano Lesson 10:00 AM–12:00 PM"],
    ["sleep", "Sleep 9:00 PM–5:00 AM"]
  ]
};


const todayChecklist = isFasting
  ? isWeekend ? checklist.weekend_fast : checklist.weekday_fast
  : isWeekend ? checklist.weekend_post : checklist.weekday_post;

form.innerHTML = "";
todayChecklist.forEach(([name, label]) => {
  const saved = localStorage.getItem(name);
  const input = document.createElement("input");
  input.type = "checkbox";
  input.name = name;
  if (saved === "true") input.checked = true;
  input.addEventListener("change", () => {
    localStorage.setItem(name, input.checked);
  });

  const wrapper = document.createElement("label");
  wrapper.appendChild(input);
  wrapper.appendChild(document.createTextNode(" " + label));
  form.appendChild(wrapper);
  form.appendChild(document.createElement("br"));
});

// 📅 Log daily progress
document.getElementById("logDay").addEventListener("click", () => {
  const inputs = form.querySelectorAll("input[type='checkbox']");
  const total = inputs.length;
  let completed = 0;
  inputs.forEach((input) => {
    if (input.checked) completed++;
  });

  const percent = Math.round((completed / total) * 100);
  const log = { date: dateStr, completed, total, percent };

  let history = JSON.parse(localStorage.getItem("progressHistory") || "[]");
  history = history.filter((entry) => entry.date !== dateStr);
  history.push(log);
  localStorage.setItem("progressHistory", JSON.stringify(history));
  renderHistory();
});

// 📊 Render history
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
