import { portfolioData as data } from "./data/portfolioData.js";

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
const display = (value) => (value ? escapeHtml(value) : "");
const list = (value) => (Array.isArray(value) ? value : []);
const slug = (value = "") =>
  String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const iconPaths = {
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 17v4h14v-4"/>',
  github:
    '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.4 13.4 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18.1V22"/>',
  linkedin:
    '<path d="M4 9v11M4 4v.01M9 20v-6a5 5 0 0 1 10 0v6M9 9v11"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  code: '<path d="m8 17-5-5 5-5m8 10 5-5-5-5m-2-7-4 20"/>',
  spark: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"/>',
  game: '<path d="M6 11h4m-2-2v4m7-1h.01M18 10h.01"/><path d="M7 7h10a4 4 0 0 1 3.9 3.2l1 5a2.4 2.4 0 0 1-3.9 2.3L15 15H9l-3 2.5a2.4 2.4 0 0 1-3.9-2.3l1-5A4 4 0 0 1 7 7Z"/>',
  play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>',
  plus: '<path d="M12 5v14m-7-7h14"/>',
};

export function icon(name, className = "") {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.spark}</svg>`;
}

function socialLinks(className = "social-link") {
  return list(data.socialLinks)
    .map(
      (social) =>
        social.url
          ? `<a class="${className}" href="${escapeHtml(social.url)}" target="_blank" rel="noreferrer" aria-label="Visit ${display(data.name)} on ${display(social.name)}" title="${display(social.name)}">${icon(social.icon)}</a>`
          : "",
    )
    .join("");
}

export function header() {
  const navigation = list(data.navigation);
  return `
    <header class="site-header" id="top">
      <nav class="navigation container" aria-label="Main navigation">
        <a class="brand" href="#home" aria-label="${display(data.name)} home"><span class="brand-mark">${display(data.initials?.slice(0, 1).toLowerCase() || "t")}.</span><span class="brand-name">${display(data.name)}<span class="brand-period">.</span></span></a>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="primary-menu"><span></span><span></span></button>
        <div class="nav-menu" id="primary-menu">
          ${navigation.map((item) => `<a class="nav-link" href="${escapeHtml(item.href)}">${display(item.label)}</a>`).join("")}
          ${data.email ? `<a class="nav-cta" href="mailto:${escapeHtml(data.email)}">Let’s talk ${icon("arrow")}</a>` : ""}
        </div>
      </nav>
    </header>`;
}

export function hero() {
  const floatingSkills = list(data.floatingSkills);
  const photoLocation = data.location?.split(",")[0]?.trim().toUpperCase();
  return `
    <section class="hero section-shell" id="home" aria-labelledby="hero-title">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="status-pulse"></span> A curious mind, just getting started</div>
          <h1 id="hero-title">Hi, I’m<br /><span class="hero-name">${display(data.name)}.</span><br /><span class="hero-heading-accent">${display(data.headline)}</span></h1>
          ${data.heroIntroduction ? `<p class="hero-intro">${display(data.heroIntroduction)}</p>` : ""}
          ${list(data.roles).length ? `<div class="hero-role"><span class="role-prefix">Currently:</span><span class="typing-text" aria-label="${display(data.roles[0])}">${display(data.roles[0])}</span><span class="typing-cursor" aria-hidden="true"></span></div>` : ""}
          <div class="hero-actions">
            <a class="button button-primary" href="#projects">Explore my work ${icon("arrow")}</a>
            ${data.resume?.path ? `<a class="button button-secondary" href="${escapeHtml(data.resume.path)}" download="${escapeHtml(data.resume.fileName || "resume.pdf")}">${icon("download")} Download résumé</a>` : ""}
          </div>
          <div class="hero-meta">
            ${data.location ? `<div class="hero-location">${icon("pin")} ${display(data.location)}</div>` : ""}
            <div class="social-links" aria-label="Social profiles">${socialLinks()}</div>
          </div>
        </div>
        <div class="hero-portrait-wrap">
          <div class="portrait-orbit orbit-one" aria-hidden="true"></div>
          <div class="portrait-orbit orbit-two" aria-hidden="true"></div>
          <div class="portrait-frame">
            <img class="portrait-image" src="${escapeHtml(data.portrait)}" alt="${display(data.portraitAlt || `Portrait of ${data.name}`)}" width="1024" height="1365" fetchpriority="high" decoding="async" />
            <p class="portrait-error" role="status" hidden>Profile photograph could not be loaded.</p>
            <div class="portrait-shade" aria-hidden="true"></div>
            <div class="portrait-caption"><span class="caption-dot"></span><span>${display(photoLocation)}</span><span class="caption-line"></span><span>PROFILE</span></div>
          </div>
          ${floatingSkills.map((skill, i) => `<a class="floating-skill floating-skill-${i + 1}" href="#skills" data-floating-skill="${display(skill)}"><span></span>${display(skill)}</a>`).join("")}
          <div class="portrait-index" aria-hidden="true">01 / THE BEGINNING</div>
        </div>
      </div>
      <a class="scroll-cue" href="#about"><span class="scroll-line"></span> Scroll to explore</a>
    </section>`;
}

export function about() {
  return `
    <section class="section section-about" id="about" aria-labelledby="about-title">
      <div class="container">
        <div class="section-heading reveal">
          <span class="section-kicker">01 — A little about me</span>
          <h2 id="about-title">Curiosity is where<br />my story <span class="text-accent">starts.</span></h2>
        </div>
        <div class="about-layout">
          <div class="about-copy reveal">
            ${data.biography ? `<p class="about-lead">${display(data.biography)}</p>` : ""}
              ${data.biographyContinuation ? `<p>${display(data.biographyContinuation)}</p>` : ""}
            <a class="text-link" href="#journey">Follow my journey ${icon("arrow")}</a>
          </div>
          <div class="about-aside">
            <article class="about-card reveal"><span class="card-index">01</span>${icon("code", "about-card-icon")}<h3>Learn by making</h3><p>Programming is a way to ask questions, test an idea, and understand a problem a little better.</p></article>
            <article class="about-card about-card-accent reveal"><span class="card-index">02</span>${icon("spark", "about-card-icon")}<h3>Room to explore</h3><p>From web development to video editing, I’m finding the tools and creative work that make me curious.</p></article>
          </div>
        </div>
        <div class="stats-grid reveal" aria-label="At a glance">
          ${list(data.statistics).map((stat) => `<div class="stat-item"><div class="stat-value"><span data-counter="${Number(stat.value) || 0}">0</span>${stat.suffix ? `<sup>${display(stat.suffix)}</sup>` : ""}</div><div class="stat-label">${display(stat.label)}</div></div>`).join("")}
        </div>
      </div>
    </section>`;
}

export function journey() {
  const education = [...list(data.education)].sort(
    (first, second) => (second.order || 0) - (first.order || 0),
  );
  const results = data.academicResults || {};
  const previousEducation = education.filter((item) => item.percentage != null);
  return `
    <section class="section section-journey" id="journey" aria-labelledby="journey-title">
      <div class="container">
        <div class="section-heading section-heading-split reveal">
          <div><span class="section-kicker">02 — The journey so far</span><h2 id="journey-title">Building a foundation,<br /><span class="text-accent">one step at a time.</span></h2></div>
          <p class="section-side-note">A work in progress—and that’s exactly the point.</p>
        </div>
        <div class="journey-grid">
          <div class="education-panel">
            <h3 class="panel-label">Education <span class="panel-rule"></span></h3>
            <div class="timeline">
              ${education.map((item, index) => `<details class="timeline-item reveal"${index === 0 ? " open" : ""}><summary class="timeline-summary"><span class="timeline-marker">${index === 0 ? '<span></span>' : ""}</span><span class="timeline-content"><span class="timeline-topline">${item.period ? `<span class="timeline-period">${display(item.period)}</span>` : ""}${item.status ? `<span class="timeline-status ${index === 0 ? "status-current" : ""}">${display(item.status)}</span>` : ""}</span>${item.title ? `<span class="timeline-title">${display(item.title)}</span>` : ""}</span><span class="timeline-toggle" aria-hidden="true">+</span></summary><div class="timeline-expanded">${item.institution ? `<p class="timeline-institution">${display(item.institution)}</p>` : ""}${item.detail ? `<p class="timeline-detail">${display(item.detail)}</p>` : ""}${item.percentage != null ? `<p class="timeline-detail">Academic result · ${display(item.percentage)}%</p>` : ""}</div></details>`).join("") || '<p class="empty-state">Education details will be added soon.</p>'}
            </div>
          </div>
          <div class="academics-panel reveal">
            <h3 class="panel-label">Academic record <span class="panel-rule"></span></h3>
            ${results.note ? `<p class="academic-note">${display(results.note)}</p>` : ""}
            <div class="academic-cards">${list(results.items).map((item) => `<article class="academic-card"><span>${display(item.label)}</span><strong>${display(item.value)}</strong>${item.detail ? `<small>${display(item.detail)}</small>` : ""}${icon("plus", "academic-plus")}</article>`).join("")}${list(results.semesters).map((item) => `<article class="academic-card semester-result"><span>${display(item.semester || item.label || "Semester result")}</span>${item.sgpa != null ? `<strong>SGPA ${display(item.sgpa)}</strong>` : ""}${item.cgpa != null ? `<small>CGPA ${display(item.cgpa)}</small>` : ""}${item.marks != null ? `<small>Marks ${display(item.marks)}</small>` : ""}</article>`).join("")}${!list(results.items).length && !list(results.semesters).length ? '<p class="empty-state">College results will appear here when available.</p>' : ""}</div>
            ${previousEducation.length ? `<div class="school-marks"><span>Previous results</span><div>${previousEducation.map((item) => `<span>${display(item.title)}</span><strong>${display(item.percentage)}%</strong>`).join("")}</div></div>` : ""}
          </div>
        </div>
        ${data.experience ? `<article class="experience-note reveal"><div class="experience-icon">${icon("spark")}</div><div>${data.experience.label ? `<span class="section-kicker">${display(data.experience.label)}</span>` : ""}${data.experience.title ? `<h3>${display(data.experience.title)}</h3>` : ""}${data.experience.description ? `<p>${display(data.experience.description)}</p>` : ""}</div><span class="experience-number">01<span> / NOW</span></span></article>` : ""}
      </div>
    </section>`;
}

function skillRow(skill) {
  const mark = skill.mark || skill.name?.slice(0, 2) || "•";
  return `<div class="skill-row" id="skill-${slug(skill.name)}"><span class="skill-mark" aria-hidden="true">${display(mark)}</span><span class="skill-indicator ${display(skill.state)}"></span><span class="skill-name">${display(skill.name)}</span><span class="skill-level">${display(skill.level)}</span></div>`;
}

export function skills() {
  const groups = list(data.skillGroups);
  const unstarted = groups.flatMap((group) =>
    list(group.skills).filter(
      (skill) =>
        skill.state === "not-started" ||
        String(skill.level || "").toLowerCase().includes("not started"),
    ),
  );
  return `
    <section class="section section-skills" id="skills" aria-labelledby="skills-title">
      <div class="container">
        <div class="section-heading section-heading-split reveal">
          <div><span class="section-kicker">03 — Tools in my toolkit</span><h2 id="skills-title">Learning out loud.<br /><span class="text-accent">Growing with every line.</span></h2></div>
          <p class="section-side-note">A snapshot of what I’m using, learning, and yet to begin.</p>
        </div>
        <div class="skill-groups">${groups.map((group, i) => ({ ...group, skills: list(group.skills) })).filter((group) => group.skills.some((skill) => skill.state !== "not-started" && !String(skill.level || "").toLowerCase().includes("not started"))).map((group, i) => `<article class="skill-group reveal"><div class="skill-group-heading">${icon(group.icon)}<h3>${display(group.title)}</h3><span>0${i + 1}</span></div><div class="skill-list">${group.skills.filter((skill) => skill.state !== "not-started" && !String(skill.level || "").toLowerCase().includes("not started")).map(skillRow).join("")}</div></article>`).join("") || '<p class="empty-state">Skills will be added soon.</p>'}</div>
        ${unstarted.length ? `<aside class="unstarted-skills reveal"><div><span class="section-kicker">Learning list</span><h3>Not started yet</h3></div><div class="unstarted-skill-list">${unstarted.map(skillRow).join("")}</div></aside>` : ""}
        <div class="skill-legend reveal"><span><i class="legend-dot learning"></i>Learning / current</span><span><i class="legend-dot tool"></i>Tools I use</span><span><i class="legend-dot not-started"></i>Not started yet</span></div>
      </div>
    </section>`;
}

export function projects() {
  const projectList = list(data.projects);
  const categories = [...new Set(projectList.map((project) => project.category).filter(Boolean))];
  return `
    <section class="section section-projects" id="projects" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading section-heading-split reveal">
          <div><span class="section-kicker">04 — A work in progress</span><h2 id="projects-title">Ideas, meet<br /><span class="text-accent">experimentation.</span></h2></div>
          <p class="section-side-note">Small steps, honest progress, and plenty left to learn.</p>
        </div>
        ${categories.length > 1 ? `<div class="project-filters" role="group" aria-label="Filter projects">${["All", ...categories].map((category, index) => `<button class="project-filter${index === 0 ? " is-active" : ""}" type="button" data-project-filter="${index === 0 ? "all" : slug(category)}" aria-pressed="${index === 0}">${display(category)}</button>`).join("")}</div>` : ""}
        <div class="project-list">${projectList.map((project, index) => `<article class="project-card reveal" data-project-category="${slug(project.category)}">
          <div class="project-visual"><div class="project-coordinate">${display(project.coordinate || data.location?.toUpperCase())}</div><div class="project-map-lines" aria-hidden="true"></div><div class="project-monogram">${display(project.monogram || project.name?.slice(0, 2) || "01")}</div><span class="map-pin map-pin-one"></span><span class="map-pin map-pin-two"></span><span class="map-pin map-pin-three"></span><div class="project-visual-label">${display(project.visualLabel || project.category || "PROJECT")}</div></div>
          <div class="project-details"><div class="project-overline"><span class="project-status-dot"></span>${display(project.eyebrow || project.status)}</div><h3>${display(project.name)}<span class="project-index"> / ${String(index + 1).padStart(3, "0")}</span></h3>${project.description ? `<p>${display(project.description)}</p>` : ""}<div class="project-tags">${list(project.technology).map((tech) => `<span>${display(tech)}</span>`).join("")}${project.status ? `<span>${display(project.status)}</span>` : ""}</div><div class="project-links">${project.liveUrl ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noreferrer">Explore the project ${icon("arrow")}</a>` : ""}${project.repositoryUrl ? `<a href="${escapeHtml(project.repositoryUrl)}" target="_blank" rel="noreferrer" aria-label="View ${display(project.name)} source code on GitHub">Source ${icon("github")}</a>` : ""}</div></div>
        </article>`).join("") || '<p class="empty-state">Projects are taking shape. Check back soon.</p>'}</div>
      </div>
    </section>`;
}

export function achievements() {
  const items = list(data.achievements);
  if (!items.length) return "";
  return `
    <section class="section section-achievements" id="achievements" aria-labelledby="achievements-title">
      <div class="container achievements-layout">
        <div class="section-heading reveal"><span class="section-kicker">05 — Learning beyond class</span><h2 id="achievements-title">Every experience<br />adds <span class="text-accent">a new spark.</span></h2><p class="section-side-note">A small but meaningful first step outside the classroom.</p></div>
        <div class="achievement-list">${items.map((item, i) => `<article class="achievement-card reveal"><span class="achievement-number">0${i + 1}</span><div class="achievement-icon">${icon(item.icon)}</div><div class="achievement-info">${item.meta ? `<span>${display(item.meta)}</span>` : ""}<h3>${display(item.title)}</h3>${item.description ? `<p>${display(item.description)}</p>` : ""}</div><span class="achievement-check" aria-label="Completed">✓</span></article>`).join("")}</div>
      </div>
    </section>`;
}

export function interests() {
  const items = list(data.interests);
  if (!items.length) return "";
  return `
    <section class="section section-interests" id="interests" aria-labelledby="interests-title">
      <div class="container interests-layout">
        <div class="section-heading reveal"><span class="section-kicker">06 — The person behind the pixels</span><h2 id="interests-title">Off-screen,<br /><span class="text-accent">still exploring.</span></h2><p class="section-side-note">The things I enjoy make space for a different kind of curiosity.</p></div>
        <div class="interest-cloud reveal">${items.map((item, i) => `<span class="interest-chip interest-chip-${i + 1}">${icon(item.icon)}${display(item.name)}</span>`).join("")}<span class="interest-orbit interest-orbit-one" aria-hidden="true"></span><span class="interest-orbit interest-orbit-two" aria-hidden="true"></span></div>
      </div>
    </section>`;
}

export function quote() {
  if (!data.quote?.text) return "";
  return `
    <section class="quote-section" aria-label="Featured quote">
      <div class="quote-backdrop" aria-hidden="true">“</div>
      <div class="container quote-inner reveal"><span class="section-kicker">A thought I carry with me</span><blockquote>${display(data.quote.text)}</blockquote><div class="quote-attribution"><span></span><div>${data.quote.attribution ? `<strong>${display(data.quote.attribution)}</strong>` : ""}${data.quote.source ? `<small>${display(data.quote.source)}</small>` : ""}</div></div></div>
    </section>`;
}

export function resume() {
  if (!data.resume?.path) return "";
  return `
    <section class="section section-resume" id="resume" aria-labelledby="resume-title">
      <div class="container resume-layout">
        <div class="resume-copy reveal"><span class="section-kicker">07 — A document in progress</span><h2 id="resume-title">The story,<br /><span class="text-accent">on paper.</span></h2><p>My résumé brings together what I’m learning and where I’m headed. It will grow with me.</p><a class="button button-primary" href="${escapeHtml(data.resume.path)}" download="${escapeHtml(data.resume.fileName || "resume.pdf")}">${icon("download")} Download résumé</a><span class="resume-file">${display(data.resume.fileName || "Résumé")} <span>· PDF</span></span></div>
        <div class="resume-preview reveal"><div class="resume-preview-top"><span><i></i><i></i><i></i></span><span>DOCUMENT PREVIEW</span><span>PDF</span></div><iframe src="${escapeHtml(data.resume.path)}#toolbar=0&navpanes=0&scrollbar=0" title="Preview of ${display(data.name)}’s résumé" loading="lazy"></iframe><a class="resume-preview-link" href="${escapeHtml(data.resume.path)}" target="_blank" rel="noreferrer">Open document in a new tab ${icon("arrow")}</a></div>
      </div>
    </section>`;
}

export function contact() {
  const email = data.email;
  const phone = data.phone;
  return `
    <section class="section section-contact" id="contact" aria-labelledby="contact-title">
      <div class="container contact-layout">
        <div class="contact-copy reveal"><span class="section-kicker">08 — Start a conversation</span><h2 id="contact-title">Have something<br />on your <span class="text-accent">mind?</span></h2><p>I’m always glad to connect, learn from others, or talk about an interesting idea.</p><div class="contact-channels">${email ? `<a class="contact-email" href="mailto:${escapeHtml(email)}">${icon("mail")} ${display(email)} ${icon("arrow", "contact-arrow")}</a>` : ""}${phone ? `<a class="contact-email" href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ""))}">${icon("phone")} ${display(phone)}</a>` : ""}</div><div class="contact-socials">${socialLinks("social-link")}</div></div>
        <form class="contact-form reveal" id="contact-form" novalidate><div class="form-heading"><span>01 — YOUR NOTE</span><span class="form-required">* Required</span></div><label for="contact-name">Your name <span>*</span></label><input id="contact-name" name="name" autocomplete="name" placeholder="How should I address you?" required aria-describedby="form-status" /><label for="contact-email">Email address <span>*</span></label><input id="contact-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required aria-describedby="form-status" /><label for="contact-message">What’s on your mind? <span>*</span></label><textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about it..." required aria-describedby="form-status"></textarea><button class="button button-primary" type="submit">Validate message ${icon("arrow")}</button><p class="form-note" id="form-status" role="status" aria-live="polite">This form validates your message locally; it does not send or store it.</p></form>
      </div>
    </section>`;
}

export function footer() {
  return `
    <footer class="site-footer"><div class="container footer-inner"><a class="brand footer-brand" href="#home" aria-label="${display(data.name)} home"><span class="brand-mark">${display(data.initials?.slice(0, 1).toLowerCase() || "t")}.</span><span class="brand-name">${display(data.name)}<span class="brand-period">.</span></span></a>${data.location ? `<p>Made with curiosity in ${display(data.location)}.</p>` : ""}<a class="footer-credit" href="https://www.dypcoei.edu.in/incubation-centre/" target="_blank" rel="noopener noreferrer">Designed by Incubation Center, DYPCOEI</a><span class="footer-copyright">© <span id="current-year"></span> ${display(data.name)}</span><a class="back-to-top" href="#top" aria-label="Back to top">${icon("arrow")}</a></div></footer>`;
}
