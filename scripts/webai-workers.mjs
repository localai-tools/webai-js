#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const catalog = JSON.parse(fs.readFileSync(path.join(dist, "workers.json"), "utf8"));
const ids = process.argv.slice(2);

function showModelTerms(id) {
  const { license, licenseUrl, sourceRepository } = catalog[id];
  console.log(`${id} — ${license || "NOASSERTION"}`);
  if (!license || /^(NOASSERTION|NONE|unknown)$/i.test(license)) {
    console.log("  License unconfirmed. Obtain permission from the provider before use or redistribution.");
  } else if (license === "LicenseRef-FaceParsing-NC-Research-Education") {
    console.log("  Restricted to noncommercial research and education under the listed terms.");
  } else if (license === "LicenseRef-NVIDIA-SegFormer-NonCommercial") {
    console.log("  Noncommercial restrictions apply. Check the research and evaluation limits.");
  }
  if (licenseUrl) console.log(`  License reference  ${licenseUrl}`);
  if (sourceRepository) {
    const repo = sourceRepository.match(/^([\w.-]+\/[\w.-]+)(?: \([^)]+\))?$/);
    console.log(`  Original model     ${repo ? "https://huggingface.co/" + repo[1] : sourceRepository}`);
  }
}

function copyWorkers(files, output) {
  for (const file of files) {
    const destination = path.join(output, file);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(path.join(dist, "workers", file), destination);
  }
  fs.copyFileSync(path.join(dist, "../THIRD_PARTY_NOTICES.md"), path.join(output, "THIRD_PARTY_NOTICES.md"));
  console.log(`Copied ${files.size} files and third-party notices to ${output}.`);
}

if (ids.length === 1 && ids[0] === "--list") {
  for (const [id, { task, license }] of Object.entries(catalog)) console.log([id, task, license].join("\t"));
} else {
  const lookup = ids[0] === "--license";
  if (lookup) ids.shift();
  const index = ids.indexOf("--out");
  const output = index < 0 ? "public/workers" : ids.splice(index, 2)[1];
  if (!output || !ids.length || ids.includes("--help") || (lookup && index >= 0)) {
    console.log("Usage: webai-workers --list | --license <model-id> [...] | <model-id> [...] [--out public/workers]");
    process.exit(ids.includes("--help") ? 0 : 1);
  }
  const files = new Set();
  for (const id of ids) {
    if (!Object.hasOwn(catalog, id)) {
      console.error(`Unknown model "${id}". Run webai-workers --list for available IDs.`);
      process.exit(1);
    }
    for (const file of catalog[id].files) files.add(file);
  }
  console.log("The WebAI.js SDK uses 0BSD. Model weights have separate terms.");
  console.log("You are responsible for verifying permission for your use, including commercial use and redistribution.");
  for (const id of new Set(ids)) showModelTerms(id);
  if (!lookup) copyWorkers(files, output);
}
