/**
 * 모든 페이지가 같이 쓰는 상단 메뉴와 푸터.
 * 홈은 render.ts 가, 별도 페이지(public/*.html)는 scripts/sync-pages.ts 가 넣는다.
 */
import { type Link, REPO_URL, type SiteContent, ko } from "./content";
import { en } from "./content-en";
import { type Locale, uiStrings } from "./i18n";

export interface LayoutOptions {
  lang: Locale;
  /** 지금 페이지의 주소(/download 등). 메뉴에 현재 위치로 표시한다. */
  current?: string;
  /** 별도 페이지용: 두 언어 문구를 속성에 넣어 i18n-static.js 가 바꿔 끼운다. */
  bilingual?: boolean;
}

export function contentFor(lang: Locale): SiteContent {
  return lang === "en" ? en : ko;
}

export function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** 외부 링크(스토어 등)는 새 탭으로 연다. */
export function linkAttrs(href: string): string {
  return href.startsWith("http")
    ? ' target="_blank" rel="noopener noreferrer"'
    : "";
}

export function a(link: Link, cls: string): string {
  return `<a class="${cls}" href="${esc(link.href)}"${linkAttrs(link.href)}>${esc(link.label)}</a>`;
}

export function iconSvg(name: string, size = 18): string {
  const open = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  const icons: Record<string, string> = {
    sun: `${open}<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    moon: `${open}<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    plus: `${open}<path d="M12 5v14M5 12h14"/></svg>`,
    copy: `${open}<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    github: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>`,
  };
  return icons[name] ?? "";
}

/** 별도 페이지에서 글자를 바꿔 끼울 두 언어 속성. */
function textAttrs(koText: string, enText: string, on?: boolean): string {
  return on ? ` data-ko="${esc(koText)}" data-en="${esc(enText)}"` : "";
}

function ariaAttrs(
  key: keyof (typeof uiStrings)["ko"],
  o: LayoutOptions,
): string {
  const both = o.bilingual
    ? ` data-aria-ko="${esc(uiStrings.ko[key])}" data-aria-en="${esc(uiStrings.en[key])}"`
    : "";
  return ` aria-label="${esc(uiStrings[o.lang][key])}"${both}`;
}

function linkList(
  pick: (c: SiteContent) => Link[],
  cls: string,
  o: LayoutOptions,
): string {
  const koLinks = pick(ko);
  const enLinks = pick(en);
  return pick(contentFor(o.lang))
    .map((link, i) => {
      const here = link.href === o.current ? ' aria-current="page"' : "";
      const text = textAttrs(
        koLinks[i]?.label ?? "",
        enLinks[i]?.label ?? "",
        o.bilingual,
      );
      return `<a class="${cls}" href="${esc(link.href)}"${here}${text}>${esc(link.label)}</a>`;
    })
    .join("");
}

export function renderSkipLink(o: LayoutOptions): string {
  const text = textAttrs(
    uiStrings.ko.skipToContent,
    uiStrings.en.skipToContent,
    o.bilingual,
  );
  return `<a class="skip-link" href="#main"${text}>${esc(uiStrings[o.lang].skipToContent)}</a>`;
}

export function renderTopbar(o: LayoutOptions): string {
  const links = linkList((c) => c.nav, "nav-link", o);
  const github = REPO_URL
    ? `<a class="icon-btn" href="${esc(REPO_URL)}"${linkAttrs(REPO_URL)}${ariaAttrs("githubAria", o)}>${iconSvg("github")}</a>`
    : "";
  const cta = textAttrs(uiStrings.ko.navCta, uiStrings.en.navCta, o.bilingual);
  return `<header class="topbar">
  <div class="wrap topbar-inner">
    <a class="brand" href="/"${ariaAttrs("home", o)}><img src="/assets/logo.png" alt="" width="24" height="24" /><span>BeamLink</span></a>
    <nav class="nav-links"${ariaAttrs("navAria", o)}>${links}</nav>
    <div class="topbar-actions">
      ${github}<button class="icon-btn" type="button" data-lang-toggle${ariaAttrs("langToggleAria", o)}>${o.lang === "ko" ? "EN" : "KR"}</button>
      <button class="icon-btn" type="button" data-theme-toggle${ariaAttrs("themeToggleAria", o)}><span class="theme-toggle-sun">${iconSvg("sun")}</span><span class="theme-toggle-moon">${iconSvg("moon")}</span></button>
      <a class="btn btn-primary" href="/download"${cta}>${esc(uiStrings[o.lang].navCta)}</a>
      <button class="icon-btn nav-toggle" type="button" aria-expanded="false" data-nav-toggle${ariaAttrs("menuAria", o)}><span class="nav-toggle-bar"></span><span class="nav-toggle-bar"></span></button>
    </div>
  </div>
  <div class="nav-drawer" data-nav-drawer>${links}</div>
</header>`;
}

export function renderFooter(o: LayoutOptions): string {
  return `<footer class="site-footer">
  <div class="wrap footer-inner">
    <p class="footer-copy">${esc(ko.footer.copyright)}</p>
    <nav class="footer-links"${ariaAttrs("footerAria", o)}>${linkList((c) => c.footer.links, "footer-link", o)}</nav>
  </div>
</footer>`;
}
