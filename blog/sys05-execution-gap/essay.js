/**
 * Standalone entry script for /blog/sys05-execution-gap/
 * Syncs language with site-wide `junqi_homepage_lang` + ?lang=zh|en, mounts shared header/footer,
 * drives TOC scroll-spy, interactive hero & 5 SVG charts, and BibTeX copy.
 */

import { PROFILE } from "../../src/data/profile.js";
import { escapeHtml, renderSharedFooter, renderSharedHeader } from "../../src/layout.js";
import { BIBTEX_TEXT, ESSAY_CONTENT } from "./content.js";
import {
  createTooltipController,
  renderFig1,
  renderFig2,
  renderFig3,
  renderFig4,
  renderFig5,
  renderHeroTimeline,
} from "./charts.js";

const STORAGE_KEY = "junqi_homepage_lang";
const app = document.getElementById("app");
const tips = createTooltipController();

const state = {
  lang: resolveInitialLang(),
  data: null,
  heroPreset: "dual845",
  heroCadence: "stride12",
  fig2Tab: "traces", // 'traces' | 'shifts'
  fig2Metric: "sr", // 'sr' | 'surv'
  fig5Tab: "perturb", // 'perturb' | 'authority'
  activeSection: "sec-context",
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

function fmtNull(v, suffix = "%") {
  return v === null || v === undefined ? "—" : `${v.toFixed(1)}${suffix}`;
}

function renderAppendixTables(data, lang) {
  const isZh = lang === "zh";
  const a = data.appendix_main_table_and_ablations;
  const traces = data.fig2_trace_replay_and_shifts.trace_replay_summary.traces;
  const ctrls = data.fig3_external_controllers.controllers;

  const table1 = `
    <div class="ar-table-wrap">
      <table class="ar-table">
        <thead>
          <tr>
            <th>${isZh ? "方法" : "Method"}</th>
            <th class="num">250 ms</th>
            <th class="num">500 ms</th>
            <th class="num">1000 ms</th>
            <th class="num">${isZh ? "异步均值" : "Async SR"}</th>
            <th class="num">${isZh ? "存活率" : "Surv."}</th>
            <th class="num">GPM</th>
            <th class="num">${isZh ? "噪声 500" : "Noisy 500"}</th>
            <th class="num">${isZh ? "噪声 1000" : "Noisy 1000"}</th>
            <th class="num">H=24 @1s</th>
          </tr>
        </thead>
        <tbody>
          ${a.main_async_table_h12
            .map(
              (r) => `<tr class="${r.method.startsWith("Sys0.5") ? "is-ours" : ""}">
              <td>${escapeHtml(r.method)}</td>
              <td class="num">${fmtNull(r.sr_250)}</td>
              <td class="num">${fmtNull(r.sr_500)}</td>
              <td class="num">${fmtNull(r.sr_1000)}</td>
              <td class="num">${fmtNull(r.async_sr)}</td>
              <td class="num">${fmtNull(r.async_surv)}</td>
              <td class="num">${r.async_gpm.toFixed(2)}</td>
              <td class="num">${fmtNull(r.noisy_500)}</td>
              <td class="num">${fmtNull(r.noisy_1000)}</td>
              <td class="num">${fmtNull(r.h24_1000)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  const table2 = `
    <div class="ar-table-wrap">
      <table class="ar-table">
        <thead>
          <tr>
            <th>${isZh ? "延迟轨迹（13 条代表）" : "Latency Trace (13 Representative)"}</th>
            <th class="num">p50 / p95 ms</th>
            <th class="num">Overwrite (Surv)</th>
            <th class="num">A2C2 (Surv)</th>
            <th class="num">Sys0.5 on_arr</th>
            <th class="num">Sys0.5 s12 (Surv)</th>
            <th class="num">${isZh ? "调用 OW→s12" : "Calls OW→s12"}</th>
          </tr>
        </thead>
        <tbody>
          ${traces
            .map(
              (t) => `<tr>
              <td>${escapeHtml(t.name)}</td>
              <td class="num">${t.p50_ms} / ${t.p95_ms}</td>
              <td class="num">${t.overwrite_sr.toFixed(1)}% (${t.overwrite_surv.toFixed(1)}%)</td>
              <td class="num">${t.a2c2_sr.toFixed(1)}% (${t.a2c2_surv.toFixed(1)}%)</td>
              <td class="num">${t.sys05_on_arr_sr.toFixed(1)}%</td>
              <td class="num"><strong>${t.sys05_s12_sr.toFixed(1)}%</strong> (${t.sys05_s12_surv.toFixed(1)}%)</td>
              <td class="num">${t.calls_ow.toFixed(1)} → ${t.calls_s12.toFixed(1)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  const table3 = `
    <div class="ar-table-wrap">
      <table class="ar-table">
        <thead>
          <tr>
            <th>${isZh ? "控制器" : "Controller"}</th>
            <th class="num">0 ms</th>
            <th class="num">250 ms</th>
            <th class="num">500 ms</th>
            <th class="num">1000 ms</th>
            <th class="num">${isZh ? "异步 SR (存活)" : "Async SR (Surv)"}</th>
            <th class="num">250 s12</th>
            <th class="num">${isZh ? "粗糙度" : "Rough."}</th>
            <th class="num">M3 / L4 ms</th>
          </tr>
        </thead>
        <tbody>
          ${ctrls
            .map(
              (c) => `<tr class="${c.name.startsWith("Sys0.5") ? "is-ours" : ""}">
              <td>${escapeHtml(c.name)}</td>
              <td class="num">${c.sr_0ms.toFixed(1)}%</td>
              <td class="num">${c.sr_250ms.toFixed(1)}%</td>
              <td class="num">${c.sr_500ms.toFixed(1)}%</td>
              <td class="num">${c.sr_1000ms.toFixed(1)}%</td>
              <td class="num">${c.async_mean_sr.toFixed(1)}% (${c.async_mean_surv.toFixed(1)}%)</td>
              <td class="num">${c.sr_250ms_s12.toFixed(1)}%</td>
              <td class="num">${c.roughness.toFixed(3)}</td>
              <td class="num">${c.tick_m3_ms} / ${c.tick_l4_ms}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  return { table1, table2, table3 };
}

function renderAll() {
  if (!state.data) return;
  tips.reset();

  const lang = state.lang;
  const isZh = lang === "zh";
  const profileData = PROFILE[lang] || PROFILE.en;
  const c = ESSAY_CONTENT[lang] || ESSAY_CONTENT.zh;
  const hintLabel = isZh ? "悬浮查看详情 · 点击锁定" : "Hover to inspect · Click to pin";

  document.documentElement.lang = isZh ? "zh-CN" : "en";
  document.title = c.pageTitle;

  const heroOut = renderHeroTimeline(state.data, c, {
    presetId: state.heroPreset,
    cadence: state.heroCadence,
    lang,
  });

  const fig1Svg = renderFig1(state.data, tips, lang);
  const fig2Svg = renderFig2(state.data, tips, {
    tab: state.fig2Tab,
    metric: state.fig2Metric,
    lang,
  });
  const fig3Svg = renderFig3(state.data, tips, lang);
  const fig4Svg = renderFig4(state.data, c, tips, lang);
  const fig5Svg = renderFig5(state.data, tips, { tab: state.fig5Tab, lang });
  const appTables = renderAppendixTables(state.data, lang);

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

  const heroPresetBtns = c.hero.presets
    .map(
      (p) =>
        `<button type="button" class="poster-pill${
          state.heroPreset === p.id ? " is-active" : ""
        }" data-hero-preset="${p.id}">${escapeHtml(p.label)}</button>`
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

        <!-- Mobile At-a-Glance Ribbon -->
        <div class="glance-mobile">${glanceMobileHtml}</div>

        <!-- Interactive 16:9 Hero -->
        <figure class="poster-card poster-card--hero" id="hero-timeline">
          <div class="poster-head">
            <div>
              <p class="poster-kicker">${escapeHtml(c.hero.kicker)}</p>
              <h2 class="poster-title">${escapeHtml(c.hero.title)}</h2>
            </div>
            <div class="poster-controls">
              <div class="poster-pill-group">
                <button type="button" class="poster-pill poster-pill--accent${
                  state.heroCadence === "on_arrival" ? " is-active" : ""
                }" data-hero-cadence="on_arrival">${escapeHtml(c.hero.cadenceOnArrival)}</button>
                <button type="button" class="poster-pill poster-pill--accent${
                  state.heroCadence === "stride12" ? " is-active" : ""
                }" data-hero-cadence="stride12">${escapeHtml(c.hero.cadenceStride12)}</button>
              </div>
            </div>
          </div>
          <div class="poster-controls" style="margin-bottom: 0.72rem;">
            <div class="poster-pill-group">${heroPresetBtns}</div>
          </div>
          <div class="poster-stage">${heroOut.svg}</div>
          <div class="hero-readout">${heroOut.readout}</div>
          <figcaption class="poster-caption">
            <span>${escapeHtml(c.hero.caption)}</span>
            <span class="poster-hint">${escapeHtml(c.hero.hint)}</span>
          </figcaption>
        </figure>

        <!-- Section 1 -->
        <section class="essay-section" id="sec-context">
          <h2>${escapeHtml(c.sec1.heading)}</h2>
          ${renderParagraphs(c.sec1.beforeFig)}

          <figure class="poster-card" id="fig-1">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec1.fig1.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec1.fig1.title)}</h3>
              </div>
            </div>
            <div class="poster-stage">${fig1Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(c.sec1.fig1.caption)}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec1.afterFig)}
          <div class="essay-lead-point"><p>${c.sec1.callout}</p></div>
        </section>

        <!-- Section 2 -->
        <section class="essay-section" id="sec-sys05">
          <h2>${escapeHtml(c.sec2.heading)}</h2>
          ${renderParagraphs(c.sec2.beforeFig2)}

          <figure class="poster-card" id="fig-2">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec2.fig2.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec2.fig2.title)}</h3>
              </div>
              <div class="poster-controls">
                <div class="poster-pill-group">
                  <button type="button" class="poster-pill${
                    state.fig2Tab === "traces" ? " is-active" : ""
                  }" data-fig2-tab="traces">${escapeHtml(c.sec2.fig2.tabA)}</button>
                  <button type="button" class="poster-pill${
                    state.fig2Tab === "shifts" ? " is-active" : ""
                  }" data-fig2-tab="shifts">${escapeHtml(c.sec2.fig2.tabB)}</button>
                </div>
                ${
                  state.fig2Tab === "traces"
                    ? `<div class="poster-pill-group">
                        <button type="button" class="poster-pill poster-pill--accent${
                          state.fig2Metric === "sr" ? " is-active" : ""
                        }" data-fig2-metric="sr">${escapeHtml(c.sec2.fig2.metricSR)}</button>
                        <button type="button" class="poster-pill poster-pill--accent${
                          state.fig2Metric === "surv" ? " is-active" : ""
                        }" data-fig2-metric="surv">${escapeHtml(c.sec2.fig2.metricSurv)}</button>
                      </div>`
                    : ""
                }
              </div>
            </div>
            <div class="poster-stage">${fig2Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(
                state.fig2Tab === "traces" ? c.sec2.fig2.captionA : c.sec2.fig2.captionB
              )}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec2.afterFig2)}

          <figure class="poster-card" id="fig-3">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec2.fig3.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec2.fig3.title)}</h3>
              </div>
            </div>
            <div class="poster-stage">${fig3Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(c.sec2.fig3.caption)}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec2.afterFig3)}

          <!-- Concrete Episode Anatomy Box -->
          <div class="trace-box">
            <div class="trace-box-head">
              <span class="trace-box-title">${escapeHtml(c.sec2.trace.title)}</span>
              <span class="trace-box-tag">${escapeHtml(c.sec2.trace.tag)}</span>
            </div>
            <div class="trace-rows">
              <div class="trace-row trace-row--head">
                ${c.sec2.trace.cols.map((col) => `<span>${escapeHtml(col)}</span>`).join("")}
              </div>
              ${c.sec2.trace.rows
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
            <div class="trace-box-foot">${escapeHtml(c.sec2.trace.foot)}</div>
          </div>
        </section>

        <!-- Section 3 -->
        <section class="essay-section" id="sec-decouple">
          <h2>${escapeHtml(c.sec3.heading)}</h2>
          ${renderParagraphs(c.sec3.beforeFig)}

          <figure class="poster-card" id="fig-4">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec3.fig4.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec3.fig4.title)}</h3>
              </div>
            </div>
            <div class="poster-stage">${fig4Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(c.sec3.fig4.caption)}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${renderParagraphs(c.sec3.afterFig)}
        </section>

        <!-- Section 4 -->
        <section class="essay-section" id="sec-interface">
          <h2>${escapeHtml(c.sec4.heading)}</h2>
          ${renderParagraphs(c.sec4.beforeFig)}

          <figure class="poster-card" id="fig-5">
            <div class="poster-head">
              <div>
                <p class="poster-kicker">${escapeHtml(c.sec4.fig5.kicker)}</p>
                <h3 class="poster-title" style="margin:0;">${escapeHtml(c.sec4.fig5.title)}</h3>
              </div>
              <div class="poster-controls">
                <div class="poster-pill-group">
                  <button type="button" class="poster-pill${
                    state.fig5Tab === "perturb" ? " is-active" : ""
                  }" data-fig5-tab="perturb">${escapeHtml(c.sec4.fig5.tabA)}</button>
                  <button type="button" class="poster-pill${
                    state.fig5Tab === "authority" ? " is-active" : ""
                  }" data-fig5-tab="authority">${escapeHtml(c.sec4.fig5.tabB)}</button>
                </div>
              </div>
            </div>
            <div class="poster-stage">${fig5Svg}</div>
            <figcaption class="poster-caption">
              <span>${escapeHtml(
                state.fig5Tab === "perturb" ? c.sec4.fig5.captionA : c.sec4.fig5.captionB
              )}</span>
              <span class="poster-hint">${escapeHtml(hintLabel)}</span>
            </figcaption>
          </figure>

          ${c.sec4.cracks
            .map(
              (cr) => `
            <h3>${escapeHtml(cr.title)}</h3>
            ${renderParagraphs(cr.paragraphs)}`
            )
            .join("")}

          <h3>${escapeHtml(c.sec4.spectrumHeading)}</h3>
          <div class="ar-table-wrap">
            <table class="ar-table">
              <thead>
                <tr>${c.sec4.spectrumCols.map((col) => `<th>${escapeHtml(col)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${c.sec4.spectrumRows
                  .map(
                    (row, idx) => `
                  <tr class="${idx === 4 ? "is-ours" : ""}">
                    ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <!-- Section 5 -->
        <section class="essay-section" id="sec-scaling">
          <h2>${escapeHtml(c.sec5.heading)}</h2>
          ${renderParagraphs(c.sec5.beforeCard)}

          <div class="framework-card">
            <span class="framework-badge">${escapeHtml(c.sec5.frameworkBadge)}</span>
            <div class="framework-axes">
              <div class="framework-axis">
                <p class="framework-axis-title">${escapeHtml(c.sec5.taskTitle)}</p>
                <p>${escapeHtml(c.sec5.taskDesc)}</p>
              </div>
              <div class="framework-axis framework-axis--motor">
                <p class="framework-axis-title">${escapeHtml(c.sec5.motorTitle)}</p>
                <p>${escapeHtml(c.sec5.motorDesc)}</p>
              </div>
            </div>
            <div class="framework-bridge">
              <span class="framework-bridge-label">${escapeHtml(c.sec5.bridgeLabel)}</span>
              <span class="framework-bridge-desc">${escapeHtml(c.sec5.bridgeDesc)}</span>
            </div>
          </div>

          ${renderParagraphs(c.sec5.afterCard)}

          <h3>${escapeHtml(c.sec5.limitsHeading)}</h3>
          <p>${c.sec5.limitsP}</p>
          <ul class="essay-bullets">
            ${c.sec5.nextSteps.map((s) => `<li>${s}</li>`).join("")}
          </ul>
        </section>

        <!-- Takeaways -->
        <section class="essay-section" id="sec-takeaways">
          <h2>${escapeHtml(c.takeaways.heading)}</h2>
          <ul class="takeaway-list">
            ${c.takeaways.items.map((item) => `<li class="takeaway-item">${item}</li>`).join("")}
          </ul>
        </section>

        <!-- Collapsible Appendix -->
        <section class="essay-section" id="sec-appendix">
          <h2>${escapeHtml(c.appendix.heading)}</h2>
          <p>${escapeHtml(c.appendix.intro)}</p>

          <details class="appendix-details">
            <summary class="appendix-summary">
              <span>${escapeHtml(c.appendix.a1Title)}</span>
              <span class="appendix-chevron">▸</span>
            </summary>
            <div class="appendix-body">${appTables.table1}</div>
          </details>

          <details class="appendix-details">
            <summary class="appendix-summary">
              <span>${escapeHtml(c.appendix.a2Title)}</span>
              <span class="appendix-chevron">▸</span>
            </summary>
            <div class="appendix-body">${appTables.table2}</div>
          </details>

          <details class="appendix-details">
            <summary class="appendix-summary">
              <span>${escapeHtml(c.appendix.a3Title)}</span>
              <span class="appendix-chevron">▸</span>
            </summary>
            <div class="appendix-body">${appTables.table3}</div>
          </details>

          <details class="appendix-details">
            <summary class="appendix-summary">
              <span>${escapeHtml(c.appendix.a4Title)}</span>
              <span class="appendix-chevron">▸</span>
            </summary>
            <div class="appendix-body">
              <ul class="essay-bullets">
                ${c.appendix.a4Items.map((it) => `<li>${it}</li>`).join("")}
              </ul>
            </div>
          </details>
        </section>

        <!-- References & Citation -->
        <section class="essay-section" id="sec-refs">
          <h2>${escapeHtml(c.refs.heading)}</h2>
          <ol class="ref-list">
            ${c.refs.items.map((r) => `<li>${r}</li>`).join("")}
          </ol>

          <div class="bibtex-wrap">
            <div class="bibtex-bar">
              <span>BibTeX</span>
              <button type="button" class="bibtex-copy" id="copy-bibtex">${escapeHtml(c.refs.copy)}</button>
            </div>
            <pre class="bibtex-pre"><code>${escapeHtml(BIBTEX_TEXT)}</code></pre>
          </div>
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
  // Site header E/中 button
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    setLang(state.lang === "en" ? "zh" : "en");
  });

  // In-article EN / 中文 pill
  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-set-lang"));
    });
  });

  // Interactive Hero presets & cadence
  document.querySelectorAll("[data-hero-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroPreset = btn.getAttribute("data-hero-preset");
      renderAll();
    });
  });

  document.querySelectorAll("[data-hero-cadence]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.heroCadence = btn.getAttribute("data-hero-cadence");
      renderAll();
    });
  });

  // Fig 2 tab & metric
  document.querySelectorAll("[data-fig2-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fig2Tab = btn.getAttribute("data-fig2-tab");
      renderAll();
    });
  });

  document.querySelectorAll("[data-fig2-metric]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fig2Metric = btn.getAttribute("data-fig2-metric");
      renderAll();
    });
  });

  // Fig 5 tab
  document.querySelectorAll("[data-fig5-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fig5Tab = btn.getAttribute("data-fig5-tab");
      renderAll();
    });
  });

  // Copy BibTeX
  const copyBtn = document.getElementById("copy-bibtex");
  copyBtn?.addEventListener("click", async () => {
    const c = ESSAY_CONTENT[state.lang] || ESSAY_CONTENT.zh;
    try {
      await navigator.clipboard.writeText(BIBTEX_TEXT);
      copyBtn.textContent = c.refs.copied;
      setTimeout(() => {
        copyBtn.textContent = c.refs.copy;
      }, 1600);
    } catch {
      // Clipboard fallback ignored
    }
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

async function init() {
  try {
    const resp = await fetch("./data.json");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    state.data = await resp.json();
    renderAll();
  } catch (err) {
    app.innerHTML = `<main style="max-width:740px;margin:3rem auto;padding:0 1.5rem;">
      <h1>Failed to load essay data</h1>
      <p>Please open this page through a local or hosted HTTP server (${escapeHtml(err.message)}).</p>
    </main>`;
  }
}

init();
