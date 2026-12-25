const STORAGE_KEY = "theme";

const THEME_ICONS = {
  light: "fa-sun",
  dark: "fa-moon",
  auto: "fa-circle-half-stroke",
};

const getStoredTheme = () => localStorage.getItem(STORAGE_KEY);
const setStoredTheme = (theme) => localStorage.setItem(STORAGE_KEY, theme);

const getPreferredTheme = () => {
  const storedTheme = getStoredTheme();
  if (storedTheme) {
    return storedTheme;
  }
  return "auto";
};

const resolveTheme = (theme) => {
  if (theme === "auto") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme;
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-bs-theme", resolveTheme(theme));
};

const updateActiveUI = (theme) => {
  const activeIcon = document.querySelector("[data-theme-icon-active]");
  if (activeIcon) {
    activeIcon.className = `fa-solid ${THEME_ICONS[theme] || THEME_ICONS.auto}`;
  }

  document.querySelectorAll("[data-bs-theme-value]").forEach((btn) => {
    const isActive = btn.getAttribute("data-bs-theme-value") === theme;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
};

const initTheme = () => {
  const currentTheme = getPreferredTheme();
  applyTheme(currentTheme);
  updateActiveUI(currentTheme);

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", () => {
      const storedTheme = getStoredTheme();
      if (!storedTheme || storedTheme === "auto") {
        applyTheme("auto");
      }
    });

  document.querySelectorAll("[data-bs-theme-value]").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const theme = toggle.getAttribute("data-bs-theme-value");
      setStoredTheme(theme);
      applyTheme(theme);
      updateActiveUI(theme);
    });
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTheme);
} else {
  initTheme();
}
