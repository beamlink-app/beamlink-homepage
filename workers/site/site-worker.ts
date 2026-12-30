/**
 * 홈의 영상(/assets/film/*)을 부분 요청(Range)으로 내보내는 Worker.
 *
 * 변경 전 정책 - 사이트 전체를 정적 자산으로 바로 내보냈다. 정적 자산은 Range 를 무시하고 늘 200 으로
 *   파일 전체를 준다.
 * 변경 후 정책 - 영상 경로의 Range 요청에는 요청한 구간만 206 으로 준다. 나머지는 정적 자산 그대로다.
 * 변경 이유 - Safari 는 Range 에 206 으로 답하지 않는 서버의 영상을 재생하지 않는다.
 * 영향 범위 - wrangler.toml 의 run_worker_first 에 적힌 /assets/film/* 만. 다른 페이지·파일은 이
 *   Worker 를 거치지 않는다.
 */

export interface SiteEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

/** "bytes=a-b" 하나만 다룬다. 못 읽는 형식은 null(전체를 준다), 범위 밖은 "invalid". */
export function parseRange(
  header: string,
  size: number,
): { start: number; end: number } | "invalid" | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match || (match[1] === "" && match[2] === "")) return null;
  if (match[1] === "") {
    const length = Number(match[2]);
    if (length === 0) return "invalid";
    return { start: Math.max(0, size - length), end: size - 1 };
  }
  const start = Number(match[1]);
  const end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
  if (start >= size || start > end) return "invalid";
  return { start, end };
}

export async function handleSite(
  request: Request,
  env: SiteEnv,
): Promise<Response> {
  const range = request.headers.get("range");
  const asset = await env.ASSETS.fetch(request);
  const isVideo = asset.headers.get("content-type")?.startsWith("video/");
  if (asset.status !== 200 || !isVideo) return asset;

  const headers = new Headers(asset.headers);
  headers.set("accept-ranges", "bytes");
  // 이어 받는 동안 파일이 바뀌었으면 처음부터 다시 준다.
  const ifRange = request.headers.get("if-range");
  const changed = ifRange !== null && ifRange !== headers.get("etag");
  if (request.method !== "GET" || range === null || changed) {
    return new Response(asset.body, { status: 200, headers });
  }

  const bytes = await asset.arrayBuffer();
  const part = parseRange(range, bytes.byteLength);
  if (part === null) return new Response(bytes, { status: 200, headers });
  if (part === "invalid") {
    headers.set("content-range", `bytes */${bytes.byteLength}`);
    headers.delete("content-length");
    return new Response(null, { status: 416, headers });
  }
  headers.set(
    "content-range",
    `bytes ${part.start}-${part.end}/${bytes.byteLength}`,
  );
  headers.set("content-length", String(part.end - part.start + 1));
  return new Response(bytes.slice(part.start, part.end + 1), {
    status: 206,
    headers,
  });
}

export default {
  fetch: (request: Request, env: SiteEnv) => handleSite(request, env),
};
