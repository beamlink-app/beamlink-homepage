import { describe, expect, test } from "bun:test";
import { handleSite, parseRange } from "../workers/site/site-worker";

const BODY = new Uint8Array(1000).map((_, i) => i % 256);
const URL_FILM = "https://example.com/assets/film/hero.mp4";

function env(type = "video/mp4", status = 200) {
  return {
    ASSETS: {
      fetch: async (request: Request) =>
        new Response(request.method === "HEAD" ? null : BODY, {
          status,
          headers: { "content-type": type, etag: '"v1"' },
        }),
    },
  };
}

const get = (headers: Record<string, string> = {}, method = "GET") =>
  new Request(URL_FILM, { method, headers });

describe("site worker", () => {
  test("answers the first probe Safari sends with exactly two bytes", async () => {
    const res = await handleSite(get({ range: "bytes=0-1" }), env());
    expect(res.status).toBe(206);
    expect(res.headers.get("content-range")).toBe("bytes 0-1/1000");
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    expect(res.headers.get("content-type")).toBe("video/mp4");
    expect(new Uint8Array(await res.arrayBuffer())).toEqual(BODY.slice(0, 2));
  });

  test("serves open-ended and suffix ranges", async () => {
    const open = await handleSite(get({ range: "bytes=900-" }), env());
    expect(open.headers.get("content-range")).toBe("bytes 900-999/1000");
    expect(new Uint8Array(await open.arrayBuffer())).toEqual(BODY.slice(900));
    const tail = await handleSite(get({ range: "bytes=-10" }), env());
    expect(tail.headers.get("content-range")).toBe("bytes 990-999/1000");
  });

  test("sends the whole file without a range, on HEAD, or when it changed", async () => {
    const whole = await handleSite(get(), env());
    expect(whole.status).toBe(200);
    expect((await whole.arrayBuffer()).byteLength).toBe(1000);
    const head = await handleSite(get({ range: "bytes=0-1" }, "HEAD"), env());
    expect(head.status).toBe(200);
    expect(head.headers.get("accept-ranges")).toBe("bytes");
    const changed = await handleSite(
      get({ range: "bytes=0-1", "if-range": '"v0"' }),
      env(),
    );
    expect(changed.status).toBe(200);
  });

  test("rejects a range past the end and leaves other answers alone", async () => {
    const past = await handleSite(get({ range: "bytes=1000-" }), env());
    expect(past.status).toBe(416);
    expect(past.headers.get("content-range")).toBe("bytes */1000");
    const range = { range: "bytes=0-1" };
    expect((await handleSite(get(range), env("image/jpeg"))).status).toBe(200);
    expect((await handleSite(get(range), env("text/html", 404))).status).toBe(
      404,
    );
  });

  test("range parser handles odd input", () => {
    expect(parseRange("bytes=0-99999", 10)).toEqual({ start: 0, end: 9 });
    expect(parseRange("bytes=5-2", 10)).toBe("invalid");
    expect(parseRange("bytes=-0", 10)).toBe("invalid");
    expect(parseRange("bytes=-", 10)).toBeNull();
    expect(parseRange("bytes=0-1,4-5", 10)).toBeNull();
    expect(parseRange("items=0-1", 10)).toBeNull();
  });
});
