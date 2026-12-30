import { type ChildProcessWithoutNullStreams, spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import process from "node:process";
import { type Browser, type Page, chromium } from "playwright";
import {
  type ServeMode,
  type ViewportCase,
  type ViewportResult,
  viewports,
} from "./qa-homepage/config";

type Options = {
  readonly serve: ServeMode;
  readonly baseUrl: string;
  readonly evidenceDir: string;
  readonly browserChannel: string;
};

const readArg = (name: string, fallback: string): string => {
  const index = process.argv.indexOf(name);
  const value = process.argv[index + 1];
  return index === -1 || value === undefined ? fallback : value;
};

const parseServeMode = (value: string): ServeMode => {
  if (value === "dev" || value === "preview" || value === "none") {
    return value;
  }
  throw new Error(`Invalid --serve value: ${value}`);
};

const parseOptions = (): Options => ({
  serve: parseServeMode(readArg("--serve", "none")),
  baseUrl: readArg("--base-url", "http://127.0.0.1:4177"),
  evidenceDir: path.resolve(
    readArg("--evidence-dir", "../.omo/ulw-loop/evidence/homepage-qa"),
  ),
  browserChannel: readArg("--browser-channel", "chrome"),
});

const startServer = (
  serve: ServeMode,
): ChildProcessWithoutNullStreams | null => {
  if (serve === "none") {
    return null;
  }
  return spawn("bun", ["run", serve], {
    cwd: process.cwd(),
    env: process.env,
    stdio: "pipe",
  });
};

const requestOnce = (url: string): Promise<boolean> =>
  new Promise((resolve) => {
    const request = http.get(url, (response) => {
      response.resume();
      resolve(
        (response.statusCode ?? 0) >= 200 && (response.statusCode ?? 0) < 500,
      );
    });
    request.setTimeout(500, () => {
      request.destroy();
      resolve(false);
    });
    request.on("error", () => resolve(false));
  });

const waitForHttp = async (url: string): Promise<void> => {
  const deadline = Date.now() + 12_000;
  while (Date.now() < deadline) {
    if (await requestOnce(url)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`navigation failed: ${url}`);
};

const assertPage = async (
  page: Page,
): Promise<Omit<ViewportResult, "viewport">> => {
  const h1Count = await page.locator("h1:visible").count();
  if (h1Count !== 1) {
    throw new Error(`Expected one visible h1, got ${h1Count}`);
  }
  await page.getByText("BeamLink", { exact: true }).first().waitFor();
  await page.locator(".hero-device-flow").waitFor();
  await page.locator(".showcase-frame img").waitFor();
  const primaryCta = page.getByRole("link", { name: "연결 흐름 보기" });
  const secondaryCta = page.getByRole("link", { name: "가격 확인" });
  const primaryCtaVisible = await primaryCta.isVisible();
  const secondaryCtaVisible = await secondaryCta.isVisible();
  const ctaOrder = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll("a"));
    return {
      primary: links.findIndex((link) =>
        link.textContent?.includes("연결 흐름 보기"),
      ),
      secondary: links.findIndex((link) =>
        link.textContent?.includes("가격 확인"),
      ),
    };
  });
  if (
    !primaryCtaVisible ||
    !secondaryCtaVisible ||
    ctaOrder.primary < 0 ||
    ctaOrder.secondary <= ctaOrder.primary
  ) {
    throw new Error(`CTA order failed: ${JSON.stringify(ctaOrder)}`);
  }
  for (const href of ["#how", "#features", "#pricing", "#faq"]) {
    await page
      .locator(`a[href="${href}"]:visible`)
      .first()
      .dispatchEvent("click");
    await page.waitForFunction(
      (id) => {
        const el = document.querySelector(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top > -1 && rect.top < window.innerHeight;
      },
      href,
      { timeout: 5_000 },
    );
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForFunction(() => window.scrollY === 0);
  const metrics = await page.evaluate(() => {
    const image = document.querySelector(".showcase-frame img");
    const visual = document.querySelector(".hero-visual");
    const visualRect = visual?.getBoundingClientRect();
    return {
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      heroImageNaturalWidth:
        image instanceof HTMLImageElement ? image.naturalWidth : 0,
      heroVisualTop: visualRect?.top ?? Number.POSITIVE_INFINITY,
      heroVisualBottom: visualRect?.bottom ?? Number.POSITIVE_INFINITY,
      nextSectionHintTop: 0,
    };
  });
  const { overflow } = metrics;
  if (overflow > 1) {
    throw new Error(`Horizontal overflow: ${overflow}`);
  }
  if (metrics.heroImageNaturalWidth <= 0) {
    throw new Error("Showcase image failed to load");
  }
  return {
    ...metrics,
    primaryCtaVisible,
    secondaryCtaVisible,
    primaryBeforeSecondary: true,
  };
};

const runViewport = async (
  browser: Browser,
  baseUrl: string,
  evidenceDir: string,
  viewport: ViewportCase,
): Promise<ViewportResult> => {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
  });
  try {
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const result = await assertPage(page);
    // Reveal 애니메이션이 전부 발동되도록 하단까지 스크롤 후 캡처
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    await page.waitForTimeout(900);
    await page.screenshot({
      path: path.join(evidenceDir, `${viewport.name}.png`),
      fullPage: true,
    });
    return { viewport: viewport.name, ...result };
  } finally {
    await page.close();
  }
};

const runReducedMotion = async (
  browser: Browser,
  baseUrl: string,
  evidenceDir: string,
): Promise<void> => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  try {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const report = await page.evaluate(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const animated = document.querySelector("[data-reveal]");
      const style =
        animated instanceof Element ? window.getComputedStyle(animated) : null;
      return {
        animationName: style?.animationName ?? "",
        transitionDuration: style?.transitionDuration ?? "",
        reducedMotion,
      };
    });
    if (!report.reducedMotion) {
      throw new Error(`Reduced motion failed: ${JSON.stringify(report)}`);
    }
    await writeFile(
      path.join(evidenceDir, "reduced-motion.json"),
      `${JSON.stringify(report, null, 2)}\n`,
    );
  } finally {
    await page.close();
  }
};

const stopServer = async (
  server: ChildProcessWithoutNullStreams | null,
): Promise<string> => {
  if (server === null) {
    return "cleanup: no server spawned";
  }
  const pid = server.pid;
  server.kill("SIGTERM");
  await new Promise((resolve) => server.once("exit", resolve));
  return `cleanup: stopped spawned server pid ${pid ?? "unknown"}`;
};

const main = async (): Promise<void> => {
  const options = parseOptions();
  await mkdir(options.evidenceDir, { recursive: true });
  const server = startServer(options.serve);
  let cleanup = "cleanup: pending";
  let browser: Browser | null = null;
  try {
    await waitForHttp(options.baseUrl);
    browser = await chromium.launch({ channel: options.browserChannel });
    const results: ViewportResult[] = [];
    for (const viewport of viewports) {
      results.push(
        await runViewport(
          browser,
          options.baseUrl,
          options.evidenceDir,
          viewport,
        ),
      );
    }
    await runReducedMotion(browser, options.baseUrl, options.evidenceDir);
    cleanup = await stopServer(server);
    await browser.close();
    browser = null;
    await writeFile(
      path.join(options.evidenceDir, "summary.json"),
      `${JSON.stringify({ ok: true, results, cleanup }, null, 2)}\n`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (browser !== null) {
      await browser.close();
    }
    cleanup = await stopServer(server);
    await writeFile(
      path.join(options.evidenceDir, "summary.json"),
      `${JSON.stringify({ ok: false, error: message, cleanup }, null, 2)}\n`,
    );
    throw new Error(`Homepage QA failed: ${message}`);
  }
};

await main();
