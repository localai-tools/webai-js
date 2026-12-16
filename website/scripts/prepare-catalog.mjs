// Only serve files listed in the checked SDK catalog. Reuse the SDK checksum
// verification and keep developer tools and original worker sources out of the site.
import "../../scripts/copy-workers.mjs";
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const data = join(root, "website/data");
const output = join(root, "website/public/sdk-workers");
const catalog = join(root, "dist/workers.json");
const readJson = file => JSON.parse(readFileSync(file, "utf8"));
const inventory = readJson(catalog);
const models = readJson(join(data, "supported-models.json"));
const remaining = new Set(Object.keys(inventory));
const avatars = new Set();

for (const model of models) {
  const worker = inventory[model.id];
  if (!remaining.delete(model.id) || worker.license !== model.license ||
      worker.licenseUrl !== model.licenseUrl || !model.pairs.length) {
    throw Error("Review the SDK and website data for " + model.id);
  }
  if (model.avatar) {
    const match = /^\/sdk-workers\/providers\/([\w.-]+\.(?:png|webp|jpe?g|svg))$/i.exec(model.avatar);
    if (!match) throw Error("Expected a local provider asset for " + model.id);
    avatars.add(match[1]);
  }
}
if (remaining.size) throw Error("Missing website entries for " + [...remaining].join(", "));

rmSync(output, { recursive: true, force: true });
mkdirSync(join(output, "providers"), { recursive: true });
for (const file of new Set(Object.values(inventory).flatMap(worker => worker.files))) {
  const target = join(output, file);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(join(root, "dist/workers", file), target);
}
for (const name of avatars) {
  copyFileSync(join(data, "providers", name), join(output, "providers", name));
}
copyFileSync(catalog, join(output, "workers.json"));
copyFileSync(join(root, "THIRD_PARTY_NOTICES.md"), join(output, "THIRD_PARTY_NOTICES.md"));
copyFileSync(join(data, "supported-models.json"), join(output, "supported-models.json"));
console.log(`Prepared ${models.length} SDK models for the website.`);
