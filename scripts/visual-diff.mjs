import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const ARTIFACT_DIR = path.join(ROOT, "artifacts", "visual-diff");
const APP_PORT = 3005;
const LEGACY_PORT = 3211;

process.env.PLAYWRIGHT_BROWSERS_PATH ??= path.join(ROOT, ".playwright-browsers");

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 1200, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { name: "tablet", width: 1024, height: 1366, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { name: "mobile", width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
];

const SCREENS = [
  { name: "top", selector: null, mode: "viewport" },
  { name: "calculator", selector: ".calculator-card", mode: "element" },
  { name: "articles", selector: "#articles", mode: "element" },
  { name: "footer", selector: "footer", mode: "element" },
];

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function startNextServer() {
  const child = spawn("npm", ["run", "start", "--", "--hostname", "127.0.0.1", "--port", String(APP_PORT)], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: String(APP_PORT),
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let logs = "";
  child.stdout.on("data", (chunk) => {
    logs += chunk.toString();
  });
  child.stderr.on("data", (chunk) => {
    logs += chunk.toString();
  });

  return {
    child,
    getLogs: () => logs,
  };
}

async function startLegacyServer() {
  const server = createServer(async (request, response) => {
    try {
      const url = new URL(request.url ?? "/", `http://127.0.0.1:${LEGACY_PORT}`);
      let requestedPath = url.pathname;

      if (requestedPath === "/") {
        requestedPath = "/index.html";
      } else if (requestedPath === "/styles.css") {
        requestedPath = "/style.css";
      }

      const filePath = path.resolve(DATA_DIR, `.${requestedPath}`);
      if (!filePath.startsWith(DATA_DIR)) {
        response.writeHead(403);
        response.end("Forbidden");
        return;
      }

      const file = await fs.readFile(filePath);
      const contentType = MIME_TYPES[path.extname(filePath)] ?? "application/octet-stream";
      response.writeHead(200, { "Content-Type": contentType });
      response.end(file);
    } catch {
      response.writeHead(404);
      response.end("Not found");
    }
  });

  await new Promise((resolve) => server.listen(LEGACY_PORT, "127.0.0.1", resolve));
  return server;
}

async function waitForUrl(url, timeoutMs = 30_000) {
  const start = Date.now();

  while (Date.now() - start < timeoutMs) {
    try {
      const response = await fetch(url);
      if (response.ok || response.status < 500) {
        return;
      }
    } catch {
      // Server not ready yet.
    }

    await wait(500);
  }

  throw new Error(`Timed out waiting for ${url}`);
}

async function preparePage(page, url, selector) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: `
      html { scroll-behavior: auto !important; }
      * { caret-color: transparent !important; }
    `,
  });

  if (selector) {
    await page.evaluate((target) => {
      document.querySelector(target)?.scrollIntoView({ behavior: "instant", block: "start" });
    }, selector);
    await page.waitForTimeout(250);
  } else {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
  }
}

async function captureScreen(page, screen, targetPath) {
  if (screen.mode === "element" && screen.selector) {
    await page.evaluate(() => {
      const header = document.querySelector(".header");
      if (header instanceof HTMLElement) {
        header.dataset.visualDiffVisibility = header.style.visibility;
        header.style.visibility = "hidden";
      }
    });
    await page.locator(screen.selector).screenshot({ path: targetPath, animations: "disabled" });
    await page.evaluate(() => {
      const header = document.querySelector(".header");
      if (header instanceof HTMLElement) {
        header.style.visibility = header.dataset.visualDiffVisibility ?? "";
        delete header.dataset.visualDiffVisibility;
      }
    });
    return;
  }

  await page.screenshot({ path: targetPath, animations: "disabled" });
}

function identifySize(filePath) {
  const result = spawnSync("magick", ["identify", "-format", "%w %h", filePath], {
    encoding: "utf8",
  });

  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `Failed to inspect ${filePath}`);
  }

  const [width, height] = result.stdout.trim().split(/\s+/).map(Number);
  return { width, height };
}

function normalizeImage(sourcePath, targetPath, width, height) {
  const result = spawnSync(
    "magick",
    [sourcePath, "-background", "white", "-gravity", "northwest", "-extent", `${width}x${height}`, targetPath],
    {
      encoding: "utf8",
    },
  );

  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `Failed to normalize ${sourcePath}`);
  }
}

function compareImages(actualPath, expectedPath, diffPath) {
  const result = spawnSync("compare", ["-metric", "AE", actualPath, expectedPath, diffPath], {
    encoding: "utf8",
  });

  if (result.status !== 0 && result.status !== 1) {
    throw new Error(result.stderr || result.stdout || `Failed comparing ${actualPath} and ${expectedPath}`);
  }

  const output = (result.stderr || result.stdout).trim();
  const pixelCount = output.match(/\((\d+(?:\.\d+)?)\)$/);
  return Number.parseFloat(pixelCount?.[1] ?? output);
}

async function ensureEmptyDir(dirPath) {
  await fs.rm(dirPath, { recursive: true, force: true });
  await fs.mkdir(dirPath, { recursive: true });
}

async function main() {
  await ensureEmptyDir(ARTIFACT_DIR);

  const { chromium } = await import("@playwright/test");
  const nextServer = startNextServer();
  const legacyServer = await startLegacyServer();
  let browser;

  try {
    await waitForUrl(`http://127.0.0.1:${APP_PORT}`);
    await waitForUrl(`http://127.0.0.1:${LEGACY_PORT}`);

    browser = await chromium.launch({ headless: true });
    const results = [];

    for (const viewport of VIEWPORTS) {
      const viewportDir = path.join(ARTIFACT_DIR, viewport.name);
      await fs.mkdir(viewportDir, { recursive: true });

      const appContext = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: viewport.deviceScaleFactor,
        isMobile: viewport.isMobile,
        hasTouch: viewport.hasTouch,
      });
      const legacyContext = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: viewport.deviceScaleFactor,
        isMobile: viewport.isMobile,
        hasTouch: viewport.hasTouch,
      });

      const appPage = await appContext.newPage();
      const legacyPage = await legacyContext.newPage();

      for (const screen of SCREENS) {
        const rawActualPath = path.join(viewportDir, `${screen.name}.app.raw.png`);
        const rawExpectedPath = path.join(viewportDir, `${screen.name}.legacy.raw.png`);
        const actualPath = path.join(viewportDir, `${screen.name}.app.png`);
        const expectedPath = path.join(viewportDir, `${screen.name}.legacy.png`);
        const diffPath = path.join(viewportDir, `${screen.name}.diff.png`);

        await preparePage(appPage, `http://127.0.0.1:${APP_PORT}`, screen.selector);
        await preparePage(legacyPage, `http://127.0.0.1:${LEGACY_PORT}`, screen.selector);

        await captureScreen(appPage, screen, rawActualPath);
        await captureScreen(legacyPage, screen, rawExpectedPath);

        const actualSize = identifySize(rawActualPath);
        const expectedSize = identifySize(rawExpectedPath);
        const targetWidth = Math.max(actualSize.width, expectedSize.width);
        const targetHeight = Math.max(actualSize.height, expectedSize.height);

        normalizeImage(rawActualPath, actualPath, targetWidth, targetHeight);
        normalizeImage(rawExpectedPath, expectedPath, targetWidth, targetHeight);

        await fs.rm(rawActualPath, { force: true });
        await fs.rm(rawExpectedPath, { force: true });

        const { width, height } = identifySize(actualPath);
        const changedPixels = compareImages(actualPath, expectedPath, diffPath);
        const totalPixels = width * height;

        results.push({
          viewport: viewport.name,
          screen: screen.name,
          changedPixels,
          totalPixels,
          diffRatio: totalPixels === 0 ? 0 : changedPixels / totalPixels,
        });
      }

      await appContext.close();
      await legacyContext.close();
    }

    const reportPath = path.join(ARTIFACT_DIR, "report.json");
    await fs.writeFile(reportPath, JSON.stringify(results, null, 2));

    console.log("Visual diff completed.");
    console.log(`Artifacts: ${ARTIFACT_DIR}`);
    for (const item of results) {
      console.log(
        `${item.viewport.padEnd(7)} ${item.screen.padEnd(10)} ${String(item.changedPixels).padStart(8)} px changed (${(item.diffRatio * 100).toFixed(2)}%)`,
      );
    }
  } finally {
    if (browser) {
      await browser.close();
    }

    await new Promise((resolve) => legacyServer.close(resolve));

    nextServer.child.kill("SIGTERM");
    await wait(500);
    if (!nextServer.child.killed) {
      nextServer.child.kill("SIGKILL");
    }

    if (nextServer.child.exitCode && nextServer.child.exitCode !== 0) {
      throw new Error(nextServer.getLogs());
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
