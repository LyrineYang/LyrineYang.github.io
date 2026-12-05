import {
  escapeHtml,
  renderRichSegments,
  renderSharedFooter,
  renderSharedHeader,
} from "./layout.js";
import { BLOG_POSTS, BLOG_UI } from "./data/posts.js";

function renderIntro(hero, isZh) {
  const portraitHtml = hero.portrait
    ? `<img class="intro-portrait" src="${escapeHtml(hero.portrait)}" alt="${escapeHtml(hero.portraitAlt || hero.name)}" width="224" height="265" decoding="async" />`
    : "";

  const emailLabel = isZh ? "邮箱" : "Email";
  const linksLabel = isZh ? "链接" : "Links";
  const labLabel = isZh ? "课题组" : "Lab";

  const labLine = isZh
    ? `<p><span class="detail-label">${labLabel}：</span><a class="inline-link" href="https://oneslab.github.io/" target="_blank" rel="noopener noreferrer">ONE Lab</a>（导师：<a class="inline-link" href="http://wanyao.me/" target="_blank" rel="noopener noreferrer">万瑶</a> · 合作：<a class="inline-link" href="https://dongping-chen.github.io/" target="_blank" rel="noopener noreferrer">陈东平</a>）</p>`
    : `<p><span class="detail-label">${labLabel}:</span><a class="inline-link" href="https://oneslab.github.io/" target="_blank" rel="noopener noreferrer">ONE Lab</a> (Advisor: <a class="inline-link" href="http://wanyao.me/" target="_blank" rel="noopener noreferrer">Yao Wan</a> · with <a class="inline-link" href="https://dongping-chen.github.io/" target="_blank" rel="noopener noreferrer">Dongping Chen</a>)</p>`;

  const affiliationLines = isZh
    ? `
      <p class="intro-affiliation">
        计算机科学与物理学，本科在读
        <span class="subline">华中科技大学（2024 – 2028）</span>
        <span class="subline-muted">加州大学伯克利分校 2025 暑期访学</span>
      </p>
    `
    : `
      <p class="intro-affiliation">
        B.S. Candidate in Computer Science and Physics
        <span class="subline">Huazhong University of Science and Technology</span>
        <span class="subline-muted">Summer Visiting Student, UC Berkeley (2025)</span>
      </p>
    `;

  const cvHref = isZh ? "assets/cv/Junqi_Yang_CV_zh.pdf" : "assets/cv/Junqi_Yang_CV_en.pdf";
  const cvText = isZh ? "个人简历 (PDF)" : "CV (PDF)";

  const visionHtml = hero.vision
    ? `<p class="vision-text">${renderRichSegments(hero.vision)}</p>`
    : "";

  const interestsItems = isZh
    ? [
        {
          lead: "生成式 AI 与多模态学习：",
          text: "视觉生成智能评测、扩散与流匹配建模及多模态推理系统",
        },
        {
          lead: "具身智能与 Physical AI：",
          text: "灵巧操作异步感知运动控制、第一视角数据与人形动作模仿",
        },
        {
          lead: "可信基础模型与 Agent 系统：",
          text: "大语言模型拒答机理分析与可验证的 Coding Agent 优化运行时",
        },
      ]
    : [
        {
          lead: "Generative AI & Multimodal Learning: ",
          text: "visual generative intelligence benchmarks, diffusion/flow matching, and multimodal serving",
        },
        {
          lead: "Embodied Intelligence & Physical AI: ",
          text: "asynchronous sensorimotor control for dexterous manipulation, egocentric data, and humanoid imitation",
        },
        {
          lead: "Trustworthy Models & Agentic Systems: ",
          text: "mechanistic analysis of LLM abstention and verifiable coding-agent runtimes",
        },
      ];

  const interestsHeading = isZh ? "研究方向" : "Research Interests";

  return `
    <section class="intro-section">
      <div class="page-shell">
        <div class="intro-grid">
          <div class="intro-meta">
            ${affiliationLines}
            <div class="intro-details">
              <p>
                <span class="detail-label">${emailLabel}${isZh ? "：" : ":"}</span>
                <a class="inline-link" href="mailto:lyrineyang@gmail.com">lyrineyang@gmail.com</a>
              </p>
              <p>
                <span class="detail-label">${linksLabel}${isZh ? "：" : ":"}</span>
                <a class="inline-link" href="https://github.com/LyrineYang" target="_blank" rel="noopener noreferrer">GitHub</a>
                <span class="sep-dot">·</span>
                <a class="inline-link" href="https://www.linkedin.com/in/lyrineyang" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <span class="sep-dot">·</span>
                <a class="inline-link" href="${cvHref}" target="_blank" rel="noopener noreferrer">${cvText}</a>
              </p>
              ${labLine}
            </div>
          </div>
          ${portraitHtml}
        </div>

        <div class="vision-block">
          ${visionHtml}
        </div>

        <div class="content-section" style="padding-top: 1.65rem;">
          <p style="margin: 0 0 0.55rem;"><strong class="cv-strong">${interestsHeading}</strong></p>
          <ul class="interest-list">
            ${interestsItems
              .map(
                (it) =>
                  `<li><span class="interest-lead">${escapeHtml(it.lead)}</span>${escapeHtml(it.text)}</li>`
              )
              .join("")}
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderPublications(pub) {
  const allItems = pub.groups.flatMap((g) => g.items);

  const listHtml = allItems
    .map((item) => {
      const linksHtml = item.links.length
        ? `<span class="chip-group">${item.links
            .map(
              (l) =>
                `<a class="chip" href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
            )
            .join("")}</span>`
        : "";

      const badgeHtml = item.badge
        ? `<span class="venue-oral">${escapeHtml(item.badge.text)}</span>`
        : "";

      return `
        <li class="entry-line">
          <div class="entry-title-row">
            <h3 class="entry-title">${escapeHtml(item.title)}</h3>
            ${linksHtml}
          </div>
          <p class="entry-authors">${renderRichSegments(item.authors)}</p>
          <p class="entry-venue">${escapeHtml(item.venue)}${badgeHtml}</p>
          <p class="entry-summary">${renderRichSegments(item.summary)}</p>
        </li>
      `;
    })
    .join("");

  return `
    <section id="research" class="content-section">
      <div class="page-shell">
        <div class="section-heading-row">
          <h2 class="section-heading">${escapeHtml(pub.heading)}</h2>
          <p class="section-note">${escapeHtml(pub.aside)}</p>
        </div>
        <ul class="item-list">${listHtml}</ul>
      </div>
    </section>
  `;
}

function renderProjects(projects) {
  const listHtml = projects.items
    .map(
      (proj) => `
      <li class="entry-line">
        <div class="entry-title-row">
          <h3 class="entry-title">
            <a href="${escapeHtml(proj.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.title)}</a>
            <span class="entry-subtitle"> — ${escapeHtml(proj.subtitle)}</span>
          </h3>
          <span class="chip-group">
            <a class="chip" href="${escapeHtml(proj.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.linkLabel)}</a>
          </span>
          <span class="entry-date">${escapeHtml(proj.date)}</span>
        </div>
        <p class="entry-summary">${renderRichSegments(proj.description)}</p>
      </li>
    `
    )
    .join("");

  return `
    <section id="projects" class="content-section">
      <div class="page-shell">
        <div class="section-heading-row">
          <h2 class="section-heading">${escapeHtml(projects.heading)}</h2>
        </div>
        <ul class="item-list item-list--compact">${listHtml}</ul>
      </div>
    </section>
  `;
}

function renderWriting(writing, langKey) {
  const ui = BLOG_UI[langKey] || BLOG_UI.en;
  const posts = BLOG_POSTS.filter((p) => p.featured).slice(0, 4);
  if (!posts.length) return "";

  const listHtml = posts
    .map((post) => {
      const detailHref = `blog/#post/${encodeURIComponent(post.slug)}`;
      const openBtn =
        post.kind === "app" && post.appUrlFromRoot
          ? `<a class="chip chip--accent" href="${escapeHtml(post.appUrlFromRoot)}">${escapeHtml(ui.openApp)}</a>`
          : "";
      return `
        <li class="entry-line">
          <div class="entry-title-row">
            <h3 class="entry-title">
              <a href="${escapeHtml(detailHref)}">${escapeHtml(post.title[langKey] || post.title.en)}</a>
            </h3>
            ${openBtn}
            <span class="entry-date">${escapeHtml(post.date)}</span>
          </div>
          <p class="entry-summary">${escapeHtml(post.summary[langKey] || post.summary.en)}</p>
        </li>
      `;
    })
    .join("");

  return `
    <section id="writing" class="content-section">
      <div class="page-shell">
        <div class="section-heading-row">
          <h2 class="section-heading">${escapeHtml(writing.heading)}</h2>
          <a class="section-more" href="blog/">${escapeHtml(writing.viewAll)} →</a>
        </div>
        <ul class="item-list item-list--compact">${listHtml}</ul>
      </div>
    </section>
  `;
}

function renderShortCV(isZh) {
  const heading = isZh ? "简明履历与课程" : "Short CV";

  const itemsHtml = isZh
    ? `
      <li><span class="cv-strong">华中科技大学</span>，计算机科学与物理学本科在读（2024.09 – 2028.06 预计）</li>
      <li><span class="cv-strong">加州大学伯克利分校</span>，暑期访学 — CS 188 人工智能、CS 61BL 数据结构与编程（2025.06 – 2025.08）</li>
      <li><span class="cv-strong">ONE Lab，华中科技大学</span>，本科研究助理，导师：<a class="inline-link" href="http://wanyao.me/" target="_blank" rel="noopener noreferrer">万瑶</a>；开发 EMNLP 2026 Oral 早期实验代码 <a class="inline-link" href="https://github.com/LyrineYang/WakenLLM-toolkit" target="_blank" rel="noopener noreferrer">WakenLLM</a>（2025.04 – 至今）</li>
      <li><span class="cv-strong">核心课程与工程栈</span>：Agent 工程（<a class="inline-link" href="https://rdi.berkeley.edu/llm-agents/f24" target="_blank" rel="noopener noreferrer">Berkeley CS294/194-196</a>）、大模型与生成（<a class="inline-link" href="https://cs336.stanford.edu/" target="_blank" rel="noopener noreferrer">Stanford CS336</a>、<a class="inline-link" href="https://cs224n.stanford.edu/" target="_blank" rel="noopener noreferrer">CS224N</a>、<a class="inline-link" href="https://cs231n.stanford.edu/" target="_blank" rel="noopener noreferrer">CS231n</a>、<a class="inline-link" href="https://deepgenerativemodels.github.io/" target="_blank" rel="noopener noreferrer">CS236</a>、<a class="inline-link" href="https://diffusion.csail.mit.edu/" target="_blank" rel="noopener noreferrer">MIT 6.S184</a>）、强化学习（<a class="inline-link" href="https://www2.eecs.berkeley.edu/Courses/CS285/" target="_blank" rel="noopener noreferrer">CS285</a>、<a class="inline-link" href="https://www2.eecs.berkeley.edu/Courses/CS189/" target="_blank" rel="noopener noreferrer">CS189</a>）、系统基础（MIT 6.S081、CS162、CMU 15-445）· Python, C/C++, PyTorch, Hugging Face, Ray, Linux, Slurm, Docker</li>
    `
    : `
      <li><span class="cv-strong">B.S. Candidate in Computer Science and Physics</span>, Huazhong University of Science and Technology (Sep. 2024 – Jun. 2028 expected)</li>
      <li><span class="cv-strong">Summer Visiting Student</span>, University of California, Berkeley — CS 188 Artificial Intelligence, CS 61BL Data Structures (Jun. – Aug. 2025)</li>
      <li><span class="cv-strong">Undergraduate Research Assistant</span>, <a class="inline-link" href="https://oneslab.github.io/" target="_blank" rel="noopener noreferrer">ONE Lab</a>, HUST (Apr. 2025 – Present; Advisor: <a class="inline-link" href="http://wanyao.me/" target="_blank" rel="noopener noreferrer">Prof. Yao Wan</a>; author of <a class="inline-link" href="https://github.com/LyrineYang/WakenLLM-toolkit" target="_blank" rel="noopener noreferrer">WakenLLM</a> toolkit)</li>
      <li><span class="cv-strong">Coursework &amp; Stack</span>: Agentic Systems (<a class="inline-link" href="https://rdi.berkeley.edu/llm-agents/f24" target="_blank" rel="noopener noreferrer">CS294/194-196</a>), LLMs &amp; Generative AI (<a class="inline-link" href="https://cs336.stanford.edu/" target="_blank" rel="noopener noreferrer">CS336</a>, <a class="inline-link" href="https://cs224n.stanford.edu/" target="_blank" rel="noopener noreferrer">CS224N</a>, <a class="inline-link" href="https://cs231n.stanford.edu/" target="_blank" rel="noopener noreferrer">CS231n</a>, <a class="inline-link" href="https://deepgenerativemodels.github.io/" target="_blank" rel="noopener noreferrer">CS236</a>, <a class="inline-link" href="https://diffusion.csail.mit.edu/" target="_blank" rel="noopener noreferrer">MIT 6.S184</a>), RL (<a class="inline-link" href="https://www2.eecs.berkeley.edu/Courses/CS285/" target="_blank" rel="noopener noreferrer">CS285</a>, <a class="inline-link" href="https://www2.eecs.berkeley.edu/Courses/CS189/" target="_blank" rel="noopener noreferrer">CS189</a>), Systems (MIT 6.S081, CS162, CMU 15-445) · Python, C/C++, PyTorch, Hugging Face, Ray, Linux, Slurm, Docker</li>
    `;

  return `
    <section id="cv" class="content-section">
      <div class="page-shell">
        <div class="section-heading-row">
          <h2 class="section-heading">${heading}</h2>
        </div>
        <ul class="cv-list">${itemsHtml}</ul>
      </div>
    </section>
  `;
}

export function renderPage(data, { langKey = "en" } = {}) {
  const isZh = langKey === "zh";
  return `
    <a class="skip-link" href="#main-content">${escapeHtml(data.skipToContent)}</a>
    ${renderSharedHeader(data, { basePath: "", activeId: "home" })}
    <main id="main-content">
      ${renderIntro(data.hero, isZh)}
      ${renderPublications(data.publications)}
      ${renderProjects(data.projects)}
      ${renderWriting(data.writing, langKey)}
      ${renderShortCV(isZh)}
    </main>
    ${renderSharedFooter(data, { basePath: "" })}
  `;
}
