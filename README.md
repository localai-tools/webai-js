# WebAI.js

WebAI.js is an **open-source TypeScript library** for running AI models in the browser. Search text, transcribe speech, process images, and stream chat responses through one JavaScript API. Models run in Web Workers using WebAssembly or WebGPU.

**The SDK is free for personal and commercial use under [0BSD](LICENSE).** No account, license key, or subscription is required. The SDK collects no usage analytics. See [privacy and network use](#privacy-and-network-use).

> **Models have separate licenses.** WebAI.js grants no rights to third-party models or weights. Before downloading, running, or sharing a model, you are responsible for checking that its terms allow your use. Some models restrict commercial use. [How to check a model’s license](#model-licenses-and-responsibility)

[LocalAI Tools](https://localai.tools) uses WebAI.js to run models in the browser. Explore its [apps](https://localai.tools/apps) and [Flow presets](https://localai.tools/flows) to see how multiple models can turn a Spanish recording into spoken English.

[Quickstart](#install-and-try-a-worker) · [Choose a model](#choose-a-model) · [Transcribe audio](#transcribe-a-recording) · [Describe a model](#discover-a-model-with-aidescribe) · [API guide](#using-the-api) · [Troubleshooting](#troubleshooting) · [Build from source](#development)

## Install and try a worker

This example finds the help article closest in meaning to a question. It uses [MiniLM](https://localai.tools/models/text-embeddings/minilm-v2) on the CPU, so you can try it without WebGPU. The first run downloads about **24 MB** of model files plus the runtime.

### 1. Install the SDK

The package name is `@localai-tools/webai-js`. Once this version is published to npm, install it with `npm install @localai-tools/webai-js`.

To try it locally, [build the package from source](#development), copy the generated tarball into your app directory, and run the following command.

```sh
npm install ./localai-tools-webai-js-2.1.0.tgz
```

If you already have a version that includes the `webai-workers` CLI, skip to the next step.

### 2. Check the model license and copy the worker

The first command shows the recorded license and original model link without downloading weights or copying files. Review the terms before running the second command.

```sh
npx webai-workers --license all-minilm-l6-v2
npx webai-workers all-minilm-l6-v2
```

The copy command also prints the license information and puts the minified worker, shared modules, and third-party notices in `public/workers/`. Serve `public/` at your site root over HTTPS or localhost.

### 3. Search by meaning

Run this in a client-side JavaScript module using your app’s bundler.

```js
import { WebAI } from "@localai-tools/webai-js";

const question = "How do I get my money back?";
const articles = [
  "Reset your password",
  "Return an item for a refund",
  "Update your shipping address",
];

const ai = await WebAI.create({ modelId: "all-minilm-l6-v2" });

try {
  await ai.init({ precision: "q8", device: "wasm" });
  const { result } = await ai.generate({
    userInput: { texts: [question, ...articles] },
  });

  // MiniLM returns one normalized vector per text, in input order.
  const [query, ...vectors] = result.result;
  const scores = vectors.map(vector =>
    vector.reduce((sum, value, i) => sum + value * query[i], 0)
  );
  console.log(articles[scores.indexOf(Math.max(...scores))]);
} finally {
  await ai.terminate();
}
```

You should see **Return an item for a refund** in the console. The dot product compares each article with the question. For a larger collection, compute the article vectors once and reuse them across searches.

## Choose a model

Browse the [LocalAI Tools model library](https://localai.tools/models) by task or [compare models](https://localai.tools/models/compare). The catalog includes browser and desktop models. Run `npx webai-workers --list` to see which browser workers ship with your installed SDK and check their licenses.

These examples use tested configurations. Sizes are rounded estimates for the model files and exclude separate runtime downloads. The last column links to the recorded license for each original model.

| Task | Model ID | Precision | Device | Download | Model license |
| --- | --- | --- | --- | ---: | --- |
| Remove a photo background | `modnet` | `q8` | `wasm` | 6.6 MB | [Apache-2.0](https://github.com/ZHKKKe/MODNet/blob/master/LICENSE) |
| Compare English text | `all-minilm-l6-v2` | `q8` | `wasm` | 24 MB | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.txt) |
| Read text in images | `ppocrv5-litert` | `fp16` | `wasm` | 40 MB | [Apache-2.0](https://github.com/PaddlePaddle/PaddleOCR/blob/dab3fe35379033fdcb2d0e9572fac0b36c9a9ebf/LICENSE) |
| Detect objects | `detr-resnet-50` | `q8` | `wasm` | 43 MB | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.txt) |
| Synthesize speech | `kokoro-82m-v1` | `q8` | `wasm` | 93 MB | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0) |
| Transcribe speech | `whisper-tiny` | `q4` | `wasm` | 100 MB | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.txt) |
| Identify names and places | `bert-base-ner` | `q8` | `wasm` | 110 MB | [MIT](https://spdx.org/licenses/MIT.html) |
| Rank search results | `bge-reranker-base` | `int8` | `wasm` | 301 MB | [MIT](https://opensource.org/license/mit/) |
| Translate English to Spanish | `opus-mt-en-es` | `q4` | `wasm` | 305 MB | [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.txt) |
| Chat with streaming output | `qwen3.5-0.8b` | `q4f16` | `webgpu` | 666 MB | [Apache-2.0](https://huggingface.co/Qwen/Qwen3.5-0.8B/blob/main/LICENSE) |

Copy several workers at once with `npx webai-workers whisper-tiny modnet --out public/workers`. The CLI copies shared files once and leaves unrelated files alone. After upgrading the SDK, rerun the command for all models you deploy.

## Discover a model with `ai.describe()`

After copying the worker, call `describe()` as soon as `WebAI.create()` resolves. You can show a user which files to select, how large the download is, and which license to review before loading weights.

```js
import { WebAI } from "@localai-tools/webai-js";

const ai = await WebAI.create({ modelId: "whisper-tiny" });
try {
  const guide = ai.describe();
  console.log(guide.name, guide.description);
  console.log(guide.input.recording.formats); // Accepted MIME types
  console.log(guide.output.text);             // "string"
  console.log(guide.license.url);
  console.table(guide.benchmark.configurations);
  console.log(ai.describe("example"));        // JavaScript to copy
} finally {
  await ai.terminate();
}
```

The guide is a synchronous, JSON-serializable snapshot. Editing it leaves the worker manifest unchanged. Worker creation may load runtime code. Calling `describe()` adds no network requests, worker messages, model downloads, or inference.

| Call | What you get |
| --- | --- |
| `ai.describe()` | Model identity, purpose, streaming and acceleration capabilities, and all sections below |
| `ai.describe("input")` | Fields keyed by name, accepted formats, and the alternatives each field belongs to |
| `ai.describe("output")` | Field names and types inside the returned `result` |
| `ai.describe("config")` | Model and generation settings, including declared defaults, choices, and bounds |
| `ai.describe("example")` | JavaScript for an existing `ai` instance |
| `ai.describe("benchmark")` | Suggested initialization pair, supported configurations, download estimates, recorded timings, and reference speeds |
| `ai.describe("license")` | The model’s license label, terms link, and original source repository |
| `ai.describe("limitations")` | Intended uses and known limitations |

**Choose one input alternative.** For Whisper Tiny, pass a recording file or decoded audio. The full guide’s `inputAlternatives` preserves each valid combination of fields and its constraints. Check `outputFields` for descriptions and optional results.

**Use the example before terminating the instance.** For Whisper Tiny, the snippet assumes `file` is a recording from a browser file picker. Some examples use `prepareWorkerSample()`. Running those snippets can download sample assets. Review the code and the model terms first.

**Read timings by configuration.** The suggested pair comes from recorded passing tests. A WebGPU-only model still requires WebGPU. Each row’s `minMs` and `maxMs` describe worker inference tests. The separate `reference` comes from the [model table](https://www.webai-js.com/supported-models) and is `null` when no matching measurement is available. Actual speed and acceleration support depend on the device.

TypeScript infers each section’s return type. The package also exports `WebAIDescription`, `WebAIDescriptionSection`, `WebAIInputDescription`, and `WebAIConfigurationDescription`. The original `ai.modelManifest` remains available for advanced integrations.

## Transcribe a recording

Copy the [Whisper Tiny](https://localai.tools/models/speech-to-text/whisper-original) worker with `npx webai-workers whisper-tiny`, then pass a WAV or MP3 file from a browser file picker. The worker decodes and resamples the recording.

```js
import { WebAI } from "@localai-tools/webai-js";

export async function transcribe(file) {
  const ai = await WebAI.create({ modelId: "whisper-tiny" });
  try {
    await ai.init({ precision: "q4", device: "wasm" });
    const { result } = await ai.generate({ userInput: { recording: file } });
    return result.text;
  } finally {
    await ai.terminate();
  }
}
```

## Using the API

For repeated requests, create and initialize one instance, reuse it, and terminate it when the user leaves the feature. Each instance processes requests in order.

| Goal | API |
| --- | --- |
| Show the model license before downloading weights | Call `ai.describe("license")` after `WebAI.create()` and before `init()` or `downloadModel()` |
| Check inputs, examples, and outputs before loading weights | `ai.modelManifest.input`, `.samples`, and `.output` after `WebAI.create()` |
| Find supported devices and model sizes | `ai.modelManifest.runtime.precisions` |
| Show download progress | Pass `onDownloadProgress` to `ai.init()` |
| Read a completed response | `const { result, runtime } = await ai.generate({ userInput })` |
| Stream supported output | Check `ai.doesSupportStreamGeneration`, then call `ai.generateStream({ userInput, onStream })` |
| Cancel creation | Pass an `AbortSignal` as `signal` to `WebAI.create()` |
| Free memory while keeping the worker | `await ai.clearMemory()`, then call `init()` before the next request |
| Remove cached model files | `await ai.deleteDownloadedModel()` |
| Cancel outstanding work and release the worker | `await ai.terminate()` |

Each model defines its own `userInput` and `result` fields. Both generation methods return the complete result and `runtime.durationMs`, which includes worker messaging and excludes time spent waiting in the queue.

### Browser acceleration

Acceleration is free wherever supported and works without a key or account. WebGPU selects the GPU backend. The separate `acceleration` option enables worker-specific optimizations and defaults to `false` on both backends. Check `ai.supportAcceleration` before passing `acceleration: true` to `init()`. An unsupported configuration rejects initialization. Read `ai.acceleration` to confirm the active mode.

## Privacy and network use

Inference runs on the user's device. The SDK does not send prompts, recordings, images, or results to WebAI for processing or analytics. It checks GPU availability and storage locally.

Workers may fetch runtime code, model weights, tokenizers, and decoders from your app, model providers, CDNs, or the fallback host `assets.localai.tools`. Remote media URLs and sample downloads contact their respective hosts. Those hosts can see the requested file and the user's IP address.

Browsers may cache downloaded files. If your app must work without outbound requests, host every dependency locally and test with external network access blocked.

## Troubleshooting

- **Worker fails to start.** Open `/workers/all-minilm-l6-v2.worker.js` on your site. It should return JavaScript. Check that your server also serves `.mjs` modules as JavaScript and keeps the adjacent `runtime/` directory intact.
- **App runs under a subpath.** Pass the full worker path, for example `WebAI.create({ modelId: "all-minilm-l6-v2", workerPath: "/app/workers/all-minilm-l6-v2.worker.js" })`.
- **Initialization rejects a device or precision.** Choose a pair listed in the worker manifest. Some models require WebGPU. Others support different precisions on each backend.

## Reference benchmark speeds

The [website](website/README.md) includes a sortable table with 971 tested browser configurations. It uses the same reference runs as LocalAI Tools. Of those configurations, 968 have a matching speed measurement. The other three display “Not measured”.

| Model | Precision | Device | Reference speed |
| --- | --- | --- | --- |
| MiniLM L6 v2 | Q8 | WASM | 0.082 s inference |
| Whisper Tiny | Q4 | WASM | 7.05× real time |
| Qwen3.5 0.8B | Q4F16 | WebGPU | ≈ 12.98 tokens/s |

Compare speeds within the same task. These results come from a developer’s device. Your browser, hardware and inputs affect speed. The ≈ symbol marks an estimated rate. These figures do not measure the speedup from enabling acceleration.

## Development

The [TypeScript source](src/) includes the browser API, worker communication, request queue, and model lifecycle. The [worker catalog](prebuilt/workers.json) lists 281 minified workers and the modules each one needs. These workers ship as prebuilt JavaScript without source maps. You can inspect the files in a browser. The original worker source and model weights are outside this repository.

Use Node.js 22 or later and npm. From the root of this project, run the following commands.

```sh
npm ci
npm test
npm pack
```

The tests typecheck and build the SDK, verify the prebuilt modules, exercise cancellation, and install the package into a temporary app. They need no model downloads. `npm pack` creates `localai-tools-webai-js-2.1.0.tgz` for the [quickstart](#install-and-try-a-worker).

After updating the website benchmark snapshot, run `node scripts/update-reference-speeds.mjs` to refresh the SDK’s reference speeds. The tests check that the two stay in sync.

To contribute a fix, see [Contributing](CONTRIBUTING.md). You can also serve your own compatible worker by passing its URL as `workerPath` to `WebAI.create()`.

## License

The first-party SDK, browser workers, and SDK documentation use [0BSD](LICENSE). You can use, modify, and redistribute them commercially without a fee, attribution, or separate permission. Earlier Apache 2.0 releases retain their original terms.

### Model licenses and responsibility

You are responsible for obtaining any permissions you need and complying with the terms for the exact model, weights, converted files, runtimes, and samples you use. A worker’s inclusion in WebAI.js does not establish permission to use the model in a product or redistribute its files.

1. Run `npx webai-workers --license <model-id>` to find the recorded license and original model. You can check multiple IDs in one command.
2. Read the provider’s terms for the exact version and any conversion you deploy. Check commercial use, acceptable use, attribution, and redistribution requirements. For example, [Face Parsing](https://huggingface.co/jonathandinu/face-parsing#license-and-citation) limits use to noncommercial research and education.
3. If the license is missing, marked `NOASSERTION`, or unclear, confirm your rights with the provider before proceeding. If your app offers model downloads, show the applicable terms to users and pass along any required notices.

**Disclaimer.** WebAI.js provides license labels and links for reference, without any guarantee that they are complete, current, or suitable for your intended use. The provider’s applicable terms govern. To the extent permitted by law, the authors and contributors disclaim liability for claims arising from your use or redistribution of third-party models. See the [third-party notices](THIRD_PARTY_NOTICES.md) and [SDK license](LICENSE).

### Model distribution terms

Mirrored model files remain subject to their original licenses and use restrictions.
For models covered by the [Gemma Terms of Use](https://ai.google.dev/gemma/terms),
those terms and the [Gemma Prohibited Use Policy](https://ai.google.dev/gemma/prohibited_use_policy)
are incorporated into the terms governing use and redistribution of the corresponding
mirrored files. [Gemma 4 has a separate license](https://gemma.ai/resources/apache-2/).

The Stable Audio 3 integration is **Powered by Stability AI** and remains subject
to its original Community License, use policy and any applicable commercial terms.
SAM 3 retains its SAM License, and pyannote Community 1 retains CC BY 4.0 attribution.
Model weights are not relicensed under the WebAI library's software license.

---

Created by Peleg Zhang · [WebAI.js website](https://www.webai-js.com) · [LocalAI Tools](https://localai.tools)
