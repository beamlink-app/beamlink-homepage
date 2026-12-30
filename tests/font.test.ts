import { describe, expect, test } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import { PAGES, pageFile } from "../scripts/sync-pages";
import { renderAppHtml } from "../src/render";

/** 두 글꼴 파일에 담은 글자. scripts/subset-font.py 가 글꼴과 함께 만든다. */
const glyphs = new Set(
  readFileSync(new URL("./font-glyphs.txt", import.meta.url), "utf8"),
);

/** 원본 글꼴에도 없어서 시스템 글꼴이 그리는 글자. */
const SYSTEM_GLYPHS = new Set("⌘⇧⌃⌥⌫⏎▸");

function visibleText(html: string): string {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|#39);/g, "");
}

describe("site font", () => {
  test("every character on every page is in the font files", () => {
    const sources = [
      renderAppHtml("ko"),
      renderAppHtml("en"),
      ...PAGES.map((name) => readFileSync(pageFile(name), "utf8")),
    ];
    for (const html of sources) {
      const missing = [...new Set(visibleText(html))].filter(
        (ch) => !/\s/.test(ch) && !glyphs.has(ch) && !SYSTEM_GLYPHS.has(ch),
      );
      // 비어 있지 않으면 scripts/subset-font.py 를 다시 실행한다.
      expect(missing).toEqual([]);
    }
  });

  test("the preloaded font stays small", () => {
    const file = new URL(
      "../public/fonts/WantedSans-Site.woff2",
      import.meta.url,
    );
    expect(statSync(file).size).toBeLessThan(150_000);
  });
});
