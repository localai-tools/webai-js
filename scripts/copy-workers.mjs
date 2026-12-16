// The SDK builds from TypeScript. Browser workers are versioned, prebuilt inputs.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const hashes = JSON.parse(readFileSync(path.join(root, "prebuilt/sha256.json"), "utf8"));

function verified(file) {
  const bytes = readFileSync(path.join(root, "prebuilt", file));
  if (createHash("sha256").update(bytes).digest("hex") !== hashes[file]) {
    throw new Error(`Prebuilt file failed integrity check: ${file}`);
  }
  return bytes;
}

const catalog = verified("workers.json");
const modules = new Set(Object.values(JSON.parse(catalog)).flatMap(model => model.files));
if (!modules.size || modules.size + 1 !== Object.keys(hashes).length) {
  throw new Error("Worker catalog and checksum inventory disagree");
}
for (const file of modules) {
  if (!/^[\w.@+-]+(?:\/[\w.@+-]+)*\.m?js$/.test(file) || file.split("/").some(part => part === ".." || part === ".")) {
    throw new Error(`Unexpected worker path: ${file}`);
  }
  const target = path.join(root, "dist/workers", file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, verified("workers/" + file));
}
writeFileSync(path.join(root, "dist/workers.json"), catalog);
