import { icon } from "./icons.js";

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

export function renderSharedHeader(
  data,
  { basePath = "", activeId = "home", menuOpen = false } = {}
) {
  const resolveHref = (item) => {
    if (item.page === "blog") {
      return basePath ? "./" : "blog/";
    }
    return `${basePath}#${item.id}`;
  };

  const navItems = data.nav
    .map((item) => {
      const isActive = item.id === activeId;
      const sectionAttr = item.page ? "" : ` data-section="${escapeHtml(item.id)}"`;
      return `<li><a class="nav-link${isActive ? " is-active" : ""}" href="${escapeHtml(resolveHref(item))}"${sectionAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("");

  const mobileItems = data.nav
    .map((item) => {
      const isActive = item.id === activeId;
      const sectionAttr = item.page ? "" : ` data-section="${escapeHtml(item.id)}"`;
      return `<li><a class="mobile-nav-link${isActive ? " is-active" : ""}" href="${escapeHtml(resolveHref(item))}"${sectionAttr}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("");

  const brandHref = basePath ? `${basePath}#home` : "#home";
  const cvHref = `${basePath}${data.cvHref}`;

  return `
    <header class="site-header">
      <div class="container nav-inner">
        <a class="brand" href="${escapeHtml(brandHref)}">${escapeHtml(data.brand)}</a>
        <div class="nav-right">
          <nav aria-label="Primary navigation">
            <ul class="nav-links">${navItems}</ul>
          </nav>
          <div class="nav-actions">
            <a
              class="nav-cv-link"
              href="${escapeHtml(cvHref)}"
              aria-label="${escapeHtml(data.cvAriaLabel || data.cvLabel)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${icon("fileText", 14)}
              <span>${escapeHtml(data.cvLabel)}</span>
            </a>
            <button
              type="button"
              class="lang-toggle"
              id="lang-toggle"
              aria-label="${escapeHtml(data.langToggleAria)}"
            >${escapeHtml(data.langToggleLabel)}</button>
            <button
              type="button"
              class="menu-toggle"
              id="menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded="${menuOpen ? "true" : "false"}"
              aria-controls="mobile-drawer"
            >${icon(menuOpen ? "x" : "menu", 18)}</button>
          </div>
        </div>
      </div>
    </header>
    <div class="mobile-drawer${menuOpen ? " is-open" : ""}" id="mobile-drawer">
      <div class="container">
        <ul class="mobile-nav-list">${mobileItems}</ul>
      </div>
    </div>
  `;
}

export function renderSharedFooter(data, { basePath = "" } = {}) {
  const cvHref = `${basePath}${data.cvHref}`;
  const blogHref = basePath ? "./" : "blog/";
  const blogLabel = data.lang === "zh-CN" ? "博客" : "Blog";

  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <span>${escapeHtml(data.footer.copyright)}</span>
          <span> · </span>
          <span>${escapeHtml(data.footer.updated)}</span>
        </div>
        <div class="footer-links">
          <a href="${escapeHtml(blogHref)}">${escapeHtml(blogLabel)}</a>
          <a href="mailto:yangjq@hust.edu.cn">Email</a>
          <a href="https://github.com/LyrineYang" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/lyrineyang" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="${escapeHtml(cvHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.cvLabel)}</a>
        </div>
      </div>
    </footer>
  `;
}
