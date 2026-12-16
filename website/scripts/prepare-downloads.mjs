import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Only the two reviewed, history-free SDK exports may be served by the site.
const release = JSON.parse(readFileSync(new URL("../lib/sdk-release.json", import.meta.url), "utf8"));
const input = fileURLToPath(new URL("../../output/webai-open-source/", import.meta.url));
const output = fileURLToPath(new URL("../public/sdk-downloads/", import.meta.url));
const files = [release.source, release.tarball];
mkdirSync(output, { recursive: true });
copyFileSync(new URL("../../LICENSE", import.meta.url), join(output, "LICENSE.txt"));
for (const file of files) rmSync(join(output, file.name), { force: true });

if (files.every(file => existsSync(join(input, file.name)))) {
  const archives = files.map(file => {
    const contents = readFileSync(join(input, file.name));
    if (createHash("sha256").update(contents).digest("hex") !== file.sha256) {
      throw new Error(`Review the new export and update lib/sdk-release.json before serving ${file.name}`);
    }
    return contents;
  });
  files.forEach((file, index) => writeFileSync(join(output, file.name), archives[index]));
} else {
  console.warn("SDK exports missing. The site will omit direct downloads.");
}
