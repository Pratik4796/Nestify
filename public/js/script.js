document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const htmlEl = document.documentElement;
  const STORAGE_KEY = "wanderlust-theme";

  const updateUI = (theme) => {
    if (toggleBtn) {
      if (theme === "dark") {
        if (themeIcon) themeIcon.textContent = "☀️";
        if (themeLabel) themeLabel.textContent = "Light";
        toggleBtn.classList.replace(
          "btn-outline-secondary",
          "btn-outline-light"
        );
      } else {
        if (themeIcon) themeIcon.textContent = "🌙";
        if (themeLabel) themeLabel.textContent = "Dark";
        toggleBtn.classList.replace(
          "btn-outline-light",
          "btn-outline-secondary"
        );
      }
    }
  };

  const setTheme = (theme) => {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
    updateUI(theme);
  };

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    setTheme(systemPrefersDark ? "dark" : "light");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentTheme = htmlEl.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      setTheme(newTheme);
    });
  }
});
