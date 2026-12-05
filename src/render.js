import { icon } from "./icons.js";
import {
  escapeHtml,
  renderRichSegments,
  renderSharedFooter,
  renderSharedHeader,
} from "./layout.js";
import { BLOG_POSTS, BLOG_UI } from "./data/posts.js";

function renderHero(hero) {
  const contacts = hero.contacts
    .map((c) => {
      const attrs = c.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const extIcon = c.external ? icon("externalLink", 13, "icon-ext") : "";
      return `
        <li>
          <a class="contact-link" href="${escapeHtml(c.href)}"${attrs}>
            ${icon(c.icon, 16, "icon-lead")}
            <span>${escapeHtml(c.label)}</span>
            ${extIcon}
          </a>
        </li>
      `;
    })
    .join("");

  const bioHtml = hero.bio
    .map((para) => `<p>${renderRichSegments(para)}</p>`)
    .join("");

  const portraitHtml = hero.portrait
    ? `
      <img
        class="hero-portrait"
        src="${escapeHtml(hero.portrait)}"
        alt="${escapeHtml(hero.portraitAlt || hero.name)}"
        width="276"
        height="327"
        decoding="async"
      />
    `
    : "";

  return `
    <section id="home" class="section hero-section">
      <div class="container hero-grid">
        <div class="hero-main">
          <h1 class="hero-name">${escapeHtml(hero.name)}</h1>
          <p class="hero-role">${escapeHtml(hero.role)}</p>
          <p class="hero-affiliation">${escapeHtml(hero.affiliation)}</p>
          <ul class="contact-list">${contacts}</ul>
          <div class="hero-bio">${bioHtml}</div>
        </div>
        <aside class="hero-aside" aria-label="Portrait and research focus">
          ${portraitHtml}
          <div class="interests-box">
            <h2 class="interests-heading">${escapeHtml(hero.interestsHeading)}</h2>
            <p class="interests-summary">
              ${escapeHtml(hero.interestsLead)}<span class="interests-highlight">${escapeHtml(hero.interestsHighlight)}</span>${escapeHtml(hero.interestsTail)}
            </p>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function renderPublications(pub) {
  const groupsHtml = pub.groups
    .map((group) => {
      const cards = group.items
        .map((item) => {
          const badgeHtml = item.badge
            ? `<span class="pub-badge pub-badge--${escapeHtml(item.badge.kind)}">${escapeHtml(item.badge.text)}</span>`
            : "";

          const linksHtml = item.links.length
            ? `<div class="pub-links">${item.links
                .map(
                  (l) =>
                    `<a class="action-chip" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${icon(l.icon, 13)}<span>${escapeHtml(l.label)}</span></a>`
                )
                .join("")}</div>`
            : "";

          return `
            <article class="pub-card${item.featured ? " pub-card--featured" : ""}">
              <div class="pub-top">
                <div class="pub-venue-group">
                  <span class="pub-venue">${escapeHtml(item.venue)}</span>
                  ${badgeHtml}
                </div>
                ${linksHtml}
              </div>
              <h3 class="pub-title">${escapeHtml(item.title)}</h3>
              <p class="pub-authors">${renderRichSegments(item.authors)}</p>
              <p class="pub-summary">${renderRichSegments(item.summary)}</p>
            </article>
          `;
        })
        .join("");

      return `
        <h3 class="subsection-title">${escapeHtml(group.label)}</h3>
        <div class="pub-list">${cards}</div>
      `;
    })
    .join("");

  return `
    <section id="publications" class="section section--alt">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(pub.heading)}</h2>
          <p class="section-aside">${escapeHtml(pub.aside)}</p>
        </div>
        ${groupsHtml}
      </div>
    </section>
  `;
}

function renderProjects(projects) {
  const cards = projects.items
    .map((proj) => {
      const tags = proj.tags
        .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
        .join("");
      return `
        <article class="project-card">
          <div class="project-head">
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <span class="project-date">${escapeHtml(proj.date)}</span>
          </div>
          <p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>
          <p class="project-desc">${renderRichSegments(proj.description)}</p>
          <div class="project-footer">
            <div class="tag-row">${tags}</div>
            <a class="action-chip" href="${escapeHtml(proj.href)}" target="_blank" rel="noopener noreferrer">
              ${icon("github", 14)}
              <span>${escapeHtml(proj.linkLabel)}</span>
              ${icon("externalLink", 12)}
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="projects" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(projects.heading)}</h2>
          <p class="section-aside">${escapeHtml(projects.aside)}</p>
        </div>
        <div class="project-grid">${cards}</div>
      </div>
    </section>
  `;
}

function renderWritingPreview(writing, langKey) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;
  const featuredPosts = BLOG_POSTS.filter((p) => p.featured).slice(0, 3);
  if (!featuredPosts.length) return "";

  const cards = featuredPosts
    .map((post) => {
      const detailHref = `blog/#post/${encodeURIComponent(post.slug)}`;
      const tags = (post.tags[langKey] || post.tags.en)
        .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
        .join("");
      const openAppBtn =
        post.kind === "app" && post.appUrlFromRoot
          ? `<a class="action-chip action-chip--primary" href="${escapeHtml(post.appUrlFromRoot)}">${icon("externalLink", 13)}<span>${escapeHtml(ui.openApp)}</span></a>`
          : "";
      const readLabel = post.kind === "app" ? ui.readAndPreview : ui.readMore;

      return `
        <article class="post-card${post.pinned ? " post-card--pinned" : ""}">
          <div class="post-meta-row">
            <div class="post-meta-left">
              <span class="pub-badge pub-badge--status">${escapeHtml(post.category[langKey] || post.category.en)}</span>
              <span>${escapeHtml(post.date)}</span>
              <span>·</span>
              <span>${escapeHtml(post.readingTime[langKey] || post.readingTime.en)}</span>
            </div>
          </div>
          <h3 class="post-title">
            <a href="${escapeHtml(detailHref)}">${escapeHtml(post.title[langKey] || post.title.en)}</a>
          </h3>
          <p class="post-summary">${escapeHtml(post.summary[langKey] || post.summary.en)}</p>
          <div class="post-footer">
            <div class="tag-row">${tags}</div>
            <div class="post-actions">
              <a class="action-chip" href="${escapeHtml(detailHref)}">
                ${icon("bookOpen", 13)}
                <span>${escapeHtml(readLabel)}</span>
              </a>
              ${openAppBtn}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="writing" class="section section--alt">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(writing.heading)}</h2>
          <a class="section-more-link" href="blog/">
            <span>${escapeHtml(writing.viewAll)}</span>
            ${icon("arrowRight", 15)}
          </a>
        </div>
        <div class="blog-list">${cards}</div>
      </div>
    </section>
  `;
}

function renderResearch(research) {
  const items = research.items
    .map(
      (item) => `
      <article class="entry-item">
        <div class="entry-head">
          <h3 class="entry-org">${escapeHtml(item.org)}</h3>
          <span class="entry-period">${escapeHtml(item.period)}</span>
        </div>
        <div class="entry-meta">
          <span class="entry-meta-item">${icon("mapPin", 14)}<span>${escapeHtml(item.location)}</span></span>
          <span class="entry-meta-item">${icon("microscope", 14)}<span>${renderRichSegments(item.role)}</span></span>
        </div>
        <p class="entry-body">${renderRichSegments(item.body)}</p>
      </article>
    `
    )
    .join("");

  return `
    <section id="research" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(research.heading)}</h2>
        </div>
        <div class="entry-list">${items}</div>
      </div>
    </section>
  `;
}

function renderEducation(education) {
  const items = education.items
    .map(
      (item) => `
      <article class="entry-item">
        <div class="entry-head">
          <h3 class="entry-org">${escapeHtml(item.org)}</h3>
          <span class="entry-period">${escapeHtml(item.period)}</span>
        </div>
        <div class="entry-meta">
          <span class="entry-meta-item">${icon("mapPin", 14)}<span>${escapeHtml(item.location)}</span></span>
          <span class="entry-meta-item">${icon("graduationCap", 15)}<span>${escapeHtml(item.degree)}</span></span>
        </div>
        ${item.details ? `<p class="entry-body">${escapeHtml(item.details)}</p>` : ""}
      </article>
    `
    )
    .join("");

  return `
    <section id="education" class="section section--alt">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(education.heading)}</h2>
        </div>
        <div class="entry-list">${items}</div>
      </div>
    </section>
  `;
}

function renderSkills(skills) {
  const cards = skills.groups
    .map((group) => {
      const coursePills = group.courses
        .map((c) =>
          c.href
            ? `<a class="tag-pill tag-pill--link" href="${escapeHtml(c.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.label)}</a>`
            : `<span class="tag-pill">${escapeHtml(c.label)}</span>`
        )
        .join("");

      const stackPills = group.tags
        .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
        .join("");

      return `
        <article class="capability-card">
          <div class="capability-head">
            ${icon(group.icon, 17)}
            <h3 class="capability-title">${escapeHtml(group.title)}</h3>
          </div>
          <p class="capability-desc">${escapeHtml(group.description)}</p>
          <span class="capability-sublabel">${escapeHtml(group.courseLabel)}</span>
          <div class="tag-row">${coursePills}${stackPills}</div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(skills.heading)}</h2>
          <p class="section-aside">${escapeHtml(skills.aside)}</p>
        </div>
        <div class="capability-grid">${cards}</div>
      </div>
    </section>
  `;
}

export function renderPage(data, { langKey = "en", menuOpen = false } = {}) {
  return `
    <a class="skip-link" href="#main-content">${escapeHtml(data.skipToContent)}</a>
    ${renderSharedHeader(data, { basePath: "", activeId: "home", menuOpen })}
    <main id="main-content">
      ${renderHero(data.hero)}
      ${renderPublications(data.publications)}
      ${renderProjects(data.projects)}
      ${renderWritingPreview(data.writing, langKey)}
      ${renderResearch(data.research)}
      ${renderEducation(data.education)}
      ${renderSkills(data.skills)}
    </main>
    ${renderSharedFooter(data, { basePath: "" })}
  `;
}
