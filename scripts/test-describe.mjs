import assert from "node:assert/strict";
import { test } from "node:test";
import WebAI from "../dist/index.mjs";

const recording = {
  name: "recording", type: "Blob | Uint8Array", label: "Recording", required: true,
  accept: "audio/wav, audio/mpeg", maxBytes: 4096,
};
const cpu = { device: "wasm", precision: "q4" };
const gpu = { device: "webgpu", precision: "q4" };
const pass = { ...cpu, status: "pass", runtime: { inferenceMs: 4539.5 } };

function fixture() {
  return {
    contractVersion: "1.0",
    model: {
      id: "whisper-tiny", provider: "OpenAI", displayName: "Whisper Tiny", description: "Transcribe recordings",
      task: "automatic-speech-recognition", license: "Apache-2.0", licenseUrl: "https://www.apache.org/licenses/LICENSE-2.0.txt",
      sourceRepository: "openai/whisper-tiny", intendedUses: ["Captions"], limitations: ["Noisy audio"],
      lastUpdated: "2025-01-01", artifactRevision: "test",
    },
    input: { alternatives: [{ name: "file", fields: [recording] }] },
    output: { fields: [{ name: "text", type: "string", required: true }] },
    config: { model: [{ name: "timestamps", default: false, options: [{ label: "Off", value: false }] }], generation: [] },
    supportAcceleration: true, accelerationPairs: [cpu],
    runtime: { precisions: { q4: { supportedDevices: ["wasm", "webgpu"], size: 100224019 } } },
    benchmark: { recommended: gpu, results: [
      pass, { ...pass, ...gpu, runtime: { inferenceMs: 700 } },
      { ...pass, status: "fail", runtime: { inferenceMs: 1 } },
      { ...pass, quality: { passed: false }, runtime: { inferenceMs: 2 } },
      { ...pass, warmup: true, runtime: { inferenceMs: 3 } },
      { ...pass, runtime: { inferenceMs: 4, fallback: true } },
      { ...pass, runtime: { inferenceMs: 5, device: "webgpu" } },
      { ...pass, requestedPrecision: "q8", runtime: { inferenceMs: 6 } },
      { ...pass, precision: "fp32" },
    ] },
    samples: [{ userInput: {}, assets: [{ field: "audio" }] }],
  };
}

async function create(t, manifest) {
  const messages = [];
  class WorkerStub extends EventTarget {
    constructor() {
      super();
      queueMicrotask(() => this.reply({ type: "worker initialized", data: { success: true } }));
    }
    reply(data) { this.dispatchEvent(new MessageEvent("message", { data })); }
    postMessage({ requestId, type }) {
      messages.push(type);
      this.reply({ requestId, type, data: {
        manifest, supportedPrecisions: ["q4"], supportedPrecisionsDevicesMap: manifest.runtime.precisions,
        doesSupportStreamGeneration: true, supportAcceleration: true,
      } });
    }
    terminate() {}
  }
  const prior = globalThis.Worker;
  globalThis.Worker = WorkerStub;
  t.after(() => { if (prior) globalThis.Worker = prior; else delete globalThis.Worker; });
  const fetch = t.mock.method(globalThis, "fetch", () => { throw Error("Unexpected fetch"); });
  const ai = await WebAI.create({ modelId: manifest.model.id });
  t.after(async () => {
    assert.deepEqual(messages, ["checkModelSupports"]);
    assert.equal(fetch.mock.callCount(), 0);
    await ai.terminate();
  });
  return ai;
}

test("describe reads discovery once and returns independent JSON before init", async t => {
  const ai = await create(t, fixture());
  const guide = ai.describe();
  assert.equal(ai.isInitialized, false);
  assert.deepEqual(guide, JSON.parse(JSON.stringify(guide)));
  for (const key of ["input", "output", "config", "example", "benchmark", "license", "limitations"]) {
    assert.deepEqual(ai.describe(key), guide[key]);
  }
  for (const key of ["constructor", "__proto__", "then", "unknown", null, ["input"]]) {
    assert.throws(() => ai.describe(key), RangeError);
  }
  assert.equal(guide.name, "Whisper Tiny");
  assert.deepEqual(guide.features, { streaming: true, acceleration: true });
  assert.equal(guide.license.name, "Apache-2.0");
  assert.equal(guide.license.sourceRepository, "openai/whisper-tiny");
  assert.equal(guide.input.recording.maxBytes, 4096);
  assert.deepEqual(guide.input.recording.formats, ["audio/wav", "audio/mpeg"]);
  assert.equal(guide.output.text, "string");
  assert.deepEqual(guide.outputFields, ai.modelManifest.output.fields);
  assert.deepEqual(guide.inputAlternatives, ai.modelManifest.input.alternatives);
  assert.deepEqual(guide.benchmark.recommended, cpu);
  const [wasm, webgpu] = guide.benchmark.configurations;
  assert.equal(guide.benchmark.configurations.length, 2);
  assert.deepEqual(wasm.reference, { label: "Fast", description: "7.05× real time" });
  assert.equal(wasm.minMs, 4539.5);
  assert.equal(wasm.acceleration, "supported");
  assert.equal(webgpu.reference, null);
  assert.equal(webgpu.acceleration, "unsupported");
  assert.match(guide.example, /recording: file/);
  assert.match(guide.example, /result\.text/);
  guide.inputAlternatives[0].fields[0].name = "changed";
  guide.config.model[0].options[0].value = true;
  guide.limitations.intendedUses.pop();
  assert.equal(ai.modelManifest.input.alternatives[0].fields[0].name, "recording");
  assert.equal(ai.describe("config").model[0].options[0].value, false);
  assert.deepEqual(ai.describe("limitations").intendedUses, ["Captions"]);
});

test("keeps distinct input modes and does not promote failed or absent measurements", async t => {
  const manifest = fixture();
  manifest.model.license = "NOASSERTION";
  manifest.model.licenseUrl = "";
  manifest.accelerationPairs = null;
  manifest.benchmark.results = [{ ...pass, status: "fail" }];
  manifest.input.alternatives.push({ name: "samples", fields: [
    { name: "recording", type: "Float32Array", label: "Audio", required: true },
  ] });
  const ai = await create(t, manifest);
  const guide = ai.describe();
  assert.deepEqual(guide.input.recording.alternatives, ["file", "samples"]);
  assert.equal(guide.inputAlternatives[1].fields[0].type, "Float32Array");
  assert.equal(guide.license.url, null);
  assert.equal(guide.license.name, "NOASSERTION");
  assert.equal(guide.benchmark.recommended, null);
  assert(guide.benchmark.configurations.every(c => c.minMs === null && c.reference === null && c.acceleration === "runtime"));
});

test("examples safely quote text, preserve config values and defer external sample assets", async t => {
  const manifest = fixture();
  const text = '</script>"\n${literal}';
  manifest.input.alternatives = [{ name: "text", fields: [{ name: "text", type: "string" }] }];
  manifest.samples = [{ userInput: { text }, modelConfig: { flag: false }, generateConfig: { temperature: 0 }, assets: [] }];
  const ai = await create(t, manifest);
  const code = ai.describe("example");
  assert(!code.includes("</script>"));
  let request;
  const run = new Function("ai", "console", "return (async () => {" + code + "})();");
  await run({ init: async () => {}, generate: async input => { request = input; return { result: {} }; } }, { log() {} });
  assert.deepEqual(request, { userInput: { text }, modelConfig: { flag: false }, generateConfig: { temperature: 0 } });
  manifest.samples[0].assets.push({ field: "audio" });
  assert.match(ai.describe("example"), /prepareWorkerSample/);
  assert.match(ai.describe("example"), /finally \{\s*dispose\(\)/);
});
