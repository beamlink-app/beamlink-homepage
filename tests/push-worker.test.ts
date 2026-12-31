import { beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  type PushDeps,
  type PushEnv,
  handlePush,
  openHandle,
  resetAccessCache,
} from "../workers/push/push-worker";

const TOKEN = "fcm-token:APA91b_example-token.value";

function base64(bytes: ArrayBuffer | Uint8Array): string {
  return Buffer.from(
    bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes),
  ).toString("base64");
}

function base64UrlToBytes(text: string): Uint8Array<ArrayBuffer> {
  return new Uint8Array(
    Buffer.from(text.replace(/-/g, "+").replace(/_/g, "/"), "base64"),
  );
}

class Limiter implements RateLimit {
  calls: string[] = [];
  constructor(private readonly allow = true) {}
  async limit(options: RateLimitOptions): Promise<RateLimitOutcome> {
    this.calls.push(options.key);
    return { success: this.allow };
  }
}

interface Call {
  url: string;
  init: RequestInit | undefined;
}

test("the relay keeps no request logs, as the privacy page says", () => {
  const config = readFileSync(
    new URL("../workers/push/wrangler.jsonc", import.meta.url),
    "utf8",
  );
  expect(config).toMatch(/"observability":\s*\{\s*"enabled":\s*false\s*\}/);
});

let publicKey: CryptoKey;
let serviceAccountJson: string;

beforeAll(async () => {
  const pair = (await crypto.subtle.generateKey(
    {
      name: "RSASSA-PKCS1-v1_5",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
    ["sign", "verify"],
  )) as CryptoKeyPair;
  publicKey = pair.publicKey;
  const pkcs8 = base64(await crypto.subtle.exportKey("pkcs8", pair.privateKey));
  serviceAccountJson = JSON.stringify({
    client_email: "relay@beamlink-test.iam.gserviceaccount.com",
    private_key: `-----BEGIN PRIVATE KEY-----\n${pkcs8.match(/.{1,64}/g)?.join("\n")}\n-----END PRIVATE KEY-----\n`,
    project_id: "beamlink-test",
  });
});

function makeEnv(overrides: Partial<PushEnv> = {}): PushEnv {
  return {
    FCM_SERVICE_ACCOUNT: serviceAccountJson,
    HANDLE_KEY: base64(crypto.getRandomValues(new Uint8Array(32))),
    REGISTER_LIMITER: new Limiter(),
    SEND_LIMITER: new Limiter(),
    ...overrides,
  };
}

/** Google stand-in: the token endpoint always succeeds, FCM answers [fcmStatus]. */
function makeDeps(
  fcmStatus = 200,
  fcmBody: Record<string, unknown> = { name: "projects/x/messages/1" },
) {
  const calls: Call[] = [];
  const deps: PushDeps = {
    now: () => 1_800_000_000_000,
    fetch: async (url: string, init: RequestInit) => {
      calls.push({ url, init });
      if (url === "https://oauth2.googleapis.com/token") {
        return Response.json({ access_token: "access-1", expires_in: 3600 });
      }
      return Response.json(fcmBody, { status: fcmStatus });
    },
  };
  return { deps, calls };
}

function post(
  path: string,
  body: unknown,
  headers: Record<string, string> = {},
): Request {
  const text = JSON.stringify(body);
  return new Request(`https://getbeamlink.com${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "content-length": String(text.length),
      ...headers,
    },
    body: text,
  });
}

async function register(env: PushEnv, deps: PushDeps): Promise<string> {
  const response = await handlePush(
    post("/push/v1/register", { token: TOKEN }),
    env,
    deps,
  );
  expect(response.status).toBe(200);
  const { handle } = (await response.json()) as { handle: string };
  return handle;
}

const sealed = { c: base64(new Uint8Array(48)), n: base64(new Uint8Array(12)) };

describe("push relay", () => {
  beforeEach(() => resetAccessCache());

  test("a handle hides the token and only this key opens it", async () => {
    const env = makeEnv();
    const { deps } = makeDeps();
    const handle = await register(env, deps);
    expect(handle).not.toContain("APA91b");
    expect(await openHandle(env, handle)).toBe(TOKEN);
    expect(await openHandle(makeEnv(), handle)).toBeNull();
  });

  test("send relays the sealed alert to FCM as a high-priority data message", async () => {
    const env = makeEnv();
    const { deps, calls } = makeDeps();
    const handle = await register(env, deps);
    const response = await handlePush(
      post("/push/v1/send", { handle, ...sealed, collapse: "w5-ab12" }),
      env,
      deps,
    );
    expect(response.status).toBe(200);

    const fcm = calls.find((call) =>
      call.url.startsWith("https://fcm.googleapis.com/"),
    );
    expect(fcm?.url).toBe(
      "https://fcm.googleapis.com/v1/projects/beamlink-test/messages:send",
    );
    expect(new Headers(fcm?.init?.headers).get("authorization")).toBe(
      "Bearer access-1",
    );
    const message = JSON.parse(String(fcm?.init?.body)).message;
    expect(message.token).toBe(TOKEN);
    expect(message.data).toEqual({ v: "1", c: sealed.c, n: sealed.n });
    expect(message.android).toEqual({
      priority: "HIGH",
      ttl: "3600s",
      collapse_key: "w5-ab12",
    });
    // Nothing readable rides along: no title/body/notification block.
    expect(message.notification).toBeUndefined();
  });

  test("a quiet message goes out at normal priority and other values are refused", async () => {
    const env = makeEnv();
    const { deps, calls } = makeDeps();
    const handle = await register(env, deps);
    const send = (priority: unknown) =>
      handlePush(
        post("/push/v1/send", { handle, ...sealed, priority }),
        env,
        deps,
      );
    expect((await send("normal")).status).toBe(200);
    const fcm = calls.find((call) =>
      call.url.startsWith("https://fcm.googleapis.com/"),
    );
    const message = JSON.parse(String(fcm?.init?.body)).message;
    expect(message.android.priority).toBe("NORMAL");
    expect((await send("urgent")).status).toBe(400);
    expect((await send(1)).status).toBe(400);
  });

  test("the OAuth assertion is a JWT signed by the service account", async () => {
    const env = makeEnv();
    const { deps, calls } = makeDeps();
    const handle = await register(env, deps);
    await handlePush(post("/push/v1/send", { handle, ...sealed }), env, deps);

    const tokenCall = calls.find(
      (call) => call.url === "https://oauth2.googleapis.com/token",
    );
    const assertion =
      new URLSearchParams(String(tokenCall?.init?.body)).get("assertion") ?? "";
    const [header, claims, signature] = assertion.split(".");
    const valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      publicKey,
      base64UrlToBytes(signature ?? ""),
      new TextEncoder().encode(`${header}.${claims}`),
    );
    expect(valid).toBe(true);
    const payload = JSON.parse(
      Buffer.from(base64UrlToBytes(claims ?? "")).toString(),
    );
    expect(payload.scope).toBe(
      "https://www.googleapis.com/auth/firebase.messaging",
    );
    expect(payload.iss).toBe("relay@beamlink-test.iam.gserviceaccount.com");
    expect(payload.exp - payload.iat).toBe(3600);

    // The access token is reused for the next alert.
    await handlePush(post("/push/v1/send", { handle, ...sealed }), env, deps);
    expect(
      calls.filter((call) => call.url === "https://oauth2.googleapis.com/token")
        .length,
    ).toBe(1);
  });

  test("a token FCM no longer knows comes back as 410 so the Mac forgets it", async () => {
    const env = makeEnv();
    const handle = await register(env, makeDeps().deps);
    const { deps } = makeDeps(404, { error: { status: "NOT_FOUND" } });
    const response = await handlePush(
      post("/push/v1/send", { handle, ...sealed }),
      env,
      deps,
    );
    expect(response.status).toBe(410);
  });

  test("an FCM outage is retryable, not a reason to forget the phone", async () => {
    const env = makeEnv();
    const handle = await register(env, makeDeps().deps);
    const { deps } = makeDeps(503, { error: { status: "UNAVAILABLE" } });
    const response = await handlePush(
      post("/push/v1/send", { handle, ...sealed }),
      env,
      deps,
    );
    expect(response.status).toBe(503);
    expect(response.headers.get("retry-after")).toBe("30");
  });

  test("forged handles, bad bodies and floods are refused before FCM", async () => {
    const env = makeEnv();
    const { deps, calls } = makeDeps();
    expect(
      (
        await handlePush(
          post("/push/v1/send", { handle: "AAAA".repeat(20), ...sealed }),
          env,
          deps,
        )
      ).status,
    ).toBe(400);
    expect(
      (
        await handlePush(
          post("/push/v1/send", { handle: "x", c: "not base64!", n: "x" }),
          env,
          deps,
        )
      ).status,
    ).toBe(400);
    expect(
      (
        await handlePush(
          post("/push/v1/register", { token: "bad token with spaces" }),
          env,
          deps,
        )
      ).status,
    ).toBe(400);
    const huge = post("/push/v1/register", { token: "a".repeat(9000) });
    expect((await handlePush(huge, env, deps)).status).toBe(400);
    expect(calls.length).toBe(0);

    const limited = makeEnv({
      SEND_LIMITER: new Limiter(false),
      REGISTER_LIMITER: new Limiter(false),
    });
    expect(
      (
        await handlePush(
          post("/push/v1/register", { token: TOKEN }),
          limited,
          deps,
        )
      ).status,
    ).toBe(429);
    const handle = await register(env, deps);
    expect(
      (
        await handlePush(
          post("/push/v1/send", { handle, ...sealed }),
          limited,
          deps,
        )
      ).status,
    ).toBe(429);
    expect(calls.length).toBe(0);
  });

  test("only the two endpoints exist", async () => {
    const env = makeEnv();
    const { deps } = makeDeps();
    const get = new Request("https://getbeamlink.com/push/v1/send");
    expect((await handlePush(get, env, deps)).status).toBe(404);
    expect(
      (await handlePush(post("/push/v1/other", {}), env, deps)).status,
    ).toBe(404);
  });
});
