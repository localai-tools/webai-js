import { readFileSync } from "node:fs";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import javascript from "shiki/langs/javascript.mjs";
import dark from "shiki/themes/github-dark-default.mjs";

const samples = [
  {
    label: "Embeddings", id: "all-minilm-l6-v2", name: "MiniLM L6 v2", size: "24 MB",
    precision: "q8", device: "wasm",
    usage: "Run the snippet in a browser module to log the length of a text embedding.",
    input: `{ texts: ["Hello, WebAI.js!"] }`,
    output: "console.log(result.result[0].length); // 384",
  },
  {
    label: "Speech to text", id: "whisper-tiny", name: "Whisper Tiny", size: "100 MB",
    precision: "q4", device: "wasm",
    usage: "Pass a WAV or MP3 file from a file picker to transcribe(file).",
    input: "{ recording: file }",
    output: "return result.text;",
  },
  {
    label: "Chat", id: "qwen3.5-0.8b", name: "Qwen3.5 0.8B", size: "666 MB",
    precision: "q4f16", device: "webgpu",
    usage: "On a device with WebGPU and shader-f16, run the snippet to log a reply.",
    input: `{
      messages: [{ role: "user", content: "Write a haiku about rain." }],
    }`,
    output: "console.log(result.result);",
  },
];

function snippet(sample: typeof samples[number]) {
  const code = `const ai = await WebAI.create({ modelId: "${sample.id}" });

try {
  await ai.init({ precision: "${sample.precision}", device: "${sample.device}" });
  const { result } = await ai.generate({
    userInput: ${sample.input},
  });
  ${sample.output}
} finally {
  await ai.terminate();
}`;
  const body = sample.id === "whisper-tiny"
    ? `export async function transcribe(file) {\n${code.replace(/^(.+)/gm, "  $1")}\n}`
    : code;
  return `import { WebAI } from "@localai-tools/webai-js";\n\n${body}`;
}

export async function getExamples() {
  const catalog = JSON.parse(readFileSync("public/sdk-workers/workers.json", "utf8"));
  const highlighter = await createHighlighterCore({
    langs: [javascript], themes: [dark], engine: createJavaScriptRegexEngine(),
  });
  try {
    return samples.map(sample => {
      const { license, licenseUrl } = catalog[sample.id] as { license: string; licenseUrl: string };
      const code = snippet(sample);
      const html = highlighter.codeToHtml(code, { lang: "javascript", theme: "github-dark-default", tabindex: false });
      const { id, label, name, device, precision, size, usage } = sample;
      return { id, label, name, device, precision, size, usage, code, html, license, licenseUrl };
    });
  } finally {
    highlighter.dispose();
  }
}

export type Example = Awaited<ReturnType<typeof getExamples>>[number];
