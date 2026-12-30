import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { renderAppHtml } from "../src/render";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");
const site = read("../public/assets/site.css");
const styles = `${site}\n${read("../src/styles.css")}`;

describe("homepage e2e", () => {
  test("hero copy and nav anchors", () => {
    const html = renderAppHtml();
    expect(html).toContain("BeamLink");
    expect(html).toContain("폰에서 Mac 화면을 보고 제어하세요");
    for (const anchor of ["features", "workspace", "security", "faq"]) {
      expect(html).toContain(`href="/#${anchor}"`);
    }
  });

  test("theme system supports light and dark", () => {
    expect(site).toContain('[data-theme="light"]');
    expect(site).toContain('[data-theme="dark"]');
    expect(site).toContain("prefers-color-scheme: dark");
    expect(site).toContain("color-scheme: light");
    expect(site).toContain("color-scheme: dark");
  });

  test("chosen dark theme and system dark theme use the same values", () => {
    const tokens = (block: string | undefined) =>
      (block?.match(/--[a-z-]+: [^;]+;/g) ?? []).join("\n");
    const chosen = site.match(/:root\[data-theme="dark"\] \{([^}]*)\}/)?.[1];
    const system = site.match(/:root:not\(\[data-theme\]\) \{([^}]*)\}/)?.[1];
    expect(tokens(chosen).length).toBeGreaterThan(100);
    expect(tokens(system)).toBe(tokens(chosen));
  });

  test("only the captures of the current theme are shown", () => {
    // 기본은 라이트, 고른 다크와 시스템 다크는 다크 화면만 보인다.
    expect(site).toMatch(
      /\.only-dark,\n:root\[data-theme="dark"\] \.only-light \{\n {2}display: none;/,
    );
    for (const [cls, display] of [
      ["only-light", "none"],
      ["only-dark", "block"],
    ]) {
      expect(site).toContain(
        `:root:not([data-theme]) .${cls} {\n    display: ${display};`,
      );
    }
    expect(site).toContain(
      ':root[data-theme="dark"] .only-dark {\n  display: block;',
    );
  });

  test("semantic tokens are defined once in the shared stylesheet", () => {
    for (const token of [
      "--bg-canvas:",
      "--bg-surface:",
      "--text-primary:",
      "--brand-solid:",
      "--brand-text:",
      "--success-solid:",
      "--warning-solid:",
      "--danger-solid:",
      "--zinc-50:",
      "--zinc-900:",
      "--zinc-975:",
    ]) {
      expect(site).toContain(token);
    }
    // 홈 전용 스타일은 색을 직접 쓰지 않는다.
    expect(read("../src/styles.css")).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
  });

  test("mobile overflow prevention", () => {
    expect(styles).toContain("overflow-x: clip");
    expect(styles).toContain("@media (max-width: 520px)");
    expect(styles).toContain("grid-template-columns: 1fr");
  });

  test("headings stay at product-site size and weight", () => {
    const sizes = [...styles.matchAll(/font-size: (\d+)px/g)].map((m) =>
      Number(m[1]),
    );
    expect(Math.max(...sizes)).toBeLessThanOrEqual(52);
    const weights = [...styles.matchAll(/font-weight: (\d+);/g)].map((m) =>
      Number(m[1]),
    );
    expect(Math.max(...weights)).toBeLessThanOrEqual(600);
  });

  test("no decorative effects or extra accent colors", () => {
    expect(styles).not.toMatch(/font-size:[^;]*vw/);
    expect(styles).not.toMatch(/gradient\(|text-shadow|box-shadow/);
    for (const word of ["purple", "violet", "bokeh", "glow"]) {
      expect(styles).not.toContain(word);
    }
  });

  test("no pure black background in dark mode", () => {
    expect(styles).not.toContain("--bg-canvas: #000");
    expect(styles).not.toContain("--zinc-975: #000");
  });

  test("reduced motion and focus visibility", () => {
    expect(styles).toContain("@media (prefers-reduced-motion: reduce)");
    expect(styles).toContain(":focus-visible");
    expect(styles).toContain("outline:");
  });

  test("backdrop-filter progressive enhancement for topbar", () => {
    expect(styles).toContain("@supports (backdrop-filter");
  });

  test("rendered html uses semantic section elements", () => {
    const html = renderAppHtml();
    for (const tag of ["<header", "<main", "<footer", "<section", "<nav"]) {
      expect(html).toContain(tag);
    }
  });
});
