import{inferencePort as W}from"./runtime/inference-port.mjs";import{bridgeModelUrl as U,localBridgeRuntime as $}from"./runtime/local-transformers-runtime.mjs";import{resolveOcrImageUrl as H,withOcrBoxes as G}from"./runtime/ocr-result.mjs";import{withEncodedImage as j}from"./runtime/encoded-image-input.mjs";import"./runtime/fetch-transport.mjs";//! OCR postprocessing adapted from Google AI Edge litert-samples, Apache-2.0, pinned 9467001474dc4e072ebc588e5eb9b5fdcf63abbc. Original copyright/license notice retained inside bridge source.
const J={fp32:{weightsSize:43005564,size:55991543,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp32.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp32"},description:"FP16 detector + FP32 recognizer; device selects detector, recognizer uses wasm.",recognizerDevice:"wasm",candidateDevices:["wasm","webgpu"]},"fp32-gpu-recognition":{weightsSize:43005564,size:55991543,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp32.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp32"},description:"FP16 detector + FP32 recognizer; device selects detector, recognizer uses webgpu.",recognizerDevice:"webgpu",candidateDevices:["wasm","webgpu"]},fp16:{weightsSize:27268016,size:40253995,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp16.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp16"},description:"FP16 detector + FP16 recognizer; device selects detector, recognizer uses wasm.",recognizerDevice:"wasm",candidateDevices:["wasm","webgpu"]},"fp16-gpu-recognition":{weightsSize:27268016,size:40253995,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp16.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp16"},description:"FP16 detector + FP16 recognizer; device selects detector, recognizer uses webgpu.",recognizerDevice:"webgpu",candidateDevices:["wasm","webgpu"]}},k={fp32:{weightsSize:43005564,size:55991543,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp32.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp32"},description:"FP16 detector + FP32 recognizer; device selects detector, recognizer uses wasm.",recognizerDevice:"wasm",candidateDevices:["wasm","webgpu"],supportedDevices:["webgpu","wasm"]},fp16:{weightsSize:27268016,size:40253995,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp16.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp16"},description:"FP16 detector + FP16 recognizer; device selects detector, recognizer uses wasm.",recognizerDevice:"wasm",candidateDevices:["wasm","webgpu"],supportedDevices:["webgpu","wasm"]}},f={supportAcceleration:!0,deviceRequirements:{version:1,workload:"media",level:1,configurations:[{precision:"fp32",device:"webgpu",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,estimatedGpuMemoryBytes:2147483648,basis:"workload-estimate"},{precision:"fp32",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"},{precision:"fp16",device:"webgpu",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,estimatedGpuMemoryBytes:2147483648,basis:"workload-estimate"},{precision:"fp16",device:"wasm",profileId:null,level:1,ramBytes:8589934592,vramBytes:null,basis:"workload-estimate"}]},contractVersion:"1.0",model:{tags:["4 languages","Boxes"],ocrLanguageSupport:{label:"Simplified Chinese, Traditional Chinese, English, Japanese",source:"https://huggingface.co/PaddlePaddle/PP-OCRv5_server_rec",artifactSource:"https://huggingface.co/litert-community/PP-OCRv5-LiteRT",count:4},variant:{id:"standard",name:"Standard"},family:{id:"pp-ocrv5",name:"PP-OCR 5",version:"5"},providerAvatarUrl:"https://assets.localai.tools/samples/v1/provider-avatars/paddlepaddle-9d00fbbff5258295.jpg",id:"ppocrv5-litert",displayName:"PP-OCRv5 — LiteRT",provider:"PaddlePaddle / PaddleOCR",conversionRepository:"frotms/PaddleOCR2Pytorch",implementationSource:"https://github.com/google-ai-edge/litert-samples/tree/9467001474dc4e072ebc588e5eb9b5fdcf63abbc/samples/web_demos/chrome_extension/src-ocr",providerUrl:"https://github.com/PaddlePaddle/PaddleOCR",license:"Apache-2.0",licenseUrl:"https://github.com/PaddlePaddle/PaddleOCR/blob/dab3fe35379033fdcb2d0e9572fac0b36c9a9ebf/LICENSE",lastUpdated:"2026-09-16T03:30:53Z",sourceRepository:"PaddlePaddle/PaddleOCR",sourceRevision:"dab3fe35379033fdcb2d0e9572fac0b36c9a9ebf",repository:"litert-community/PP-OCRv5-LiteRT",artifactRevision:"cc63dcd9fa8d9a8e29906c8973ff39670d7fb5a0",artifactLastUpdated:"2026-09-08T08:53:46.000Z",task:"image-to-text",description:`Supports Simplified Chinese, Traditional Chinese, English, and Japanese.
Find and read printed text lines in an image or scanned page. Returns recognized text, line regions, and image dimensions; small, rotated, or unclear text may be misread.`,intendedUses:["Extract draft text and line locations from screenshots, menus and photographs.","Prototype local printed-text search and document workflows."],limitations:["A detector/CTC-recognizer pipeline, not a 1B language model or document-layout language model.","Blur, handwriting, small text, curved or rotated text and complex layouts may reduce accuracy.","Only the checked-in English menu fixture is validated; other scripts and layouts require independent testing.","Returns approximate line rectangles; reading order and punctuation can be incorrect.","Requires JSPI-capable browsers, OffscreenCanvas, and WebGPU for GPU configurations.","Device describes the detector backend; recognizer backend is separately recorded and may execute on WASM.","Do not rely on OCR alone for medical, legal, financial, identity or safety-critical decisions."],releasedAt:null,releaseDateSourceUrl:null,releaseDateStatus:"unknown",releaseDateNotes:"Exact original checkpoint public release date has not been verified. Repository creation, training, paper, artifact conversion and update dates are not release evidence.",sourceRepositoryCreatedAt:"2020-05-08T10:38:16Z",sourceRepositoryCreatedAtSourceUrl:"https://api.github.com/repos/PaddlePaddle/PaddleOCR"},runtime:{engine:{name:"LiteRT.js",version:"2.6.0",workerBridge:"classic-worker-inside-module-worker",wasmUrl:"https://cdn.jsdelivr.net/npm/@litertjs/core@2.6.0/wasm/",runtimePrecision:"float32 input/output; graph weights may be float16; actual delegation reported per stage"},precisions:k},input:{description:"A URL to a single document page image, including prepared browser blob URLs.",alternatives:[{name:"page",fields:[{name:"image",type:"string",required:!0,minLength:1,format:"url",description:"HTTP(S) or blob URL to a decodable image; maximum width/height 8192 pixels. PDF input is not supported.",label:"Input image"}]},{name:"image_file",fields:[{name:"image",type:"Uint8Array",required:!0,label:"Original image",accept:"image/jpeg,image/png,image/webp,image/bmp",maxItems:20971520}]},{name:"image_url",description:"Image URL",fields:[{name:"imageUrl",type:"string",label:"Image URL",required:!0,description:"Absolute HTTP or HTTPS URL for an original PNG, JPEG, WebP or BMP image. Downloads are limited to 16 MiB and 30 seconds."}]}]},config:{model:[],generation:[]},output:{description:"Recognized text, grouped lines with normalized rectangle pieces, image dimensions and per-stage runtime acceleration evidence.",fields:[{name:"text",type:"string",required:!0},{name:"boxes",type:"Array<{text:string,position:{x:number,y:number,width:number,height:number}|null,page:integer|null,confidence:number|null}>",required:!1,label:"Text boxes",description:"Ordered OCR text boxes when the model provides text locations. Positions are normalized to the oriented source image with a top-left origin. Page is one-based and confidence is 0–1 when available."},{name:"nativeText",type:"string",required:!1,description:"Original adapter transcript when it differs from the text boxes joined with newlines."},{name:"lines",type:"Array<{text:string,pieces:Array<{x:number,y:number,w:number,h:number,score:number}>}>",required:!0},{name:"width",type:"integer",required:!0},{name:"height",type:"integer",required:!0},{name:"acceleration",type:"object",required:!0},{name:"timings",type:"{detectorMs:number,recognizerMs:number}",required:!0,description:"Measured model execution durations per stage, excluding image preprocessing and line grouping."},{name:"windows",type:"integer",required:!0,description:"Recognition windows read; internal geometry retries are not counted."}],example:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.911,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.969,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06317274305555555,y:.396875,w:.29052734375,h:.0703125,text:"Cappuccino 4.10",score:.998,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.967,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06317274305555555,y:.6828125,w:.2867296006944444,h:.0703125,text:"Open 8:00-18:00",score:.992,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06574797453703704,y:.828125,w:.2814127604166667,h:.059375,text:"Free Wi-Fi inside",score:.959,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"wasm",fullyAccelerated:!0,requested:"wasm"},execution:"mixed-webgpu-wasm"},timings:{detectorMs:15.699999988079071,recognizerMs:738.9999999701977},windows:6,boxes:[{text:"Corner Cafe",position:{x:.06384910300925926,y:.1,width:.2639853395061728,height:.071875},page:1,confidence:.911},{text:"Espresso 3.20",position:{x:.06522171585648148,y:.2546875,width:.23951099537037038,height:.06718750000000001},page:1,confidence:.969},{text:"Cappuccino 4.10",position:{x:.06317274305555555,y:.396875,width:.29052734375,height:.0703125},page:1,confidence:.998},{text:"Green tea 3.50",position:{x:.06414568865740741,y:.5421875,width:.25014467592592593,height:.06093749999999998},page:1,confidence:.967},{text:"Open 8:00-18:00",position:{x:.06317274305555555,y:.6828125,width:.2867296006944444,height:.0703125},page:1,confidence:.992},{text:"Free Wi-Fi inside",position:{x:.06574797453703704,y:.828125,width:.28141276041666663,height:.059374999999999956},page:1,confidence:.959}]}},operations:["checkModelSupports","init","download","generate","clearMemory"],samples:[{id:"standard",label:"Try sample image",description:"Read six printed lines on a cafe menu.",userInput:{},assets:[{file:"model-samples/ppocrv5-menu.png",url:"https://assets.localai.tools/samples/v1/files/1c3e972e9d9b4f3ad8ee60399197c800c5dab565dd44699d1d3bd9957c372193/ppocrv5-menu.png",size:16719,sha1:"a238414c0632eb69535a9b5307b61cfea4da5421",field:"image",mediaType:"image/png",encoding:"blob-url",width:1080,height:700}],modelConfig:{},generateConfig:{},source:"https://github.com/google-ai-edge/litert-samples/blob/9467001474dc4e072ebc588e5eb9b5fdcf63abbc/samples/web_demos/src/ppocr/sample.png",license:"Apache-2.0",fixture:{file:"model-samples/ppocrv5-litert.json",url:"https://assets.localai.tools/samples/v1/files/bd3a99a32001fa5ce9429fdacda411b6bc9a899ba479f7a80c4126eec49f0f2f/ppocrv5-litert.json",size:515,sha1:"3960453a00e00e6402acd1aa9981a680afcc745c"},benchmarkReport:"benchmarks/ppocrv5-litert.json"}],benchmark:{report:"benchmarks/ppocrv5-litert.json",testedAt:"2026-10-31T18:00:04.327Z",fixture:{file:"model-samples/ppocrv5-litert.json",url:"https://assets.localai.tools/samples/v1/files/bd3a99a32001fa5ce9429fdacda411b6bc9a899ba479f7a80c4126eec49f0f2f/ppocrv5-litert.json",size:515,sha1:"3960453a00e00e6402acd1aa9981a680afcc745c"},candidates:{fp32:{weightsSize:43005564,size:55991543,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp32.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp32"},description:"FP16 detector + FP32 recognizer; device selects detector, recognizer uses wasm.",recognizerDevice:"wasm",candidateDevices:["wasm","webgpu"]},fp16:{weightsSize:27268016,size:40253995,runtimeBytes:12911967,sharedModelBytes:74012,modelKeys:["ppocr_det_fp16.tflite","ppocr_rec_fp16.tflite","ppocrv5_dict.txt"],dtype:{detector:"fp16",recognizer:"fp16"},description:"FP16 detector + FP16 recognizer; device selects detector, recognizer uses wasm.",recognizerDevice:"wasm",candidateDevices:["wasm","webgpu"]}},qualityGate:"Normalized full-menu character error rate <=0.05, all six independently transcribed lines recovered, finite in-bounds line geometry and non-repetitive output.",invalidatedBy:["artifact revision change","runtime version change","fixture or quality-gate change","browser/backend behavior change"],results:[{precision:"fp32",device:"webgpu",status:"pass",runtime:{loadMs:19686.90000000596,inferenceMs:829.0999999940395,totalMs:20533.09999999404,grade:"excellent",imagesPerSecond:1.2061271258077302},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.911,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.969,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06317274305555555,y:.396875,w:.29052734375,h:.0703125,text:"Cappuccino 4.10",score:.998,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.967,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06317274305555555,y:.6828125,w:.2867296006944444,h:.0703125,text:"Open 8:00-18:00",score:.992,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06574797453703704,y:.828125,w:.2814127604166667,h:.059375,text:"Free Wi-Fi inside",score:.959,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"wasm",fullyAccelerated:!0,requested:"wasm"},execution:"mixed-webgpu-wasm"},timings:{detectorMs:27.80000001192093,recognizerMs:765.6999999880791},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]},{precision:"fp32",device:"wasm",status:"pass",runtime:{loadMs:20642.90000000596,inferenceMs:1068.7999999821186,totalMs:21730.70000001788,grade:"good",imagesPerSecond:.9356287425306234},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.911,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.972,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06378580729166666,y:.396875,w:.2895779079861111,h:.0703125,text:"Cappuccino 4.10",score:.998,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.967,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06378580729166666,y:.6828125,w:.2857801649305556,h:.0703125,text:"Open 8:00-18:00",score:.983,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06543029031635803,y:.825,w:.28200352044753085,h:.0640625,text:"Free Wi-Fi inside",score:.96,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"wasm",fullyAccelerated:!1,requested:"wasm"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"wasm",fullyAccelerated:!0,requested:"wasm"},execution:"wasm"},timings:{detectorMs:284.59999999403954,recognizerMs:756.2000000178814},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]},{precision:"fp16",device:"webgpu",status:"pass",runtime:{loadMs:26406.90000000596,inferenceMs:784.0999999940395,totalMs:27211.70000001788,grade:"excellent",imagesPerSecond:1.2753475322122199},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.91,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.968,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06317274305555555,y:.396875,w:.29052734375,h:.0703125,text:"Cappuccino 4.10",score:.998,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.967,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06317274305555555,y:.6828125,w:.2867296006944444,h:.0703125,text:"Open 8:00-18:00",score:.992,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06574797453703704,y:.828125,w:.2814127604166667,h:.059375,text:"Free Wi-Fi inside",score:.959,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"wasm",fullyAccelerated:!0,requested:"wasm"},execution:"mixed-webgpu-wasm"},timings:{detectorMs:21.19999998807907,recognizerMs:732.3999999761581},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]},{precision:"fp16",device:"wasm",status:"pass",runtime:{loadMs:13544,inferenceMs:1023,totalMs:14588.40000000596,grade:"good",imagesPerSecond:.9775171065493646},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.91,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.971,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06378580729166666,y:.396875,w:.2895779079861111,h:.0703125,text:"Cappuccino 4.10",score:.998,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.967,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06378580729166666,y:.6828125,w:.2857801649305556,h:.0703125,text:"Open 8:00-18:00",score:.983,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06543029031635803,y:.825,w:.28200352044753085,h:.0640625,text:"Free Wi-Fi inside",score:.959,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"wasm",fullyAccelerated:!1,requested:"wasm"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"wasm",fullyAccelerated:!0,requested:"wasm"},execution:"wasm"},timings:{detectorMs:264.80000001192093,recognizerMs:735.1999999582767},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]}],environment:"Isolated Chrome 156.0.8078.79 module worker per case on macOS arm64; LiteRT.js 2.6.0; cold model cache",diagnostics:{note:"GPU recognizer experiments are retained separately. Public device selects the detector; public FP16/FP32 configurations keep the recognizer on WASM. No custom precision names or core API changes.",results:[{precision:"fp32-gpu-recognition",device:"webgpu",status:"pass",runtime:{loadMs:15847.5,inferenceMs:1177.0999999940395,totalMs:17043.59999999404,grade:"good",imagesPerSecond:.8495454931654606},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.869,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.983,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06317274305555555,y:.396875,w:.29052734375,h:.0703125,text:"Cappuccino 4.10",score:.996,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.935,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06317274305555555,y:.6828125,w:.2867296006944444,h:.0703125,text:"Open 8:00-18:00",score:.944,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06574797453703704,y:.828125,w:.2814127604166667,h:.059375,text:"Free Wi-Fi inside",score:.944,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},execution:"webgpu"},timings:{detectorMs:19.900000005960464,recognizerMs:36.400000005960464},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]},{precision:"fp32-gpu-recognition",device:"wasm",status:"pass",runtime:{loadMs:22134,inferenceMs:336.09999999403954,totalMs:22490.20000001788,grade:"excellent",imagesPerSecond:2.9753049688120625},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.869,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.981,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06378580729166666,y:.396875,w:.2895779079861111,h:.0703125,text:"Cappuccino 4.10",score:.997,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.932,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06378580729166666,y:.6828125,w:.2857801649305556,h:.0703125,text:"Open 8:00-18:00",score:.98,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06543029031635803,y:.825,w:.28200352044753085,h:.0640625,text:"Free Wi-Fi inside",score:.944,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"wasm",fullyAccelerated:!1,requested:"wasm"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},execution:"mixed-wasm-webgpu"},timings:{detectorMs:262.69999998807907,recognizerMs:46.200000047683716},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]},{precision:"fp16-gpu-recognition",device:"webgpu",status:"pass",runtime:{loadMs:12402.100000023842,inferenceMs:142.2999999821186,totalMs:12573.59999999404,grade:"excellent",imagesPerSecond:7.027406887741812},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.869,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.983,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06317274305555555,y:.396875,w:.29052734375,h:.0703125,text:"Cappuccino 4.10",score:.997,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.938,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06317274305555555,y:.6828125,w:.2867296006944444,h:.0703125,text:"Open 8:00-18:00",score:.944,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06574797453703704,y:.828125,w:.2814127604166667,h:.059375,text:"Free Wi-Fi inside",score:.944,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},execution:"webgpu"},timings:{detectorMs:17.700000017881393,recognizerMs:44.30000001192093},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]},{precision:"fp16-gpu-recognition",device:"wasm",status:"pass",runtime:{loadMs:26938.5,inferenceMs:332,totalMs:27293.40000000596,grade:"excellent",imagesPerSecond:3.0120481927710845},cleanup:{modelDisposed:!0,cacheClearedBeforeCase:!0,cacheClearedAfterCase:!0,workerTerminated:!0,deletedEntries:3,browserClosed:!0},loadStrategy:"direct-init",nativeOutput:{text:`Corner Cafe
Espresso 3.20
Cappuccino 4.10
Green tea 3.50
Open 8:00-18:00
Free Wi-Fi inside`,lines:[{text:"Corner Cafe",pieces:[{x:.06384910300925926,y:.1,w:.2639853395061728,h:.071875,text:"Corner Cafe",score:.869,group:0,midWord:!1}]},{text:"Espresso 3.20",pieces:[{x:.06522171585648148,y:.2546875,w:.23951099537037038,h:.0671875,text:"Espresso 3.20",score:.981,group:1,midWord:!1}]},{text:"Cappuccino 4.10",pieces:[{x:.06378580729166666,y:.396875,w:.2895779079861111,h:.0703125,text:"Cappuccino 4.10",score:.997,group:2,midWord:!1}]},{text:"Green tea 3.50",pieces:[{x:.06414568865740741,y:.5421875,w:.25014467592592593,h:.0609375,text:"Green tea 3.50",score:.935,group:3,midWord:!1}]},{text:"Open 8:00-18:00",pieces:[{x:.06378580729166666,y:.6828125,w:.2857801649305556,h:.0703125,text:"Open 8:00-18:00",score:.979,group:4,midWord:!1}]},{text:"Free Wi-Fi inside",pieces:[{x:.06543029031635803,y:.825,w:.28200352044753085,h:.0640625,text:"Free Wi-Fi inside",score:.944,group:5,midWord:!1}]}],width:1080,height:700,acceleration:{detector:{inputs:[{name:"args_0",shape:[1,3,640,640],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,1,640,640],dtype:"float32"}],actual:"wasm",fullyAccelerated:!1,requested:"wasm"},recognizer:{inputs:[{name:"args_0",shape:[1,3,48,320],dtype:"float32"}],outputs:[{name:"output_0",shape:[1,40,18385],dtype:"float32"}],actual:"webgpu",fullyAccelerated:!0,requested:"webgpu"},execution:"mixed-wasm-webgpu"},timings:{detectorMs:257.2000000178814,recognizerMs:48.40000003576279},windows:6},quality:{characterErrorRate:0,lineRecall:1,geometry:!0,shape:!0,repetitive:!1,passed:!0},networkFailures:[]}]}}};W(globalThis).configure(f);const D={supportedModes:["webai"],supportedPrecisions:Object.keys(k),supportedPrecisionsDevicesMap:k,doesSupportStreamGeneration:!1,externalInterrupt:!0,workerVersion:"v4",transformersJsVersion:null,cacheModelId:f.model.repository},c={initialized:!1,initializing:!1,generating:!1},I=URL.createObjectURL(new Blob([`// BEGIN LOCALAI MODEL BACKUP FALLBACK (generated by scripts/model-backup/install-workers.mjs)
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
`,`(function(){// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

/**
 * PP-OCRv5 pipeline pieces shared by the offscreen engine and the
 * verification/e2e harnesses. No chrome.*, no model I/O, no imports: the
 * recognition loop (recognizeLines) gets the recognizer and its canvases
 * from the caller. Also bundled into the web demos' ppocr page
 * (samples/web_demos/src/ppocr/): after a change, rebuild samples/web_demos/
 * dist/ and run \`npm run check -- ppocr\` there.
 *
 * Spec source: litert-community/PP-OCRv5-LiteRT model card.
 *   det: image [1,3,640,640] NCHW, /255 then ImageNet mean/std
 *        → prob map [1,1,640,640]
 *   rec: line [1,3,48,320] NCHW, (x/255 − 0.5)/0.5, keep-aspect h=48,
 *        zero-pad to width 320 → CTC logits [1,T,18385]
 *   dict: 18383 lines; CTC layout = blank(0) + dict + space(18384)
 */

const DET_SIZE = 640;
const REC_H = 48;
const REC_W = 320;
// A rec window reads at most REC_W/REC_H ≈ 6.7 of width:height. Lines longer
// than that are split at prob-map valleys (see splitLongBox).
const REC_MAX_RATIO = REC_W / REC_H;

const IMAGENET_MEAN = [0.485, 0.456, 0.406];
const IMAGENET_STD = [0.229, 0.224, 0.225];

/** RGBA ImageData (any size) → det input: stretch to 640×640, ImageNet
 * mean/std, NCHW. Returns {nchw, scaleX, scaleY} — box coords map back to
 * source pixels via the two scales. */
function detPreprocess(rgba, srcW, srcH) {
  // Caller draws the source onto a 640×640 canvas; this just normalizes.
  const plane = DET_SIZE * DET_SIZE;
  const nchw = new Float32Array(3 * plane);
  for (let i = 0; i < plane; i++) {
    for (let c = 0; c < 3; c++) {
      nchw[c * plane + i] = (rgba[i * 4 + c] / 255 - IMAGENET_MEAN[c]) / IMAGENET_STD[c];
    }
  }
  return { nchw, scaleX: srcW / DET_SIZE, scaleY: srcH / DET_SIZE };
}

/**
 * DB prob map → text-line boxes in det (640²) space.
 * Approximation of DB postprocess: binarize at \`thresh\`, 4-connected
 * components (BFS), drop tiny/low-confidence blobs, pad each box
 * (~unclip), then merge horizontally-adjacent boxes into lines — DB's
 * shrunk map often splits one visual line at wide word gaps.
 * Returns [{x0, y0, x1, y1, score}] sorted top-to-bottom, left-to-right.
 */
function probToBoxes(prob, { thresh = 0.3, minScore = 0.5, minSize = 3 } = {}) {
  const W = DET_SIZE;
  const labels = new Int32Array(W * W); // 0 = unvisited/below-threshold
  const comps = [];
  const stack = new Int32Array(W * W);
  for (let i = 0; i < W * W; i++) {
    if (labels[i] !== 0 || prob[i] <= thresh) continue;
    const label = comps.length + 1;
    let top = 0;
    stack[top++] = i;
    labels[i] = label;
    let minX = W, minY = W, maxX = 0, maxY = 0, sum = 0, count = 0;
    while (top > 0) {
      const p = stack[--top];
      const x = p % W;
      const y = (p / W) | 0;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      sum += prob[p];
      count++;
      if (x > 0 && labels[p - 1] === 0 && prob[p - 1] > thresh) { labels[p - 1] = label; stack[top++] = p - 1; }
      if (x < W - 1 && labels[p + 1] === 0 && prob[p + 1] > thresh) { labels[p + 1] = label; stack[top++] = p + 1; }
      if (y > 0 && labels[p - W] === 0 && prob[p - W] > thresh) { labels[p - W] = label; stack[top++] = p - W; }
      if (y < W - 1 && labels[p + W] === 0 && prob[p + W] > thresh) { labels[p + W] = label; stack[top++] = p + W; }
    }
    comps.push({ minX, minY, maxX, maxY, score: sum / count });
  }

  let boxes = [];
  for (const c of comps) {
    const w = c.maxX - c.minX + 1;
    const h = c.maxY - c.minY + 1;
    if (w < minSize || h < minSize || c.score < minScore) continue;
    // DB's training shrinks text masks — the raw component is SMALLER than
    // the glyphs (measured: 26px text → 16px box). Grow it back with the
    // real DB unclip formula, d = ratio·area/(2·perimeter): ≈0.75·h for
    // long thin lines. Too little pad crops ascenders/descenders and
    // over-stretches the rec strip.
    const pad = Math.min(40, Math.max(2, Math.round((1.5 * w * h) / (2 * (w + h)))));
    boxes.push({
      x0: Math.max(0, c.minX - pad),
      y0: Math.max(0, c.minY - pad),
      x1: Math.min(W - 1, c.maxX + pad),
      y1: Math.min(W - 1, c.maxY + pad),
      score: c.score,
    });
  }

  // Merge boxes on the same text line: strong vertical overlap and a
  // horizontal gap smaller than the line height.
  boxes.sort((a, b) => a.x0 - b.x0);
  let merged = true;
  while (merged) {
    merged = false;
    for (let i = 0; i < boxes.length && !merged; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const ha = a.y1 - a.y0;
        const hb = b.y1 - b.y0;
        const overlap = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
        if (overlap < 0.5 * Math.min(ha, hb)) continue;
        const gap = Math.max(a.x0, b.x0) - Math.min(a.x1, b.x1);
        if (gap > 1.2 * Math.min(ha, hb)) continue;
        boxes[i] = {
          x0: Math.min(a.x0, b.x0),
          y0: Math.min(a.y0, b.y0),
          x1: Math.max(a.x1, b.x1),
          y1: Math.max(a.y1, b.y1),
          score: (a.score + b.score) / 2,
        };
        boxes.splice(j, 1);
        merged = true;
        break;
      }
    }
  }

  boxes.sort((a, b) => (a.y0 - b.y0) || (a.x0 - b.x0));
  return boxes;
}

/**
 * A det box wider than REC_MAX_RATIO × height must be read in several rec
 * windows. Cut at gaps in the prob map's column profile — never through a
 * glyph. The raw profile dips between CHARACTERS too (and between a kana
 * base and its dakuten), so smooth it over ~h/5 first, then prefer the
 * WIDEST low run (a real word/phrase gap) inside the search window over the
 * single lowest column. Returns x-ranges in det space.
 */
function splitLongBox(prob, box, maxRatio = REC_MAX_RATIO * 0.92) {
  const W = DET_SIZE;
  const h = box.y1 - box.y0 + 1;
  const w = box.x1 - box.x0 + 1;
  const maxW = Math.max(8, Math.round(h * maxRatio));
  if (w <= maxW) return [[box.x0, box.x1]];

  // Column ink profile from the prob map, box-blurred over radius ~h/5.
  const raw = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let y = box.y0; y <= box.y1; y++) s += prob[y * W + box.x0 + x];
    raw[x] = s / h;
  }
  const r = Math.max(1, Math.round(h / 5));
  const profile = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    let s = 0;
    let n = 0;
    for (let k = Math.max(0, x - r); k <= Math.min(w - 1, x + r); k++) { s += raw[k]; n++; }
    profile[x] = s / n;
  }
  let peak = 0;
  for (let x = 0; x < w; x++) if (profile[x] > peak) peak = profile[x];
  const low = peak * 0.12;

  const pieces = [];
  let start = 0;
  while (w - start > maxW) {
    const idealEnd = start + maxW;
    const from = Math.max(start + Math.round(maxW * 0.5), start + 4);
    // Widest low run inside [from, idealEnd] → cut at its center.
    let bestRunStart = -1;
    let bestRunLen = 0;
    let runStart = -1;
    for (let x = from; x <= idealEnd + 1; x++) {
      const isLow = x <= idealEnd && profile[x] <= low;
      if (isLow && runStart < 0) runStart = x;
      if (!isLow && runStart >= 0) {
        if (x - runStart > bestRunLen) { bestRunLen = x - runStart; bestRunStart = runStart; }
        runStart = -1;
      }
    }
    let cut;
    if (bestRunLen > 0) {
      cut = bestRunStart + (bestRunLen >> 1);
    } else {
      // No real gap — fall back to the lowest smoothed column.
      cut = idealEnd;
      let bestV = Infinity;
      for (let x = idealEnd; x >= from; x--) {
        if (profile[x] < bestV) { bestV = profile[x]; cut = x; }
      }
    }
    pieces.push([box.x0 + start, box.x0 + cut]);
    start = cut + 1;
  }
  pieces.push([box.x0 + start, box.x1]);
  return pieces;
}

/**
 * Column ink profile of a rendered line strip (RGBA, w×h): per column, the
 * max absolute deviation from the background color (estimated from the
 * strip's corners), 0..765. Sharp enough to see true inter-word gaps —
 * unlike the det prob map, whose minima fall inside glyphs.
 * Returns {profile, bg} — bg so callers can pad rec windows with real
 * background (content flush against a window edge makes the recognizer
 * hallucinate phantom edge characters, on every backend).
 */
function columnInkProfile(rgba, w, h) {
  let br = 0, bg_ = 0, bb = 0, n = 0;
  for (const [cx, cy] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) {
    for (let d = 0; d < 3; d++) {
      const x = Math.min(w - 1, Math.max(0, cx + (cx === 0 ? d : -d)));
      const i = (cy * w + x) * 4;
      br += rgba[i]; bg_ += rgba[i + 1]; bb += rgba[i + 2]; n++;
    }
  }
  br /= n; bg_ /= n; bb /= n;
  const profile = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    let m = 0;
    for (let y = 0; y < h; y++) {
      const i = (y * w + x) * 4;
      const d = Math.abs(rgba[i] - br) + Math.abs(rgba[i + 1] - bg_) + Math.abs(rgba[i + 2] - bb);
      if (d > m) m = d;
    }
    profile[x] = m;
  }
  return { profile, bg: [Math.round(br), Math.round(bg_), Math.round(bb)] };
}

/**
 * Split a 48-high line strip of width lw into rec windows using the ink
 * profile. Cuts only at true background gaps (runs of near-background
 * columns); when a stretch has no gap, the window is allowed to grow to
 * squashLimit and squashed into REC_W at rec time (mild squash is in the
 * model's training distribution; cutting through a glyph never is).
 * A gap narrower than wordGap is the space between two letters, not two
 * words (on the fixtures: letters 1–8 px apart, words 9–19 px, at 48 px ≈
 * 1 em). Rather than split a word, a window reaches up to 10% past maxW
 * for a word gap; when there is none, the window after the cut gets
 * midWord, and windowSeparator joins it to the one before without a space.
 * Returns [{from, to, midWord}] in strip px; (to − from) may exceed maxW.
 */
function splitByInk(profile, lw, {
  maxW = REC_W, squashLimit = REC_W * 2.2, gapFrac = 0.06, wordGap = REC_H * 0.15,
} = {}) {
  if (lw <= maxW) return [{ from: 0, to: lw, midWord: false }];
  let peak = 0;
  for (let x = 0; x < lw; x++) if (profile[x] > peak) peak = profile[x];
  const low = Math.max(12, peak * gapFrac);
  // Whole width of the background run around column x, also the part
  // outside the search window; 0 inside ink.
  const runWidth = (x) => {
    let a = Math.round(x);
    if (!(profile[a] <= low)) return 0;
    let b = a;
    while (a > 0 && profile[a - 1] <= low) a--;
    while (b < lw - 1 && profile[b + 1] <= low) b++;
    return b - a + 1;
  };
  // Center of the widest background run (≥ 2 px) inside [a, b], or null.
  const widestRun = (a, b) => {
    let bestRunStart = -1;
    let bestRunLen = 0;
    let runStart = -1;
    for (let x = a; x <= b + 1; x++) {
      const isLow = x <= b && x < lw && profile[x] <= low;
      if (isLow && runStart < 0) runStart = x;
      if (!isLow && runStart >= 0) {
        if (x - runStart > bestRunLen) { bestRunLen = x - runStart; bestRunStart = runStart; }
        runStart = -1;
      }
    }
    return bestRunLen >= 2 ? bestRunStart + (bestRunLen >> 1) : null;
  };

  const pieces = [];
  let start = 0;
  let midWord = false;
  for (;;) {
    const remaining = lw - start;
    if (remaining <= squashLimit) {
      // One (possibly squashed) window beats cutting: every boundary is a
      // chance for a duplicated or phantom edge character.
      pieces.push({ from: start, to: lw, midWord });
      break;
    }
    let cut = widestRun(start + Math.round(maxW * 0.55), start + maxW);
    if (cut == null || runWidth(cut) < wordGap) {
      // Only letter gaps here: a word gap a little past maxW (mildly
      // squashed at rec time) beats cutting the word.
      const past = widestRun(start + maxW + 1, Math.min(lw - 1, start + Math.round(maxW * 1.1)));
      if (past != null && runWidth(past) >= wordGap) cut = past;
    }
    if (cut != null) {
      pieces.push({ from: start, to: cut, midWord });
      midWord = runWidth(cut) < wordGap;
      start = cut;
    } else if (remaining <= squashLimit) {
      pieces.push({ from: start, to: lw, midWord });
      break;
    } else {
      // No gap in the window — take a squashed oversized window and search
      // for the next gap beyond it.
      // Integer column: a fractional end would index the profile at x.8
      // and leave every later window without ink bounds.
      let end = Math.min(lw, start + Math.floor(squashLimit));
      for (let x = end; x >= start + maxW; x--) {
        if (profile[x] <= low) { end = x; break; }
      }
      pieces.push({ from: start, to: end, midWord });
      // no gap at all → end cuts through a glyph (runWidth 0)
      midWord = runWidth(end) < wordGap;
      start = end;
    }
    if (start >= lw - 2) break;
  }
  return pieces;
}

/** Widest background run strictly inside [from, to) (15% edge exclusion),
 * or null. Used to re-split a window whose decode scored poorly. */
function widestInteriorGap(profile, from, to) {
  const w = to - from;
  const a = from + Math.round(w * 0.15);
  const b = to - Math.round(w * 0.15);
  let peak = 0;
  for (let x = from; x < to; x++) if (profile[x] > peak) peak = profile[x];
  const low = Math.max(12, peak * 0.06);
  let bestStart = -1;
  let bestLen = 0;
  let runStart = -1;
  for (let x = a; x <= b; x++) {
    const isLow = x < b && profile[x] <= low;
    if (isLow && runStart < 0) runStart = x;
    if (!isLow && runStart >= 0) {
      if (x - runStart > bestLen) { bestLen = x - runStart; bestStart = runStart; }
      runStart = -1;
    }
  }
  if (bestLen < 2) return null;
  return bestStart + (bestLen >> 1);
}

/** Tighten [from, to) to the actual ink columns (profile above the same
 * relative threshold splitByInk uses), with a small margin. Returns null
 * when the range holds no ink at all. */
function inkBounds(profile, from, to, margin = 4) {
  let peak = 0;
  for (let x = from; x < to; x++) if (profile[x] > peak) peak = profile[x];
  const low = Math.max(12, peak * 0.06);
  let a = -1;
  let b = -1;
  for (let x = from; x < to; x++) {
    if (profile[x] > low) { if (a < 0) a = x; b = x; }
  }
  if (a < 0) return null;
  return { from: Math.max(from, a - margin), to: Math.min(to, b + 1 + margin) };
}

/** RGBA ImageData of a line crop already resized to 48×contentW (≤320) →
 * rec input tensor data, zero-padded ((0/255−0.5)/0.5 = −1) to 48×320. */
function recPreprocess(rgba, contentW) {
  const plane = REC_H * REC_W;
  const nchw = new Float32Array(3 * plane).fill(-1);
  for (let y = 0; y < REC_H; y++) {
    for (let x = 0; x < contentW; x++) {
      const src = (y * contentW + x) * 4;
      const dst = y * REC_W + x;
      nchw[dst] = rgba[src] / 255 / 0.5 - 1;
      nchw[plane + dst] = rgba[src + 1] / 255 / 0.5 - 1;
      nchw[2 * plane + dst] = rgba[src + 2] / 255 / 0.5 - 1;
    }
  }
  return nchw;
}

/** CTC greedy decode. logits [T, C] flat → {text, ids, score} where ids are
 * the per-timestep argmaxes and score is the mean top1−top2 margin over
 * non-blank timesteps. Real text scores high (≳0.5); hallucinations on
 * decorative blobs (avatars, UI bars) hover near zero — filter on it. */
function ctcDecode(logits, T, C, chars) {
  const ids = new Int32Array(T);
  let marginSum = 0;
  let marginN = 0;
  for (let t = 0; t < T; t++) {
    const off = t * C;
    let best = 0;
    let bestV = logits[off];
    let second = -Infinity;
    for (let c = 1; c < C; c++) {
      const v = logits[off + c];
      if (v > bestV) { second = bestV; bestV = v; best = c; }
      else if (v > second) second = v;
    }
    ids[t] = best;
    if (best !== 0) { marginSum += bestV - second; marginN++; }
  }
  let text = '';
  for (let t = 0; t < T; t++) {
    const c = ids[t];
    if (c !== 0 && (t === 0 || c !== ids[t - 1])) text += chars[c] ?? '';
  }
  return { text, ids: Array.from(ids), score: marginN ? marginSum / marginN : 0 };
}

/** dict file text → CTC char table (blank + 18383 chars + space). */
function buildCharTable(dictText) {
  const lines = dictText.split('\\n');
  if (lines[lines.length - 1] === '') lines.pop();
  return ['', ...lines, ' '];
}

const CJK_EDGE = /[぀-ヿ㐀-䶿一-鿿。、!?」』)]$|^[぀-ヿ㐀-䶿一-鿿「『(]/;

/** Text between two adjacent rec windows of one line (line objects): none
 * where the cut went through a word (after.midWord, see splitByInk) or at a
 * CJK edge, else one space. Shared by groupLines and the overlay's
 * selectable text, so a copied selection reads the same as Copy all. */
function windowSeparator(before, after) {
  if (after.midWord) return '';
  return CJK_EDGE.test(before.text.slice(-1)) || CJK_EDGE.test(after.text[0]) ? '' : ' ';
}

/**
 * Rec windows that split one detected line share a group id. Merge them back
 * into logical lines: search and copy both need the whole line, because a
 * phrase can straddle a window boundary ("power outlets" split as
 * "has 8 power" + "outlets for 20 people"). Returns [{text, pieces}] where
 * pieces keep their own rects for highlighting.
 */
function groupLines(lines) {
  const out = [];
  let prev = null;
  for (const line of lines) {
    const same = line.group != null && line.group === prev && out.length;
    if (same) {
      const g = out[out.length - 1];
      g.text += windowSeparator(g.pieces[g.pieces.length - 1], line) + line.text;
      g.pieces.push(line);
    } else {
      out.push({ text: line.text, pieces: [line] });
    }
    prev = line.group ?? null;
  }
  return out;
}

// --- recognition loop ----------------------------------------------------------

// Background frame around every rec window, px at rec scale.
const EDGE_PAD = 8;
// Mean CTC top1−top2 margin below which a "line" is treated as a
// hallucination on a decorative blob (avatar, UI bar) and dropped. Real
// text on the mock posts scores ≳0.5; the fake-header bars scored ≈0.05.
const SCORE_MIN = 0.2;
const CJK_RE = /[぀-ヿ㐀-䶿一-鿿]/;

/**
 * Recognize one window of a line strip, robustly.
 *
 * The recognizer has deterministic failure pockets: a crop that renders
 * clean text can decode to confident-looking garbage ("Every day" →
 * "YveerydaYyw"), and a tiny geometry change (slight rescale/shift) moves
 * it back out of the pocket. Failed pockets score low (≤0.62 mean CTC
 * margin) while healthy decodes score ≥0.85, so: decode geometry variants
 * until one is healthy and keep the highest-scoring one. Content is always
 * framed with real background — flush edges hallucinate phantom edge
 * characters.
 */
async function recognizeWindow(rec, strip, from, pw, bg, maxVariants = 5) {
  const C = rec.chars.length;
  const variants = [
    { pad: EDGE_PAD, scale: 1, grow: 0 },
    // Short crops left at native scale sit in a pocket: a clean "Notes for"
    // (203 px of a 304 px window) decoded as "Yotesow" at margin 0.15, and
    // stretching the same pixels to fill the window read it correctly at
    // 0.95. Capped at 2.5× so a one-word crop is not smeared.
    { pad: EDGE_PAD, scale: 1, grow: 0, fill: true },
    { pad: EDGE_PAD + 10, scale: 0.92, grow: 0 },
    { pad: EDGE_PAD, scale: 0.96, grow: 10 }, // widened bounds: new context
    { pad: EDGE_PAD + 4, scale: 0.85, grow: 0 },
    { pad: EDGE_PAD, scale: 1, grow: 22 },
  ].slice(0, maxVariants);
  let best = null;
  let ms = 0;
  for (const v of variants) {
    const f = Math.max(0, from - v.grow);
    const w = Math.min(strip.width - f, pw + v.grow + (from - f));
    const availW = REC_W - 2 * v.pad;
    const natW = Math.round(w * v.scale);
    const drawnW = v.fill
      ? Math.min(availW, Math.round(natW * 2.5))
      : Math.min(availW, natW);
    const drawnH = Math.round(REC_H * v.scale);
    const contentW = Math.min(REC_W, drawnW + 2 * v.pad);
    const win = rec.makeCanvas(contentW, REC_H);
    const ctx = win.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = \`rgb(\${bg[0]},\${bg[1]},\${bg[2]})\`;
    ctx.fillRect(0, 0, contentW, REC_H);
    ctx.drawImage(strip, f, 0, w, REC_H,
      v.pad, Math.floor((REC_H - drawnH) / 2), drawnW, drawnH);
    const rgba = ctx.getImageData(0, 0, contentW, REC_H).data;
    const out = await rec.recognize(recPreprocess(rgba, contentW));
    ms += out.ms;
    const d = ctcDecode(out.data, out.data.length / C, C, rec.chars);
    if (!best || d.score > best.score) best = d;
    // Healthy decode — no need to pay for more variants.
    if (best.score >= 0.85) break;
  }
  return { text: best.text, score: best.score, ms };
}

/** Recognize [from, to) of a strip; when the decode scores poorly, re-split
 * at the widest interior background gap and keep the halves if they read
 * better. Squashed Latin windows lose thin glyphs — two unsquashed halves
 * usually recover them. */
async function recognizePiece(rec, strip, profile, from, to, bg, depth = 0) {
  const pw = to - from;
  // Depth-0 windows get the full variant sweep; re-split halves get a
  // cheaper one so a stubborn window can't multiply into dozens of runs.
  const r = await recognizeWindow(rec, strip, from, pw, bg, depth === 0 ? 6 : 2);
  if (r.score >= 0.75 || depth >= 2 || pw < 60) return r;
  const cut = widestInteriorGap(profile, from, to);
  if (cut == null) return r;
  const left = await recognizePiece(rec, strip, profile, from, cut, bg, depth + 1);
  const right = await recognizePiece(rec, strip, profile, cut, to, bg, depth + 1);
  const combinedScore = Math.min(left.score, right.score);
  if (combinedScore <= r.score) return { ...r, ms: r.ms + left.ms + right.ms };
  const sep = !left.text || !right.text
    || (CJK_RE.test(left.text.slice(-1)) && CJK_RE.test(right.text[0])) ? '' : ' ';
  return {
    text: left.text + sep + right.text,
    score: combinedScore,
    ms: r.ms + left.ms + right.ms,
  };
}

/**
 * Detected line boxes → recognized text: per box, the whole line is drawn
 * once at rec height from the FULL-RES source and split on the strip's own
 * ink profile, and every window is read by recognizePiece. The caller
 * brings the model and the canvases:
 *   recognize(nchw) → Promise<{data, ms}>: the recognizer's CTC logits
 *     [T, C] for one [1, 3, REC_H, REC_W] input, and the time it took
 *   makeCanvas(w, h) → a canvas with a 2D context (an OffscreenCanvas)
 *   onLine(i, n), optional: called before box i of n is read
 * source = the image the boxes were found on (an ImageBitmap); boxes =
 * probToBoxes output; chars = buildCharTable output.
 * Returns {lines, windows, recMs}: lines = [{x, y, w, h, text, score, group,
 * midWord}] with rects as fractions of the source size; windows = windows
 * read (retries not counted); recMs = the time spent in recognize().
 */
async function recognizeLines(source, boxes, { chars, recognize, makeCanvas, onLine = null }) {
  const rec = { chars, recognize, makeCanvas };
  const nw = source.width;
  const nh = source.height;
  const scaleX = nw / DET_SIZE;
  const scaleY = nh / DET_SIZE;
  const lines = [];
  let recMs = 0;
  let windows = 0;
  for (const [group, box] of boxes.entries()) {
    onLine?.(group, boxes.length);
    // Render the whole detected line once at rec height; split on the strip's
    // own ink profile (source pixels — the det map is too blurry to find true
    // gaps and its minima fall inside glyphs).
    const sx = box.x0 * scaleX;
    const sy = box.y0 * scaleY;
    const sw = (box.x1 - box.x0 + 1) * scaleX;
    const sh = (box.y1 - box.y0 + 1) * scaleY;
    const lw = Math.min(4096, Math.max(1, Math.round(REC_H * (sw / sh))));
    const strip = makeCanvas(lw, REC_H);
    const stripCtx = strip.getContext('2d', { willReadFrequently: true });
    stripCtx.drawImage(source, sx, sy, sw, sh, 0, 0, lw, REC_H);
    const stripRgba = stripCtx.getImageData(0, 0, lw, REC_H).data;
    const { profile, bg } = columnInkProfile(stripRgba, lw, REC_H);
    // Prefer one mildly squashed window over many cuts: every extra window
    // boundary is a chance for a duplicated/phantom edge character.
    const pieces = splitByInk(profile, lw, {
      maxW: REC_W - 2 * EDGE_PAD,
      squashLimit: (REC_W - 2 * EDGE_PAD) * 2.2,
    });

    let lastKept = -1; // index of the last piece that became a line
    for (const [i, piece] of pieces.entries()) {
      // Tighten to ink: unclip margins leave large variable bg runs at the
      // window edges, and rec quality is sensitive to them.
      const tight = inkBounds(profile, piece.from, piece.to);
      if (!tight) continue;
      const { from, to } = tight;
      const pw = to - from;
      if (pw < 3) continue;
      const best = await recognizePiece(rec, strip, profile, from, to, bg);
      recMs += best.ms;
      windows++;
      const { text, score } = best;
      if (!text.trim()) continue;
      if (score < SCORE_MIN) continue;
      const toSrc = sh / REC_H; // strip px → source px
      lines.push({
        x: (sx + from * toSrc) / nw,
        y: sy / nh,
        w: (pw * toSrc) / nw,
        h: sh / nh,
        text,
        score: +score.toFixed(3),
        group, // pieces of one detected line share a group → joined on copy
        // The cut before this window went through a word: joined without a
        // space, unless the window before it was dropped.
        midWord: piece.midWord && lastKept === i - 1,
      });
      lastKept = i;
    }
  }
  return { lines, windows, recMs };
}

let api,det,rec,chars,acceleration;
const reply=(id,type,data)=>self.postMessage({id,type,data});
async function bytes(url,id,localUrl){const cache=await caches.open('transformers-cache');const old=await cache.match(url);if(old)return new Uint8Array(await old.arrayBuffer());reply(id,'progress',{status:'initiate',file:url.split('/').at(-1)});const response=await fetch(localUrl??url);if(!response.ok)throw Error('Download HTTP '+response.status);const data=new Uint8Array(await response.arrayBuffer());await cache.put(url,new Response(data));reply(id,'progress',{status:'done',file:url.split('/').at(-1)});return data;}
function clear(){let error;for(const m of [det,rec])try{m?.delete()}catch(e){error??=e}det=rec=null;if(error)throw error;}
async function run(model,data,shape){const input=api.Tensor.fromTypedArray(data,shape);let outputs;try{const start=performance.now();outputs=await model.run([input]);return{data:Float32Array.from(await outputs[0].data()),ms:performance.now()-start}}finally{for(const o of outputs??[])o.delete();input.delete();}}
function details(model){return{inputs:model.getInputDetails().map(x=>({name:x.name,shape:Array.from(x.shape),dtype:x.dtype})),outputs:model.getOutputDetails().map(x=>({name:x.name,shape:Array.from(x.shape),dtype:x.dtype})),actual:model.options?.accelerator??'unknown',fullyAccelerated:model.isFullyAccelerated};}
self.onmessage=async({data:{id,type,data}})=>{try{if(type==='init'){clear();if(!api){const nativeFetch=self.fetch.bind(self);self.fetch=(input,init)=>nativeFetch(typeof input==='string'&&!/^[a-z]+:/i.test(input)?new URL(input,data.wasmUrl).href:input,init);const open=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(method,url,...rest){return open.call(this,method,typeof url==='string'&&!/^[a-z]+:/i.test(url)?new URL(url,data.wasmUrl).href:url,...rest)};if(typeof WebAssembly.Suspending!=='function')throw Error('JSPI support is required');const imported=await import(data.moduleUrl);await imported.loadLiteRt(data.wasmUrl,{jspi:true});api=imported}const dict=await bytes(data.base+'ppocrv5_dict.txt',id,data.localFiles?.['ppocrv5_dict.txt']);chars=buildCharTable(new TextDecoder().decode(dict));if(chars.length!==18385)throw Error('Unexpected CTC dictionary size');det=await api.loadAndCompile(await bytes(data.base+'ppocr_det_fp16.tflite',id,data.localFiles?.['ppocr_det_fp16.tflite']),{accelerator:data.detDevice,cpuOptions:{numThreads:1}});rec=await api.loadAndCompile(await bytes(data.base+data.recFile,id,data.localFiles?.[data.recFile]),{accelerator:data.recDevice,cpuOptions:{numThreads:1}});const d=details(det),r=details(rec);if(JSON.stringify(d.inputs[0].shape)!=='[1,3,640,640]'||JSON.stringify(d.outputs[0].shape)!=='[1,1,640,640]'||JSON.stringify(r.inputs[0].shape)!=='[1,3,48,320]'||JSON.stringify(r.outputs[0].shape)!=='[1,40,18385]')throw Error('Tensor signature mismatch');acceleration={detector:{...d,requested:data.detDevice},recognizer:{...r,requested:data.recDevice},execution:d.actual===r.actual?d.actual:'mixed-'+d.actual+'-'+r.actual};reply(id,'result',acceleration);}
else if(type==='download'){for(const f of ['ppocr_det_fp16.tflite',data.recFile,'ppocrv5_dict.txt'])await bytes(data.base+f,id,data.localFiles?.[f]);reply(id,'result',{status:'success'})}
else if(type==='generate'){if(!det||!rec)throw Error('Call init first');const response=await fetch(data.image);if(!response.ok)throw Error('Image HTTP '+response.status);const image=await createImageBitmap(await response.blob());try{if(image.width>8192||image.height>8192)throw Error('Image dimensions exceed 8192 pixels');const canvas=new OffscreenCanvas(DET_SIZE,DET_SIZE),ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0,DET_SIZE,DET_SIZE);const pre=detPreprocess(ctx.getImageData(0,0,DET_SIZE,DET_SIZE).data,image.width,image.height),detResult=await run(det,pre.nchw,[1,3,DET_SIZE,DET_SIZE]),boxes=probToBoxes(detResult.data),recognized=await recognizeLines(image,boxes,{chars,makeCanvas:(w,h)=>new OffscreenCanvas(w,h),recognize:nchw=>run(rec,nchw,[1,3,REC_H,REC_W])}),lines=groupLines(recognized.lines);reply(id,'result',{text:lines.map(l=>l.text).join('\\n'),lines,width:image.width,height:image.height,acceleration,timings:{detectorMs:detResult.ms,recognizerMs:recognized.recMs},windows:recognized.windows});}finally{image.close()}}
else if(type==='clear'){clear();reply(id,'result',{status:'success'})}else throw Error('Unknown bridge operation');}catch(e){reply(id,'error',{message:e.message})}};
})();`],{type:"text/javascript"})),z=new Worker(I);URL.revokeObjectURL(I);let N=0;const C=new Map;z.onmessage=({data:e})=>{const n=C.get(e.id);if(n){if(e.type==="progress"){n.progress?.(e.data);return}C.delete(e.id),e.type==="error"?n.reject(Error(e.data.message)):n.resolve(e.data)}},z.onerror=e=>{for(const n of C.values())n.reject(Error(e.message));C.clear()};const S=(e,n,i)=>new Promise((d,s)=>{const l=String(++N);C.set(l,{resolve:d,reject:s,progress:i}),z.postMessage({id:l,type:e,data:n})}),L="https://huggingface.co/"+f.model.repository+"/resolve/"+f.model.artifactRevision+"/";async function B(e){const n=k[e?.precision];if(!n)throw Error("Unsupported precision");const i=["ppocr_det_fp16.tflite",n.modelKeys[1],"ppocrv5_dict.txt"],[d,s]=await Promise.all([$("@litertjs/core@2.6.0","dist/index.js","litert_wasm_jspi_internal.wasm"),Promise.all(i.map(l=>U(L+l)))]);return{base:L,recFile:n.modelKeys[1],recDevice:n.recognizerDevice,detDevice:e.device,moduleUrl:d?.entry??"https://cdn.jsdelivr.net/npm/@litertjs/core@2.6.0/+esm",wasmUrl:d?.wasmUrl??f.runtime.engine.wasmUrl,localFiles:Object.fromEntries(i.map((l,w)=>[l,s[w]]))}}const E={configure(){},async init(e,n){if(!k[e?.precision]?.supportedDevices.includes(e?.device))throw Error("Unsupported precision/device");await S("init",await B(e),n)},async download(e,n){await S("download",await B(e),n)},async generate(e){const n=e?.userInput?.image;if(typeof n!="string"||!n.trim())throw Error("image must be a nonempty URL");let i;try{i=new URL(n)}catch{throw Error("image must be an absolute URL")}if(!["http:","https:","blob:"].includes(i.protocol))throw Error("Unsupported URL scheme");for(const d of["modelConfig","generateConfig"])if(e?.[d]!==void 0&&(!e[d]||typeof e[d]!="object"||Array.isArray(e[d])||Object.keys(e[d]).length))throw Error(d+" accepts no options");return await S("generate",{image:n})},async clearMemory(){await S("clear",{}),c.initialized=!1}};function v(e,n,i){W(self).postMessage({requestId:e,type:n,data:i})}function O(e,n){v(e,"downloadProgress",n)}W(self).addEventListener("message",async({data:e={}})=>{const{requestId:n,type:i,data:d}=e;try{switch(i){case"checkModelSupports":E.configure(d?.workerConfig),v(n,i,{...D,manifest:f});break;case"init":if(c.initializing||c.generating)throw new Error("Worker is busy");c.initializing=!0;try{await E.init(d,s=>O(n,s)),c.initialized=!0,v(n,i,{status:"success"})}finally{c.initializing=!1}break;case"download":if(c.initializing||c.generating)throw new Error("Worker is busy");c.initializing=!0;try{await E.download(d,s=>O(n,s)),v(n,i,{status:"success"})}finally{c.initializing=!1}break;case"generate":if(c.initializing)throw new Error("Worker is busy");if(!c.initialized)throw new Error("Call init before generate");if(c.generating)throw new Error("Generation already in progress");c.generating=!0;try{const s=await j(await H(d),l=>{const{returnVisualization:w,...x}=l.generateConfig??{};if(w!==void 0&&typeof w!="boolean")throw Error("generateConfig.returnVisualization must be boolean");return E.generate({...l,generateConfig:x})});v(n,"generated",{status:"success",result:G(s,{pieceScoreIsConfidence:!1})})}finally{c.generating=!1}break;case"clearMemory":if(c.initializing||c.generating)throw new Error("Worker is busy");c.initializing=!0;try{await E.clearMemory()}finally{c.initializing=!1}c.initialized=!1,v(n,i,{status:"success"});break;default:throw new Error(`Unknown operation: ${i}`)}}catch(s){v(n,"error",{message:s instanceof Error?s.message:String(s),context:i})}}),W(self).postMessage({type:"worker initialized",data:{success:!0,workerVersion:D.workerVersion,modelId:f.model.id}}),(function(e){if(typeof e.fetch!="function")return;e.__localaiModelBackupPinned&&typeof f<"u"&&Object.assign(e.__localaiModelBackupPinned,{repository:f.model.repository,revision:f.model.artifactRevision});function n(s){const l=s.XMLHttpRequest;if(typeof l!="function"||l.localaiModelBackup)return;const w=_=>{const o=new URL(_,s.location?.href),r="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(o.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(o.pathname))return`${r}runtime/v2/${o.hostname}${o.pathname}${o.search}`;const t=o.hostname==="huggingface.co"&&o.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!t)return null;const a=s.__localaiModelBackupPinned,p=/^[a-f0-9]{40}$/i.test(t[2])?t[2]:a?.repository===t[1]?a.revision:null;return p&&/^[a-f0-9]{40}$/i.test(p)?`${r}hf/${t[1]}/${p}/${t[3]}`:null};class x extends l{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const o=r=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes(r.type)&&r.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes(r.type)||r.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const a=w(this._backupSource);if(a){r.stopImmediatePropagation();try{this._retryBackup(a)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const r of["readystatechange","error","timeout","load","loadend"])this.addEventListener(r,o,!0)}open(o,r,t=!0,a,p){return this._backupMethod=String(o).toUpperCase(),this._backupSource=String(r),this._backupAsync=t,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(o,r,t,a,p)}setRequestHeader(o,r){return this._backupHeaders.set(String(o).toLowerCase(),r),super.setRequestHeader(o,r)}_retryBackup(o){const r=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,o,this._backupAsync),this.responseType=r,this.withCredentials=!1;for(const[t,a]of this._backupHeaders)["accept","range","if-range"].includes(t)&&super.setRequestHeader(t,a);super.send(null)}send(o=null){if(this._backupAsync)return super.send(o);let r;try{if(super.send(o),this.status>0&&this.status<400)return;r=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(a){r=a}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw r;const t=w(this._backupSource);if(!t)throw r;try{if(this._retryBackup(t),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(a){throw new AggregateError([r,a],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}s.XMLHttpRequest=x}if(n(e),e.fetch.localaiModelBackup)return;function i(s=globalThis.fetch.bind(globalThis),l){const w=globalThis,x="https://assets.localai.tools/models/backup/v1/";async function _(r){const t=new URL(r);if(["cdn.jsdelivr.net","esm.sh"].includes(t.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(t.pathname))return`${x}runtime/v2/${t.hostname}${t.pathname}${t.search}`;const a=t.hostname==="huggingface.co"&&t.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(a)return`${x}hf/${a[1]}/${a[2]}/_files.v2.json`;const p=t.hostname==="huggingface.co"&&t.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(p){const u=/^[a-f0-9]{40}$/i.test(p[2])?p[2]:l?.repository.replace(/^https:\/\/huggingface.co\//,"")===p[1]&&/^[a-f0-9]{40}$/i.test(l.revision)?l.revision:null;return u?`${x}hf/${p[1]}/${u}/${p[3]}`:null}if(!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(t.hostname)||!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(t.pathname)&&!t.hostname.startsWith("drive."))return null;t.hash="";const y=Array.from(new Uint8Array(await w.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t.href))),u=>u.toString(16).padStart(2,"0")).join(""),R=encodeURIComponent(decodeURIComponent(t.pathname.split("/").pop()||"artifact"));return`${x}url/${y}/${R}`}async function o(r,t){const a=new Request(r,t);if(!["GET","HEAD"].includes(a.method))return s(r,t);let p;try{p=await _(a.url)}catch{return s(r,t)}if(!p)return s(r,t);const y=()=>{if(a.signal.aborted)throw a.signal.reason??new DOMException("Aborted","AbortError")},R=async(m=0)=>{y();const h=new Headers;for(const g of["accept","range","if-range"])a.headers.has(g)&&h.set(g,a.headers.get(g));if(m){const g=a.headers.get("range"),A=g?.match(/^bytes=(\d+)-(\d*)$/);if(g&&!A)throw new Error("Cannot resume a nonstandard model byte range");h.set("range",`bytes=${Number(A?.[1]??0)+m}-${A?.[2]??""}`)}const b=await s(p,{method:a.method,headers:h,signal:a.signal,credentials:"omit",redirect:"follow"});if(!b.ok)throw new Error(`Model backup download failed (${b.status})`);if(m){const g=Number(a.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+m;if(b.status!==206||!b.headers.get("content-range")?.startsWith(`bytes ${g}-`))throw await b.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return b};let u;try{if(u=await s(r,t),y(),!u.ok)throw new Error(`Upstream model download failed (${u.status})`)}catch(m){y();try{return await R()}catch(h){throw new AggregateError([m,h],"Both original model source and LocalAI backup failed")}}if(a.method==="HEAD"||!u.body)return u;let M=u.body.getReader(),T=0,P=!1;const q=new ReadableStream({async pull(m){try{y();let h;try{h=await M.read()}catch(b){if(y(),P)throw b;P=!0;try{M=(await R(T)).body.getReader(),h=await M.read()}catch(g){throw new AggregateError([b,g],"Original model transfer and backup resume failed")}}h.done?m.close():(T+=h.value.byteLength,m.enqueue(h.value))}catch(h){m.error(h)}},cancel(m){return M.cancel(m)}}),F=new Response(q,{status:u.status,statusText:u.statusText,headers:u.headers});return Object.defineProperty(F,"url",{value:u.url||a.url}),F}return Object.assign(o,{localaiModelBackup:!0})}function d(s,l){return i()(s,l)}e.fetch=i(e.fetch.bind(e),typeof f>"u"?void 0:{repository:f.model.repository,revision:f.model.artifactRevision})})(globalThis);
