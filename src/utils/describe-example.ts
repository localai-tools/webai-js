import type { PriorityConfig, WebAIWorkerManifest } from "./types";

// Keep manifest strings as data, even when the example is pasted into a script tag.
function literal(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** Prefer an ordinary file over the worker's decoded or blob-URL sample transport. */
function fileInput(manifest: WebAIWorkerManifest): string | undefined {
  for (const name of ["recording", "image", "audio_file", "audio"]) {
    for (const { fields } of manifest.input?.alternatives ?? []) {
      const field = fields.find(f => f.name === name);
      if (!field || fields.some(f => f !== field && f.required)) continue;
      const types = field.type.split("|").map(type => type.trim());
      if (types.includes("Blob") || types.includes("File")) return `{ ${name}: file }`;
      if (types.includes("Uint8Array")) return `{ ${name}: new Uint8Array(await file.arrayBuffer()) }`;
    }
  }
}

/** Return source text only. The caller owns the existing WebAI instance. */
export function describeExample(manifest: WebAIWorkerManifest, recommended: PriorityConfig | null): string {
  const hint = recommended?.device === "webgpu" ? "// This configuration requires WebGPU.\n" : "";
  const init = recommended
    ? `${hint}await ai.init({ precision: ${literal(recommended.precision)}, device: ${literal(recommended.device)} });`
    : "await ai.init();";
  const fields = manifest.output?.fields ?? [];
  const output = fields.some(f => f.name === "text" && f.required !== false) ? "result.text" : "result";
  const log = `console.log(${output});`;
  const sample = manifest.samples?.[0];
  const assets = sample?.assets?.length ?? 0;
  const file = assets <= 1 && !Object.keys(sample?.userInput ?? {}).length && fileInput(manifest);

  if (!sample && !file) {
    return `// Supply userInput using one alternative from ai.describe("input").\n${init}\nconst { result } = await ai.generate({ userInput });\n${log}`;
  }
  if (file || !assets) {
    const lines = [`  userInput: ${file || literal(sample.userInput)},`];
    for (const key of ["modelConfig", "generateConfig"] as const) {
      const config = sample?.[key];
      if (config && Object.keys(config).length) lines.push(`  ${key}: ${literal(config)},`);
    }
    const args = lines.join("\n");
    if (args.length <= 600 && !args.includes('"__proto__":')) {
      const fileHint = file ? "// file is a File selected in a browser file picker.\n" : "";
      return `${fileHint}${init}\nconst { result } = await ai.generate({\n${args}\n});\n${log}`;
    }
  }

  // Keep large tensors, multiple assets and their associated prompts together.
  return `const { prepareWorkerSample } = await import("@localai-tools/webai-js");
${init}
const { request, dispose } = await prepareWorkerSample(ai.modelManifest.samples[0]);
try {
  const { result } = await ai.generate(request);
  ${log}
} finally {
  dispose();
}`;
}
