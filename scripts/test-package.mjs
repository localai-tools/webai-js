import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

function npm(cwd, ...args) {
  const cli = process.env.npm_execpath;
  const windows = process.platform === "win32";
  return execFileSync(cli ? process.execPath : windows ? "npm.cmd" : "npm",
    [...(cli ? [cli] : []), ...args, "--offline", "--ignore-scripts", "--no-audit", "--no-fund"],
    { cwd, encoding: "utf8", shell: !cli && windows, maxBuffer: 16 * 1024 * 1024 });
}

function filesUnder(dir) {
  return fs.readdirSync(dir, { recursive: true })
    .filter(name => fs.statSync(path.join(dir, name)).isFile())
    .map(name => name.split(path.sep).join("/")).sort();
}

test("pack, install and deploy selected workers offline", t => {
  const app = fs.mkdtempSync(path.join(os.tmpdir(), "webai-consumer-"));
  t.after(() => fs.rmSync(app, { recursive: true, force: true }));
  const catalog = JSON.parse(fs.readFileSync("prebuilt/workers.json", "utf8"));
  const modules = new Set();
  for (const [id, model] of Object.entries(catalog)) {
    assert(model.files.includes(id + ".worker.js"), id);
    for (const file of model.files) {
      assert.match(file, /^(?:[\w.-]+\.worker\.js|runtime\/[\w./-]+\.m?js)$/);
      assert(!file.split("/").includes(".."), file);
      modules.add(file);
    }
  }
  const [pack] = JSON.parse(npm(".", "pack", "--json", "--pack-destination", app));
  assert.deepEqual(pack.files.map(f => f.path).sort(), [
    "package.json", "LICENSE", "README.md", "THIRD_PARTY_NOTICES.md", "scripts/webai-workers.mjs",
    "dist/index.js", "dist/index.mjs", "dist/index.d.ts", "dist/index.d.mts", "dist/workers.json",
    ...Array.from(modules, file => "dist/workers/" + file),
  ].sort());

  fs.writeFileSync(path.join(app, "package.json"), '{"private":true}');
  npm(app, "install", "./" + pack.filename);
  const root = path.join(app, "node_modules/@localai-tools/webai-js");
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, "dist/workers.json"))), catalog);
  for (const file of modules) {
    const bytes = fs.readFileSync(path.join(root, "dist/workers", file));
    assert(bytes.equals(fs.readFileSync(path.join("prebuilt/workers", file))), file);
    assert.doesNotMatch(bytes.toString(), /sourceMappingURL\s*=/, file);
  }
  execFileSync(process.execPath, ["--input-type=module", "-e", `
    import assert from "node:assert/strict";
    import { createRequire } from "node:module";
    import WebAI, { WebAI as named } from "@localai-tools/webai-js";
    const require = createRequire(import.meta.url);
    assert.equal(WebAI, named);
    assert.equal(typeof WebAI.create, "function");
    assert.equal(typeof require("@localai-tools/webai-js").WebAI.create, "function");
    assert(require("@localai-tools/webai-js/workers.json")["all-minilm-l6-v2"]);
    require.resolve("@localai-tools/webai-js/workers/whisper-tiny.worker.js");
  `], { cwd: app });

  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json")));
  assert.equal(pkg.name, "@localai-tools/webai-js");
  assert.equal(pack.filename, `localai-tools-webai-js-${pkg.version}.tgz`);
  const cli = path.join(root, pkg.bin["webai-workers"]);
  const run = (...args) => execFileSync(process.execPath, [cli, ...args], { cwd: app, encoding: "utf8" });
  assert.deepEqual(run("--list").trim().split(/\r?\n/).sort(),
    Object.entries(catalog).map(([id, m]) => [id, m.task, m.license].join("\t")).sort());
  const terms = run("--license", ...Object.keys(catalog));
  assert.match(terms, /Model weights have separate terms/);
  for (const [id, model] of Object.entries(catalog)) {
    assert(model.license && model.sourceRepository, id);
    assert.equal(new URL(model.licenseUrl).protocol, "https:", id);
    const start = terms.indexOf(id + " — " + model.license + "\n");
    assert(start >= 0, id);
    const section = terms.slice(start).split(/\n(?=\S)/, 1)[0];
    assert(section.includes(model.licenseUrl), id);
    assert(section.includes(model.sourceRepository.split(" ")[0]), id);
    if (model.license === "NOASSERTION") assert.match(section, /License unconfirmed/);
  }
  assert(!fs.existsSync(path.join(app, "public")), "License lookup must not copy files");
  assert.equal(spawnSync(process.execPath, [cli, "--license", "../unknown"], { cwd: app }).status, 1);
  for (const id of ["constructor", "__proto__", "../unknown", "unknown-worker"]) {
    assert.equal(spawnSync(process.execPath, [cli, "whisper-tiny", id], { cwd: app }).status, 1);
    assert(!fs.existsSync(path.join(app, "public")), "Invalid selection wrote partial output");
  }
  for (const [dir, ids] of [["public/workers", ["all-minilm-l6-v2", "bge-reranker-base"]], ["static", ["whisper-tiny"]]]) {
    const copied = run(...ids, ...(dir === "static" ? ["--out", dir] : []));
    assert(copied.includes(run("--license", ...ids)));
    const expected = new Set(ids.flatMap(id => catalog[id].files));
    expected.add("THIRD_PARTY_NOTICES.md");
    assert.deepEqual(filesUnder(path.join(app, dir)), [...expected].sort());
    for (const file of expected) {
      const source = file === "THIRD_PARTY_NOTICES.md" ? file : path.join("prebuilt/workers", file);
      assert(fs.readFileSync(path.join(app, dir, file)).equals(fs.readFileSync(source)), file);
    }
  }
});
