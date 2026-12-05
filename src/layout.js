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

export function renderSharedHeader(data, { basePath = "", activeId = "home" } = {}) {
  const brandHref = basePath ? `${basePath}` : "#top";
  const cvHref = `${basePath}${data.cvHref}`;

  const items = [
    {
      id: "home",
      label: data.lang === "zh-CN" ? "首页" : "Home",
      href: basePath ? `${basePath}` : "#top",
      external: false,
    },
    {
      id: "research",
      label: data.lang === "zh-CN" ? "研究" : "Research",
      href: `${basePath}#research`,
      external: false,
    },
    {
      id: "blog",
      label: data.lang === "zh-CN" ? "博客" : "Blog",
      href: basePath ? "./" : "blog/",
      external: false,
    },
    {
      id: "cv",
      label: data.lang === "zh-CN" ? "简历" : "CV",
      href: cvHref,
      external: true,
    },
  ];

  const navHtml = items
    .map((item) => {
      const cls = `masthead-link${item.id === activeId ? " is-active" : ""}`;
      const attrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<li><a class="${cls}" href="${escapeHtml(item.href)}"${attrs}>${escapeHtml(item.label)}</a></li>`;
    })
    .join("");

  return `
    <header class="masthead" id="top">
      <div class="page-shell">
        <div class="masthead-row">
          <a class="masthead-title" href="${escapeHtml(brandHref)}">${escapeHtml(data.brand)}</a>
          <nav aria-label="Primary navigation">
            <ul class="masthead-nav">
              ${navHtml}
              <li>
                <button
                  type="button"
                  class="lang-link"
                  id="lang-toggle"
                  aria-label="${escapeHtml(data.langToggleAria)}"
                >${escapeHtml(data.langToggleLabel)}</button>
              </li>
            </ul>
          </nav>
        </div>
        <hr class="slender-rule" />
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
        <hr class="slender-rule" />
        <div class="footer-row">
          <div>
            <span>${escapeHtml(data.footer.copyright)}</span>
            <span> · </span>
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
