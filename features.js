document.querySelectorAll(".faq-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const panel = btn.nextElementSibling;
    btn.setAttribute("aria-expanded", String(!expanded));
    if (panel) panel.hidden = expanded;
  });
});

const searchInput = document.querySelector("[data-live-search]");
const filterButtons = document.querySelectorAll("[data-filter]");
const items = document.querySelectorAll("[data-filter-item]");
let currentFilter = "all";

function filterItems() {
  const term = (searchInput?.value || "").trim().toLowerCase();
  items.forEach((item) => {
    const category = item.dataset.category || "";
    const text = item.textContent.toLowerCase();
    const matchCategory = currentFilter === "all" || category === currentFilter;
    const matchText = !term || text.includes(term);
    item.hidden = !(matchCategory && matchText);
  });
}

searchInput?.addEventListener("input", filterItems);

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    filterItems();
  });
});