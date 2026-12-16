import{inferencePort as z}from"./runtime/inference-port.mjs";import{bridgeModelUrl as K,localBridgeRuntime as Z}from"./runtime/local-transformers-runtime.mjs";import{withEncodedImageUrl as Q}from"./runtime/encoded-image-input.mjs";import"./runtime/fetch-transport.mjs";const S={MODEL_ID:"yolox-m-litert",MODEL_REVISION:"f092a1457c4c39ca924f8815df2a42fe51bfb85e",MODEL_URLS:{fp16:"https://huggingface.co/litert-community/yolox-m-litert/resolve/f092a1457c4c39ca924f8815df2a42fe51bfb85e/yolox_m.tflite"},LITERT_MODULE_URL:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.5.3/+esm",LITERT_WASM_URL:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.5.3/wasm/",RUNTIME_VERSION:"2.5.3",PRECISIONS:{fp16:{size:60953781,weightsSize:51042192,runtimeBytes:9911589,sharedModelBytes:0,supportedDevices:["wasm","webgpu"],modelKeys:["yolox_m.tflite"],dtype:"fp16"}}},ee=["person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic light","fire hydrant","stop sign","parking meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports ball","kite","baseball bat","baseball glove","skateboard","surfboard","tennis racket","bottle","wine glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot dog","pizza","donut","cake","chair","couch","potted plant","bed","dining table","toilet","tv","laptop","mouse","remote","keyboard","cell phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy bear","hair drier","toothbrush"],O={supportAcceleration:!0,deviceRequirements:{version:1,workload:"media",level:1,configurations:[{precision:"fp16",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"},{precision:"fp16",device:"webgpu",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,estimatedGpuMemoryBytes:2147483648,basis:"workload-estimate"}]},contractVersion:"1.0",model:{tags:["80 classes"],variant:{id:"medium",name:"Medium"},family:{id:"yolox-m-litert",name:"YOLOX",version:null},providerAvatarUrl:"https://assets.localai.tools/samples/v1/provider-avatars/megvii-basedetection-a5b5c12cdb04b861.png",id:"yolox-m-litert",displayName:"YOLOX-M — LiteRT Object Detection",provider:"Megvii",providerUrl:"https://en.megvii.com/",license:"Apache-2.0",licenseUrl:"https://github.com/Megvii-BaseDetection/YOLOX/blob/main/LICENSE",lastUpdated:"2023-04-19T00:00:00.000Z",sourceRepository:"Megvii-BaseDetection/YOLOX",repository:"litert-community/yolox-m-litert",artifactRevision:"f092a1457c4c39ca924f8815df2a42fe51bfb85e",artifactLastUpdated:"2026-09-06T12:55:52.000Z",task:"object-detection",description:"Find common objects such as people, vehicles, and animals in a still image. Returns labels, confidence scores, and boxes for 80 COCO categories; it does not search arbitrary text descriptions.",intendedUses:["Finding common COCO objects in photographs.","Prototyping local object-detection interfaces."],limitations:["Only the 80 COCO categories are recognized.","Small, crowded, occluded, blurred, or unusual objects can be missed or mislabeled.","Bounding boxes and confidence scores are estimates and must not drive safety-critical decisions."],releasedAt:null,releaseDateSourceUrl:null,releaseDateStatus:"unknown",releaseDateNotes:"Exact original checkpoint public release date has not been verified. Repository creation, training, paper, artifact conversion and update dates are not release evidence.",sourceRepositoryCreatedAt:"2021-07-17T02:01:45Z",sourceRepositoryCreatedAtSourceUrl:"https://api.github.com/repos/Megvii-BaseDetection/YOLOX"},runtime:{engine:{name:"LiteRT.js",version:S.RUNTIME_VERSION,workerBridge:"classic-worker-inside-module-worker"},precisions:S.PRECISIONS},input:{description:"Provide exactly one browser blob URL containing a decodable image.",alternatives:[{name:"image blob",fields:[{name:"image_blob_url",type:"string(blob URL)",required:!0,minLength:1,format:"blob-url",description:"Image is letterboxed to 640×640, converted RGB→BGR, and kept in the 0–255 range.",label:"Input image URL"}]},{name:"image_file",fields:[{name:"image",type:"Uint8Array",required:!0,label:"Original image",accept:"image/jpeg,image/png",maxItems:20971520}]}]},config:{model:[],generation:[{name:"scoreThreshold",type:"number",default:.35,minimum:0,maximum:1,description:"Sets the minimum score for returned object detections.",ui:{group:"advanced",effect:"Lower values retain more weak detections and false positives. Higher values return fewer, stronger detections but may miss small or obscured objects."},label:"Score Threshold",boundsSource:"worker-contract"},{name:"iouThreshold",type:"number",default:.45,minimum:0,maximum:1,description:"Sets the overlap cutoff for suppressing duplicate detection boxes.",ui:{group:"advanced",effect:"Lower values suppress overlapping boxes more aggressively and can remove nearby subjects. Higher values retain more overlapping boxes, including duplicates."},label:"Iou Threshold",boundsSource:"worker-contract"},{name:"maxDetections",type:"integer",default:20,minimum:1,maximum:100,description:"Caps the number of detections returned.",ui:{group:"basic",effect:"Lower values reduce result size and may omit real objects. Higher values allow more boxes in crowded scenes and increase output and postprocessing work."},label:"Max Detections",boundsSource:"worker-contract"},{name:"returnVisualization",label:"Return visualization",type:"boolean",default:!0,enum:[!1,!0],options:[{label:"Native data only",value:!1},{label:"Include visual result",value:!0}],description:"Adds a self-contained SVG presentation image alongside the unchanged native model fields.",ui:{group:"basic",effect:"When enabled, draws model predictions or presents generated media and text. Adds CPU postprocessing time and image bytes. It does not change model predictions."}}]},output:{description:"COCO detections with normalized boxes after per-class non-maximum suppression.",fields:[{name:"detections",type:"Array<{ label: string, classIndex: integer, score: number, box: { xmin: number, ymin: number, xmax: number, ymax: number } }>",required:!0},{name:"fullyAccelerated",type:"boolean",required:!0},{name:"visualization",type:"object",required:!1,description:"Optional presentation image when returnVisualization is true. Contains mimeType (image/svg+xml), data (self-contained SVG string), width and height. Native output fields are preserved."}],example:{detections:[{label:"person",classIndex:0,score:.9,box:{xmin:.1,ymin:.1,xmax:.8,ymax:.9}}],fullyAccelerated:!0}},operations:["checkModelSupports","init","download","generate","clearMemory"],benchmark:{report:"benchmarks/yolox-m-litert.json",testedAt:"2026-09-08T18:10:00.000Z",fixture:{file:"modnet-portrait-pexels-5965592.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",width:1024,height:683,license:"Pexels License"},environment:"Headless Chrome 151 on macOS; LiteRT.js 2.5.3",invalidatedBy:["model artifact revision change","LiteRT.js version change","fixture or quality-gate change","browser/backend behavior change"],results:[{precision:"fp16",device:"wasm",status:"pass",runtime:{loadMs:10978.9,inferenceMs:5773.8,totalMs:16752.7,grade:"very-slow"},quality:{grade:"reference",label:"person",score:.939385},fullyAccelerated:!1},{precision:"fp16",device:"webgpu",status:"pass",runtime:{loadMs:11170.9,inferenceMs:892.1,totalMs:12063,grade:"slow"},quality:{grade:"excellent",label:"person",scoreDifference:1e-6,maximumBoxDifference:1e-6},fullyAccelerated:!0}]},samples:[{id:"standard",label:"Try sample image",description:"Standard sample for YOLOX-M — LiteRT Object Detection.",userInput:{},assets:[{field:"image_blob_url",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",file:"model-samples/modnet-portrait-pexels-5965592.jpg",mediaType:"image/jpeg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818",encoding:"blob-url",width:1024,height:683}],modelConfig:{},generateConfig:{},source:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",license:"Pexels License",fixture:{file:"model-samples/modnet-portrait-pexels-5965592.jpg",url:"https://f005.backblazeb2.com/file/hubters-webai-public/assets/benchmarks/modnet-portrait-pexels-5965592.jpg",size:78124,sha1:"38212739a4a4f0be25d84863cf991d7fb6c6d818"},benchmarkReport:"benchmarks/yolox-m-litert.json"}]};z(globalThis).configure(O);function te(){let e,d,m=!1;const b=(c,k,g)=>self.postMessage({id:c,type:k,data:g});async function f(c,k){const g=await caches.open("webai-litert-model-cache-v1"),y=await g.match(c);if(y)return new Uint8Array(await y.arrayBuffer());const i=await fetch(c);if(!i.ok)throw new Error(`Download failed: ${i.status} ${i.statusText}`);const r=i.clone(),n=Number(i.headers.get("content-length"))||0,o=i.body.getReader(),w=[];let p=0;for(;;){const{done:v,value:_}=await o.read();if(v)break;w.push(_),p+=_.byteLength,b(k,"progress",{status:"progress",loaded:p,total:n,progress:n?p/n*100:0})}await g.put(c,r);const h=new Uint8Array(p);let l=0;for(const v of w)h.set(v,l),l+=v.byteLength;return h}self.onmessage=async({data:c})=>{const{id:k,type:g,data:y}=c;try{if(g==="init"){if(d&&(d.delete(),d=null),!e){const p=self.fetch.bind(self);self.fetch=(l,v)=>p(typeof l=="string"&&!/^[a-z]+:/i.test(l)?new URL(l,y.wasmUrl).href:l,v);const h=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(l,v,..._){return h.call(this,l,typeof v=="string"&&!/^[a-z]+:/i.test(v)?new URL(v,y.wasmUrl).href:v,..._)},e=await import(y.moduleUrl),await e.loadLiteRt(y.wasmUrl,{jspi:!0})}const i=await f(y.modelUrl,k);d=await e.loadAndCompile(i,{accelerator:y.device});const r=d.getInputDetails()[0],n=d.getOutputDetails()[0],o=Array.from(r.shape),w=Array.from(n.shape);if(JSON.stringify(o)!==JSON.stringify([1,640,640,3]))throw new Error(`Unexpected input shape: ${JSON.stringify(o)}`);if(JSON.stringify(w)!==JSON.stringify([1,8400,85]))throw new Error(`Unexpected output shape: ${JSON.stringify(w)}`);m=d.isFullyAccelerated,b(k,"result",{fullyAccelerated:m,input:o,output:w})}else if(g==="download")await f(y.modelUrl,k),b(k,"result",{status:"success"});else if(g==="generate"){if(!d)throw new Error("Call init before generate.");const i=new e.Tensor(y.input,[1,640,640,3]);let r;try{r=await d.run(i);const n=await r[0].data();b(k,"result",{scores:Array.from(n),fullyAccelerated:m})}finally{if(i.delete(),Array.isArray(r))for(const n of r)n.delete()}}else if(g==="clear")d&&(d.delete(),d=null),b(k,"result",{status:"success"});else throw new Error(`Unknown bridge operation: ${g}`)}catch(i){b(k,"error",{message:i instanceof Error?i.message:String(i)})}}}const re=URL.createObjectURL(new Blob([`// BEGIN LOCALAI MODEL BACKUP FALLBACK (generated by scripts/model-backup/install-workers.mjs)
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
`,`(${te.toString()})();`],{type:"text/javascript"})),V=new Worker(re),P=new Map;let H=!1,F=!1,D=!1,W,G;V.addEventListener("message",({data:e})=>{const d=P.get(e.id);if(d){if(e.type==="progress"){d.progress?.(e.data);return}P.delete(e.id),e.type==="error"?d.reject(new Error(e.data.message)):d.resolve(e.data)}});function q(e,d,m){const b=crypto.randomUUID();return new Promise((f,c)=>{P.set(b,{resolve:f,reject:c,progress:m}),V.postMessage({id:b,type:e,data:d},d?.input?[d.input.buffer]:[])})}function L(e,d,m){z(self).postMessage({requestId:e,type:d,data:m})}async function ne(e){const d=await fetch(e);if(!d.ok)throw new Error(`Image fetch failed: ${d.status}`);const m=await createImageBitmap(await d.blob()),{width:b,height:f}=m,c=Math.min(640/b,640/f),k=Math.round(m.width*c),g=Math.round(m.height*c),i=new OffscreenCanvas(640,640).getContext("2d",{willReadFrequently:!0});i.fillStyle="rgb(114,114,114)",i.fillRect(0,0,640,640),i.drawImage(m,0,0,k,g),m.close();const r=i.getImageData(0,0,640,640).data,n=new Float32Array(640*640*3);for(let o=0;o<640*640;o++)n[o*3]=r[o*4+2],n[o*3+1]=r[o*4+1],n[o*3+2]=r[o*4];return{input:n,resizedWidth:k,resizedHeight:g,width:b,height:f}}z(self).addEventListener("message",async({data:e={}})=>{const{requestId:d,type:m,data:b}=e;try{if(m==="checkModelSupports")L(d,m,{manifest:O,supportedModes:["webai"],supportedPrecisions:Object.keys(S.PRECISIONS),supportedPrecisionsDevicesMap:S.PRECISIONS,doesSupportStreamGeneration:!1,externalInterrupt:!0,workerVersion:"v4",transformersJsVersion:null,runtimeName:"LiteRT.js",runtimeVersion:S.RUNTIME_VERSION,cacheModelId:O.model.repository});else if(m==="init"){if(F||D)throw new Error("Worker is busy.");const f=S.PRECISIONS[b?.precision];if(!f)throw new Error(`Unsupported precision: ${b?.precision}`);if(!f.supportedDevices.includes(b?.device))throw new Error(`Unsupported device: ${b?.device}`);F=!0,H=!1;try{const c=await Z("@litertjs/core@2.5.3","+esm","litert_wasm_jspi_internal.wasm");await q("init",{moduleUrl:c?.entry??S.LITERT_MODULE_URL,wasmUrl:c?.wasmUrl??S.LITERT_WASM_URL,modelUrl:await K(S.MODEL_URLS[b.precision]),device:b.device},k=>L(d,"downloadProgress",k)),W=b.precision,G=b.device,H=!0,L(d,m,{status:"success",precision:W,device:G})}finally{F=!1}}else if(m==="download"){if(!S.PRECISIONS[b?.precision])throw new Error(`Unsupported precision: ${b?.precision}`);await q("download",{modelUrl:S.MODEL_URLS[b.precision]},f=>L(d,"downloadProgress",f)),L(d,m,{status:"success"})}else if(m==="generate"){if(!H)throw new Error("Call init before generate.");if(D)throw new Error("Generation already in progress.");await Q(b,"image_blob_url",async f=>{ae(f);const c=f?.userInput;if(!c||Object.keys(c).filter(i=>c[i]!=null).length!==1||typeof c.image_blob_url!="string"||!c.image_blob_url.startsWith("blob:"))throw new Error("userInput must contain exactly one valid image_blob_url.");const k=f?.generateConfig?.scoreThreshold??.35,g=f?.generateConfig?.iouThreshold??.45,y=f?.generateConfig?.maxDetections??20;if(![k,g].every(i=>Number.isFinite(i)&&i>=0&&i<=1))throw new Error("scoreThreshold and iouThreshold must be from 0 through 1.");if(!Number.isInteger(y)||y<1||y>100)throw new Error("maxDetections must be an integer from 1 through 100.");D=!0;try{const i=await ne(c.image_blob_url),r=await q("generate",{input:i.input}),n=[];let o=0;for(const h of[8,16,32]){const l=640/h;for(let v=0;v<l;v++)for(let _=0;_<l;_++,o++){const A=o*85,$=r.scores[A+4];let I=0,E=0;for(let x=0;x<80;x++){const R=r.scores[A+5+x];R>E&&(E=R,I=x)}const M=$*E;if(M<k)continue;const t=(r.scores[A]+_)*h,a=(r.scores[A+1]+v)*h,s=Math.exp(r.scores[A+2])*h,u=Math.exp(r.scores[A+3])*h;n.push({label:ee[I],classIndex:I,score:M,box:{xmin:Math.max(0,(t-s/2)/i.resizedWidth),ymin:Math.max(0,(a-u/2)/i.resizedHeight),xmax:Math.min(1,(t+s/2)/i.resizedWidth),ymax:Math.min(1,(a+u/2)/i.resizedHeight)}})}}const w=(h,l)=>{const v=Math.max(h.xmin,l.xmin),_=Math.max(h.ymin,l.ymin),A=Math.min(h.xmax,l.xmax),$=Math.min(h.ymax,l.ymax),I=Math.max(0,A-v)*Math.max(0,$-_),E=(h.xmax-h.xmin)*(h.ymax-h.ymin),M=(l.xmax-l.xmin)*(l.ymax-l.ymin);return I/(E+M-I||1)},p=[];for(const h of n.sort((l,v)=>v.score-l.score)){if(p.length>=y)break;p.some(l=>l.classIndex===h.classIndex&&w(l.box,h.box)>g)||p.push(h)}L(d,"generated",{status:"success",result:await se({detections:p,width:i.width,height:i.height,fullyAccelerated:r.fullyAccelerated},f)})}finally{D=!1}})}else if(m==="clearMemory")await q("clear",{}),H=!1,L(d,m,{status:"success"});else throw new Error(`Unknown operation: ${m}`)}catch(f){L(d,"error",{message:f instanceof Error?f.message:String(f),context:m})}}),z(self).postMessage({type:"worker initialized",data:{success:!0,workerVersion:"v4",modelId:S.MODEL_ID,runtimeName:"LiteRT.js",runtimeVersion:S.RUNTIME_VERSION}});const Y=new WeakMap;function ae(e){if(!e||typeof e!="object")return;const d=e.generateConfig?.returnVisualization;if(d!==void 0&&typeof d!="boolean")throw Error("generateConfig.returnVisualization must be boolean");const m=e.userInput?.image_data,b=d!==!1&&m?.data?{width:m.width,height:m.height,data:new Uint8ClampedArray(m.data)}:void 0;Y.set(e,{enabled:d!==!1,imageInput:b}),e.generateConfig&&Object.hasOwn(e.generateConfig,"returnVisualization")&&(e.generateConfig={...e.generateConfig},delete e.generateConfig.returnVisualization)}async function se(e,d){const m=Y.get(d);if(!m?.enabled)return e;const b=performance.now(),f=t=>String(t??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[a]),c=["#55b8ff","#fdc85d","#69dcae","#ee8bce","#ad9bff","#ff9478"],k=d?.userInput??{},g=m.imageInput??k.image??k.image_blob_url??k.image_data;let y,i="",r=Number(e.width??e.image?.width)||800,n=Number(e.height??e.image?.height)||600;const o=async t=>{const a=new Uint8Array(await t.arrayBuffer());let s="";for(let u=0;u<a.length;u+=8192)s+=String.fromCharCode(...a.subarray(u,u+8192));return"data:"+t.type+";base64,"+btoa(s)},w=async(t,a,s)=>{const u=new OffscreenCanvas(a,s);return u.getContext("2d").putImageData(new ImageData(t,a,s),0,0),o(await u.convertToBlob({type:"image/png"}))};try{if(typeof g=="string"){const t=await fetch(g);if(!t.ok)throw Error("Could not read visualization input image");y=await createImageBitmap(await t.blob(),{imageOrientation:"from-image"})}else g?.data&&g.width&&g.height&&(y=await createImageBitmap(new ImageData(new Uint8ClampedArray(g.data),g.width,g.height)));if(y){r=y.width,n=y.height;const t=new OffscreenCanvas(r,n);t.getContext("2d").drawImage(y,0,0),i=await o(await t.convertToBlob({type:"image/png"}))}}finally{y?.close()}const p=[];i&&p.push('<image width="'+r+'" height="'+n+'" href="'+i+'"/>');const h=Math.max(12,Math.round(r/50)),l=(t,a,s,u="#fff")=>'<text x="'+t+'" y="'+a+'" fill="'+u+'" font-family="sans-serif" font-size="'+h+'" stroke="#111" stroke-width="3" paint-order="stroke">'+f(s)+"</text>",v=(t,a,s=!1)=>{const u=Number(t.x??t[0])*(s?r:1),x=Number(t.y??t[1])*(s?n:1);return!Number.isFinite(u)||!Number.isFinite(x)||t.visible===!1||t.visibility===0?"":'<circle cx="'+u+'" cy="'+x+'" r="'+Math.max(3,r/180)+'" fill="'+a+'" stroke="#fff"/>'},_=async(t,a)=>{if(!t?.data||!t.width||!t.height)return;const s=t.data,u=new Uint8ClampedArray(t.width*t.height*4);if(s.length!==t.width*t.height)throw Error("Invalid visualization mask size");const x=a.replace("#","").match(/\w\w/g).map(R=>parseInt(R,16));for(let R=0;R<s.length;R++)u.set([x[0],x[1],x[2],s[R]?150:0],R*4);p.push('<image width="'+r+'" height="'+n+'" href="'+await w(u,t.width,t.height)+'"/>')};for(const[t,a]of(Array.isArray(e.segments)?e.segments:[]).entries())await _(a.mask,c[t%c.length]),p.push(l(12,(t+1)*(h+6),a.label,c[t%c.length]));if(e.mask?.data&&await _(e.mask,c[0]),(ArrayBuffer.isView(e.mask)||Array.isArray(e.mask))&&await _({data:e.mask,width:e.width,height:e.height},c[0]),e.candidates?.length){const t=e.candidates[e.bestIndex??0];await _(t.mask??t,c[0])}if(e.alpha&&e.width&&e.height){const t=e.maskWidth??e.width,a=e.maskHeight??e.height,s=new Uint8ClampedArray(t*a*4);if(e.alpha.length!==t*a)throw Error("Invalid alpha visualization dimensions");for(let u=0;u<e.alpha.length;u++){const x=Math.round(Math.max(0,Math.min(1,e.alpha[u]))*255);s.set([85,184,255,x],u*4)}p.push('<image width="'+r+'" height="'+n+'" href="'+await w(s,t,a)+'"/>')}const A=(t,a,s,u)=>{for(const[x,R]of a){const B=t[x],U=t[R];if(!B||!U||B.visible===!1||U.visible===!1)continue;const T=Number(B.x)*(u?r:1),N=Number(B.y)*(u?n:1),j=Number(U.x)*(u?r:1),C=Number(U.y)*(u?n:1);[T,N,j,C].every(Number.isFinite)&&p.push('<line x1="'+T+'" y1="'+N+'" x2="'+j+'" y2="'+C+'" stroke="'+s+'" stroke-width="'+Math.max(2,r/350)+'"/>')}},$=e.detections??e.persons??[];(e.detections||e.persons)&&!$.length&&p.push(l(12,h+12,"No detections at the selected threshold"));for(const[t,a]of $.entries()){const s=a.box,u=a.boundingBox,x=O.model.id==="yolox-m-litert",R=x?r:1,B=x?n:1,U=(s?.xmin??s?.x1??u?.originX??0)*R,T=(s?.ymin??s?.y1??u?.originY??0)*B,N=(s?(s.xmax??s.x2)-(s.xmin??s.x1):u?.width??0)*R,j=(s?(s.ymax??s.y2)-(s.ymin??s.y1):u?.height??0)*B,C=c[t%c.length];[U,T,N,j].every(Number.isFinite)&&N>0&&j>0&&p.push('<rect x="'+U+'" y="'+T+'" width="'+N+'" height="'+j+'" fill="none" stroke="'+C+'" stroke-width="'+Math.max(2,r/300)+'"/>');const X=a.score??a.categories?.[0]?.score;p.push(l(Math.max(4,U),Math.max(h+4,T-5),(a.label||a.categories?.[0]?.categoryName||(O.model.id.includes("face")?"Face":e.persons?"Person":"Object"))+(Number.isFinite(X)?" · "+(X*100).toFixed(1)+"%":""),C)),a.keypoints&&A(a.keypoints,[[5,6],[5,7],[7,9],[6,8],[8,10],[5,11],[6,12],[11,12],[11,13],[13,15],[12,14],[14,16],[0,1],[0,2],[1,3],[2,4]],C,!!u);for(const J of a.keypoints??[])p.push(v(J,C,!!u))}e.keypoints&&A(e.keypoints,[[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[1,8],[8,9],[9,10],[1,11],[11,12],[12,13],[1,0],[0,14],[14,16],[0,15],[15,17]],c[0],!0);for(const t of e.keypoints??[])p.push(v(t,c[0],!0));for(const[t,a]of(e.landmarks??[]).entries()){const s=c[t%c.length];for(const[u,x]of[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]])a[u]&&a[x]&&p.push('<line x1="'+a[u].x*r+'" y1="'+a[u].y*n+'" x2="'+a[x].x*r+'" y2="'+a[x].y*n+'" stroke="'+s+'" stroke-width="2"/>');a.forEach(u=>p.push(v(u,s,!0)))}let I=e.depth_blob_url??e.result;if(typeof I=="string"&&/^(blob:|data:image\/)/.test(I)){const t=await fetch(I);if(!t.ok)throw Error("Could not read result image");p.push('<image width="'+r+'" height="'+n+'" href="'+await o(await t.blob())+'"/>')}else if(e.data&&e.width&&e.height){const t=e.channels??3,a=new Uint8ClampedArray(e.width*e.height*4);for(let s=0;s<e.width*e.height;s++)a.set([e.data[s*t],e.data[s*t+1],e.data[s*t+2],t===4?e.data[s*t+3]:255],s*4);p.push('<image width="'+r+'" height="'+n+'" href="'+await w(a,e.width,e.height)+'"/>')}const E=e.predictions;Array.isArray(E)&&E.slice(0,10).forEach((t,a)=>{const s=a*(h*2+10)+h+12;p.push('<rect x="0" y="'+(s-h)+'" width="'+r+'" height="'+(h*2+6)+'" fill="#111827" fill-opacity=".85"/>'),p.push(l(12,s,t.label+" · "+(t.score*100).toFixed(1)+"%")),p.push('<rect x="12" y="'+(s+6)+'" width="'+Math.max(0,Math.min(1,t.score))*(r-24)+'" height="5" fill="'+c[a%c.length]+'"/>')});const M=e.text??(typeof e.result=="string"&&!/^(blob:|data:)/.test(e.result)?e.result:void 0);if(typeof M=="string"){const t=M.split(/\s+/),a=[];let s="";for(const x of t)(s+" "+x).length>70&&(a.push(s),s=""),s+=(s?" ":"")+x;s&&a.push(s);const u=n;n+=(a.length+2)*(h+8),p.push('<rect x="0" y="'+u+'" width="'+r+'" height="'+(n-u)+'" fill="#111827"/>'),a.forEach((x,R)=>p.push(l(12,u+(R+1)*(h+8),x)))}return{...e,visualization:{postprocessMs:performance.now()-b,mimeType:"image/svg+xml",width:r,height:n,data:'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+r+'" height="'+n+'" viewBox="0 0 '+r+" "+n+'"><rect width="100%" height="100%" fill="#111827"/>'+p.join("")+"</svg>"}}}(function(e){if(typeof e.fetch!="function")return;e.__localaiModelBackupPinned&&typeof O<"u"&&Object.assign(e.__localaiModelBackupPinned,{repository:O.model.repository,revision:O.model.artifactRevision});function d(f){const c=f.XMLHttpRequest;if(typeof c!="function"||c.localaiModelBackup)return;const k=y=>{const i=new URL(y,f.location?.href),r="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(i.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(i.pathname))return`${r}runtime/v2/${i.hostname}${i.pathname}${i.search}`;const n=i.hostname==="huggingface.co"&&i.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!n)return null;const o=f.__localaiModelBackupPinned,w=/^[a-f0-9]{40}$/i.test(n[2])?n[2]:o?.repository===n[1]?o.revision:null;return w&&/^[a-f0-9]{40}$/i.test(w)?`${r}hf/${n[1]}/${w}/${n[3]}`:null};class g extends c{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const i=r=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes(r.type)&&r.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes(r.type)||r.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const o=k(this._backupSource);if(o){r.stopImmediatePropagation();try{this._retryBackup(o)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const r of["readystatechange","error","timeout","load","loadend"])this.addEventListener(r,i,!0)}open(i,r,n=!0,o,w){return this._backupMethod=String(i).toUpperCase(),this._backupSource=String(r),this._backupAsync=n,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(i,r,n,o,w)}setRequestHeader(i,r){return this._backupHeaders.set(String(i).toLowerCase(),r),super.setRequestHeader(i,r)}_retryBackup(i){const r=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,i,this._backupAsync),this.responseType=r,this.withCredentials=!1;for(const[n,o]of this._backupHeaders)["accept","range","if-range"].includes(n)&&super.setRequestHeader(n,o);super.send(null)}send(i=null){if(this._backupAsync)return super.send(i);let r;try{if(super.send(i),this.status>0&&this.status<400)return;r=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(o){r=o}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw r;const n=k(this._backupSource);if(!n)throw r;try{if(this._retryBackup(n),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(o){throw new AggregateError([r,o],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}f.XMLHttpRequest=g}if(d(e),e.fetch.localaiModelBackup)return;function m(f=globalThis.fetch.bind(globalThis),c){const k=globalThis,g="https://assets.localai.tools/models/backup/v1/";async function y(r){const n=new URL(r);if(["cdn.jsdelivr.net","esm.sh"].includes(n.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(n.pathname))return`${g}runtime/v2/${n.hostname}${n.pathname}${n.search}`;const o=n.hostname==="huggingface.co"&&n.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(o)return`${g}hf/${o[1]}/${o[2]}/_files.v2.json`;const w=n.hostname==="huggingface.co"&&n.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(w){const l=/^[a-f0-9]{40}$/i.test(w[2])?w[2]:c?.repository.replace(/^https:\/\/huggingface.co\//,"")===w[1]&&/^[a-f0-9]{40}$/i.test(c.revision)?c.revision:null;return l?`${g}hf/${w[1]}/${l}/${w[3]}`:null}if(!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(n.hostname)||!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(n.pathname)&&!n.hostname.startsWith("drive."))return null;n.hash="";const p=Array.from(new Uint8Array(await k.crypto.subtle.digest("SHA-256",new TextEncoder().encode(n.href))),l=>l.toString(16).padStart(2,"0")).join(""),h=encodeURIComponent(decodeURIComponent(n.pathname.split("/").pop()||"artifact"));return`${g}url/${p}/${h}`}async function i(r,n){const o=new Request(r,n);if(!["GET","HEAD"].includes(o.method))return f(r,n);let w;try{w=await y(o.url)}catch{return f(r,n)}if(!w)return f(r,n);const p=()=>{if(o.signal.aborted)throw o.signal.reason??new DOMException("Aborted","AbortError")},h=async(E=0)=>{p();const M=new Headers;for(const a of["accept","range","if-range"])o.headers.has(a)&&M.set(a,o.headers.get(a));if(E){const a=o.headers.get("range"),s=a?.match(/^bytes=(\d+)-(\d*)$/);if(a&&!s)throw new Error("Cannot resume a nonstandard model byte range");M.set("range",`bytes=${Number(s?.[1]??0)+E}-${s?.[2]??""}`)}const t=await f(w,{method:o.method,headers:M,signal:o.signal,credentials:"omit",redirect:"follow"});if(!t.ok)throw new Error(`Model backup download failed (${t.status})`);if(E){const a=Number(o.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+E;if(t.status!==206||!t.headers.get("content-range")?.startsWith(`bytes ${a}-`))throw await t.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return t};let l;try{if(l=await f(r,n),p(),!l.ok)throw new Error(`Upstream model download failed (${l.status})`)}catch(E){p();try{return await h()}catch(M){throw new AggregateError([E,M],"Both original model source and LocalAI backup failed")}}if(o.method==="HEAD"||!l.body)return l;let v=l.body.getReader(),_=0,A=!1;const $=new ReadableStream({async pull(E){try{p();let M;try{M=await v.read()}catch(t){if(p(),A)throw t;A=!0;try{v=(await h(_)).body.getReader(),M=await v.read()}catch(a){throw new AggregateError([t,a],"Original model transfer and backup resume failed")}}M.done?E.close():(_+=M.value.byteLength,E.enqueue(M.value))}catch(M){E.error(M)}},cancel(E){return v.cancel(E)}}),I=new Response($,{status:l.status,statusText:l.statusText,headers:l.headers});return Object.defineProperty(I,"url",{value:l.url||o.url}),I}return Object.assign(i,{localaiModelBackup:!0})}function b(f,c){return m()(f,c)}e.fetch=m(e.fetch.bind(e),typeof O>"u"?void 0:{repository:O.model.repository,revision:O.model.artifactRevision})})(globalThis);
