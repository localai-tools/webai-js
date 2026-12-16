import {
  WebAIDevice,
  WebAIPrecision,
  SupportedPrecisionsDevicesMapType,
  ProgressType,
  WebAIInitOptions,
  WebAIPriorities,
  PriorityConfig,
  WebAIWorkerConfig,
  WebAIWorkerManifest,
} from "../utils/types";
import { checkIsModelDownloaded, clearModelCache, createModelDownloadCheck, isPredictableStorageEstimate } from "../utils/utils";
import { createWorkerError } from "../utils/errors";
import { WorkerManager } from "./webai-worker-manager";

const CAPABILITY_TIMEOUT_MS = 10_000;
const MODEL_LOAD_TIMEOUT_MS = 15 * 60_000;

export class ModelManager {
  private _modelId: string;
  private _cacheModelId: string;
  private _precision: WebAIPrecision | null = null;
  private _device: WebAIDevice | null = null;
  private _acceleration = false;
  private _supportAcceleration?: boolean;
  private _modelSupportedPrecisions: WebAIPrecision[] | null = null;
  private _supportedPrecisionsDevicesMap: SupportedPrecisionsDevicesMapType | null = null;
  private _doesSupportStreamGeneration: boolean | null = null;
  private _externalInterrupt: boolean | null = null;
  private _manifest: (WebAIWorkerManifest & { supportAcceleration: boolean }) | null = null;
  private readonly _workerManager: WorkerManager;
  private readonly _workerConfig?: WebAIWorkerConfig;

  constructor(
    modelId: string,
    workerManager: WorkerManager,
    workerConfig?: WebAIWorkerConfig,
  ) {
    this._modelId = modelId;
    this._cacheModelId = modelId;
    this._workerManager = workerManager;
    this._workerConfig = workerConfig;
  }

  async checkModelSupports(): Promise<void> {
    const data = await this._workerManager.request<{
      supportedPrecisions: WebAIPrecision[];
      supportedPrecisionsDevicesMap: SupportedPrecisionsDevicesMapType;
      doesSupportStreamGeneration: boolean;
      supportAcceleration?: boolean;
      externalInterrupt: boolean;
      cacheModelId?: string;
      manifest: WebAIWorkerManifest;
    }>("checkModelSupports", { workerConfig: this._workerConfig }, {
      timeoutMs: CAPABILITY_TIMEOUT_MS,
    });
    if (
      !Array.isArray(data.supportedPrecisions) ||
      !data.supportedPrecisionsDevicesMap ||
      data.manifest?.contractVersion !== "1.0" ||
      !data.manifest.model?.displayName ||
      !data.manifest.model?.description ||
      !data.manifest.model?.intendedUses?.length ||
      !data.manifest.model?.limitations?.length ||
      !data.manifest.model?.provider ||
      !data.manifest.model?.license ||
      !data.manifest.model?.sourceRepository ||
      !data.manifest.model?.lastUpdated ||
      !data.manifest.model?.artifactRevision ||
      !data.manifest.runtime?.precisions ||
      !Array.isArray(data.manifest.benchmark?.results)
    ) {
      throw createWorkerError("Worker returned invalid capability metadata", "message_error");
    }
    const declared = data.manifest.supportAcceleration;
    const capability = data.supportAcceleration;
    if (
      (declared !== undefined && typeof declared !== "boolean") ||
      (capability !== undefined && typeof capability !== "boolean") ||
      (declared !== undefined && capability !== undefined && declared !== capability)
    ) {
      throw createWorkerError("Worker returned invalid supportAcceleration metadata", "message_error");
    }
    this._supportAcceleration = declared ?? capability;
    this._modelSupportedPrecisions = data.supportedPrecisions;
    this._supportedPrecisionsDevicesMap = data.supportedPrecisionsDevicesMap;
    this._doesSupportStreamGeneration = Boolean(data.doesSupportStreamGeneration);
    this._externalInterrupt = Boolean(data.externalInterrupt);
    this._cacheModelId = data.cacheModelId || this._modelId;
    this._manifest = { ...data.manifest, supportAcceleration: this.supportAcceleration };
  }

  private validateAcceleration(acceleration: boolean): void {
    if (typeof acceleration !== "boolean") {
      throw createWorkerError("acceleration must be a boolean", "initialization_failed");
    }
    if (acceleration && !this.supportAcceleration) {
      throw createWorkerError(`Acceleration is not supported by model '${this._modelId}'.`, "initialization_failed");
    }
  }

  private async sendInitMessage(
    precision: WebAIPrecision,
    device: WebAIDevice,
    acceleration: boolean,
    onDownloadProgress?: (progress: ProgressType) => void,
    callbackThrottle: number = 1000,
  ): Promise<boolean> {
    let lastCallbackTime = 0;
    // Older workers may validate the exact set of init keys.
    const request = this._supportAcceleration === undefined
      ? { precision, device }
      : { precision, device, acceleration };
    const data = await this._workerManager.request<{ status: string; acceleration?: boolean }>(
      "init",
      request,
      {
        timeoutMs: MODEL_LOAD_TIMEOUT_MS,
        onProgress: (value) => {
          const now = Date.now();
          if (onDownloadProgress && now - lastCallbackTime >= callbackThrottle) {
            lastCallbackTime = now;
            onDownloadProgress(value as ProgressType);
          }
        },
      },
    );
    if (data.status !== "success") {
      throw createWorkerError("Worker failed to initialize model", "initialization_failed");
    }
    if (data.acceleration !== acceleration && (this.supportAcceleration || data.acceleration !== undefined)) {
      throw createWorkerError("Worker did not confirm the requested acceleration mode", "initialization_failed");
    }
    this._device = device;
    this._precision = precision;
    this._acceleration = acceleration;
    return true;
  }

  async downloadModel(
    precision: WebAIPrecision,
    onDownloadProgress?: (progress: ProgressType) => void,
    callbackThrottle: number = 1000
  ): Promise<boolean> {
    let lastCallbackTime = 0;
    const data = await this._workerManager.request<{ status: string }>(
      "download",
      { precision },
      {
        timeoutMs: MODEL_LOAD_TIMEOUT_MS,
        onProgress: (value) => {
          const now = Date.now();
          if (onDownloadProgress && now - lastCallbackTime >= callbackThrottle) {
            lastCallbackTime = now;
            onDownloadProgress(value as ProgressType);
          }
        },
      },
    );
    return data.status === "success";
  }

  private validatePrecisionAndDevice(
    precision: WebAIPrecision,
    device: WebAIDevice
  ): void {
    if (!this._modelSupportedPrecisions?.includes(precision)) {
      throw createWorkerError(
        `Precision '${precision}' is not supported for this model. Supported precisions are: ${this._modelSupportedPrecisions?.join(", ")}`,
        'initialization_failed'
      );
    }

    const supportedDevicesForPrecision =
      this._supportedPrecisionsDevicesMap?.[precision]?.supportedDevices || [];

    if (!supportedDevicesForPrecision.includes(device)) {
      throw createWorkerError(
        `Device '${device}' is not supported for precision '${precision}'. Supported devices for this precision are: ${supportedDevicesForPrecision.join(", ")}`,
        'initialization_failed'
      );
    }
  }

  private async insufficientStorage(
    precision: WebAIPrecision,
    size: number,
    estimate: StorageEstimate | null,
  ): Promise<number | null> {
    if (this._workerConfig?.useBrowserCache === false || !estimate?.quota || estimate.quota <= 0) {
      return null;
    }
    const available = estimate.quota - (estimate.usage ?? 0);
    if (size <= available || isPredictableStorageEstimate(available)) return null;
    const keys = this._supportedPrecisionsDevicesMap?.[precision]?.modelKeys ?? [];
    return await checkIsModelDownloaded(precision, keys, this._cacheModelId) ? null : available;
  }

  private async validateStorageAndWebGPU(
    device: WebAIDevice,
    precision: WebAIPrecision,
    isWebGPUAvailable: boolean | null,
    storageQuota: StorageEstimate | null
  ): Promise<void> {
    if (device === "webgpu" && !isWebGPUAvailable) {
      throw createWorkerError(
        "WebGPU is not available in your current browser. We recommend using the latest version of Chrome. You can find a list of supported browsers at https://caniuse.com/webgpu",
        'initialization_failed'
      );
    }

    const modelSize = this._supportedPrecisionsDevicesMap?.[precision]?.size;
    if (!modelSize) {
      throw createWorkerError(
        `Model size information not available for precision '${precision}'.`,
        'initialization_failed'
      );
    }

    const leftStorage = await this.insufficientStorage(precision, modelSize, storageQuota);
    if (leftStorage !== null) {
      throw createWorkerError(
        `Not enough storage to download the model. Required: ${modelSize} bytes, Available: ${leftStorage} bytes.`,
        'initialization_failed'
      );
    }
  }

  async initModel({
    precision,
    device,
    priorities,
    acceleration = false,
    onDownloadProgress,
    callbackThrottle = 1000,
    isWebGPUAvailable,
    storageQuota,
  }: WebAIInitOptions & {
    isWebGPUAvailable: boolean | null;
    storageQuota: StorageEstimate | null;
  }): Promise<boolean> {
    this.validateAcceleration(acceleration);
    if (!this._supportedPrecisionsDevicesMap || !this._modelSupportedPrecisions) {
      throw createWorkerError(
        "Model support information is not available. Make sure to create the instance properly.",
        'initialization_failed'
      );
    }

    if (precision && device) {
      this.validatePrecisionAndDevice(precision, device);
      await this.validateStorageAndWebGPU(device, precision, isWebGPUAvailable, storageQuota);

      return this.sendInitMessage(
        precision,
        device,
        acceleration,
        onDownloadProgress,
        callbackThrottle
      );
    }

    const defaultPriorities = this.getDefaultPriorities();
    const priorityList = priorities?.length ? priorities : defaultPriorities;

    for (const config of priorityList) {
      if (await this.tryConfiguration(
        config,
        acceleration,
        isWebGPUAvailable,
        storageQuota,
        onDownloadProgress,
        callbackThrottle
      )) {
        return true;
      }
    }

    throw createWorkerError(
      "Could not run the model, none of the configurations (precision, device) " +
      "specified in the priorities list works. Please verify the model requirements and the device you are running on.",
      'initialization_failed'
    );
  }

  private getDefaultPriorities(): WebAIPriorities {
    return [
      { precision: "q4", device: "webgpu" },
      { precision: "q4", device: "wasm" },
      { precision: "fp32", device: "webgpu" },
      { precision: "fp32", device: "wasm" },
    ];
  }

  private async tryConfiguration(
    config: PriorityConfig,
    acceleration: boolean,
    isWebGPUAvailable: boolean | null,
    storageQuota: StorageEstimate | null,
    onDownloadProgress?: (progress: ProgressType) => void,
    callbackThrottle: number = 1000
  ): Promise<boolean> {
    const precision = config.precision;
    const device = config.device;

    if (!this._modelSupportedPrecisions?.includes(precision)) {
      return false;
    }

    const supportedDevices = this._supportedPrecisionsDevicesMap?.[precision]?.supportedDevices || [];
    if (!supportedDevices.includes(device)) {
      return false;
    }

    if (device === "webgpu" && !isWebGPUAvailable) {
      return false;
    }

    const modelSize = this._supportedPrecisionsDevicesMap?.[precision]?.size;
    if (!modelSize) {
      return false;
    }

    if (await this.insufficientStorage(precision, modelSize, storageQuota) !== null) {
      return false;
    }

    try {
      return await this.sendInitMessage(
        precision,
        device,
        acceleration,
        onDownloadProgress,
        callbackThrottle
      );
    } catch {
      // A failed priority is recoverable. Do not log third-party errors or URLs.
      return false;
    }
  }

  async reinitializeAfterInterrupt(): Promise<void> {
    if (!this._precision || !this._device) {
      throw createWorkerError(
        "Cannot reinitialize: missing required state (precision or device)",
        'initialization_failed'
      );
    }

    try {
      this.validateAcceleration(this._acceleration);
      await this.sendInitMessage(this._precision, this._device, this._acceleration);
    } catch (error) {
      this._precision = null;
      this._device = null;
      this._acceleration = false;

      throw error;
    }
  }

  async clearCache(): Promise<void> {
    return clearModelCache(this._cacheModelId);
  }

  async isModelDownloaded(precision: WebAIPrecision): Promise<boolean> {
    const modelKeys = this._supportedPrecisionsDevicesMap?.[precision]?.modelKeys;
    if (!modelKeys) return false;
    return checkIsModelDownloaded(precision, modelKeys, this._cacheModelId);
  }

  async deletePrecisionSpecificModel(precision: WebAIPrecision): Promise<void> {
    if (!this._supportedPrecisionsDevicesMap?.[precision]) {
      return;
    }

    const modelKeys = this._supportedPrecisionsDevicesMap[precision].modelKeys;

    const downloadedPrecisions: WebAIPrecision[] = [];
    const checkDownloaded = createModelDownloadCheck(this._cacheModelId);

    if (this._modelSupportedPrecisions) {
      for (const supportedPrecision of this._modelSupportedPrecisions) {
        if (supportedPrecision === precision) continue;

        const otherModelKeys = this._supportedPrecisionsDevicesMap?.[supportedPrecision]?.modelKeys;
        if (otherModelKeys) {
          const isDownloaded = await checkDownloaded(otherModelKeys);
          if (isDownloaded) {
            downloadedPrecisions.push(supportedPrecision);
          }
        }
      }
    }

    if (downloadedPrecisions.length === 0) {
      await this.clearCache();
      return;
    }

    const retainedKeys = downloadedPrecisions.flatMap(other =>
      this._supportedPrecisionsDevicesMap?.[other]?.modelKeys ?? [],
    );
    if (this._cacheModelId.startsWith("opfs:")) {
      await clearModelCache(this._cacheModelId, modelKeys.filter(key => !retainedKeys.includes(key)));
      return;
    }

    const cache = await caches.open("transformers-cache");
    const modelPath = `/${this._cacheModelId}/`;
    const requests = await cache.keys();
    for (const request of requests) {
      const pathname = decodeURIComponent(new URL(request.url).pathname);
      if (!pathname.includes(modelPath)) continue;
      const filePath = pathname.replace(/\.parts\/[^/]+\.bin$/, "");
      if (modelKeys.some(key => filePath.endsWith(`/${key}`)) &&
          !retainedKeys.some(key => filePath.endsWith(`/${key}`))) {
        await cache.delete(request);
      }
    }
  }

  get precision(): WebAIPrecision | null {
    return this._precision;
  }

  get device(): WebAIDevice | null {
    return this._device;
  }

  get supportAcceleration(): boolean {
    return this._supportAcceleration === true;
  }

  get acceleration(): boolean {
    return this._acceleration;
  }

  get modelSupportedPrecisions(): WebAIPrecision[] | null {
    return this._modelSupportedPrecisions;
  }

  get modelSupportedPrecisionsDevicesMap(): SupportedPrecisionsDevicesMapType | null {
    return this._supportedPrecisionsDevicesMap;
  }

  get doesSupportStreamGeneration(): boolean | null {
    return this._doesSupportStreamGeneration;
  }

  get externalInterrupt(): boolean | null {
    return this._externalInterrupt;
  }

  get manifest() {
    return this._manifest;
  }
}
