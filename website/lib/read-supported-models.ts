import { readFileSync } from "node:fs";
import type { BrowserModel } from "./supported-models";

export function readSupportedModels(): BrowserModel[] {
  return JSON.parse(readFileSync("public/sdk-workers/supported-models.json", "utf8"));
}
