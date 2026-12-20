// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll-reveal using IntersectionObserver
const revealEls = Array.from(document.querySelectorAll(".reveal"));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      // Stagger list item reveals (like "bullets appearing slowly")
      const el = entry.target;
      const parentList = el.closest("ul, ol");

      if (parentList && el.tagName.toLowerCase() === "li") {
        const items = Array.from(parentList.querySelectorAll("li.reveal"));
        const idx = items.indexOf(el);
        el.style.transitionDelay = `${idx * 120}ms`;
      }

      el.classList.add("is-visible");
      io.unobserve(el);
    });
  },
  { threshold: 0.18 }
);

revealEls.forEach((el) => io.observe(el));

// Active nav link highlight
const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll(".nav__link"));

const navIO = new IntersectionObserver(
  (entries) => {
    // Pick the section most in view
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    const id = visible.target.id;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
  },
  { threshold: [0.2, 0.35, 0.5, 0.65] }
);

sections.forEach((s) => navIO.observe(s));

// Project category filter tabs
const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));

if (filterTabs.length) {
  const projectCards = Array.from(document.querySelectorAll(".cards .card[data-category]"));

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const category = tab.dataset.filter;
      projectCards.forEach((card) => {
        card.hidden = category !== "all" && card.dataset.category !== category;
      });
    });
  });
}

// Coming soon toast for incomplete project links
const toast = document.getElementById("coming-soon-toast");
let toastTimer;

document.querySelectorAll("[data-coming-soon]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    clearTimeout(toastTimer);
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
});
