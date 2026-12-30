/**
 * SSG: 빌드 타임에 renderAppHtml() 결과를 dist/index.html의 #app에 주입하고,
 * content 기반 JSON-LD(FAQPage + SoftwareApplication)를 head에 추가한다.
 * render.ts/content.ts는 순수(브라우저 API 미사용)라 bun 런타임에서 안전 실행.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SOURCE_PUBLIC, ko } from "../src/content";
import { renderAppHtml } from "../src/render";
import {
  type Release,
  fillDownloadPage,
  fillSitemap,
  newestDate,
} from "./release-info";

const here = dirname(fileURLToPath(import.meta.url));
const indexPath = join(here, "..", "dist", "index.html");

const original = readFileSync(indexPath, "utf8");
const placeholder = '<div id="app"></div>';

if (!original.includes(placeholder)) {
  console.error("prerender: dist/index.html 에 #app placeholder가 없습니다");
  process.exit(1);
}

const rendered = renderAppHtml();
const jsonLd = buildJsonLd();

let next = original.replace(placeholder, `<div id="app">${rendered}</div>`);
if (!next.includes("application/ld+json")) {
  next = next.replace("</head>", `  ${jsonLd}\n</head>`);
}
writeFileSync(indexPath, next);
console.log(`prerender: #app에 ${rendered.length}자 + JSON-LD 주입 완료`);

/*
 * 변경 전 정책 - 다운로드 페이지에 옛 버전과 DMG 링크가 적혀 있고, 브라우저 스크립트가 version.json 을 읽어 바꿨다.
 * 변경 후 정책 - 빌드할 때 version.json 값을 HTML 에 채운다. sitemap 날짜도 최신 배포일로 맞춘다.
 * 변경 이유 - 스크립트를 돌리지 않는 검색 엔진과 브라우저에 옛 버전이 보이고 옛 DMG 가 받아졌다.
 * 영향 범위 - dist/download.html, dist/sitemap.xml. 채울 자리가 없으면 빌드가 실패한다.
 */
const dist = join(here, "..", "dist");
const fill = (name: string, change: (text: string) => string) =>
  writeFileSync(
    join(dist, name),
    change(readFileSync(join(dist, name), "utf8")),
  );
const release: Release = JSON.parse(
  readFileSync(join(dist, "version.json"), "utf8"),
);
const changelogDate = newestDate(
  readFileSync(join(dist, "changelog.html"), "utf8"),
);
fill("download.html", (html) => fillDownloadPage(html, release));
fill("sitemap.xml", (xml) =>
  fillSitemap(
    xml,
    changelogDate > release.releasedAt ? changelogDate : release.releasedAt,
  ),
);
console.log(`prerender: 다운로드 페이지 v${release.version}`);

function buildJsonLd(): string {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ko.faq.items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BeamLink",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS 14 (Apple Silicon), Android 8.0",
    description: `QR 한 번으로 Mac 화면을 Android 폰에서 보고 터치·키보드로 제어. 계정·클라우드 없이 기기 간 직접 연결. ${SOURCE_PUBLIC ? "무료, Apache-2.0 오픈소스." : "무료."}`,
    ...(SOURCE_PUBLIC
      ? { license: "https://www.apache.org/licenses/LICENSE-2.0" }
      : {}),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
    },
  };
  return `<script type="application/ld+json">${JSON.stringify([faqLd, appLd])}</script>`;
}
