import { PROFILE } from "./data/profile.js";
import { BLOG_POSTS } from "./data/posts.js";
import { renderBlogPage } from "./blog-render.js";

const STORAGE_KEY = "junqi_homepage_lang";
const app = document.getElementById("app");
const markdownCache = new Map();

const state = {
  lang: resolveInitialLang(),
  menuOpen: false,
  activePostSlug: parseSlugFromHash(),
  category: "all",
  query: "",
  markdownBody: "",
  loading: false,
  error: false,
  showPreview: true,
};

function resolveInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  if (queryLang === "zh" || queryLang === "en") return queryLang;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Ignore storage restriction
  }
  return "en";
}

function parseSlugFromHash() {
  const match = window.location.hash.match(/^#post\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

async function loadPostMarkdown(post, langKey) {
  if (!post || !post.markdown) {
    state.markdownBody = "";
    state.loading = false;
    state.error = false;
    mount();
    return;
  }

  const mdPath =
    typeof post.markdown === "string"
      ? post.markdown
      : post.markdown[langKey] || post.markdown.en || post.markdown.zh;

  if (!mdPath) {
    state.markdownBody = "";
    state.loading = false;
    state.error = false;
    mount();
    return;
  }

  if (markdownCache.has(mdPath)) {
    state.markdownBody = markdownCache.get(mdPath);
    state.loading = false;
    state.error = false;
    mount();
    return;
  }

  state.loading = true;
  state.error = false;
  mount();

  try {
    const resp = await fetch(mdPath);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const text = await resp.text();
    markdownCache.set(mdPath, text);
    if (state.activePostSlug === post.slug) {
      state.markdownBody = text;
      state.loading = false;
      state.error = false;
      mount();
    }
  } catch {
    if (state.activePostSlug === post.slug) {
      state.markdownBody = "";
      state.loading = false;
      state.error = true;
      mount();
    }
  }
}

function bindEvents() {
  const langBtn = document.getElementById("lang-toggle");
  langBtn?.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    state.menuOpen = false;
    try {
      window.localStorage.setItem(STORAGE_KEY, state.lang);
    } catch {
      // Ignore storage restriction
    }
    if (state.activePostSlug) {
      const post = BLOG_POSTS.find((p) => p.slug === state.activePostSlug);
      loadPostMarkdown(post, state.lang);
    } else {
      mount();
    }
  });

  const menuBtn = document.getElementById("menu-toggle");
  menuBtn?.addEventListener("click", () => {
    state.menuOpen = !state.menuOpen;
    mount();
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (state.menuOpen) {
        state.menuOpen = false;
        mount();
      }
    });
  });

  document.querySelectorAll("[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.getAttribute("data-category") || "all";
      mount();
    });
  });

  const searchInput = document.getElementById("blog-search");
  searchInput?.addEventListener("input", (event) => {
    const input = event.target;
    const pos = input.selectionStart;
    state.query = input.value;
    mount();
    const restored = document.getElementById("blog-search");
    if (restored) {
      restored.focus();
      if (typeof pos === "number") restored.setSelectionRange(pos, pos);
    }
  });

  const togglePreviewBtn = document.getElementById("toggle-preview");
  togglePreviewBtn?.addEventListener("click", () => {
    state.showPreview = !state.showPreview;
    mount();
  });
}

function mount() {
  const data = PROFILE[state.lang] || PROFILE.en;
  document.documentElement.lang = data.lang;
  const activePost = state.activePostSlug
    ? BLOG_POSTS.find((p) => p.slug === state.activePostSlug)
    : null;
  document.title = activePost
    ? `${activePost.title[state.lang] || activePost.title.en} — ${data.brand}`
    : data.blogPageTitle;

  const existingIframe =
    state.activePostSlug && state.showPreview
      ? document.querySelector(".app-embed-frame")
      : null;
  const existingSrc = existingIframe?.getAttribute("src") || null;

  app.innerHTML = renderBlogPage(data, {
    langKey: state.lang,
    menuOpen: state.menuOpen,
    activePostSlug: state.activePostSlug,
    category: state.category,
    query: state.query,
    markdownBody: state.markdownBody,
    loading: state.loading,
    error: state.error,
    showPreview: state.showPreview,
  });

  if (existingIframe && existingSrc) {
    const newIframe = document.querySelector(".app-embed-frame");
    if (newIframe && newIframe.getAttribute("src") === existingSrc) {
      newIframe.replaceWith(existingIframe);
    }
  }
  bindEvents();
}

function handleRouteChange() {
  state.activePostSlug = parseSlugFromHash();
  state.menuOpen = false;
  window.scrollTo({ top: 0, behavior: "instant" });
  if (state.activePostSlug) {
    const post = BLOG_POSTS.find((p) => p.slug === state.activePostSlug);
    loadPostMarkdown(post, state.lang);
  } else {
    state.markdownBody = "";
    state.loading = false;
    state.error = false;
    mount();
  }
}

window.addEventListener("hashchange", handleRouteChange);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.menuOpen) {
    state.menuOpen = false;
    mount();
  }
});

handleRouteChange();
