import { icon } from "./icons.js";
import { escapeHtml, renderSharedFooter, renderSharedHeader } from "./layout.js";
import { BLOG_POSTS, BLOG_UI } from "./data/posts.js";
import { renderMarkdown } from "./markdown.js";

function renderBlogList(langKey, { category = "all", query = "" }) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;

  // Build dynamic category pills from all posts
  const categoryMap = new Map();
  BLOG_POSTS.forEach((p) => {
    const label = p.category[langKey] || p.category.en;
    categoryMap.set(p.categoryKey, {
      key: p.categoryKey,
      label,
      count: (categoryMap.get(p.categoryKey)?.count || 0) + 1,
    });
  });

  const pills = [
    `<button type="button" class="filter-pill${category === "all" ? " is-active" : ""}" data-category="all">${escapeHtml(ui.allCategory)} (${BLOG_POSTS.length})</button>`,
    ...Array.from(categoryMap.values()).map(
      (cat) =>
        `<button type="button" class="filter-pill${category === cat.key ? " is-active" : ""}" data-category="${escapeHtml(cat.key)}">${escapeHtml(cat.label)} (${cat.count})</button>`
    ),
  ].join("");

  const q = query.trim().toLowerCase();
  const filtered = BLOG_POSTS.filter((p) => {
    if (category !== "all" && p.categoryKey !== category) return false;
    if (!q) return true;
    const hay = [
      p.title.en,
      p.title.zh,
      p.summary.en,
      p.summary.zh,
      ...(p.tags.en || []),
      ...(p.tags.zh || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  const listHtml = filtered.length
    ? filtered
        .map((post) => {
          const detailHref =
            post.kind === "external" && post.externalUrl
              ? post.externalUrl
              : `#post/${encodeURIComponent(post.slug)}`;
          const extAttrs =
            post.kind === "external" ? ' target="_blank" rel="noopener noreferrer"' : "";
          const tags = (post.tags[langKey] || post.tags.en)
            .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
            .join("");
          const pinnedBadge = post.pinned
            ? `<span class="pub-badge pub-badge--oral">${escapeHtml(ui.pinnedLabel)}</span>`
            : "";
          const openAppBtn =
            post.kind === "app" && post.appUrl
              ? `<a class="action-chip action-chip--primary" href="${escapeHtml(post.appUrl)}">${icon("externalLink", 13)}<span>${escapeHtml(ui.openApp)}</span></a>`
              : "";
          const readLabel = post.kind === "app" ? ui.readAndPreview : ui.readMore;

          return `
            <article class="post-card${post.pinned ? " post-card--pinned" : ""}">
              <div class="post-meta-row">
                <div class="post-meta-left">
                  ${pinnedBadge}
                  <span class="pub-badge pub-badge--status">${escapeHtml(post.category[langKey] || post.category.en)}</span>
                  <span>${icon("calendar", 13)} ${escapeHtml(post.date)}</span>
                  <span>·</span>
                  <span>${icon("clock", 13)} ${escapeHtml(post.readingTime[langKey] || post.readingTime.en)}</span>
                </div>
              </div>
              <h2 class="post-title">
                <a href="${escapeHtml(detailHref)}"${extAttrs}>${escapeHtml(post.title[langKey] || post.title.en)}</a>
              </h2>
              <p class="post-summary">${escapeHtml(post.summary[langKey] || post.summary.en)}</p>
              <div class="post-footer">
                <div class="tag-row">${tags}</div>
                <div class="post-actions">
                  <a class="action-chip" href="${escapeHtml(detailHref)}"${extAttrs}>
                    ${icon("bookOpen", 13)}
                    <span>${escapeHtml(readLabel)}</span>
                  </a>
                  ${openAppBtn}
                </div>
              </div>
            </article>
          `;
        })
        .join("")
    : `<div class="blog-empty">${escapeHtml(ui.emptySearch)}</div>`;

  return `
    <section class="section blog-header-section">
      <div class="container">
        <h1 class="section-title">${escapeHtml(ui.heading)}</h1>
        <p class="blog-intro">${escapeHtml(ui.intro)}</p>
      </div>
    </section>
    <section class="section section--alt">
      <div class="container">
        <div class="blog-controls">
          <div class="filter-pills" role="group" aria-label="Post categories">${pills}</div>
          <div class="blog-search-wrap">
            ${icon("search", 15)}
            <input
              type="search"
              id="blog-search"
              class="blog-search"
              value="${escapeHtml(query)}"
              placeholder="${escapeHtml(ui.searchPlaceholder)}"
              aria-label="${escapeHtml(ui.searchPlaceholder)}"
            />
          </div>
        </div>
        <div class="blog-list">${listHtml}</div>
      </div>
    </section>
  `;
}

function renderBlogReader(langKey, post, { markdownBody, loading, error, showPreview }) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;

  if (!post) {
    return `
      <section class="section">
        <div class="container reader-article">
          <div class="reader-nav">
            <a class="action-chip" href="#">${icon("arrowLeft", 14)}<span>${escapeHtml(ui.backToBlog)}</span></a>
          </div>
          <div class="blog-empty">${escapeHtml(ui.notFound)}</div>
        </div>
      </section>
    `;
  }

  const tags = (post.tags[langKey] || post.tags.en)
    .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
    .join("");

  const isApp = post.kind === "app" && post.appUrl;

  const appSection = isApp
    ? `
      <div class="reader-app-bar">
        <p class="reader-app-bar-copy">${escapeHtml(ui.appBanner)}</p>
        <div class="post-actions">
          <button type="button" class="action-chip" id="toggle-preview">
            ${escapeHtml(showPreview ? ui.hidePreview : ui.showPreview)}
          </button>
          <a class="action-chip action-chip--primary" href="${escapeHtml(post.appUrl)}">
            ${icon("externalLink", 13)}
            <span>${escapeHtml(ui.openFullscreen)}</span>
          </a>
        </div>
      </div>
      ${
        showPreview
          ? `
        <div class="app-embed-shell">
          <div class="app-embed-toolbar">
            <span>${escapeHtml(ui.livePreviewLabel)} · <strong>${escapeHtml(post.slug)}</strong></span>
            <a href="${escapeHtml(post.appUrl)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(ui.openFullscreen)} ↗
            </a>
          </div>
          <iframe
            class="app-embed-frame"
            src="${escapeHtml(post.appUrl)}"
            title="${escapeHtml(post.title[langKey] || post.title.en)}"
            loading="lazy"
          ></iframe>
        </div>
      `
          : ""
      }
    `
    : "";

  let bodyHtml = "";
  if (loading) {
    bodyHtml = `<p class="section-aside">${escapeHtml(ui.loading)}</p>`;
  } else if (error) {
    bodyHtml = `<div class="blog-empty">${escapeHtml(ui.loadError)}</div>`;
  } else if (markdownBody) {
    bodyHtml = `<div class="prose">${renderMarkdown(markdownBody)}</div>`;
  }

  return `
    <section class="section">
      <div class="container reader-article${isApp ? " reader-article--wide" : ""}">
        <div class="reader-nav">
          <a class="action-chip" href="#">
            ${icon("arrowLeft", 14)}
            <span>${escapeHtml(ui.backToBlog)}</span>
          </a>
        </div>
        <header class="reader-header">
          <div class="post-meta-left">
            <span class="pub-badge pub-badge--status">${escapeHtml(post.category[langKey] || post.category.en)}</span>
            <span>${icon("calendar", 13)} ${escapeHtml(post.date)}</span>
            <span>·</span>
            <span>${icon("clock", 13)} ${escapeHtml(post.readingTime[langKey] || post.readingTime.en)}</span>
          </div>
          <h1 class="reader-title">${escapeHtml(post.title[langKey] || post.title.en)}</h1>
          <div class="tag-row">${tags}</div>
        </header>
        ${appSection}
        ${bodyHtml}
      </div>
    </section>
  `;
}

export function renderBlogPage(
  profileData,
  {
    langKey = "en",
    menuOpen = false,
    activePostSlug = null,
    category = "all",
    query = "",
    markdownBody = "",
    loading = false,
    error = false,
    showPreview = true,
  }
) {
  const post = activePostSlug
    ? BLOG_POSTS.find((p) => p.slug === activePostSlug) || null
    : null;

  const content = activePostSlug
    ? renderBlogReader(langKey, post, { markdownBody, loading, error, showPreview })
    : renderBlogList(langKey, { category, query });

  return `
    <a class="skip-link" href="#main-content">${escapeHtml(profileData.skipToContent)}</a>
    ${renderSharedHeader(profileData, { basePath: "../", activeId: "blog", menuOpen })}
    <main id="main-content">${content}</main>
    ${renderSharedFooter(profileData, { basePath: "../" })}
  `;
}
