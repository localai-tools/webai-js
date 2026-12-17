import type {
  PriorityConfig, SupportedPrecisionsDevicesMapType, WebAIPrecision, WebAIWorkerManifest,
  WebAIWorkerInputField, WebAIWorkerField,
} from "./types";
import { describeExample } from "./describe-example";
import { referenceSpeeds } from "./reference-speeds";

// Some workers declare a field name or label without a separate description.
type GuideField<T extends WebAIWorkerField> = Omit<T, "description"> & { description?: string };

export type WebAIInputDescription = GuideField<WebAIWorkerInputField> & {
  /** Accepted MIME types, when declared. Required fields are relative to their input alternative. */
  formats: string[];
  alternatives: string[];
};

export type WebAIConfigurationDescription = PriorityConfig & {
  downloadBytes: number | null;
  acceleration: "supported" | "unsupported" | "runtime";
  /** Recorded inference time range in milliseconds. */
  minMs: number | null;
  maxMs: number | null;
  /** Separate task-specific reference benchmark, when available for this release. */
  reference: { label: string; description: string } | null;
};

export type WebAIDescription = {
  id: string;
  name: string;
  task: string;
  provider: string;
  description: string;
  input: Record<string, WebAIInputDescription>;
  /** Exact field combinations and constraints, including variants with the same field name. */
  inputAlternatives: { name: string; description?: string; fields: GuideField<WebAIWorkerInputField>[] }[];
  output: Record<string, string>;
  outputFields: GuideField<WebAIWorkerField>[];
  config: WebAIWorkerManifest["config"];
  features: { streaming: boolean; acceleration: boolean };
  example: string;
  benchmark: {
    recommended: PriorityConfig | null;
    configurations: WebAIConfigurationDescription[];
  };
  license: { name: string; url: string | null; sourceRepository: string };
  limitations: { intendedUses: string[]; limitations: string[] };
};

export type WebAIDescriptionSection = "input" | "output" | "config" | "example" | "benchmark" | "license" | "limitations";

type Discovery = {
  manifest: WebAIWorkerManifest;
  devices: SupportedPrecisionsDevicesMapType;
  streaming: boolean;
  acceleration: boolean;
  webgpu: boolean;
};

function describeInputs(alternatives: WebAIDescription["inputAlternatives"]) {
  const byName = new Map<string, WebAIInputDescription>();
  for (const alternative of alternatives) {
    for (const field of alternative.fields) {
      const formats = field.accept?.split(",").map(t => t.trim()).filter(Boolean) ?? [];
      const previous = byName.get(field.name);
      if (!previous) {
        byName.set(field.name, { ...field, formats, alternatives: [alternative.name] });
      } else {
        // The same key can accept different types or limits in different alternatives.
        const types = new Set([previous.type, field.type].flatMap(type => type.split(/\s*\|\s*/)));
        byName.set(field.name, {
          name: field.name, label: previous.label, description: previous.description,
          required: Boolean(previous.required && field.required), type: [...types].join(" | "),
          formats: [...new Set([...previous.formats, ...formats])],
          alternatives: [...previous.alternatives, alternative.name],
        });
      }
    }
  }
  return Object.fromEntries(byName);
}

type BenchmarkRow = NonNullable<WebAIWorkerManifest["benchmark"]>["results"][number];
type Placement = Partial<PriorityConfig> & { requestedDevice?: string; requestedPrecision?: string };
// Older worker declarations omit optional execution details present in some reports.
type Measurement = BenchmarkRow & Placement & {
  warmup?: boolean;
  runtime: BenchmarkRow["runtime"] & Placement & { fallback?: boolean };
};

function matches(row: Placement, pair: PriorityConfig) {
  return (row.device ?? pair.device) === pair.device && (row.precision ?? pair.precision) === pair.precision &&
    (row.requestedDevice ?? pair.device) === pair.device && (row.requestedPrecision ?? pair.precision) === pair.precision;
}

function timings(rows: Measurement[], pair: PriorityConfig) {
  const times: number[] = [];
  for (const test of rows) {
    const { runtime } = test;
    if (test.status !== "pass" || test.precision !== pair.precision || test.device !== pair.device ||
        test.warmup || test.quality?.passed === false || test.quality?.gibberish || runtime?.fallback ||
        !matches(test, pair) || !runtime || !matches(runtime, pair)) continue;
    const ms = runtime.inferenceMs;
    if (ms !== null && Number.isFinite(ms) && ms > 0) times.push(ms);
  }
  return times.length ? { minMs: Math.min(...times), maxMs: Math.max(...times) } : { minMs: null, maxMs: null };
}

function describeBenchmark({ manifest, devices, acceleration, webgpu }: Discovery): WebAIDescription["benchmark"] {
  const { benchmark, accelerationPairs, model } = manifest;
  const configurations: WebAIConfigurationDescription[] = [];
  for (const precision of Object.keys(devices) as WebAIPrecision[]) {
    const spec = devices[precision];
    if (!spec) continue;
    for (const device of new Set(spec.supportedDevices)) {
      const pair = { precision, device };
      const { minMs, maxMs } = timings(benchmark?.results ?? [], pair);
      const speed = referenceSpeeds[model.id]?.[precision + "/" + device];
      const eligible = accelerationPairs?.some(p => p.device === device && p.precision === precision);
      configurations.push({
        ...pair, minMs, maxMs,
        downloadBytes: Number.isFinite(spec.size) && spec.size > 0 ? spec.size : null,
        acceleration: !acceleration || eligible === false ? "unsupported"
          : accelerationPairs === null ? "runtime" : "supported",
        reference: speed && speed[0] === minMs && speed[1] === maxMs
          ? { label: speed[2], description: speed[3] } : null,
      });
    }
  }
  const recorded = configurations.filter(c => c.minMs !== null);
  const preferred = benchmark?.recommended;
  const recommendation = preferred && recorded.find(c => c.device === preferred.device && c.precision === preferred.precision);
  const cpu = recorded.find(c => c.device === "wasm");
  const selected = !webgpu && cpu ? cpu : recommendation ?? cpu ?? recorded[0];
  return { configurations, recommended: selected ? { precision: selected.precision, device: selected.device } : null };
}

/** Read the cached discovery response. No inference, downloads, or worker messages. */
export function describeModel(data: Discovery, section?: WebAIDescriptionSection) {
  const { manifest, streaming, acceleration } = data;
  const { model } = manifest;
  const inputAlternatives = manifest.input?.alternatives ?? [];
  const outputFields = manifest.output?.fields ?? [];
  const sections = {
    input: () => describeInputs(inputAlternatives),
    output: () => Object.fromEntries(outputFields.map(field => [field.name, field.type])),
    config: () => manifest.config ?? { model: [], generation: [] },
    benchmark: () => describeBenchmark(data),
    example: () => describeExample(manifest, describeBenchmark(data).recommended),
    license: () => ({ name: model.license, url: model.licenseUrl || null, sourceRepository: model.sourceRepository }),
    limitations: () => ({ intendedUses: model.intendedUses, limitations: model.limitations }),
  };
  if (section !== undefined) {
    if (typeof section !== "string" || !Object.hasOwn(sections, section)) {
      throw new RangeError("Unknown WebAI description section. Choose " + Object.keys(sections).join(", ") + ".");
    }
    return snapshot(sections[section]());
  }
  const benchmark = sections.benchmark();
  return snapshot<WebAIDescription>({
    id: model.id, name: model.displayName, task: model.task, provider: model.provider, description: model.description,
    input: sections.input(), inputAlternatives,
    output: sections.output(), outputFields,
    config: sections.config(), features: { streaming, acceleration }, benchmark,
    example: describeExample(manifest, benchmark.recommended), license: sections.license(), limitations: sections.limitations(),
  });
}

// The guide is for consumers to edit or serialize. Never expose shared nested manifest references.
function snapshot<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}
