import{bridgeModelUrl as W,localBridgeRuntime as Z}from"./runtime/local-transformers-runtime.mjs";import{withEncodedImageUrl as Q}from"./runtime/encoded-image-input.mjs";import"./runtime/fetch-transport.mjs";const b={MODEL_ID:"mobilenet-v2-litert",MODEL_REVISION:"a847f8dd803c5471b44e57fed3be772c0d382214",MODEL_URL:"https://huggingface.co/litert-community/MobileNet-v2/resolve/a847f8dd803c5471b44e57fed3be772c0d382214/mobilenet_v2.tflite",LABEL_URL:"https://huggingface.co/datasets/huggingface/label-files/resolve/998629752167c60819e6295813eda1c2db248fd4/imagenet-1k-id2label.json",LITERT_MODULE_URL:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.5.3/+esm",LITERT_WASM_URL:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.5.3/wasm/",RUNTIME_VERSION:"2.5.3",PRECISIONS:{fp32:{size:24024229,weightsSize:14079072,runtimeBytes:9911589,sharedModelBytes:33568,supportedDevices:["wasm","webgpu"],modelKeys:["mobilenet_v2.tflite"],dtype:"fp32"}}},X=[{precision:"fp32",device:"wasm",algorithm:"direct-image-lut",pageType:"flow",hardware:"Apple M3 Max",os:"27.3",osBuild:"26C60",chrome:"158.0.8127.108",repeatable:!0,speedup:1.0617412406777704,timingSha256:"13c804d34ab0da2c7da47549c6a120053d92fa21ed4cb3c047a5a0582d1b3e0f"},{precision:"fp32",device:"webgpu",algorithm:"direct-image-lut",pageType:"model",hardware:"Apple M3 Max",os:"27.3",osBuild:"26C60",chrome:"158.0.8127.108",repeatable:!0,speedup:1.0895522425237916,timingSha256:"0742db92b5cb7e47ae55ccfaaf65cacb62ed1766e99b38010178b1f23c8eede7"},{precision:"fp32",device:"wasm",algorithm:"direct-image-lut",pageType:"model",hardware:"Apple M3 Max",os:"27.3",osBuild:"26C60",chrome:"158.0.8127.108",repeatable:!0,speedup:1.062499998189095,timingSha256:"a84c38284729dc948a0c617bc56ce8e1881d1c2af0a26d1598de6dedc3a16585"},{precision:"fp32",device:"webgpu",algorithm:"direct-image-lut",pageType:"flow",hardware:"Apple M3 Max",os:"27.3",osBuild:"26C60",chrome:"158.0.8127.108",repeatable:!0,speedup:1.2167563454665056,timingSha256:"fd5c9e58baa9828b1d19c3cf51a9402199a22f639a40363e140cd80b8534d827"}];async function Y(o,a=globalThis){try{if(b.RUNTIME_VERSION!=="2.5.3"||b.MODEL_REVISION!=="a847f8dd803c5471b44e57fed3be772c0d382214"||!Array.isArray(o)||!o.length)return[];const{location:p,navigator:u,crossOriginIsolated:c}=a;if(a.isSecureContext!==!0||!["http:","https:"].includes(p.protocol)||!["localhost","127.0.0.1","[::1]"].includes(p.hostname)||typeof c!="boolean"||(c?typeof a.SharedArrayBuffer!="function":a.SharedArrayBuffer!==void 0)||typeof a.OffscreenCanvas!="function"||typeof a.ImageData!="function"||typeof a.createImageBitmap!="function"||typeof a.WebAssembly?.instantiate!="function")return[];const d="158.0.8127.108",h=o.filter(e=>b.PRECISIONS[e?.precision]?.supportedDevices?.includes(e.device)&&(e.device==="wasm"||e.device==="webgpu")&&e.pageType===(c?"flow":"model")&&(e.algorithm==="normalization-lut"||e.algorithm==="direct-image-lut")&&e.repeatable===!0&&e.speedup>1&&e.osBuild==="26C60"&&/^[0-9a-f]{64}$/.test(e.timingSha256)&&e.chrome===d&&e.os==="27.3"&&e.hardware==="Apple M3 Max"),i=h.filter(e=>h.filter(f=>f.device===e.device&&f.precision===e.precision).length===1);if(!i.length||u.hardwareConcurrency!==14)return[];const l=await u.userAgentData.getHighEntropyValues(["architecture","bitness","platformVersion","fullVersionList"]);if(l.platform!=="macOS"||l.mobile!==!1||l.architecture!=="arm"||l.bitness!=="64"||!["27.3","27.3.0"].includes(l.platformVersion)||!Array.isArray(l.fullVersionList))return[];const s=l.fullVersionList.filter(e=>e.brand==="Google Chrome");if(s.length!==1||s[0].version!==d)return[];const t=new a.OffscreenCanvas(1,1).getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!t)return[];const n=t.getExtension("WEBGL_lose_context");try{if(typeof n?.loseContext!="function")return[];const e=t.getExtension("WEBGL_debug_renderer_info");if(!e||typeof e.UNMASKED_RENDERER_WEBGL!="number")return[];const f=t.getParameter(e.UNMASKED_RENDERER_WEBGL);if(f!=="Apple M3 Max"&&f!=="ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version)")return[]}finally{n?.loseContext()}if(i.some(e=>e.device==="webgpu")){let e=!1;try{const f=await u.gpu.requestAdapter();e=f?.info?.vendor==="apple"&&f.info.isFallbackAdapter===!1}catch{}if(!e)return i.filter(f=>f.device==="wasm")}return i}catch{return[]}}let ee;const K=()=>ee??=Y(X),A={supportAcceleration:X.length>0,accelerationPairs:null,deviceRequirements:{version:1,workload:"media",level:1,configurations:[{precision:"fp32",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"},{precision:"fp32",device:"webgpu",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,estimatedGpuMemoryBytes:2147483648,basis:"workload-estimate"}]},contractVersion:"1.0",model:{variant:{id:"imagenet-1k-v1",name:"ImageNet-1K · V1"},family:{id:"mobilenet-v2",name:"MobileNet 2",version:"2"},providerAvatarUrl:"https://assets.localai.tools/samples/v1/provider-avatars/pytorch-43108b295b3eb5e6.jpg",id:"mobilenet-v2-litert",displayName:"MobileNet V2 — LiteRT Image Classification",provider:"PyTorch Vision / Google LiteRT Community",providerUrl:"https://pytorch.org/vision/",license:"BSD-3-Clause",licenseUrl:"https://github.com/pytorch/vision/blob/main/LICENSE",lastUpdated:"2025-01-30T00:00:00.000Z",sourceRepository:"pytorch/vision",repository:"litert-community/MobileNet-v2",artifactRevision:"a847f8dd803c5471b44e57fed3be772c0d382214",artifactLastUpdated:"2026-06-30T05:44:12.000Z",task:"image-classification",description:"Predict which of 1,000 ImageNet categories best describes an image. Returns ranked labels and scores; it classifies the image rather than locating individual objects.",intendedUses:["Classifying the primary object in a photograph.","Prototyping efficient client-side image classification."],limitations:["Only ImageNet-1k categories are available.","It classifies the whole image and does not return boxes, segmentation, or captions.","Small, obscured, unusual, or out-of-distribution subjects can be misclassified.","Do not use predictions for identity, medical, safety, or other high-impact decisions."],releasedAt:null,releaseDateSourceUrl:null,releaseDateStatus:"unknown",releaseDateNotes:"Exact original checkpoint public release date has not been verified. Repository creation, training, paper, artifact conversion and update dates are not release evidence.",sourceRepositoryCreatedAt:"2016-11-09T23:11:43Z",sourceRepositoryCreatedAtSourceUrl:"https://api.github.com/repos/pytorch/vision"},runtime:{engine:{name:"LiteRT.js",version:"2.5.3",workerBridge:"classic-worker-inside-module-worker"},precisions:{fp32:{size:24024229,weightsSize:14079072,runtimeBytes:9911589,sharedModelBytes:33568,supportedDevices:["wasm","webgpu"],modelKeys:["mobilenet_v2.tflite"],dtype:"fp32"}}},input:{description:"Provide exactly one browser blob URL containing a decodable image.",alternatives:[{name:"image blob",fields:[{name:"image_blob_url",type:"string(blob URL)",required:!0,minLength:1,format:"blob-url",description:"Image fetched and decoded by the worker.",label:"Input image URL"}]},{name:"image_file",fields:[{name:"image",type:"Uint8Array",required:!0,label:"Original image",accept:"image/jpeg,image/png",maxItems:20971520}]}]},config:{model:[],generation:[{name:"topK",type:"integer",default:5,minimum:1,maximum:1e3,description:"Number of predictions returned.",ui:{group:"basic",effect:"Lower values show only the strongest classes. Higher values expose more alternatives, including lower-confidence labels, without improving the underlying prediction."},label:"Top results",boundsSource:"worker-contract"}]},output:{description:"Ranked ImageNet predictions plus LiteRT acceleration status.",fields:[{name:"predictions",type:"Array<{ label: string, classIndex: integer, score: number }>",required:!0},{name:"fullyAccelerated",type:"boolean",required:!0}],example:{predictions:[{label:"golden retriever",classIndex:207,score:.82}],fullyAccelerated:!0}},operations:["checkModelSupports","init","download","generate","clearMemory"],benchmark:{report:"benchmarks/mobilenet-v2-litert.json",testedAt:"2026-09-08T17:40:57.000Z",fixture:{file:"modnet-portrait-pexels-5965592.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",width:1024,height:683,license:"Pexels License"},environment:"Headless Chrome 151 on macOS; LiteRT.js 2.5.3",invalidatedBy:["model artifact revision change","LiteRT.js version change","fixture or quality-gate change","browser/backend behavior change"],results:[{precision:"fp32",device:"wasm",status:"pass",runtime:{loadMs:6547.8,inferenceMs:28,totalMs:6575.8,grade:"excellent"},quality:{grade:"pass",expectedTopClass:869,actualTopClass:869},fullyAccelerated:!0},{precision:"fp32",device:"webgpu",status:"pass",runtime:{loadMs:6382,inferenceMs:22,totalMs:6404,grade:"excellent"},quality:{grade:"pass",expectedTopClass:869,actualTopClass:869,maximumTopFiveLogitDifference:11e-6},fullyAccelerated:!0}]},samples:[{id:"standard",label:"Try sample image",description:"Standard sample for MobileNet V2 — LiteRT Image Classification.",userInput:{},assets:[{field:"image_blob_url",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",file:"model-samples/modnet-portrait-pexels-5965592.jpg",mediaType:"image/jpeg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",encoding:"blob-url",width:1024,height:683}],modelConfig:{},generateConfig:{},source:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",license:"Pexels License",fixture:{file:"model-samples/modnet-portrait-pexels-5965592.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818"},benchmarkReport:"benchmarks/mobilenet-v2-litert-native-only-sample.json",recordedResult:{report:"benchmarks/mobilenet-v2-litert-native-only-sample.json",caseId:"native-only-sample",caseIndex:0,precision:"fp32",device:"webgpu",artifactRevision:"a847f8dd803c5471b44e57fed3be772c0d382214",runtimeVersion:"2.5.3",fixtureSha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",assets:[{field:"result",file:"model-samples/recorded/mobilenet-v2-litert-native-only-result.json",url:"https://assets.localai.tools/samples/v1/files/2cfbb030dabb8c495b3092ce7accec76ca8556172e5d4a5f5d267f25eea8cc9c/mobilenet-v2-litert-native-only-result.json",mediaType:"application/json",size:564,sha1:"a3439c86d04f384b8c217469664cc8e8ad4d6af7",sha256:"2cfbb030dabb8c495b3092ce7accec76ca8556172e5d4a5f5d267f25eea8cc9c"}]}}]};function te(){let o,a,p=!1;const u=!1,c={dispatches:0,wasm:0,isolated:self.crossOriginIsolated};if(u){for(const i of["instantiate","instantiateStreaming"]){const l=WebAssembly[i];WebAssembly[i]=function(...s){return c.wasm++,l.apply(this,s)}}if(self.GPUComputePassEncoder)for(const i of["dispatchWorkgroups","dispatchWorkgroupsIndirect"]){const l=GPUComputePassEncoder.prototype[i];GPUComputePassEncoder.prototype[i]=function(...s){return c.dispatches++,l.apply(this,s)}}}const d=(i,l,s)=>self.postMessage({id:i,type:l,data:s});async function h(i,l,s=i){const r=await caches.open("webai-litert-model-cache-v1"),t=await r.match(i);if(t)return new Uint8Array(await t.arrayBuffer());let n=await fetch(s).catch(_=>{if(s===i)throw _});if(!n?.ok&&s!==i&&(n=await fetch(i)),!n?.ok)throw new Error(`Download failed: ${n.status} ${n.statusText}`);const e=n.clone(),f=Number(n.headers.get("content-length"))||0,R=n.body.getReader(),m=[];let k=0;for(;;){const{done:_,value:I}=await R.read();if(_)break;m.push(I),k+=I.byteLength,d(l,"progress",{status:"progress",loaded:k,total:f,progress:f?k/f*100:0})}await r.put(i,e);const y=new Uint8Array(k);let w=0;for(const _ of m)y.set(_,w),w+=_.byteLength;return y}self.onmessage=async({data:i})=>{const{id:l,type:s,data:r}=i;try{if(s==="init"){if(a&&(a.delete(),a=null),!o){const m=self.fetch.bind(self);self.fetch=(y,w)=>m(typeof y=="string"&&!/^[a-z]+:/i.test(y)?new URL(y,r.wasmUrl).href:y,w);const k=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(y,w,..._){return k.call(this,y,typeof w=="string"&&!/^[a-z]+:/i.test(w)?new URL(w,r.wasmUrl).href:w,..._)},o=await import(r.moduleUrl),await o.loadLiteRt(r.wasmUrl,{jspi:!0})}const t=await h(r.modelUrl,l,r.modelSource);a=await o.loadAndCompile(t,{accelerator:r.device});const n=a.getInputDetails()[0],e=a.getOutputDetails()[0],f=Array.from(n.shape),R=Array.from(e.shape);if(JSON.stringify(f)!==JSON.stringify([1,3,224,224]))throw new Error(`Unexpected input shape: ${JSON.stringify(f)}`);if(R.at(-1)!==1e3)throw new Error(`Unexpected output shape: ${JSON.stringify(R)}`);p=a.isFullyAccelerated,d(l,"result",{fullyAccelerated:p,input:f,output:R})}else if(s==="download")await h(r.modelUrl,l,r.modelSource),d(l,"result",{status:"success"});else if(s==="generate"){if(!a)throw new Error("Call init before generate.");const t=new o.Tensor(r.input,[1,3,224,224]);let n;try{u&&(c.dispatches=0),n=await a.run(t);const e=await n[0].data();d(l,"result",{scores:Array.from(e),fullyAccelerated:p,...u?{placement:c}:{}})}finally{if(t.delete(),Array.isArray(n))for(const e of n)e.delete()}}else if(s==="clear")a&&(a.delete(),a=null),d(l,"result",{status:"success"});else throw new Error(`Unknown bridge operation: ${s}`)}catch(t){d(l,"error",{message:t instanceof Error?t.message:String(t)})}}}const re=URL.createObjectURL(new Blob([`// BEGIN LOCALAI MODEL BACKUP FALLBACK (generated by scripts/model-backup/install-workers.mjs)
(function(scope) {
 if (typeof scope.fetch !== 'function') return;
 if (scope.__localaiModelBackupPinned && typeof MANIFEST !== 'undefined') Object.assign(scope.__localaiModelBackupPinned, {repository:MANIFEST.model.repository,revision:MANIFEST.model.artifactRevision});
 function installModelBackupXHR(scope) {
  const Native = scope.XMLHttpRequest;
  if (typeof Native !== 'function' || Native.localaiModelBackup) return;
  const backupUrl = value => {
    const url = new URL(value, scope.location?.href);
    const base = 'https://assets.localai.tools/models/backup/v1/';
    if (['cdn.jsdelivr.net', 'esm.sh'].includes(url.hostname) && /@[0-9]+\\.[0-9]+\\.[0-9]+/.test(url.pathname)) return \`\${base}runtime/v2/\${url.hostname}\${url.pathname}\${url.search}\`;
    const hf = url.hostname === 'huggingface.co' && url.pathname.match(/^\\/([^/]+\\/[^/]+)\\/resolve\\/([^/]+)\\/(.+)$/);
    if (!hf) return null;
    const pinned = scope.__localaiModelBackupPinned;
    const revision = /^[a-f0-9]{40}$/i.test(hf[2]) ? hf[2] : pinned?.repository === hf[1] ? pinned.revision : null;
    return revision && /^[a-f0-9]{40}$/i.test(revision) ? \`\${base}hf/\${hf[1]}/\${revision}/\${hf[3]}\` : null;
  };
  class BackupXHR extends Native {
    static localaiModelBackup = true;
    constructor() {
      super();
      this._backupHeaders = new Map();
      this._backupRetried = false;
      this._backupAborted = false;
      const observe = event => {
        if (!this._backupAsync || this._backupAborted) return;
        if (this._backupRetried) {
          // Suppress trailing events from the abandoned request after reopening it.
          if (this.readyState !== 4 && ['error', 'load', 'loadend', 'timeout'].includes(event.type)) event.stopImmediatePropagation();
          return;
        }
        if (!['GET', 'HEAD'].includes(this._backupMethod)) return;
        const failed = ['error', 'timeout'].includes(event.type) || event.type === 'readystatechange' && this.readyState === 4 && (this.status === 0 || this.status >= 400);
        if (!failed) return;
        const url = backupUrl(this._backupSource);
        if (!url) return;
        event.stopImmediatePropagation();
        try { this._retryBackup(url); }
        catch { this.dispatchEvent(new ProgressEvent('error')); }
      };
      for (const name of ['readystatechange', 'error', 'timeout', 'load', 'loadend']) this.addEventListener(name, observe, true);
    }
    open(method, url, asynchronous = true, username, password) {
      this._backupMethod = String(method).toUpperCase();
      this._backupSource = String(url);
      this._backupAsync = asynchronous;
      this._backupRetried = false;
      this._backupAborted = false;
      this._backupHeaders.clear();
      return super.open(method, url, asynchronous, username, password);
    }
    setRequestHeader(name, value) {
      this._backupHeaders.set(String(name).toLowerCase(), value);
      return super.setRequestHeader(name, value);
    }
    _retryBackup(url) {
      const type = this.responseType;
      this._backupRetried = true;
      super.open(this._backupMethod, url, this._backupAsync);
      this.responseType = type;
      this.withCredentials = false;
      for (const [name, value] of this._backupHeaders) if (['accept', 'range', 'if-range'].includes(name)) super.setRequestHeader(name, value);
      super.send(null);
    }
    send(body = null) {
      if (this._backupAsync) return super.send(body);
      let primary;
      try {
        super.send(body);
        if (this.status > 0 && this.status < 400) return;
        primary = new Error(\`Original model/runtime XHR failed (\${this.status})\`);
      } catch (error) { primary = error; }
      if (this._backupAborted || !['GET', 'HEAD'].includes(this._backupMethod)) throw primary;
      const url = backupUrl(this._backupSource);
      if (!url) throw primary;
      try {
        this._retryBackup(url);
        if (this.status < 200 || this.status >= 400) throw new Error(\`Backup XHR failed (\${this.status})\`);
      } catch (secondary) { throw new AggregateError([primary, secondary], 'Original model/runtime and backup XHR failed'); }
    }
    abort() { this._backupAborted = true; return super.abort(); }
  }
  scope.XMLHttpRequest = BackupXHR;
}

 installModelBackupXHR(scope);
 if (scope.fetch.localaiModelBackup) return;
 /** Shared primary-first artifact transport; generated inline into standalone workers. */
function createModelBackupFetch(fetchOriginal = globalThis.fetch.bind(globalThis), pinned) {
    const scope = globalThis;
    const base = 'https://assets.localai.tools/models/backup/v1/';
    async function mirrorUrl(url) {
        const parsed = new URL(url);
        if (['cdn.jsdelivr.net', 'esm.sh'].includes(parsed.hostname) && /@[0-9]+\\.[0-9]+\\.[0-9]+/.test(parsed.pathname))
            return \`\${base}runtime/v2/\${parsed.hostname}\${parsed.pathname}\${parsed.search}\`;
        const listing = parsed.hostname === 'huggingface.co' && parsed.pathname.match(/^\\/api\\/models\\/([^/]+\\/[^/]+)\\/tree\\/([a-f0-9]{40})$/i);
        if (listing)
            return \`\${base}hf/\${listing[1]}/\${listing[2]}/_files.v2.json\`;
        const hf = parsed.hostname === 'huggingface.co' && parsed.pathname.match(/^\\/([^/]+\\/[^/]+)\\/resolve\\/([^/]+)\\/(.+)$/i);
        if (hf) {
            const revision = /^[a-f0-9]{40}$/i.test(hf[2]) ? hf[2]
                : pinned?.repository.replace(/^https:\\/\\/huggingface.co\\//, '') === hf[1] && /^[a-f0-9]{40}$/i.test(pinned.revision) ? pinned.revision : null;
            if (!revision)
                return null;
            return \`\${base}hf/\${hf[1]}/\${revision}/\${hf[3]}\`;
        }
        // Only model download hosts; image/audio user inputs and runtime/CDN imports are untouched.
        if (!['raw.githubusercontent.com', 'github.com', 'storage.googleapis.com', 'dl.fbaipublicfiles.com', 'download.openmmlab.com', 'drive.usercontent.google.com', 'download.pytorch.org'].includes(parsed.hostname))
            return null;
        if (!/\\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\\.gz|\\.bz2)?|bz2|ftz|conf)(?:$)/i.test(parsed.pathname) && !parsed.hostname.startsWith('drive.'))
            return null;
        parsed.hash = '';
        const hash = Array.from(new Uint8Array(await scope.crypto.subtle.digest('SHA-256', new TextEncoder().encode(parsed.href))), n => n.toString(16).padStart(2, '0')).join('');
        const filename = encodeURIComponent(decodeURIComponent(parsed.pathname.split('/').pop() || 'artifact'));
        return \`\${base}url/\${hash}/\${filename}\`;
    }
    async function fetchWithBackup(input, init) {
        const request = new Request(input, init);
        if (!['GET', 'HEAD'].includes(request.method))
            return fetchOriginal(input, init);
        let backup;
        try {
            backup = await mirrorUrl(request.url);
        }
        catch {
            return fetchOriginal(input, init);
        }
        if (!backup)
            return fetchOriginal(input, init);
        const cancelled = () => { if (request.signal.aborted)
            throw request.signal.reason ?? new DOMException('Aborted', 'AbortError'); };
        const mirror = async (offset = 0) => {
            cancelled();
            const headers = new Headers();
            for (const name of ['accept', 'range', 'if-range'])
                if (request.headers.has(name))
                    headers.set(name, request.headers.get(name));
            if (offset) {
                const range = request.headers.get('range');
                const match = range?.match(/^bytes=(\\d+)-(\\d*)$/);
                if (range && !match)
                    throw new Error('Cannot resume a nonstandard model byte range');
                headers.set('range', \`bytes=\${Number(match?.[1] ?? 0) + offset}-\${match?.[2] ?? ''}\`);
            }
            const response = await fetchOriginal(backup, { method: request.method, headers, signal: request.signal, credentials: 'omit', redirect: 'follow' });
            if (!response.ok)
                throw new Error(\`Model backup download failed (\${response.status})\`);
            if (offset) {
                const expected = Number(request.headers.get('range')?.match(/^bytes=(\\d+)-/)?.[1] ?? 0) + offset;
                if (response.status !== 206 || !response.headers.get('content-range')?.startsWith(\`bytes \${expected}-\`)) {
                    await response.body?.cancel();
                    throw new Error('Model backup did not honor the resume byte range');
                }
            }
            return response;
        };
        let response;
        try {
            response = await fetchOriginal(input, init);
            cancelled();
            if (!response.ok)
                throw new Error(\`Upstream model download failed (\${response.status})\`);
        }
        catch (primaryError) {
            cancelled();
            try {
                return await mirror();
            }
            catch (backupError) {
                throw new AggregateError([primaryError, backupError], 'Both original model source and LocalAI backup failed');
            }
        }
        if (request.method === 'HEAD' || !response.body)
            return response;
        // Continue a broken transfer from the exact byte offset; never duplicate an emitted chunk.
        let reader = response.body.getReader(), loaded = 0, recovered = false;
        const stream = new ReadableStream({
            async pull(controller) {
                try {
                    cancelled();
                    let chunk;
                    try {
                        chunk = await reader.read();
                    }
                    catch (primaryError) {
                        cancelled();
                        if (recovered)
                            throw primaryError;
                        recovered = true;
                        try {
                            const fallback = await mirror(loaded);
                            reader = fallback.body.getReader();
                            chunk = await reader.read();
                        }
                        catch (backupError) {
                            throw new AggregateError([primaryError, backupError], 'Original model transfer and backup resume failed');
                        }
                    }
                    if (chunk.done)
                        controller.close();
                    else {
                        loaded += chunk.value.byteLength;
                        controller.enqueue(chunk.value);
                    }
                }
                catch (error) {
                    controller.error(error);
                }
            },
            cancel(reason) { return reader.cancel(reason); },
        });
        const wrapped = new Response(stream, { status: response.status, statusText: response.statusText, headers: response.headers });
        Object.defineProperty(wrapped, 'url', { value: response.url || request.url });
        return wrapped;
    }
    return Object.assign(fetchWithBackup, { localaiModelBackup: true });
}
function fetchModelArtifact(input, init) {
    return createModelBackupFetch()(input, init);
}

 scope.fetch = createModelBackupFetch(scope.fetch.bind(scope), typeof MANIFEST === "undefined" ? undefined : {repository:MANIFEST.model.repository,revision:MANIFEST.model.artifactRevision});
})(globalThis);
// END LOCALAI MODEL BACKUP FALLBACK
(function(scope){
 if(typeof scope.importScripts!=='function')return;
 const original=scope.importScripts.bind(scope);
 scope.importScripts=(...urls)=>{
  try{return original(...urls);}catch(primary){
   const backups=urls.map(value=>{const u=new URL(value,scope.location.href);if(u.hostname!=='cdn.jsdelivr.net'||!/@[0-9]+\\.[0-9]+\\.[0-9]+/.test(u.pathname))throw primary;return 'https://assets.localai.tools/models/backup/v1/runtime/v2/'+u.hostname+u.pathname+u.search;});
   return original(...backups);
  }
 };
})(globalThis);
`,`(${te.toString()})();`],{type:"text/javascript"})),J=new Worker(re),D=new Map;let N,U=!1,x=!1,$=!1,T,B,L=null,C="standard",j,H,q=0;function z(){return{...j,precision:T,device:B,acceleration:L!==null,preprocessing:C,optimizedInputs:q}}function V(){U=!1,L=null,C="standard",H=j=B=T=void 0,q=0}J.addEventListener("message",({data:o})=>{const a=D.get(o.id);if(a){if(o.type==="progress"){a.progress?.(o.data);return}D.delete(o.id),o.type==="error"?a.reject(new Error(o.data.message)):a.resolve(o.data)}});function O(o,a,p){const u=crypto.randomUUID();return new Promise((c,d)=>{D.set(u,{resolve:c,reject:d,progress:p}),J.postMessage({id:u,type:o,data:a},a?.input?[a.input.buffer]:[])})}function S(o,a,p){self.postMessage({requestId:o,type:a,data:p})}async function ne(){if(!N){let o;if(["localhost","127.0.0.1","[::1]"].includes(globalThis.location?.hostname)){const a=new URL("/api/dev-model-artifacts",globalThis.location.origin);a.searchParams.set("key","url/584df9c4ce82d5fef2f13bedef59562007b149cfabeef286e89f1213720f71d9/imagenet-1k-id2label.json"),o=await fetch(a,{mode:"same-origin"}).catch(()=>{})}if(o?.ok||(o=await fetch(b.LABEL_URL)),!o.ok)throw new Error(`Label download failed: ${o.status}`);N=await o.json()}return N}const G=[.485,.456,.406],F=[.229,.224,.225];function ae(){return G.map((o,a)=>Float32Array.from({length:256},(p,u)=>(u/255-o)/F[a]))}async function se(o,a){const p=o?.userInput;if(C!=="direct-image-lut"||!(p?.image instanceof Uint8Array))return Q(o,"image_blob_url",a);if(Object.hasOwn(p,"image_blob_url"))throw new Error("Supply one image input.");const{image:u,...c}=p;if(Object.values(c).some(d=>d!=null))throw new Error("Supply one image input.");if(!u.byteLength||u.byteLength>20*1024*1024)throw new Error("Supply an image file up to 20 MiB.");return a(o,new Blob([u]))}async function oe(o,a){let p=a;if(!p){const r=await fetch(o);if(!r.ok)throw new Error(`Image fetch failed: ${r.status}`);p=await r.blob()}const u=await createImageBitmap(p),c=Math.min(u.width,u.height),h=new OffscreenCanvas(224,224).getContext("2d",{willReadFrequently:!0});h.drawImage(u,(u.width-c)/2,(u.height-c)/2,c,c,0,0,224,224),u.close();const i=h.getImageData(0,0,224,224).data,l=new Float32Array(672*224),s=50176;if(L){const[r,t,n]=L;for(let e=0;e<s;e++)l[e]=r[i[e*4]],l[s+e]=t[i[e*4+1]],l[2*s+e]=n[i[e*4+2]];return q++,l}for(let r=0;r<s;r++)for(let t=0;t<3;t++)l[t*s+r]=(i[r*4+t]/255-G[t])/F[t];return l}self.addEventListener("message",async({data:o={}})=>{const{requestId:a,type:p,data:u}=o;try{if(p==="checkModelSupports"){const c=(await K()).map(({precision:d,device:h})=>({precision:d,device:h}));S(a,p,{manifest:{...A,accelerationPairs:c},supportAcceleration:A.supportAcceleration,supportedModes:["webai"],supportedPrecisions:Object.keys(b.PRECISIONS),supportedPrecisionsDevicesMap:b.PRECISIONS,doesSupportStreamGeneration:!1,externalInterrupt:!0,workerVersion:"v4",transformersJsVersion:null,runtimeName:"LiteRT.js",runtimeVersion:b.RUNTIME_VERSION,cacheModelId:A.model.repository})}else if(p==="init"){if(x||$)throw new Error("Worker is busy.");x=!0;let c=U;try{const{acceleration:d=!1}=u??{};if(typeof d!="boolean")throw new Error("acceleration must be a boolean.");const h=b.PRECISIONS[u?.precision];if(!h)throw new Error(`Unsupported precision: ${u?.precision}`);if(!h.supportedDevices.includes(u?.device))throw new Error(`Unsupported device: ${u?.device}`);const i=d&&(await K()).find(e=>e.precision===u.precision&&e.device===u.device);if(d&&!i)throw new Error("Acceleration is not supported for this MobileNet configuration.");const l=i?i.algorithm:"standard",s=JSON.stringify([b.MODEL_REVISION,b.RUNTIME_VERSION,u.precision,u.device,l,self.crossOriginIsolated,G,F,224]);if(U&&s===H){S(a,p,{status:"success",precision:T,device:B,acceleration:L!==null,runtime:{...z(),reused:!0}});return}V(),c=!0;const r=performance.now(),t=await Z("@litertjs/core@2.5.3","+esm","litert_wasm_jspi_internal.wasm"),[,n]=await Promise.all([ne(),O("init",{moduleUrl:t?.entry??b.LITERT_MODULE_URL,wasmUrl:t?.wasmUrl??b.LITERT_WASM_URL,modelUrl:b.MODEL_URL,modelSource:await W(b.MODEL_URL),device:u.device},e=>S(a,"downloadProgress",e))]);if(d&&u.device==="webgpu"&&n.fullyAccelerated!==!0)throw Error("The GPU did not run the complete graph");L=d?ae():null,C=l,j={...n,loadMs:performance.now()-r},H=s,T=u.precision,B=u.device,U=!0,S(a,p,{status:"success",precision:T,device:B,acceleration:L!==null,runtime:{...z(),reused:!1}})}catch(d){throw V(),c&&await O("clear",{}),d}finally{x=!1}}else if(p==="download"){if(!b.PRECISIONS[u?.precision])throw new Error(`Unsupported precision: ${u?.precision}`);await O("download",{modelUrl:b.MODEL_URL,modelSource:await W(b.MODEL_URL)},c=>S(a,"downloadProgress",c)),S(a,p,{status:"success"})}else if(p==="generate"){if(!U)throw new Error("Call init before generate.");if($)throw new Error("Generation already in progress.");const c=performance.now();await se(u,async(d,h)=>{const i=d?.userInput;if(!h&&(!i||Object.keys(i).filter(s=>i[s]!=null).length!==1||typeof i.image_blob_url!="string"||!i.image_blob_url.startsWith("blob:")))throw new Error("userInput must contain exactly one valid image_blob_url.");const l=d?.generateConfig?.topK??5;if(!Number.isInteger(l)||l<1||l>1e3)throw new Error("generateConfig.topK must be an integer from 1 through 1000.");$=!0;try{const s=performance.now(),r=await O("generate",{input:await oe(i.image_blob_url,h)}),t=performance.now()-s;if(r.fullyAccelerated!==j.fullyAccelerated)throw Error("Runtime delegation changed");const n=r.scores.map((e,f)=>({label:N[String(f)]??`class_${f}`,classIndex:f,score:e})).sort((e,f)=>f.score-e.score).slice(0,l);S(a,"generated",{status:"success",result:{predictions:n,fullyAccelerated:r.fullyAccelerated},runtime:{...z(),inferenceMs:t,durationMs:t,totalMs:performance.now()-c,...r.placement?{placement:r.placement}:{}}})}finally{$=!1}})}else if(p==="clearMemory"){if($||x)throw Error("Worker is busy.");V(),await O("clear",{}),S(a,p,{status:"success"})}else throw new Error(`Unknown operation: ${p}`)}catch(c){S(a,"error",{message:c instanceof Error?c.message:String(c),context:p})}}),self.postMessage({type:"worker initialized",data:{success:!0,workerVersion:"v4",modelId:b.MODEL_ID,runtimeName:"LiteRT.js",runtimeVersion:b.RUNTIME_VERSION}}),(function(o){if(typeof o.fetch!="function")return;o.__localaiModelBackupPinned&&typeof A<"u"&&Object.assign(o.__localaiModelBackupPinned,{repository:A.model.repository,revision:A.model.artifactRevision});function a(c){const d=c.XMLHttpRequest;if(typeof d!="function"||d.localaiModelBackup)return;const h=l=>{const s=new URL(l,c.location?.href),r="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(s.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(s.pathname))return`${r}runtime/v2/${s.hostname}${s.pathname}${s.search}`;const t=s.hostname==="huggingface.co"&&s.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!t)return null;const n=c.__localaiModelBackupPinned,e=/^[a-f0-9]{40}$/i.test(t[2])?t[2]:n?.repository===t[1]?n.revision:null;return e&&/^[a-f0-9]{40}$/i.test(e)?`${r}hf/${t[1]}/${e}/${t[3]}`:null};class i extends d{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const s=r=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes(r.type)&&r.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes(r.type)||r.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const n=h(this._backupSource);if(n){r.stopImmediatePropagation();try{this._retryBackup(n)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const r of["readystatechange","error","timeout","load","loadend"])this.addEventListener(r,s,!0)}open(s,r,t=!0,n,e){return this._backupMethod=String(s).toUpperCase(),this._backupSource=String(r),this._backupAsync=t,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(s,r,t,n,e)}setRequestHeader(s,r){return this._backupHeaders.set(String(s).toLowerCase(),r),super.setRequestHeader(s,r)}_retryBackup(s){const r=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,s,this._backupAsync),this.responseType=r,this.withCredentials=!1;for(const[t,n]of this._backupHeaders)["accept","range","if-range"].includes(t)&&super.setRequestHeader(t,n);super.send(null)}send(s=null){if(this._backupAsync)return super.send(s);let r;try{if(super.send(s),this.status>0&&this.status<400)return;r=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(n){r=n}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw r;const t=h(this._backupSource);if(!t)throw r;try{if(this._retryBackup(t),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(n){throw new AggregateError([r,n],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}c.XMLHttpRequest=i}if(a(o),o.fetch.localaiModelBackup)return;function p(c=globalThis.fetch.bind(globalThis),d){const h=globalThis,i="https://assets.localai.tools/models/backup/v1/";async function l(r){const t=new URL(r);if(["cdn.jsdelivr.net","esm.sh"].includes(t.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(t.pathname))return`${i}runtime/v2/${t.hostname}${t.pathname}${t.search}`;const n=t.hostname==="huggingface.co"&&t.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(n)return`${i}hf/${n[1]}/${n[2]}/_files.v2.json`;const e=t.hostname==="huggingface.co"&&t.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(e){const m=/^[a-f0-9]{40}$/i.test(e[2])?e[2]:d?.repository.replace(/^https:\/\/huggingface.co\//,"")===e[1]&&/^[a-f0-9]{40}$/i.test(d.revision)?d.revision:null;return m?`${i}hf/${e[1]}/${m}/${e[3]}`:null}if(!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(t.hostname)||!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(t.pathname)&&!t.hostname.startsWith("drive."))return null;t.hash="";const f=Array.from(new Uint8Array(await h.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t.href))),m=>m.toString(16).padStart(2,"0")).join(""),R=encodeURIComponent(decodeURIComponent(t.pathname.split("/").pop()||"artifact"));return`${i}url/${f}/${R}`}async function s(r,t){const n=new Request(r,t);if(!["GET","HEAD"].includes(n.method))return c(r,t);let e;try{e=await l(n.url)}catch{return c(r,t)}if(!e)return c(r,t);const f=()=>{if(n.signal.aborted)throw n.signal.reason??new DOMException("Aborted","AbortError")},R=async(v=0)=>{f();const g=new Headers;for(const E of["accept","range","if-range"])n.headers.has(E)&&g.set(E,n.headers.get(E));if(v){const E=n.headers.get("range"),P=E?.match(/^bytes=(\d+)-(\d*)$/);if(E&&!P)throw new Error("Cannot resume a nonstandard model byte range");g.set("range",`bytes=${Number(P?.[1]??0)+v}-${P?.[2]??""}`)}const M=await c(e,{method:n.method,headers:g,signal:n.signal,credentials:"omit",redirect:"follow"});if(!M.ok)throw new Error(`Model backup download failed (${M.status})`);if(v){const E=Number(n.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+v;if(M.status!==206||!M.headers.get("content-range")?.startsWith(`bytes ${E}-`))throw await M.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return M};let m;try{if(m=await c(r,t),f(),!m.ok)throw new Error(`Upstream model download failed (${m.status})`)}catch(v){f();try{return await R()}catch(g){throw new AggregateError([v,g],"Both original model source and LocalAI backup failed")}}if(n.method==="HEAD"||!m.body)return m;let k=m.body.getReader(),y=0,w=!1;const _=new ReadableStream({async pull(v){try{f();let g;try{g=await k.read()}catch(M){if(f(),w)throw M;w=!0;try{k=(await R(y)).body.getReader(),g=await k.read()}catch(E){throw new AggregateError([M,E],"Original model transfer and backup resume failed")}}g.done?v.close():(y+=g.value.byteLength,v.enqueue(g.value))}catch(g){v.error(g)}},cancel(v){return k.cancel(v)}}),I=new Response(_,{status:m.status,statusText:m.statusText,headers:m.headers});return Object.defineProperty(I,"url",{value:m.url||n.url}),I}return Object.assign(s,{localaiModelBackup:!0})}function u(c,d){return p()(c,d)}o.fetch=p(o.fetch.bind(o),typeof A>"u"?void 0:{repository:A.model.repository,revision:A.model.artifactRevision})})(globalThis);
