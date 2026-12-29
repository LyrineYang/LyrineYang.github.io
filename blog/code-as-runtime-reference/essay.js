/**
 * Standalone entry script for /blog/code-as-runtime-reference/
 * Syncs language with site-wide `junqi_homepage_lang` + ?lang=zh|en, mounts shared header/footer,
 * drives TOC scroll-spy, interactive concept diagrams, and hover/pin tooltips.
 */

import { PROFILE } from "../../src/data/profile.js";
import { escapeHtml, renderSharedFooter, renderSharedHeader } from "../../src/layout.js";
import { ESSAY_CONTENT } from "./content.js";
import {
  createTooltipController,
  renderFig1BottomUp,
  renderFig2DynamicValue,
  renderFig3CodeNeuralBoundary,
  renderHeroDeferredDecision,
} from "./charts.js";

const STORAGE_KEY = "junqi_homepage_lang";
const app = document.getElementById("app");
const tips = createTooltipController();

const state = {
  lang: resolveInitialLang(),
  heroScenario: "place",
  heroMode: "runtime",
  fig1Tab: "gaps", // 'gaps' | 'persist'
  fig2Tab: "upper", // 'upper' | 'backbone'
  fig3Regime: "hybrid", // 'whitebox' | 'hybrid' | 'future'
  activeSection: "sec-problem",
};

let tocObserver = null;

function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (q === "zh" || q === "en") return q;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Ignore restricted storage
  }
  return "zh";
}

function setLang(nextLang) {
  if (nextLang !== "zh" && nextLang !== "en") return;
  state.lang = nextLang;
  try {
    window.localStorage.setItem(STORAGE_KEY, nextLang);
  } catch {
    // Ignore storage error
  }
  const url = new URL(window.location.href);
  url.searchParams.set("lang", nextLang);
  window.history.replaceState({}, "", url.toString());
  renderAll();
}

function renderParagraphs(list) {
  return (list || []).map((html) => `<p>${html}</p>`).join("");
}

function renderAll() {
  tips.reset();

  const lang = state.lang;
  const isZh = lang === "zh";
  const profileData = PROFILE[lang] || PROFILE.en;
  const c = ESSAY_CONTENT[lang] || ESSAY_CONTENT.zh;
  const hintLabel = isZh ? "悬浮查看详情 · 点击锁定" : "Hover to inspect · Click to pin";

  document.documentElement.lang = isZh ? "zh-CN" : "en";
  document.title = c.pageTitle;

  const heroOut = renderHeroDeferredDecision({
    scenario: state.heroScenario,
    mode: state.heroMode,
    lang,
  });
  const fig1Svg = renderFig1BottomUp(tips, { tab: state.fig1Tab, lang });
  const fig2Svg = renderFig2DynamicValue(tips, { tab: state.fig2Tab, lang });
  const fig3Svg = renderFig3CodeNeuralBoundary(tips, { regime: state.fig3Regime, lang });

  const tocDesktop = c.toc
    .map(
      (item) => `
      <li>
        <a class="toc-link${state.activeSection === item.id ? " is-active" : ""}" href="#${item.id}" data-toc-id="${item.id}">
          ${escapeHtml(item.label)}
        </a>
      </li>`
    )
    .join("");

  const tocMobile = c.toc
    .map(
      (item) => `
      <a class="toc-mobile-pill${state.activeSection === item.id ? " is-active" : ""}" href="#${item.id}" data-toc-id="${item.id}">
        ${escapeHtml(item.label)}
      </a>`
    )
    .join("");

  const glanceItemsHtml = c.glanceStats
    .map(
      (s) => `
      <div class="glance-stat">
        <div class="glance-val${s.accent ? " glance-val--accent" : ""}">${escapeHtml(s.val)}</div>
        <div class="glance-label">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");

  const glanceMobileHtml = c.glanceStats
    .map(
      (s) => `
      <div class="glance-mobile-item">
        <div class="glance-val${s.accent ? " glance-val--accent" : ""}">${escapeHtml(s.val)}</div>
        <div class="glance-label">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");

  const scenarioBtns = c.hero.scenarios
    .map(
      (s) =>
        `<button type="button" class="poster-pill${
          state.heroScenario === s.id ? " is-active" : ""
        }" data-hero-scenario="${s.id}">${escapeHtml(s.label)}</button>`
    )
    .join("");

  const modeBtns = c.hero.modes
    .map(
      (m) =>
        `<button type="button" class="poster-pill poster-pill--accent${
          state.heroMode === m.id ? " is-active" : ""
        }" data-hero-mode="${m.id}">${escapeHtml(m.label)}</button>`
    )
    .join("");

  const regimeBtns = c.sec5.fig3.regimes
    .map(
      (r) =>
        `<button type="button" class="poster-pill${
          state.fig3Regime === r.id ? " is-active" : ""
        }" data-fig3-regime="${r.id}">${escapeHtml(r.label)}</button>`
    )
    .join("");

  app.innerHTML = `
    <a class="skip-link" href="#main-content">${escapeHtml(profileData.skipToContent)}</a>
    ${renderSharedHeader(profileData, { basePath: "../../", activeId: "writing", blogHref: "../" })}

    <div class="essay-shell" id="main-content">
      <!-- Left Sticky TOC -->
      <aside class="essay-toc-rail" aria-label="${escapeHtml(c.tocHeading)}">
        <p class="toc-heading">${escapeHtml(c.tocHeading)}</p>
        <ul class="toc-list">${tocDesktop}</ul>
      </aside>

      <!-- Center Main Reading Column -->
      <article class="essay-main">
        <div class="essay-topbar">
          <nav class="essay-breadcrumb" aria-label="Breadcrumb">
            <a href="../">${escapeHtml(c.breadcrumbBlog)}</a>
            <span>›</span>
            <span>${escapeHtml(c.breadcrumbKind)}</span>
            <span>·</span>
            <span>${escapeHtml(c.date)}</span>
            <span>·</span>
            <span>${escapeHtml(c.readingTime)}</span>
          </nav>
          <div class="essay-lang-pill" role="group" aria-label="Language switch">
            <button type="button" class="essay-lang-btn" data-set-lang="en" aria-pressed="${!isZh}">EN</button>
            <button type="button" class="essay-lang-btn" data-set-lang="zh" aria-pressed="${isZh}">中文</button>
          </div>
        </div>

        <header class="essay-header">
          <h1 class="essay-title">${escapeHtml(c.title)}</h1>
          <p class="essay-lead">${escapeHtml(c.lead)}</p>
          <div class="essay-byline-row">
            <span>${escapeHtml(c.authorPrefix)} <span class="essay-author">${escapeHtml(c.authorName)}</span></span>
            <span class="essay-scope-badge">${escapeHtml(c.scopeBadge)}</span>
          </div>
        </header>

        <!-- Mobile Sticky Horizontal TOC -->
        <nav class="essay-toc-mobile" aria-label="${escapeHtml(c.tocHeading)}">
          <div class="toc-mobile-strip">${tocMobile}</div>
        </nav>

        <!-- Mobile Core Ideas Ribbon -->
        <div class="glance-mobile">${glanceMobileHtml}</div>

        <!-- Interactive Hero Diagram -->
        <figure class="poster-card poster-card--hero" id="hero-runtime-ref">
          <div class="poster-head">
            <div>
              <p class="poster-kicker">${escapeHtml(c.hero.kicker)}</p>
              <h2 class="poster-title">${escapeHtml(c.hero.title)}</h2>
            </div>
          </div>
          <div class="poster-controls" style="margin-bottom: 0.45rem;">
            <div class="poster-pill-group">${scenarioBtns}</div>
          </div>
          <div class="poster-controls" style="margin-bottom: 0.72rem;">
            <div class="poster-pill-group">${modeBtns}</div>
          </div>
          <div class="poster-stage">${heroOut.svg}</div>
          <div class="hero-readout">${heroOut.readout}</div>
          <figcaption class="poster-caption">
            <span>${escapeHtml(c.hero.caption)}</span>
            <span class="poster-hint">${escapeHtml(c.hero.hint)}</span>
          </figcaption>
        </figure>

        <!-- Section 1 -->
        <section class="essay-section" id="sec-problem">
          <h2>${escapeHtml(c.sec1.heading)}</h2>
          ${renderParagraphs(c.sec1.paragraphs)}
          <div class="essay-lead-point"><p>${c.sec1.callout}</p></div>
        </section>

        <!-- Section 2 -->
        <section class="essay-section" id="sec-bottomup">
          <h2>${escapeHtml(c.sec2.heading)}</h2>
          ${renderParagraphs(c.sec2.beforeFig)}

          <figure class="poster-card" id="fig-1">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec2.fig1.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec2.fig1.title)}</h3>
              </div>
              <div class="poster-controls">
                <div class="poster-pill-group">
                  <button type="button" class="poster-pill${
                    state.fig1Tab === "gaps" ? " is-active" : ""
                  }" data-fig1-tab="gaps">${escapeHtml(c.sec2.fig1.tabA)}</button>
                  <button type="button" class="poster-pill${
                    state.fig1Tab === "persist" ? " is-active" : ""
                  }" data-fig1-tab="persist">${escapeHtml(c.sec2.fig1.tabB)}</button>
                </div>
              </div>
            </div>
            <div class="poster-stage">${fig1Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(
                state.fig1Tab === "gaps" ? c.sec2.fig1.captionA : c.sec2.fig1.captionB
              )}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec2.afterFig)}
          <div class="essay-lead-point"><p>${c.sec2.callout}</p></div>
        </section>

        <!-- Section 3 -->
        <section class="essay-section" id="sec-runtime-ref">
          <h2>${escapeHtml(c.sec3.heading)}</h2>
          ${renderParagraphs(c.sec3.paragraphs)}

          <div class="contrib-grid">
            ${c.sec3.pillars
              .map(
                (p) => `
              <div class="contrib-card">
                <p class="contrib-kicker">${escapeHtml(p.kicker)}</p>
                <h3 class="contrib-title">${escapeHtml(p.title)}</h3>
                <p class="contrib-desc">${escapeHtml(p.desc)}</p>
              </div>`
              )
              .join("")}
          </div>

          ${renderParagraphs(c.sec3.afterPillars)}
        </section>

        <!-- Section 4 -->
        <section class="essay-section" id="sec-dynamic-value">
          <h2>${escapeHtml(c.sec4.heading)}</h2>
          ${renderParagraphs(c.sec4.beforeFig)}

          <figure class="poster-card" id="fig-2">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec4.fig2.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec4.fig2.title)}</h3>
              </div>
              <div class="poster-controls">
                <div class="poster-pill-group">
                  <button type="button" class="poster-pill${
                    state.fig2Tab === "upper" ? " is-active" : ""
                  }" data-fig2-tab="upper">${escapeHtml(c.sec4.fig2.tabA)}</button>
                  <button type="button" class="poster-pill${
                    state.fig2Tab === "backbone" ? " is-active" : ""
                  }" data-fig2-tab="backbone">${escapeHtml(c.sec4.fig2.tabB)}</button>
                </div>
              </div>
            </div>
            <div class="poster-stage">${fig2Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(
                state.fig2Tab === "upper" ? c.sec4.fig2.captionA : c.sec4.fig2.captionB
              )}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec4.afterFig)}
        </section>

        <!-- Section 5 -->
        <section class="essay-section" id="sec-spectrum">
          <h2>${escapeHtml(c.sec5.heading)}</h2>
          ${renderParagraphs(c.sec5.beforeFig)}

          <figure class="poster-card" id="fig-3">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec5.fig3.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec5.fig3.title)}</h3>
              </div>
            </div>
            <div class="poster-controls" style="margin-bottom: 0.72rem;">
              <div class="poster-pill-group">${regimeBtns}</div>
            </div>
            <div class="poster-stage">${fig3Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(c.sec5.fig3.caption)}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec5.afterFig)}
        </section>

        <!-- Section 6 -->
        <section class="essay-section" id="sec-probing">
          <h2>${escapeHtml(c.sec6.heading)}</h2>
          ${renderParagraphs(c.sec6.beforeTrace)}

          <!-- Episode Anatomy Trace Box -->
          <div class="trace-box">
            <div class="trace-box-head">
              <span class="trace-box-title">${escapeHtml(c.sec6.trace.title)}</span>
              <span class="trace-box-tag">${escapeHtml(c.sec6.trace.tag)}</span>
            </div>
            <div class="trace-rows">
              <div class="trace-row trace-row--head">
                ${c.sec6.trace.cols.map((col) => `<span>${escapeHtml(col)}</span>`).join("")}
              </div>
              ${c.sec6.trace.rows
                .map(
                  (r) => `
                <div class="trace-row${r.alert ? " trace-row--alert" : ""}">
                  <span class="trace-time">${escapeHtml(r.t)}</span>
                  <span class="trace-cue">${escapeHtml(r.cue)}</span>
                  <span class="trace-ow">${escapeHtml(r.ow)}</span>
                  <span class="trace-sys">${escapeHtml(r.sys)}</span>
                </div>`
                )
                .join("")}
            </div>
            <div class="trace-box-foot">${escapeHtml(c.sec6.trace.foot)}</div>
          </div>

          ${renderParagraphs(c.sec6.afterTrace)}

          <!-- Harness, Not Handcuffs Framework Card -->
          <div class="framework-card">
            <span class="framework-badge">${escapeHtml(c.sec6.frameworkBadge)}</span>
            <div class="contrib-grid" style="margin: 0;">
              ${c.sec6.boundaries
                .map(
                  (b, i) => `
                <div class="framework-axis${i === 2 ? " framework-axis--motor" : ""}">
                  <p class="framework-axis-title">${escapeHtml(b.title)}</p>
                  <p>${escapeHtml(b.desc)}</p>
                </div>`
                )
                .join("")}
            </div>
            <div class="framework-bridge">
              <span class="framework-bridge-label">${escapeHtml(c.sec6.bridgeLabel)}</span>
              <span class="framework-bridge-desc">${escapeHtml(c.sec6.bridgeDesc)}</span>
            </div>
          </div>
        </section>

        <!-- Takeaways & Open Questions -->
        <section class="essay-section" id="sec-takeaways">
          <h2>${escapeHtml(c.takeaways.heading)}</h2>
          <ul class="takeaway-list">
            ${c.takeaways.items.map((item) => `<li class="takeaway-item">${item}</li>`).join("")}
          </ul>

          <h3>${escapeHtml(c.takeaways.openHeading)}</h3>
          <p>${c.takeaways.openIntro}</p>
          <ul class="essay-bullets">
            ${c.takeaways.openItems.map((it) => `<li>${it}</li>`).join("")}
          </ul>
        </section>

        <!-- References -->
        <section class="essay-section" id="sec-refs">
          <h2>${escapeHtml(c.refs.heading)}</h2>
          <ol class="ref-list">
            ${c.refs.items.map((r) => `<li>${r}</li>`).join("")}
          </ol>
        </section>
      </article>

      <!-- Right Quiet Summary Rail -->
      <aside class="essay-aside" aria-label="${escapeHtml(c.glanceHeading)}">
        <div class="glance-card">
          <p class="glance-heading">${escapeHtml(c.glanceHeading)}</p>
          <div class="glance-stats">${glanceItemsHtml}</div>
        </div>
        <div class="glance-card">
          <p class="glance-heading">${escapeHtml(c.glanceJumpHeading)}</p>
          <div class="glance-links">
            ${c.glanceJumps
              .map(
                (j) =>
                  `<a class="glance-link" href="${j.href}"><span>${escapeHtml(j.label)}</span><span>→</span></a>`
              )
              .join("")}
          </div>
        </div>
      </aside>
    </div>

    ${renderSharedFooter(profileData, { basePath: "../../", blogHref: "../" })}
  `;

  bindEvents();
  tips.bindContainer(app);
  setupScrollSpy();
}

function bindEvents() {
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    setLang(state.lang === "en" ? "zh" : "en");
  });

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-set-lang"));
    });
  });

  document.querySelectorAll("[data-hero-scenario]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroScenario = btn.getAttribute("data-hero-scenario");
      renderAll();
    });
  });

  document.querySelectorAll("[data-hero-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroMode = btn.getAttribute("data-hero-mode");
      renderAll();
    });
  });

  document.querySelectorAll("[data-fig1-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fig1Tab = btn.getAttribute("data-fig1-tab");
      renderAll();
    });
  });

  document.querySelectorAll("[data-fig2-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fig2Tab = btn.getAttribute("data-fig2-tab");
      renderAll();
    });
  });

  document.querySelectorAll("[data-fig3-regime]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fig3Regime = btn.getAttribute("data-fig3-regime");
      renderAll();
    });
  });
}

function setupScrollSpy() {
  if (tocObserver) tocObserver.disconnect();
  const sections = Array.from(document.querySelectorAll(".essay-section[id]"));
  if (!sections.length) return;

  tocObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const id = visible[0].target.id;
      if (id === state.activeSection) return;
      state.activeSection = id;
      document.querySelectorAll("[data-toc-id]").forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-toc-id") === id);
      });
    },
    { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
  );

  sections.forEach((sec) => tocObserver.observe(sec));
}

renderAll();
