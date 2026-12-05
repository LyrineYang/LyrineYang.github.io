import { PROFILE } from "./data/profile.js";
import { renderPage } from "./render.js";

const STORAGE_KEY = "junqi_homepage_lang";
const app = document.getElementById("app");

const state = {
  lang: resolveInitialLang(),
  menuOpen: false,
};

let sectionObserver = null;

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
  document.querySelectorAll("[data-section]").forEach((el) => {
    el.classList.toggle("is-active", el.getAttribute("data-section") === sectionId);
  });
}

function setupScrollSpy() {
  if (sectionObserver) {
    sectionObserver.disconnect();
    sectionObserver = null;
  }

  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  if (!sections.length || typeof IntersectionObserver === "undefined") return;

  sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const id = visible[0]?.target?.id;
      if (id && id !== "writing") {
        setActiveNav(id);
      }
    },
    {
      rootMargin: "-20% 0px -65% 0px",
      threshold: [0.05, 0.25, 0.5],
    }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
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
    mount();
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
}

function mount() {
  const data = PROFILE[state.lang] || PROFILE.en;
  document.documentElement.lang = data.lang;
  document.title = data.title;
  app.innerHTML = renderPage(data, { langKey: state.lang, menuOpen: state.menuOpen });
  bindEvents();
  setupScrollSpy();
}

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.menuOpen) {
    state.menuOpen = false;
    mount();
  }
});

mount();
