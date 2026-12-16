import{inferencePort as P}from"./runtime/inference-port.mjs";import{localBridgeRuntime as ae}from"./runtime/local-transformers-runtime.mjs";import{readEncodedImage as re,withEncodedImageUrl as ie}from"./runtime/encoded-image-input.mjs";import"./runtime/fetch-transport.mjs";const x={MODEL_ID:"mediapipe-hand-landmarker",MODEL_URL:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task?generation=1682480005356399",MODEL_VERSION:"hand-landmarker-float16-generation-1682480005356399",MODEL_BYTES:7819105,RUNTIME_VERSION:"1.0.1",BUNDLE_URL:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/vision_bundle.js",WASM_URL:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/wasm",RUNTIME_BYTES:12235800,PRECISIONS:{fp16:{size:20054905,weightsSize:7819105,runtimeBytes:12235800,supportedDevices:["wasm"],modelKeys:["hand_landmarker.task"],modelQuantization:"float16",runtimePrecision:"float32"}}},C={supportAcceleration:!0,deviceRequirements:{version:1,workload:"media",level:1,configurations:[{precision:"fp16",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"}]},contractVersion:"1.0",model:{variant:{id:"standard",name:"Standard"},family:{id:"mediapipe-hand-landmarker",name:"MediaPipe Hand Landmarker",version:null},providerAvatarUrl:"https://assets.localai.tools/samples/v1/provider-avatars/284815942-b9075c617dacbba1.jpg",id:"mediapipe-hand-landmarker",displayName:"MediaPipe Hand Landmarker",provider:"Google",providerUrl:"https://ai.google.dev/edge/mediapipe",license:"Apache-2.0",licenseUrl:"https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE",lastUpdated:"2023-04-26T03:33:21.000Z",sourceRepository:"google-ai-edge/mediapipe",repository:"mediapipe-models/hand_landmarker/hand_landmarker",artifactRevision:"hand-landmarker-float16-generation-1682480005356399",artifactLastUpdated:"2023-04-26T03:33:21.000Z",task:"hand-landmark-detection",description:"Locate hands and 21 landmarks on each detected hand in a still image. Returns image and world-coordinate landmarks plus left/right-hand predictions; it does not recognize sign language.",intendedUses:["Gesture interfaces and hand-overlay prototypes.","Extracting hand geometry for non-consequential interaction or analysis."],limitations:["Hands that are small, cropped, occluded, blurred, poorly lit, or in unusual poses can be missed or receive inaccurate landmarks.","Left/right handedness can be unreliable for mirrored or ambiguous images.","World landmarks are model estimates, not calibrated physical measurements.","Do not use landmarks or handedness for identity, medical, safety, or other consequential decisions."],releasedAt:null,releaseDateSourceUrl:null,releaseDateStatus:"unknown",releaseDateNotes:"Exact original checkpoint public release date has not been verified. Repository creation, training, paper, artifact conversion and update dates are not release evidence.",sourceRepositoryCreatedAt:"2019-06-13T19:16:41Z",sourceRepositoryCreatedAtSourceUrl:"https://api.github.com/repos/google-ai-edge/mediapipe"},runtime:{engine:{name:"MediaPipe Tasks Vision",version:x.RUNTIME_VERSION,backend:"WASM CPU",workerBridge:"classic-worker-inside-module-worker"},precisions:x.PRECISIONS},input:{description:"Provide either one browser blob URL or one raw RGBA frame, selected by generateConfig.useImageConversion.",alternatives:[{name:"image blob",fields:[{name:"image_blob_url",type:"string(blob URL)",required:!0,minLength:1,format:"blob-url",description:"Default path; fetched and decoded inside the worker.",label:"Input image URL"}]},{name:"raw RGBA frame",fields:[{name:"image_data",type:"{ data: Uint8ClampedArray, width: integer, height: integer }",required:!0,description:"Realtime path without blob encoding or image decoding.",label:"Image pixels (RGBA)"}]},{name:"image_file",fields:[{name:"image",type:"Uint8Array",required:!0,label:"Original image",accept:"image/jpeg,image/png",maxItems:20971520}]}]},config:{model:[{name:"numHands",type:"integer",default:2,minimum:1,maximum:4,description:"Maximum hands returned.",ui:{group:"basic",effect:"Lower values limit output to fewer hands. Higher values allow more hands to be processed and can increase work; they do not create detections when no hands are visible."},label:"Num Hands",boundsSource:"worker-contract"},{name:"minHandDetectionConfidence",type:"number",default:.5,minimum:0,maximum:1,description:"Sets the confidence required to accept a hand detection.",ui:{group:"advanced",effect:"Lower values accept more uncertain hands and possible false positives. Higher values can reject partially visible or difficult hands."},label:"Min Hand Detection Confidence",boundsSource:"worker-contract"},{name:"minHandPresenceConfidence",type:"number",default:.5,minimum:0,maximum:1,description:"Sets the confidence required for hand presence in the landmark stage.",ui:{group:"advanced",effect:"Lower values accept less certain landmark results. Higher values reject uncertain hands and may reduce the number of returned landmark sets."},label:"Min Hand Presence Confidence",boundsSource:"worker-contract"}],generation:[{name:"useImageConversion",type:"boolean",default:!0,description:"True accepts image_blob_url and performs browser image decoding; false requires raw image_data RGBA pixels.",ui:{group:"advanced",effect:"On decodes the supported image URL input in the worker. Off requires raw pixel data supplied by the caller. This changes input handling, not model precision."},label:"Use Image Conversion",enum:[!0,!1],options:[{label:"On",value:!0},{label:"Off",value:!1}]},{name:"returnVisualization",label:"Return visualization",type:"boolean",default:!0,enum:[!1,!0],options:[{label:"Native data only",value:!1},{label:"Include visual result",value:!0}],description:"Adds a self-contained SVG presentation image alongside the unchanged native model fields.",ui:{group:"basic",effect:"When enabled, draws model predictions or presents generated media and text. Adds CPU postprocessing time and image bytes. It does not change model predictions."}}]},output:{description:"Per-hand handedness and 21-point image/world landmark arrays.",fields:[{name:"handednesses",type:"Array<Array<Category>>",required:!0},{name:"landmarks",type:"Array<Array<{x,y,z,visibility}>>",required:!0},{name:"worldLandmarks",type:"Array<Array<{x,y,z,visibility}>>",required:!0},{name:"image",type:"{ width: integer, height: integer }",required:!0},{name:"visualization",type:"object",required:!1,description:"Optional presentation image when returnVisualization is true. Contains mimeType (image/svg+xml), data (self-contained SVG string), width and height. Native output fields are preserved."}],example:{handednesses:[[{categoryName:"Right",score:.98,index:1,displayName:"Right"}]],landmarks:[[{x:.5,y:.7,z:0,visibility:0}]],worldLandmarks:[[{x:.01,y:.02,z:-.03,visibility:0}]],image:{width:640,height:480},device:"wasm"}},operations:["checkModelSupports","init","download","generate","clearMemory"],benchmark:{report:"benchmarks/mediapipe-hand-landmarker.json",testedAt:"2026-09-09T06:08:00.000Z",fixture:{file:"mediapipe-hand-test.jpg",source:"https://raw.githubusercontent.com/google-ai-edge/mediapipe-samples/7f3cf17410db91f8e084a46f7517df15bce3479a/examples/hand_landmarker/android/app/src/androidTest/assets/test_image.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/mediapipe-hand-test.jpg",size:33051,sha1:"d44bc4fbfbc8587039ab32df880162dca7fe842e",width:640,height:427,license:"Apache-2.0",licenseUrl:"https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE",sourceRevision:"google-ai-edge/mediapipe-samples@7f3cf17410db91f8e084a46f7517df15bce3479a"},environment:"Codex in-app Chromium 151 on macOS; MediaPipe Tasks Vision 1.0.1 WASM CPU",invalidatedBy:["model artifact generation change","MediaPipe Tasks Vision version change","fixture or quality-gate change","browser/backend behavior change"],results:[{precision:"fp16",device:"wasm",status:"pass",runtime:{loadMs:2261.4,inferenceMs:82.6,totalMs:2344,grade:"excellent"},quality:{grade:"pass",expectedHandCount:1,actualHandCount:1,imageLandmarkCount:21,worldLandmarkCount:21,handedness:"Right",handednessScore:.703342080116272}}]},samples:[{id:"standard",label:"Try sample image",description:"Standard sample for MediaPipe Hand Landmarker.",userInput:{},assets:[{field:"image_blob_url",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/mediapipe-hand-test.jpg",file:"model-samples/mediapipe-hand-test.jpg",mediaType:"image/jpeg",size:33051,sha1:"d44bc4fbfbc8587039ab32df880162dca7fe842e",encoding:"blob-url",width:640,height:427}],modelConfig:{},generateConfig:{useImageConversion:!0},source:"https://raw.githubusercontent.com/google-ai-edge/mediapipe-samples/7f3cf17410db91f8e084a46f7517df15bce3479a/examples/hand_landmarker/android/app/src/androidTest/assets/test_image.jpg",license:"Apache-2.0",fixture:{file:"model-samples/mediapipe-hand-test.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/mediapipe-hand-test.jpg",size:33051,sha1:"d44bc4fbfbc8587039ab32df880162dca7fe842e"},benchmarkReport:"benchmarks/mediapipe-hand-landmarker.json"}]};P(globalThis).configure(C);const X={numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5};let K=X;function Y(e,l){const{numHands:d,minHandDetectionConfidence:g,minHandPresenceConfidence:s}={...l,...e};if(!Number.isInteger(d)||d<1||d>4)throw new Error("modelConfig.numHands must be an integer from 1 through 4.");for(const[o,u]of Object.entries({minHandDetectionConfidence:g,minHandPresenceConfidence:s}))if(!Number.isFinite(u)||u<0||u>1)throw new Error(`modelConfig.${o} must be from 0 through 1.`);return{numHands:d,minHandDetectionConfidence:g,minHandPresenceConfidence:s}}function se(){let e,l;const d=(g,s,o)=>self.postMessage({id:g,type:s,data:o});self.onmessage=async({data:g})=>{const{id:s,type:o,data:u}=g;try{if(o==="init"){e?.close(),self.Vision||importScripts(u.bundleUrl);const f=await Vision.FilesetResolver.forVisionTasks(u.wasmUrl);e=await Vision.HandLandmarker.createFromOptions(f,{baseOptions:{modelAssetBuffer:new Uint8Array(u.model),delegate:"CPU"},runningMode:"IMAGE",numHands:u.numHands,minHandDetectionConfidence:u.minHandDetectionConfidence,minHandPresenceConfidence:u.minHandPresenceConfidence}),l={numHands:u.numHands,minHandDetectionConfidence:u.minHandDetectionConfidence,minHandPresenceConfidence:u.minHandPresenceConfidence},d(s,"result",{status:"success"})}else if(o==="generate"){if(!e)throw new Error("Call init before generate.");Object.keys(u.options).some(t=>u.options[t]!==l[t])&&(await e.setOptions(u.options),l=u.options);const f=new Uint8ClampedArray(u.pixels),h=e.detect(new ImageData(f,u.width,u.height)),m=t=>({x:t.x,y:t.y,z:t.z,visibility:t.visibility??0}),a=t=>({index:t.index,score:t.score,categoryName:t.categoryName,displayName:t.displayName});d(s,"result",{handednesses:h.handednesses.map(t=>t.map(a)),landmarks:h.landmarks.map(t=>t.map(m)),worldLandmarks:h.worldLandmarks.map(t=>t.map(m))})}else if(o==="clear")e?.close(),e=null,d(s,"result",{status:"success"});else throw new Error(`Unknown bridge operation: ${o}`)}catch(f){d(s,"error",{message:f instanceof Error?f.message:String(f)})}}}const Z=URL.createObjectURL(new Blob([`// BEGIN LOCALAI MODEL BACKUP FALLBACK (generated by scripts/model-backup/install-workers.mjs)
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
`,`(${se.toString()})();`],{type:"text/javascript"})),J=new Worker(Z);URL.revokeObjectURL(Z);const V=new Map;let D=!1,F=!1,q=!1,I,Q,ee;J.addEventListener("message",({data:e})=>{const l=V.get(e.id);l&&(V.delete(e.id),e.type==="error"?l.reject(new Error(e.data.message)):l.resolve(e.data))});function G(e,l,d=[]){const g=crypto.randomUUID();return new Promise((s,o)=>{V.set(g,{resolve:s,reject:o}),J.postMessage({id:g,type:e,data:l},d)})}function U(e,l,d){P(self).postMessage({requestId:e,type:l,data:d})}async function te(e){if(I)return I;const l=await caches.open("webai-mediapipe-model-cache-v1"),d=await l.match(x.MODEL_URL);if(d)return I=new Uint8Array(await d.arrayBuffer()),I;const g=await fetch(x.MODEL_URL);if(!g.ok)throw new Error(`Model download failed: ${g.status} ${g.statusText}`);const s=g.clone(),o=Number(g.headers.get("content-length"))||x.MODEL_BYTES,u=g.body.getReader(),f=[];let h=0;for(;;){const{done:a,value:t}=await u.read();if(a)break;f.push(t),h+=t.byteLength,e?.({status:"progress",loaded:h,total:o,progress:o?h/o*100:0})}await l.put(x.MODEL_URL,s),I=new Uint8Array(h);let m=0;for(const a of f)I.set(a,m),m+=a.byteLength;return I}const oe={fromBlob:e=>createImageBitmap(e),async read(e){const l=await fetch(e);if(!l.ok)throw new Error(`Image fetch failed: ${l.status}`);return createImageBitmap(await l.blob())}};async function de(e,l){const d=await re(oe,e);try{const g=new OffscreenCanvas(d.width,d.height),s=g.getContext("2d",{willReadFrequently:!0});s.drawImage(d,0,0);const o=s.getImageData(0,0,d.width,d.height);return l?.enabled&&(l.decodedCanvas=g),{pixels:o.data,width:d.width,height:d.height}}finally{d.close()}}P(self).addEventListener("message",async({data:e={}})=>{const{requestId:l,type:d,data:g}=e;try{if(d==="checkModelSupports")U(l,d,{manifest:C,supportedModes:["webai"],supportedPrecisions:Object.keys(x.PRECISIONS),supportedPrecisionsDevicesMap:x.PRECISIONS,doesSupportStreamGeneration:!1,externalInterrupt:!0,workerVersion:"v4",transformersJsVersion:null,runtimeName:"MediaPipe Tasks Vision",runtimeVersion:x.RUNTIME_VERSION,cacheModelId:C.model.repository});else if(d==="init"){if(F||q)throw new Error("Worker is busy.");const s=g?.precision??"fp16",o=g?.device??"wasm",u=x.PRECISIONS[s];if(!u)throw new Error(`Unsupported precision: ${s}`);if(!u.supportedDevices.includes(o))throw new Error(`Unsupported device: ${o}`);const f=Y(g?.modelConfig,X);F=!0,D=!1;try{const m=(await te(t=>U(l,"downloadProgress",t))).slice(),a=await ae("@mediapipe/tasks-vision@1.0.1","vision_bundle.js","vision_wasm_internal.wasm");await G("init",{bundleUrl:a?.entry??x.BUNDLE_URL,wasmUrl:a?.wasmUrl.replace(/\/$/,"")??x.WASM_URL,model:m.buffer,...f},[m.buffer]),K=f,Q=s,ee=o,D=!0,U(l,d,{status:"success",precision:s,device:o})}finally{F=!1}}else if(d==="download"){const s=g?.precision??"fp16";if(!x.PRECISIONS[s])throw new Error(`Unsupported precision: ${s}`);await te(o=>U(l,"downloadProgress",o)),U(l,d,{status:"success"})}else if(d==="generate"){if(!D)throw new Error("Call init before generate.");if(q)throw new Error("Generation already in progress.");await ie(g,"image_blob_url",async s=>{ce(s);const o=Y(s?.modelConfig,K),u=s?.userInput,f=Object.hasOwn(s?.generateConfig??{},"useImageConversion")?s.generateConfig.useImageConversion:!0;if(typeof f!="boolean")throw new Error("generateConfig.useImageConversion must be boolean.");if(!u||Object.keys(u).filter(t=>u[t]!=null).length!==1)throw new Error("userInput must contain exactly one supported image input.");const h=u.image_data,m=typeof u.image_blob_url=="string"&&u.image_blob_url.startsWith("blob:"),a=h&&(h.data instanceof Uint8ClampedArray||h.data instanceof Uint8Array)&&Number.isInteger(h.width)&&h.width>0&&Number.isInteger(h.height)&&h.height>0&&h.data.byteLength===h.width*h.height*4;if(f?!m:!a)throw new Error(f?"useImageConversion=true requires image_blob_url.":"useImageConversion=false requires raw image_data.");q=!0;try{const t=P(self).accelerated?z.get(s):void 0,c=f?await de(u.image_blob_url,t):{pixels:new Uint8ClampedArray(h.data.buffer,h.data.byteOffset,h.data.byteLength),width:h.width,height:h.height},w=c.pixels.byteOffset===0&&c.pixels.byteLength===c.pixels.buffer.byteLength?c.pixels:c.pixels.slice(),b=await G("generate",{pixels:w.buffer,width:c.width,height:c.height,options:o},[w.buffer]);U(l,"generated",{status:"success",result:await le({...b,image:{width:c.width,height:c.height},device:ee,precision:Q},s),...t?{runtime:{reusedImageCanvas:!!t.decodedCanvas}}:{}})}finally{z.delete(s),q=!1}})}else if(d==="clearMemory")await G("clear",{}),I=null,D=!1,U(l,d,{status:"success"});else throw new Error(`Unknown operation: ${d}`)}catch(s){U(l,"error",{message:s instanceof Error?s.message:String(s),context:d})}}),P(self).postMessage({type:"worker initialized",data:{success:!0,workerVersion:"v4",modelId:x.MODEL_ID,runtimeName:"MediaPipe Tasks Vision",runtimeVersion:x.RUNTIME_VERSION}});const z=new WeakMap;function ce(e){if(!e||typeof e!="object")return;const l=e.generateConfig?.returnVisualization;if(l!==void 0&&typeof l!="boolean")throw Error("generateConfig.returnVisualization must be boolean");const d=e.userInput?.image_data,g=l!==!1&&d?.data?{width:d.width,height:d.height,data:new Uint8ClampedArray(d.data)}:void 0;z.set(e,{enabled:l!==!1,imageInput:g}),e.generateConfig&&Object.hasOwn(e.generateConfig,"returnVisualization")&&(e.generateConfig={...e.generateConfig},delete e.generateConfig.returnVisualization)}async function le(e,l){const d=z.get(l);if(!d?.enabled)return e;const g=performance.now(),s=n=>String(n??"").replace(/[&<>"']/g,r=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[r]),o=["#55b8ff","#fdc85d","#69dcae","#ee8bce","#ad9bff","#ff9478"],u=l?.userInput??{},f=d.imageInput??u.image??u.image_blob_url??u.image_data;let h,m="",a=Number(e.width??e.image?.width)||800,t=Number(e.height??e.image?.height)||600;const c=async n=>{const r=new Uint8Array(await n.arrayBuffer());let i="";for(let p=0;p<r.length;p+=8192)i+=String.fromCharCode(...r.subarray(p,p+8192));return"data:"+n.type+";base64,"+btoa(i)},w=async(n,r,i)=>{const p=new OffscreenCanvas(r,i);return p.getContext("2d").putImageData(new ImageData(n,r,i),0,0),c(await p.convertToBlob({type:"image/png"}))};try{if(d.decodedCanvas)m=await c(await d.decodedCanvas.convertToBlob({type:"image/png"}));else if(typeof f=="string"){const n=await fetch(f);if(!n.ok)throw Error("Could not read visualization input image");h=await createImageBitmap(await n.blob(),{imageOrientation:"from-image"})}else f?.data&&f.width&&f.height&&(h=await createImageBitmap(new ImageData(new Uint8ClampedArray(f.data),f.width,f.height)));if(h){a=h.width,t=h.height;const n=new OffscreenCanvas(a,t);n.getContext("2d").drawImage(h,0,0),m=await c(await n.convertToBlob({type:"image/png"}))}}finally{h?.close()}const b=[];m&&b.push('<image width="'+a+'" height="'+t+'" href="'+m+'"/>');const E=Math.max(12,Math.round(a/50)),k=(n,r,i,p="#fff")=>'<text x="'+n+'" y="'+r+'" fill="'+p+'" font-family="sans-serif" font-size="'+E+'" stroke="#111" stroke-width="3" paint-order="stroke">'+s(i)+"</text>",A=(n,r,i=!1)=>{const p=Number(n.x??n[0])*(i?a:1),y=Number(n.y??n[1])*(i?t:1);return!Number.isFinite(p)||!Number.isFinite(y)||n.visible===!1||n.visibility===0?"":'<circle cx="'+p+'" cy="'+y+'" r="'+Math.max(3,a/180)+'" fill="'+r+'" stroke="#fff"/>'},S=async(n,r)=>{if(!n?.data||!n.width||!n.height)return;const i=n.data,p=new Uint8ClampedArray(n.width*n.height*4);if(i.length!==n.width*n.height)throw Error("Invalid visualization mask size");const y=r.replace("#","").match(/\w\w/g).map(M=>parseInt(M,16));for(let M=0;M<i.length;M++)p.set([y[0],y[1],y[2],i[M]?150:0],M*4);b.push('<image width="'+a+'" height="'+t+'" href="'+await w(p,n.width,n.height)+'"/>')};for(const[n,r]of(Array.isArray(e.segments)?e.segments:[]).entries())await S(r.mask,o[n%o.length]),b.push(k(12,(n+1)*(E+6),r.label,o[n%o.length]));if(e.mask?.data&&await S(e.mask,o[0]),(ArrayBuffer.isView(e.mask)||Array.isArray(e.mask))&&await S({data:e.mask,width:e.width,height:e.height},o[0]),e.candidates?.length){const n=e.candidates[e.bestIndex??0];await S(n.mask??n,o[0])}if(e.alpha&&e.width&&e.height){const n=e.maskWidth??e.width,r=e.maskHeight??e.height,i=new Uint8ClampedArray(n*r*4);if(e.alpha.length!==n*r)throw Error("Invalid alpha visualization dimensions");for(let p=0;p<e.alpha.length;p++){const y=Math.round(Math.max(0,Math.min(1,e.alpha[p]))*255);i.set([85,184,255,y],p*4)}b.push('<image width="'+a+'" height="'+t+'" href="'+await w(i,n,r)+'"/>')}const T=(n,r,i,p)=>{for(const[y,M]of r){const $=n[y],R=n[M];if(!$||!R||$.visible===!1||R.visible===!1)continue;const B=Number($.x)*(p?a:1),O=Number($.y)*(p?t:1),N=Number(R.x)*(p?a:1),L=Number(R.y)*(p?t:1);[B,O,N,L].every(Number.isFinite)&&b.push('<line x1="'+B+'" y1="'+O+'" x2="'+N+'" y2="'+L+'" stroke="'+i+'" stroke-width="'+Math.max(2,a/350)+'"/>')}},j=e.detections??e.persons??[];(e.detections||e.persons)&&!j.length&&b.push(k(12,E+12,"No detections at the selected threshold"));for(const[n,r]of j.entries()){const i=r.box,p=r.boundingBox,y=C.model.id==="yolox-m-litert",M=y?a:1,$=y?t:1,R=(i?.xmin??i?.x1??p?.originX??0)*M,B=(i?.ymin??i?.y1??p?.originY??0)*$,O=(i?(i.xmax??i.x2)-(i.xmin??i.x1):p?.width??0)*M,N=(i?(i.ymax??i.y2)-(i.ymin??i.y1):p?.height??0)*$,L=o[n%o.length];[R,B,O,N].every(Number.isFinite)&&O>0&&N>0&&b.push('<rect x="'+R+'" y="'+B+'" width="'+O+'" height="'+N+'" fill="none" stroke="'+L+'" stroke-width="'+Math.max(2,a/300)+'"/>');const W=r.score??r.categories?.[0]?.score;b.push(k(Math.max(4,R),Math.max(E+4,B-5),(r.label||r.categories?.[0]?.categoryName||(C.model.id.includes("face")?"Face":e.persons?"Person":"Object"))+(Number.isFinite(W)?" · "+(W*100).toFixed(1)+"%":""),L)),r.keypoints&&T(r.keypoints,[[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16],[0,1],[0,2],[1,3],[2,4]],L,!!p);for(const ne of r.keypoints??[])b.push(A(ne,L,!!p))}e.keypoints&&T(e.keypoints,[[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[1,8],[8,9],[9,10],[1,11],[11,12],[12,13],[1,0],[0,14],[14,16],[0,15],[15,17]],o[0],!0);for(const n of e.keypoints??[])b.push(A(n,o[0],!0));for(const[n,r]of(e.landmarks??[]).entries()){const i=o[n%o.length];for(const[p,y]of[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]])r[p]&&r[y]&&b.push('<line x1="'+r[p].x*a+'" y1="'+r[p].y*t+'" x2="'+r[y].x*a+'" y2="'+r[y].y*t+'" stroke="'+i+'" stroke-width="2"/>');r.forEach(p=>b.push(A(p,i,!0)))}let H=e.depth_blob_url??e.result;if(typeof H=="string"&&/^(blob:|data:image\/)/.test(H)){const n=await fetch(H);if(!n.ok)throw Error("Could not read result image");b.push('<image width="'+a+'" height="'+t+'" href="'+await c(await n.blob())+'"/>')}else if(e.data&&e.width&&e.height){const n=e.channels??3,r=new Uint8ClampedArray(e.width*e.height*4);for(let i=0;i<e.width*e.height;i++)r.set([e.data[i*n],e.data[i*n+1],e.data[i*n+2],n===4?e.data[i*n+3]:255],i*4);b.push('<image width="'+a+'" height="'+t+'" href="'+await w(r,e.width,e.height)+'"/>')}const _=e.predictions;Array.isArray(_)&&_.slice(0,10).forEach((n,r)=>{const i=r*(E*2+10)+E+12;b.push('<rect x="0" y="'+(i-E)+'" width="'+a+'" height="'+(E*2+6)+'" fill="#111827" fill-opacity=".85"/>'),b.push(k(12,i,n.label+" · "+(n.score*100).toFixed(1)+"%")),b.push('<rect x="12" y="'+(i+6)+'" width="'+Math.max(0,Math.min(1,n.score))*(a-24)+'" height="5" fill="'+o[r%o.length]+'"/>')});const v=e.text??(typeof e.result=="string"&&!/^(blob:|data:)/.test(e.result)?e.result:void 0);if(typeof v=="string"){const n=v.split(/\s+/),r=[];let i="";for(const y of n)(i+" "+y).length>70&&(r.push(i),i=""),i+=(i?" ":"")+y;i&&r.push(i);const p=t;t+=(r.length+2)*(E+8),b.push('<rect x="0" y="'+p+'" width="'+a+'" height="'+(t-p)+'" fill="#111827"/>'),r.forEach((y,M)=>b.push(k(12,p+(M+1)*(E+8),y)))}return{...e,visualization:{postprocessMs:performance.now()-g,mimeType:"image/svg+xml",width:a,height:t,data:'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+a+'" height="'+t+'" viewBox="0 0 '+a+" "+t+'"><rect width="100%" height="100%" fill="#111827"/>'+b.join("")+"</svg>"}}}(function(e){if(typeof e.fetch!="function")return;e.__localaiModelBackupPinned&&typeof C<"u"&&Object.assign(e.__localaiModelBackupPinned,{repository:C.model.repository,revision:C.model.artifactRevision});function l(s){const o=s.XMLHttpRequest;if(typeof o!="function"||o.localaiModelBackup)return;const u=h=>{const m=new URL(h,s.location?.href),a="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(m.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(m.pathname))return`${a}runtime/v2/${m.hostname}${m.pathname}${m.search}`;const t=m.hostname==="huggingface.co"&&m.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!t)return null;const c=s.__localaiModelBackupPinned,w=/^[a-f0-9]{40}$/i.test(t[2])?t[2]:c?.repository===t[1]?c.revision:null;return w&&/^[a-f0-9]{40}$/i.test(w)?`${a}hf/${t[1]}/${w}/${t[3]}`:null};class f extends o{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const m=a=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes(a.type)&&a.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes(a.type)||a.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const c=u(this._backupSource);if(c){a.stopImmediatePropagation();try{this._retryBackup(c)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const a of["readystatechange","error","timeout","load","loadend"])this.addEventListener(a,m,!0)}open(m,a,t=!0,c,w){return this._backupMethod=String(m).toUpperCase(),this._backupSource=String(a),this._backupAsync=t,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(m,a,t,c,w)}setRequestHeader(m,a){return this._backupHeaders.set(String(m).toLowerCase(),a),super.setRequestHeader(m,a)}_retryBackup(m){const a=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,m,this._backupAsync),this.responseType=a,this.withCredentials=!1;for(const[t,c]of this._backupHeaders)["accept","range","if-range"].includes(t)&&super.setRequestHeader(t,c);super.send(null)}send(m=null){if(this._backupAsync)return super.send(m);let a;try{if(super.send(m),this.status>0&&this.status<400)return;a=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(c){a=c}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw a;const t=u(this._backupSource);if(!t)throw a;try{if(this._retryBackup(t),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(c){throw new AggregateError([a,c],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}s.XMLHttpRequest=f}if(l(e),e.fetch.localaiModelBackup)return;function d(s=globalThis.fetch.bind(globalThis),o){const u=globalThis,f="https://assets.localai.tools/models/backup/v1/";async function h(a){const t=new URL(a);if(["cdn.jsdelivr.net","esm.sh"].includes(t.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(t.pathname))return`${f}runtime/v2/${t.hostname}${t.pathname}${t.search}`;const c=t.hostname==="huggingface.co"&&t.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(c)return`${f}hf/${c[1]}/${c[2]}/_files.v2.json`;const w=t.hostname==="huggingface.co"&&t.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(w){const k=/^[a-f0-9]{40}$/i.test(w[2])?w[2]:o?.repository.replace(/^https:\/\/huggingface.co\//,"")===w[1]&&/^[a-f0-9]{40}$/i.test(o.revision)?o.revision:null;return k?`${f}hf/${w[1]}/${k}/${w[3]}`:null}if(!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(t.hostname)||!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(t.pathname)&&!t.hostname.startsWith("drive."))return null;t.hash="";const b=Array.from(new Uint8Array(await u.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t.href))),k=>k.toString(16).padStart(2,"0")).join(""),E=encodeURIComponent(decodeURIComponent(t.pathname.split("/").pop()||"artifact"));return`${f}url/${b}/${E}`}async function m(a,t){const c=new Request(a,t);if(!["GET","HEAD"].includes(c.method))return s(a,t);let w;try{w=await h(c.url)}catch{return s(a,t)}if(!w)return s(a,t);const b=()=>{if(c.signal.aborted)throw c.signal.reason??new DOMException("Aborted","AbortError")},E=async(_=0)=>{b();const v=new Headers;for(const r of["accept","range","if-range"])c.headers.has(r)&&v.set(r,c.headers.get(r));if(_){const r=c.headers.get("range"),i=r?.match(/^bytes=(\d+)-(\d*)$/);if(r&&!i)throw new Error("Cannot resume a nonstandard model byte range");v.set("range",`bytes=${Number(i?.[1]??0)+_}-${i?.[2]??""}`)}const n=await s(w,{method:c.method,headers:v,signal:c.signal,credentials:"omit",redirect:"follow"});if(!n.ok)throw new Error(`Model backup download failed (${n.status})`);if(_){const r=Number(c.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+_;if(n.status!==206||!n.headers.get("content-range")?.startsWith(`bytes ${r}-`))throw await n.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return n};let k;try{if(k=await s(a,t),b(),!k.ok)throw new Error(`Upstream model download failed (${k.status})`)}catch(_){b();try{return await E()}catch(v){throw new AggregateError([_,v],"Both original model source and LocalAI backup failed")}}if(c.method==="HEAD"||!k.body)return k;let A=k.body.getReader(),S=0,T=!1;const j=new ReadableStream({async pull(_){try{b();let v;try{v=await A.read()}catch(n){if(b(),T)throw n;T=!0;try{A=(await E(S)).body.getReader(),v=await A.read()}catch(r){throw new AggregateError([n,r],"Original model transfer and backup resume failed")}}v.done?_.close():(S+=v.value.byteLength,_.enqueue(v.value))}catch(v){_.error(v)}},cancel(_){return A.cancel(_)}}),H=new Response(j,{status:k.status,statusText:k.statusText,headers:k.headers});return Object.defineProperty(H,"url",{value:k.url||c.url}),H}return Object.assign(m,{localaiModelBackup:!0})}function g(s,o){return d()(s,o)}e.fetch=d(e.fetch.bind(e),typeof C>"u"?void 0:{repository:C.model.repository,revision:C.model.artifactRevision})})(globalThis);
