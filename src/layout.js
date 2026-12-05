export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderRichSegments(segments) {
  return segments
    .map((seg) => {
      if (typeof seg === "string") return escapeHtml(seg);
      if (seg.strong) {
        return `<strong class="metric-strong">${escapeHtml(seg.strong)}</strong>`;
      }
      if (seg.self) {
        return `<span class="author-self">${escapeHtml(seg.self)}</span>`;
      }
      if (seg.link && seg.href) {
        const isExternal = /^https?:\/\//.test(seg.href);
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a class="inline-link" href="${escapeHtml(seg.href)}"${attrs}>${escapeHtml(seg.link)}</a>`;
      }
      return "";
    })
    .join("");
}

export function renderSharedHeader(data, { basePath = "", activeId = "about" } = {}) {
  const brandHref = basePath ? `${basePath}` : "#about";

  const navHtml = data.nav
    .map((item) => {
      let href;
      if (item.page === "blog") {
        href = basePath ? "./" : "blog/";
      } else {
        href = basePath ? `${basePath}#${item.id}` : `#${item.id}`;
      }
      const cls = `nav-pill${item.id === activeId ? " is-active" : ""}`;
      return `<li><a class="${cls}" data-nav-id="${escapeHtml(item.id)}" href="${escapeHtml(href)}">${escapeHtml(item.label)}</a></li>`;
    })
    .join("");

  return `
    <header class="site-header" id="top">
      <div class="page-shell">
        <div class="header-row">
          <a class="wordmark" href="${escapeHtml(brandHref)}">
            <span class="wordmark-text">${escapeHtml(data.brand)}</span>
          </a>
          <nav class="header-nav-wrap" aria-label="Primary navigation">
            <ul class="pill-nav">
              ${navHtml}
              <li>
                <button
                  type="button"
                  class="nav-pill nav-pill--lang"
                  id="lang-toggle"
                  aria-label="${escapeHtml(data.langToggleAria)}"
                >${escapeHtml(data.langToggleLabel)}</button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  `;
}

export function renderSharedFooter(data, { basePath = "" } = {}) {
  const cvHref = `${basePath}${data.cvHref}`;
  const blogHref = basePath ? "./" : "blog/";
  const blogLabel = data.lang === "zh-CN" ? "博客" : "Blog";
  const cvLabel = data.lang === "zh-CN" ? "简历" : "CV";

  return `
    <footer class="site-footer">
      <div class="page-shell">
        <div class="footer-row">
          <div class="footer-meta">
            <span>${escapeHtml(data.footer.copyright)}</span>
            <span class="sep-dot">·</span>
            <span>${escapeHtml(data.footer.updated)}</span>
          </div>
          <div class="footer-links">
            <a href="${escapeHtml(blogHref)}">${escapeHtml(blogLabel)}</a>
            <a href="mailto:lyrineyang@gmail.com">Email</a>
            <a href="https://github.com/LyrineYang" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/lyrineyang" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="${escapeHtml(cvHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cvLabel)}</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
