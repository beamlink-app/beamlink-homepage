/**
 * 별도 페이지(public/*.html)에 홈과 같은 머리·메뉴·푸터를 넣는다. 본문은 건드리지 않는다.
 * 메뉴나 푸터(src/layout.ts, content*.ts)를 바꾼 뒤 실행한다: bun run scripts/sync-pages.ts
 * 실행을 잊으면 tests/pages.test.ts 가 실패한다.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { renderFooter, renderSkipLink, renderTopbar } from "../src/layout";

export const PAGES = [
  "download",
  "changelog",
  "troubleshooting",
  "privacy",
  "terms",
  "404",
] as const;

export const pageFile = (name: string): URL =>
  new URL(`../public/${name}.html`, import.meta.url);

export function syncPage(name: string, html: string): string {
  const o = { lang: "ko", current: `/${name}`, bilingual: true } as const;
  let out = html
    // 글꼴과 스타일은 홈과 같은 파일을 쓴다.
    .replace(/<link rel="preload"[^>]*as="font"[^>]*>\n/g, "")
    .replace(
      /<link rel="stylesheet" href="\/assets\/(?:subpage|site)\.css" \/>/,
      '<link rel="preload" href="/fonts/WantedSans-Site.woff2" as="font" type="font/woff2" crossorigin />\n<link rel="stylesheet" href="/assets/site.css" />',
    )
    .replace(
      /content="#[0-9a-f]{6}" media="\(prefers-color-scheme: light\)"/,
      'content="#ffffff" media="(prefers-color-scheme: light)"',
    )
    .replace(
      /content="#[0-9a-f]{6}" media="\(prefers-color-scheme: dark\)"/,
      'content="#0b0b0d" media="(prefers-color-scheme: dark)"',
    )
    .replace(/\/assets\/beamlink-showcase\.jpg/g, "/assets/og.jpg")
    // 제목 위의 작은 영어 표시와 홈으로 돌아가는 링크는 쓰지 않는다(메뉴가 대신한다).
    .replace(/ *<p class="(?:page-eyebrow|back)"[^\n]*<\/p>\n/g, "")
    .replace(
      /<body>[\s\S]*?<main class="main"[^>]*>/,
      () =>
        `<body>\n${renderSkipLink(o)}\n${renderTopbar(o)}\n<main class="main" id="main">`,
    )
    .replace(/<\/main>\n<footer[\s\S]*?<\/footer>/, "</main>")
    .replace("</main>", () => `</main>\n${renderFooter(o)}`);
  if (!out.includes("/assets/i18n-static.js")) {
    out = out.replace(
      "</body>",
      '<script src="/assets/theme-static.js" defer></script>\n<script src="/assets/i18n-static.js" defer></script>\n</body>',
    );
  }
  return out;
}

if (import.meta.main) {
  for (const name of PAGES) {
    const before = readFileSync(pageFile(name), "utf8");
    const after = syncPage(name, before);
    if (after !== before) writeFileSync(pageFile(name), after);
    console.log(`${name}.html: ${after === before ? "그대로" : "갱신"}`);
  }
}
