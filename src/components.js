import { portfolioData as data } from "./data/portfolioData.js";

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

export function header() {
  return `
    <header class="site-header">
      <nav class="nav container" aria-label="Primary navigation">
        <a class="brand" href="#home" aria-label="${esc(data.name)} home">
          <span class="brand-mark">${esc(data.initials)}</span>
          <span><strong>${esc(data.name)}</strong><small>${esc(data.role)}</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-menu" aria-label="Open menu">
          <span></span><span></span>
        </button>
        <div class="nav-menu" id="primary-menu">
          ${data.navigation.map((item) => `<a class="nav-link" href="${esc(item.href)}">${esc(item.label)}</a>`).join("")}
          <a class="nav-cta" href="#contact">Get in touch</a>
        </div>
      </nav>
    </header>`;
}

export function hero() {
  return `
    <main id="main-content">
      <section class="hero" id="home" aria-labelledby="profile-name">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Computer engineering · Pune, India</p>
            <h1 id="profile-name">${esc(data.name)}</h1>
            <p class="designation">${esc(data.headline)}</p>
            <p class="institution">${esc(data.role)}</p>
            <p class="hero-intro">${esc(data.heroIntroduction)}</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#projects">Explore my work</a>
              <a class="button button-secondary" href="${esc(data.resume.path)}" download="${esc(data.resume.fileName)}">Download résumé</a>
            </div>
            <div class="hero-socials" aria-label="Social profiles">
              ${data.socialLinks.map((social) => `<a href="${esc(social.url)}" target="_blank" rel="noopener noreferrer">${esc(social.name)}</a>`).join("")}
            </div>
          </div>
          <div class="portrait-panel">
            <div class="portrait-frame">
              <img src="${esc(data.portrait)}" alt="${esc(data.portraitAlt)}" width="1024" height="1365" fetchpriority="high" decoding="async" />
              <div class="portrait-caption"><span>${esc(data.name)}</span><small>${esc(data.location)}</small></div>
            </div>
          </div>
        </div>
      </section>`;
}

export function about() {
  return `
      <section class="section" id="about" aria-labelledby="about-title">
        <div class="container split-layout">
          <header class="section-heading reveal">
            <p class="section-kicker">About me</p>
            <h2 id="about-title">Curiosity is where <em>my story starts.</em></h2>
          </header>
          <div class="section-copy reveal">
            <p class="lead">${esc(data.biography)}</p>
            <p>${esc(data.biographyContinuation)}</p>
          </div>
        </div>
      </section>`;
}
