import { portfolioData } from "./data/portfolioData.js";
import { header, hero, about } from "./components.js";

const app = document.querySelector("#app");
app.innerHTML = `
  ${header()}
  ${hero()}
  ${about()}
  <section class="section" id="leadership" aria-labelledby="leadership-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">Leadership vision</p><h2 id="leadership-title">Building institutions that are <em>future ready.</em></h2></header>
      <div class="vision-grid">
        ${portfolioData.contributions.map((item, index) => `
          <article class="vision-card reveal">
            <span>0${index + 1}</span><h3>${item.title}</h3><p>${item.text}</p>
          </article>`).join("")}
      </div>
      <blockquote class="philosophy reveal">“Education must prepare students not only to enter the profession, but to improve it responsibly.”</blockquote>
    </div>
  </section>
  <section class="section section-tinted" id="academics" aria-labelledby="academics-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">Academic profile</p><h2 id="academics-title">Qualifications &amp; experience</h2></header>
      <div class="academic-layout">
        <div class="timeline reveal">
          ${portfolioData.qualifications.map((item) => `<article><span>${item.degree}</span><h3>${item.field}</h3><p>${item.detail}</p></article>`).join("")}
        </div>
        <div class="experience-list reveal">
          ${portfolioData.experience.map((item) => `<article><small>${item.period}</small><h3>${item.role}</h3><p>${item.detail}</p></article>`).join("")}
        </div>
      </div>
    </div>
  </section>
  <section class="section" id="scholarship" aria-labelledby="scholarship-title">
    <div class="container">
      <header class="section-heading reveal"><p class="section-kicker">Scholarship &amp; recognition</p><h2 id="scholarship-title">Research, innovation &amp; contribution</h2></header>
      <div class="scholarship-grid">
        <article class="scholarship-panel reveal"><h3>Research interests</h3><ul>${portfolioData.interests.map((item) => `<li>${item}</li>`).join("")}</ul></article>
        <article class="scholarship-panel reveal"><h3>Publications — placeholders</h3><ol>${portfolioData.publications.map((item) => `<li>${item}</li>`).join("")}</ol></article>
        <article class="scholarship-panel reveal"><h3>Patents — placeholders</h3><ul>${portfolioData.patents.map((item) => `<li>${item}</li>`).join("")}</ul></article>
        <article class="scholarship-panel reveal"><h3>Awards &amp; achievements</h3>${portfolioData.awards.map((item) => `<div class="award"><strong>${item.title}</strong><p>${item.detail}</p></div>`).join("")}</article>
      </div>
    </div>
  </section>
  <section class="section institutional-banner" aria-label="Institutional contribution">
    <div class="container banner-inner reveal">
      <p>Institutional priorities</p>
      <h2>Quality in learning.<br />Integrity in leadership.</h2>
      <a href="#contact">Engage with the office</a>
    </div>
  </section>
  <section class="section contact-section" id="contact" aria-labelledby="contact-title">
    <div class="container contact-layout">
      <header class="section-heading reveal"><p class="section-kicker">Contact</p><h2 id="contact-title">Office of the Principal &amp; Director</h2></header>
      <div class="contact-card reveal">
        <div><small>Institution</small><strong>${portfolioData.institution}</strong></div>
        <div><small>Email</small><a href="mailto:${portfolioData.email}">${portfolioData.email}</a></div>
        <div><small>Telephone</small><a href="tel:+912000000000">${portfolioData.phone}</a></div>
        <div><small>Location</small><strong>${portfolioData.location}, India</strong></div>
      </div>
    </div>
  </section>
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p>© <span id="current-year"></span> ${portfolioData.institution}</p>
      <p class="demo-footer">Demonstration profile</p>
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
