/**
 * BeamLink download Worker — serves DMG files from Cloudflare R2.
 *
 * Route: getbeamlink.com/download/*  →  R2 object (key: `downloads/<file>`)
 *
 * Deployed as a standalone Worker and connected to the getbeamlink.com custom
 * domain via a route `/download/*`. The DMG files live in R2 (bucket
 * `beamlink-downloads`); the site and appcast are served by the existing
 * Worker that owns the domain, and this Worker only handles `/download/*`.
 *
 * R2 binding:
 *   [[r2_buckets]]
 *   binding = "BEAMLINK_DOWNLOADS"
 *   bucket_name = "beamlink-downloads"
 */

interface Env {
  BEAMLINK_DOWNLOADS: R2Bucket;
}

const BUCKET_PREFIX = "downloads/";

/*
 * 엣지 캐시 (2026-12-07)
 *
 * 변경 전 정책 - 요청마다 R2 원본을 그대로 스트리밍했다. cache-control 헤더는 붙였지만 워커 응답은
 *   Cloudflare 엣지에 저장되지 않는다.
 * 변경 후 정책 - GET 은 엣지 캐시(caches.default)를 먼저 보고, 없으면 R2 에서 읽어 돌려주면서 같은
 *   응답을 캐시에 넣는다. 파일 이름에 버전이 들어 있어 내용이 바뀌지 않으므로 오래 둔다. HEAD 는 본문
 *   없이 R2 메타데이터로 답한다.
 * 변경 이유 - 한국 회선이 미국 엣지(SEA·LAX)로 붙어 R2 원본 스트리밍이 244KB/s 까지 떨어졌다
 *   (20MB DMG 에 수 분~수십 분, Sparkle 업데이트가 느림). 캐시가 있는 엣지에서는 5.7MB/s 였다.
 * 영향 범위 - /download/* 응답 경로만. 같은 키를 덮어써 올리면 엣지 캐시가 만료될 때까지 옛 파일이
 *   나간다 — 새 버전은 늘 새 파일 이름으로 올린다(현행 규칙).
 */
export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    if (!url.pathname.startsWith("/download/")) {
      // Route is scoped to /download/*, but fall back cleanly otherwise.
      return new Response("Not Found", { status: 404 });
    }

    const name = url.pathname.slice("/download/".length);
    if (!name || name.includes("..") || name.includes("/")) {
      return new Response("Bad Request", { status: 400 });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { allow: "GET, HEAD" },
      });
    }

    // 캐시 키는 쿼리 없는 같은 경로(GET). Range 요청도 Cache API 가 캐시된 전체 응답에서 잘라 준다.
    const cacheKey = new Request(url.origin + url.pathname, { method: "GET" });
    // DOM 타입의 CacheStorage 에는 Workers 전용 `default` 가 없어 타입만 알려 준다.
    const cache = (caches as unknown as { default: Cache }).default;
    if (request.method === "GET") {
      const range = request.headers.get("range");
      const cached = await cache.match(
        range === null
          ? cacheKey
          : new Request(cacheKey, { headers: { range } }),
      );
      if (cached) {
        return cached;
      }
    }

    if (request.method === "HEAD") {
      const head = await env.BEAMLINK_DOWNLOADS.head(BUCKET_PREFIX + name);
      if (!head) {
        return new Response(null, { status: 404 });
      }
      return new Response(null, { status: 200, headers: objectHeaders(head) });
    }

    const object = await env.BEAMLINK_DOWNLOADS.get(BUCKET_PREFIX + name);
    if (!object) {
      return new Response("Not Found", { status: 404 });
    }

    const response = new Response(object.body, {
      headers: objectHeaders(object),
      status: 200,
    });
    // 사용자에게 돌려주는 것과 별개로 사본 하나를 엣지 캐시에 넣는다.
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  },
} satisfies ExportedHandler<Env>;

function objectHeaders(object: R2Object): Headers {
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("content-type", "application/octet-stream");
  headers.set("content-length", String(object.size));
  // Long cache: a DMG is immutable per versioned filename.
  headers.set("cache-control", "public, max-age=31536000, immutable");
  return headers;
}
