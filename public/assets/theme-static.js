/* BeamLink 정적 페이지(다운로드/개인정보/문제해결) 테마 전환 + 사이트 내비게이션.
 * - 테마: 홈페이지(src/main.ts)와 동일 방식 — localStorage("beamlink-theme") 저장,
 *   저장값 없으면 시스템 선호도(prefers-color-scheme)를 따른다.
 * - 내비게이션: 스크롤 시 topbar에 backdrop blur, 모바일 드로어 토글.
 *   data-theme / data-scrolled / aria-expanded 속성만 다루고, 색상은 CSS가 담당한다.
 */
(() => {
  const THEME_KEY = "beamlink-theme";

  const readStored = () => {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  };

  const resolveCurrent = () => {
    const root = document.documentElement;
    const explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const apply = (theme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    const toggle = document.querySelector("[data-theme-toggle]");
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "dark"));
  };

  const initNav = () => {
    const topbar = document.querySelector("[data-topbar]");
    if (topbar) {
      const onScroll = () => {
        topbar.toggleAttribute("data-scrolled", window.scrollY > 20);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-nav-drawer]");
    if (!toggle || !drawer) return;

    const setOpen = (next) => {
      toggle.setAttribute("aria-expanded", String(next));
      drawer.toggleAttribute("data-open", next);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-nav-drawer]")) return;
      setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    const stored = readStored();
    const toggle = document.querySelector("[data-theme-toggle]");
    if (stored) apply(stored);
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(resolveCurrent() === "dark"));
      toggle.addEventListener("click", () => {
        const next = resolveCurrent() === "dark" ? "light" : "dark";
        apply(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
      });
    }
    initNav();
  });
})();
