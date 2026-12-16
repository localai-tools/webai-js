// Smoke-test the production preview with Chrome or Playwright Chromium.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "playwright";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3000").origin;
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const release = JSON.parse(readFileSync(new URL("../lib/sdk-release.json", import.meta.url)));
const browser = await chromium.launch({ executablePath: existsSync(chrome) ? chrome : undefined });
try {
  const context = await browser.newContext({ reducedMotion: "reduce", serviceWorkers: "block" });
  const errors = [];
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    errors.push("External request on landing page: " + url.origin);
    return route.abort();
  });
  const page = await context.newPage();
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (!response.ok() && response.status() >= 400) errors.push(response.url());
  });
  await page.goto(origin, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const catalog = await (await context.request.get(origin + "/sdk-workers/workers.json")).json();
  const archives = [release.source, release.tarball];
  const downloads = archives.every(file => existsSync("public/sdk-downloads/" + file.name));
  for (const file of archives) {
    const link = page.locator(`a[download][href="/sdk-downloads/${file.name}"]`);
    assert.equal(await link.count(), downloads ? 1 : 0, file.name);
    if (downloads) {
      const response = await context.request.get(origin + await link.getAttribute("href"));
      assert.equal(createHash("sha256").update(await response.body()).digest("hex"), file.sha256);
    }
  }

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    if (width < 768) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await page.getByRole("link", { name: "Quick start", exact: true }).click();
      await page.waitForURL(origin + "/#quick-start");
      assert.ok(await page.getByRole("button", { name: "Open navigation" }).isVisible());
    }
    const header = await page.locator("header a:visible").evaluateAll(links => links.map(link => {
      const box = link.getBoundingClientRect();
      return [box.x, box.right];
    }));
    assert.ok(header.every(([x, right], i) => x >= (header[i - 1]?.[1] ?? 0) && right <= width),
      `Header overlap at ${width}px`);
    for (const [label, id] of [
      ["Embeddings", "all-minilm-l6-v2"], ["Speech to text", "whisper-tiny"], ["Chat", "qwen3.5-0.8b"],
    ]) {
      await page.getByRole("button", { name: label, exact: true }).click();
      const code = await page.locator("#examples pre").textContent();
      assert.ok(code.includes("@localai-tools/webai-js") && code.includes(id) && code.includes("ai.terminate()"));
      const setup = await page.locator("#quick-start").textContent();
      assert.ok(setup.includes("npx webai-workers --license " + id) && setup.includes("npx webai-workers " + id));
      assert.equal(await page.locator('#license a[href^="https"]').getAttribute("href"), catalog[id].licenseUrl);
      assert.ok(await page.evaluate(() => [document.body, ...document.querySelectorAll("#examples, #examples [role=region], #quick-start")]
        .every(item => item.scrollWidth <= item.clientWidth)), `Content overflow at ${width}px: ${label}`);
    }
  }
  assert.deepEqual(errors, []);
  console.log("Landing page passed for 3 examples and 5 screen sizes, with no third-party requests.");
} finally {
  await browser.close();
}
