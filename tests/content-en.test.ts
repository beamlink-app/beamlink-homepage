import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import {
  BANNED_CLAIMS_EN,
  type SiteContent,
  findUnsupportedClaims,
  ko,
} from "../src/content";
import { designDirectionEn, en, siteContentTextEn } from "../src/content-en";

const HANGUL = /[가-힣]/;

/** 문구만 다르고 나머지(목록 길이·주소·사진·id)는 같아야 하는 뼈대. */
function skeleton(value: unknown, key = ""): unknown {
  if (Array.isArray(value)) return value.map((v) => skeleton(v, key));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, skeleton(v, k)]),
    );
  }
  if (typeof value === "string") {
    return ["href", "image", "light", "dark", "id"].includes(key)
      ? // 앱 글자가 보이는 이 사진만 언어별로 따로 찍는다.
        value.replace("/ws-phone-en", "/ws-phone")
      : "글";
  }
  return value;
}

describe("english site content", () => {
  test("english mirrors the korean structure", () => {
    expect(designDirectionEn.length).toBeGreaterThan(0);
    expect(skeleton(en)).toEqual(skeleton(ko));
  });

  test("english captures exist on disk", () => {
    for (const { shot } of en.workspace.figures) {
      expect(existsSync(`public${shot.image}`) ? "" : shot.image).toBe("");
      expect(existsSync(`public${shot.dark}`) ? "" : shot.dark).toBe("");
    }
  });

  test("shell commands match and the agent prompt points to SKILL.md", () => {
    const shell = (c: SiteContent) =>
      c.install.tabs.filter((t) => !t.plain).map((t) => t.lines);
    expect(shell(en)).toEqual(shell(ko));
    for (const tab of en.install.tabs.filter((t) => t.plain)) {
      expect(tab.lines.join(" ")).toContain("https://getbeamlink.com/SKILL.md");
    }
  });

  test("english headline is about the screen and the product is free", () => {
    expect(en.hero.title).toContain("screen");
    expect(en.hero.trust).toContain("Free");
    expect(en.hero.requirements).toContain("macOS 14");
    expect(siteContentTextEn).not.toContain("$9.99");
    expect(siteContentTextEn).not.toContain("purchase");
  });

  test("english copy, including image descriptions, contains no Hangul", () => {
    expect(HANGUL.test(siteContentTextEn)).toBe(false);
  });

  test("english copy keeps core trust claims", () => {
    for (const word of [
      "QR",
      "Wi-Fi",
      "6-digit code",
      "network",
      "help@getbeamlink.com",
    ]) {
      expect(siteContentTextEn).toContain(word);
    }
  });

  test("english unsupported availability claims stay blocked", () => {
    expect(findUnsupportedClaims(siteContentTextEn, BANNED_CLAIMS_EN)).toEqual(
      [],
    );
  });

  test("english claim detector", () => {
    const detected = findUnsupportedClaims(
      "file transfer supported via relay server, protocol version 1, H.264, SHA-256",
      BANNED_CLAIMS_EN,
    );
    expect(detected).toContain("relay server");
    expect(detected).toContain("H.264");
  });
});
