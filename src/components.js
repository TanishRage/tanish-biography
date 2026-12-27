import { portfolioData as data } from "./data/portfolioData.js";

const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

export function header() {
  return `
    <header class="site-header">
      <nav class="nav container" aria-label="Primary navigation">
        <a class="brand" href="#home" aria-label="Return to profile overview">
          <span class="brand-mark">${esc(data.initials)}</span>
          <span><strong>${esc(data.name)}</strong><small>${esc(data.designation)}</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-menu" aria-label="Open menu">
          <span></span><span></span>
        </button>
        <div class="nav-menu" id="primary-menu">
          ${data.navigation.map((item) => `<a class="nav-link" href="${esc(item.href)}">${esc(item.label)}</a>`).join("")}
          <a class="nav-cta" href="#contact">Contact office</a>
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
            <div class="demo-badge"><span></span> Demonstration profile</div>
            <p class="eyebrow">Academic leadership · Institutional excellence</p>
            <h1 id="profile-name">${esc(data.name)}</h1>
            <p class="designation">${esc(data.designation)}</p>
            <p class="institution">${esc(data.institution)}</p>
            <p class="hero-intro">Advancing engineering education through academic integrity, purposeful innovation and collaborative institutional leadership.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#leadership">Explore leadership</a>
              <a class="button button-secondary" href="#contact">Office contact</a>
            </div>
          </div>
          <div class="portrait-panel">
            <div class="portrait-frame">
              <img src="${esc(data.portrait)}" alt="${esc(data.portraitAlt)}" width="900" height="1100" fetchpriority="high" decoding="async" />
              <div class="portrait-caption"><span>Principal &amp; Director</span><small>Institutional leadership</small></div>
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
            <p class="section-kicker">About the Director</p>
            <h2 id="about-title">Leadership grounded in <em>academic purpose.</em></h2>
          </header>
          <div class="section-copy reveal">
            <p class="lead">This demonstration profile presents an executive academic leader committed to strengthening teaching quality, research relevance and student outcomes.</p>
            <p>The Director's role is centered on institutional stewardship: aligning faculty development, curriculum design and industry partnerships with the evolving needs of engineering education.</p>
            <p class="data-note">Demonstration data only — qualifications, experience and achievements shown on this website are fictional placeholders.</p>
          </div>
        </div>
      </section>`;
}
