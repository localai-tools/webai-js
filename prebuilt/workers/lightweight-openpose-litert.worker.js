import{inferencePort as D}from"./runtime/inference-port.mjs";import{bridgeModelUrl as Z,localBridgeRuntime as Y}from"./runtime/local-transformers-runtime.mjs";import{withEncodedImageUrl as Q}from"./runtime/encoded-image-input.mjs";import"./runtime/fetch-transport.mjs";const R={MODEL_ID:"lightweight-openpose-litert",MODEL_REVISION:"7a1d619e67f829fc84c4b7a7e271384b5508762e",MODEL_URLS:{fp32:"https://huggingface.co/litert-community/lightweight-openpose/resolve/7a1d619e67f829fc84c4b7a7e271384b5508762e/pose_256.tflite",fp16:"https://huggingface.co/litert-community/lightweight-openpose/resolve/7a1d619e67f829fc84c4b7a7e271384b5508762e/pose_256_fp16.tflite"},LITERT_MODULE_URL:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.5.3/+esm",LITERT_WASM_URL:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.5.3/wasm/",RUNTIME_VERSION:"2.5.3",PRECISIONS:{fp32:{size:26316941,weightsSize:16405352,runtimeBytes:9911589,sharedModelBytes:0,supportedDevices:["wasm","webgpu"],modelKeys:["pose_256.tflite"],dtype:"fp32"},fp16:{size:18250629,weightsSize:8339040,runtimeBytes:9911589,sharedModelBytes:0,supportedDevices:["wasm","webgpu"],modelKeys:["pose_256_fp16.tflite"],dtype:"fp16"}}},ee=["nose","neck","right shoulder","right elbow","right wrist","left shoulder","left elbow","left wrist","right hip","right knee","right ankle","left hip","left knee","left ankle","right eye","left eye","right ear","left ear"],I={supportAcceleration:!0,deviceRequirements:{version:1,workload:"media",level:1,configurations:[{precision:"fp32",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"},{precision:"fp32",device:"webgpu",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,estimatedGpuMemoryBytes:2147483648,basis:"workload-estimate"},{precision:"fp16",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"},{precision:"fp16",device:"webgpu",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,estimatedGpuMemoryBytes:2147483648,basis:"workload-estimate"}]},contractVersion:"1.0",model:{variant:{id:"lightweight",name:"Lightweight"},family:{id:"lightweight-openpose-litert",name:"Lightweight OpenPose",version:null},providerAvatarUrl:"https://assets.localai.tools/samples/v1/provider-avatars/daniil-osokin-ed1d5c095eea5566.png",id:"lightweight-openpose-litert",displayName:"Lightweight OpenPose — LiteRT Pose Estimation",provider:"Daniil Osokin",providerUrl:"https://github.com/Daniil-Osokin",license:"Apache-2.0",licenseUrl:"https://github.com/Daniil-Osokin/lightweight-human-pose-estimation.pytorch/blob/master/LICENSE",lastUpdated:"2024-04-30T09:54:40.000Z",sourceRepository:"Daniil-Osokin/lightweight-human-pose-estimation.pytorch",sourceRevision:"d23c284b09acf27a163e1febd511e7482cac25ed",repository:"litert-community/lightweight-openpose",artifactRevision:"7a1d619e67f829fc84c4b7a7e271384b5508762e",artifactLastUpdated:"2026-09-01T01:45:50.000Z",task:"keypoint-detection",description:"Locate human body joints in an image for pose visualization. Returns 18 anonymous keypoints; it does not identify people or track them across video.",intendedUses:["Single-person pose visualization.","Gesture and exercise prototypes that do not require identity recognition."],limitations:["The simple argmax decoder returns one location per keypoint channel and is intended for one prominent person, not full multi-person association.","Occlusion, cropped bodies, unusual poses, blur, and small people reduce accuracy.","Coordinates are estimates and must not be used for medical, biometric, safety, or surveillance decisions."],releasedAt:null,releaseDateSourceUrl:null,releaseDateStatus:"unknown",releaseDateNotes:"Exact original checkpoint public release date has not been verified. Repository creation, training, paper, artifact conversion and update dates are not release evidence.",sourceRepositoryCreatedAt:"2019-03-02T20:57:11Z",sourceRepositoryCreatedAtSourceUrl:"https://api.github.com/repos/Daniil-Osokin/lightweight-human-pose-estimation.pytorch"},runtime:{engine:{name:"LiteRT.js",version:R.RUNTIME_VERSION,workerBridge:"classic-worker-inside-module-worker"},precisions:R.PRECISIONS},input:{description:"Provide exactly one browser blob URL containing a decodable image.",alternatives:[{name:"image blob",fields:[{name:"image_blob_url",type:"string(blob URL)",required:!0,minLength:1,format:"blob-url",description:"Image resized to 256×256 RGB and normalized to (pixel - 128) / 256.",label:"Input image URL"}]},{name:"image_file",fields:[{name:"image",type:"Uint8Array",required:!0,label:"Original pose image",accept:"image/jpeg,image/png",maxItems:20971520}]}]},config:{model:[],generation:[{name:"minimumConfidence",type:"number",default:.1,minimum:0,maximum:1,description:"Marks decoded keypoints below this heatmap confidence as not visible.",ui:{group:"advanced",effect:"Lower values retain more uncertain keypoints. Higher values hide weaker keypoints and may omit real joints; this filters visibility rather than improving model accuracy."},label:"Minimum Confidence",boundsSource:"worker-contract"},{name:"returnVisualization",label:"Return visualization",type:"boolean",default:!0,enum:[!1,!0],options:[{label:"Native data only",value:!1},{label:"Include visual result",value:!0}],description:"Adds a self-contained SVG presentation image alongside the unchanged native model fields.",ui:{group:"basic",effect:"When enabled, draws model predictions or presents generated media and text. Adds CPU postprocessing time and image bytes. It does not change model predictions."}}]},output:{description:"Eighteen normalized body-keypoint coordinates decoded from 32×32 heatmaps.",fields:[{name:"keypoints",type:"Array<{ name: string, x: number, y: number, confidence: number, visible: boolean }>",required:!0},{name:"fullyAccelerated",type:"boolean",required:!0},{name:"visualization",type:"object",required:!1,description:"Optional presentation image when returnVisualization is true. Contains mimeType (image/svg+xml), data (self-contained SVG string), width and height. Native output fields are preserved."}],example:{keypoints:[{name:"nose",x:.5,y:.2,confidence:.9,visible:!0}],fullyAccelerated:!0}},operations:["checkModelSupports","init","download","generate","clearMemory"],benchmark:{report:"benchmarks/lightweight-openpose-litert.json",testedAt:"2026-09-08T17:48:00.000Z",fixture:{file:"modnet-portrait-pexels-5965592.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",width:1024,height:683,license:"Pexels License"},environment:"Headless Chrome 151 on macOS; LiteRT.js 2.5.3",invalidatedBy:["model artifact revision change","LiteRT.js version change","fixture or quality-gate change","browser/backend behavior change"],results:[{precision:"fp32",device:"wasm",status:"pass",runtime:{loadMs:7723.7,inferenceMs:166.2,totalMs:7889.9,grade:"good"},quality:{grade:"reference",visibleKeypoints:4},fullyAccelerated:!1},{precision:"fp32",device:"webgpu",status:"pass",runtime:{loadMs:9065.5,inferenceMs:536,totalMs:9601.5,grade:"slow"},quality:{grade:"excellent",matchingGridLocations:18,maximumConfidenceDifference:8e-6},fullyAccelerated:!0},{precision:"fp16",device:"wasm",status:"pass",runtime:{loadMs:6411.7,inferenceMs:714.8,totalMs:7126.5,grade:"slow"},quality:{grade:"acceptable",matchingGridLocations:16,maximumGridDistance:.0625},fullyAccelerated:!1},{precision:"fp16",device:"webgpu",status:"pass",runtime:{loadMs:6405.9,inferenceMs:50.9,totalMs:6456.8,grade:"good"},quality:{grade:"acceptable",matchingGridLocations:16,maximumGridDistance:.0625},fullyAccelerated:!0}]},samples:[{id:"standard",label:"Try sample image",description:"Standard sample for Lightweight OpenPose — LiteRT Pose Estimation.",userInput:{},assets:[{field:"image_blob_url",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",file:"model-samples/modnet-portrait-pexels-5965592.jpg",mediaType:"image/jpeg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",encoding:"blob-url",width:1024,height:683}],modelConfig:{},generateConfig:{},source:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",license:"Pexels License",fixture:{file:"model-samples/modnet-portrait-pexels-5965592.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818"},benchmarkReport:"benchmarks/lightweight-openpose-litert.json"}]};D(globalThis).configure(I);function te(){let e,o,f=!1;const w=(s,y,h)=>self.postMessage({id:s,type:y,data:h});async function p(s,y){const h=await caches.open("webai-litert-model-cache-v1"),g=await h.match(s);if(g)return new Uint8Array(await g.arrayBuffer());const l=await fetch(s);if(!l.ok)throw new Error(`Download failed: ${l.status} ${l.statusText}`);const r=l.clone(),n=Number(l.headers.get("content-length"))||0,c=l.body.getReader(),m=[];let u=0;for(;;){const{done:E,value:A}=await c.read();if(E)break;m.push(A),u+=A.byteLength,w(y,"progress",{status:"progress",loaded:u,total:n,progress:n?u/n*100:0})}await h.put(s,r);const v=new Uint8Array(u);let b=0;for(const E of m)v.set(E,b),b+=E.byteLength;return v}self.onmessage=async({data:s})=>{const{id:y,type:h,data:g}=s;try{if(h==="init"){if(o&&(o.delete(),o=null),!e){const u=self.fetch.bind(self);self.fetch=(b,E)=>u(typeof b=="string"&&!/^[a-z]+:/i.test(b)?new URL(b,g.wasmUrl).href:b,E);const v=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(b,E,...A){return v.call(this,b,typeof E=="string"&&!/^[a-z]+:/i.test(E)?new URL(E,g.wasmUrl).href:E,...A)},e=await import(g.moduleUrl),await e.loadLiteRt(g.wasmUrl,{jspi:!0})}const l=await p(g.modelUrl,y);o=await e.loadAndCompile(l,{accelerator:g.device});const r=o.getInputDetails()[0],n=o.getOutputDetails()[0],c=Array.from(r.shape),m=Array.from(n.shape);if(JSON.stringify(c)!==JSON.stringify([1,256,256,3]))throw new Error(`Unexpected input shape: ${JSON.stringify(c)}`);if(JSON.stringify(m)!==JSON.stringify([1,32,32,19]))throw new Error(`Unexpected output shape: ${JSON.stringify(m)}`);f=o.isFullyAccelerated,w(y,"result",{fullyAccelerated:f,input:c,output:m})}else if(h==="download")await p(g.modelUrl,y),w(y,"result",{status:"success"});else if(h==="generate"){if(!o)throw new Error("Call init before generate.");const l=new e.Tensor(g.input,[1,256,256,3]);let r;try{r=await o.run(l);const n=await r[0].data();w(y,"result",{scores:Array.from(n),fullyAccelerated:f})}finally{if(l.delete(),Array.isArray(r))for(const n of r)n.delete()}}else if(h==="clear")o&&(o.delete(),o=null),w(y,"result",{status:"success"});else throw new Error(`Unknown bridge operation: ${h}`)}catch(l){w(y,"error",{message:l instanceof Error?l.message:String(l)})}}}const ne=URL.createObjectURL(new Blob([`// BEGIN LOCALAI MODEL BACKUP FALLBACK (generated by scripts/model-backup/install-workers.mjs)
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
`,`(${te.toString()})();`],{type:"text/javascript"})),G=new Worker(ne),P=new Map;let H=!1,F=!1,z=!1,X,W;G.addEventListener("message",({data:e})=>{const o=P.get(e.id);if(o){if(e.type==="progress"){o.progress?.(e.data);return}P.delete(e.id),e.type==="error"?o.reject(new Error(e.data.message)):o.resolve(e.data)}});function q(e,o,f){const w=crypto.randomUUID();return new Promise((p,s)=>{P.set(w,{resolve:p,reject:s,progress:f}),G.postMessage({id:w,type:e,data:o},o?.input?[o.input.buffer]:[])})}function $(e,o,f){D(self).postMessage({requestId:e,type:o,data:f})}async function re(e){const o=await fetch(e);if(!o.ok)throw new Error(`Image fetch failed: ${o.status}`);const f=await createImageBitmap(await o.blob()),p=new OffscreenCanvas(256,256).getContext("2d",{willReadFrequently:!0});p.drawImage(f,0,0,f.width,f.height,0,0,256,256),f.close();const s=p.getImageData(0,0,256,256).data,y=new Float32Array(256*256*3);for(let h=0;h<256*256;h++)for(let g=0;g<3;g++)y[h*3+g]=(s[h*4+g]-128)/256;return y}D(self).addEventListener("message",async({data:e={}})=>{const{requestId:o,type:f,data:w}=e;try{if(f==="checkModelSupports")$(o,f,{manifest:I,supportedModes:["webai"],supportedPrecisions:Object.keys(R.PRECISIONS),supportedPrecisionsDevicesMap:R.PRECISIONS,doesSupportStreamGeneration:!1,externalInterrupt:!0,workerVersion:"v4",transformersJsVersion:null,runtimeName:"LiteRT.js",runtimeVersion:R.RUNTIME_VERSION,cacheModelId:I.model.repository});else if(f==="init"){if(F||z)throw new Error("Worker is busy.");const p=R.PRECISIONS[w?.precision];if(!p)throw new Error(`Unsupported precision: ${w?.precision}`);if(!p.supportedDevices.includes(w?.device))throw new Error(`Unsupported device: ${w?.device}`);F=!0,H=!1;try{const s=await Y("@litertjs/core@2.5.3","+esm","litert_wasm_jspi_internal.wasm");await q("init",{moduleUrl:s?.entry??R.LITERT_MODULE_URL,wasmUrl:s?.wasmUrl??R.LITERT_WASM_URL,modelUrl:await Z(R.MODEL_URLS[w.precision]),device:w.device},y=>$(o,"downloadProgress",y)),X=w.precision,W=w.device,H=!0,$(o,f,{status:"success",precision:X,device:W})}finally{F=!1}}else if(f==="download"){if(!R.PRECISIONS[w?.precision])throw new Error(`Unsupported precision: ${w?.precision}`);await q("download",{modelUrl:R.MODEL_URLS[w.precision]},p=>$(o,"downloadProgress",p)),$(o,f,{status:"success"})}else if(f==="generate"){if(!H)throw new Error("Call init before generate.");if(z)throw new Error("Generation already in progress.");await Q(w,"image_blob_url",async p=>{ae(p);const s=p?.userInput;if(!s||Object.keys(s).filter(h=>s[h]!=null).length!==1||typeof s.image_blob_url!="string"||!s.image_blob_url.startsWith("blob:"))throw new Error("userInput must contain exactly one valid image_blob_url.");const y=p?.generateConfig?.minimumConfidence??.1;if(!Number.isFinite(y)||y<0||y>1)throw new Error("generateConfig.minimumConfidence must be from 0 through 1.");z=!0;try{const h=await q("generate",{input:await re(s.image_blob_url)}),g=ee.map((l,r)=>{let n=0,c=-1/0;for(let m=0;m<1024;m++){const u=h.scores[m*19+r];u>c&&(c=u,n=m)}return{name:l,x:(n%32+.5)/32,y:(Math.floor(n/32)+.5)/32,confidence:c,visible:c>=y}});$(o,"generated",{status:"success",result:await ie({keypoints:g,fullyAccelerated:h.fullyAccelerated},p)})}finally{z=!1}})}else if(f==="clearMemory")await q("clear",{}),H=!1,$(o,f,{status:"success"});else throw new Error(`Unknown operation: ${f}`)}catch(p){$(o,"error",{message:p instanceof Error?p.message:String(p),context:f})}}),D(self).postMessage({type:"worker initialized",data:{success:!0,workerVersion:"v4",modelId:R.MODEL_ID,runtimeName:"LiteRT.js",runtimeVersion:R.RUNTIME_VERSION}});const K=new WeakMap;function ae(e){if(!e||typeof e!="object")return;const o=e.generateConfig?.returnVisualization;if(o!==void 0&&typeof o!="boolean")throw Error("generateConfig.returnVisualization must be boolean");const f=e.userInput?.image_data,w=o!==!1&&f?.data?{width:f.width,height:f.height,data:new Uint8ClampedArray(f.data)}:void 0;K.set(e,{enabled:o!==!1,imageInput:w}),e.generateConfig&&Object.hasOwn(e.generateConfig,"returnVisualization")&&(e.generateConfig={...e.generateConfig},delete e.generateConfig.returnVisualization)}async function ie(e,o){const f=K.get(o);if(!f?.enabled)return e;const w=performance.now(),p=t=>String(t??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[a]),s=["#55b8ff","#fdc85d","#69dcae","#ee8bce","#ad9bff","#ff9478"],y=o?.userInput??{},h=f.imageInput??y.image??y.image_blob_url??y.image_data;let g,l="",r=Number(e.width??e.image?.width)||800,n=Number(e.height??e.image?.height)||600;const c=async t=>{const a=new Uint8Array(await t.arrayBuffer());let i="";for(let d=0;d<a.length;d+=8192)i+=String.fromCharCode(...a.subarray(d,d+8192));return"data:"+t.type+";base64,"+btoa(i)},m=async(t,a,i)=>{const d=new OffscreenCanvas(a,i);return d.getContext("2d").putImageData(new ImageData(t,a,i),0,0),c(await d.convertToBlob({type:"image/png"}))};try{if(typeof h=="string"){const t=await fetch(h);if(!t.ok)throw Error("Could not read visualization input image");g=await createImageBitmap(await t.blob(),{imageOrientation:"from-image"})}else h?.data&&h.width&&h.height&&(g=await createImageBitmap(new ImageData(new Uint8ClampedArray(h.data),h.width,h.height)));if(g){r=g.width,n=g.height;const t=new OffscreenCanvas(r,n);t.getContext("2d").drawImage(g,0,0),l=await c(await t.convertToBlob({type:"image/png"}))}}finally{g?.close()}const u=[];l&&u.push('<image width="'+r+'" height="'+n+'" href="'+l+'"/>');const v=Math.max(12,Math.round(r/50)),b=(t,a,i,d="#fff")=>'<text x="'+t+'" y="'+a+'" fill="'+d+'" font-family="sans-serif" font-size="'+v+'" stroke="#111" stroke-width="3" paint-order="stroke">'+p(i)+"</text>",E=(t,a,i=!1)=>{const d=Number(t.x??t[0])*(i?r:1),k=Number(t.y??t[1])*(i?n:1);return!Number.isFinite(d)||!Number.isFinite(k)||t.visible===!1||t.visibility===0?"":'<circle cx="'+d+'" cy="'+k+'" r="'+Math.max(3,r/180)+'" fill="'+a+'" stroke="#fff"/>'},A=async(t,a)=>{if(!t?.data||!t.width||!t.height)return;const i=t.data,d=new Uint8ClampedArray(t.width*t.height*4);if(i.length!==t.width*t.height)throw Error("Invalid visualization mask size");const k=a.replace("#","").match(/\w\w/g).map(M=>parseInt(M,16));for(let M=0;M<i.length;M++)d.set([k[0],k[1],k[2],i[M]?150:0],M*4);u.push('<image width="'+r+'" height="'+n+'" href="'+await m(d,t.width,t.height)+'"/>')};for(const[t,a]of(Array.isArray(e.segments)?e.segments:[]).entries())await A(a.mask,s[t%s.length]),u.push(b(12,(t+1)*(v+6),a.label,s[t%s.length]));if(e.mask?.data&&await A(e.mask,s[0]),(ArrayBuffer.isView(e.mask)||Array.isArray(e.mask))&&await A({data:e.mask,width:e.width,height:e.height},s[0]),e.candidates?.length){const t=e.candidates[e.bestIndex??0];await A(t.mask??t,s[0])}if(e.alpha&&e.width&&e.height){const t=e.maskWidth??e.width,a=e.maskHeight??e.height,i=new Uint8ClampedArray(t*a*4);if(e.alpha.length!==t*a)throw Error("Invalid alpha visualization dimensions");for(let d=0;d<e.alpha.length;d++){const k=Math.round(Math.max(0,Math.min(1,e.alpha[d]))*255);i.set([85,184,255,k],d*4)}u.push('<image width="'+r+'" height="'+n+'" href="'+await m(i,t,a)+'"/>')}const T=(t,a,i,d)=>{for(const[k,M]of a){const U=t[k],S=t[M];if(!U||!S||U.visible===!1||S.visible===!1)continue;const O=Number(U.x)*(d?r:1),C=Number(U.y)*(d?n:1),N=Number(S.x)*(d?r:1),L=Number(S.y)*(d?n:1);[O,C,N,L].every(Number.isFinite)&&u.push('<line x1="'+O+'" y1="'+C+'" x2="'+N+'" y2="'+L+'" stroke="'+i+'" stroke-width="'+Math.max(2,r/350)+'"/>')}},j=e.detections??e.persons??[];(e.detections||e.persons)&&!j.length&&u.push(b(12,v+12,"No detections at the selected threshold"));for(const[t,a]of j.entries()){const i=a.box,d=a.boundingBox,k=I.model.id==="yolox-m-litert",M=k?r:1,U=k?n:1,S=(i?.xmin??i?.x1??d?.originX??0)*M,O=(i?.ymin??i?.y1??d?.originY??0)*U,C=(i?(i.xmax??i.x2)-(i.xmin??i.x1):d?.width??0)*M,N=(i?(i.ymax??i.y2)-(i.ymin??i.y1):d?.height??0)*U,L=s[t%s.length];[S,O,C,N].every(Number.isFinite)&&C>0&&N>0&&u.push('<rect x="'+S+'" y="'+O+'" width="'+C+'" height="'+N+'" fill="none" stroke="'+L+'" stroke-width="'+Math.max(2,r/300)+'"/>');const V=a.score??a.categories?.[0]?.score;u.push(b(Math.max(4,S),Math.max(v+4,O-5),(a.label||a.categories?.[0]?.categoryName||(I.model.id.includes("face")?"Face":e.persons?"Person":"Object"))+(Number.isFinite(V)?" · "+(V*100).toFixed(1)+"%":""),L)),a.keypoints&&T(a.keypoints,[[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16],[0,1],[0,2],[1,3],[2,4]],L,!!d);for(const J of a.keypoints??[])u.push(E(J,L,!!d))}e.keypoints&&T(e.keypoints,[[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[1,8],[8,9],[9,10],[1,11],[11,12],[12,13],[1,0],[0,14],[14,16],[0,15],[15,17]],s[0],!0);for(const t of e.keypoints??[])u.push(E(t,s[0],!0));for(const[t,a]of(e.landmarks??[]).entries()){const i=s[t%s.length];for(const[d,k]of[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]])a[d]&&a[k]&&u.push('<line x1="'+a[d].x*r+'" y1="'+a[d].y*n+'" x2="'+a[k].x*r+'" y2="'+a[k].y*n+'" stroke="'+i+'" stroke-width="2"/>');a.forEach(d=>u.push(E(d,i,!0)))}let B=e.depth_blob_url??e.result;if(typeof B=="string"&&/^(blob:|data:image\/)/.test(B)){const t=await fetch(B);if(!t.ok)throw Error("Could not read result image");u.push('<image width="'+r+'" height="'+n+'" href="'+await c(await t.blob())+'"/>')}else if(e.data&&e.width&&e.height){const t=e.channels??3,a=new Uint8ClampedArray(e.width*e.height*4);for(let i=0;i<e.width*e.height;i++)a.set([e.data[i*t],e.data[i*t+1],e.data[i*t+2],t===4?e.data[i*t+3]:255],i*4);u.push('<image width="'+r+'" height="'+n+'" href="'+await m(a,e.width,e.height)+'"/>')}const _=e.predictions;Array.isArray(_)&&_.slice(0,10).forEach((t,a)=>{const i=a*(v*2+10)+v+12;u.push('<rect x="0" y="'+(i-v)+'" width="'+r+'" height="'+(v*2+6)+'" fill="#111827" fill-opacity=".85"/>'),u.push(b(12,i,t.label+" · "+(t.score*100).toFixed(1)+"%")),u.push('<rect x="12" y="'+(i+6)+'" width="'+Math.max(0,Math.min(1,t.score))*(r-24)+'" height="5" fill="'+s[a%s.length]+'"/>')});const x=e.text??(typeof e.result=="string"&&!/^(blob:|data:)/.test(e.result)?e.result:void 0);if(typeof x=="string"){const t=x.split(/\s+/),a=[];let i="";for(const k of t)(i+" "+k).length>70&&(a.push(i),i=""),i+=(i?" ":"")+k;i&&a.push(i);const d=n;n+=(a.length+2)*(v+8),u.push('<rect x="0" y="'+d+'" width="'+r+'" height="'+(n-d)+'" fill="#111827"/>'),a.forEach((k,M)=>u.push(b(12,d+(M+1)*(v+8),k)))}return{...e,visualization:{postprocessMs:performance.now()-w,mimeType:"image/svg+xml",width:r,height:n,data:'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+r+'" height="'+n+'" viewBox="0 0 '+r+" "+n+'"><rect width="100%" height="100%" fill="#111827"/>'+u.join("")+"</svg>"}}}(function(e){if(typeof e.fetch!="function")return;e.__localaiModelBackupPinned&&typeof I<"u"&&Object.assign(e.__localaiModelBackupPinned,{repository:I.model.repository,revision:I.model.artifactRevision});function o(p){const s=p.XMLHttpRequest;if(typeof s!="function"||s.localaiModelBackup)return;const y=g=>{const l=new URL(g,p.location?.href),r="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(l.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(l.pathname))return`${r}runtime/v2/${l.hostname}${l.pathname}${l.search}`;const n=l.hostname==="huggingface.co"&&l.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!n)return null;const c=p.__localaiModelBackupPinned,m=/^[a-f0-9]{40}$/i.test(n[2])?n[2]:c?.repository===n[1]?c.revision:null;return m&&/^[a-f0-9]{40}$/i.test(m)?`${r}hf/${n[1]}/${m}/${n[3]}`:null};class h extends s{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const l=r=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes(r.type)&&r.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes(r.type)||r.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const c=y(this._backupSource);if(c){r.stopImmediatePropagation();try{this._retryBackup(c)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const r of["readystatechange","error","timeout","load","loadend"])this.addEventListener(r,l,!0)}open(l,r,n=!0,c,m){return this._backupMethod=String(l).toUpperCase(),this._backupSource=String(r),this._backupAsync=n,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(l,r,n,c,m)}setRequestHeader(l,r){return this._backupHeaders.set(String(l).toLowerCase(),r),super.setRequestHeader(l,r)}_retryBackup(l){const r=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,l,this._backupAsync),this.responseType=r,this.withCredentials=!1;for(const[n,c]of this._backupHeaders)["accept","range","if-range"].includes(n)&&super.setRequestHeader(n,c);super.send(null)}send(l=null){if(this._backupAsync)return super.send(l);let r;try{if(super.send(l),this.status>0&&this.status<400)return;r=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(c){r=c}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw r;const n=y(this._backupSource);if(!n)throw r;try{if(this._retryBackup(n),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(c){throw new AggregateError([r,c],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}p.XMLHttpRequest=h}if(o(e),e.fetch.localaiModelBackup)return;function f(p=globalThis.fetch.bind(globalThis),s){const y=globalThis,h="https://assets.localai.tools/models/backup/v1/";async function g(r){const n=new URL(r);if(["cdn.jsdelivr.net","esm.sh"].includes(n.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(n.pathname))return`${h}runtime/v2/${n.hostname}${n.pathname}${n.search}`;const c=n.hostname==="huggingface.co"&&n.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(c)return`${h}hf/${c[1]}/${c[2]}/_files.v2.json`;const m=n.hostname==="huggingface.co"&&n.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(m){const b=/^[a-f0-9]{40}$/i.test(m[2])?m[2]:s?.repository.replace(/^https:\/\/huggingface.co\//,"")===m[1]&&/^[a-f0-9]{40}$/i.test(s.revision)?s.revision:null;return b?`${h}hf/${m[1]}/${b}/${m[3]}`:null}if(!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(n.hostname)||!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(n.pathname)&&!n.hostname.startsWith("drive."))return null;n.hash="";const u=Array.from(new Uint8Array(await y.crypto.subtle.digest("SHA-256",new TextEncoder().encode(n.href))),b=>b.toString(16).padStart(2,"0")).join(""),v=encodeURIComponent(decodeURIComponent(n.pathname.split("/").pop()||"artifact"));return`${h}url/${u}/${v}`}async function l(r,n){const c=new Request(r,n);if(!["GET","HEAD"].includes(c.method))return p(r,n);let m;try{m=await g(c.url)}catch{return p(r,n)}if(!m)return p(r,n);const u=()=>{if(c.signal.aborted)throw c.signal.reason??new DOMException("Aborted","AbortError")},v=async(_=0)=>{u();const x=new Headers;for(const a of["accept","range","if-range"])c.headers.has(a)&&x.set(a,c.headers.get(a));if(_){const a=c.headers.get("range"),i=a?.match(/^bytes=(\d+)-(\d*)$/);if(a&&!i)throw new Error("Cannot resume a nonstandard model byte range");x.set("range",`bytes=${Number(i?.[1]??0)+_}-${i?.[2]??""}`)}const t=await p(m,{method:c.method,headers:x,signal:c.signal,credentials:"omit",redirect:"follow"});if(!t.ok)throw new Error(`Model backup download failed (${t.status})`);if(_){const a=Number(c.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+_;if(t.status!==206||!t.headers.get("content-range")?.startsWith(`bytes ${a}-`))throw await t.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return t};let b;try{if(b=await p(r,n),u(),!b.ok)throw new Error(`Upstream model download failed (${b.status})`)}catch(_){u();try{return await v()}catch(x){throw new AggregateError([_,x],"Both original model source and LocalAI backup failed")}}if(c.method==="HEAD"||!b.body)return b;let E=b.body.getReader(),A=0,T=!1;const j=new ReadableStream({async pull(_){try{u();let x;try{x=await E.read()}catch(t){if(u(),T)throw t;T=!0;try{E=(await v(A)).body.getReader(),x=await E.read()}catch(a){throw new AggregateError([t,a],"Original model transfer and backup resume failed")}}x.done?_.close():(A+=x.value.byteLength,_.enqueue(x.value))}catch(x){_.error(x)}},cancel(_){return E.cancel(_)}}),B=new Response(j,{status:b.status,statusText:b.statusText,headers:b.headers});return Object.defineProperty(B,"url",{value:b.url||c.url}),B}return Object.assign(l,{localaiModelBackup:!0})}function w(p,s){return f()(p,s)}e.fetch=f(e.fetch.bind(e),typeof I>"u"?void 0:{repository:I.model.repository,revision:I.model.artifactRevision})})(globalThis);
