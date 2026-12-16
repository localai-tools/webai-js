function L(T){const e=new OffscreenCanvas(1,1).getContext("webgl2");if(!e?.getExtension("EXT_color_buffer_float"))throw Error("Float render targets required");try{let p=function(n,r){const o=e.createShader(n);if(e.shaderSource(o,c+r),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(o));return o};e.pixelStorei(e.UNPACK_ALIGNMENT,1);const c=`#version 300 es
precision highp float;
precision highp sampler2D;
`,x=p(e.VERTEX_SHADER,`void main() {
      vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      gl_Position = vec4(2.0 * p - 1.0, 0.0, 1.0);
    }`),m=T.map(n=>{const r=e.createProgram(),o=n.binds.map(t=>`
        uniform sampler2D ${t}_raw;
        uniform vec2 ${t}_size;
        #define ${t}_pos (gl_FragCoord.xy / outputSize)
        #define ${t}_pt (1.0 / ${t}_size)
        #define ${t}_tex(p) texture(${t}_raw, p)
        #define ${t}_texOff(p) ${t}_tex(${t}_pos + (p) * ${t}_pt)
      `).join(`
`),s=p(e.FRAGMENT_SHADER,`uniform vec2 outputSize;
out vec4 outputColor;
`+o+n.code+`
void main() { outputColor = hook(); }`);if(e.attachShader(r,x),e.attachShader(r,s),e.linkProgram(r),e.deleteShader(s),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r));return{pass:n,program:r}});e.deleteShader(x);const A=e.createFramebuffer();return{render({planes:n,width:r,height:o}){if(e.isContextLost())throw Error("ArtCNN WebGL context lost");const s=new Map;function t(i,_,E,f){const a=e.createTexture();e.bindTexture(e.TEXTURE_2D,a);for(const u of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,u,e.NEAREST);for(const u of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,u,e.CLAMP_TO_EDGE);return e.texImage2D(e.TEXTURE_2D,0,f?e.R8:e.RGBA32F,_,E,0,f?e.RED:e.RGBA,f?e.UNSIGNED_BYTE:e.FLOAT,f??null),s.set(i,{id:a,w:_,h:E}),a}try{t("LUMA",r,o,new Uint8Array(n.slice(0,r*o))),e.bindFramebuffer(e.FRAMEBUFFER,A);for(const[E,{pass:f,program:a}]of m.entries()){const u=E===T.length-1?2:1,R=r*u,l=o*u;e.useProgram(a);const U=t(f.output,R,l);if(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,U,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Incomplete framebuffer");e.uniform2f(e.getUniformLocation(a,"outputSize"),R,l),f.binds.forEach((d,S)=>{const g=s.get(d);e.activeTexture(e.TEXTURE0+S),e.bindTexture(e.TEXTURE_2D,g.id),e.uniform1i(e.getUniformLocation(a,d+"_raw"),S),e.uniform2f(e.getUniformLocation(a,d+"_size"),g.w,g.h)}),e.viewport(0,0,R,l),e.drawArrays(e.TRIANGLES,0,3);const F=e.getError();if(F!==e.NO_ERROR)throw Error("Draw pass "+E+": "+F)}const i=new Float32Array(16*r*o);if(e.readPixels(0,0,2*r,2*o,e.RGBA,e.FLOAT,i),e.getError()!==e.NO_ERROR)throw Error("Float readback failed");const _=[];for(let E=0;E<i.length;E+=4)_.push(i[E]);return{luma:_,renderer:e.getParameter(e.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL??e.RENDERER)}}finally{e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,null,0);for(const{id:i}of s.values())e.deleteTexture(i)}},dispose(){e.deleteFramebuffer(A);for(const{program:n}of m)e.deleteProgram(n);e.getExtension("WEBGL_lose_context")?.loseContext()}}}catch(c){throw e.getExtension("WEBGL_lose_context")?.loseContext(),c}}async function D({passes:T,...e}){const c=L(T);try{return c.render(e)}finally{c.dispose()}}export{L as createBASE,D as renderBASE};
