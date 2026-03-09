const backToTopButton = document.getElementById("backToTop");
const sections = document.querySelectorAll("section.section");

function smoothScrollTo(targetId) {
  const target = document.querySelector(targetId);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const options = {
    top: target.offsetTop - 64,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  };

  window.scrollTo(options);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || href === "#top") return;
    if (href.startsWith("#")) {
      event.preventDefault();
      smoothScrollTo(href);
    }
  });
});

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  window.addEventListener("scroll", () => {
    const shouldShow = window.scrollY > 360;
    backToTopButton.classList.toggle("is-visible", shouldShow);
  });
}

if (sections.length > 0 && "IntersectionObserver" in window) {
  sections.forEach((section) => {
    section.classList.add("reveal-on-scroll");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
    },
  );

  sections.forEach((section) => observer.observe(section));
}

const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear().toString();
}

