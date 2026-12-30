/**
 * 변경 내역의 최신 버전으로 src/updates.json(홈의 "최근 업데이트")을 만든다. 손으로 고치지 않는다.
 * build 와 check 가 먼저 부른다.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { recentUpdates } from "./release-info";

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const updates = recentUpdates(
  read("public/changelog.html"),
  read("public/assets/i18n-static.js"),
);
writeFileSync(
  new URL("../src/updates.json", import.meta.url),
  `${JSON.stringify(updates, null, 2)}\n`,
);
console.log(
  `sync-updates: ${updates.ko.map((update) => update.version).join(", ")}`,
);
