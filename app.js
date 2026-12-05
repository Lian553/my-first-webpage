const STORAGE_KEY = "page-theme";
const root = document.documentElement;
const toggleButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.dataset.theme = theme;
  toggleButton.textContent = theme === "dark" ? "切换到浅色" : "切换到深色";
}

const savedTheme = localStorage.getItem(STORAGE_KEY);
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme);
} else {
  applyTheme("light");
}

toggleButton.addEventListener("click", function () {
  const currentTheme = root.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem(STORAGE_KEY, nextTheme);
});
