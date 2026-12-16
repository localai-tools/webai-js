import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const source = ts.transpileModule(
  fs.readFileSync(new URL('../src/webai.ts', import.meta.url), 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } },
).outputText;
function harness(block) {
  const events = [];
  let resume,
    alive = 0,
    terminations = 0;
  async function stage(name) {
    events.push(name);
    if (block === name)
      await new Promise((resolve) => {
        resume = resolve;
      });
  }
  class WorkerManager {
    constructor() {
      alive++;
    }
    async initWorker() {
      await stage('boot');
    }
    terminateWorker() {
      if (alive) {
        alive--;
        terminations++;
      }
    }
  }
  class QueueManager {
    cancelAll() {
      events.push('cancel');
    }
  }
  class ModelManager {
    async checkModelSupports() {
      await stage('capabilities');
    }
  }
  const module = { exports: {} };
  vm.runInNewContext(source, {
    module,
    exports: module.exports,
    DOMException,
    require: (name) =>
      name.includes('worker-manager')
        ? { WorkerManager }
        : name.includes('queue-manager')
          ? { QueueManager }
          : name.includes('model-manager')
            ? { ModelManager }
            : name.endsWith('/utils')
              ? {
                  checkIsWebGPUAvailable: async () => {
                    await stage('gpu');
                    return true;
                  },
                  checkStorageQuota: async () => {
                    await stage('storage');
                    return {};
                  },
                }
              : { DEFAULT_WORKER_BASE_PATH: '/workers', DEFAULT_WORKER_INIT_TIMEOUT_MS: 1000 },
  });
  return {
    WebAI: module.exports.WebAI,
    events,
    release: () => resume?.(),
    get alive() {
      return alive;
    },
    get terminations() {
      return terminations;
    },
  };
}
async function deadline(promise) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error('Cancellation did not settle')), 500);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
for (const stage of ['boot', 'gpu', 'storage', 'capabilities']) {
  const h = harness(stage),
    controller = new AbortController();
  const pending = h.WebAI.create({ modelId: 'test', signal: controller.signal });
  await deadline(
    (async () => {
      while (!h.events.includes(stage)) await new Promise((resolve) => setTimeout(resolve, 1));
    })(),
  );
  if (stage !== 'boot')
    assert.deepEqual(
      h.events,
      ['boot', 'gpu', 'storage', 'capabilities'],
      'Independent probes should start together after boot',
    );
  controller.abort();
  await assert.rejects(
    () => deadline(pending),
    (error) => error.name === 'AbortError',
  );
  assert.equal(h.alive, 0);
  assert.equal(h.terminations, 1);
  const count = h.events.length;
  h.release();
  await new Promise((resolve) => setTimeout(resolve, 1));
  assert.equal(h.alive, 0);
  assert.equal(h.events.length, count, 'Late probe completion must not advance creation');
}
const pre = harness();
const aborted = new AbortController();
aborted.abort('cancel before boot');
await assert.rejects(
  () => pre.WebAI.create({ modelId: 'test', signal: aborted.signal }),
  (error) => error === 'cancel before boot',
);
assert.equal(pre.alive, 0);
assert.equal(pre.events.length, 0);
const normal = harness();
const controller = new AbortController();
const api = await normal.WebAI.create({ modelId: 'test', signal: controller.signal });
assert.equal(normal.alive, 1);
controller.abort();
assert.equal(normal.alive, 1, 'Creation listener is removed after delivery');
await api.terminate();
assert.equal(normal.alive, 0);
const legacy = harness();
const old = await legacy.WebAI.create({ modelId: 'test' });
assert.equal(legacy.alive, 1);
await old.terminate();
assert.equal(legacy.alive, 0);
console.log(
  'WebAI creation cancellation passed: pre-abort, boot/GPU/storage/capability stalls, late completion, listener cleanup, and unchanged signal-free creation.',
);
