import { existsSync } from "node:fs";
import { join } from "node:path";
import { type Connect, type Plugin, defineConfig } from "vite";

/*
 * 변경 전 정책 - 개발·미리보기 서버는 /changelog 처럼 확장자 없는 주소를 모두 index.html 로
 *   돌려줘서, 서브 페이지 링크를 눌러도 홈이 다시 떴다.
 * 변경 후 정책 - public/<이름>.html 이 있으면 그 파일로 바꿔 돌려준다.
 * 변경 이유 - 배포(Cloudflare Assets)는 /changelog → changelog.html 을 찾아 주는데
 *   개발 서버만 달라 링크가 깨져 보였다.
 * 영향 범위 - 로컬 dev·preview 서버만. 빌드 결과물과 배포 동작은 그대로.
 */
function cleanUrls(): Plugin {
  const publicDir = join(import.meta.dirname, "public");
  const rewrite: Connect.NextHandleFunction = (req, _res, next) => {
    const [path, query] = (req.url ?? "").split("?");
    if (path && /^\/[a-z0-9-]+\/?$/i.test(path)) {
      const name = path.replace(/^\/|\/$/g, "");
      if (existsSync(join(publicDir, `${name}.html`))) {
        req.url = `/${name}.html${query ? `?${query}` : ""}`;
      }
    }
    next();
  };
  return {
    name: "beamlink-clean-urls",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  plugins: [cleanUrls()],
  server: {
    allowedHosts: [".ts.net"],
    host: "0.0.0.0",
    port: 4177,
  },
  preview: {
    allowedHosts: [".ts.net"],
    host: "0.0.0.0",
    port: 4187,
  },
});
