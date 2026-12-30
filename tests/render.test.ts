import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { REPO_URL, ko } from "../src/content";
import { renderAppHtml } from "../src/render";

const SECTIONS = [
  "hero",
  "features",
  "browser",
  "workspace",
  "security",
  "install",
  ...(REPO_URL ? ["open-source"] : []),
  "faq",
];

describe("render", () => {
  test("renders exactly these sections in order inside main", () => {
    const html = renderAppHtml();
    expect(
      [...html.matchAll(/<section class="([a-z-]+)"/g)].map((m) => m[1] ?? ""),
    ).toEqual(SECTIONS);
    expect(html).toContain('class="topbar"');
    expect(html).toContain('class="site-footer"');
  });

  test("hero has the headline, both CTAs, trust line and requirements", () => {
    const html = renderAppHtml();
    expect(html).toContain(ko.hero.title);
    expect(html).toContain('class="btn btn-primary" href="/download"');
    expect(html).toContain('class="hero-trust"');
    expect(html).toContain("macOS 14");
  });

  test("Google Play uses the official badge in the page's language", () => {
    for (const [lang, alt] of [
      ["ko", "Google Play에서 다운로드"],
      ["en", "Get it on Google Play"],
    ] as const) {
      const badge =
        renderAppHtml(lang).match(/<a class="store-badge".*?<\/a>/)?.[0] ?? "";
      expect(badge).toContain('href="https://play.google.com/store/apps/');
      expect(badge).toContain(`src="/assets/google-play-${lang}.png"`);
      expect(badge).toContain(`alt="${alt}"`);
      expect(existsSync(`public/assets/google-play-${lang}.png`)).toBe(true);
    }
  });

  test("no pricing section or price anywhere", () => {
    for (const lang of ["ko", "en"] as const) {
      const html = renderAppHtml(lang);
      expect(html).not.toContain("pricing");
      expect(html).not.toContain("₩");
      expect(html).not.toContain("$9.99");
    }
  });

  test("every image is a described local capture that exists", () => {
    for (const lang of ["ko", "en"] as const) {
      const shots = renderAppHtml(lang).match(/<img class="shot[^>]*>/g) ?? [];
      // 장면 7개가 라이트·다크 한 쌍씩
      expect(shots.filter((t) => t.includes("only-light")).length).toBe(7);
      expect(shots.filter((t) => t.includes("only-dark")).length).toBe(7);
      for (const tag of shots) {
        const src = tag.match(/src="(\/assets\/shots\/[^"]+)"/)?.[1] ?? "";
        expect(existsSync(`public${src}`) ? "" : `없음: ${src}`).toBe("");
        expect(tag).toMatch(/alt="[^"]{10,}"/);
        expect(tag).toMatch(/width="\d+" height="\d+"/);
      }
    }
  });

  test("two plain recordings follow the theme, stay silent and can be paused", () => {
    for (const lang of ["ko", "en"] as const) {
      const html = renderAppHtml(lang);
      const videos = html.match(/<video[^>]*>/g) ?? [];
      expect(videos.length).toBe(2);
      expect(html.match(/data-film-toggle/g)?.length).toBe(2);
      for (const tag of videos) {
        for (const theme of ["light", "dark"]) {
          const file = tag.match(new RegExp(`data-${theme}="([^"]+)"`))?.[1];
          expect(file).toContain(`-${theme}.mp4`);
          // Safari 용 부분 요청 Worker 가 이 폴더만 맡는다(wrangler.toml).
          expect(file?.startsWith("/assets/film/")).toBe(true);
          expect(existsSync(`public${file}`)).toBe(true);
        }
        for (const attr of [" muted", " loop", " playsinline"]) {
          expect(tag).toContain(attr);
        }
        expect(tag).toContain('preload="none"');
        // 화면에 들어오기 전에는 내려받거나 재생하지 않는다.
        expect(tag).not.toMatch(/ src=| autoplay/);
      }
    }
  });

  test("no canvas or drawn device mockups", () => {
    const html = renderAppHtml();
    for (const leftover of [
      "<canvas",
      "macwin",
      "mini-desktop",
      "phone-island",
      "ui-art",
    ]) {
      expect(html).not.toContain(leftover);
    }
  });

  test("external links open in a new tab, internal links do not", () => {
    const html = renderAppHtml();
    expect(html).toMatch(
      /href="https:\/\/play\.google\.com[^"]*" target="_blank" rel="noopener noreferrer"/,
    );
    expect(html).not.toMatch(/href="\/[^"]*" target=/);
  });

  test("install panel has tabs, panels and copy buttons", () => {
    const html = renderAppHtml();
    expect(html.match(/data-install-tab=/g)?.length).toBe(3);
    expect(html.match(/class="term-panel" role="tabpanel"/g)?.length).toBe(3);
    expect(html.match(/role="tab"[^>]*aria-selected="true"/g)?.length).toBe(1);
    // 에이전트 탭: 셸 표시($) 없이 SKILL.md 주소가 든 문장 하나.
    const agent = html.match(/id="panel-agent"[\s\S]*?<\/pre>/)?.[0] ?? "";
    expect(agent).toContain("term-code-plain");
    expect(agent).toContain("https://getbeamlink.com/SKILL.md");
    expect(agent).not.toContain("term-prompt");
    expect(html).toContain('data-copy="brew tap beamlink-app/beamlink');
    expect(html).toContain("brew install --cask beamlink");
  });

  test("open-source wording shows only when the repository is public", () => {
    for (const lang of ["ko", "en"] as const) {
      const html = renderAppHtml(lang);
      if (REPO_URL) {
        expect(html).toContain('id="open-source"');
        expect(html).toContain("Apache-2.0");
        expect(html).toContain(REPO_URL);
      } else {
        // 워크스페이스 기능 설명(이슈 연동)에 나오는 서비스 이름은 뺀다.
        const rest = html.replace(/GitHub와 Linear|GitHub and Linear/g, "");
        expect(rest).not.toMatch(
          /open-source|open source|오픈소스|소스 코드|source code|Apache|github/i,
        );
      }
    }
  });

  test("theme and language toggles are present", () => {
    const html = renderAppHtml();
    expect(html).toContain("data-theme-toggle");
    expect(html).toContain("data-lang-toggle");
  });

  test("faq section has accordion items", () => {
    const html = renderAppHtml();
    expect(html.match(/<details/g)?.length).toBe(ko.faq.items.length);
    expect(html).toContain("<summary");
  });

  test("no remote image assets", () => {
    expect(renderAppHtml()).not.toMatch(
      /https?:\/\/[^"]+\.(png|jpe?g|webp|gif)/i,
    );
  });

  test("render output never leaks prompt, agent-internal or reference names", () => {
    for (const lang of ["ko", "en"] as const) {
      const html = renderAppHtml(lang).toLowerCase();
      for (const forbidden of [
        "agents.md",
        "프롬프트",
        "작업 지시",
        "muxy",
        "goat",
        "t3 code",
        "data-qa",
        "/users/",
      ]) {
        expect(html).not.toContain(forbidden);
      }
    }
  });

  test("all nav targets resolve to section ids in the page", () => {
    const html = renderAppHtml();
    const targets = [
      ...html.matchAll(/class="nav-link" href="\/#([a-z-]+)"/g),
    ].map((m) => m[1]);
    expect(targets.length).toBeGreaterThan(0);
    for (const id of targets) expect(html).toContain(`id="${id}"`);
  });

  test("exactly one h1 and every section names its heading", () => {
    const html = renderAppHtml();
    expect(html.match(/<h1/g)?.length).toBe(1);
    const headings = [
      ...html.matchAll(/<section[^>]*aria-labelledby="([^"]+)"/g),
    ];
    expect(headings.length).toBe(SECTIONS.length);
    for (const m of headings) expect(html).toContain(`id="${m[1]}"`);
  });

  test("rendered markup has balanced tags and every section sits inside main", () => {
    const voidTags = new Set([
      "img",
      "br",
      "hr",
      "input",
      "meta",
      "link",
      "source",
    ]);
    for (const lang of ["ko", "en"] as const) {
      const html = renderAppHtml(lang);
      const stack: string[] = [];
      for (const match of html.matchAll(/<(\/?)([a-z0-9]+)([^>]*?)>/gi)) {
        const isClose = match[1] === "/";
        const tag = (match[2] ?? "").toLowerCase();
        const attrs = match[3] ?? "";
        if (voidTags.has(tag) || attrs.endsWith("/")) continue;
        if (isClose) {
          expect(stack.pop()).toBe(tag);
        } else {
          stack.push(tag);
        }
      }
      expect(stack).toEqual([]);
      const mainStart = html.indexOf("<main");
      const mainEnd = html.indexOf("</main>");
      expect(html.indexOf("<section")).toBeGreaterThan(mainStart);
      expect(html.lastIndexOf("<section")).toBeLessThan(mainEnd);
    }
  });

  test("english render shows english copy and contains no Hangul", () => {
    const html = renderAppHtml("en");
    expect(html).toContain("from your phone");
    expect(html).toContain("Download for Mac");
    expect(html).toContain("KR");
    expect(html).not.toMatch(/[가-힣]/);
  });
});
