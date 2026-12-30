/**
 * IndexNow 알림 — sitemap.xml의 전체 URL을 검색엔진에 즉시 알린다.
 *
 * 네이버는 IndexNow를 지원한다(웹마스터 소식 23.07.25). api.indexnow.org에
 * 보내면 참가 엔진(Bing/Yandex/Naver/Seznam 등)에 자동 공유되고,
 * 네이버 서치어드바이저(searchadvisor.naver.com)에는 별도로 한 번 더 보내 확실하게 처리한다.
 *
 * 키 파일은 public/<32hex>.txt 하나로 저장소에 커밋되어 있어야 한다
 * (IndexNow 규약: 키는 사이트 루트에서 {key}.txt로 접근 가능해야 함).
 *
 * Usage: node scripts/indexnow.mjs [--dry-run]
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = join(here, "..", "public");
const dryRun = process.argv.includes("--dry-run");

const keyFile = readdirSync(publicDir).find((f) =>
  /^[0-9a-f]{32}\.txt$/.test(f),
);
if (!keyFile) {
  console.error("indexnow: public/<32hex>.txt 키 파일이 없습니다");
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, "");

const xml = readFileSync(join(publicDir, "sitemap.xml"), "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urls.length === 0) {
  console.error("indexnow: sitemap.xml에서 URL을 찾지 못했습니다");
  process.exit(1);
}

const body = JSON.stringify({ host: "getbeamlink.com", key, urlList: urls });
console.log(`indexnow: key=${key} urls=${urls.length}`);
if (dryRun) {
  console.log(body);
  process.exit(0);
}

const endpoints = [
  "https://api.indexnow.org/indexnow",
  "https://searchadvisor.naver.com/indexnow",
];
let failed = false;
for (const endpoint of endpoints) {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
    });
    // 200 = 접수, 202 = 이미 처리됨, 400/403 = 키·형식 오류
    console.log(`${endpoint} -> ${res.status} ${res.statusText}`);
    if (res.status >= 400) {
      failed = true;
      console.log((await res.text()).slice(0, 300));
    }
  } catch (e) {
    failed = true;
    console.error(`${endpoint} -> 요청 실패: ${e}`);
  }
}
process.exit(failed ? 1 : 0);
