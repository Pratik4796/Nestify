document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  const label = document.getElementById("themeLabel");
  const storageKey = "wanderlust-theme";

  // Function to apply the theme
  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (icon) icon.textContent = "☀️";
      if (label) label.textContent = "Light";
    } else {
      root.removeAttribute("data-theme");
      if (icon) icon.textContent = "🌙";
      if (label) label.textContent = "Dark";
    }
    localStorage.setItem(storageKey, theme);
  }

  // 1. Initialize Theme on Load
  const savedTheme = localStorage.getItem(storageKey);

  if (savedTheme) {
    // If user has visited before, use their saved preference
    applyTheme(savedTheme);
  } else {
    // If new user, check their system settings (Windows/Mac dark mode)
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    applyTheme(systemPrefersDark ? "dark" : "light");
  }

  // 2. Handle Button Click
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentTheme =
        root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(newTheme);
    });
  }
});
