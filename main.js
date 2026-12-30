const body = document.body;
const themeBtn = document.querySelector("[data-theme-toggle]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");

const savedTheme = localStorage.getItem("dental_theme");
if (savedTheme === "dark" || savedTheme === "light") {
  body.dataset.theme = savedTheme;
}

function syncThemeLabel() {
  if (!themeBtn) return;
  themeBtn.textContent = body.dataset.theme === "dark" ? "الوضع النهاري" : "الوضع الداكن";
}
syncThemeLabel();

themeBtn?.addEventListener("click", () => {
  const next = body.dataset.theme === "dark" ? "light" : "dark";
  body.dataset.theme = next;
  localStorage.setItem("dental_theme", next);
  syncThemeLabel();
});

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});