export const accelerationLabels = {
  supported: "Free",
  runtime: "Check at runtime",
  unsupported: "Unavailable",
};

export type Configuration = {
  acceleration: keyof typeof accelerationLabels;
  precision: string;
  device: "wasm" | "webgpu";
  bytes: number;
  minMs: number;
  maxMs: number;
  reference: {
    label: string;
    description: string;
    grade: number;
    sortOrder: number;
  } | null;
};

export type BrowserModel = {
  id: string;
  name: string;
  familyId: string;
  family: string;
  variant: string;
  provider: string;
  avatar: string | null;
  task: string;
  href: string;
  license: string;
  licenseUrl: string;
  released: string | null;
  pairs: Configuration[];
};

export type ModelRow = BrowserModel & Configuration;

export const deviceLabels = { wasm: "CPU · WASM", webgpu: "GPU · WebGPU" };

export function downloadSize(bytes: number) {
  const [unit, scale] = bytes >= 1e9 ? ["GB", 1e9] : bytes >= 1e6 ? ["MB", 1e6] : ["KB", 1e3];
  return `${(bytes / scale).toFixed(1)} ${unit}`;
}

export function inferenceTime({ minMs, maxMs }: Configuration) {
  const seconds = minMs >= 1000;
  const format = (n: number) => (n / (seconds ? 1000 : 1)).toFixed(1);
  const low = format(minMs), high = format(maxMs);
  return `${low === high ? low : low + "–" + high} ${seconds ? "s" : "ms"}`;
}

export function licenseLabel(license: string) {
  return license === "NOASSERTION" ? "Check terms" : license.replace(/^LicenseRef-/, "");
}

export function modelUrl(model: BrowserModel) {
  return "https://localai.tools" + model.href;
}
