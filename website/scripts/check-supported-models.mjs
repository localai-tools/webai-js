import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { chromium } from "playwright";

const origin = new URL(process.argv[2] || "http://127.0.0.1:3000").origin;
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browser = await chromium.launch({ executablePath: existsSync(chrome) ? chrome : undefined });
try {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"], reducedMotion: "reduce", serviceWorkers: "block",
  });
  const problems = [];
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return route.continue();
    problems.push(url.origin);
    return route.abort();
  });

  const catalog = await (await context.request.get(origin + "/sdk-workers/supported-models.json")).json();
  const pairs = catalog.flatMap(model => model.pairs);
  const referenceFor = (id, precision, device) => catalog.find(model => model.id === id)
    .pairs.find(pair => pair.precision === precision && pair.device === device).reference;
  const whisper = referenceFor("whisper-tiny", "q4", "wasm");
  const qwen = referenceFor("qwen3.5-0.8b", "q4f16", "webgpu");
  assert.match(whisper.description, /× real time$/);
  assert.match(qwen.description, /tokens\/s$/);
  assert.match(referenceFor("all-minilm-l6-v2", "q8", "wasm").description, /s inference$/);
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on("pageerror", error => problems.push(error.message));
  page.on("response", response => { if (response.status() >= 400) problems.push(response.url()); });
  const button = name => page.getByRole("button", { name, exact: true });
  const select = (name, value) => page.getByLabel(name, { exact: true }).selectOption(value);
  const results = page.getByRole("status");
  const search = page.getByRole("searchbox");
  const download = async () => {
    const [file] = await Promise.all([page.waitForEvent("download"), button("Export CSV").click()]);
    return readFileSync(await file.path(), "utf8").split("\r\n");
  };

  await page.goto(origin, { waitUntil: "networkidle" });
  const preview = await page.locator('#models td[data-label="Reference speed"]').allTextContents();
  for (const reference of [whisper, qwen]) {
    assert.ok(preview.includes(reference.label + reference.description));
  }
  await page.locator("#models").getByRole("link", { name: /View all/ }).click();
  await page.waitForURL(origin + "/supported-models");
  await search.waitFor();
  const exported = await download();
  assert.equal(exported.length, pairs.length + 1);
  assert.match(exported[0], /"SDK acceleration"/);
  assert.match(exported[0], /"Reference speed grade","Reference benchmark speed"/);
  const missing = pairs.filter(pair => !pair.reference).length;
  assert.equal(exported.filter(line => line.includes(',"Not measured","",')).length, missing);
  for (const reference of [whisper, qwen]) {
    assert.ok(exported.some(line => line.includes(`,"${reference.label}","${reference.description}",`)));
  }
  for (const [mode, label] of [["supported", "Free"], ["runtime", "Check at runtime"], ["unsupported", "Unavailable"]]) {
    const total = pairs.filter(pair => pair.acceleration === mode).length;
    assert.equal(exported.filter(line => line.includes(`,"${label}",`)).length, total);
  }
  await button("Next page").click();
  assert.match(await results.innerText(), /^26–/);
  await button("Previous page").click();
  const speeds = page.locator('td[data-label="Reference speed"]');
  for (const grade of ["Very fast", "Very slow"]) {
    await button("Reference speed").click();
    assert.equal(await speeds.first().locator("strong").innerText(), grade);
    const sorted = await download();
    if (missing) assert.ok(sorted.slice(-missing).every(row => row.includes(',"Not measured","",')));
  }
  if (missing) {
    await search.fill("not measured");
    assert.equal((await download()).length, missing + 1);
    assert.equal(await speeds.first().innerText(), "Not measured");
    await button("Clear filters").click();
  }
  await button("Download").click();
  assert.equal(await page.locator('th[aria-sort="ascending"]').innerText(), "Download");
  await button("Download").click();
  assert.equal(await page.locator('th[aria-sort="descending"]').innerText(), "Download");
  await search.fill("openai whisper-tiny");
  await select("Device", "wasm");
  await select("Precision", "q4");
  await select("Task", "Speech to text (ASR)");
  await select("License", "Apache-2.0");
  const csv = await download();
  assert.ok(csv.length > 1 && csv.slice(1).every(row => row.includes('"q4","wasm"')));
  const setup = button("Setup for whisper-tiny q4 wasm");
  assert.ok(await page.getByRole("row").filter({ has: setup }).getByText(whisper.description, { exact: true }).isVisible());
  await setup.click();
  await button("Copy worker command").click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "npx webai-workers whisper-tiny");
  await button("Copy initialization code").click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /precision: "q4", device: "wasm"/);
  const toggle = page.getByRole("checkbox", { name: "Include free acceleration in code" });
  assert.equal(await toggle.isChecked(), false);
  await toggle.check();
  const copyInit = async () => {
    await button("Copy initialization code").click();
    return page.evaluate(() => navigator.clipboard.readText());
  };
  assert.match(await copyInit(), /acceleration: true/);
  await toggle.uncheck();
  assert.doesNotMatch(await copyInit(), /acceleration/);
  await select("Acceleration", "supported");
  assert.ok((await download()).slice(1).every(row => row.includes(',"Free",')));
  await search.fill("no-such-worker");
  assert.ok(await button("Export CSV").isDisabled());
  await button("Clear search and filters").click();
  assert.equal(await search.inputValue(), "");
  const conditional = catalog.find(model => model.pairs.some(pair => pair.acceleration === "runtime"));
  if (conditional) {
    await select("Acceleration", "runtime");
    const rows = await download();
    assert.equal(rows.length, pairs.filter(pair => pair.acceleration === "runtime").length + 1);
    assert.ok(rows.slice(1).every(row => row.includes(',"Check at runtime",')));
    await search.fill(conditional.id);
    await page.getByRole("button", { name: /^Setup for / }).first().click();
    assert.equal(await toggle.isChecked(), false);
    await toggle.check();
    const code = await copyInit();
    assert.match(code, /ai\.supportAcceleration/);
    assert.match(code, /accelerationPairs/);
    assert.match(code, /p\.precision === config\.precision/);
    assert.match(code, /p\.device === config\.device/);
    await button("Clear filters").click();
  }
  if (catalog.some(model => model.license === "NOASSERTION")) {
    await select("License", "NOASSERTION");
    assert.ok(await page.getByRole("link", { name: "Check terms" }).first().isVisible());
    await button("Clear filters").click();
  }
  const widths = [320, 390, 768, 1024, 1280, 1440, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 });
    const aligned = await page.evaluate(() => {
      const bounds = selector => document.querySelector(selector).getBoundingClientRect();
      const table = bounds('[aria-label="Supported model configurations"]');
      const logo = bounds("header a");
      const action = bounds("header a[rel]");
      return Math.abs(logo.left - table.left) < 1 &&
        (window.innerWidth < 768 || Math.abs(action.right - table.right) < 1);
    });
    assert.ok(aligned, "Navigation and catalog edges differ at " + width);
    if (width < 760) await button("Filters").click();
    await select("Device", "webgpu");
    await search.fill("qwen3.5-0.8b");
    if (width < 920) {
      await select("Sort by", "reference");
      await button("Reverse sort order").click();
    }
    assert.ok((await speeds.allInnerTexts()).some(text => text.includes(qwen.description)));
    await button("Setup for qwen3.5-0.8b q4f16 webgpu").click();
    assert.equal(await page.locator('a[href*="variant=qwen3.5-0.8b"]').first().getAttribute("href"),
      "https://localai.tools" + catalog.find(m => m.id === "qwen3.5-0.8b").href);
    assert.ok(await page.evaluate(() => document.body.scrollWidth <= window.innerWidth), "Page overflow at " + width);
    await button("Clear filters").click();
    if (width < 760) await button("Filters").click();
  }
  assert.deepEqual(problems, []);
  console.log(`Verified ${catalog.length} models, ${pairs.length - missing} reference speeds, ${pairs.length} CSV rows, search, filters, setup, pagination and navigation alignment at ${widths.length} viewport sizes.`);
} finally {
  await browser.close();
}
