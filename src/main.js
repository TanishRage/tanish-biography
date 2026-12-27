import { portfolioData } from "./data/portfolioData.js";
import {
  about,
  achievements,
  contact,
  footer,
  header,
  hero,
  interests,
  journey,
  projects,
  quote,
  resume,
  skills,
} from "./components.js";

const app = document.querySelector("#app");

app.innerHTML = `
  ${header()}
  <main id="main-content">
    ${hero()}
    ${about()}
    ${journey()}
    ${skills()}
    ${projects()}
    ${achievements()}
    ${interests()}
    ${quote()}
    ${resume()}
    ${contact()}
  </main>
  ${footer()}
`;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const typingNode = document.querySelector(".typing-text");
const roles = Array.isArray(portfolioData.roles)
  ? portfolioData.roles.filter((role) => typeof role === "string" && role.trim())
  : [];

function startTyping() {
  if (!typingNode || !roles.length) {
    typingNode?.parentElement?.setAttribute("hidden", "");
    return;
  }

  if (prefersReducedMotion) {
    typingNode.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = false;
  typingNode.textContent = roles[0];

  function tick() {
    const role = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    typingNode.textContent = role.slice(0, characterIndex);
    typingNode.setAttribute("aria-label", role);
    let delay = deleting ? 38 : 76;

    if (!deleting && characterIndex === role.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    window.setTimeout(tick, delay);
  }

  tick();
}

startTyping();

document.querySelectorAll(".portrait-image").forEach((image) => {
  const errorMessage = image.parentElement.querySelector(".portrait-error");
  const showPortrait = () => image.classList.add("is-loaded");
  image.addEventListener("load", showPortrait, { once: true });
  image.addEventListener(
    "error",
    () => {
      image.hidden = true;
      errorMessage.hidden = false;
    },
    { once: true },
  );
  if (image.complete && image.naturalWidth > 0) showPortrait();
});

const heroSection = document.querySelector(".hero");
if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  let pointerFrame = 0;
  heroSection.addEventListener("pointermove", (event) => {
    if (pointerFrame) return;
    const pointerX = event.clientX;
    const pointerY = event.clientY;
    pointerFrame = window.requestAnimationFrame(() => {
      const bounds = heroSection.getBoundingClientRect();
      const x = (pointerX - bounds.left) / bounds.width - 0.5;
      const y = (pointerY - bounds.top) / bounds.height - 0.5;
      heroSection.style.setProperty("--pointer-x", String(Math.max(-1, Math.min(1, x * 2))));
      heroSection.style.setProperty("--pointer-y", String(Math.max(-1, Math.min(1, y * 2))));
      pointerFrame = 0;
    });
  });
  heroSection.addEventListener("pointerleave", () => {
    heroSection.style.setProperty("--pointer-x", "0");
    heroSection.style.setProperty("--pointer-y", "0");
  });
}

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  menu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  menu.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const counterElements = document.querySelectorAll("[data-counter]");
function animateCounters() {
  counterElements.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    if (prefersReducedMotion || target === 0) {
      counter.textContent = String(target);
      return;
    }
    const startTime = performance.now();
    const duration = 900;
    function updateCounter(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      counter.textContent = String(Math.round(target * progress));
      if (progress < 1) window.requestAnimationFrame(updateCounter);
    }
    window.requestAnimationFrame(updateCounter);
  });
}

const stats = document.querySelector(".stats-grid");
if (stats && "IntersectionObserver" in window) {
  const statsObserver = new IntersectionObserver(
    (entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateCounters();
        observer.disconnect();
      }
    },
    { threshold: 0.3 },
  );
  statsObserver.observe(stats);
} else {
  animateCounters();
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const backToTop = document.querySelector(".back-to-top");
backToTop.classList.remove("is-visible");
backToTop.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});
window.addEventListener(
  "scroll",
  () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 480);
  },
  { passive: true },
);

const projectFilters = document.querySelectorAll("[data-project-filter]");
projectFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selectedCategory = filter.dataset.projectFilter;
    projectFilters.forEach((button) => {
      const isActive = button === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll(".project-card[data-project-category]").forEach((card) => {
      card.hidden =
        selectedCategory !== "all" && card.dataset.projectCategory !== selectedCategory;
    });
  });
});

function normalizeSkillName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

document.querySelectorAll("[data-floating-skill]").forEach((label) => {
  label.addEventListener("click", (event) => {
    event.preventDefault();
    const targetSkill = normalizeSkillName(label.dataset.floatingSkill);
    const skillRows = [...document.querySelectorAll(".skill-row")];
    const matchingRows = skillRows.filter((row) =>
      label.dataset.floatingSkill
        .split("&")
        .some((name) => normalizeSkillName(row.querySelector(".skill-name").textContent) === normalizeSkillName(name)),
    );
    const skillsSection = document.querySelector("#skills");
    skillsSection.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    skillRows.forEach((row) => row.classList.remove("is-highlighted"));
    matchingRows.forEach((row) => row.classList.add("is-highlighted"));
    if (targetSkill && matchingRows.length) {
      window.setTimeout(() => {
        matchingRows.forEach((row) => row.classList.remove("is-highlighted"));
      }, 2200);
    }
  });
});

const activeSectionLinks = document.querySelectorAll(".nav-link, .brand[href^=\"#\"]");
const observedSections = [...activeSectionLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean)
  .filter((section, index, sections) => sections.indexOf(section) === index);

function updateActiveSection() {
  const headerHeight = document.querySelector(".site-header").offsetHeight;
  const marker = headerHeight + Math.min(140, window.innerHeight * 0.2);
  let activeSection = observedSections[0];

  observedSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) activeSection = section;
  });

  activeSectionLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeSection?.id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

let activeSectionFrame = 0;
window.addEventListener(
  "scroll",
  () => {
    if (!activeSectionFrame) {
      activeSectionFrame = window.requestAnimationFrame(() => {
        updateActiveSection();
        activeSectionFrame = 0;
      });
    }
  },
  { passive: true },
);
window.addEventListener("resize", updateActiveSection);
updateActiveSection();

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const formFields = [...contactForm.querySelectorAll("input, textarea")];

function setFormStatus(message, state) {
  formStatus.textContent = message;
  formStatus.classList.toggle("is-error", state === "error");
  formStatus.classList.toggle("is-success", state === "success");
}

formFields.forEach((field) => {
  field.addEventListener("input", () => {
    field.setCustomValidity("");
    field.removeAttribute("aria-invalid");
    setFormStatus(
      "This form validates your message locally; it does not send or store it.",
      "neutral",
    );
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const blankField = formFields.find((field) => !field.value.trim());
  formFields.forEach((field) => {
    field.setCustomValidity(
      field.value.trim() ? "" : `${field.labels[0].textContent.replace("*", "").trim()} is required.`,
    );
  });

  const invalidField = blankField || formFields.find((field) => !field.checkValidity());
  if (invalidField) {
    const message = blankField
      ? `${blankField.labels[0].textContent.replace("*", "").trim()} is required.`
      : invalidField.type === "email"
        ? "Enter a valid email address."
        : "Please check the highlighted field.";
    setFormStatus(message, "error");
    invalidField.setAttribute("aria-invalid", "true");
    invalidField.reportValidity();
    return;
  }

  const senderName = formFields.find((field) => field.name === "name").value.trim();
  const confirmation = portfolioData.email
    ? `Thanks, ${senderName}. Your details are valid, but this portfolio does not send messages. Email ${portfolioData.email} directly.`
    : `Thanks, ${senderName}. Your details are valid, but no message destination is configured.`;
  setFormStatus(confirmation, "success");
});

const resumeFrame = document.querySelector(".resume-preview iframe");
if (resumeFrame && portfolioData.resume?.path) {
  const showResumeError = () => {
    const error = document.createElement("p");
    error.className = "resume-preview-error";
    error.setAttribute("role", "status");
    error.textContent = `Preview unavailable. Use the download link to view ${portfolioData.resume.fileName || "the résumé"}.`;
    resumeFrame.replaceWith(error);
  };

  fetch(portfolioData.resume.path)
    .then((response) => {
      if (!response.ok) showResumeError();
    })
    .catch(showResumeError);
}
