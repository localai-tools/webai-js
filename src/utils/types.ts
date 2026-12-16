export type WebAIPrecision = "fp32" | "fp16" | "q8" | "int8" | "uint8" | "q4" | "bnb4" | "q4f16" | "q8f16" | "q1" | "q2";
export type WebAIDevice = "wasm" | "webgpu";

/** Runtime settings passed to model workers. No telemetry is collected. */
export type WebAIWorkerConfig = {
  /** Repository identifier understood by Transformers.js. */
  modelId?: string;
  /** Optional immutable Hugging Face commit/revision. */
  modelRevision?: string;
  /** Optional custom model host, for example https://huggingface.co. */
  remoteHost?: string;
  /** Path template appended to remoteHost by Transformers.js. */
  remotePathTemplate?: string;
  /** Local model root used when allowLocalModels is enabled. */
  localModelPath?: string;
  allowRemoteModels?: boolean;
  allowLocalModels?: boolean;
  useBrowserCache?: boolean;
};

export type WebAIOptions = {
  /** Abort worker creation, including browser capability/storage probes. */
  signal?: AbortSignal;
  modelId: string;
  /** Defaults to /workers/{modelId}.worker.js on the application's origin. */
  workerPath?: string;
  workerConfig?: WebAIWorkerConfig;
  /** Maximum time to wait for the worker boot handshake. */
  workerInitTimeoutMs?: number;
};

export type ProgressType = {
  file?: string;
  name?: string;
  loaded?: number;
  total?: number;
  status?: string;
  progress?: number;
};

export type WebAIInitOptions = {
  precision?: WebAIPrecision;
  device?: WebAIDevice;
  priorities?: WebAIPriorities;
  /** Ask the worker to optimize this session. Defaults to false. Speed varies by hardware and workload. */
  acceleration?: boolean;
  onDownloadProgress?: (progress: ProgressType) => void;
  callbackThrottle?: number;
};

export type WebAIRuntime = {
  /** Total execution time after leaving the queue, including worker messaging. */
  durationMs: number;
};

export type WebAIResult<T = unknown> = {
  /** The model-specific output, unchanged by the core runtime. */
  result: T;
  runtime: WebAIRuntime;
};

export type WebAIWorkerField = {
  name: string;
  /** Human-readable UI label; required for worker input fields. */
  label?: string;
  type: string;
  description: string;
  /** Presentation guidance; required on configuration fields. */
  ui?: { group: "basic" | "advanced"; effect: string; allowAboveSuggestedMaximum?: boolean };
  required?: boolean;
  default?: unknown;
  enum?: unknown[];
  /** Display labels paired with exact API values; mirrors enum without coercion. */
  options?: { label: string; value: unknown }[];
  /** Distinguishes documented restrictions from conservative frontend selection ranges. */
  boundsSource?: "worker-contract" | "frontend-policy";
  multipleOf?: number;
  pattern?: string;
  /** Structured controls for object-valued configuration. */
  properties?: Record<string, { label: string; type: string; minimum: number; maximum: number; multipleOf?: number; boundsSource?: "worker-contract" | "frontend-policy" }>;
  constraints?: { kind: "maximumFromField"; field: string; group: "model" | "generation"; factor: number; exclusive?: boolean }[];
  minimum?: number;
  /** Strict numeric lower bound, when zero itself is invalid. */
  exclusiveMinimum?: number;
  maximum?: number;
  /** Minimum/maximum JavaScript string length. Token limits belong in descriptions or model config. */
  minLength?: number;
  maxLength?: number;
  maxBytes?: number;
  /** Comma-separated MIME types allowed for a file input. */
  accept?: string;
  /** Minimum/maximum number of entries for array-like inputs. */
  minItems?: number;
  maxItems?: number;
  /** Optional item schema for homogeneous arrays. */
  items?: Omit<WebAIWorkerField, "name" | "required" | "default">;
  /** UI and validation hint for URL-shaped strings. */
  format?: "url" | "blob-url";
};

export type WebAIWorkerInputField = WebAIWorkerField & { label: string };

/** All adjustable v4 config fields carry plain-language value-impact guidance. */
export type WebAIWorkerConfigField = WebAIWorkerField & {
  label: string;
  ui: { group: "basic" | "advanced"; effect: string };
};

/** A UI-ready sample. Assets are fetched and verified before binding to userInput. */
export type WebAIWorkerSampleAsset = {
  /** Top-level userInput key, or RFC6901 JSON Pointer such as /videoFrames/0. */
  field: string;
  url: string;
  file: string;
  mediaType: string;
  size: number;
  sha1: string;
  sha256?: string;
  encoding: "blob-url" | "audio-pcm-f32" | "encoded-bytes";
  sampleRate?: number;
  width?: number;
  height?: number;
  durationSeconds?: number;
};
/** A retained output file, not an input asset: it needs no input decoding instruction. */
export type WebAIWorkerSampleResultAsset = {
  field: string;
  url: string;
  file: string;
  mediaType: string;
  size: number;
  sha1: string;
  sha256: string;
};
export type WebAIWorkerSampleRecordedResult = {
  report: string;
  caseIndex: number;
  caseId?: string | null;
  precision: string;
  device: string;
  fixtureSha1: string;
  artifactRevision: string;
  runtimeVersion: string;
  assets: WebAIWorkerSampleResultAsset[];
};
export type WebAIWorkerSample = {
  /** Stable unique ID within this model's samples array; independent of display order. */
  id: string;
  /** Nonempty human-readable sample name, used for input choices and result tabs. */
  label: string;
  description: string;
  userInput: Record<string, unknown>;
  assets: WebAIWorkerSampleAsset[];
  modelConfig: Record<string, unknown>;
  generateConfig: Record<string, unknown>;
  source: string;
  license: string;
  fixture: { file: string; url: string; size: number; sha1: string; sha256?: string };
  benchmarkReport: string;
  recordedResult?: WebAIWorkerSampleRecordedResult;
};

export type ModelDeviceRequirements = {
  version: 1;
  workload: "standard" | "sequence" | "media" | "heavyMedia";
  level: number;
  configurations: {
    precision: string;
    device: string;
    profileId: string | null;
    level: number;
    ramBytes: number | null;
    vramBytes: number | null;
    /** Estimated graphics working memory, which may be shared or dedicated. */
    estimatedGpuMemoryBytes?: number;
    basis: "desktop-profile" | "workload-estimate" | "conservative-fallback";
  }[];
};

export type WebAIWorkerManifest = {
  deviceRequirements: ModelDeviceRequirements;
  contractVersion: "1.0";
  /** The worker implements acceleration. Check accelerationPairs for device restrictions. */
  supportAcceleration?: boolean;
  /** Null requests live discovery. An empty list means this environment has no eligible pair. */
  accelerationPairs?: { precision: WebAIPrecision; device: WebAIDevice }[] | null;
  /** Ordered named examples. Each sample retains its own input, configuration and measured result. */
  samples: WebAIWorkerSample[];
  model: {
    id: string;
    displayName: string;
    /** Version-specific model family; capacities/languages are variant attributes. */
    family: {id:string;name:string;version:string|null};
    /** Concrete checkpoint within that family. Runtime/precision/device are not variants. */
    variant: {id:string;name:string};
    /** Original model creator, not the ONNX conversion publisher. */
    provider: string;
    /** Authoritative homepage for the original model provider. */
    providerUrl: string;
    /** HTTPS provider logo/account avatar, mirrored to an immutable public asset URL. */
    providerAvatarUrl: string;
    /** SPDX license identifier, or LicenseRef-* for a non-standard license. */
    license: string;
    /** Authoritative license text for the original model. */
    licenseUrl: string;
    /** Negotiated partner access; absent/null preserves existing model access. */
    commercialAccess?: {
      type: "full-access" | "perpetual-purchase";
      agreementId: string;
      productId: string;
      termsUrl: string;
    } | null;
    /** Verified first public release of this concrete original checkpoint (YYYY-MM-DD); never a conversion or repository creation date. */
    releasedAt: string | null;
    releaseDateSourceUrl: string | null;
    releaseDateStatus: "verified" | "unknown";
    /** Checkpoint-specific evidence or an explicit explanation of the unknown date. */
    releaseDateNotes: string;
    /** Original source repository creation, separate from model release and updates. */
    sourceRepositoryCreatedAt: string | null;
    sourceRepositoryCreatedAtSourceUrl: string | null;
    /** ISO timestamp from the authoritative original model repository. */
    lastUpdated: string;
    sourceRepository: string;
    repository: string;
    artifactRevision: string;
    artifactLastUpdated?: string;
    task: string;
    description: string;
    tags?: string[];
    ocrLanguageSupport?: {
      label: string;
      source: string;
      artifactSource?: string;
      count?: number;
      note?: string;
    };
    intendedUses: string[];
    limitations: string[];
  };
  runtime: {
    engine?: { name: string; version: string };
    precisions: SupportedPrecisionsDevicesMapType;
  };
  input: {
    description: string;
    alternatives: Array<{
      name: string;
      description: string;
      fields: WebAIWorkerInputField[];
    }>;
  };
  config: {
    model: WebAIWorkerConfigField[];
    generation: WebAIWorkerConfigField[];
  };
  output: {
    description: string;
    fields: WebAIWorkerField[];
    example: unknown;
  };
  benchmark?: {
    /** Verified default; modality-specific samples may select another passing pair. */
    recommended?: {precision:WebAIPrecision;device:WebAIDevice};
    report: string;
    testedAt: string;
    fixture: {
      file: string;
      url: string;
      size: number;
      sha1: string;
    durationSeconds: number;
    };
    note?: string;
    environment: string;
    invalidatedBy: string[];
    results: Array<{
      precision: WebAIPrecision;
      device: WebAIDevice;
      status: "pass" | "fail";
      fixtureId?: string;
      runtime: {
        artifactRevision?: string;
        loadMs: number | null;
        inferenceMs: number | null;
        totalMs: number;
        grade: string;
        /** Explicit speed label when a legacy grade also summarizes task validity/practicality. */
        speedGrade?: string;
        framesPerSecond?: number;
        realTimeFactor?: number;
        loadGrade?: string;
      };
      quality?: { passed?: boolean; grade: string; wordErrorRate: number; gibberish: boolean };
      failure?: string;
    }>;
  };
  operations: Array<"checkModelSupports" | "init" | "download" | "generate" | "generateStream" | "clearMemory">;
};

export type WhisperTimestamp = [startSeconds: number, endSeconds: number | null];

export type WhisperTranscriptionChunk = {
  text: string;
  timestamp: WhisperTimestamp;
};

export type WhisperTranscriptionResult = {
  result: string;
  /** Present when return_timestamps is "word" or true. */
  chunks?: WhisperTranscriptionChunk[];
};


export type WhisperModelConfig = {
  language?: string;
  task?: "transcribe" | "translate";
  /** "word" returns word-level timestamps; true returns segment timestamps. */
  return_timestamps?: "word" | boolean;
  num_beams?: number;
};

export type WhisperGenerationConfig = {
  chunk_length_s?: number;
  stride_length_s?: number;
};

export type PriorityConfig = {
  precision: WebAIPrecision;
  device: WebAIDevice;
};

export type WebAIPriorities = PriorityConfig[];

export type WebAIInputModality = "text" | "image" | "audio" | "video";

export type SupportedPrecisionsDevicesMapType = Partial<Record<WebAIPrecision, {
    supportedDevices: WebAIDevice[];
    /** Verified input modalities; device-specific entries override the common list. */
    inputModalities?: WebAIInputModality[];
    inputModalitiesByDevice?: Record<string, WebAIInputModality[]>;
    /** Estimated complete first download, including shared tokenizer/config files. */
    size: number;
    /** Exact selected ONNX encoder and merged-decoder weight bytes. */
    weightsSize: number;
    modelKeys: string[];
    dtype?: WebAIPrecision | Record<string, WebAIPrecision>;
  }>>;
