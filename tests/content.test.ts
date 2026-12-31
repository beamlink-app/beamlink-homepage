import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import {
  REPO_URL,
  type Shot,
  type SiteContent,
  collectText,
  designDirection,
  findUnsupportedClaims,
  ko,
  siteContentText,
} from "../src/content";

function allShots(c: SiteContent): Shot[] {
  return [
    c.hero.mac,
    c.hero.phone,
    c.features.phone,
    c.browser.shot,
    c.workspace.main,
    ...c.workspace.figures.map((f) => f.shot),
  ];
}

describe("site content", () => {
  test("hero leads with seeing and controlling the Mac screen from the phone", () => {
    const h = ko.hero;
    expect(h.title).toContain("Mac 화면");
    expect(h.title).toContain("제어");
    expect(h.lead.length).toBeLessThanOrEqual(120);
    expect(h.lead).toContain("QR");
    expect(h.primaryCta.href).toBe("/download");
    expect(h.secondaryCta.href).toContain("play.google.com");
  });

  test("free and current requirements are stated", () => {
    expect(ko.hero.trust).toContain("무료");
    expect(ko.hero.requirements).toContain("macOS 14");
    expect(siteContentText).not.toContain("macOS 13");
  });

  test("no price or purchase wording remains", () => {
    for (const word of [
      "₩",
      "1회 결제",
      "구매",
      "평생 사용",
      "가격",
      "$9.99",
    ]) {
      expect(siteContentText).not.toContain(word);
    }
    expect(ko.nav.map((n) => n.href)).not.toContain("/#pricing");
  });

  test("every shot is a real capture that exists on disk and is used once", () => {
    const shots = allShots(ko);
    for (const shot of shots) {
      expect(shot.alt.length).toBeGreaterThan(10);
      const files = [shot.image, shot.dark, ...Object.values(shot.film ?? {})];
      for (const file of files) {
        expect(existsSync(`public${file}`) ? "" : file).toBe("");
      }
      // 라이트와 다크는 같은 장면의 짝이다.
      expect(shot.dark).toBe(shot.image.replace(".webp", "-dark.webp"));
    }
    expect(new Set(shots.map((s) => s.image)).size).toBe(shots.length);
    expect(shots.filter((s) => s.film).length).toBe(2);
  });

  test("screen control comes first and does not lead with terminals", () => {
    expect(ko.nav[0]?.href).toBe("/#features");
    expect(collectText(ko.hero.title).join(" ")).not.toContain("터미널");
    expect(ko.hero.lead).not.toContain("터미널");
    for (const p of ko.features.points) {
      expect(p.title + p.description).not.toContain("터미널");
    }
  });

  test("phones are approved on the Mac, and only browsers compare a 6-digit code", () => {
    for (const text of [ko.hero.lead, ...collectText(ko.install)]) {
      expect(text).not.toContain("6자리");
    }
    const sentences = siteContentText.split(/(?<=[.요다])\s/);
    for (const s of sentences.filter((s) => s.includes("6자리"))) {
      expect(s).toContain("브라우저");
    }
  });

  test("nav covers the main sections and the separate pages", () => {
    expect(ko.nav.map((n) => n.href)).toEqual([
      "/#features",
      "/#workspace",
      "/#security",
      "/#faq",
      "/changelog",
      "/troubleshooting",
    ]);
  });

  test("security explains approval, encryption and the push exception", () => {
    const joined = ko.security.points
      .map((p) => p.title + p.description)
      .join(" ");
    expect(joined).toContain("승인");
    expect(joined).toContain("암호화");
    expect(joined).toContain("푸시");
  });

  test("setup has three steps with approval on the Mac", () => {
    expect(ko.install.steps.length).toBe(3);
    expect(ko.install.steps[1]?.description).toContain("승인");
    expect(ko.install.steps[2]?.title).toContain("제어");
  });

  test("faq starts with the price and does not repeat the sections above it", () => {
    const questions = ko.faq.items.map((f) => f.question);
    expect(questions[0]).toContain("무료");
    for (const word of ["조작", "터미널", "외부로"]) {
      expect(questions.join(" ")).not.toContain(word);
    }
    expect(ko.faq.items.map((f) => f.answer).join(" ")).toContain(
      "잠자기에 들어가면",
    );
  });

  test("repository link points at the main public repository", () => {
    expect(REPO_URL).toBe("https://github.com/beamlink-app/beamlink");
    expect(REPO_URL).toEndWith(`/${ko.openSource.repoName}`);
    expect(ko.openSource.license).toBe("Apache-2.0");
  });

  test("site copy keeps core trust claims and no drawn mockups", () => {
    expect(designDirection.length).toBeGreaterThan(0);
    for (const word of [
      "QR",
      "Wi-Fi",
      "6자리 코드",
      "네트워크",
      "help@getbeamlink.com",
    ]) {
      expect(siteContentText).toContain(word);
    }
    expect(siteContentText).not.toContain("목업");
    expect(siteContentText).not.toContain("잠든 Mac");
  });

  test("unsupported availability claims stay blocked", () => {
    expect(findUnsupportedClaims(siteContentText)).toEqual([]);
  });

  test("unsupported claim detector", () => {
    const detected = findUnsupportedClaims(
      "어디서나 파일 전송 지원과 클립보드 공유 가능, audio streaming supported, relay server available",
    );
    expect(detected.length).toBe(5);
  });
});
