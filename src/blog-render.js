import { icon } from "./icons.js";
import { escapeHtml, renderSharedFooter, renderSharedHeader } from "./layout.js";
import { BLOG_POSTS, BLOG_UI } from "./data/posts.js";
import { renderMarkdown } from "./markdown.js";
import { renderPostCover } from "./visuals.js";

function renderBlogList(langKey, { category = "all", query = "" }) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;
  const isZh = langKey === "zh";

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
    ? `<div class="writing-grid">${filtered
        .map((post) => {
          const detailHref =
            post.kind === "external" && post.externalUrl
              ? post.externalUrl
              : post.kind === "essay" && post.essayUrl
                ? post.essayUrl
                : `#post/${encodeURIComponent(post.slug)}`;
          const extAttrs =
            post.kind === "external" ? ' target="_blank" rel="noopener noreferrer"' : "";
          const openAppBtn =
            post.kind === "app" && post.appUrl
              ? `<a class="chip chip--accent" href="${escapeHtml(post.appUrl)}">${escapeHtml(ui.openApp)} ↗</a>`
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
                <h2 class="writing-title">
                  <a href="${escapeHtml(detailHref)}"${extAttrs}>${escapeHtml(post.title[langKey] || post.title.en)}</a>
                </h2>
                <p class="writing-summary">${escapeHtml(post.summary[langKey] || post.summary.en)}</p>
                <div class="chip-group">
                  <a class="chip" href="${escapeHtml(detailHref)}"${extAttrs}>${escapeHtml(readLabel)} →</a>
                  ${openAppBtn}
                </div>
              </div>
            </article>
          `;
        })
        .join("")}</div>`
    : `<div class="blog-empty">${escapeHtml(ui.emptySearch)}</div>`;

  const kicker = isZh ? "博客与笔记" : "Essays & Notes";

  return `
    <div class="page-shell">
      <section class="blog-head">
        <p class="section-kicker">${kicker}</p>
        <h1 class="blog-heading">${escapeHtml(ui.heading)}</h1>
        <p class="blog-intro">${escapeHtml(ui.intro)}</p>
      </section>
      <div class="blog-controls">
        <div class="filter-pills" role="group" aria-label="Post categories">${pills}</div>
        <div class="blog-search-wrap">
          ${icon("search", 14)}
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
      ${listHtml}
    </div>
  `;
}

function renderBlogReader(langKey, post, { markdownBody, loading, error, showPreview }) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;

  if (!post) {
    return `
      <div class="page-shell reader-section">
        <a class="reader-back" href="#">← ${escapeHtml(ui.backToBlog)}</a>
        <div class="blog-empty">${escapeHtml(ui.notFound)}</div>
      </div>
    `;
  }

  const isApp = post.kind === "app" && post.appUrl;

  const appSection = isApp
    ? `
      <div class="reader-app-bar">
        <p class="reader-app-copy">${escapeHtml(ui.appBanner)}</p>
        <div class="chip-group">
          <button type="button" class="chip" id="toggle-preview">
            ${escapeHtml(showPreview ? ui.hidePreview : ui.showPreview)}
          </button>
          <a class="chip chip--accent" href="${escapeHtml(post.appUrl)}">
            ${escapeHtml(ui.openFullscreen)} ↗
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
    bodyHtml = `<p class="section-note">${escapeHtml(ui.loading)}</p>`;
  } else if (error) {
    bodyHtml = `<div class="blog-empty">${escapeHtml(ui.loadError)}</div>`;
  } else if (markdownBody) {
    bodyHtml = `<div class="prose">${renderMarkdown(markdownBody)}</div>`;
  }

  return `
    <div class="page-shell reader-section">
      <a class="reader-back" href="#">← ${escapeHtml(ui.backToBlog)}</a>
      <header class="reader-header">
        <div class="post-meta">
          <span class="post-cat">${escapeHtml(post.category[langKey] || post.category.en)}</span>
          <span>·</span>
          <span>${escapeHtml(post.date)}</span>
          <span>·</span>
          <span>${escapeHtml(post.readingTime[langKey] || post.readingTime.en)}</span>
        </div>
        <h1 class="reader-title">${escapeHtml(post.title[langKey] || post.title.en)}</h1>
      </header>
      ${appSection}
      ${bodyHtml}
    </div>
  `;
}

export function renderBlogPage(
  profileData,
  {
    langKey = "en",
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
    ${renderSharedHeader(profileData, { basePath: "../", activeId: "writing" })}
    <main id="main-content">${content}</main>
    ${renderSharedFooter(profileData, { basePath: "../" })}
  `;
}
