const $ = (id) => document.getElementById(id);

// ===== Bloc NEW RELEASE, généré depuis projects.js =====
const r = RELEASE;
$("release").innerHTML = `
  <h2 class="release-title" aria-label="New release">
    <span>New</span><span class="outline">Release</span>
  </h2>
  <a class="release-visual" href="${r.link}" target="_blank" rel="noopener" aria-label="${r.linkLabel} : ${r.title}">
    <img src="${r.image}" alt="Capture de ${r.title}">
  </a>
  <div class="release-info">
    <div class="release-meta">
      <span class="dot"></span>${r.tag} · ${r.version}
    </div>
    <h3>${r.title}</h3>
    <p>${r.description}</p>
    <ul class="release-features">${r.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <a href="${r.link}" class="btn" target="_blank" rel="noopener">${r.linkLabel}</a>
  </div>`;

// ===== En-tête qui se fonce au scroll + lien actif =====
const header = document.querySelector(".header");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 40), { passive: true });

const sectionObserver = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
  }),
  { threshold: 0.5 }
);
document.querySelectorAll(".screen").forEach((s) => sectionObserver.observe(s));

// ===== Apparition au scroll =====
const revealItems = document.querySelectorAll(".release-title, .release-visual, .release-info, .contact-info, .contact-form");
revealItems.forEach((el) => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
  { threshold: 0.15 }
);
revealItems.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.12}s`;
  revealObserver.observe(el);
});

// ===== Formulaire (pas encore branché à un service d'envoi) =====
$("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("form-note").textContent = "Merci ! (formulaire pas encore relié à un service d'envoi)";
  e.target.reset();
});

$("year").textContent = new Date().getFullYear();
