import{inferencePort as Ue}from"../inference-port.mjs";function Mt(J=globalThis.fetch.bind(globalThis),fe){const K=globalThis,L="https://assets.localai.tools/models/backup/v1/";async function te($){const P=new URL($);if(["cdn.jsdelivr.net","esm.sh"].includes(P.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(P.pathname))return`${L}runtime/v2/${P.hostname}${P.pathname}${P.search}`;const U=P.hostname==="huggingface.co"&&P.pathname.match(/^\/api\/models\/([^/]+\/[^/]+)\/tree\/([a-f0-9]{40})$/i);if(U)return`${L}hf/${U[1]}/${U[2]}/_files.v2.json`;const Y=P.hostname==="huggingface.co"&&P.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/i);if(Y){const ie=/^[a-f0-9]{40}$/i.test(Y[2])?Y[2]:fe?.repository.replace(/^https:\/\/huggingface.co\//,"")===Y[1]&&/^[a-f0-9]{40}$/i.test(fe.revision)?fe.revision:null;return ie?`${L}hf/${Y[1]}/${ie}/${Y[3]}`:null}const ce=P.hostname==="assets.localai.tools"&&/^\/models\/converted\/v1\/[a-z0-9-]+\/[a-f0-9]{40}\/.+/i.test(P.pathname);if(!ce&&!["raw.githubusercontent.com","github.com","storage.googleapis.com","dl.fbaipublicfiles.com","download.openmmlab.com","drive.usercontent.google.com","download.pytorch.org"].includes(P.hostname)||!ce&&!/\.(onnx(?:_data)?|bin|safetensors|tflite|task|litertlm|gguf|pt|pth|pkl|jit|nemo|th|zip|tar(?:\.gz|\.bz2)?|bz2|ftz|conf)(?:$)/i.test(P.pathname)&&!P.hostname.startsWith("drive."))return null;P.hash="";const re=Array.from(new Uint8Array(await K.crypto.subtle.digest("SHA-256",new TextEncoder().encode(P.href))),ie=>ie.toString(16).padStart(2,"0")).join(""),ae=encodeURIComponent(decodeURIComponent(P.pathname.split("/").pop()||"artifact"));return`${L}url/${re}/${ae}`}async function D($,P){const U=new Request($,P);if(!["GET","HEAD"].includes(U.method))return J($,P);let Y;try{Y=await te(U.url)}catch{return J($,P)}if(!Y)return J($,P);const ce=()=>{if(U.signal.aborted)throw U.signal.reason??new DOMException("Aborted","AbortError")},re=async(ue=0)=>{ce();const se=new Headers;for(const oe of["accept","range","if-range"])U.headers.has(oe)&&se.set(oe,U.headers.get(oe));if(ue){const oe=U.headers.get("range"),ye=oe?.match(/^bytes=(\d+)-(\d*)$/);if(oe&&!ye)throw new Error("Cannot resume a nonstandard model byte range");se.set("range",`bytes=${Number(ye?.[1]??0)+ue}-${ye?.[2]??""}`)}const de=await J(Y,{method:U.method,headers:se,signal:U.signal,credentials:"omit",redirect:"follow"});if(!de.ok)throw new Error(`Model backup download failed (${de.status})`);if(ue){const oe=Number(U.headers.get("range")?.match(/^bytes=(\d+)-/)?.[1]??0)+ue;if(de.status!==206||!de.headers.get("content-range")?.startsWith(`bytes ${oe}-`))throw await de.body?.cancel(),new Error("Model backup did not honor the resume byte range")}return de};let ae;try{if(ae=await J($,P),ce(),!ae.ok)throw new Error(`Upstream model download failed (${ae.status})`)}catch(ue){ce();try{return await re()}catch(se){throw new AggregateError([ue,se],"Both original model source and LocalAI backup failed")}}if(U.method==="HEAD"||!ae.body)return ae;let ie=ae.body.getReader(),V=0,X=!1;const Z=new ReadableStream({async pull(ue){try{ce();let se;try{se=await ie.read()}catch(de){if(ce(),X)throw de;X=!0;try{ie=(await re(V)).body.getReader(),se=await ie.read()}catch(oe){throw new AggregateError([de,oe],"Original model transfer and backup resume failed")}}se.done?ue.close():(V+=se.value.byteLength,ue.enqueue(se.value))}catch(se){ue.error(se)}},cancel(ue){return ie.cancel(ue)}}),Q=new Response(Z,{status:ae.status,statusText:ae.statusText,headers:ae.headers});return Object.defineProperty(Q,"url",{value:ae.url||U.url}),Q}return Object.assign(D,{localaiModelBackup:!0})}function jt(J){const fe=J.XMLHttpRequest;if(typeof fe!="function"||fe.localaiModelBackup)return;const K=te=>{const D=new URL(te,J.location?.href),$="https://assets.localai.tools/models/backup/v1/";if(["cdn.jsdelivr.net","esm.sh"].includes(D.hostname)&&/@[0-9]+\.[0-9]+\.[0-9]+/.test(D.pathname))return`${$}runtime/v2/${D.hostname}${D.pathname}${D.search}`;const P=D.hostname==="huggingface.co"&&D.pathname.match(/^\/([^/]+\/[^/]+)\/resolve\/([^/]+)\/(.+)$/);if(!P)return null;const U=J.__localaiModelBackupPinned,Y=/^[a-f0-9]{40}$/i.test(P[2])?P[2]:U?.repository===P[1]?U.revision:null;return Y&&/^[a-f0-9]{40}$/i.test(Y)?`${$}hf/${P[1]}/${Y}/${P[3]}`:null};class L extends fe{static localaiModelBackup=!0;constructor(){super(),this._backupHeaders=new Map,this._backupRetried=!1,this._backupAborted=!1;const D=$=>{if(!this._backupAsync||this._backupAborted)return;if(this._backupRetried){this.readyState!==4&&["error","load","loadend","timeout"].includes($.type)&&$.stopImmediatePropagation();return}if(!["GET","HEAD"].includes(this._backupMethod)||!(["error","timeout"].includes($.type)||$.type==="readystatechange"&&this.readyState===4&&(this.status===0||this.status>=400)))return;const U=K(this._backupSource);if(U){$.stopImmediatePropagation();try{this._retryBackup(U)}catch{this.dispatchEvent(new ProgressEvent("error"))}}};for(const $ of["readystatechange","error","timeout","load","loadend"])this.addEventListener($,D,!0)}open(D,$,P=!0,U,Y){return this._backupMethod=String(D).toUpperCase(),this._backupSource=String($),this._backupAsync=P,this._backupRetried=!1,this._backupAborted=!1,this._backupHeaders.clear(),super.open(D,$,P,U,Y)}setRequestHeader(D,$){return this._backupHeaders.set(String(D).toLowerCase(),$),super.setRequestHeader(D,$)}_retryBackup(D){const $=this.responseType;this._backupRetried=!0,super.open(this._backupMethod,D,this._backupAsync),this.responseType=$,this.withCredentials=!1;for(const[P,U]of this._backupHeaders)["accept","range","if-range"].includes(P)&&super.setRequestHeader(P,U);super.send(null)}send(D=null){if(this._backupAsync)return super.send(D);let $;try{if(super.send(D),this.status>0&&this.status<400)return;$=new Error(`Original model/runtime XHR failed (${this.status})`)}catch(U){$=U}if(this._backupAborted||!["GET","HEAD"].includes(this._backupMethod))throw $;const P=K(this._backupSource);if(!P)throw $;try{if(this._retryBackup(P),this.status<200||this.status>=400)throw new Error(`Backup XHR failed (${this.status})`)}catch(U){throw new AggregateError([$,U],"Original model/runtime and backup XHR failed")}}abort(){return this._backupAborted=!0,super.abort()}}J.XMLHttpRequest=L}var tt={repository:"",revision:""};globalThis.__localaiModelBackupPinned=tt,jt(globalThis),globalThis.fetch.localaiModelBackup||(globalThis.fetch=Mt(globalThis.fetch.bind(globalThis),tt));/*!
Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
Source Model: https://huggingface.co/nvidia/NVIDIA-NemotronLabs-RE-USE
WebGPU / WGSL Compute Engine & FP16 Port: Copyright (c) 2026 C-Dismus4 / Voivent Project.

==============================================================================
OpenMDW License Agreement, version 1.1 (OpenMDW-1.1)
==============================================================================

By exercising rights granted to you under this agreement, you accept and agree to its terms.

As used in this agreement, "Model Materials" means the materials provided to you under this agreement, consisting of: (1) one or more machine learning models (including architecture and parameters); and (2) all related artifacts (including associated data, documentation and software) that are provided to you hereunder.

Subject to your compliance with this agreement, permission is hereby granted, free of charge, to deal in the Model Materials without restriction, including under all copyright, patent, database, and trade secret rights included or embodied therein.

If you distribute any portion of the Model Materials, you shall retain in your distribution (1) a copy of this agreement, and (2) all copyright notices and other notices of origin included in the Model Materials that are applicable to your distribution.

If you file, maintain, or voluntarily participate in a lawsuit against any person or entity asserting that the Model Materials directly or indirectly infringe any patent or copyright, then all rights and grants made to you hereunder are terminated, unless that lawsuit was in response to a corresponding lawsuit first brought against you.

This agreement does not impose any restrictions or obligations with respect to any use, modification, or sharing of any outputs generated by using the Model Materials.

THE MODEL MATERIALS ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, NONINFRINGEMENT, ACCURACY, OR THE ABSENCE OF LATENT OR OTHER DEFECTS OR ERRORS, WHETHER OR NOT DISCOVERABLE, ALL TO THE GREATEST EXTENT PERMISSIBLE UNDER APPLICABLE LAW.

YOU ARE SOLELY RESPONSIBLE FOR (1) CLEARING RIGHTS OF OTHER PERSONS THAT MAY APPLY TO THE MODEL MATERIALS OR THEIR USE; (2) COMPLYING WITH ALL APPLICABLE LAWS AND REGULATIONS; AND (3) ANY USE YOU MAKE OF THE MODEL MATERIALS AND ANY OUTPUTS GENERATED THEREBY.
*/var At=()=>(function(){const fe=new Float32Array(65536),K=new ArrayBuffer(4),L=new Uint32Array(K),te=new Float32Array(K);for(let e=0;e<65536;e++){const n=(e&32768)<<16,t=e>>10&31,r=e&1023;if(t===0)if(r===0)L[0]=n;else{let o=r,a=-14;for(;(o&1024)===0;)o<<=1,a--;o&=1023,L[0]=n|a+127<<23|o<<13}else t===31?L[0]=n|2139095040|r<<13:L[0]=n|t-15+127<<23|r<<13;fe[e]=te[0]}const D=65280,$=138944;function P(e,n,t,r,o){e.set(r.get(`${t}.in_proj.weight`),n+0),e.set(r.get(`${t}.conv1d.weight`),n+32768),e.set(r.get(`${t}.conv1d.bias`),n+33792),e.set(r.get(`${t}.x_proj.weight`),n+34048),e.set(r.get(`${t}.dt_proj.weight`),n+43264),e.set(r.get(`${t}.dt_proj.bias`),n+44288),e.set(o.get(`${t}.A_log`),n+44544),e.set(r.get(`${t}.D`),n+48640),e.set(r.get(`${t}.out_proj.weight`),n+48896)}function U(e,n,t,r,o){const a=n*$;P(e,a,`${t}.forward_blocks`,r,o),P(e,a+D,`${t}.backward_blocks`,r,o),e.set(r.get(`${t}.output_proj.weight`),a+130560),e.set(r.get(`${t}.output_proj.bias`),a+138752),e.set(r.get(`${t}.norm.weight`),a+138816),e.set(r.get(`${t}.norm.bias`),a+138880)}function Y(e){const n=new DataView(e),t=String.fromCharCode(n.getUint8(0))+String.fromCharCode(n.getUint8(1))+String.fromCharCode(n.getUint8(2))+String.fromCharCode(n.getUint8(3));if(t!=="REUS")throw new Error("Invalid RE-USE model binary magic: "+t);const r=n.getUint32(4,!0);if(r!==1)throw new Error("Unsupported RE-USE binary version: "+r);const o=n.getUint32(8,!0),a=new Uint8Array(e,16,o),u=new TextDecoder("utf-8").decode(a),d=JSON.parse(u),i=16+o,m=new Map,l=new Map,y=new Map;for(const b of d.tensors){const c=i+b.offset;if(l.set(b.name,b.shape),b.dtype==="F32"){const s=b.byteLength>>>2,w=new Float32Array(e,c,s);if(m.set(b.name,w),b.name.endsWith(".A_log")){const _=new Float32Array(s);for(let g=0;g<s;g++)_[g]=-Math.exp(w[g]);y.set(b.name,_)}}else{const s=b.byteLength>>>1,w=new Uint16Array(e,c,s),_=new Float32Array(s);for(let g=0;g<s;g++)_[g]=fe[w[g]];m.set(b.name,_)}}return{tensors:m,shapes:l,mambaNegExpA:y}}function ce(e){if(e.packedMambaBlocks)return e.packedMambaBlocks;const n=new Float32Array(60*$);for(let t=0;t<30;t++)U(n,t*2,`TSMamba.${t}.time_mamba`,e.tensors,e.mambaNegExpA),U(n,t*2+1,`TSMamba.${t}.freq_mamba`,e.tensors,e.mambaNegExpA);return e.packedMambaBlocks=n,n}const re=new Map;function ae(e){const n=re.get(e);if(n)return n;const t=[];let r=e;for(const d of[5,3,2])for(;r%d===0;)t.push(d),r=Math.floor(r/d);r!==1&&t.push(r);const o=new Float32Array(e),a=new Float32Array(e);for(let d=0;d<e;d++){const i=-2*Math.PI*d/e;o[d]=Math.cos(i),a[d]=Math.sin(i)}const u={n:e,factors:t,twRe:o,twIm:a};return re.set(e,u),u}function ie(e){return{hann:Z(e),re:new Float32Array(e),im:new Float32Array(e),stages:new Map,transforms:0}}function V(e,n){const t=new Float32Array(e*e),r=new Float32Array(e*e);for(let u=0;u<e;u++)for(let d=0;d<e;d++){const i=n*-2*Math.PI*u*d/e;t[u*e+d]=Math.cos(i),r[u*e+d]=Math.sin(i)}const o=new Float32Array(e),a=new Float32Array(e);return{subTwRe:t,subTwIm:r,tmpR:o,tmpI:a}}function X(e,n,t,r,o,a,u){const d=ae(o),i=a?-1:1;let m=u?.re??new Float32Array(e),l=u?.im??new Float32Array(n),y=u?t:new Float32Array(o),b=u?r:new Float32Array(o);u&&(m.set(e),l.set(n),u.transforms++);let c=1;for(let s=0;s<d.factors.length;s++){const w=d.factors[s],_=c*w,g=Math.floor(o/_);if(w===2)for(let p=0;p<g;p++)for(let f=0;f<c;f++){const M=f*g%o,k=d.twRe[M],j=i*d.twIm[M],F=p*c+f,x=F+g*c,W=m[F],A=l[F],O=m[x],S=l[x],B=O*k-S*j,E=O*j+S*k,I=p*_+f,R=I+c;y[I]=W+B,b[I]=A+E,y[R]=W-B,b[R]=A-E}else{const p=i*w;let f=u?.stages.get(p);f||(f=V(w,i),u?.stages.set(p,f));const{subTwRe:M,subTwIm:k,tmpR:j,tmpI:F}=f;for(let x=0;x<g;x++)for(let W=0;W<c;W++){j[0]=m[x*c+W],F[0]=l[x*c+W];for(let A=1;A<w;A++){const O=A*W*g%o,S=d.twRe[O],B=i*d.twIm[O],E=(x+A*g)*c+W,I=m[E],R=l[E];j[A]=I*S-R*B,F[A]=I*B+R*S}for(let A=0;A<w;A++){let O=0,S=0;const B=A*w;for(let I=0;I<w;I++){const R=M[B+I],C=k[B+I];O+=j[I]*R-F[I]*C,S+=j[I]*C+F[I]*R}const E=x*_+A*c+W;y[E]=O,b[E]=S}}}const h=m;m=y,y=h;const v=l;l=b,b=v,c=_}if(a){const s=1/o;for(let w=0;w<o;w++)t[w]=m[w]*s,r[w]=l[w]*s}else t.set(m),r.set(l)}function Z(e){const n=new Float32Array(e);for(let t=0;t<e;t++)n[t]=.5-.5*Math.cos(2*Math.PI*t/e);return n}function Q(e,n){const t=e.length,r=new Float32Array(t+2*n);r.set(e,n);for(let o=0;o<n;o++){const a=Math.min(t-1,Math.max(0,n-o));r[o]=e[a];const u=Math.min(t-1,Math.max(0,t-2-o));r[n+t+o]=e[u]}return r}function ue(e,n,t,r,o){const a=Math.floor(n/2),u=Q(e,a),d=Math.floor((u.length-n)/t)+1,i=Math.floor(n/2)+1,m=o?.hann??Z(r),l=new Float32Array(i*d),y=new Float32Array(i*d),b=new Float32Array(n),c=new Float32Array(n),s=new Float32Array(n),w=new Float32Array(n);for(let _=0;_<d;_++){const g=_*t;c.fill(0);for(let h=0;h<n;h++)b[h]=u[g+h]*(h<r?m[h]:0);X(b,c,s,w,n,!1,o);for(let h=0;h<i;h++){const v=s[h],p=w[h],f=Math.hypot(v,p);l[h*d+_]=Math.log1p(f),y[h*d+_]=Math.atan2(p,v)}}return{mag:l,pha:y,numFreqs:i,numFrames:d}}function se(e,n,t,r,o,a,u,d,i){const m=i?.hann??Z(u),l=(r-1)*a+o,y=new Float32Array(l),b=new Float32Array(l),c=new Float32Array(o),s=new Float32Array(o),w=new Float32Array(o),_=new Float32Array(o);for(let f=0;f<r;f++){for(let k=0;k<t;k++){const j=k*r+f,F=e[j],x=F>0?Math.expm1(F):0,W=n[j],A=x*Math.cos(W),O=x*Math.sin(W);c[k]=A,s[k]=O,k>0&&k<t-1&&(c[o-k]=A,s[o-k]=-O)}X(c,s,w,_,o,!0,i);const M=f*a;for(let k=0;k<u;k++){const j=m[k];y[M+k]+=w[k]*j,b[M+k]+=j*j}}const g=Math.floor(o/2),h=Math.max(0,l-2*g),v=d!==void 0?d:h,p=new Float32Array(v);for(let f=0;f<v;f++){const M=f+g;if(M<l){const k=b[M];p[f]=k>1e-11?y[M]/k:0}else p[f]=1e-8}return p}function de(e,n,t,r,o,a,u){const d=t*r,i=1/d;for(let m=0;m<n;m++){const l=m*d;let y=0;for(let h=0;h<d;h++)y+=e[l+h];const b=y*i;let c=0;for(let h=0;h<d;h++){const v=e[l+h]-b;c+=v*v}const s=1/Math.sqrt(c*i+1e-5),w=o[m],_=a[m],g=u[m];for(let h=0;h<d;h++){const v=(e[l+h]-b)*s*w+_;e[l+h]=v>=0?v:v*g}}}function oe(e,n,t,r,o,a,u,d,i,m,l,y,b,c,s){const w=Math.floor((t+2*y-c*(d-1)-1)/m)+1,_=Math.floor((r+2*b-s*(i-1)-1)/l)+1,g=w*_,h=t*r,v=new Float32Array(u*g);for(let f=0;f<u;f++){const M=a[f],k=f*g;v.fill(M,k,k+g)}const p=d*i;for(let f=0;f<u;f++){const M=f*g,k=f*n*p;for(let j=0;j<n;j++){const F=j*h,x=k+j*p;for(let W=0;W<d;W++){const A=W*c-y,O=Math.max(0,Math.ceil(-A/m)),S=Math.min(w,Math.ceil((t-A)/m));if(!(O>=S))for(let B=0;B<i;B++){const E=o[x+W*i+B];if(E===0)continue;const I=B*s-b,R=Math.max(0,Math.ceil(-I/l)),C=Math.min(_,Math.ceil((r-I)/l));if(!(R>=C))if(l===1)for(let T=O;T<S;T++){const ee=T*m+A,G=M+T*_,N=F+ee*r+I;for(let z=R;z<C;z++)v[G+z]+=E*e[N+z]}else for(let T=O;T<S;T++){const ee=T*m+A,G=M+T*_,N=F+ee*r;for(let z=R;z<C;z++)v[G+z]+=E*e[N+z*l+I]}}}}}return{out:v,outH:w,outW:_}}function ye(e,n,t,r,o){const u=n*t,d=new Float32Array(320*u);let i=256;d.set(e,i*u);let m=e;for(let l=0;l<4;l++){const y=64*(l+1),b=1<<l,c=d.subarray(i*u,(i+y)*u),s=`${r}.dense_block.${l}`,w=o.tensors.get(`${s}.0.weight`),_=o.tensors.get(`${s}.0.bias`),g=o.tensors.get(`${s}.1.weight`),h=o.tensors.get(`${s}.1.bias`),v=o.tensors.get(`${s}.2.weight`),{out:p}=oe(c,y,n,t,w,_,64,3,3,1,1,b,1,b,1);de(p,64,n,t,g,h,v),m=p,l<3&&(i-=64,d.set(m,i*u))}return m}function xe(e,n,t,r,o,a,u){const d=u.tensors.get(`${a}.0.conv.weight`),i=u.tensors.get(`${a}.0.conv.bias`),m=u.tensors.get(`${a}.1.weight`),l=u.tensors.get(`${a}.1.bias`),y=u.tensors.get(`${a}.2.weight`),b=n,{out:c}=oe(e,n,t,r,d,i,b*o,1,3,1,1,0,1,1,1),s=r*o,w=t*r,_=t*s,g=new Float32Array(b*_);for(let h=0;h<o;h++)for(let v=0;v<b;v++){const p=(h*b+v)*w,f=v*_;for(let M=0;M<t;M++){const k=p+M*r,j=f+M*s;for(let F=0;F<r;F++)g[j+F*o+h]=c[k+F]}}return de(g,b,t,s,m,l,y),{out:g,outH:t,outW:s}}function Be(e,n,t,r){const o=t*r,a=new Float32Array(n*o);for(let u=0;u<n;u++){const d=u*o;for(let i=0;i<t;i++){const m=d+i*r;for(let l=0;l<r;l++)a[d+l*t+i]=e[m+l]}}return a}function ot(e){return e>20?e:e<-20?Math.exp(e):Math.log1p(Math.exp(e))}function rt(e){return e<-16?0:e>-.25?1+e*(1+e*(.5+e*.16666667)):Math.exp(e)}function Ge(e,n,t,r,o,a){const l=o.tensors.get(`${r}.in_proj.weight`),y=o.tensors.get(`${r}.conv1d.weight`),b=o.tensors.get(`${r}.conv1d.bias`),c=o.tensors.get(`${r}.x_proj.weight`),s=o.tensors.get(`${r}.dt_proj.weight`),w=o.tensors.get(`${r}.dt_proj.bias`),_=o.mambaNegExpA.get(`${r}.A_log`),g=o.tensors.get(`${r}.D`),h=o.tensors.get(`${r}.out_proj.weight`),v=new Float32Array(n*t*64),p=new Float32Array(t*256),f=new Float32Array(t*256),M=new Float32Array(t*256),k=new Float32Array(4),j=new Float32Array(t*16),F=new Float32Array(t*16),x=new Float32Array(t*256),W=new Float32Array(t*256),A=new Float32Array(16);for(let O=0;O<n;O++){const S=O*t*64;for(let B=0;B<t;B++){const E=a?t-1-B:B,I=S+E*64,R=B*256;for(let C=0;C<256;C++){const T=C*64,ee=(C+256)*64;let G=0,N=0;for(let z=0;z<64;z+=4){const H=e[I+z],le=e[I+z+1],ne=e[I+z+2],q=e[I+z+3];G+=H*l[T+z]+le*l[T+z+1]+ne*l[T+z+2]+q*l[T+z+3],N+=H*l[ee+z]+le*l[ee+z+1]+ne*l[ee+z+2]+q*l[ee+z+3]}p[R+C]=G,f[R+C]=N/(1+Math.exp(-N))}}for(let B=0;B<t;B++){const E=B*256;for(let I=0;I<256;I++){const R=I*4;let C=b[I]+y[R+3]*p[E+I];B>=1&&(C+=y[R+2]*p[(B-1)*256+I]),B>=2&&(C+=y[R+1]*p[(B-2)*256+I]),B>=3&&(C+=y[R]*p[(B-3)*256+I]),M[E+I]=C/(1+Math.exp(-C))}}for(let B=0;B<t;B++){const E=B*256,I=B*16;for(let G=0;G<4;G++){const N=G*256;let z=0;for(let H=0;H<256;H+=4)z+=M[E+H]*c[N+H]+M[E+H+1]*c[N+H+1]+M[E+H+2]*c[N+H+2]+M[E+H+3]*c[N+H+3];k[G]=z}for(let G=0;G<16;G++){const N=(4+G)*256,z=(20+G)*256;let H=0,le=0;for(let ne=0;ne<256;ne+=4){const q=M[E+ne],ge=M[E+ne+1],we=M[E+ne+2],ve=M[E+ne+3];H+=q*c[N+ne]+ge*c[N+ne+1]+we*c[N+ne+2]+ve*c[N+ne+3],le+=q*c[z+ne]+ge*c[z+ne+1]+we*c[z+ne+2]+ve*c[z+ne+3]}j[I+G]=H,F[I+G]=le}const R=k[0],C=k[1],T=k[2],ee=k[3];for(let G=0;G<256;G++){const N=G*4,z=w[G]+R*s[N]+C*s[N+1]+T*s[N+2]+ee*s[N+3];x[E+G]=ot(z)}}for(let B=0;B<256;B++){A.fill(0);const E=B*16,I=g[B];for(let R=0;R<t;R++){const C=R*256+B,T=x[C],ee=M[C],G=T*ee,N=R*16;let z=I*ee;for(let H=0;H<16;H++){const le=rt(T*_[E+H])*A[H]+G*j[N+H];A[H]=le,z+=le*F[N+H]}W[C]=z*f[C]}}for(let B=0;B<t;B++){const E=a?t-1-B:B,I=S+E*64,R=B*256;for(let C=0;C<64;C++){const T=C*256;let ee=0;for(let G=0;G<256;G+=4)ee+=W[R+G]*h[T+G]+W[R+G+1]*h[T+G+1]+W[R+G+2]*h[T+G+2]+W[R+G+3]*h[T+G+3];v[I+C]=ee+e[I+C]}}}return v}function ze(e,n,t,r,o){const u=Ge(e,n,t,`${r}.forward_blocks`,o,!1),d=Ge(e,n,t,`${r}.backward_blocks`,o,!0),i=o.tensors.get(`${r}.output_proj.weight`),m=o.tensors.get(`${r}.output_proj.bias`),l=o.tensors.get(`${r}.norm.weight`),y=o.tensors.get(`${r}.norm.bias`),b=n*t,c=new Float32Array(b*64),s=new Float32Array(64);for(let w=0;w<b;w++){const _=w*64;let g=0;for(let p=0;p<64;p++){const f=p*128;let M=m[p];for(let k=0;k<64;k++)M+=u[_+k]*i[f+k]+d[_+k]*i[f+64+k];s[p]=M,g+=M}g/=64;let h=0;for(let p=0;p<64;p++){const f=s[p]-g;h+=f*f}const v=1/Math.sqrt(h/64+1e-5);for(let p=0;p<64;p++)c[_+p]=(s[p]-g)*v*l[p]+y[p]+e[_+p]}return c}function nt(e,n,t,r,o){const u=n*t,d=`TSMamba.${r}`,i=new Float32Array(t*n*64);for(let c=0;c<64;c++){const s=c*u;for(let w=0;w<n;w++){const _=s+w*t;for(let g=0;g<t;g++)i[(g*n+w)*64+c]=e[_+g]}}const m=ze(i,t,n,`${d}.time_mamba`,o),l=new Float32Array(n*t*64);for(let c=0;c<t;c++)for(let s=0;s<n;s++){const w=(c*n+s)*64,_=(s*t+c)*64;for(let g=0;g<64;g++)l[_+g]=m[w+g]}const y=ze(l,n,t,`${d}.freq_mamba`,o),b=new Float32Array(64*u);for(let c=0;c<n;c++)for(let s=0;s<t;s++){const w=(c*t+s)*64,_=c*t+s;for(let g=0;g<64;g++)b[g*u+_]=y[w+g]}return b}const at=`
struct MambaUniforms {
    numSeqs: u32,
    seqLen: u32,
    reverse: u32,
    dirOffsetFloats: u32,
};

@group(0) @binding(0) var<uniform> u: MambaUniforms;
@group(0) @binding(1) var<storage, read> blockWeights: array<f32>;
@group(0) @binding(2) var<storage, read> seqIn: array<f32>;
@group(0) @binding(3) var<storage, read_write> xRawBuf: array<f32>;
@group(0) @binding(4) var<storage, read_write> zSiluBuf: array<f32>;

// 8 tokens per workgroup as 2 groups of 4; index = g * 64 + k
var<workgroup> sharedIn4: array<vec4<f32>, 128>;

@compute @workgroup_size(64, 1, 1)
fn step1a_inproj(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let b = wgId.x;
    let tBase = wgId.y * 8u;
    let tid = localId.x;
    let d = wgId.z * 64u + tid;

    for (var g: u32 = 0u; g < 2u; g = g + 1u) {
        var v4 = vec4<f32>(0.0);
        for (var jj: u32 = 0u; jj < 4u; jj = jj + 1u) {
            let t = tBase + g * 4u + jj;
            if (b < u.numSeqs && t < u.seqLen) {
                let srcT = select(t, u.seqLen - 1u - t, u.reverse != 0u);
                v4[jj] = seqIn[(b * u.seqLen + srcT) * 64u + tid];
            }
        }
        sharedIn4[g * 64u + tid] = v4;
    }
    workgroupBarrier();

    if (b >= u.numSeqs || d >= 256u) { return; }

    let wBase = u.dirOffsetFloats;
    let inProjWOffX = wBase + d * 64u;
    let inProjWOffZ = wBase + (d + 256u) * 64u;

    var sumX: array<vec4<f32>, 2>;
    var sumZ: array<vec4<f32>, 2>;
    for (var k: u32 = 0u; k < 64u; k = k + 1u) {
        let wx = blockWeights[inProjWOffX + k];
        let wz = blockWeights[inProjWOffZ + k];
        let x0 = sharedIn4[k];
        let x1 = sharedIn4[64u + k];
        sumX[0] = sumX[0] + x0 * wx;
        sumX[1] = sumX[1] + x1 * wx;
        sumZ[0] = sumZ[0] + x0 * wz;
        sumZ[1] = sumZ[1] + x1 * wz;
    }
    for (var g: u32 = 0u; g < 2u; g = g + 1u) {
        for (var jj: u32 = 0u; jj < 4u; jj = jj + 1u) {
            let t = tBase + g * 4u + jj;
            if (t < u.seqLen) {
                let outIdx = (b * u.seqLen + t) * 256u + d;
                xRawBuf[outIdx] = sumX[g][jj];
                let z = sumZ[g][jj];
                zSiluBuf[outIdx] = z / (1.0 + exp(-z));
            }
        }
    }
}
`,st=`
struct MambaUniforms {
    numSeqs: u32,
    seqLen: u32,
    reverse: u32,
    dirOffsetFloats: u32,
};

@group(0) @binding(0) var<uniform> u: MambaUniforms;
@group(0) @binding(1) var<storage, read> blockWeights: array<f32>;
@group(0) @binding(2) var<storage, read> xRawBuf: array<f32>;
@group(0) @binding(3) var<storage, read_write> xActBuf: array<f32>;

@compute @workgroup_size(64, 1, 1)
fn step1b_conv1d(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let b = wgId.x;
    let t = wgId.y;
    let d = wgId.z * 64u + localId.x;
    if (b >= u.numSeqs || t >= u.seqLen || d >= 256u) { return; }

    let wBase = u.dirOffsetFloats;
    let convWOff = wBase + 32768u + d * 4u;
    let cw0 = blockWeights[convWOff];
    let cw1 = blockWeights[convWOff + 1u];
    let cw2 = blockWeights[convWOff + 2u];
    let cw3 = blockWeights[convWOff + 3u];
    let cb = blockWeights[wBase + 33792u + d];

    let seqBase = b * u.seqLen;
    let x0 = xRawBuf[(seqBase + t) * 256u + d];
    var x1: f32 = 0.0;
    var x2: f32 = 0.0;
    var x3: f32 = 0.0;
    if (t >= 1u) { x1 = xRawBuf[(seqBase + t - 1u) * 256u + d]; }
    if (t >= 2u) { x2 = xRawBuf[(seqBase + t - 2u) * 256u + d]; }
    if (t >= 3u) { x3 = xRawBuf[(seqBase + t - 3u) * 256u + d]; }

    let convSum = cb + cw3 * x0 + cw2 * x1 + cw1 * x2 + cw0 * x3;
    xActBuf[(seqBase + t) * 256u + d] = convSum / (1.0 + exp(-convSum));
}
`,ct=`
struct MambaUniforms {
    numSeqs: u32,
    seqLen: u32,
    reverse: u32,
    dirOffsetFloats: u32,
};

@group(0) @binding(0) var<uniform> u: MambaUniforms;
@group(0) @binding(1) var<storage, read> blockWeights: array<f32>;
@group(0) @binding(2) var<storage, read> xActBuf: array<f32>;
@group(0) @binding(3) var<storage, read_write> xProjBuf: array<f32>;

// 8 tokens per workgroup as 2 groups of 4; index = g * 256 + d
var<workgroup> sharedX4: array<vec4<f32>, 512>;

@compute @workgroup_size(64, 1, 1)
fn step2_xproj(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let b = wgId.x;
    let tBase = wgId.y * 8u;
    let k = localId.x;

    for (var g: u32 = 0u; g < 2u; g = g + 1u) {
        for (var q: u32 = 0u; q < 4u; q = q + 1u) {
            let idx = k + q * 64u;
            var v4 = vec4<f32>(0.0);
            for (var jj: u32 = 0u; jj < 4u; jj = jj + 1u) {
                let t = tBase + g * 4u + jj;
                if (b < u.numSeqs && t < u.seqLen) {
                    v4[jj] = xActBuf[(b * u.seqLen + t) * 256u + idx];
                }
            }
            sharedX4[g * 256u + idx] = v4;
        }
    }
    workgroupBarrier();

    if (b >= u.numSeqs || k >= 36u) { return; }

    let wOff = u.dirOffsetFloats + 34048u + k * 256u;
    var acc: array<vec4<f32>, 2>;
    for (var d: u32 = 0u; d < 256u; d = d + 1u) {
        let w = blockWeights[wOff + d];
        acc[0] = acc[0] + sharedX4[d] * w;
        acc[1] = acc[1] + sharedX4[256u + d] * w;
    }
    for (var g: u32 = 0u; g < 2u; g = g + 1u) {
        for (var jj: u32 = 0u; jj < 4u; jj = jj + 1u) {
            let t = tBase + g * 4u + jj;
            if (t < u.seqLen) {
                xProjBuf[(b * u.seqLen + t) * 36u + k] = acc[g][jj];
            }
        }
    }
}
`,ut=`
struct MambaUniforms {
    numSeqs: u32,
    seqLen: u32,
    reverse: u32,
    dirOffsetFloats: u32,
};

@group(0) @binding(0) var<uniform> u: MambaUniforms;
@group(0) @binding(1) var<storage, read> blockWeights: array<f32>;
@group(0) @binding(2) var<storage, read> xActBuf: array<f32>;
@group(0) @binding(3) var<storage, read> zSiluBuf: array<f32>;
@group(0) @binding(4) var<storage, read> xProjBuf: array<f32>;
@group(0) @binding(5) var<storage, read_write> yGatedBuf: array<f32>;

@compute @workgroup_size(64, 1, 1)
fn step3_selective_scan(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let b = wgId.x;
    let d = wgId.y * 64u + localId.x;
    if (b >= u.numSeqs || d >= 256u) { return; }

    let wBase = u.dirOffsetFloats;
    let dtWOff = wBase + 43264u + d * 4u;
    let dtw0 = blockWeights[dtWOff];
    let dtw1 = blockWeights[dtWOff + 1u];
    let dtw2 = blockWeights[dtWOff + 2u];
    let dtw3 = blockWeights[dtWOff + 3u];
    let dtb = blockWeights[wBase + 44288u + d];
    let aOff = wBase + 44544u + d * 16u;
    let dSkip = blockWeights[wBase + 48640u + d];

    var negA: array<vec4<f32>, 4>;
    var h: array<vec4<f32>, 4>;
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
        let o = aOff + q * 4u;
        negA[q] = vec4<f32>(blockWeights[o], blockWeights[o + 1u], blockWeights[o + 2u], blockWeights[o + 3u]);
        h[q] = vec4<f32>(0.0);
    }

    let seqBase = b * u.seqLen;
    for (var t: u32 = 0u; t < u.seqLen; t = t + 1u) {
        let tokIdx = seqBase + t;
        let xpOff = tokIdx * 36u;
        let rawDt = dtb
            + xProjBuf[xpOff] * dtw0
            + xProjBuf[xpOff + 1u] * dtw1
            + xProjBuf[xpOff + 2u] * dtw2
            + xProjBuf[xpOff + 3u] * dtw3;
        let dt = select(log(1.0 + exp(rawDt)), rawDt, rawDt > 20.0);
        let idx = tokIdx * 256u + d;
        let uVal = xActBuf[idx];
        let dtU = dt * uVal;
        var y: f32 = dSkip * uVal;
        for (var q: u32 = 0u; q < 4u; q = q + 1u) {
            let bo = xpOff + 4u + q * 4u;
            let co = xpOff + 20u + q * 4u;
            let bv = vec4<f32>(xProjBuf[bo], xProjBuf[bo + 1u], xProjBuf[bo + 2u], xProjBuf[bo + 3u]);
            let cv = vec4<f32>(xProjBuf[co], xProjBuf[co + 1u], xProjBuf[co + 2u], xProjBuf[co + 3u]);
            let hNew = exp(dt * negA[q]) * h[q] + dtU * bv;
            h[q] = hNew;
            y = y + dot(hNew, cv);
        }
        yGatedBuf[idx] = y * zSiluBuf[idx];
    }
}
`,it=`
struct MambaUniforms {
    numSeqs: u32,
    seqLen: u32,
    reverse: u32,
    dirOffsetFloats: u32,
};

@group(0) @binding(0) var<uniform> u: MambaUniforms;
@group(0) @binding(1) var<storage, read> blockWeights: array<f32>;
@group(0) @binding(2) var<storage, read> seqIn: array<f32>;
@group(0) @binding(3) var<storage, read> yGatedBwBuf: array<f32>;
@group(0) @binding(4) var<storage, read> yGatedFwBuf: array<f32>;
@group(0) @binding(5) var<storage, read_write> seqOut: array<f32>;

// 4 tokens per workgroup, packed as one vec4 per feature index (12 KB total workgroup memory).
var<workgroup> sharedYFw4: array<vec4<f32>, 256>;
var<workgroup> sharedYBw4: array<vec4<f32>, 256>;
var<workgroup> sharedFw4: array<vec4<f32>, 64>;
var<workgroup> sharedBw4: array<vec4<f32>, 64>;
var<workgroup> sharedProj: array<f32, 256>;
var<workgroup> sharedRed: array<f32, 256>;

@compute @workgroup_size(64, 1, 1)
fn step4_merge_norm_transpose(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let b = wgId.x;
    let tBase = wgId.y * 4u;
    let m = localId.x;

    var inVal = vec4<f32>(0.0);
    for (var j: u32 = 0u; j < 4u; j = j + 1u) {
        let t = tBase + j;
        if (b < u.numSeqs && t < u.seqLen) {
            inVal[j] = seqIn[(b * u.seqLen + t) * 64u + m];
        }
    }
    for (var q: u32 = 0u; q < 4u; q = q + 1u) {
        let idx = m + q * 64u;
        var yf = vec4<f32>(0.0);
        var yb = vec4<f32>(0.0);
        for (var j: u32 = 0u; j < 4u; j = j + 1u) {
            let t = tBase + j;
            if (b < u.numSeqs && t < u.seqLen) {
                let tokFw = b * u.seqLen + t;
                let tokBw = b * u.seqLen + (u.seqLen - 1u - t);
                yf[j] = yGatedFwBuf[tokFw * 256u + idx];
                yb[j] = yGatedBwBuf[tokBw * 256u + idx];
            }
        }
        sharedYFw4[idx] = yf;
        sharedYBw4[idx] = yb;
    }
    workgroupBarrier();

    let outProjFwOff = 48896u + m * 256u;
    let outProjBwOff = 65280u + 48896u + m * 256u;
    var sumFw = inVal;
    var sumBw = inVal;
    for (var d: u32 = 0u; d < 256u; d = d + 1u) {
        let wf = blockWeights[outProjFwOff + d];
        let wb = blockWeights[outProjBwOff + d];
        sumFw = sumFw + sharedYFw4[d] * wf;
        sumBw = sumBw + sharedYBw4[d] * wb;
    }
    sharedFw4[m] = sumFw;
    sharedBw4[m] = sumBw;
    workgroupBarrier();

    let biProjWOff = 130560u + m * 128u;
    var proj4 = vec4<f32>(blockWeights[138752u + m]);
    for (var k: u32 = 0u; k < 64u; k = k + 1u) {
        let wa = blockWeights[biProjWOff + k];
        let wb = blockWeights[biProjWOff + 64u + k];
        proj4 = proj4 + sharedFw4[k] * wa + sharedBw4[k] * wb;
    }
    for (var j: u32 = 0u; j < 4u; j = j + 1u) {
        sharedProj[j * 64u + m] = proj4[j];
        sharedRed[j * 64u + m] = proj4[j];
    }
    workgroupBarrier();

    for (var stride: u32 = 32u; stride > 0u; stride = stride >> 1u) {
        if (m < stride) {
            for (var j: u32 = 0u; j < 4u; j = j + 1u) {
                sharedRed[j * 64u + m] = sharedRed[j * 64u + m] + sharedRed[j * 64u + m + stride];
            }
        }
        workgroupBarrier();
    }
    var mean: array<f32, 4>;
    for (var j: u32 = 0u; j < 4u; j = j + 1u) { mean[j] = sharedRed[j * 64u] * (1.0 / 64.0); }
    workgroupBarrier();

    var diff: array<f32, 4>;
    for (var j: u32 = 0u; j < 4u; j = j + 1u) {
        diff[j] = sharedProj[j * 64u + m] - mean[j];
        sharedRed[j * 64u + m] = diff[j] * diff[j];
    }
    workgroupBarrier();

    for (var stride: u32 = 32u; stride > 0u; stride = stride >> 1u) {
        if (m < stride) {
            for (var j: u32 = 0u; j < 4u; j = j + 1u) {
                sharedRed[j * 64u + m] = sharedRed[j * 64u + m] + sharedRed[j * 64u + m + stride];
            }
        }
        workgroupBarrier();
    }

    let normW = blockWeights[138816u + m];
    let normB = blockWeights[138880u + m];
    for (var j: u32 = 0u; j < 4u; j = j + 1u) {
        let t = tBase + j;
        if (b < u.numSeqs && t < u.seqLen) {
            let invStd = inverseSqrt(sharedRed[j * 64u] * (1.0 / 64.0) + 1e-5);
            let normed = diff[j] * invStd * normW + normB + inVal[j];
            // Write directly transposed: (b, t, m) -> (t, b, m)
            let dstTok = t * u.numSeqs + b;
            seqOut[dstTok * 64u + m] = normed;
        }
    }
}
`,dt=`
struct ConvUniforms {
    inCh: u32,
    inH: u32,
    inW: u32,
    outCh: u32,
    outH: u32,
    outW: u32,
    kH: u32,
    kW: u32,
    strideH: u32,
    strideW: u32,
    padH: i32,
    padW: i32,
    dilH: u32,
    dilW: u32,
    _pad0: u32,
    _pad1: u32,
};

@group(0) @binding(0) var<uniform> cu: ConvUniforms;
@group(0) @binding(1) var<storage, read> cInput: array<f32>;
// Weights are pre-transposed on upload: for each block of 8 output channels the 8 weights of one
// (inCh, kernel tap) are contiguous -> two vec4 loads feed 8 MACs per input load.
@group(0) @binding(2) var<storage, read> cWeight: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read> cBias: array<f32>;
@group(0) @binding(4) var<storage, read_write> cOutput: array<f32>;

@compute @workgroup_size(64, 1, 1)
fn conv2d_main(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let spatialIdx = wgId.x * 64u + localId.x;
    let blk = wgId.y;
    let oc0 = blk * 8u;
    let outSpatial = cu.outH * cu.outW;
    if (spatialIdx >= outSpatial || oc0 >= cu.outCh) { return; }

    let oh = spatialIdx / cu.outW;
    let ow = spatialIdx % cu.outW;

    let inSpatial = cu.inH * cu.inW;
    let kSize = cu.kH * cu.kW;
    let inBase = cu._pad0;

    var a0 = vec4<f32>(cBias[oc0], cBias[oc0 + 1u], cBias[oc0 + 2u], cBias[oc0 + 3u]);
    var a1 = vec4<f32>(cBias[oc0 + 4u], cBias[oc0 + 5u], cBias[oc0 + 6u], cBias[oc0 + 7u]);
    let blkBase = blk * cu.inCh * kSize;

    for (var kh: u32 = 0u; kh < cu.kH; kh = kh + 1u) {
        let ihSigned = i32(oh * cu.strideH + kh * cu.dilH) - cu.padH;
        if (ihSigned < 0 || ihSigned >= i32(cu.inH)) { continue; }
        let ih = u32(ihSigned);
        for (var kw: u32 = 0u; kw < cu.kW; kw = kw + 1u) {
            let iwSigned = i32(ow * cu.strideW + kw * cu.dilW) - cu.padW;
            if (iwSigned < 0 || iwSigned >= i32(cu.inW)) { continue; }
            let iw = u32(iwSigned);
            let inPixelOff = inBase + ih * cu.inW + iw;
            let kOff = kh * cu.kW + kw;
            for (var ic: u32 = 0u; ic < cu.inCh; ic = ic + 1u) {
                let v = cInput[ic * inSpatial + inPixelOff];
                let wIdx = (blkBase + ic * kSize + kOff) * 2u;
                a0 = a0 + v * cWeight[wIdx];
                a1 = a1 + v * cWeight[wIdx + 1u];
            }
        }
    }

    let o = oc0 * outSpatial + spatialIdx;
    cOutput[o] = a0.x;
    if (oc0 + 1u < cu.outCh) { cOutput[o + outSpatial] = a0.y; }
    if (oc0 + 2u < cu.outCh) { cOutput[o + 2u * outSpatial] = a0.z; }
    if (oc0 + 3u < cu.outCh) { cOutput[o + 3u * outSpatial] = a0.w; }
    if (oc0 + 4u < cu.outCh) { cOutput[o + 4u * outSpatial] = a1.x; }
    if (oc0 + 5u < cu.outCh) { cOutput[o + 5u * outSpatial] = a1.y; }
    if (oc0 + 6u < cu.outCh) { cOutput[o + 6u * outSpatial] = a1.z; }
    if (oc0 + 7u < cu.outCh) { cOutput[o + 7u * outSpatial] = a1.w; }
}
`,lt=`
struct NormUniforms {
    spatial: u32,
    dstBase: u32,
    _p0: u32,
    _p1: u32,
};

@group(0) @binding(0) var<uniform> nu: NormUniforms;
@group(0) @binding(1) var<storage, read> nSrc: array<f32>;
@group(0) @binding(2) var<storage, read> nWeight: array<f32>;
@group(0) @binding(3) var<storage, read> nBias: array<f32>;
@group(0) @binding(4) var<storage, read> nPrelu: array<f32>;
@group(0) @binding(5) var<storage, read_write> nDst: array<f32>;

var<workgroup> nRed: array<f32, 64>;

@compute @workgroup_size(64, 1, 1)
fn norm_prelu_main(
    @builtin(workgroup_id) wgId: vec3<u32>,
    @builtin(local_invocation_id) localId: vec3<u32>
) {
    let c = wgId.x;
    let tid = localId.x;
    let chBase = c * nu.spatial;
    let invSpatial = 1.0 / f32(nu.spatial);

    var part: f32 = 0.0;
    for (var i: u32 = tid; i < nu.spatial; i = i + 64u) {
        part = part + nSrc[chBase + i];
    }
    nRed[tid] = part;
    workgroupBarrier();
    for (var stride: u32 = 32u; stride > 0u; stride = stride >> 1u) {
        if (tid < stride) { nRed[tid] = nRed[tid] + nRed[tid + stride]; }
        workgroupBarrier();
    }
    let mean = nRed[0] * invSpatial;
    workgroupBarrier();

    var vpart: f32 = 0.0;
    for (var i: u32 = tid; i < nu.spatial; i = i + 64u) {
        let d = nSrc[chBase + i] - mean;
        vpart = vpart + d * d;
    }
    nRed[tid] = vpart;
    workgroupBarrier();
    for (var stride: u32 = 32u; stride > 0u; stride = stride >> 1u) {
        if (tid < stride) { nRed[tid] = nRed[tid] + nRed[tid + stride]; }
        workgroupBarrier();
    }
    let invStd = 1.0 / sqrt(nRed[0] * invSpatial + 1e-5);
    let nw = nWeight[c];
    let nb = nBias[c];
    let pw = nPrelu[c];
    for (var i: u32 = tid; i < nu.spatial; i = i + 64u) {
        let v = (nSrc[chBase + i] - mean) * invStd * nw + nb;
        nDst[nu.dstBase + chBase + i] = select(v * pw, v, v >= 0.0);
    }
}
`;let Me=null,je=null,Ee=null;async function Oe(e){return typeof navigator>"u"||!("gpu"in navigator)?null:(je&&Ee===e||(Ee=e,je=(async()=>{try{const n=navigator.gpu;if(!n)return null;const t=await n.requestAdapter();if(!t)return null;const r=512*1024*1024;if(t.limits.maxBufferSize<r||t.limits.maxStorageBufferBindingSize<r)throw new Error("RE-USE requires 512 MiB WebGPU buffer and storage binding limits");const o=await t.requestDevice({requiredLimits:{maxBufferSize:r,maxStorageBufferBindingSize:r}});Me=o,o.pushErrorScope?.("validation");const a=o.createShaderModule({code:at}),u=o.createShaderModule({code:st}),d=o.createShaderModule({code:ct}),i=o.createShaderModule({code:ut}),m=o.createShaderModule({code:it}),l=o.createShaderModule({code:dt}),y=o.createComputePipeline({layout:"auto",compute:{module:a,entryPoint:"step1a_inproj"}}),b=o.createComputePipeline({layout:"auto",compute:{module:u,entryPoint:"step1b_conv1d"}}),c=o.createComputePipeline({layout:"auto",compute:{module:d,entryPoint:"step2_xproj"}}),s=o.createComputePipeline({layout:"auto",compute:{module:i,entryPoint:"step3_selective_scan"}}),w=o.createComputePipeline({layout:"auto",compute:{module:m,entryPoint:"step4_merge_norm_transpose"}}),_=o.createShaderModule({code:lt}),g=o.createComputePipeline({layout:"auto",compute:{module:_,entryPoint:"norm_prelu_main"}}),h=o.createComputePipeline({layout:"auto",compute:{module:l,entryPoint:"conv2d_main"}}),v=ce(e),p=o.createBuffer({size:v.byteLength,usage:136});if(o.queue.writeBuffer(p,0,v),o.popErrorScope){const f=await o.popErrorScope();if(f)return console.warn("[RE-USE WebGPU] Validation error during pipeline init:",f.message),p.destroy(),null}return{device:o,pStep1a:y,pStep1b:b,pStep2:c,pStep3:s,pStep4:w,pConv2d:h,pNorm:g,weightsBuf:p,staticTensorBufs:new WeakMap,convWeightBufs:new WeakMap,mambaPlans:new Map}}catch(n){throw Me?.destroy(),Me=null,n}})()),je)}async function ft(e){return await Oe(e)!==null}function Ae(e,n){let t=e.staticTensorBufs.get(n);return t||(t=e.device.createBuffer({size:Math.max(16,n.byteLength),usage:136}),e.device.queue.writeBuffer(t,0,n),e.staticTensorBufs.set(n,t)),t}function Le(e,n,t,r,o){let a=e.convWeightBufs.get(n);if(!a){const u=Math.ceil(t/8),d=new Float32Array(u*r*o*8);for(let i=0;i<u;i++)for(let m=0;m<r;m++)for(let l=0;l<o;l++){const y=((i*r+m)*o+l)*8;for(let b=0;b<8;b++){const c=i*8+b;c<t&&(d[y+b]=n[(c*r+m)*o+l])}}a=e.device.createBuffer({size:Math.max(16,d.byteLength),usage:136}),e.device.queue.writeBuffer(a,0,d),e.convWeightBufs.set(n,a)}return a}async function De(e,n,t,r,o,a,u,d,i,m,l,y,b,c,s,w){const _=Math.floor((r+2*b-s*(i-1)-1)/l)+1,g=Math.floor((o+2*c-w*(m-1)-1)/y)+1,h=_*g,p=d*h*4,{device:f,pConv2d:M}=e,k=new Int32Array([t,r,o,d,_,g,i,m,l,y,b,c,s,w,0,0]),j=f.createBuffer({size:64,usage:72}),F=f.createBuffer({size:n.byteLength,usage:136}),x=Le(e,a,d,t,i*m),W=Ae(e,u),A=f.createBuffer({size:p,usage:132}),O=f.createBuffer({size:p,usage:9});try{f.queue.writeBuffer(j,0,k),f.queue.writeBuffer(F,0,n);const S=f.createCommandEncoder(),B=S.beginComputePass();B.setPipeline(M),B.setBindGroup(0,f.createBindGroup({layout:M.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:j}},{binding:1,resource:{buffer:F}},{binding:2,resource:{buffer:x}},{binding:3,resource:{buffer:W}},{binding:4,resource:{buffer:A}}]})),B.dispatchWorkgroups(Math.ceil(h/64),Math.ceil(d/8),1),B.end(),S.copyBufferToBuffer(A,0,O,0,p),f.queue.submit([S.finish()]),await O.mapAsync(1);const E=new Float32Array(O.getMappedRange()).slice();return O.unmap(),{out:E,outH:_,outW:g}}finally{j.destroy(),F.destroy(),A.destroy(),O.destroy()}}async function Ie(e,n,t,r,o,a,u,d){const i=d.tensors.get(`${u}.0.conv.weight`),m=d.tensors.get(`${u}.0.conv.bias`),l=d.tensors.get(`${u}.1.weight`),y=d.tensors.get(`${u}.1.bias`),b=d.tensors.get(`${u}.2.weight`),c=t,{out:s}=await De(e,n,t,r,o,i,m,c*a,1,3,1,1,0,1,1,1),w=o*a,_=r*o,g=r*w,h=new Float32Array(c*g);for(let v=0;v<a;v++)for(let p=0;p<c;p++){const f=(v*c+p)*_,M=p*g;for(let k=0;k<r;k++){const j=f+k*o,F=M+k*w;for(let x=0;x<o;x++)h[F+x*a+v]=s[j+x]}}return de(h,c,r,w,l,y,b),{out:h,outH:r,outW:w}}async function Re(e,n,t,r,o,a){const d=t*r,{device:i,pConv2d:m,pNorm:l}=e,y=256*d*4,b=64*d*4,c=i.createBuffer({size:y,usage:136}),s=i.createBuffer({size:b,usage:128}),w=i.createBuffer({size:b,usage:132}),_=i.createBuffer({size:b,usage:9}),g=[];try{i.queue.writeBuffer(c,192*d*4,n);const h=i.createCommandEncoder();for(let p=0;p<4;p++){const f=64*(p+1),M=1<<p,k=(3-p)*64,j=`${o}.dense_block.${p}`,F=a.tensors.get(`${j}.0.weight`),x=a.tensors.get(`${j}.0.bias`),W=a.tensors.get(`${j}.1.weight`),A=a.tensors.get(`${j}.1.bias`),O=a.tensors.get(`${j}.2.weight`),S=i.createBuffer({size:64,usage:72});g.push(S),i.queue.writeBuffer(S,0,new Int32Array([f,t,r,64,t,r,3,3,1,1,M,1,M,1,k*d,0]));const B=h.beginComputePass();B.setPipeline(m),B.setBindGroup(0,i.createBindGroup({layout:m.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:S}},{binding:1,resource:{buffer:c}},{binding:2,resource:{buffer:Le(e,F,64,f,9)}},{binding:3,resource:{buffer:Ae(e,x)}},{binding:4,resource:{buffer:s}}]})),B.dispatchWorkgroups(Math.ceil(d/64),Math.ceil(64/8),1),B.end();const E=p===3,I=E?w:c,R=E?0:(2-p)*64,C=i.createBuffer({size:16,usage:72});g.push(C),i.queue.writeBuffer(C,0,new Uint32Array([d,R*d,0,0]));const T=h.beginComputePass();T.setPipeline(l),T.setBindGroup(0,i.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:C}},{binding:1,resource:{buffer:s}},{binding:2,resource:{buffer:Ae(e,W)}},{binding:3,resource:{buffer:Ae(e,A)}},{binding:4,resource:{buffer:Ae(e,O)}},{binding:5,resource:{buffer:I}}]})),T.dispatchWorkgroups(64,1,1),T.end()}h.copyBufferToBuffer(w,0,_,0,b),i.queue.submit([h.finish()]),await _.mapAsync(1);const v=new Float32Array(_.getMappedRange()).slice();return _.unmap(),v}finally{for(const h of g)h.destroy();c.destroy(),s.destroy(),w.destroy(),_.destroy()}}function pt(e,n,t){const r=`${n}x${t}`;let o=e.mambaPlans.get(r);if(o)return o;for(const q of e.mambaPlans.values())q.seqBufA.destroy(),q.seqBufB.destroy(),q.xRawBuf.destroy(),q.xActBuf.destroy(),q.zSiluBuf.destroy(),q.xProjBuf.destroy(),q.yGatedFwBuf.destroy(),q.yGatedBwBuf.destroy(),q.readbackBuf.destroy(),q.uniformBuf.destroy();e.mambaPlans.clear();const{device:a,pStep1a:u,pStep1b:d,pStep2:i,pStep3:m,pStep4:l,weightsBuf:y}=e,b=n*t,c=b*64*4,s=b*256*4,w=b*36*4,_=a.createBuffer({size:c,usage:140}),g=a.createBuffer({size:c,usage:140}),h=a.createBuffer({size:s,usage:128}),v=a.createBuffer({size:s,usage:128}),p=a.createBuffer({size:s,usage:128}),f=a.createBuffer({size:w,usage:128}),M=a.createBuffer({size:s,usage:128}),k=a.createBuffer({size:s,usage:128}),j=a.createBuffer({size:c,usage:9}),F=256,x=120*F,W=new Uint32Array(x/4);for(let q=0;q<60;q++){const ge=(q&1)===1,we=ge?n:t,ve=ge?t:n,be=q*2*(F/4);W[be+0]=we,W[be+1]=ve,W[be+2]=0,W[be+3]=0;const me=(q*2+1)*(F/4);W[me+0]=we,W[me+1]=ve,W[me+2]=1,W[me+3]=D}const A=a.createBuffer({size:x,usage:72});a.queue.writeBuffer(A,0,W);const O=$*4,S=u.getBindGroupLayout(0),B=d.getBindGroupLayout(0),E=i.getBindGroupLayout(0),I=m.getBindGroupLayout(0),R=l.getBindGroupLayout(0),C=new Array(60),T=new Array(60),ee=new Array(60),G=new Array(60),N=new Array(60),z=new Array(60),H=new Array(60),le=new Array(60),ne=new Array(60);for(let q=0;q<60;q++){const ge=(q&1)===1,we=ge?g:_,ve=ge?_:g,be=q*O,me=q*2*F,ke=(q*2+1)*F;C[q]=a.createBindGroup({layout:S,entries:[{binding:0,resource:{buffer:A,offset:me,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:we}},{binding:3,resource:{buffer:h}},{binding:4,resource:{buffer:p}}]}),T[q]=a.createBindGroup({layout:B,entries:[{binding:0,resource:{buffer:A,offset:me,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:h}},{binding:3,resource:{buffer:v}}]}),ee[q]=a.createBindGroup({layout:E,entries:[{binding:0,resource:{buffer:A,offset:me,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:v}},{binding:3,resource:{buffer:f}}]}),G[q]=a.createBindGroup({layout:I,entries:[{binding:0,resource:{buffer:A,offset:me,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:v}},{binding:3,resource:{buffer:p}},{binding:4,resource:{buffer:f}},{binding:5,resource:{buffer:M}}]}),N[q]=a.createBindGroup({layout:S,entries:[{binding:0,resource:{buffer:A,offset:ke,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:we}},{binding:3,resource:{buffer:h}},{binding:4,resource:{buffer:p}}]}),z[q]=a.createBindGroup({layout:B,entries:[{binding:0,resource:{buffer:A,offset:ke,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:h}},{binding:3,resource:{buffer:v}}]}),H[q]=a.createBindGroup({layout:E,entries:[{binding:0,resource:{buffer:A,offset:ke,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:v}},{binding:3,resource:{buffer:f}}]}),le[q]=a.createBindGroup({layout:I,entries:[{binding:0,resource:{buffer:A,offset:ke,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:v}},{binding:3,resource:{buffer:p}},{binding:4,resource:{buffer:f}},{binding:5,resource:{buffer:k}}]}),ne[q]=a.createBindGroup({layout:R,entries:[{binding:0,resource:{buffer:A,offset:ke,size:16}},{binding:1,resource:{buffer:y,offset:be,size:O}},{binding:2,resource:{buffer:we}},{binding:3,resource:{buffer:k}},{binding:4,resource:{buffer:M}},{binding:5,resource:{buffer:ve}}]})}return o={tPrime:n,fPrime:t,seqByteLen:c,seqBufA:_,seqBufB:g,xRawBuf:h,xActBuf:v,zSiluBuf:p,xProjBuf:f,yGatedFwBuf:M,yGatedBwBuf:k,readbackBuf:j,uniformBuf:A,bgStep1aFw:C,bgStep1bFw:T,bgStep2Fw:ee,bgStep3Fw:G,bgStep1aBw:N,bgStep1bBw:z,bgStep2Bw:H,bgStep3Bw:le,bgStep4:ne},e.mambaPlans.set(r,o),o}let Te=!1,He=!1;async function gt(e,n,t,r){const{device:o,pStep1a:a,pStep1b:u,pStep2:d,pStep3:i,pStep4:m}=e,l=async(y,b,c,s,w,_)=>{const g=o.createCommandEncoder(),h=g.beginComputePass();h.setPipeline(b),h.setBindGroup(0,c),h.dispatchWorkgroups(s,w,_),h.end();const v=performance.now();o.queue.submit([g.finish()]),o.queue.onSubmittedWorkDone&&await o.queue.onSubmittedWorkDone(),We(y,(performance.now()-v)*30)};for(let y=0;y<2;y++){const b=y,c=y===1?t:r,s=y===1?r:t;await l("D step1a in_proj",a,n.bgStep1aFw[b],c,Math.ceil(s/8),4),await l("D step1b conv1d",u,n.bgStep1bFw[b],c,s,4),await l("D step2 x_proj",d,n.bgStep2Fw[b],c,Math.ceil(s/8),1),await l("D step3 scan",i,n.bgStep3Fw[b],c,4,1),await l("D step1a in_proj",a,n.bgStep1aBw[b],c,Math.ceil(s/8),4),await l("D step1b conv1d",u,n.bgStep1bBw[b],c,s,4),await l("D step2 x_proj",d,n.bgStep2Bw[b],c,Math.ceil(s/8),1),await l("D step3 scan",i,n.bgStep3Bw[b],c,4,1),await l("D step4 out_proj+norm",m,n.bgStep4[b],c,Math.ceil(s/4),1)}}async function bt(e,n,t,r,o){const{device:a,pStep1a:u,pStep1b:d,pStep2:i,pStep3:m,pStep4:l}=e,y=64,b=t*r,c=new Float32Array(b*y);for(let v=0;v<y;v++){const p=v*b;for(let f=0;f<t;f++){const M=p+f*r;for(let k=0;k<r;k++)c[(k*t+f)*y+v]=n[M+k]}}const s=pt(e,t,r);a.queue.writeBuffer(s.seqBufA,0,c);const w=6;for(let v=0;v<30;v+=w){const p=Math.min(30,v+w),f=a.createCommandEncoder();for(let M=v;M<p;M++)for(let k=0;k<2;k++){const j=M*2+k,F=k===1,x=F?t:r,W=F?r:t;{const A=f.beginComputePass();A.setPipeline(u),A.setBindGroup(0,s.bgStep1aFw[j]),A.dispatchWorkgroups(x,Math.ceil(W/8),4),A.end();const O=f.beginComputePass();O.setPipeline(d),O.setBindGroup(0,s.bgStep1bFw[j]),O.dispatchWorkgroups(x,W,4),O.end();const S=f.beginComputePass();S.setPipeline(i),S.setBindGroup(0,s.bgStep2Fw[j]),S.dispatchWorkgroups(x,Math.ceil(W/8),1),S.end();const B=f.beginComputePass();B.setPipeline(m),B.setBindGroup(0,s.bgStep3Fw[j]),B.dispatchWorkgroups(x,4,1),B.end()}{const A=f.beginComputePass();A.setPipeline(u),A.setBindGroup(0,s.bgStep1aBw[j]),A.dispatchWorkgroups(x,Math.ceil(W/8),4),A.end();const O=f.beginComputePass();O.setPipeline(d),O.setBindGroup(0,s.bgStep1bBw[j]),O.dispatchWorkgroups(x,W,4),O.end();const S=f.beginComputePass();S.setPipeline(i),S.setBindGroup(0,s.bgStep2Bw[j]),S.dispatchWorkgroups(x,Math.ceil(W/8),1),S.end();const B=f.beginComputePass();B.setPipeline(m),B.setBindGroup(0,s.bgStep3Bw[j]),B.dispatchWorkgroups(x,4,1),B.end();const E=f.beginComputePass();E.setPipeline(l),E.setBindGroup(0,s.bgStep4[j]),E.dispatchWorkgroups(x,Math.ceil(W/4),1),E.end()}}p===30&&f.copyBufferToBuffer(s.seqBufA,0,s.readbackBuf,0,s.seqByteLen),a.queue.submit([f.finish()]),a.queue.onSubmittedWorkDone&&await a.queue.onSubmittedWorkDone(),o?.(p,30)}await s.readbackBuf.mapAsync(1);const _=new Float32Array(s.readbackBuf.getMappedRange()),g=new Float32Array(_);if(s.readbackBuf.unmap(),!Te&&He){Te=!0;try{await gt(e,s,t,r)}catch(v){console.warn("[RE-USE WebGPU] Mamba diagnostic skipped:",v)}}const h=new Float32Array(y*b);for(let v=0;v<r;v++)for(let p=0;p<t;p++){const f=(v*t+p)*y,M=p*r+v;for(let k=0;k<y;k++)h[k*b+M]=g[f+k]}return h}function wt(e,n,t,r,o){const a=r+2,u=t+2,d=a*u,i=new Float32Array(2*d);for(let j=0;j<t;j++){const F=j*r;for(let x=0;x<r;x++){const W=x*u+j;i[W]=e[F+x],i[d+W]=n[F+x]}}const m=o.tensors.get("dense_encoder.dense_conv_1.0.weight"),l=o.tensors.get("dense_encoder.dense_conv_1.0.bias"),y=o.tensors.get("dense_encoder.dense_conv_1.1.weight"),b=o.tensors.get("dense_encoder.dense_conv_1.1.bias"),c=o.tensors.get("dense_encoder.dense_conv_1.2.weight"),{out:s}=oe(i,2,a,u,m,l,64,1,1,1,1,0,0,1,1);de(s,64,a,u,y,b,c);const w=ye(s,a,u,"dense_encoder.dense_block",o),_=o.tensors.get("dense_encoder.dense_conv_2.0.weight"),g=o.tensors.get("dense_encoder.dense_conv_2.0.bias"),h=o.tensors.get("dense_encoder.dense_conv_2.1.weight"),v=o.tensors.get("dense_encoder.dense_conv_2.1.bias"),p=o.tensors.get("dense_encoder.dense_conv_2.2.weight"),{out:f,outH:M,outW:k}=oe(w,64,a,u,_,g,64,1,3,4,2,0,0,1,1);return de(f,64,M,k,h,v,p),{xDown:f,tPrime:M,fPrime:k}}function ht(e,n,t,r,o,a){const u=ye(e,n,t,"mask_decoder.dense_block",a),{out:d,outH:i,outW:m}=xe(u,64,n,t,2,"mask_decoder.up_conv1",a),l=Be(d,64,i,m),{out:y,outH:b,outW:c}=xe(l,64,m,i,4,"mask_decoder.up_conv2",a),s=Be(y,64,b,c),w=c,_=b,g=a.tensors.get("mask_decoder.final_conv.weight"),h=a.tensors.get("mask_decoder.final_conv.bias"),{out:v}=oe(s,64,w,_,g,h,1,1,1,1,1,0,0,1,1),p=ye(e,n,t,"phase_decoder.dense_block",a),{out:f,outH:M,outW:k}=xe(p,64,n,t,2,"phase_decoder.up_conv1",a),j=Be(f,64,M,k),{out:F,outH:x,outW:W}=xe(j,64,k,M,4,"phase_decoder.up_conv2",a),A=Be(F,64,x,W),O=W,S=x,B=a.tensors.get("phase_decoder.phase_conv_r.weight"),E=a.tensors.get("phase_decoder.phase_conv_r.bias"),I=a.tensors.get("phase_decoder.phase_conv_i.weight"),R=a.tensors.get("phase_decoder.phase_conv_i.bias"),{out:C}=oe(A,64,O,S,B,E,1,1,1,1,1,0,0,1,1),{out:T}=oe(A,64,O,S,I,R,1,1,1,1,1,0,0,1,1),ee=new Float32Array(r*o),G=new Float32Array(r*o);for(let N=0;N<o;N++){let z=0;for(let H=0;H<r;H++){const le=N*_+H,ne=H*o+N,q=v[le];ee[ne]=q,q<=0&&z++,G[ne]=Math.atan2(T[le],C[le])}if(z/r>.5)for(let H=0;H<r;H++)ee[H*o+N]=0}return{denoisedMag:ee,denoisedPha:G}}function Ne(e,n,t,r,o,a){const{xDown:u,tPrime:d,fPrime:i}=wt(e,n,t,r,o);let m=u;for(let l=0;l<30;l++)m=nt(m,d,i,l,o),a?.(l+1,30);return ht(m,d,i,t,r,o)}let Pe={};function We(e,n){Pe[e]=(Pe[e]||0)+n}async function Ve(e,n,t,r,o,a){const u=await Oe(o);if(!u)throw new Error("Strict WebGPU execution unavailable");try{u.device.pushErrorScope?.("validation");let d=performance.now();const i=pe=>{const _e=performance.now();We(pe,_e-d),d=_e},m=r+2,l=t+2,y=m*l,b=new Float32Array(2*y);for(let pe=0;pe<t;pe++){const _e=pe*r;for(let he=0;he<r;he++){const Se=he*l+pe;b[Se]=e[_e+he],b[y+Se]=n[_e+he]}}const c=o.tensors.get("dense_encoder.dense_conv_1.0.weight"),s=o.tensors.get("dense_encoder.dense_conv_1.0.bias"),w=o.tensors.get("dense_encoder.dense_conv_1.1.weight"),_=o.tensors.get("dense_encoder.dense_conv_1.1.bias"),g=o.tensors.get("dense_encoder.dense_conv_1.2.weight"),{out:h}=oe(b,2,m,l,c,s,64,1,1,1,1,0,0,1,1);de(h,64,m,l,w,_,g),i("1 enc conv1 (CPU)");const v=await Re(u,h,m,l,"dense_encoder.dense_block",o);i("2 enc DenseBlock (GPU)");const p=o.tensors.get("dense_encoder.dense_conv_2.0.weight"),f=o.tensors.get("dense_encoder.dense_conv_2.0.bias"),M=o.tensors.get("dense_encoder.dense_conv_2.1.weight"),k=o.tensors.get("dense_encoder.dense_conv_2.1.bias"),j=o.tensors.get("dense_encoder.dense_conv_2.2.weight"),{out:F,outH:x,outW:W}=await De(u,v,64,m,l,p,f,64,1,3,4,2,0,0,1,1);de(F,64,x,W,M,k,j),i("3 enc downconv (GPU+norm CPU)");const A=await bt(u,F,x,W,a);i("4 Mamba x30 (GPU)");const O=await Re(u,A,x,W,"mask_decoder.dense_block",o),{out:S,outH:B,outW:E}=await Ie(u,O,64,x,W,2,"mask_decoder.up_conv1",o),I=Be(S,64,B,E),{out:R,outH:C,outW:T}=await Ie(u,I,64,E,B,4,"mask_decoder.up_conv2",o),ee=Be(R,64,C,T),G=T,N=C;i("5 mag DenseBlock+SPConv (GPU+CPU)");const z=o.tensors.get("mask_decoder.final_conv.weight"),H=o.tensors.get("mask_decoder.final_conv.bias"),{out:le}=oe(ee,64,G,N,z,H,1,1,1,1,1,0,0,1,1);i("6 mag final conv (CPU)");const ne=await Re(u,A,x,W,"phase_decoder.dense_block",o),{out:q,outH:ge,outW:we}=await Ie(u,ne,64,x,W,2,"phase_decoder.up_conv1",o),ve=Be(q,64,ge,we),{out:be,outH:me,outW:ke}=await Ie(u,ve,64,we,ge,4,"phase_decoder.up_conv2",o),Ze=Be(be,64,me,ke),Ye=ke,Je=me;i("7 pha DenseBlock+SPConv (GPU+CPU)");const yt=o.tensors.get("phase_decoder.phase_conv_r.weight"),vt=o.tensors.get("phase_decoder.phase_conv_r.bias"),Bt=o.tensors.get("phase_decoder.phase_conv_i.weight"),kt=o.tensors.get("phase_decoder.phase_conv_i.bias"),{out:_t}=oe(Ze,64,Ye,Je,yt,vt,1,1,1,1,1,0,0,1,1),{out:St}=oe(Ze,64,Ye,Je,Bt,kt,1,1,1,1,1,0,0,1,1);if(i("8 pha final convs (CPU)"),u.device.popErrorScope){const pe=await u.device.popErrorScope();if(pe)throw new Error("WebGPU validation error: "+(pe.message||"unknown"))}const Fe=new Float32Array(t*r),Ke=new Float32Array(t*r);let $e=0;for(let pe=0;pe<r;pe++){let _e=0;for(let he=0;he<t;he++){const Se=pe*N+he,et=he*r+pe,Ce=le[Se];Fe[et]=Ce,Ce<=0?_e++:$e+=Ce,Ke[et]=Math.atan2(St[Se],_t[Se])}if(_e/t>.5)for(let he=0;he<t;he++)Fe[he*r+pe]=0}let Qe=0;for(let pe=0;pe<e.length;pe++)Qe+=e[pe];if(!Number.isFinite($e)||Qe>10&&$e<=1e-6)throw new Error("WebGPU produced empty or non-finite magnitude output");return i("9 post (CPU)"),{denoisedMag:Fe,denoisedPha:Ke}}catch(d){throw d}}function qe(e,n,t){if(n===t||e.length===0)return new Float32Array(e);const r=t/n,o=Math.max(1,Math.round(e.length*r)),a=new Float32Array(o),u=Math.min(1,r),d=16,i=d*2,m=1024,l=1/r,y=new Float32Array((m+1)*i);for(let c=0;c<=m;c++){const s=c/m,w=c*i;let _=0;for(let g=0;g<i;g++){const h=g-d+1,v=s-h,p=v/d;if(Math.abs(p)>=1){y[w+g]=0;continue}const f=.5*(1+Math.cos(Math.PI*p)),M=Math.PI*v*u,j=(Math.abs(M)<1e-7?u:Math.sin(M)/(Math.PI*v))*f;y[w+g]=j,_+=j}if(_>1e-9){const g=1/_;for(let h=0;h<i;h++)y[w+h]*=g}}const b=e.length;for(let c=0;c<o;c++){const s=c*l,w=Math.floor(s),_=s-w,h=Math.min(m,Math.round(_*m))*i,v=w-d+1;let p=0;if(v>=0&&v+i<=b)for(let f=0;f<i;f++)p+=e[v+f]*y[h+f];else for(let f=0;f<i;f++){const M=v+f;M>=0&&M<b&&(p+=e[M]*y[h+f])}a[c]=p}return a}function Xe(e){const n=Math.round(e);return n%2===0?n:n+1}async function mt(e,n,t){const r=t.sampleRate||48e3,a=t.useWebGpu!==!1?await Oe(n):null;if(!a)throw new Error("Strict WebGPU execution unavailable");const u=t.targetModelSr||8e3,d=t.chunkSeconds||3.5,i=t.overlapPortion||.85,m=t.wetMix!==void 0?Math.max(0,Math.min(1,t.wetMix)):1;if(e.length===0)return new Float32Array(0);let l=0;for(let S=0;S<e.length;S++){const B=Math.abs(e[S]);B>l&&(l=B)}const y=l>1e-4&&l<.25?.5/l:1,b=1/y;Pe={},He=t.diagnoseMamba===!0;const c=performance.now();t.onProgress?.(.02,"resampling");const s=r!==u?qe(e,r,u):t.accelerated?e:new Float32Array(e),w=t.accelerated&&y===1?s:new Float32Array(s.length);if(w!==s)for(let S=0;S<s.length;S++)w[S]=s[S]*y;We("0 resample in (CPU)",performance.now()-c);const _=8e3,g=Xe(Math.floor(320*u/_)),h=Xe(Math.floor(40*u/_)),v=g,p=t.accelerated?ie(g):null,f=Math.max(g*2,Math.round(d*u)),M=Math.min(w.length,f),k=Math.max(1,Math.round(i*M)),j=w.length<=M?1:Math.max(1,Math.ceil((w.length-M)/k)+1),F=p&&j===1?null:Z(M);if(F)for(let S=0;S<M;S++)F[S]<1e-7&&(F[S]=1e-7);const x=new Float32Array(w.length),W=new Float32Array(w.length);for(let S=0;S<j;S++){const E=S===j-1&&j>1?Math.max(0,w.length-M):S*k,I=w.subarray(E,E+M),R=performance.now(),{mag:C,pha:T,numFreqs:ee,numFrames:G}=ue(I,g,h,v,p);We("A STFT (CPU)",performance.now()-R);const N=(q,ge)=>{const we=(S+q/ge)/j;t.onProgress?.(.05+we*.9,a?"webgpu":"cpu")},{denoisedMag:z,denoisedPha:H}=a?await Ve(C,T,ee,G,n,N):Ne(C,T,ee,G,n,N);await new Promise(q=>setTimeout(q,0));const le=performance.now(),ne=se(z,H,ee,G,g,h,v,I.length,p);if(We("B ISTFT (CPU)",performance.now()-le),j===1)x.set(ne),W.fill(1);else for(let q=0;q<ne.length;q++){const ge=F[q];x[E+q]+=ne[q]*ge,W[E+q]+=ge}}for(let S=0;S<x.length;S++)W[S]>1e-8&&(x[S]=x[S]/W[S]*b);const A=r!==u?qe(x,u,r):x,O=new Float32Array(e.length);if(r>u){const S=qe(s,u,r),B=Math.max(64,Math.round(r*.01));let E=0,I=0;for(let R=0;R<e.length;R++){const C=R<A.length?A[R]:0,T=R<S.length?S[R]:0;if(E+=C*C,I+=T*T,R>=B){const H=R-B<A.length?A[R-B]:0,le=R-B<S.length?S[R-B]:0;E=Math.max(0,E-H*H),I=Math.max(0,I-le*le)}const ee=I>1e-7?Math.min(1,Math.sqrt(E/(I+1e-7))):0,G=ee<.18?0:ee*.75,N=e[R]-T,z=C+N*G;O[R]=Math.max(-1,Math.min(1,z*m+e[R]*(1-m)))}}else for(let S=0;S<e.length;S++){const B=S<A.length?A[S]:0;O[S]=Math.max(-1,Math.min(1,B*m+e[S]*(1-m)))}return t.onProgress?.(1,"done"),t.onProfile?.({...Pe,...p?{transforms:p.transforms,radixTables:p.stages.size,directSamples:w===e,chunks:j}:{}}),O}return{parseReuseWeightsBin:Y,initGpuRuntime:ft,dispose(){Me?.destroy(),Me=null,je=null,Ee=null,re.clear()},magPhaseStft:ue,magPhaseIstft:se,forwardSeMambaChunk:Ne,forwardSeMambaChunkGpu:Ve,enhanceAudioPcm:mt}})();function Wt(J){const fe=new DataView(J),K=Number(fe.getBigUint64(0,!0)),L=8+K;if(L>J.byteLength||L%4)throw new Error("Invalid Safetensors header");const te=JSON.parse(new TextDecoder().decode(new Uint8Array(J,8,K))),D=new Map,$=new Map,P=new Map;for(const[U,Y]of Object.entries(te)){if(U==="__metadata__")continue;const[ce,re]=Y.data_offsets,ae=Y.shape.reduce((V,X)=>V*X,1);if(Y.dtype!=="F32"||ce<0||re-ce!==ae*4||L+re>J.byteLength)throw new Error(`Invalid RE-USE tensor ${U}`);const ie=new Float32Array(J,L+ce,ae);D.set(U,ie),$.set(U,Y.shape),U.endsWith(".A_log")&&P.set(U,Float32Array.from(ie,V=>-Math.exp(V)))}return{tensors:D,shapes:$,mambaNegExpA:P}}var xt=new Set([8e3,16e3,22050,24e3,32e3,44100,48e3]);function It(J,fe=60){if(!(J instanceof Uint8Array)||J.length<44)throw new Error("Expected WAV bytes");const K=new DataView(J.buffer,J.byteOffset,J.byteLength),L=V=>K.getUint32(V,!1);if(L(0)!==1380533830||L(8)!==1463899717)throw new Error("Expected RIFF/WAVE audio");let te,D;const $=K.getUint32(4,!0)+8;if($>J.length)throw new Error("Truncated WAV");for(let V=12;V+8<=$;){const X=L(V),Z=K.getUint32(V+4,!0),Q=V+8;if(Q+Z>$)throw new Error("Truncated WAV chunk");X===1718449184&&Z>=16&&(te={type:K.getUint16(Q,!0),channels:K.getUint16(Q+2,!0),sampleRate:K.getUint32(Q+4,!0),align:K.getUint16(Q+12,!0),bits:K.getUint16(Q+14,!0)},te.type===65534&&Z>=40&&(te.type=K.getUint16(Q+24,!0))),X===1684108385&&(D={start:Q,size:Z}),V=Q+Z+Z%2}if(!te||!D)throw new Error("Missing WAV format or data");const{type:P,channels:U,sampleRate:Y,align:ce,bits:re}=te;if(!xt.has(Y)||![1,2].includes(U)||!(P===3&&re===32||P===1&&[16,24,32].includes(re))||ce!==U*re/8||!D.size||D.size%ce)throw new Error("Unsupported WAV format");const ae=D.size/ce;if(ae>Y*fe)throw new Error("Audio exceeds the maximum duration");const ie=new Float32Array(ae);for(let V=0;V<ae;V++)for(let X=0;X<U;X++){const Z=D.start+V*ce+X*re/8;let Q;if(P===3?Q=K.getFloat32(Z,!0):re===16?Q=K.getInt16(Z,!0)/32768:re===24?Q=(K.getUint16(Z,!0)|K.getInt8(Z+2)<<16)/8388608:Q=K.getInt32(Z,!0)/2147483648,!Number.isFinite(Q)||Math.abs(Q)>1)throw new Error("Expected normalized finite WAV samples");ie[V]+=Q/U}return{mono:ie,sampleRate:Y}}function Pt(J,fe){const K=new Uint8Array(44+J.length*4),L=new DataView(K.buffer);L.setUint32(0,1380533830),L.setUint32(4,K.length-8,!0),L.setUint32(8,1463899717),L.setUint32(12,1718449184),L.setUint32(16,16,!0),L.setUint16(20,3,!0),L.setUint16(22,1,!0),L.setUint32(24,fe,!0),L.setUint32(28,fe*4,!0),L.setUint16(32,4,!0),L.setUint16(34,32,!0),L.setUint32(36,1684108385),L.setUint32(40,J.length*4,!0);for(let te=0;te<J.length;te++)L.setFloat32(44+te*4,J[te],!0);return K}function Ut(J,{chunkSeconds:fe=2,modelRate:K=48e3}={}){let L,te;async function D(){L?.dispose(),L=void 0,te=void 0}return{async init($,P){await D();try{const U=await J($,P);if(L=At(),te=Wt(U),!await L.initGpuRuntime(te))throw new Error("RE-USE requires strict WebGPU")}catch(U){throw await D(),U}},async generate($,P=!1){if(!te)throw new Error("Call init before generate");const{mono:U,sampleRate:Y}=It($.audio),ce=Math.ceil(Y*.12);let re=U,ae={};if(U.some(ie=>ie!==0)){const ie=U.length<ce?new Float32Array(ce):U;if(ie!==U&&ie.set(U),re=(await L.enhanceAudioPcm(ie,te,{sampleRate:Y,targetModelSr:K,accelerated:P,chunkSeconds:fe,overlapPortion:.5,onProfile(X){ae=X}})).subarray(0,U.length),re.length!==U.length||re.some(X=>!Number.isFinite(X)))throw new Error("Invalid RE-USE waveform")}return{result:{audio:Pt(re,Y),sampleRate:Y,channels:1,samples:re.length,duration:re.length/Y,mediaType:"audio/wav"},profile:ae}},clearMemory:D}}function Et(J){const{model:fe,runtime:K,artifacts:L}=J,te=L.files[0],D=new URL(te.path,L.baseUrl).href;let $=!1;const P=(V,X,Z,Q)=>Ue(self).postMessage({requestId:V,type:X,data:Z},Q??[]),U={supportedModes:["webai"],supportedPrecisions:Object.keys(K.precisions),supportedPrecisionsDevicesMap:K.precisions,doesSupportStreamGeneration:!1,workerVersion:"v4",transformersJsVersion:null,externalInterrupt:!0,cacheModelId:new URL(L.baseUrl).pathname.split("/").filter(Boolean).slice(0,2).join("/")};async function Y(V,X){const Z=await caches.open("transformers-cache"),Q=await Z.match(D),ue=Q??await fetch(D);if(!ue.ok)throw new Error(`RE-USE artifact download failed (${ue.status})`);const se=await ue.arrayBuffer(),de=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",se)),oe=>oe.toString(16).padStart(2,"0")).join("");if(se.byteLength!==te.bytes||de!==te.sha256)throw Q&&await Z.delete(D),new Error("RE-USE artifact integrity check failed");return Q||await Z.put(D,new Response(se)),X({status:"progress",file:te.path,loaded:se.byteLength,total:te.bytes,progress:100}),se}const ce=Ut(Y);function re(V){return V==null||typeof V=="object"&&!Array.isArray(V)&&Object.keys(V).length===0}function ae(V){const X=V?.precision??"fp32",Z=V?.device??"webgpu";if(X!=="fp32"||Z!=="webgpu")throw new Error(`Unsupported RE-USE configuration ${X}/${Z}`);if(!re(V?.modelConfig))throw new Error("RE-USE has no model configuration fields");return X}async function ie(V){if(!re(V?.modelConfig)||!re(V?.generateConfig))throw new Error("RE-USE has no generation configuration fields");const X=V?.userInput?.audio;if(X instanceof Uint8Array)return X;if(typeof X=="string"&&X.startsWith("blob:")){const Z=await fetch(X);if(!Z.ok)throw new Error("Could not read WAV audio");return new Uint8Array(await Z.arrayBuffer())}throw new Error("Supply WAV audio as Uint8Array or a local blob URL")}Ue(self).addEventListener("message",async({data:V={}})=>{const{requestId:X,type:Z,data:Q}=V;try{if(Z==="checkModelSupports"){if(!re(Q?.workerConfig))throw new Error("RE-USE has no worker configuration fields");P(X,Z,{...U,manifest:J});return}if($)throw new Error("Worker is busy");$=!0;try{const ue=se=>P(X,"downloadProgress",se);switch(Z){case"download":await Y(ae(Q),ue);break;case"init":await ce.init(ae(Q),ue);break;case"generate":{const se=Ue(self).accelerated,{result:de,profile:oe}=await ce.generate({audio:await ie(Q)},se),ye={status:"success",result:de};se&&(ye.runtime={device:"webgpu",precision:"fp32",fallback:!1,neuralExecution:Object.hasOwn(oe,"4 Mamba x30 (GPU)"),transforms:oe.transforms??0,radixTables:oe.radixTables??0,directSamples:oe.directSamples??!1,chunks:oe.chunks??0}),P(X,"generated",ye,[de.audio.buffer]);return}case"clearMemory":await ce.clearMemory();break;default:throw new Error(`Unsupported operation: ${Z}`)}P(X,Z,{status:"success"})}finally{$=!1}}catch(ue){P(X,"error",{message:String(ue.message??ue),context:Z})}}),Ue(self).postMessage({type:"worker initialized",data:{success:!0,workerVersion:"v4",modelId:fe.id}})}export{Et as install};
