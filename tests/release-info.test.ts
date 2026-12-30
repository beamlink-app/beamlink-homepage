import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import {
  type Release,
  fillDownloadPage,
  fillSitemap,
  newestDate,
  recentUpdates,
} from "../scripts/release-info";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const release: Release = {
  version: "9.8.7-beta.6",
  downloadUrl: "https://getbeamlink.com/download/BeamLink-9.8.7-beta.6.dmg",
  releasedAt: "2030-01-02",
  checksum: { algorithm: "SHA-256", value: "abc123" },
};

const entry = (title: string, date: string, key: string) =>
  `<section class="changelog-entry">
      <h2 class="changelog-title">${title}</h2>
      <p class="changelog-date">${date}</p>
      <ul class="changelog-list">
        <li data-i18n="${key}">x</li>
      </ul>
    </section>`;

describe("release info", () => {
  test("the download page shows the current version without scripts", () => {
    const html = fillDownloadPage(read("public/download.html"), release);
    expect(html).toContain('id="version-pill">v9.8.7-beta.6<');
    expect(html).toContain(`href="${release.downloadUrl}" id="download-link"`);
    expect(html).toContain('id="dmg-name">BeamLink-9.8.7-beta.6.dmg<');
    expect(html).toContain(">2030-01-02 배포 · <");
    expect(html).toContain('id="checksum-value">SHA-256 abc123<');
    expect(html).not.toContain('id="checksum-block" hidden');
  });

  test("a missing slot or a mismatched DMG stops the build", () => {
    const page = read("public/download.html");
    expect(() =>
      fillDownloadPage(page.replace('id="version-pill"', ""), release),
    ).toThrow();
    expect(() =>
      fillDownloadPage(page, { ...release, version: "9.8.8" }),
    ).toThrow();
  });

  test("no version is written by hand outside the changelog", () => {
    const files = [
      ...readdirSync(new URL("../public", import.meta.url))
        .filter((f) => /\.(html|md)$/.test(f) && f !== "changelog.html")
        .map((f) => `public/${f}`),
      ...readdirSync(new URL("../src", import.meta.url))
        .filter((f) => f.endsWith(".ts"))
        .map((f) => `src/${f}`),
      "index.html",
    ];
    const found = files.filter((f) => /\d+\.\d+\.\d+-beta/.test(read(f)));
    expect(found).toEqual([]);
  });

  test("recent updates take the newest Mac and Android entries", () => {
    const changelog = [
      entry("0.2.0 (Android)", "2030-02-03", "va2l1"),
      entry("0.3.0", "2030-02-01", "vm3l1"),
      entry("0.1.0 (Android)", "2030-01-01", "va1l1"),
    ].join("\n");
    const i18n = `ko: { vm3l1:\n "맥 <b>첫</b> 문장. 둘째.", va2l1: '폰 0.2.0 문장' },
      en: { vm3l1: "Say \\"hi\\". More.", va2l1: "Phone fix." }`;
    expect(recentUpdates(changelog, i18n)).toEqual({
      ko: [
        { date: "02.01", version: "Mac 0.3.0", text: "맥 첫 문장." },
        { date: "02.03", version: "Android 0.2.0", text: "폰 0.2.0 문장" },
      ],
      en: [
        { date: "02.01", version: "Mac 0.3.0", text: 'Say "hi".' },
        { date: "02.03", version: "Android 0.2.0", text: "Phone fix." },
      ],
    });
    expect(newestDate(changelog)).toBe("2030-02-03");
    expect(() => recentUpdates(changelog, "")).toThrow();
  });

  test("the sitemap dates the pages that change with a release", () => {
    const xml = fillSitemap(read("public/sitemap.xml"), "2030-01-02");
    expect(xml.match(/<lastmod>2030-01-02</g)?.length).toBe(3);
    expect(xml.match(/<url>/g)?.length).toBe(6);
  });
});
