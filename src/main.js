import { PROFILE } from "./data/profile.js";
import { renderPage } from "./render.js";

const STORAGE_KEY = "junqi_homepage_lang";
const app = document.getElementById("app");
let activeObserver = null;

const state = {
  lang: resolveInitialLang(),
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

function setActiveNav(sectionId) {
  const links = document.querySelectorAll(".header-nav a[data-nav-id]");
  links.forEach((a) => {
    a.classList.toggle("is-active", a.dataset.navId === sectionId);
  });
}

function setupScrollSpy() {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  const sectionIds = [
    "about",
    "publications",
    "projects",
    "education",
    "skills",
    "writing",
    "contact",
  ];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length || typeof IntersectionObserver === "undefined") return;

  activeObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) {
        setActiveNav(visible[0].target.id);
      }
    },
    {
      rootMargin: "-18% 0px -65% 0px",
      threshold: 0.01,
    }
  );

  sections.forEach((sec) => activeObserver.observe(sec));
}

function bindEvents() {
  const langBtn = document.getElementById("lang-toggle");
  langBtn?.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    try {
      window.localStorage.setItem(STORAGE_KEY, state.lang);
    } catch {
      // Ignore storage restriction
    }
    mount();
  });

  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "lyrineyang@gmail.com";
    const defaultLabel = copyBtn.dataset.label || "Copy email";
    const copiedLabel = copyBtn.dataset.copied || "Copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback for restricted clipboard contexts
      const tmp = document.createElement("textarea");
      tmp.value = email;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      try {
        document.execCommand("copy");
      } catch {
        // Ignore
      }
      document.body.removeChild(tmp);
    }
    copyBtn.textContent = `${copiedLabel} ✓`;
    copyBtn.classList.add("is-copied");
    window.setTimeout(() => {
      copyBtn.textContent = defaultLabel;
      copyBtn.classList.remove("is-copied");
    }, 1800);
  });

  setupScrollSpy();
}

function mount() {
  const data = PROFILE[state.lang] || PROFILE.en;
  document.documentElement.lang = data.lang;
  document.title = data.title;
  app.innerHTML = renderPage(data, { langKey: state.lang });
  bindEvents();
}

mount();
