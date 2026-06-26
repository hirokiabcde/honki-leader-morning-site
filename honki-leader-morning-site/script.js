const header = document.querySelector(".site-header");

const updateHeader = () => {
  if (!header) return;
  header.dataset.scrolled = String(window.scrollY > 12);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealTargets = document.querySelectorAll(
  ".section-heading, .section-copy, .feature-card, .archive-note, .form-card, .media-list article, .steps li"
);

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.16 }
);

for (const target of revealTargets) {
  target.classList.add("reveal");
  observer.observe(target);
}
