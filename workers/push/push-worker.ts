/*
 * BeamLink push relay (getbeamlink.com/push/*)
 *
 * 변경 전 정책 - (새 기능) 에이전트 알림은 폰 앱이 Mac에 연결돼 살아 있을 때만 왔다.
 * 변경 후 정책 - 폰은 FCM 토큰을 여기 맡기고 불투명한 handle을 받는다(토큰을 서버 비밀키로
 *   AES-GCM 암호화한 값이라 아무것도 저장하지 않는다). Mac은 handle과 폰만 풀 수 있는
 *   암호문을 보내고, 이 Worker는 FCM HTTP v1로 그대로 전달한다. 알림 내용은 Worker도 Google도
 *   볼 수 없다. handle별·IP별로 횟수를 제한하고, FCM이 토큰을 버렸다고 하면 410으로 알려
 *   Mac이 그 대상을 지우게 한다.
 * 변경 이유 - 앱이 꺼져 있어도 "입력 필요 / 작업 종료" 알림을 받게 하라는 요구.
 * 영향 범위 - 이 Worker의 두 엔드포인트뿐. 비밀값(FCM_SERVICE_ACCOUNT, HANDLE_KEY)은
 *   wrangler secret으로만 넣고, 토큰·handle·내용은 로그에 남기지 않는다.
 */

/** Bindings from workers/push/wrangler.jsonc plus the two secrets. */
export interface PushEnv {
  /** Service-account JSON (client_email, private_key, project_id). */
  FCM_SERVICE_ACCOUNT: string;
  /** 32 random bytes, base64: seals FCM tokens into handles. */
  HANDLE_KEY: string;
  REGISTER_LIMITER: RateLimit;
  SEND_LIMITER: RateLimit;
}

export interface PushDeps {
  fetch: (url: string, init: RequestInit) => Promise<Response>;
  now: () => number;
}

const MAX_BODY_BYTES = 8 * 1024;
const MAX_TOKEN_LENGTH = 4096;
const MAX_CIPHERTEXT_LENGTH = 3000;
const MESSAGE_TTL = "3600s";
const FCM_SCOPE = "https://www.googleapis.com/auth/firebase.messaging";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

const TOKEN_PATTERN = /^[A-Za-z0-9:_\-.]+$/;
const BASE64_PATTERN = /^[A-Za-z0-9+/=_-]+$/;
const COLLAPSE_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

// ---------------------------------------------------------------- encoding

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64Decode(text: string): Uint8Array<ArrayBuffer> {
  const normal = text.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normal + "=".repeat((4 - (normal.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

// ---------------------------------------------------------------- handles

async function handleKey(env: PushEnv): Promise<CryptoKey> {
  const raw = base64Decode(env.HANDLE_KEY);
  if (raw.length !== 32) throw new Error("HANDLE_KEY must be 32 bytes");
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);
}

/** FCM token → opaque handle (iv || ciphertext, base64url). */
export async function sealToken(env: PushEnv, token: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      await handleKey(env),
      new TextEncoder().encode(token),
    ),
  );
  const out = new Uint8Array(iv.length + sealed.length);
  out.set(iv);
  out.set(sealed, iv.length);
  return base64UrlEncode(out);
}

/** Handle → FCM token, or null when it was not issued with this key. */
export async function openHandle(
  env: PushEnv,
  handle: string,
): Promise<string | null> {
  try {
    const bytes = base64Decode(handle);
    if (bytes.length <= 12 + 16) return null;
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: bytes.slice(0, 12) },
      await handleKey(env),
      bytes.slice(12),
    );
    return new TextDecoder().decode(plain);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------- Google auth

interface ServiceAccount {
  client_email: string;
  private_key: string;
  project_id: string;
}

function serviceAccount(env: PushEnv): ServiceAccount {
  const parsed: unknown = JSON.parse(env.FCM_SERVICE_ACCOUNT);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    typeof (parsed as Record<string, unknown>).client_email !== "string" ||
    typeof (parsed as Record<string, unknown>).private_key !== "string" ||
    typeof (parsed as Record<string, unknown>).project_id !== "string"
  ) {
    throw new Error("FCM_SERVICE_ACCOUNT is not a service-account key");
  }
  return parsed as ServiceAccount;
}

async function signingKey(pem: string): Promise<CryptoKey> {
  const body = pem
    .replace(/-----(BEGIN|END) PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  return crypto.subtle.importKey(
    "pkcs8",
    base64Decode(body),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
}

/** An OAuth access token for FCM, shared across requests of this isolate until it nears expiry. */
let cachedAccess: { token: string; expiresAt: number; account: string } | null =
  null;

async function accessToken(
  env: PushEnv,
  deps: PushDeps,
): Promise<{ token: string; projectId: string }> {
  const account = serviceAccount(env);
  const now = deps.now();
  if (
    cachedAccess &&
    cachedAccess.account === account.client_email &&
    cachedAccess.expiresAt - 60_000 > now
  ) {
    return { token: cachedAccess.token, projectId: account.project_id };
  }
  const issuedAt = Math.floor(now / 1000);
  const encoder = new TextEncoder();
  const header = base64UrlEncode(
    encoder.encode(JSON.stringify({ alg: "RS256", typ: "JWT" })),
  );
  const claims = base64UrlEncode(
    encoder.encode(
      JSON.stringify({
        iss: account.client_email,
        scope: FCM_SCOPE,
        aud: TOKEN_URL,
        iat: issuedAt,
        exp: issuedAt + 3600,
      }),
    ),
  );
  const signature = new Uint8Array(
    await crypto.subtle.sign(
      "RSASSA-PKCS1-v1_5",
      await signingKey(account.private_key),
      encoder.encode(`${header}.${claims}`),
    ),
  );
  const response = await deps.fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claims}.${base64UrlEncode(signature)}`,
    }),
  });
  if (!response.ok)
    throw new Error(`token endpoint answered ${response.status}`);
  const data = (await response.json()) as {
    access_token?: unknown;
    expires_in?: unknown;
  };
  if (typeof data.access_token !== "string")
    throw new Error("token endpoint gave no access_token");
  const lifetime = typeof data.expires_in === "number" ? data.expires_in : 3600;
  cachedAccess = {
    token: data.access_token,
    expiresAt: now + lifetime * 1000,
    account: account.client_email,
  };
  return { token: data.access_token, projectId: account.project_id };
}

/** Test seam: forget the cached access token. */
export function resetAccessCache(): void {
  cachedAccess = null;
}

// ---------------------------------------------------------------- http

function json(
  status: number,
  body: Record<string, unknown>,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      ...headers,
    },
  });
}

async function readJson(
  request: Request,
): Promise<Record<string, unknown> | null> {
  const length = Number(request.headers.get("content-length") ?? "");
  if (!Number.isFinite(length) || length <= 0 || length > MAX_BODY_BYTES)
    return null;
  try {
    const parsed: unknown = JSON.parse(await request.text());
    return typeof parsed === "object" &&
      parsed !== null &&
      !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

async function limitKey(text: string): Promise<string> {
  const digest = new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)),
  );
  return base64UrlEncode(digest.slice(0, 12));
}

function log(
  event: string,
  fields: Record<string, string | number> = {},
): void {
  console.log(JSON.stringify({ event, ...fields }));
}

async function register(request: Request, env: PushEnv): Promise<Response> {
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (!(await env.REGISTER_LIMITER.limit({ key: ip })).success)
    return json(429, { error: "rate_limited" });
  const body = await readJson(request);
  const token = body?.token;
  if (
    typeof token !== "string" ||
    token.length > MAX_TOKEN_LENGTH ||
    !TOKEN_PATTERN.test(token)
  ) {
    return json(400, { error: "invalid_token" });
  }
  return json(200, { handle: await sealToken(env, token) });
}

async function send(
  request: Request,
  env: PushEnv,
  deps: PushDeps,
): Promise<Response> {
  const body = await readJson(request);
  const handle = body?.handle;
  const ciphertext = body?.c;
  const nonce = body?.n;
  const collapse = body?.collapse;
  const priority = body?.priority;
  if (
    typeof handle !== "string" ||
    typeof ciphertext !== "string" ||
    typeof nonce !== "string" ||
    ciphertext.length > MAX_CIPHERTEXT_LENGTH ||
    nonce.length > 32 ||
    !BASE64_PATTERN.test(ciphertext) ||
    !BASE64_PATTERN.test(nonce) ||
    (collapse !== undefined &&
      (typeof collapse !== "string" || !COLLAPSE_PATTERN.test(collapse))) ||
    (priority !== undefined && priority !== "normal" && priority !== "high")
  ) {
    return json(400, { error: "invalid_request" });
  }
  if (
    !(await env.SEND_LIMITER.limit({ key: await limitKey(handle) })).success
  ) {
    return json(429, { error: "rate_limited" });
  }
  const token = await openHandle(env, handle);
  if (token === null) return json(400, { error: "invalid_handle" });

  const { token: access, projectId } = await accessToken(env, deps);
  const android: Record<string, unknown> = {
    // "normal" is for messages that show nothing (clearing an alert already seen): FCM lowers the
    // priority of apps whose high-priority messages do not end in a visible notification.
    priority: priority === "normal" ? "NORMAL" : "HIGH",
    ttl: MESSAGE_TTL,
  };
  if (typeof collapse === "string") android.collapse_key = collapse;
  const upstream = await deps.fetch(
    `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`,
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${access}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        message: { token, data: { v: "1", c: ciphertext, n: nonce }, android },
      }),
    },
  );
  if (upstream.ok) return json(200, { ok: true });

  const detail = (await upstream.json().catch(() => ({}))) as {
    error?: { status?: string };
  };
  const status = detail.error?.status ?? "";
  log("fcm_rejected", { status: upstream.status, reason: status });
  // The phone uninstalled the app or the token rotated: the Mac should forget this handle.
  if (
    upstream.status === 404 ||
    status === "NOT_FOUND" ||
    status === "UNREGISTERED" ||
    upstream.status === 400
  ) {
    return json(410, { error: "unregistered" });
  }
  if (upstream.status === 401 || upstream.status === 403) {
    resetAccessCache();
    return json(502, { error: "upstream_auth" });
  }
  return json(503, { error: "upstream_unavailable" }, { "retry-after": "30" });
}

export async function handlePush(
  request: Request,
  env: PushEnv,
  deps: PushDeps,
): Promise<Response> {
  const { pathname } = new URL(request.url);
  try {
    if (request.method === "POST" && pathname === "/push/v1/register")
      return await register(request, env);
    if (request.method === "POST" && pathname === "/push/v1/send")
      return await send(request, env, deps);
    return json(404, { error: "not_found" });
  } catch (error) {
    log("push_error", {
      path: pathname,
      message: error instanceof Error ? error.message : "unknown",
    });
    return json(500, { error: "internal" });
  }
}

export default {
  fetch(request: Request, env: PushEnv): Promise<Response> {
    return handlePush(request, env, {
      fetch: (input, init) => fetch(input, init),
      now: () => Date.now(),
    });
  },
} satisfies ExportedHandler<PushEnv>;
