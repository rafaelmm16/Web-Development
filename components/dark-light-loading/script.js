const toggleButton = document.getElementById("toggle");
const reloadButton = document.getElementById("reload-btn");
const icon = document.getElementById("icon");
const loadingElements = document.querySelectorAll(".loading");

let loadTimer = null;

function syncThemeIcon(isDark) {
  icon.classList.toggle("fa-sun", isDark);
  icon.classList.toggle("fa-moon", !isDark);
}

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  localStorage.setItem("darkmode", String(isDark));
  syncThemeIcon(isDark);
}

function simulateLoading(duration = 1600) {
  clearTimeout(loadTimer);
  loadingElements.forEach((el) => el.classList.add("loading"));

  loadTimer = setTimeout(() => {
    loadingElements.forEach((el) => el.classList.remove("loading"));
  }, duration);
}

toggleButton.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-mode");
  applyTheme(isDark);
});

reloadButton.addEventListener("click", () => simulateLoading(1600));

window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("darkmode");
  const isDark = saved === null ? true : saved === "true";
  applyTheme(isDark);
  simulateLoading(1500);
});
