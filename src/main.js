import { PROFILE } from "./data/profile.js";
import { renderPage } from "./render.js";

const STORAGE_KEY = "junqi_homepage_lang";
const app = document.getElementById("app");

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
}

function mount() {
  const data = PROFILE[state.lang] || PROFILE.en;
  document.documentElement.lang = data.lang;
  document.title = data.title;
  app.innerHTML = renderPage(data, { langKey: state.lang });
  bindEvents();
}

mount();
