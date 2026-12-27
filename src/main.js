import { portfolioData } from "./data/portfolioData.js";
import { header, hero, about } from "./components.js";

const app = document.querySelector("#app");
app.innerHTML = `
  ${header()}
  ${hero()}
  ${about()}
  <section class="section section-tinted" id="journey" aria-labelledby="journey-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">The journey so far</p><h2 id="journey-title">Building a foundation, <em>one step at a time.</em></h2></header>
      <div class="academic-layout">
        <div class="timeline reveal">
          ${portfolioData.education.map((item) => `
            <article>
              <span>${item.period}</span>
              <h3>${item.title}</h3>
              <p>${item.institution} · ${item.detail}</p>
              ${item.status ? `<small>${item.status}${item.percentage ? ` · ${item.percentage}%` : ""}</small>` : ""}
            </article>`).join("")}
        </div>
        <div class="experience-list reveal">
          <article>
            <small>${portfolioData.experience.title}</small>
            <h3>Currently building</h3>
            <p>${portfolioData.experience.description}</p>
          </article>
          ${portfolioData.academicResults.items.map((item) => `
            <article><small>${item.label}</small><h3>${item.value}</h3><p>${item.detail}</p></article>`).join("")}
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="skills" aria-labelledby="skills-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">Tools in my toolkit</p><h2 id="skills-title">Learning out loud, <em>growing with every line.</em></h2></header>
      <div class="scholarship-grid">
        ${portfolioData.skillGroups.map((group) => `
          <article class="scholarship-panel reveal">
            <h3>${group.title}</h3>
            <ul>${group.skills.map((skill) => `<li>${skill.name} — ${skill.level}</li>`).join("")}</ul>
          </article>`).join("")}
      </div>
    </div>
  </section>
  <section class="section section-tinted" id="projects" aria-labelledby="projects-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">Selected work</p><h2 id="projects-title">Ideas, meet <em>experimentation.</em></h2></header>
      <div class="project-list">
        ${portfolioData.projects.map((project) => `
          <article class="project-card reveal">
            <div class="project-details">
              <p class="project-status">${project.status}</p>
              <h3>${project.name}</h3>
              <p>${project.description}</p>
              <div class="project-tags">${project.technology.map((tech) => `<span>${tech}</span>`).join("")}</div>
              <div class="project-links">
                ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">View project</a>` : ""}
                ${project.repositoryUrl ? `<a href="${project.repositoryUrl}" target="_blank" rel="noopener noreferrer">Source code</a>` : ""}
              </div>
            </div>
          </article>`).join("")}
      </div>
    </div>
  </section>
  <section class="section" aria-labelledby="learning-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">Beyond the classroom</p><h2 id="learning-title">Learning experiences &amp; interests</h2></header>
      <div class="achievements-layout">
        <div class="vision-grid reveal">
          ${portfolioData.achievements.map((item) => `<article class="vision-card"><span>${item.meta}</span><h3>${item.title}</h3><p>${item.description}</p></article>`).join("")}
        </div>
        <div class="scholarship-panel reveal"><h3>Interests</h3><ul>${portfolioData.interests.map((item) => `<li>${item}</li>`).join("")}</ul></div>
      </div>
    </div>
  </section>
  <section class="section institutional-banner" aria-label="Featured quote">
    <div class="container banner-inner reveal">
      <p>Words I carry</p>
      <h2>${portfolioData.quote.text}</h2>
      <span>${portfolioData.quote.attribution} · ${portfolioData.quote.source}</span>
    </div>
  </section>
  <section class="section contact-section" id="contact" aria-labelledby="contact-title">
    <div class="container contact-layout">
      <header class="section-heading reveal"><p class="section-kicker">Contact</p><h2 id="contact-title">Start a conversation</h2></header>
      <div class="contact-card reveal">
        <div><small>Email</small><a href="mailto:${portfolioData.email}">${portfolioData.email}</a></div>
        <div><small>Telephone</small><a href="tel:${portfolioData.phone.replace(/[^\d+]/g, "")}">${portfolioData.phone}</a></div>
        <div><small>Location</small><strong>${portfolioData.location}</strong></div>
        <div><small>Résumé</small><a href="${portfolioData.resume.path}" target="_blank" rel="noopener noreferrer">${portfolioData.resume.fileName}</a></div>
      </div>
    </div>
  </section>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© <span id="current-year"></span> ${portfolioData.name}</p>
      <a class="footer-credit" href="https://www.dypcoei.edu.in/incubation-centre/" target="_blank" rel="noopener noreferrer">Designed by Incubation Center, DYPCOEI</a>
      <a class="back-to-top" href="#home" aria-label="Back to top">↑</a>
    </div>
  </footer>
`;

document.querySelector("#current-year").textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  menu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  menu.classList.toggle("is-open", !open);
  document.body.classList.toggle("menu-open", !open);
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const backToTop = document.querySelector(".back-to-top");
backToTop.classList.remove("is-visible");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 480);
}, { passive: true });
backToTop.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
});

const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
function updateActiveLink() {
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 180) current = section;
  });
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current?.id}`;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();
