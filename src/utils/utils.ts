import { createError, ErrorCategory } from "./errors";

/**
 * Chromium can report usage + 10 GiB independent of the writable capacity.
 * Treat that exact headroom as unknown. Cache writes still enforce real quotas.
 * https://groups.google.com/a/chromium.org/g/blink-dev/c/7q0YGQNVkjs
 */
export function isPredictableStorageEstimate(availableBytes: number): boolean {
  return availableBytes === 10 * 1024 ** 3;
}

export async function checkIsWebGPUAvailable(): Promise<boolean> {
  try {
    if (typeof navigator === "undefined" || !navigator.gpu) return false;
    return (await navigator.gpu.requestAdapter()) !== null;
  } catch {
    return false;
  }
}

export async function checkStorageQuota(): Promise<StorageEstimate | null> {
  try {
    if (typeof navigator === "undefined" || !navigator.storage?.estimate) return null;
    return await navigator.storage.estimate();
  } catch {
    return null;
  }
}

/** Revision-scoped OPFS storage used by workers that need file-backed weights. */
export async function getOpfsModelFileSizes(cacheModelId: string, modelKeys: string[]): Promise<number[]> {
    const directoryName = cacheModelId.slice("opfs:".length);
    if (!/^opfs:[a-z0-9][a-z0-9.-]*$/i.test(cacheModelId)) {
        throw new Error("Invalid OPFS model cache ID");
    }
    try {
        const root = await navigator.storage.getDirectory();
        const directory = await root.getDirectoryHandle(directoryName);
        return await Promise.all(modelKeys.map(async key => {
            try {
                return (await (await directory.getFileHandle(key)).getFile()).size;
            } catch (error) {
                if (error instanceof DOMException && error.name === "NotFoundError") return 0;
                throw error;
            }
        }));
    } catch (error) {
        if (error instanceof DOMException && error.name === "NotFoundError") return modelKeys.map(() => 0);
        throw error;
    }
}

async function prepareCacheDownloadCheck(modelId: string) {
    const cache = await caches.open("transformers-cache");
    const requests = await cache.keys();
    const modelPath = `/${modelId}/`;
    const segmented = `/__webai_cache__${modelPath}`;
    const markers = new Map<string, Request>();
    const cachedFiles = new Set<string>();
    for (const request of requests) {
      const { pathname, origin } = new URL(request.url);
      if (pathname.startsWith(segmented) &&
          (typeof location === "undefined" || origin === location.origin) &&
          !markers.has(pathname)) {
        markers.set(pathname, request);
      }
      const decoded = decodeURIComponent(pathname);
      if (decoded.includes(modelPath) && !decoded.startsWith(segmented)) {
        for (let slash = decoded.indexOf("/"); slash !== -1; slash = decoded.indexOf("/", slash + 1)) {
          cachedFiles.add(decoded.slice(slash + 1));
        }
      }
    }
    let partUrls: Set<string> | undefined;
    return async (modelKeys: string[]) => {
      for (const modelKey of modelKeys) {
        const markerRequest = markers.get(segmented + modelKey);
        if (markerRequest) {
          const response = await cache.match(markerRequest);
          if (!response) return false;
          const partCount = response.headers.get("x-webai-cache-part-count");
          let count = partCount === null ? undefined : Number(partCount);
          let paddedParts = false;
          if (count === undefined && response.headers.get("content-type") === "application/json") {
            const manifest = await response.json();
            if (manifest?.version === 1 && Array.isArray(manifest.parts)) {
              count = manifest.parts.length;
              paddedParts = true;
            }
          }
          if (count !== undefined) {
            if (!Number.isSafeInteger(count) || count < 1 || count > requests.length) return false;
            partUrls ??= new Set(requests.map(({ url }) => url));
            for (let index = 0; index < count; index++) {
              const filename = paddedParts ? `part-${String(index).padStart(4, "0")}` : String(index);
              if (!partUrls.has(markerRequest.url + `.parts/${filename}.bin`)) return false;
            }
          }
        } else if (!cachedFiles.has(modelKey)) return false;
      }
      return true;
    };
}

export function createModelDownloadCheck(modelId: string) {
  let cacheCheck: ReturnType<typeof prepareCacheDownloadCheck> | undefined;
  return async (modelKeys: string[]) => {
    try {
      if (modelId.startsWith("opfs:")) {
        return modelKeys.length > 0 && (await getOpfsModelFileSizes(modelId, modelKeys)).every(size => size > 0);
      }
      if (typeof caches === "undefined") return false;
      cacheCheck ??= prepareCacheDownloadCheck(modelId);
      return await (await cacheCheck)(modelKeys);
    } catch {
      cacheCheck = undefined;
      return false;
    }
  };
}

export async function checkIsModelDownloaded(precision: string, modelKeys: string[], modelId: string) {
  return createModelDownloadCheck(modelId)(modelKeys);
}




export async function clearModelCache(modelId: string, modelKeys?: readonly string[]): Promise<void> {
    if (!modelId) {
      throw createError(
        "Model ID is required to clear cache",
        ErrorCategory.RESOURCE,
        'missing_parameter'
      );
    }

    try {
      if (modelId.startsWith("opfs:")) {
        if (!/^opfs:[a-z0-9][a-z0-9.-]*$/i.test(modelId)) throw new Error("Invalid OPFS model cache ID");
        const directoryName = modelId.slice("opfs:".length);
        await navigator.locks.request(directoryName, async () => {
          const root = await navigator.storage.getDirectory();
          try {
            if (!modelKeys) {
              await root.removeEntry(directoryName, { recursive: true });
              return;
            }
            const directory = await root.getDirectoryHandle(directoryName);
            for (const key of modelKeys) {
              try {
                await directory.removeEntry(key);
              } catch (error) {
                if (!(error instanceof DOMException) || error.name !== "NotFoundError") throw error;
              }
            }
          } catch (error) {
            if (!(error instanceof DOMException) || error.name !== "NotFoundError") throw error;
          }
        });
        return;
      }
      if (typeof caches === "undefined") return;
      const cache = await caches.open("transformers-cache");
      const cacheKeys = await cache.keys();
      const modelPath = `/${modelId}/`;
      const modelRequests = cacheKeys.filter(key =>
        decodeURIComponent(key.url).includes(modelPath)
      );
      const results = await Promise.allSettled(modelRequests.map(key => cache.delete(key)));
      const failed = results.filter(result => result.status === "rejected");
      if (failed.length > 0) throw new Error(`Failed to delete ${failed.length} cache entries`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      throw createError(
        `Failed to clear model cache: ${errorMessage}`,
        ErrorCategory.RESOURCE,
        'cache_operation_failed'
      );
    }

}

export function isLocalPath(path: string): boolean {
    if (typeof location !== "undefined") {
      try {
        const url = new URL(path, location.href);
        return url.origin === location.origin || url.protocol === "blob:" || url.protocol === "data:";
      } catch {
        return true;
      }
    }
    return !/^https?:\/\//i.test(path);
  }
