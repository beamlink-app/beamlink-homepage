export type Locale = "ko" | "en";

/**
 * 버튼·메뉴·aria-label 같은 구조 문구. 구역 문구는 content.ts / content-en.ts 에 있다.
 * 홈(render.ts)과 별도 페이지(scripts/sync-pages.ts)가 같이 쓴다.
 */
export interface UiStrings {
  home: string;
  skipToContent: string;
  navAria: string;
  navCta: string;
  themeToggleAria: string;
  langToggleAria: string;
  githubAria: string;
  menuAria: string;
  installTabsAria: string;
  footerAria: string;
  filmPause: string;
  filmPlay: string;
}

export const uiStrings: Record<Locale, UiStrings> = {
  ko: {
    home: "BeamLink 홈",
    skipToContent: "본문으로 건너뛰기",
    navAria: "주 메뉴",
    navCta: "다운로드",
    themeToggleAria: "테마 전환",
    langToggleAria: "언어 전환",
    githubAria: "GitHub 저장소",
    menuAria: "메뉴",
    installTabsAria: "설치 방법",
    footerAria: "푸터",
    filmPause: "영상 멈추기",
    filmPlay: "영상 재생",
  },
  en: {
    home: "BeamLink home",
    skipToContent: "Skip to content",
    navAria: "Main menu",
    navCta: "Download",
    themeToggleAria: "Toggle theme",
    langToggleAria: "Change language",
    githubAria: "GitHub repository",
    menuAria: "Menu",
    installTabsAria: "Ways to install",
    footerAria: "Footer",
    filmPause: "Pause video",
    filmPlay: "Play video",
  },
};
