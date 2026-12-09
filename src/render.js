import {
  escapeHtml,
  renderRichSegments,
  renderSharedFooter,
  renderSharedHeader,
} from "./layout.js";
import { BLOG_POSTS, BLOG_UI } from "./data/posts.js";
import { renderPaperVisual, renderPostCover } from "./visuals.js";

function renderHero(data, isZh) {
  const { hero } = data;
  const cvHref = data.cvHref;
  const cvText = isZh ? "简历 PDF" : "CV (PDF)";

  const portraitHtml = hero.portrait
    ? `<img class="hero-portrait" src="${escapeHtml(hero.portrait)}" alt="${escapeHtml(hero.portraitAlt || hero.name)}" width="216" height="256" decoding="async" />`
    : "";

  const pillarsHtml = hero.pillars
    .map(
      (p) => `
      <article class="pillar-card">
        <div class="pillar-media">
          <img
            src="${escapeHtml(p.image)}"
            alt="${escapeHtml(p.imageAlt)}"
            width="480"
            height="300"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="pillar-body">
          <span class="pillar-index">${escapeHtml(p.index)}</span>
          <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
          <p class="pillar-desc">${escapeHtml(p.description)}</p>
        </div>
      </article>
    `
    )
    .join("");

  const statusHtml = hero.statusLine
    ? `<p class="hero-status"><span class="status-dot" aria-hidden="true"></span><span>${renderRichSegments(hero.statusLine)}</span></p>`
    : "";

  return `
    <section id="about" class="hero-section">
      <div class="page-shell">
        <div class="hero-folio">
          <div class="hero-folio-top">
            <div class="hero-identity-grid">
              <div class="hero-identity">
                <p class="hero-eyebrow">${escapeHtml(hero.eyebrow)}</p>
                <h1 class="hero-name">${escapeHtml(hero.name)}</h1>
                <p class="hero-affiliation">${escapeHtml(hero.affiliation)}</p>
                <p class="hero-advisor">${renderRichSegments(hero.advisorLine)}</p>
                ${statusHtml}
                <div class="hero-actions">
                  <a class="action-pill action-pill--dark" href="mailto:lyrineyang@gmail.com">lyrineyang@gmail.com</a>
                  <a class="action-pill" href="https://github.com/LyrineYang" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                  <a class="action-pill" href="https://www.linkedin.com/in/lyrineyang" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                  <a class="action-pill action-pill--clay" href="${escapeHtml(cvHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cvText)} ↗</a>
                </div>
              </div>
              ${portraitHtml}
            </div>
          </div>

          <div class="hero-folio-bottom">
            <div class="vision-folio-grid">
              <div class="vision-aside">
                <span class="vision-label">${escapeHtml(hero.visionLabel)}</span>
                <p class="vision-anchor">${escapeHtml(hero.visionAnchor)}</p>
              </div>
              <p class="vision-prose">${renderRichSegments(hero.visionSegments)}</p>
            </div>
          </div>
        </div>

        <div class="pillars-block">
          <div class="subsection-label-row">
            <span class="eyebrow-tag">${escapeHtml(hero.pillarsHeading)}</span>
          </div>
          <div class="pillars-grid">${pillarsHtml}</div>
        </div>
      </div>
    </section>
  `;
}

function renderPublications(pub, isZh) {
  const featuredHtml = pub.featured
    .map((item) => {
      const badgeHtml = item.badge
        ? `<span class="badge badge--${escapeHtml(item.badge.kind)}">${escapeHtml(item.badge.text)}</span>`
        : "";
      const linksHtml = item.links.length
        ? `<div class="chip-group">${item.links
            .map((l) =>
              l.internal
                ? `<a class="chip${l.accent ? " chip--accent" : ""}" href="${escapeHtml(l.href)}">${escapeHtml(l.label)} →</a>`
                : `<a class="chip${l.accent ? " chip--accent" : ""}" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
            )
            .join("")}</div>`
        : "";

      return `
        <article class="pub-spotlight">
          <div class="pub-visual-col">
            ${renderPaperVisual(item.visualKey, isZh)}
          </div>
          <div class="pub-content-col">
            <div class="pub-venue-row">
              <span class="pub-venue">${escapeHtml(item.venue)}</span>
              ${badgeHtml}
            </div>
            <h3 class="pub-title">${escapeHtml(item.title)}</h3>
            <p class="pub-authors">${renderRichSegments(item.authors)}</p>
            <p class="pub-summary">${renderRichSegments(item.summary)}</p>
            ${linksHtml}
          </div>
        </article>
      `;
    })
    .join("");

  const preprintsHtml = pub.preprints
    .map((item) => {
      const linksHtml = item.links.length
        ? `<div class="chip-group">${item.links
            .map((l) =>
              l.internal
                ? `<a class="chip${l.accent ? " chip--accent" : ""}" href="${escapeHtml(l.href)}">${escapeHtml(l.label)} →</a>`
                : `<a class="chip${l.accent ? " chip--accent" : ""}" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`
            )
            .join("")}</div>`
        : "";

      return `
        <article class="preprint-row">
          <div class="preprint-meta-col">
            <span class="pub-venue">${escapeHtml(item.venue)}</span>
          </div>
          <div class="preprint-body-col">
            <h3 class="preprint-title">${escapeHtml(item.title)}</h3>
            <p class="pub-authors">${renderRichSegments(item.authors)}</p>
            <p class="pub-summary">${renderRichSegments(item.summary)}</p>
            ${linksHtml}
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="publications" class="content-section">
      <div class="page-shell">
        <div class="section-header">
          <div>
            <p class="section-kicker">${escapeHtml(pub.kicker)}</p>
            <h2 class="section-heading">${escapeHtml(pub.heading)}</h2>
          </div>
          <p class="section-note">${escapeHtml(pub.aside)}</p>
        </div>

        <div class="pub-list">${featuredHtml}</div>

        <div class="preprints-group">
          <p class="eyebrow-tag">${escapeHtml(pub.preprintsHeading)}</p>
          ${preprintsHtml}
        </div>
      </div>
    </section>
  `;
}

function renderProjects(projects) {
  const cardsHtml = projects.items
    .map((proj) => {
      const tagsHtml = proj.tags
        .map((t) => `<span class="meta-tag">${escapeHtml(t)}</span>`)
        .join("");

      return `
        <article class="project-card">
          <div class="project-top">
            <div>
              <h3 class="project-title">
                <a href="${escapeHtml(proj.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.title)}</a>
              </h3>
              <p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>
            </div>
            <span class="project-year">${escapeHtml(proj.date)}</span>
          </div>
          <p class="project-desc">${renderRichSegments(proj.description)}</p>
          <div class="project-foot">
            <div class="tag-row">${tagsHtml}</div>
            <a class="chip" href="${escapeHtml(proj.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.linkLabel)} ↗</a>
          </div>
        </article>
      `;
    })
    .join("");

  const moreHtml = projects.more
    .map((item) => {
      const linksHtml = item.links
        .map((l) => {
          const attrs = l.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          const cls = l.accent ? "chip chip--accent" : "chip";
          return `<a class="${cls}" href="${escapeHtml(l.href)}"${attrs}>${escapeHtml(l.label)}${l.external ? " ↗" : ""}</a>`;
        })
        .join("");

      return `
        <div class="compact-project-row">
          <div class="compact-project-main">
            <span class="compact-project-title">${escapeHtml(item.title)}</span>
            <span class="compact-project-sub">${escapeHtml(item.subtitle)}</span>
          </div>
          <div class="compact-project-right">
            <span class="project-year">${escapeHtml(item.date)}</span>
            <div class="chip-group">${linksHtml}</div>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <section id="projects" class="content-section">
      <div class="page-shell">
        <div class="section-header">
          <div>
            <p class="section-kicker">${escapeHtml(projects.kicker)}</p>
            <h2 class="section-heading">${escapeHtml(projects.heading)}</h2>
          </div>
          <p class="section-note">${escapeHtml(projects.aside)}</p>
        </div>

        <div class="project-grid">${cardsHtml}</div>

        <div class="compact-projects-block">
          <p class="eyebrow-tag">${escapeHtml(projects.moreHeading)}</p>
          <div class="compact-project-list">${moreHtml}</div>
        </div>
      </div>
    </section>
  `;
}

function renderEducation(edu) {
  const rowsHtml = edu.items
    .map((item) => {
      const detailsHtml = item.details
        ? `<p class="edu-details">${escapeHtml(item.details)}</p>`
        : "";

      return `
        <article class="edu-row">
          <div class="edu-emblem">
            <img
              class="edu-logo ${escapeHtml(item.logoClass || "")}"
              src="${escapeHtml(item.logo)}"
              alt="${escapeHtml(item.logoAlt || item.org)}"
              width="58"
              height="58"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="edu-main">
            <div class="edu-head">
              <h3 class="edu-org">${escapeHtml(item.org)}</h3>
              <span class="edu-period">${escapeHtml(item.period)}</span>
            </div>
            <div class="edu-subrow">
              <p class="edu-degree">${escapeHtml(item.degree)}</p>
              <span class="edu-location">${escapeHtml(item.location)}</span>
            </div>
            ${detailsHtml}
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="education" class="content-section">
      <div class="page-shell">
        <div class="section-header">
          <div>
            <p class="section-kicker">${escapeHtml(edu.kicker)}</p>
            <h2 class="section-heading">${escapeHtml(edu.heading)}</h2>
          </div>
        </div>
        <div class="edu-list">${rowsHtml}</div>
      </div>
    </section>
  `;
}

function renderSkills(skills) {
  const cardsHtml = skills.groups
    .map((g) => {
      const coursesHtml = g.courses
        .map((c) =>
          c.href
            ? `<a class="course-pill" href="${escapeHtml(c.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.label)} ↗</a>`
            : `<span class="course-pill course-pill--static">${escapeHtml(c.label)}</span>`
        )
        .join("");

      return `
        <article class="skill-card">
          <div class="skill-card-head">
            <span class="skill-index">${escapeHtml(g.index)}</span>
            <h3 class="skill-title">${escapeHtml(g.title)}</h3>
          </div>
          <p class="skill-desc">${escapeHtml(g.description)}</p>
          <div class="course-row">${coursesHtml}</div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="skills" class="content-section">
      <div class="page-shell">
        <div class="section-header">
          <div>
            <p class="section-kicker">${escapeHtml(skills.kicker)}</p>
            <h2 class="section-heading">${escapeHtml(skills.heading)}</h2>
          </div>
          <p class="section-note">${escapeHtml(skills.aside)}</p>
        </div>
        <div class="skill-grid">${cardsHtml}</div>
      </div>
    </section>
  `;
}

function renderWriting(writing, langKey) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;
  const posts = BLOG_POSTS.filter((p) => p.featured).slice(0, 4);
  if (!posts.length) return "";

  const cardsHtml = posts
    .map((post) => {
      const detailHref =
        post.kind === "essay" && post.essayUrlFromRoot
          ? post.essayUrlFromRoot
          : `blog/#post/${encodeURIComponent(post.slug)}`;
      const openBtn =
        post.kind === "app" && post.appUrlFromRoot
          ? `<a class="chip chip--accent" href="${escapeHtml(post.appUrlFromRoot)}">${escapeHtml(ui.openApp)} ↗</a>`
          : "";
      const readLabel =
        post.kind === "app"
          ? ui.readAndPreview
          : post.kind === "essay"
            ? ui.readInteractive || ui.readMore
            : ui.readMore;

      return `
        <article class="writing-card">
          ${renderPostCover(post.slug)}
          <div class="writing-card-body">
            <div class="post-meta">
              <span class="post-cat">${escapeHtml(post.category[langKey] || post.category.en)}</span>
              <span>·</span>
              <span>${escapeHtml(post.date)}</span>
              <span>·</span>
              <span>${escapeHtml(post.readingTime[langKey] || post.readingTime.en)}</span>
            </div>
            <h3 class="writing-title">
              <a href="${escapeHtml(detailHref)}">${escapeHtml(post.title[langKey] || post.title.en)}</a>
            </h3>
            <p class="writing-summary">${escapeHtml(post.summary[langKey] || post.summary.en)}</p>
            <div class="chip-group">
              <a class="chip" href="${escapeHtml(detailHref)}">${escapeHtml(readLabel)} →</a>
              ${openBtn}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  return `
    <section id="writing" class="content-section">
      <div class="page-shell">
        <div class="section-header">
          <div>
            <p class="section-kicker">${escapeHtml(writing.kicker)}</p>
            <h2 class="section-heading">${escapeHtml(writing.heading)}</h2>
          </div>
          <a class="section-more" href="blog/">${escapeHtml(writing.viewAll)} →</a>
        </div>
        <div class="writing-grid">${cardsHtml}</div>
      </div>
    </section>
  `;
}

function renderContact(contact) {
  return `
    <section id="contact" class="content-section contact-section">
      <div class="page-shell">
        <div class="contact-plate">
          <div class="contact-copy">
            <p class="contact-kicker">${escapeHtml(contact.kicker)}</p>
            <h2 class="contact-heading">${escapeHtml(contact.heading)}</h2>
            <p class="contact-body">${escapeHtml(contact.body)}</p>
          </div>
          <div class="contact-actions">
            <div class="contact-email-group">
              <a class="dark-pill dark-pill--clay" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>
              <button
                type="button"
                class="dark-pill"
                id="copy-email-btn"
                data-email="${escapeHtml(contact.email)}"
                data-label="${escapeHtml(contact.copyLabel)}"
                data-copied="${escapeHtml(contact.copiedLabel)}"
              >${escapeHtml(contact.copyLabel)}</button>
            </div>
            <div class="contact-links-group">
              <a class="dark-pill" href="https://github.com/LyrineYang" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a class="dark-pill" href="https://www.linkedin.com/in/lyrineyang" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a class="dark-pill" href="assets/cv/Junqi_Yang_CV_en.pdf" target="_blank" rel="noopener noreferrer">${escapeHtml(contact.cvEnLabel)} ↗</a>
              <a class="dark-pill" href="assets/cv/Junqi_Yang_CV_zh.pdf" target="_blank" rel="noopener noreferrer">${escapeHtml(contact.cvZhLabel)} ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderPage(data, { langKey = "en" } = {}) {
  const isZh = langKey === "zh";
  return `
    <a class="skip-link" href="#main-content">${escapeHtml(data.skipToContent)}</a>
    ${renderSharedHeader(data, { basePath: "", activeId: "about" })}
    <main id="main-content">
      ${renderHero(data, isZh)}
      ${renderPublications(data.publications, isZh)}
      ${renderProjects(data.projects)}
      ${renderEducation(data.education)}
      ${renderSkills(data.skills)}
      ${renderWriting(data.writing, langKey)}
      ${renderContact(data.contact)}
    </main>
    ${renderSharedFooter(data, { basePath: "" })}
  `;
}
