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
