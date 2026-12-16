import{inferencePort as j}from"./runtime/inference-port.mjs";import{localBridgeRuntime as ae}from"./runtime/local-transformers-runtime.mjs";import{withEncodedImageUrl as re}from"./runtime/encoded-image-input.mjs";import"./runtime/fetch-transport.mjs";const x={MODEL_ID:"mediapipe-face-detector",MODEL_URL:"https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/latest/blaze_face_short_range.tflite?generation=1682480001393569",MODEL_VERSION:"blaze-face-short-range-float16-generation-1682480001393569",MODEL_BYTES:229746,RUNTIME_VERSION:"1.0.1",BUNDLE_URL:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/vision_bundle.js",WASM_URL:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/wasm",RUNTIME_BYTES:12235800,PRECISIONS:{fp16:{size:12465546,weightsSize:229746,runtimeBytes:12235800,supportedDevices:["wasm"],modelKeys:["blaze_face_short_range.tflite"],modelQuantization:"float16",runtimePrecision:"float32"}}},R={supportAcceleration:!0,deviceRequirements:{version:1,workload:"media",level:1,configurations:[{precision:"fp16",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"}]},contractVersion:"1.0",model:{variant:{id:"short-range",name:"Short-range"},family:{id:"mediapipe-face-detector",name:"MediaPipe BlazeFace",version:null},providerAvatarUrl:"https://assets.localai.tools/samples/v1/provider-avatars/284815942-b9075c617dacbba1.jpg",id:"mediapipe-face-detector",displayName:"MediaPipe BlazeFace — Short-Range Face Detector",provider:"Google",providerUrl:"https://ai.google.dev/edge/mediapipe",license:"Apache-2.0",licenseUrl:"https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE",lastUpdated:"2023-04-26T03:33:21.000Z",sourceRepository:"google-ai-edge/mediapipe",repository:"mediapipe-models/face_detector/blaze_face_short_range",artifactRevision:"blaze-face-short-range-float16-generation-1682480001393569",artifactLastUpdated:"2023-04-26T03:33:21.000Z",task:"face-detection",description:"Find nearby faces in a still image. Returns bounding boxes, confidence scores, and six facial landmarks; it does not identify who a person is.",intendedUses:["Locating faces in selfies and short-range camera images.","Driving non-identifying overlays or downstream face-processing UI."],limitations:["Designed for short-range faces, typically within roughly two metres of the camera.","Small, occluded, rotated, poorly lit, or profile faces can be missed.","It detects faces but does not identify people or infer identity, emotion, health, or demographics.","Do not use detection results for biometric identification or consequential decisions."],releasedAt:null,releaseDateSourceUrl:null,releaseDateStatus:"unknown",releaseDateNotes:"Exact original checkpoint public release date has not been verified. Repository creation, training, paper, artifact conversion and update dates are not release evidence.",sourceRepositoryCreatedAt:"2019-06-13T19:16:41Z",sourceRepositoryCreatedAtSourceUrl:"https://api.github.com/repos/google-ai-edge/mediapipe"},runtime:{engine:{name:"MediaPipe Tasks Vision",version:x.RUNTIME_VERSION,backend:"WASM CPU",workerBridge:"classic-worker-inside-module-worker"},precisions:x.PRECISIONS},input:{description:"Provide either one browser blob URL or one raw RGBA frame, selected by generateConfig.useImageConversion.",alternatives:[{name:"image blob",fields:[{name:"image_blob_url",type:"string(blob URL)",required:!0,minLength:1,format:"blob-url",description:"Default path; fetched and decoded inside the worker.",label:"Input image URL"}]},{name:"raw RGBA frame",fields:[{name:"image_data",type:"{ data: Uint8ClampedArray, width: integer, height: integer }",required:!0,description:"Realtime path without blob encoding or image decoding.",label:"Image pixels (RGBA)"}]},{name:"image_file",fields:[{name:"image",type:"Uint8Array",required:!0,label:"Original image",accept:"image/jpeg,image/png",maxItems:20971520}]}]},config:{model:[{name:"minDetectionConfidence",type:"number",default:.5,minimum:0,maximum:1,description:"Minimum confidence retained by MediaPipe.",ui:{group:"advanced",effect:"Lower values keep more possible detections and false positives. Higher values are stricter but can miss real subjects."},label:"Min Detection Confidence",boundsSource:"worker-contract"}],generation:[{name:"useImageConversion",type:"boolean",default:!0,description:"True accepts image_blob_url and performs browser image decoding; false requires raw image_data RGBA pixels.",ui:{group:"advanced",effect:"On decodes the supported image URL input in the worker. Off requires raw pixel data supplied by the caller. This changes input handling, not model precision."},label:"Use Image Conversion",enum:[!0,!1],options:[{label:"On",value:!0},{label:"Off",value:!1}]},{name:"returnVisualization",label:"Return visualization",type:"boolean",default:!0,enum:[!1,!0],options:[{label:"Native data only",value:!1},{label:"Include visual result",value:!0}],description:"Adds a self-contained SVG presentation image alongside the unchanged native model fields.",ui:{group:"basic",effect:"When enabled, draws model predictions or presents generated media and text. Adds CPU postprocessing time and image bytes. It does not change model predictions."}}]},output:{description:"MediaPipe detections in source-image pixel coordinates.",fields:[{name:"detections",type:"Array<{ boundingBox, categories, keypoints }>",required:!0},{name:"image",type:"{ width: integer, height: integer }",required:!0},{name:"device",type:"string",required:!0},{name:"visualization",type:"object",required:!1,description:"Optional presentation image when returnVisualization is true. Contains mimeType (image/svg+xml), data (self-contained SVG string), width and height. Native output fields are preserved."}],example:{detections:[{boundingBox:{originX:100,originY:80,width:220,height:220,angle:0},categories:[{index:0,score:.98,categoryName:"face",displayName:""}],keypoints:[{x:.42,y:.38,label:"right eye",score:0}]}],image:{width:640,height:480},device:"wasm"}},operations:["checkModelSupports","init","download","generate","clearMemory"],benchmark:{report:"benchmarks/mediapipe-face-detector.json",testedAt:"2026-09-09T06:05:00.000Z",fixture:{file:"mediapipe-face-test.jpeg",source:"https://raw.githubusercontent.com/google-ai-edge/mediapipe-samples/7f3cf17410db91f8e084a46f7517df15bce3479a/examples/face_detector/ios/FaceDetectorTests/testImg.jpeg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/mediapipe-face-test.jpeg",size:251136,sha1:"531674bd36742b56558d7879cc3c8461f7ddda31",width:1280,height:853,license:"Apache-2.0",licenseUrl:"https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE",sourceRevision:"google-ai-edge/mediapipe-samples@7f3cf17410db91f8e084a46f7517df15bce3479a"},environment:"Codex in-app Chromium 151 on macOS; MediaPipe Tasks Vision 1.0.1 WASM CPU",invalidatedBy:["model artifact generation change","MediaPipe Tasks Vision version change","fixture or quality-gate change","browser/backend behavior change"],results:[{precision:"fp16",device:"wasm",status:"pass",runtime:{loadMs:127.2,inferenceMs:43.1,totalMs:170.3,grade:"excellent"},quality:{grade:"pass",expectedDetectionCount:2,actualDetectionCount:2,minimumScore:.925397515296936}}]},samples:[{id:"standard",label:"Try sample image",description:"Standard sample for MediaPipe BlazeFace — Short-Range Face Detector.",userInput:{},assets:[{field:"image_blob_url",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/mediapipe-face-test.jpeg",file:"model-samples/mediapipe-face-test.jpeg",mediaType:"image/jpeg",size:251136,sha1:"531674bd36742b56558d7879cc3c8461f7ddda31",encoding:"blob-url",width:1280,height:853}],modelConfig:{},generateConfig:{useImageConversion:!0},source:"https://raw.githubusercontent.com/google-ai-edge/mediapipe-samples/7f3cf17410db91f8e084a46f7517df15bce3479a/examples/face_detector/ios/FaceDetectorTests/testImg.jpeg",license:"Apache-2.0",fixture:{file:"model-samples/mediapipe-face-test.jpeg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/mediapipe-face-test.jpeg",size:251136,sha1:"531674bd36742b56558d7879cc3c8461f7ddda31"},benchmarkReport:"benchmarks/mediapipe-face-detector.json"}]};j(globalThis).configure(R);const W={minDetectionConfidence:.5};let Y=W;function K(e,u){const{minDetectionConfidence:l}={...u,...e};if(!Number.isFinite(l)||l<0||l>1)throw new Error("modelConfig.minDetectionConfidence must be from 0 through 1.");return{minDetectionConfidence:l}}function ie(){let e,u;const l=(g,o,s)=>self.postMessage({id:g,type:o,data:s});self.onmessage=async({data:g})=>{const{id:o,type:s,data:h}=g;try{if(s==="init"){e?.close(),self.Vision||importScripts(h.bundleUrl);const m=await Vision.FilesetResolver.forVisionTasks(h.wasmUrl);e=await Vision.FaceDetector.createFromOptions(m,{baseOptions:{modelAssetBuffer:new Uint8Array(h.model),delegate:"CPU"},runningMode:"IMAGE",minDetectionConfidence:h.minDetectionConfidence}),u={minDetectionConfidence:h.minDetectionConfidence},l(o,"result",{status:"success"})}else if(s==="generate"){if(!e)throw new Error("Call init before generate.");Object.keys(h.options).some(d=>h.options[d]!==u[d])&&(await e.setOptions(h.options),u=h.options);const m=new Uint8ClampedArray(h.pixels),f=e.detect(new ImageData(m,h.width,h.height));l(o,"result",{detections:f.detections.map(d=>({boundingBox:{originX:d.boundingBox.originX,originY:d.boundingBox.originY,width:d.boundingBox.width,height:d.boundingBox.height,angle:d.boundingBox.angle??0},categories:d.categories.map(n=>({index:n.index,score:n.score,categoryName:n.categoryName||"face",displayName:n.displayName||""})),keypoints:d.keypoints.map(n=>({x:n.x,y:n.y,label:n.label??"",score:n.score??0}))}))})}else if(s==="clear")e?.close(),e=null,l(o,"result",{status:"success"});else throw new Error(`Unknown bridge operation: ${s}`)}catch(m){l(o,"error",{message:m instanceof Error?m.message:String(m)})}}}const Z=URL.createObjectURL(new Blob([`// BEGIN LOCALAI MODEL BACKUP FALLBACK (generated by scripts/model-backup/install-workers.mjs)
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
`,`(${ie.toString()})();`],{type:"text/javascript"})),J=new Worker(Z);URL.revokeObjectURL(Z);const F=new Map;let P=!1,V=!1,H=!1,C,Q,ee;J.addEventListener("message",({data:e})=>{const u=F.get(e.id);u&&(F.delete(e.id),e.type==="error"?u.reject(new Error(e.data.message)):u.resolve(e.data))});function X(e,u,l=[]){const g=crypto.randomUUID();return new Promise((o,s)=>{F.set(g,{resolve:o,reject:s}),J.postMessage({id:g,type:e,data:u},l)})}function U(e,u,l){j(self).postMessage({requestId:e,type:u,data:l})}async function te(e){if(C)return C;const u=await caches.open("webai-mediapipe-model-cache-v1"),l=await u.match(x.MODEL_URL);if(l)return C=new Uint8Array(await l.arrayBuffer()),C;const g=await fetch(x.MODEL_URL);if(!g.ok)throw new Error(`Model download failed: ${g.status} ${g.statusText}`);const o=g.clone(),s=Number(g.headers.get("content-length"))||x.MODEL_BYTES,h=g.body.getReader(),m=[];let f=0;for(;;){const{done:n,value:a}=await h.read();if(n)break;m.push(a),f+=a.byteLength,e?.({status:"progress",loaded:f,total:s,progress:s?f/s*100:0})}await u.put(x.MODEL_URL,o),C=new Uint8Array(f);let d=0;for(const n of m)C.set(n,d),d+=n.byteLength;return C}async function se(e,u){const l=await fetch(e);if(!l.ok)throw new Error(`Image fetch failed: ${l.status}`);const g=await createImageBitmap(await l.blob());try{const o=new OffscreenCanvas(g.width,g.height),s=o.getContext("2d",{willReadFrequently:!0});s.drawImage(g,0,0);const h=s.getImageData(0,0,g.width,g.height);return u?.enabled&&(u.decodedCanvas=o),{pixels:h.data,width:g.width,height:g.height}}finally{g.close()}}j(self).addEventListener("message",async({data:e={}})=>{const{requestId:u,type:l,data:g}=e;try{if(l==="checkModelSupports")U(u,l,{manifest:R,supportedModes:["webai"],supportedPrecisions:Object.keys(x.PRECISIONS),supportedPrecisionsDevicesMap:x.PRECISIONS,doesSupportStreamGeneration:!1,externalInterrupt:!0,workerVersion:"v4",transformersJsVersion:null,runtimeName:"MediaPipe Tasks Vision",runtimeVersion:x.RUNTIME_VERSION,cacheModelId:R.model.repository});else if(l==="init"){if(V||H)throw new Error("Worker is busy.");const o=g?.precision??"fp16",s=g?.device??"wasm",h=x.PRECISIONS[o];if(!h)throw new Error(`Unsupported precision: ${o}`);if(!h.supportedDevices.includes(s))throw new Error(`Unsupported device: ${s}`);const m=K(g?.modelConfig,W);V=!0,P=!1;try{const d=(await te(c=>U(u,"downloadProgress",c))).slice(),n=await ae("@mediapipe/tasks-vision@1.0.1","vision_bundle.js","vision_wasm_internal.wasm"),a=n?.wasmUrl.replace(/\/$/,"")??x.WASM_URL;await X("init",{bundleUrl:n?.entry??x.BUNDLE_URL,wasmUrl:a,model:d.buffer,...m},[d.buffer]),Y=m,Q=o,ee=s,P=!0,U(u,l,{status:"success",precision:o,device:s})}finally{V=!1}}else if(l==="download"){const o=g?.precision??"fp16";if(!x.PRECISIONS[o])throw new Error(`Unsupported precision: ${o}`);await te(s=>U(u,"downloadProgress",s)),U(u,l,{status:"success"})}else if(l==="generate"){if(!P)throw new Error("Call init before generate.");if(H)throw new Error("Generation already in progress.");await re(g,"image_blob_url",async o=>{oe(o);const s=K(o?.modelConfig,Y),h=o?.userInput,m=Object.hasOwn(o?.generateConfig??{},"useImageConversion")?o.generateConfig.useImageConversion:!0;if(typeof m!="boolean")throw new Error("generateConfig.useImageConversion must be boolean.");if(!h||Object.keys(h).filter(a=>h[a]!=null).length!==1)throw new Error("userInput must contain exactly one supported image input.");const f=h.image_data,d=typeof h.image_blob_url=="string"&&h.image_blob_url.startsWith("blob:"),n=f&&(f.data instanceof Uint8ClampedArray||f.data instanceof Uint8Array)&&Number.isInteger(f.width)&&f.width>0&&Number.isInteger(f.height)&&f.height>0&&f.data.byteLength===f.width*f.height*4;if(m?!d:!n)throw new Error(m?"useImageConversion=true requires image_blob_url.":"useImageConversion=false requires raw image_data.");H=!0;try{const a=j(self).accelerated?q.get(o):void 0,c=m?await se(h.image_blob_url,a):{pixels:new Uint8ClampedArray(f.data.buffer,f.data.byteOffset,f.data.byteLength),width:f.width,height:f.height},w=c.pixels.byteOffset===0&&c.pixels.byteLength===c.pixels.buffer.byteLength?c.pixels:c.pixels.slice(),b=await X("generate",{pixels:w.buffer,width:c.width,height:c.height,options:s},[w.buffer]);U(u,"generated",{status:"success",result:await ce({...b,image:{width:c.width,height:c.height},device:ee,precision:Q},o)})}finally{q.delete(o),H=!1}})}else if(l==="clearMemory")await X("clear",{}),C=null,P=!1,U(u,l,{status:"success"});else throw new Error(`Unknown operation: ${l}`)}catch(o){U(u,"error",{message:o instanceof Error?o.message:String(o),context:l})}}),j(self).postMessage({type:"worker initialized",data:{success:!0,workerVersion:"v4",modelId:x.MODEL_ID,runtimeName:"MediaPipe Tasks Vision",runtimeVersion:x.RUNTIME_VERSION}});const q=new WeakMap;function oe(e){if(!e||typeof e!="object")return;const u=e.generateConfig?.returnVisualization;if(u!==void 0&&typeof u!="boolean")throw Error("generateConfig.returnVisualization must be boolean");const l=e.userInput?.image_data,g=u!==!1&&l?.data?{width:l.width,height:l.height,data:new Uint8ClampedArray(l.data)}:void 0;q.set(e,{enabled:u!==!1,imageInput:g}),e.generateConfig&&Object.hasOwn(e.generateConfig,"returnVisualization")&&(e.generateConfig={...e.generateConfig},delete e.generateConfig.returnVisualization)}async function ce(e,u){const l=q.get(u);if(!l?.enabled)return e;const g=performance.now(),o=t=>String(t??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[r]),s=["#55b8ff","#fdc85d","#69dcae","#ee8bce","#ad9bff","#ff9478"],h=u?.userInput??{},m=l.imageInput??h.image??h.image_blob_url??h.image_data;let f,d="",n=Number(e.width??e.image?.width)||800,a=Number(e.height??e.image?.height)||600;const c=async t=>{const r=new Uint8Array(await t.arrayBuffer());let i="";for(let p=0;p<r.length;p+=8192)i+=String.fromCharCode(...r.subarray(p,p+8192));return"data:"+t.type+";base64,"+btoa(i)},w=async(t,r,i)=>{const p=new OffscreenCanvas(r,i);return p.getContext("2d").putImageData(new ImageData(t,r,i),0,0),c(await p.convertToBlob({type:"image/png"}))};try{if(l.decodedCanvas)d=await c(await l.decodedCanvas.convertToBlob({type:"image/png"}));else if(typeof m=="string"){const t=await fetch(m);if(!t.ok)throw Error("Could not read visualization input image");f=await createImageBitmap(await t.blob(),{imageOrientation:"from-image"})}else m?.data&&m.width&&m.height&&(f=await createImageBitmap(new ImageData(new Uint8ClampedArray(m.data),m.width,m.height)));if(f){n=f.width,a=f.height;const t=new OffscreenCanvas(n,a);t.getContext("2d").drawImage(f,0,0),d=await c(await t.convertToBlob({type:"image/png"}))}}finally{f?.close()}const b=[];d&&b.push('<image width="'+n+'" height="'+a+'" href="'+d+'"/>');const _=Math.max(12,Math.round(n/50)),k=(t,r,i,p="#fff")=>'<text x="'+t+'" y="'+r+'" fill="'+p+'" font-family="sans-serif" font-size="'+_+'" stroke="#111" stroke-width="3" paint-order="stroke">'+o(i)+"</text>",A=(t,r,i=!1)=>{const p=Number(t.x??t[0])*(i?n:1),y=Number(t.y??t[1])*(i?a:1);return!Number.isFinite(p)||!Number.isFinite(y)||t.visible===!1||t.visibility===0?"":'<circle cx="'+p+'" cy="'+y+'" r="'+Math.max(3,n/180)+'" fill="'+r+'" stroke="#fff"/>'},B=async(t,r)=>{if(!t?.data||!t.width||!t.height)return;const i=t.data,p=new Uint8ClampedArray(t.width*t.height*4);if(i.length!==t.width*t.height)throw Error("Invalid visualization mask size");const y=r.replace("#","").match(/\w\w/g).map(M=>parseInt(M,16));for(let M=0;M<i.length;M++)p.set([y[0],y[1],y[2],i[M]?150:0],M*4);b.push('<image width="'+n+'" height="'+a+'" href="'+await w(p,t.width,t.height)+'"/>')};for(const[t,r]of(Array.isArray(e.segments)?e.segments:[]).entries())await B(r.mask,s[t%s.length]),b.push(k(12,(t+1)*(_+6),r.label,s[t%s.length]));if(e.mask?.data&&await B(e.mask,s[0]),(ArrayBuffer.isView(e.mask)||Array.isArray(e.mask))&&await B({data:e.mask,width:e.width,height:e.height},s[0]),e.candidates?.length){const t=e.candidates[e.bestIndex??0];await B(t.mask??t,s[0])}if(e.alpha&&e.width&&e.height){const t=e.maskWidth??e.width,r=e.maskHeight??e.height,i=new Uint8ClampedArray(t*r*4);if(e.alpha.length!==t*r)throw Error("Invalid alpha visualization dimensions");for(let p=0;p<e.alpha.length;p++){const y=Math.round(Math.max(0,Math.min(1,e.alpha[p]))*255);i.set([85,184,255,y],p*4)}b.push('<image width="'+n+'" height="'+a+'" href="'+await w(i,t,r)+'"/>')}const D=(t,r,i,p)=>{for(const[y,M]of r){const S=t[y],I=t[M];if(!S||!I||S.visible===!1||I.visible===!1)continue;const N=Number(S.x)*(p?n:1),L=Number(S.y)*(p?a:1),T=Number(I.x)*(p?n:1),$=Number(I.y)*(p?a:1);[N,L,T,$].every(Number.isFinite)&&b.push('<line x1="'+N+'" y1="'+L+'" x2="'+T+'" y2="'+$+'" stroke="'+i+'" stroke-width="'+Math.max(2,n/350)+'"/>')}},z=e.detections??e.persons??[];(e.detections||e.persons)&&!z.length&&b.push(k(12,_+12,"No detections at the selected threshold"));for(const[t,r]of z.entries()){const i=r.box,p=r.boundingBox,y=R.model.id==="yolox-m-litert",M=y?n:1,S=y?a:1,I=(i?.xmin??i?.x1??p?.originX??0)*M,N=(i?.ymin??i?.y1??p?.originY??0)*S,L=(i?(i.xmax??i.x2)-(i.xmin??i.x1):p?.width??0)*M,T=(i?(i.ymax??i.y2)-(i.ymin??i.y1):p?.height??0)*S,$=s[t%s.length];[I,N,L,T].every(Number.isFinite)&&L>0&&T>0&&b.push('<rect x="'+I+'" y="'+N+'" width="'+L+'" height="'+T+'" fill="none" stroke="'+$+'" stroke-width="'+Math.max(2,n/300)+'"/>');const G=r.score??r.categories?.[0]?.score;b.push(k(Math.max(4,I),Math.max(_+4,N-5),(r.label||r.categories?.[0]?.categoryName||(R.model.id.includes("face")?"Face":e.persons?"Person":"Object"))+(Number.isFinite(G)?" · "+(G*100).toFixed(1)+"%":""),$)),r.keypoints&&D(r.keypoints,[[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16],[0,1],[0,2],[1,3],[2,4]],$,!!p);for(const ne of r.keypoints??[])b.push(A(ne,$,!!p))}e.keypoints&&D(e.keypoints,[[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[1,8],[8,9],[9,10],[1,11],[11,12],[12,13],[1,0],[0,14],[14,16],[0,15],[15,17]],s[0],!0);for(const t of e.keypoints??[])b.push(A(t,s[0],!0));for(const[t,r]of(e.landmarks??[]).entries()){const i=s[t%s.length];for(const[p,y]of[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]])r[p]&&r[y]&&b.push('<line x1="'+r[p].x*n+'" y1="'+r[p].y*a+'" x2="'+r[y].x*n+'" y2="'+r[y].y*a+'" stroke="'+i+'" stroke-width="2"/>');r.forEach(p=>b.push(A(p,i,!0)))}let O=e.depth_blob_url??e.result;if(typeof O=="string"&&/^(blob:|data:image\/)/.test(O)){const t=await fetch(O);if(!t.ok)throw Error("Could not read result image");b.push('<image width="'+n+'" height="'+a+'" href="'+await c(await t.blob())+'"/>')}else if(e.data&&e.width&&e.height){const t=e.channels??3,r=new Uint8ClampedArray(e.width*e.height*4);for(let i=0;i<e.width*e.height;i++)r.set([e.data[i*t],e.data[i*t+1],e.data[i*t+2],t===4?e.data[i*t+3]:255],i*4);b.push('<image width="'+n+'" height="'+a+'" href="'+await w(r,e.width,e.height)+'"/>')}const E=e.predictions;Array.isArray(E)&&E.slice(0,10).forEach((t,r)=>{const i=r*(_*2+10)+_+12;b.push('<rect x="0" y="'+(i-_)+'" width="'+n+'" height="'+(_*2+6)+'" fill="#111827" fill-opacity=".85"/>'),b.push(k(12,i,t.label+" · "+(t.score*100).toFixed(1)+"%")),b.push('<rect x="12" y="'+(i+6)+'" width="'+Math.max(0,Math.min(1,t.score))*(n-24)+'" height="5" fill="'+s[r%s.length]+'"/>')});const v=e.text??(typeof e.result=="string"&&!/^(blob:|data:)/.test(e.result)?e.result:void 0);if(typeof v=="string"){const t=v.split(/\s+/),r=[];let i="";for(const y of t)(i+" "+y).length>70&&(r.push(i),i=""),i+=(i?" ":"")+y;i&&r.push(i);const p=a;a+=(r.length+2)*(_+8),b.push('<rect x="0" y="'+p+'" width="'+n+'" height="'+(a-p)+'" fill="#111827"/>'),r.forEach((y,M)=>b.push(k(12,p+(M+1)*(_+8),y)))}return{...e,visualization:{postprocessMs:performance.now()-g,mimeType:"image/svg+xml",width:n,height:a,data:'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+n+'" height="'+a+'" viewBox="0 0 '+n+" "+a+'"><rect width="100%" height="100%" fill="#111827"/>'+b.join("")+"</svg>"}}}(function(e){if(typeof e.fetch!="function")return;e.__localaiModelBackupPinned&&typeof R<"u"&&Object.assign(e.__localaiModelBackupPinned,{repository:R.model.repository,revision:R.model.artifactRevision});function u(o){const s=o.XMLHttpRequest;if(typeof s!="function"||s.localaiModelBackup)return;const h=f=>{const d=new URL(f,o.location?.href),n="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(d.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(d.pathname))return`${n}runtime/v2/${d.hostname}${d.pathname}${d.search}`;const a=d.hostname==="huggingface.co"&&d.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!a)return null;const c=o.__localaiModelBackupPinned,w=/^[a-f0-9]{40}$/i.test(a[2])?a[2]:c?.repository===a[1]?c.revision:null;return w&&/^[a-f0-9]{40}$/i.test(w)?`${n}hf/${a[1]}/${w}/${a[3]}`:null};class m extends s{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const d=n=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes(n.type)&&n.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes(n.type)||n.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const c=h(this._backupSource);if(c){n.stopImmediatePropagation();try{this._retryBackup(c)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const n of["readystatechange","error","timeout","load","loadend"])this.addEventListener(n,d,!0)}open(d,n,a=!0,c,w){return this._backupMethod=String(d).toUpperCase(),this._backupSource=String(n),this._backupAsync=a,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(d,n,a,c,w)}setRequestHeader(d,n){return this._backupHeaders.set(String(d).toLowerCase(),n),super.setRequestHeader(d,n)}_retryBackup(d){const n=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,d,this._backupAsync),this.responseType=n,this.withCredentials=!1;for(const[a,c]of this._backupHeaders)["accept","range","if-range"].includes(a)&&super.setRequestHeader(a,c);super.send(null)}send(d=null){if(this._backupAsync)return super.send(d);let n;try{if(super.send(d),this.status>0&&this.status<400)return;n=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(c){n=c}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw n;const a=h(this._backupSource);if(!a)throw n;try{if(this._retryBackup(a),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(c){throw new AggregateError([n,c],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}o.XMLHttpRequest=m}if(u(e),e.fetch.localaiModelBackup)return;function l(o=globalThis.fetch.bind(globalThis),s){const h=globalThis,m="https://assets.localai.tools/models/backup/v1/";async function f(n){const a=new URL(n);if(["cdn.jsdelivr.net","esm.sh"].includes(a.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(a.pathname))return`${m}runtime/v2/${a.hostname}${a.pathname}${a.search}`;const c=a.hostname==="huggingface.co"&&a.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(c)return`${m}hf/${c[1]}/${c[2]}/_files.v2.json`;const w=a.hostname==="huggingface.co"&&a.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(w){const k=/^[a-f0-9]{40}$/i.test(w[2])?w[2]:s?.repository.replace(/^https:\/\/huggingface.co\//,"")===w[1]&&/^[a-f0-9]{40}$/i.test(s.revision)?s.revision:null;return k?`${m}hf/${w[1]}/${k}/${w[3]}`:null}if(!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(a.hostname)||!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(a.pathname)&&!a.hostname.startsWith("drive."))return null;a.hash="";const b=Array.from(new Uint8Array(await h.crypto.subtle.digest("SHA-256",new TextEncoder().encode(a.href))),k=>k.toString(16).padStart(2,"0")).join(""),_=encodeURIComponent(decodeURIComponent(a.pathname.split("/").pop()||"artifact"));return`${m}url/${b}/${_}`}async function d(n,a){const c=new Request(n,a);if(!["GET","HEAD"].includes(c.method))return o(n,a);let w;try{w=await f(c.url)}catch{return o(n,a)}if(!w)return o(n,a);const b=()=>{if(c.signal.aborted)throw c.signal.reason??new DOMException("Aborted","AbortError")},_=async(E=0)=>{b();const v=new Headers;for(const r of["accept","range","if-range"])c.headers.has(r)&&v.set(r,c.headers.get(r));if(E){const r=c.headers.get("range"),i=r?.match(/^bytes=(\d+)-(\d*)$/);if(r&&!i)throw new Error("Cannot resume a nonstandard model byte range");v.set("range",`bytes=${Number(i?.[1]??0)+E}-${i?.[2]??""}`)}const t=await o(w,{method:c.method,headers:v,signal:c.signal,credentials:"omit",redirect:"follow"});if(!t.ok)throw new Error(`Model backup download failed (${t.status})`);if(E){const r=Number(c.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+E;if(t.status!==206||!t.headers.get("content-range")?.startsWith(`bytes ${r}-`))throw await t.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return t};let k;try{if(k=await o(n,a),b(),!k.ok)throw new Error(`Upstream model download failed (${k.status})`)}catch(E){b();try{return await _()}catch(v){throw new AggregateError([E,v],"Both original model source and LocalAI backup failed")}}if(c.method==="HEAD"||!k.body)return k;let A=k.body.getReader(),B=0,D=!1;const z=new ReadableStream({async pull(E){try{b();let v;try{v=await A.read()}catch(t){if(b(),D)throw t;D=!0;try{A=(await _(B)).body.getReader(),v=await A.read()}catch(r){throw new AggregateError([t,r],"Original model transfer and backup resume failed")}}v.done?E.close():(B+=v.value.byteLength,E.enqueue(v.value))}catch(v){E.error(v)}},cancel(E){return A.cancel(E)}}),O=new Response(z,{status:k.status,statusText:k.statusText,headers:k.headers});return Object.defineProperty(O,"url",{value:k.url||c.url}),O}return Object.assign(d,{localaiModelBackup:!0})}function g(o,s){return l()(o,s)}e.fetch=l(e.fetch.bind(e),typeof R>"u"?void 0:{repository:R.model.repository,revision:R.model.artifactRevision})})(globalThis);
