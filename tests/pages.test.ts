import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { PAGES, pageFile, syncPage } from "../scripts/sync-pages";

const pages = PAGES.map((name) => ({
  name,
  html: readFileSync(pageFile(name), "utf8"),
}));
const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const i18n = readFileSync(
  new URL("../public/assets/i18n-static.js", import.meta.url),
  "utf8",
);

describe("separate pages", () => {
  test("share the home page's head, menu and footer", () => {
    for (const { name, html } of pages) {
      // 다르면 bun run scripts/sync-pages.ts 를 실행한다.
      expect(syncPage(name, html) === html ? name : `${name} 갱신 필요`).toBe(
        name,
      );
    }
  });

  test("use the same single stylesheet and font as the home page", () => {
    for (const html of [home, ...pages.map((p) => p.html)]) {
      const styles = html.match(/<link rel="stylesheet"[^>]*>/g);
      expect(styles).toEqual([
        '<link rel="stylesheet" href="/assets/site.css" />',
      ]);
      expect(html).toContain("/fonts/WantedSans-Site.woff2");
    }
    expect(existsSync("public/assets/subpage.css")).toBe(false);
  });

  test("every local asset they reference exists", () => {
    for (const html of [home, ...pages.map((p) => p.html)]) {
      const files = [
        ...html.matchAll(
          /"(?:https:\/\/getbeamlink\.com)?(\/(?:assets|fonts)\/[^"]+)"/g,
        ),
      ].map((m) => m[1] ?? "");
      expect(files.length).toBeGreaterThan(2);
      for (const file of files) {
        expect(existsSync(`public${file}`) ? file : `없음: ${file}`).toBe(file);
      }
    }
  });

  test("have one h1 and one main, and every menu text has both languages", () => {
    for (const { html } of pages) {
      expect(html.match(/<h1/g)?.length).toBe(1);
      expect(html.match(/<main/g)?.length).toBe(1);
      expect(html.match(/<footer/g)?.length).toBe(1);
      for (const link of html.match(/<a class="(?:nav|footer)-link"[^>]*>/g) ??
        []) {
        expect(link).toMatch(/data-ko="[^"]+" data-en="[^"]+"/);
      }
    }
  });

  test("firewall help names the port the app really uses", () => {
    for (const text of [i18n, ...pages.map((p) => p.html)]) {
      expect(text.includes("49200")).toBe(false);
    }
    expect(i18n.match(/UDP 8484|8484/g)?.length).toBeGreaterThanOrEqual(2);
  });
});
