/**
 * 스크립트 없이 읽는 HTML(검색 엔진 등)에도 지금 버전이 나오게, 빌드할 때 버전 정보를 채우는 순수 함수들.
 * 버전은 public/version.json, 최근 업데이트는 변경 내역이 유일한 출처다.
 */
import type { UpdateLine } from "../src/content";

export interface Release {
  version: string;
  downloadUrl: string;
  releasedAt: string;
  checksum: { algorithm: string; value: string };
}

/** 자리가 정확히 하나일 때만 바꾼다. 아니면 옛 값이 남은 채 배포되지 않게 멈춘다. */
function replaceOnce(text: string, pattern: RegExp, value: string): string {
  const count = text.match(new RegExp(pattern.source, "g"))?.length ?? 0;
  if (count !== 1) {
    throw new Error(`바꿀 자리가 ${count}곳이다(1곳이어야 한다): ${pattern}`);
  }
  return text.replace(pattern, () => value);
}

/** 다운로드 페이지의 버전, 날짜, DMG 링크와 이름, 체크섬을 채운다. */
export function fillDownloadPage(html: string, release: Release): string {
  const { version, downloadUrl, releasedAt, checksum } = release;
  const file = downloadUrl.split("/").pop() ?? "";
  if (!file.includes(version)) {
    throw new Error(`DMG 이름(${file})이 버전(${version})과 다르다`);
  }
  let out = replaceOnce(
    html,
    /<span class="pill" id="version-pill">[^<]*<\/span>/,
    `<span class="pill" id="version-pill">v${version}</span>`,
  );
  out = replaceOnce(
    out,
    /<span id="release-date" hidden><\/span>/,
    `<span id="release-date" data-ko="${releasedAt} 배포 · " data-en="Released ${releasedAt} · ">${releasedAt} 배포 · </span>`,
  );
  out = replaceOnce(
    out,
    /href="[^"]*" id="download-link"/,
    `href="${downloadUrl}" id="download-link"`,
  );
  out = replaceOnce(
    out,
    /<code id="dmg-name">[^<]*<\/code>/,
    `<code id="dmg-name">${file}</code>`,
  );
  out = replaceOnce(
    out,
    /<p class="checksum" id="checksum-block" hidden>/,
    '<p class="checksum" id="checksum-block">',
  );
  return replaceOnce(
    out,
    /<code class="checksum-value" id="checksum-value"><\/code>/,
    `<code class="checksum-value" id="checksum-value">${checksum.algorithm} ${checksum.value}</code>`,
  );
}

/** 버전이 나올 때마다 내용이 바뀌는 페이지의 sitemap 날짜를 맞춘다. */
export function fillSitemap(xml: string, date: string): string {
  let out = xml;
  for (const path of ["", "download", "changelog"]) {
    const loc = `<loc>https://getbeamlink.com/${path}</loc>`;
    out = replaceOnce(
      out,
      new RegExp(`${loc}\\s*<lastmod>[^<]*</lastmod>`),
      `${loc}\n    <lastmod>${date}</lastmod>`,
    );
  }
  return out;
}

interface Entry {
  title: string;
  date: string;
  key: string;
}

/** 변경 내역 항목(최신이 위). key 는 첫 줄 문구의 i18n 키. */
function changelogEntries(html: string): Entry[] {
  const pattern =
    /<h2 class="changelog-title">([^<]+)<\/h2>\s*<p class="changelog-date">([^<]+)<\/p>\s*<ul class="changelog-list">\s*<li data-i18n="([^"]+)"/g;
  return [...html.matchAll(pattern)].map((m) => ({
    title: m[1] ?? "",
    date: m[2] ?? "",
    key: m[3] ?? "",
  }));
}

export function newestDate(changelog: string): string {
  const dates = changelogEntries(changelog).map((e) => e.date);
  const newest = dates.sort().at(-1);
  if (!newest) throw new Error("변경 내역에서 날짜를 찾지 못했다");
  return newest;
}

/** i18n-static.js 에서 한 키의 한국어·영어 문구를 차례로 꺼낸다. */
function bothLanguages(i18n: string, key: string): [string, string] {
  const pattern = new RegExp(
    `\\b${key}:\\s*("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')`,
    "g",
  );
  const texts = [...i18n.matchAll(pattern)].map((m) =>
    (m[1] ?? "").slice(1, -1).replace(/\\(.)/g, "$1"),
  );
  const [ko, en] = texts;
  if (texts.length !== 2 || !ko || !en) {
    throw new Error(`${key} 문구가 두 언어로 있지 않다(${texts.length}개)`);
  }
  return [ko, en];
}

/** 태그를 빼고 첫 문장만 남긴다. */
function firstSentence(text: string): string {
  const plain = text
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
  return plain.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? plain;
}

/** 홈의 "최근 업데이트": Mac 과 Android 의 최신 버전 하나씩. */
export function recentUpdates(
  changelog: string,
  i18n: string,
): { ko: UpdateLine[]; en: UpdateLine[] } {
  const entries = changelogEntries(changelog);
  const android = entries.find((e) => e.title.endsWith(" (Android)"));
  const mac = entries.find((e) => !e.title.includes("("));
  if (!mac || !android) {
    throw new Error("변경 내역에서 Mac 이나 Android 버전을 찾지 못했다");
  }
  const ko: UpdateLine[] = [];
  const en: UpdateLine[] = [];
  for (const [name, entry] of [
    ["Mac", mac],
    ["Android", android],
  ] as const) {
    const [koText, enText] = bothLanguages(i18n, entry.key);
    const line = {
      date: entry.date.slice(5).replace("-", "."),
      version: `${name} ${entry.title.replace(" (Android)", "")}`,
    };
    ko.push({ ...line, text: firstSentence(koText) });
    en.push({ ...line, text: firstSentence(enText) });
  }
  return { ko, en };
}
