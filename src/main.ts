import "./styles.css";
import { initFilms, syncFilms, toggleFilm } from "./film";
import type { Locale } from "./i18n";
import { renderAppHtml } from "./render";

const THEME_KEY = "beamlink-theme";
const LANG_KEY = "beamlink-lang";

const root = document.documentElement;
const app = document.querySelector<HTMLDivElement>("#app");

function store(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // 비공개 창 등 저장할 수 없으면 이번 화면에만 적용한다.
  }
}

// index.html 의 인라인 스크립트가 data-lang 을 먼저 정해 둔다.
function getLocale(): Locale {
  return root.getAttribute("data-lang") === "en" ? "en" : "ko";
}

function currentTheme(): "light" | "dark" {
  const chosen = root.getAttribute("data-theme");
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function syncThemeButton(): void {
  document
    .querySelector("[data-theme-toggle]")
    ?.setAttribute("aria-pressed", String(currentTheme() === "dark"));
}

function setMenu(open: boolean): void {
  document
    .querySelector("[data-nav-toggle]")
    ?.setAttribute("aria-expanded", String(open));
  document
    .querySelector("[data-nav-drawer]")
    ?.toggleAttribute("data-open", open);
}

function render(): void {
  if (!app) return;
  app.innerHTML = renderAppHtml(getLocale());
  syncThemeButton();
  initFilms(currentTheme);
}

function installTabs(): HTMLButtonElement[] {
  return Array.from(
    document.querySelectorAll<HTMLButtonElement>("[data-install-tab]"),
  );
}

function selectInstallTab(tab: HTMLButtonElement): void {
  for (const t of installTabs()) {
    t.setAttribute("aria-selected", String(t === tab));
    t.tabIndex = t === tab ? 0 : -1;
  }
  for (const panel of Array.from(
    document.querySelectorAll<HTMLElement>(".term-panel"),
  )) {
    panel.hidden = panel.id !== `panel-${tab.dataset.installTab}`;
  }
}

function copyCommand(button: HTMLButtonElement): void {
  const label = button.querySelector("span");
  navigator.clipboard
    ?.writeText(button.dataset.copy ?? "")
    .then(() => {
      if (!label) return;
      label.textContent = button.dataset.copiedLabel ?? "";
      window.setTimeout(() => {
        label.textContent = button.dataset.copyLabel ?? "";
      }, 1600);
    })
    .catch(() => {
      // 권한이 없으면 아무것도 하지 않는다. 명령은 화면에 그대로 보인다.
    });
}

// 언어를 바꾸면 화면을 다시 그리므로 이벤트는 모두 document 에서 받는다.
document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;

  if (target.closest("[data-lang-toggle]")) {
    const next: Locale = getLocale() === "ko" ? "en" : "ko";
    root.lang = next;
    root.setAttribute("data-lang", next);
    store(LANG_KEY, next);
    render();
    document.querySelector<HTMLElement>("[data-lang-toggle]")?.focus();
    return;
  }

  if (target.closest("[data-theme-toggle]")) {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    store(THEME_KEY, next);
    syncThemeButton();
    syncFilms(next);
    return;
  }

  const filmToggle = target.closest("[data-film-toggle]");
  if (filmToggle) {
    toggleFilm(filmToggle, currentTheme());
    return;
  }

  const menu = target.closest("[data-nav-toggle]");
  if (menu) {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
    return;
  }
  if (target.closest("[data-nav-drawer] a")) setMenu(false);

  const tab = target.closest<HTMLButtonElement>("[data-install-tab]");
  if (tab) selectInstallTab(tab);

  const copy = target.closest<HTMLButtonElement>("[data-copy]");
  if (copy) copyCommand(copy);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (document.querySelector("[data-nav-drawer][data-open]")) {
      setMenu(false);
      document.querySelector<HTMLElement>("[data-nav-toggle]")?.focus();
    }
    return;
  }
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const tab = (e.target as HTMLElement).closest<HTMLButtonElement>(
    "[data-install-tab]",
  );
  if (!tab) return;
  const tabs = installTabs();
  const step = e.key === "ArrowRight" ? 1 : tabs.length - 1;
  const next = tabs[(tabs.indexOf(tab) + step) % tabs.length];
  if (!next) return;
  e.preventDefault();
  selectInstallTab(next);
  next.focus();
});

// 빌드본에는 한국어가 들어 있다. 비어 있거나(개발 서버) 영어면 다시 그린다.
if (app && (app.childElementCount === 0 || getLocale() === "en")) {
  render();
  // 다시 그리면 주소의 #구역 위치를 잃으므로 한 번 맞춘다.
  if (location.hash.length > 1) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
} else {
  syncThemeButton();
  initFilms(currentTheme);
}

// 테마를 직접 고르지 않았으면 시스템 설정이 바뀔 때 영상도 따라 바꾼다.
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", () => {
    syncThemeButton();
    syncFilms(currentTheme());
  });
