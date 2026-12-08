const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("primary-nav");

function setMenuOpen(open) {
  if (!toggle) return;
  const openLabel = toggle.getAttribute("data-label-open") || "Open menu";
  const closeLabel = toggle.getAttribute("data-label-close") || "Close menu";
  document.body.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
  toggle.setAttribute("aria-label", open ? closeLabel : openLabel);
  document.body.style.overflow = open ? "hidden" : "";
  if (open && nav) {
    const first = nav.querySelector("a");
    if (first) first.focus();
  }
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = !document.body.classList.contains("menu-open");
    setMenuOpen(open);
    if (!open) toggle.focus();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

/* Keep the language switch on the same section when a hash is present. */
function syncLanguageHash() {
  const hash = window.location.hash;
  document.querySelectorAll(".lang-switch a").forEach((link) => {
    const base = link.getAttribute("href").split("#")[0];
    link.setAttribute("href", hash ? base + hash : base);
  });
}

syncLanguageHash();
window.addEventListener("hashchange", syncLanguageHash);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  ".service, .demo, .process-list li, .faq-list details, .contact-panel, .tools, .case-part, .role-card, .edu-card, .skill-groups details"
);

if (!reduceMotion && "IntersectionObserver" in window) {
  revealTargets.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
  );
  revealTargets.forEach((el) => observer.observe(el));
}
