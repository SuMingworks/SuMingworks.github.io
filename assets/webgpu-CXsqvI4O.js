import{Ct as e,Q as t,Tr as n,a as r,co as i,dr as a,fr as o,gn as s,i as c,in as l,lo as u,mn as d,n as f,o as p,r as m,s as h,si as g,t as _,z as v}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{a as y,f as b,m as x,t as S}from"./three.webgpu-CxccEJTu.js";import{C,E as w,G as T,H as E,J as D,K as O,N as ee,Q as k,T as A,V as te,Y as j,_ as ne,a as re,d as ie,et as M,f as N,l as P,nt as F,p as ae,t as I,tt as L,u as oe}from"./three.tsl-BULZNHh7.js";var se={performance:{simResolution:128,dyeResolution:256,pressureIterations:6},balanced:{simResolution:256,dyeResolution:512,pressureIterations:12},quality:{simResolution:384,dyeResolution:1024,pressureIterations:20}},R=8,z=8,ce=16,le=64,B=`rgba16float`,V=`
struct Params {
  a: vec4<f32>,
  b: vec4<f32>,
  c: vec4<f32>,
  d: vec4<f32>,
};

@group(0) @binding(0) var<uniform> params: Params;

fn simWidth() -> u32 {
  return u32(params.a.x);
}

fn simHeight() -> u32 {
  return u32(params.a.y);
}

fn texelSize() -> vec2<f32> {
  return params.a.zw;
}

fn inBounds(coord: vec2<u32>) -> bool {
  return coord.x < simWidth() && coord.y < simHeight();
}

fn loadClamped(tex: texture_2d<f32>, x: i32, y: i32) -> vec4<f32> {
  let w = i32(simWidth());
  let h = i32(simHeight());
  let cx = clamp(x, 0, w - 1);
  let cy = clamp(y, 0, h - 1);
  return textureLoad(tex, vec2<i32>(cx, cy), 0);
}

fn normalizedUvYUp(coord: vec2<u32>) -> vec2<f32> {
  let size = vec2<f32>(f32(simWidth()), f32(simHeight()));
  let topDown = (vec2<f32>(coord) + vec2<f32>(0.5)) / size;
  return vec2<f32>(topDown.x, 1.0 - topDown.y);
}

fn sampleYUp(tex: texture_2d<f32>, texSampler: sampler, uvYUp: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(tex, texSampler, vec2<f32>(uvYUp.x, 1.0 - uvYUp.y), 0.0);
}
`,ue={fill:`
${V}
@group(0) @binding(1) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  textureStore(targetTex, coord, params.b);
}
`,decay:`
${V}
@group(0) @binding(1) var sourceTex: texture_2d<f32>;
@group(0) @binding(2) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let value = loadClamped(sourceTex, i32(coord.x), i32(coord.y)) * params.b.x;
  textureStore(targetTex, coord, value);
}
`,splat:`
${V}
@group(0) @binding(1) var sourceTex: texture_2d<f32>;
@group(0) @binding(2) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let vUv = normalizedUvYUp(coord);
  let center = params.c.xy;
  let halfSize = max(params.c.z, 0.000001);
  let aspect = params.c.w;
  let local = vec2<f32>(
    (vUv.x - center.x) * 2.0 * aspect / halfSize,
    (vUv.y - center.y) * 2.0 / halfSize
  );
  let amount = pow(clamp(1.0 - length(local), 0.0, 1.0), 2.0);
  let previous = loadClamped(sourceTex, i32(coord.x), i32(coord.y));
  let splatValue = vec4<f32>(params.b.xyz * amount, amount);

  textureStore(targetTex, coord, previous + splatValue);
}
`,curl:`
${V}
@group(0) @binding(1) var velocityTex: texture_2d<f32>;
@group(0) @binding(2) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let x = i32(coord.x);
  let y = i32(coord.y);
  let L = loadClamped(velocityTex, x - 1, y).y;
  let R = loadClamped(velocityTex, x + 1, y).y;
  let T = loadClamped(velocityTex, x, y - 1).x;
  let B = loadClamped(velocityTex, x, y + 1).x;
  let vorticity = (R - L - T + B) * 0.5;

  textureStore(targetTex, coord, vec4<f32>(vorticity, 0.0, 0.0, 1.0));
}
`,vorticity:`
${V}
@group(0) @binding(1) var velocityTex: texture_2d<f32>;
@group(0) @binding(2) var curlTex: texture_2d<f32>;
@group(0) @binding(3) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let x = i32(coord.x);
  let y = i32(coord.y);
  let L = loadClamped(curlTex, x - 1, y).x;
  let R = loadClamped(curlTex, x + 1, y).x;
  let T = loadClamped(curlTex, x, y - 1).x;
  let B = loadClamped(curlTex, x, y + 1).x;
  let C = loadClamped(curlTex, x, y).x;
  let forceRaw = vec2<f32>(abs(T) - abs(B), abs(R) - abs(L)) * 0.5;
  let forceN = forceRaw / (length(forceRaw) + 0.0001);
  let force = forceN * params.c.x * C;
  let velocity = loadClamped(velocityTex, x, y).xy;
  let outVelocity = velocity + vec2<f32>(force.x, -force.y) * params.c.y;

  textureStore(targetTex, coord, vec4<f32>(outVelocity, 0.0, 1.0));
}
`,divergence:`
${V}
@group(0) @binding(1) var velocityTex: texture_2d<f32>;
@group(0) @binding(2) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let x = i32(coord.x);
  let y = i32(coord.y);
  let C = loadClamped(velocityTex, x, y).xy;
  var L = loadClamped(velocityTex, x - 1, y).x;
  var R = loadClamped(velocityTex, x + 1, y).x;
  var T = loadClamped(velocityTex, x, y - 1).y;
  var B = loadClamped(velocityTex, x, y + 1).y;

  if (params.c.x > 0.5) {
    if (coord.x == 0u) {
      L = -C.x;
    }
    if (coord.x == simWidth() - 1u) {
      R = -C.x;
    }
    if (coord.y == 0u) {
      T = -C.y;
    }
    if (coord.y == simHeight() - 1u) {
      B = -C.y;
    }
  }

  let div = (R - L + T - B) * 0.5;
  textureStore(targetTex, coord, vec4<f32>(div, 0.0, 0.0, 1.0));
}
`,pressure:`
${V}
@group(0) @binding(1) var pressureTex: texture_2d<f32>;
@group(0) @binding(2) var divergenceTex: texture_2d<f32>;
@group(0) @binding(3) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let x = i32(coord.x);
  let y = i32(coord.y);
  let L = loadClamped(pressureTex, x - 1, y).x;
  let R = loadClamped(pressureTex, x + 1, y).x;
  let T = loadClamped(pressureTex, x, y - 1).x;
  let B = loadClamped(pressureTex, x, y + 1).x;
  let div = loadClamped(divergenceTex, x, y).x;
  let value = (L + R + B + T - div) * 0.25;

  textureStore(targetTex, coord, vec4<f32>(value, 0.0, 0.0, 1.0));
}
`,gradientSubtract:`
${V}
@group(0) @binding(1) var pressureTex: texture_2d<f32>;
@group(0) @binding(2) var velocityTex: texture_2d<f32>;
@group(0) @binding(3) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let x = i32(coord.x);
  let y = i32(coord.y);
  let L = loadClamped(pressureTex, x - 1, y).x;
  let R = loadClamped(pressureTex, x + 1, y).x;
  let T = loadClamped(pressureTex, x, y - 1).x;
  let B = loadClamped(pressureTex, x, y + 1).x;
  let velocity = loadClamped(velocityTex, x, y).xy;
  let projected = velocity - vec2<f32>(R - L, T - B);

  textureStore(targetTex, coord, vec4<f32>(projected, 0.0, 1.0));
}
`,advect:`
${V}
@group(0) @binding(1) var velocityTex: texture_2d<f32>;
@group(0) @binding(2) var sourceTex: texture_2d<f32>;
@group(0) @binding(3) var linearSampler: sampler;
@group(0) @binding(4) var targetTex: texture_storage_2d<${B}, write>;

@compute @workgroup_size(${R}, ${z}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let vUv = normalizedUvYUp(coord);
  let dt = params.c.x;
  let dissipation = params.c.y;
  let useBFECC = select(0.0, 1.0, params.c.z >= 0.5);
  let velocity = sampleYUp(velocityTex, linearSampler, vUv).xy;
  let coordPlain = vUv - velocity * dt * texelSize();
  let samplePlain = sampleYUp(sourceTex, linearSampler, coordPlain);

  let spotOld = vUv - velocity * dt * texelSize();
  let velBack = sampleYUp(velocityTex, linearSampler, spotOld).xy;
  let spotForward = spotOld + velBack * dt * texelSize();
  let error = spotForward - vUv;
  let spotMid = vUv - error * 0.5;
  let velMid = sampleYUp(velocityTex, linearSampler, spotMid).xy;
  let coordBFECC = spotMid - velMid * dt * texelSize();
  let sampleBFECC = sampleYUp(sourceTex, linearSampler, coordBFECC);
  let result = (samplePlain * (1.0 - useBFECC) + sampleBFECC * useBFECC) * dissipation;

  textureStore(targetTex, coord, vec4<f32>(result.rgb, 1.0));
}
`};function H(e,t,n,r){let i=new b(e,t);return i.name=r,i.format=g,i.type=l,i.generateMipmaps=!1,i.mipmapsAutoUpdate=!1,n||(i.minFilter=1003,i.magFilter=1003),i}function U(e,t,n,r){return{read:H(e,t,n,`${r}.read`),write:H(e,t,n,`${r}.write`)}}function W(e,t,n){e.dispose(),e.setSize(t,n,1)}function de(e,t,n){W(e.read,t,n),W(e.write,t,n)}function G(e){let t=e.read;e.read=e.write,e.write=t}function fe(e){e.read.dispose(),e.write.dispose()}function K(e,t){let n=new Float32Array(ce);return n[0]=e,n[1]=t,n[2]=1/e,n[3]=1/t,n}var pe=class{simResolution;dyeResolution;runtimeConfig;densityNode;dyeNode;velocityNode;pressureNode;divergenceNode;curlNode;renderer;backend;device;velocity;density;dye;pressure;divergence;curl;pipelines;linearSampler;uniformBuffers=[];textureViews=new Map;bindGroups=new Map;splats=[];frameUniformIndex=0;targetsNeedClear=!0;viewportWidth=1;viewportHeight=1;simWidth;simHeight;dyeWidth;dyeHeight;disposed=!1;constructor(e,t={}){this.renderer=e,_(t,Object.keys(se)),this.backend=this.getWebGPUBackend(e),this.device=this.backend.device;let n=se[t.profile??`balanced`];this.simResolution=t.simResolution??n.simResolution,this.dyeResolution=t.dyeResolution??n.dyeResolution,this.runtimeConfig=r(n.pressureIterations,t),this.simWidth=this.simResolution,this.simHeight=this.simResolution,this.dyeWidth=this.dyeResolution,this.dyeHeight=this.dyeResolution,this.velocity=U(this.simWidth,this.simHeight,!0,`fluid.wgsl.velocity`),this.density=U(this.dyeWidth,this.dyeHeight,!0,`fluid.wgsl.density`),this.dye=U(this.dyeWidth,this.dyeHeight,!0,`fluid.wgsl.dye`),this.pressure=U(this.simWidth,this.simHeight,!1,`fluid.wgsl.pressure`),this.divergence=H(this.simWidth,this.simHeight,!1,`fluid.wgsl.divergence`),this.curl=H(this.simWidth,this.simHeight,!1,`fluid.wgsl.curl`),this.initGpuTextures(),this.densityNode=T(this.density.read),this.dyeNode=T(this.dye.read),this.velocityNode=T(this.velocity.read),this.pressureNode=T(this.pressure.read),this.divergenceNode=T(this.divergence),this.curlNode=T(this.curl),this.linearSampler=this.device.createSampler({label:`fluid.wgsl.linearSampler`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.pipelines=this.createPipelines()}get velocityTexture(){return this.velocity.read}get pressureIterations(){return this.runtimeConfig.pressureIterations}get densityDissipation(){return this.runtimeConfig.densityDissipation}get velocityDissipation(){return this.runtimeConfig.velocityDissipation}get pressureDissipation(){return this.runtimeConfig.pressureDissipation}get dyeDissipation(){return this.runtimeConfig.dyeDissipation}get curlStrength(){return this.runtimeConfig.curlStrength}get splatRadius(){return this.runtimeConfig.splatRadius}get splatForce(){return this.runtimeConfig.splatForce}get baseDelta(){return this.runtimeConfig.baseDelta}get enableVorticity(){return this.runtimeConfig.enableVorticity}get bfecc(){return this.runtimeConfig.bfecc}get reflectWalls(){return this.runtimeConfig.reflectWalls}get enableDye(){return this.runtimeConfig.enableDye}getConfig(){return{...this.runtimeConfig}}configure(e){this.assertActive(),this.runtimeConfig=p(this.runtimeConfig,e)}get velocityProjectedTexture(){return this.velocity.write}get densityTexture(){return this.density.read}get dyeTexture(){return this.dye.read}resize(e,t){this.assertActive(),f(e,t),this.viewportWidth=Math.max(1,e),this.viewportHeight=Math.max(1,t);let n=m(this.simResolution,this.viewportWidth,this.viewportHeight),r=m(this.dyeResolution,this.viewportWidth,this.viewportHeight),{width:i,height:a}=n,{width:o,height:s}=r,c=!1;(i!==this.simWidth||a!==this.simHeight)&&(this.simWidth=i,this.simHeight=a,de(this.velocity,i,a),de(this.pressure,i,a),W(this.divergence,i,a),W(this.curl,i,a),this.targetsNeedClear=!0,c=!0),(o!==this.dyeWidth||s!==this.dyeHeight)&&(this.dyeWidth=o,this.dyeHeight=s,de(this.density,o,s),de(this.dye,o,s),this.targetsNeedClear=!0,c=!0),c&&(this.initGpuTextures(),this.textureViews.clear(),this.bindGroups.clear())}addSplat(e,t,n,r,i={}){this.assertActive(),h(e,t,n,r),this.splats.push({x:Math.min(1,Math.max(0,e)),y:Math.min(1,Math.max(0,t)),dx:n,dy:r,radius:i.radius??this.splatRadius,color:i.color,dyeColor:i.dyeColor})}step(e){this.assertActive(),c(e);let t=Math.min(Math.max(e,1e-6),1/60),n=this.baseDelta>0?t/this.baseDelta:1,r=this.device.createCommandEncoder({label:`fluid.wgsl.step`});this.frameUniformIndex=0,this.targetsNeedClear&&=(this.clearTargets(r),!1);for(let e=0;e<this.splats.length;e+=1)this.applySplat(r,this.splats[e]);if(this.splats.length=0,this.enableVorticity&&this.dispatch(r,`curl`,this.simWidth,this.simHeight,[{binding:1,texture:this.velocity.read},{binding:2,texture:this.curl}]),this.enableVorticity){let e=K(this.simWidth,this.simHeight);e[8]=this.curlStrength,e[9]=t,this.dispatch(r,`vorticity`,this.simWidth,this.simHeight,[{binding:1,texture:this.velocity.read},{binding:2,texture:this.curl},{binding:3,texture:this.velocity.write}],e),G(this.velocity)}let i=K(this.simWidth,this.simHeight);i[8]=+!!this.reflectWalls,this.dispatch(r,`divergence`,this.simWidth,this.simHeight,[{binding:1,texture:this.velocity.read},{binding:2,texture:this.divergence}],i);let a=K(this.simWidth,this.simHeight);a[4]=this.pressureDissipation**+n,this.dispatch(r,`decay`,this.simWidth,this.simHeight,[{binding:1,texture:this.pressure.read},{binding:2,texture:this.pressure.write}],a),G(this.pressure);for(let e=0;e<this.pressureIterations;e+=1)this.dispatch(r,`pressure`,this.simWidth,this.simHeight,[{binding:1,texture:this.pressure.read},{binding:2,texture:this.divergence},{binding:3,texture:this.pressure.write}]),G(this.pressure);this.dispatch(r,`gradientSubtract`,this.simWidth,this.simHeight,[{binding:1,texture:this.pressure.read},{binding:2,texture:this.velocity.read},{binding:3,texture:this.velocity.write}]),G(this.velocity);let o=+!!this.bfecc;this.advectTexture(r,this.velocity,this.simWidth,this.simHeight,this.velocityDissipation**+n,t,o),this.advectTexture(r,this.density,this.dyeWidth,this.dyeHeight,this.densityDissipation**+n,t,o),this.enableDye&&this.advectTexture(r,this.dye,this.dyeWidth,this.dyeHeight,this.dyeDissipation**+n,t,o),this.device.queue.submit([r.finish()]),this.refreshPublicNodes()}dispose(){if(!this.disposed){this.disposed=!0,fe(this.velocity),fe(this.density),fe(this.dye),fe(this.pressure),this.divergence.dispose(),this.curl.dispose();for(let e of this.uniformBuffers)e.destroy();this.uniformBuffers.length=0,this.textureViews.clear(),this.bindGroups.clear()}}assertActive(){if(this.disposed)throw Error(`WebGPUFluidSolver has been disposed.`)}getWebGPUBackend(e){let t=e.backend;if(!t?.isWebGPUBackend||!t.device)throw Error(`WebGPUFluidSolver requires WebGPURenderer with the WebGPU backend.`);return t}createPipelines(){return Object.entries(ue).reduce((e,[t,n])=>{let r=this.device.createShaderModule({label:`fluid.wgsl.${t}.module`,code:n});return e[t]=this.device.createComputePipeline({label:`fluid.wgsl.${t}.pipeline`,layout:`auto`,compute:{module:r,entryPoint:`main`}}),e},{})}initGpuTextures(){for(let e of this.allTextures())this.renderer.initTexture(e)}allTextures(){return[this.velocity.read,this.velocity.write,this.density.read,this.density.write,this.dye.read,this.dye.write,this.pressure.read,this.pressure.write,this.divergence,this.curl]}getGpuTexture(e){let t=this.backend.get(e).texture;if(!t)throw Error(`Missing GPUTexture for ${e.name||`StorageTexture`}.`);return t}getTextureView(e){let t=this.textureViews.get(e.id);return t||(t=this.getGpuTexture(e).createView(),this.textureViews.set(e.id,t)),t}writeUniform(e){let t=this.frameUniformIndex;this.frameUniformIndex+=1;let n=this.uniformBuffers[t];return n||(n=this.device.createBuffer({label:`fluid.wgsl.uniform.${t}`,size:le,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.uniformBuffers[t]=n),this.device.queue.writeBuffer(n,0,e.buffer,e.byteOffset,e.byteLength),{index:t,buffer:n}}getBindGroup(e,t,n,r){let i=[e,t,...r.map(e=>`texture`in e?`${e.binding}:texture:${e.texture.id}`:`${e.binding}:sampler:${e.sampler}`)].join(`|`),a=this.bindGroups.get(i);if(!a){let t=[{binding:0,resource:{buffer:n}}];for(let e of r)t.push(`texture`in e?{binding:e.binding,resource:this.getTextureView(e.texture)}:{binding:e.binding,resource:this.linearSampler});a=this.device.createBindGroup({label:`fluid.wgsl.${e}.bindGroup`,layout:this.pipelines[e].getBindGroupLayout(0),entries:t}),this.bindGroups.set(i,a)}return a}dispatch(e,t,n,r,i,a=K(n,r)){let o=this.writeUniform(a),s=e.beginComputePass({label:`fluid.wgsl.${t}`});s.setPipeline(this.pipelines[t]),s.setBindGroup(0,this.getBindGroup(t,o.index,o.buffer,i)),s.dispatchWorkgroups(Math.ceil(n/R),Math.ceil(r/z),1),s.end()}clearTargets(e){this.clearTexture(e,this.velocity.read,this.simWidth,this.simHeight),this.clearTexture(e,this.velocity.write,this.simWidth,this.simHeight),this.clearTexture(e,this.pressure.read,this.simWidth,this.simHeight),this.clearTexture(e,this.pressure.write,this.simWidth,this.simHeight),this.clearTexture(e,this.divergence,this.simWidth,this.simHeight),this.clearTexture(e,this.curl,this.simWidth,this.simHeight),this.clearTexture(e,this.density.read,this.dyeWidth,this.dyeHeight),this.clearTexture(e,this.density.write,this.dyeWidth,this.dyeHeight),this.clearTexture(e,this.dye.read,this.dyeWidth,this.dyeHeight),this.clearTexture(e,this.dye.write,this.dyeWidth,this.dyeHeight)}clearTexture(e,t,n,r){this.dispatch(e,`fill`,n,r,[{binding:1,texture:t}])}applySplat(e,t){let n=t.color??[t.dx,t.dy,1];this.applySplatToDouble(e,this.velocity,this.simWidth,this.simHeight,t,n),this.applySplatToDouble(e,this.density,this.dyeWidth,this.dyeHeight,t,n),this.enableDye&&t.dyeColor&&this.applySplatToDouble(e,this.dye,this.dyeWidth,this.dyeHeight,t,t.dyeColor)}applySplatToDouble(e,t,n,r,i,a){let o=K(n,r);o[4]=a[0],o[5]=a[1],o[6]=a[2],o[7]=1,o[8]=i.x,o[9]=i.y,o[10]=Math.max(1e-6,3*Math.sqrt(i.radius)),o[11]=this.viewportWidth/this.viewportHeight,this.dispatch(e,`splat`,n,r,[{binding:1,texture:t.read},{binding:2,texture:t.write}],o),G(t)}advectTexture(e,t,n,r,i,a,o){let s=K(n,r);s[8]=a,s[9]=i,s[10]=o,this.dispatch(e,`advect`,n,r,[{binding:1,texture:this.velocity.read},{binding:2,texture:t.read},{binding:3,sampler:`linear`},{binding:4,texture:t.write}],s),G(t)}refreshPublicNodes(){this.densityNode.value=this.density.read,this.dyeNode.value=this.dye.read,this.velocityNode.value=this.velocity.read,this.pressureNode.value=this.pressure.read,this.divergenceNode.value=this.divergence,this.curlNode.value=this.curl}},me=e=>e;function he(e,t){e.outputNode=t}function ge(e,t){e.positionNode=t}var q=8,_e=8,ve=80,ye=320,J=`rgba16float`,be=10,xe=.006,Se=.5,Ce=.012,we=-.12,Te=.14,Ee=.68,De=.28,Oe=.34,ke=.18,Ae=1.35,je=.04,Me=`
struct Params {
  a: vec4<f32>,
  b: vec4<f32>,
  c: vec4<f32>,
  d: vec4<f32>,
  e: vec4<f32>,
  cameraRight: vec4<f32>,
  cameraUp: vec4<f32>,
  view: mat4x4<f32>,
  projection: mat4x4<f32>,
  modelRotation: mat4x4<f32>,
  f: vec4<f32>,
};

@group(0) @binding(0) var<uniform> params: Params;

fn texSize() -> u32 {
  return u32(params.a.x);
}

fn inBounds(coord: vec2<u32>) -> bool {
  let size = texSize();
  return coord.x < size && coord.y < size;
}

fn loadTex(tex: texture_2d<f32>, coord: vec2<u32>) -> vec4<f32> {
  return textureLoad(tex, vec2<i32>(i32(coord.x), i32(coord.y)), 0);
}

fn hash11(n: f32) -> f32 {
  return fract(sin(n) * 43758.5453123);
}

fn invRotation3() -> mat3x3<f32> {
  let a = params.modelRotation[0].xyz;
  let b = params.modelRotation[1].xyz;
  let c = params.modelRotation[2].xyz;
  let bc = cross(b, c);
  let ca = cross(c, a);
  let ab = cross(a, b);
  let det = dot(a, bc);
  let safeDet = select(det, select(-0.00001, 0.00001, det >= 0.0), abs(det) < 0.00001);

  return mat3x3<f32>(
    vec3<f32>(bc.x, ca.x, ab.x) / safeDet,
    vec3<f32>(bc.y, ca.y, ab.y) / safeDet,
    vec3<f32>(bc.z, ca.z, ab.z) / safeDet
  );
}
`,Y={initPosition:`
${Me}
@group(0) @binding(1) var positionRead: texture_storage_2d<${J}, write>;
@group(0) @binding(2) var positionWrite: texture_storage_2d<${J}, write>;
@group(0) @binding(3) var destinationTex: texture_storage_2d<${J}, write>;

@compute @workgroup_size(${q}, ${_e}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let size = texSize();
  let idx = coord.y * size + coord.x;
  let count = size * size;
  let fidx = f32(idx);
  let fcount = f32(count);
  let golden = 2.399963229728653;

  var pos = vec3<f32>(0.0, 0.0, 0.0);
  var stiffness = 1.15;

  if (params.a.z < 0.5) {
    let angle = fidx * golden;
    let r01 = sqrt((fidx + 0.5) / fcount);
    let radius = r01 * 2.0;
    pos = vec3<f32>(cos(angle) * radius, sin(angle) * radius, 0.0);
    stiffness = 1.15;
  } else {
    let yNorm = 1.0 - 2.0 * ((fidx + 0.5) / fcount);
    let ring = sqrt(max(0.0, 1.0 - yNorm * yNorm));
    let theta = fidx * golden;
    pos = vec3<f32>(cos(theta) * ring * 2.0, yNorm * 2.0, sin(theta) * ring * 2.0);
    stiffness = 0.82;
  }

  let position = vec4<f32>(pos, 1.0);
  let destination = vec4<f32>(pos, stiffness);

  textureStore(positionRead, coord, position);
  textureStore(positionWrite, coord, position);
  textureStore(destinationTex, coord, destination);
}
`,initVelocity:`
${Me}
@group(0) @binding(1) var velocityRead: texture_storage_2d<${J}, write>;
@group(0) @binding(2) var velocityWrite: texture_storage_2d<${J}, write>;
@group(0) @binding(3) var attributeTex: texture_storage_2d<${J}, write>;

@compute @workgroup_size(${q}, ${_e}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let size = texSize();
  let idx = coord.y * size + coord.x;
  let fidx = f32(idx);
  let seed = fract(fidx * 0.61803398875);

  var vmax = 3.2;
  var particleScale = 0.8 + hash11(fidx * 12.9898 + 78.233) * 0.5;
  if (params.a.z >= 0.5) {
    vmax = 2.6;
    particleScale = 0.75 + hash11(fidx * 12.9898 + 78.233) * 0.6;
  }

  let velocity = vec4<f32>(0.0, 0.0, 0.0, 0.0);
  let attr = vec4<f32>(particleScale, vmax, 0.0, seed);

  textureStore(velocityRead, coord, velocity);
  textureStore(velocityWrite, coord, velocity);
  textureStore(attributeTex, coord, attr);
}
`,velocity:`
${Me}
@group(0) @binding(1) var positionTex: texture_2d<f32>;
@group(0) @binding(2) var velocityTex: texture_2d<f32>;
@group(0) @binding(3) var destinationTex: texture_2d<f32>;
@group(0) @binding(4) var attributeTex: texture_2d<f32>;
@group(0) @binding(5) var flowTex: texture_2d<f32>;
@group(0) @binding(6) var linearSampler: sampler;
@group(0) @binding(7) var velocityWrite: texture_storage_2d<${J}, write>;

@compute @workgroup_size(${q}, ${_e}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let position = loadTex(positionTex, coord);
  let velocity = loadTex(velocityTex, coord);
  let destination = loadTex(destinationTex, coord);
  let attr = loadTex(attributeTex, coord);

  var pos = position.xyz;
  var vel = velocity.xyz;
  let dest = destination.xyz;
  let stiffness = destination.w;
  let vmax = attr.y * params.c.y;
  let seed = attr.w;
  let dt = params.a.y;
  let planeLock = params.a.w;

  let omega = params.b.x * max(0.0, stiffness);
  let error = dest - pos;
  let aSpring = omega * omega * error;
  let aDamp = -2.0 * params.b.y * omega * vel;

  let speed = length(vel);
  var aDrag = vec3<f32>(0.0);
  if (speed > 0.00001) {
    aDrag = -params.b.z * vel - params.b.w * speed * vel;
  }

  let aCore = aSpring + aDamp + aDrag;
  var aFlow = vec3<f32>(0.0);

  let worldPos = (params.modelRotation * vec4<f32>(pos, 1.0)).xyz;
  let invModelRotation = invRotation3();
  let clip = params.projection * params.view * vec4<f32>(worldPos, 1.0);
  if (clip.w > 0.00001) {
    let ndc = clip.xy / clip.w;
    let flowUv = ndc * 0.5 + vec2<f32>(0.5);
    if (flowUv.x > 0.0 && flowUv.x < 1.0 && flowUv.y > 0.0 && flowUv.y < 1.0) {
      // 相邻文字颗粒若读取同一个平滑流体像素，会像一整块文字被推动。
      // 用稳定的粒子 seed 产生很小的取样偏移，使它们取得局部不同的速度。
      let sampleAngle = hash11(seed * 57.31 + 4.17) * 6.28318530718;
      let sampleRadius = sqrt(hash11(seed * 19.73 + 8.41)) * max(0.0, params.f.x);
      let sampleUv = clamp(
        flowUv + vec2<f32>(cos(sampleAngle), sin(sampleAngle)) * sampleRadius,
        vec2<f32>(0.001),
        vec2<f32>(0.999),
      );
      var flow = textureSampleLevel(flowTex, linearSampler, vec2<f32>(sampleUv.x, 1.0 - sampleUv.y), 0.0).xy;
      let flowMag = length(flow);
      let norm = (flowMag - params.d.x) / max(0.00001, params.d.y);
      var factor = smoothstep(0.0, 1.0, clamp(norm, 0.0, 1.0));
      factor = pow(factor, max(1.0, params.d.z));
      flow *= factor;
      flow *= min(1.0, params.d.y / max(flowMag, 0.00001));

      let flowWorld = flow.x * params.cameraRight.xyz + flow.y * params.cameraUp.xyz;
      let flowLocal = invModelRotation * flowWorld;
      aFlow += flowLocal * params.c.z;

      // 这不是随机动画，而是每颗粒子固定的受力方向；鼠标经过时才出现，
      // 因而会产生“逐颗粒拨开”而不是整块布料被拖动的感觉。
      if (params.f.y > 0.0 && length(flowLocal) > 0.00001) {
        let scatterAngle = hash11(seed * 83.17 + 2.93) * 6.28318530718;
        let scatterPlane = params.cameraRight.xyz * cos(scatterAngle) + params.cameraUp.xyz * sin(scatterAngle);
        let forward = normalize(cross(params.cameraRight.xyz, params.cameraUp.xyz));
        let scatterDepth = (hash11(seed * 41.23 + 6.71) - 0.5) * 1.25;
        let scatterWorld = normalize(scatterPlane + forward * scatterDepth);
        aFlow += (invModelRotation * scatterWorld) * length(flow) * params.f.y;
      }

      if (params.c.w > 0.0 && length(flowLocal) > 0.00001) {
        let forward = normalize(cross(params.cameraRight.xyz, params.cameraUp.xyz));
        let forwardLocal = invModelRotation * forward;
        let flowDir = normalize(flowLocal);
        var sideDir = cross(forwardLocal, flowDir);
        if (length(sideDir) > 0.00001) {
          sideDir = normalize(sideDir);
        }
        let sideSign = select(-1.0, 1.0, hash11(seed * 12.9898) > 0.5);
        let perSeed = mix(
          1.0,
          mix(0.35, 1.0, hash11(seed * 37.719)),
          clamp(params.e.x, 0.0, 1.0)
        );
        aFlow += sideDir * sideSign * perSeed * length(flow) * params.d.w * params.c.w;
        aFlow += forwardLocal * (hash11(seed * 91.17) - 0.5) * length(flow) * 0.18 * params.c.w;
      }

      let forwardW = normalize(cross(params.cameraRight.xyz, params.cameraUp.xyz));
      let signedDepth = dot(worldPos, forwardW);
      let behind = max(0.0, -signedDepth) / max(params.e.y, 0.01);
      aFlow *= exp(-behind * behind);
    }
  }

  var acceleration = aCore + aFlow;
  acceleration.z = mix(acceleration.z, aCore.z, planeLock);

  var aMag = length(acceleration);
  if (aMag > params.c.x) {
    acceleration = acceleration / aMag * params.c.x;
    aMag = params.c.x;
  }

  vel += acceleration * dt;
  vel.z = mix(vel.z, 0.0, planeLock);

  var newSpeed = length(vel);
  if (newSpeed > vmax) {
    vel = vel / newSpeed * vmax;
    newSpeed = vmax;
  }

  let velCore = velocity.xyz + aCore * dt;
  let flowEnergy = length(vel - velCore);
  let desiredEnergy = smoothstep(0.15, 2.8, newSpeed) * 0.35
    + smoothstep(0.05, 1.8, flowEnergy) * 1.35;
  let alpha = 1.0 - pow(0.5, dt / 0.08);
  let energy = mix(velocity.w, desiredEnergy, alpha);

  textureStore(velocityWrite, coord, vec4<f32>(vel, energy));
}
`,position:`
${Me}
@group(0) @binding(1) var positionTex: texture_2d<f32>;
@group(0) @binding(2) var velocityTex: texture_2d<f32>;
@group(0) @binding(3) var destinationTex: texture_2d<f32>;
@group(0) @binding(4) var positionWrite: texture_storage_2d<${J}, write>;

@compute @workgroup_size(${q}, ${_e}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let coord = gid.xy;
  if (!inBounds(coord)) {
    return;
  }

  let position = loadTex(positionTex, coord);
  let velocity = loadTex(velocityTex, coord);
  let destination = loadTex(destinationTex, coord);
  let dt = params.a.y;
  let planeLock = params.a.w;

  var pos = position.xyz + velocity.xyz * dt;
  pos.z = mix(pos.z, destination.z, planeLock);

  textureStore(positionWrite, coord, vec4<f32>(pos, 1.0));
}
`};function Ne(e,t){let r=new b(e,e);return r.name=t,r.format=g,r.type=l,r.generateMipmaps=!1,r.minFilter=n,r.magFilter=n,r.mipmapsAutoUpdate=!1,r}function Pe(e,t){return{read:Ne(e,`${t}.read`),write:Ne(e,`${t}.write`)}}function Fe(e){let t=e.read;e.read=e.write,e.write=t}function Ie(e){e.read.dispose(),e.write.dispose()}function Le(e){let t=new d;return t.setAttribute(`position`,new v(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),t.setAttribute(`uv`,new v(new Float32Array([0,0,1,0,1,1,0,1]),2)),t.setIndex(new v(new Uint16Array([0,1,2,0,2,3]),1)),t.setDrawRange(0,6),t.instanceCount=e*e,t}function Re(e,t){return new ze(e,t)}var ze=class{mesh;renderer;backend;device;size;mode;position;velocity;destination;attributes;targetColors;linearSampler;pipelines;uniformBuffers=[];textureViews=new Map;bindGroups=new Map;externalTextures=new Map;externalTextureDisposeHandlers=new Map;ownedTextureIds=new Set;params=new Float32Array(ve);pointSizeNode=j(be);colorModeNode=j(0);colorStartNode=j(new t(`#7dd3fc`));colorEndNode=j(new t(`#f9a8d4`));color3Node=j(new t(`#c4b5fd`));color4Node=j(new t(`#fde68a`));rainbowOffsetNode=j(0);gradientOffsetNode=j(0);gradientDirectionNode=j(0);proceduralHueOffsetNode=j(0);proceduralSaturationNode=j(1);proceduralBrightnessNode=j(1);proceduralWarmthNode=j(1);proceduralDriftSpeedNode=j(.11);proceduralDriftAmountNode=j(.025);cameraRightLocalNode=j(new u(1,0,0));cameraUpLocalNode=j(new u(0,1,0));positionTextureNode;velocityTextureNode;invModelRotation=new a;modelRotationMatrix=new o;destinationUpload;targetColorUpload;frameUniformIndex=0;disposed=!1;constructor(e,t){this.renderer=e,this.backend=Be(e),this.device=this.backend.device,this.mode=t.mode,this.size=t.size??(t.mode===`plane2d`?160:144),this.setColorMode(t.colorMode??`彩虹`),this.setColors(t.color??`#7dd3fc`,t.colorEnd??`#f9a8d4`,t.color3??`#c4b5fd`,t.color4??`#fde68a`),this.position=Pe(this.size,`particles.wgsl.position`),this.velocity=Pe(this.size,`particles.wgsl.velocity`),this.destination=Ne(this.size,`particles.wgsl.destination`),this.attributes=Ne(this.size,`particles.wgsl.attributes`),this.targetColors=Ne(this.size,`particles.wgsl.targetColors`),this.destinationUpload=new Uint16Array(new ArrayBuffer(this.size*this.size*4*2)),this.targetColorUpload=new Uint16Array(new ArrayBuffer(this.size*this.size*4*2));for(let e of this.allTextures())this.ownedTextureIds.add(e.id);this.positionTextureNode=T(this.position.read),this.velocityTextureNode=T(this.velocity.read),this.linearSampler=this.device.createSampler({label:`particles.wgsl.linearSampler`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`nearest`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),this.pipelines=this.createPipelines(),this.initGpuTextures(),this.setTargetColorData(new Float32Array(this.size*this.size*4)),this.mesh=this.createMesh(),this.reset()}step(e){this.assertActive();let t=Math.min(Math.max(e.dt,1e-6),1/30);this.mesh.updateWorldMatrix(!0,!1),this.fillParams(e,t),this.updateRenderUniforms(e),this.frameUniformIndex=0;let n=this.device.createCommandEncoder({label:`particles.wgsl.step`});this.dispatch(n,`velocity`,[{binding:1,texture:this.position.read},{binding:2,texture:this.velocity.read},{binding:3,texture:this.destination},{binding:4,texture:this.attributes},{binding:5,texture:e.velocityField},{binding:6,sampler:`linear`},{binding:7,texture:this.velocity.write}]),Fe(this.velocity),this.dispatch(n,`position`,[{binding:1,texture:this.position.read},{binding:2,texture:this.velocity.read},{binding:3,texture:this.destination},{binding:4,texture:this.position.write}]),Fe(this.position),this.device.queue.submit([n.finish()]),this.refreshRenderNodes()}setDestinationData(t){if(this.assertActive(),t.length!==this.destinationUpload.length)throw Error(`Destination data length ${t.length} does not match ${this.destinationUpload.length}.`);for(let n=0;n<t.length;n+=1)this.destinationUpload[n]=e.toHalfFloat(t[n]);this.device.queue.writeTexture({texture:this.getGpuTexture(this.destination)},this.destinationUpload,{bytesPerRow:this.size*4*2,rowsPerImage:this.size},{width:this.size,height:this.size,depthOrArrayLayers:1})}setTargetColorData(t){if(this.assertActive(),t.length!==this.targetColorUpload.length)throw Error(`Target color data length ${t.length} does not match ${this.targetColorUpload.length}.`);for(let n=0;n<t.length;n+=1)this.targetColorUpload[n]=e.toHalfFloat(t[n]);this.device.queue.writeTexture({texture:this.getGpuTexture(this.targetColors)},this.targetColorUpload,{bytesPerRow:this.size*4*2,rowsPerImage:this.size},{width:this.size,height:this.size,depthOrArrayLayers:1})}setColorMode(e){this.colorModeNode.value=e===`单色`?1:e===`渐变`?2:e===`动态流彩`?3:0}setColors(e,t=e,n=t,r=n){this.colorStartNode.value.set(e),this.colorEndNode.value.set(t),this.color3Node.value.set(n),this.color4Node.value.set(r)}setShapeColorStyle(e,t,n={}){this.setColorMode(e);let[r=`#7dd3fc`,i=r,a=i,o=a]=t;this.setColors(r,i,a,o),this.rainbowOffsetNode.value=n.rainbowOffset??0,this.gradientOffsetNode.value=n.gradientOffset??0,this.gradientDirectionNode.value=+(n.gradientDirection===`纵向`),this.proceduralHueOffsetNode.value=n.proceduralHueOffset??0,this.proceduralSaturationNode.value=n.proceduralSaturation??1,this.proceduralBrightnessNode.value=n.proceduralBrightness??1,this.proceduralWarmthNode.value=n.proceduralWarmth??1,this.proceduralDriftSpeedNode.value=n.proceduralDriftSpeed??.11,this.proceduralDriftAmountNode.value=n.proceduralDriftAmount??.025}setPointSize(e){this.pointSizeNode.value=Math.max(.1,e)}reset(){this.assertActive(),this.frameUniformIndex=0,this.params.fill(0),this.params[0]=this.size,this.params[2]=this.mode===`plane2d`?0:1,this.params[3]=+(this.mode===`plane2d`);let e=this.device.createCommandEncoder({label:`particles.wgsl.reset`});this.dispatch(e,`initPosition`,[{binding:1,texture:this.position.read},{binding:2,texture:this.position.write},{binding:3,texture:this.destination}]),this.dispatch(e,`initVelocity`,[{binding:1,texture:this.velocity.read},{binding:2,texture:this.velocity.write},{binding:3,texture:this.attributes}]),this.device.queue.submit([e.finish()]),this.refreshRenderNodes()}dispose(){if(!this.disposed){this.disposed=!0,this.mesh.geometry.dispose(),this.mesh.material.dispose(),Ie(this.position),Ie(this.velocity),this.destination.dispose(),this.attributes.dispose(),this.targetColors.dispose();for(let e of this.uniformBuffers)e.destroy();this.uniformBuffers.length=0;for(let[e,t]of this.externalTextureDisposeHandlers)this.externalTextures.get(e)?.removeEventListener(`dispose`,t);this.externalTextures.clear(),this.externalTextureDisposeHandlers.clear(),this.textureViews.clear(),this.bindGroups.clear()}}assertActive(){if(this.disposed)throw Error(`WebGPUFlowParticleSystem has been disposed.`)}createMesh(){let e=new S;e.transparent=!0,e.depthTest=!0,e.depthWrite=!0,e.blending=1,e.alphaToCoverage=!0,e.toneMapped=!1,e.side=2;let t=ne,n=D(this.size),r=N(this.size),i=M(N(t.mod(n)).add(.5).div(r),N(t.div(n)).add(.5).div(r)),a=N(t).mul(.61803398875).fract(),c=this.positionTextureNode,l=this.velocityTextureNode,u=T(this.attributes),d=T(this.targetColors),f=ee,p=k(),m=c.sample(i).xyz,h=l.sample(i),g=u.sample(i),_=d.sample(i),v=this.pointSizeNode.mul(g.x.clamp(.65,1.6)).mul(xe),y=this.cameraRightLocalNode.mul(f.x).add(this.cameraUpLocalNode.mul(f.y)).mul(v);ge(e,me(m.add(y)));let b=h.w.clamp(0,1),x=O,C=e=>te(e.dot(L(127.1,311.7,74.7))).mul(43758.5453123).fract(),w=e=>{let t=ae(e),n=e.fract(),r=n.mul(n).mul(N(3).sub(n.mul(2))),i=C(t.add(L(0,0,0))),a=C(t.add(L(1,0,0))),o=C(t.add(L(0,1,0))),s=C(t.add(L(1,1,0))),c=C(t.add(L(0,0,1))),l=C(t.add(L(1,0,1))),u=C(t.add(L(0,1,1))),d=C(t.add(L(1,1,1))),f=A(i,a,r.x),p=A(o,s,r.x),m=A(c,l,r.x),h=A(u,d,r.x),g=A(f,p,r.y),_=A(m,h,r.y);return A(g,_,r.z)},j=E(0,1,b),re=m.mul(.72),ie=re.mul(1.15).add(L(a.mul(7.1),x.mul(.08),x.mul(-.05))),P=w(ie),I=w(ie.mul(2.31).add(L(13.5,9.2,5.7))),se=P.mul(.68).add(I.mul(.32)),R=te(re.x.add(re.y.mul(.7)).sub(re.z.mul(.4)).mul(2.4).add(se.mul(4.5)).add(x.mul(.05))),z=te(x.mul(this.proceduralDriftSpeedNode).add(a.mul(6.28318530718))).mul(this.proceduralDriftAmountNode),ce=a.mul(.18).add(se.mul(.48)).add(R.mul(.12)).add(j.mul(.26)).add(z).fract(),le=this.colorModeNode,B=le.clamp(0,1),V=le.sub(1).clamp(0,1),ue=this.colorStartNode,H=this.colorEndNode,U=this.color3Node,W=this.color4Node,de=e=>{let t=A(ue,H,E(0,1/3,e));return t=A(t,U,E(1/3,2/3,e)),A(t,W,E(2/3,1,e))},G=(e=>{let t=A(ue,H,E(0,.25,e));return t=A(t,U,E(.25,.5,e)),t=A(t,W,E(.5,.75,e)),A(t,ue,E(.75,1,e))})(ce.add(this.rainbowOffsetNode).fract()),fe=de(A(m.x,m.y,this.gradientDirectionNode).mul(.25).add(.5).add(this.gradientOffsetNode).fract()),K=le.sub(2).clamp(0,1),pe=ce.add(this.proceduralHueOffsetNode).fract().mul(6.3),q=L(oe(pe),oe(pe.add(83)),oe(pe.add(21))).mul(.56).add(.55),_e=E(.62,1.05,q.z.add(q.y.mul(.55)).sub(q.x.mul(.7))),ve=E(.72,1,q.x.min(q.y).min(q.z)),ye=q.mul(L(1.08,.93,.72)).add(L(.025,0,0)),J=_e.mul(.28).add(ve.mul(.35)).min(.5).mul(this.proceduralWarmthNode);q=A(q,ye,J);let be=q.x.mul(.2126).add(q.y.mul(.7152)).add(q.z.mul(.0722)),Me=L(be,be,be);q=A(Me,q,this.proceduralSaturationNode).mul(this.proceduralBrightnessNode);let Y=A(G,ue,B);Y=A(Y,fe,V),Y=A(Y,q,K),Y=A(Y,_.rgb,_.a.clamp(0,1));let Ne=N(.9).add(j.mul(1.45)),Pe=Y.toVarying(`vFlowParticlePalette`),Fe=Y.mul(Ne).toVarying(`vFlowParticleColor`),Ie=p.sub(.5),Re=Ie.length(),ze=Re.fwidth().max(Ce),Be=N(1).sub(E(N(Se).sub(ze),Se,Re)),Ve=Ie.sub(M(we,Te)),He=N(1).sub(E(0,Ee,Ve.length().div(Se))),Ue=Ve.div(Se),We=N(1).sub(Ue.dot(Ue)).max(0).sqrt(),Ge=L(Ue.x,Ue.y,We).normalize(),Ke=L(-.42,.55,.72).normalize(),qe=L(-.16,.22,1).normalize(),Je=Ge.dot(Ke).max(0),Ye=Ge.dot(qe).max(0).pow(18).mul(.28),Xe=N(.74).add(Je.mul(.42)).mul(N(.84).add(We.mul(.16))),X=Fe.mul(Xe).add(Pe.mul(Ye));X=X.mul(N(1).add(He.mul(De))).add(Pe.mul(He).mul(Oe));let Z=X.x.max(X.y).max(X.z).max(Ae);X=X.mul(N(Ae).div(Z));let Ze=Be.mul(N(1).add(He.mul(ke))).min(1);e.opacityNode=Ze,e.alphaTestNode=N(je),he(e,F(X,Ze));let Qe=Le(this.size),$e=this.size*this.size,et=new s(Qe,e,$e),tt=new o;for(let e=0;e<$e;e+=1)et.setMatrixAt(e,tt);return et.instanceMatrix.needsUpdate=!0,et.frustumCulled=!1,et}createPipelines(){return Object.entries(Y).reduce((e,[t,n])=>{let r=this.device.createShaderModule({label:`particles.wgsl.${t}.module`,code:n});return e[t]=this.device.createComputePipeline({label:`particles.wgsl.${t}.pipeline`,layout:`auto`,compute:{module:r,entryPoint:`main`}}),e},{})}initGpuTextures(){for(let e of this.allTextures())this.renderer.initTexture(e)}allTextures(){return[this.position.read,this.position.write,this.velocity.read,this.velocity.write,this.destination,this.attributes,this.targetColors]}fillParams(e,t){let n=this.params;n.fill(0),n[0]=this.size,n[1]=t,n[2]=this.mode===`plane2d`?0:1,n[3]=+(this.mode===`plane2d`),n[4]=e.spring,n[5]=e.zeta,n[6]=e.dragLin,n[7]=e.dragQuad,n[8]=e.aMax,n[9]=e.vMaxScale,n[10]=e.flowStrength,n[11]=e.depthLift,n[12]=e.flowThreshold,n[13]=e.maxFlowSpeed,n[14]=e.responseGamma,n[15]=e.perpendicularAngle,n[16]=e.sideVariation,n[17]=e.depthAttenuationScale,n[18]=e.pointSize,n[76]=e.flowSampleSpread??0,n[77]=e.flowScatter??0,n[20]=e.cameraRight.x,n[21]=e.cameraRight.y,n[22]=e.cameraRight.z,n[24]=e.cameraUp.x,n[25]=e.cameraUp.y,n[26]=e.cameraUp.z,n.set(e.viewMatrix.elements,28),n.set(e.projectionMatrix.elements,44),n.set((e.modelMatrix??this.mesh.matrixWorld).elements,60)}updateRenderUniforms(e){let t=e.modelMatrix??this.mesh.matrixWorld;this.modelRotationMatrix.extractRotation(t);let n=this.invModelRotation.setFromMatrix4(this.modelRotationMatrix).invert(),r=this.cameraRightLocalNode.value,i=this.cameraUpLocalNode.value;r.copy(e.cameraRight).applyMatrix3(n).normalize(),i.copy(e.cameraUp).applyMatrix3(n).normalize(),this.pointSizeNode.value=e.pointSize}refreshRenderNodes(){this.positionTextureNode.value=this.position.read,this.velocityTextureNode.value=this.velocity.read}getTextureView(e){let t=this.textureViews.get(e.id);return t||(this.ownedTextureIds.has(e.id)||(this.renderer.initTexture(e),this.trackExternalTexture(e)),t=this.getGpuTexture(e).createView(),this.textureViews.set(e.id,t)),t}trackExternalTexture(e){if(this.externalTextureDisposeHandlers.has(e.id))return;let t=()=>{this.textureViews.delete(e.id),this.bindGroups.clear()};this.externalTextures.set(e.id,e),this.externalTextureDisposeHandlers.set(e.id,t),e.addEventListener(`dispose`,t)}getGpuTexture(e){let t=this.backend.get(e).texture;if(!t)throw Error(`Missing GPUTexture for ${e.name||`Texture`}.`);return t}writeUniform(){let e=this.frameUniformIndex;this.frameUniformIndex+=1;let t=this.uniformBuffers[e];return t||(t=this.device.createBuffer({label:`particles.wgsl.uniform.${e}`,size:ye,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.uniformBuffers[e]=t),this.device.queue.writeBuffer(t,0,this.params.buffer,this.params.byteOffset,this.params.byteLength),t}getBindGroup(e,t,n,r){let i=[e,t,...r.map(e=>`texture`in e?`${e.binding}:texture:${e.texture.id}`:`${e.binding}:sampler:${e.sampler}`)].join(`|`),a=this.bindGroups.get(i);if(a)return a;let o=[{binding:0,resource:{buffer:n}}];for(let e of r)o.push(`texture`in e?{binding:e.binding,resource:this.getTextureView(e.texture)}:{binding:e.binding,resource:this.linearSampler});return a=this.device.createBindGroup({label:`particles.wgsl.${e}.bindGroup`,layout:this.pipelines[e].getBindGroupLayout(0),entries:o}),this.bindGroups.set(i,a),a}dispatch(e,t,n){let r=this.frameUniformIndex,i=this.writeUniform(),a=e.beginComputePass({label:`particles.wgsl.${t}`});a.setPipeline(this.pipelines[t]),a.setBindGroup(0,this.getBindGroup(t,r,i,n)),a.dispatchWorkgroups(Math.ceil(this.size/q),Math.ceil(this.size/_e),1),a.end()}};function Be(e){let t=e.backend;if(!t?.isWebGPUBackend||!t.device)throw Error(`WebGPUFlowParticleSystem requires WebGPURenderer with the WebGPU backend.`);return t}var Ve=6.5,He=4.8,Ue=184,We=150,Ge=.34,Ke=Math.PI/2,qe=2.399963229728653,Je=Math.PI*2,Ye=class{renderer;mesh;particles;size;count;targets;targetColors;activeTargets=[0,1,2,3,4];manualTarget=4;textLines=[`TSL`];textLineScales=[1,1,1,1];textLineSpacing=1;textLetterSpacing=4;autoCycle=!0;destinationData;destinationColorData;holdSeconds;morphSeconds;textScale;shapeScale;textColorMode=`单色`;textRainbowOffset=0;textGradientOffset=0;textGradientDirection=`横向`;textColors=[new t(`#7dd3fc`),new t(`#f9a8d4`),new t(`#ffffff`),new t(`#ffffff`)];textColorEnds=[new t(`#f9a8d4`),new t(`#7dd3fc`),new t(`#ffffff`),new t(`#ffffff`)];textColorThirds=[new t(`#c4b5fd`),new t(`#ffffff`),new t(`#ffffff`),new t(`#ffffff`)];textColorFourths=[new t(`#fde68a`),new t(`#ffffff`),new t(`#ffffff`),new t(`#ffffff`)];constructor(e,t=64){this.renderer=e;let n=typeof t==`number`?{size:t}:t;this.size=n.size??64,this.holdSeconds=n.holdSeconds??Ve,this.morphSeconds=n.morphSeconds??He,this.textScale=n.textScale??1,this.shapeScale=n.shapeScale??1,this.textLineScales=(n.textLineScales??this.textLineScales).map(e=>Math.max(.2,e)),this.textLineSpacing=Math.max(0,n.textLineSpacing??this.textLineSpacing),this.textLetterSpacing=n.textLetterSpacing??this.textLetterSpacing,this.count=this.size*this.size;let r=this.createTextTarget(`TSL`,[1]),i=this.createTextTarget([`GL`,`SL`],[1,1]);this.targets=[this.createSphereTarget(),this.createTetraTarget(),this.createTrefoilTarget(),r.positions,i.positions],this.targetColors=[this.createEmptyColorTarget(),this.createEmptyColorTarget(),this.createEmptyColorTarget(),r.colors,i.colors],this.destinationData=new Float32Array(this.count*4),this.destinationColorData=new Float32Array(this.count*4),this.particles=Re(this.renderer,{mode:`cloud3d`,size:this.size,colorMode:n.colorMode,color:n.color,colorEnd:n.colorEnd,color3:n.color3,color4:n.color4}),this.mesh=this.particles.mesh,this.updateDestination(0)}step(e,t){this.updateDestination(t),this.particles.step(e)}reset(){this.particles.reset(),this.updateDestination(0)}setEnabledTargets(e){let t={球体:[0],四面体:[1],三叶结:[2],文字:[3,4]};this.activeTargets=e.flatMap(e=>t[e]),this.activeTargets.length||(this.activeTargets=[4])}setActiveTarget(e){this.manualTarget={球体:0,四面体:1,三叶结:2,文字:4}[e],this.autoCycle||(this.copyTargetToDestination(this.manualTarget),this.particles.setDestinationData(this.destinationData))}setTextTargets(e,t){t?.textLineScales&&(this.textLineScales=t.textLineScales.slice(0,4).map(e=>Math.max(.2,e))),this.textLineSpacing=Math.max(0,t?.textLineSpacing??this.textLineSpacing),this.textLetterSpacing=t?.textLetterSpacing??this.textLetterSpacing,this.textLines=e.slice(0,4).map(e=>e.trim());let n=this.textLines.flatMap((e,t)=>e?[t]:[]),r=n.length?n:[0],i=r.map(e=>this.textLines[e]||`MUSIC`),a=this.createTextTarget(i.slice(0,1),this.textLineScales,r.slice(0,1)),o=i.length===1?a:this.createTextTarget(i,this.textLineScales,r);this.targets[3]=a.positions,this.targetColors[3]=a.colors,this.targets[4]=o.positions,this.targetColors[4]=o.colors,!this.autoCycle&&this.manualTarget>=3&&(this.particles.setDestinationData(this.targets[this.manualTarget]),this.particles.setTargetColorData(this.targetColors[this.manualTarget]))}setTextScale(e){this.textScale=Math.max(.1,e),this.setTextTargets(this.textLines)}setTextLineScales(e){this.setTextTargets(this.textLines,{textLineScales:e})}setTextLineSpacing(e){this.setTextTargets(this.textLines,{textLineSpacing:e})}setTextLetterSpacing(e){this.setTextTargets(this.textLines,{textLetterSpacing:e})}setShapeScale(e){this.shapeScale=Math.max(.1,e)}setTextColors(e,n,r=n,i=r,a=i,o={}){this.textColorMode=e,this.textColors=n.slice(0,4).map(e=>new t(e)),this.textColorEnds=r.slice(0,4).map(e=>new t(e)),this.textColorThirds=i.slice(0,4).map(e=>new t(e)),this.textColorFourths=a.slice(0,4).map(e=>new t(e)),this.textRainbowOffset=o.rainbowOffset??this.textRainbowOffset,this.textGradientOffset=o.gradientOffset??this.textGradientOffset,this.textGradientDirection=o.gradientDirection??this.textGradientDirection,o.rebuild!==!1&&this.setTextTargets(this.textLines)}setColorMode(e){this.particles.setColorMode(e)}setColors(e,t,n,r){this.particles.setColors(e,t,n,r)}setShapeColorStyle(e,t,n){this.particles.setShapeColorStyle(e,t,n)}setPointSize(e){this.particles.setPointSize(e)}dispose(){this.particles.dispose()}updateDestination(e){let t=this.activeTargets.length,n=Math.max(.1,this.holdSeconds)+Math.max(.1,this.morphSeconds),r=e%(n*t),i=Math.floor(r/n),a=(i+1)%t,o=r-i*n,s=Ze(o<=this.holdSeconds?0:Math.min(1,Math.max(0,(o-this.holdSeconds)/Math.max(.1,this.morphSeconds))));if(!this.autoCycle){this.copyTargetToDestination(this.manualTarget),this.particles.setDestinationData(this.destinationData),this.particles.setTargetColorData(this.targetColors[this.manualTarget]);return}let c=this.targets[this.activeTargets[i]],l=this.targets[this.activeTargets[a]],u=this.destinationData;for(let e=0;e<u.length;e+=4){let t=this.activeTargets[i]<3?this.shapeScale:1,n=this.activeTargets[a]<3?this.shapeScale:1;u[e]=Z(c[e]*t,l[e]*n,s),u[e+1]=Z(c[e+1]*t,l[e+1]*n,s),u[e+2]=Z(c[e+2]*t,l[e+2]*n,s),u[e+3]=Z(c[e+3],l[e+3],s),this.destinationColorData[e]=Z(this.targetColors[this.activeTargets[i]][e],this.targetColors[this.activeTargets[a]][e],s),this.destinationColorData[e+1]=Z(this.targetColors[this.activeTargets[i]][e+1],this.targetColors[this.activeTargets[a]][e+1],s),this.destinationColorData[e+2]=Z(this.targetColors[this.activeTargets[i]][e+2],this.targetColors[this.activeTargets[a]][e+2],s),this.destinationColorData[e+3]=Z(this.targetColors[this.activeTargets[i]][e+3],this.targetColors[this.activeTargets[a]][e+3],s)}this.particles.setDestinationData(u),this.particles.setTargetColorData(this.destinationColorData)}copyTargetToDestination(e){let t=this.targets[e],n=e<3?this.shapeScale:1;for(let e=0;e<t.length;e+=4)this.destinationData[e]=t[e]*n,this.destinationData[e+1]=t[e+1]*n,this.destinationData[e+2]=t[e+2]*n,this.destinationData[e+3]=t[e+3]}createSphereTarget(){let e=new Float32Array(this.count*4),t=1.7;for(let n=0;n<this.count;n+=1){let r=1-2*((n+.5)/this.count),i=Math.sqrt(Math.max(0,1-r*r)),a=n*qe,o=n*4;e[o]=Math.cos(a)*i*t,e[o+1]=r*t,e[o+2]=Math.sin(a)*i*t,e[o+3]=.82}return e}createTetraTarget(){let e=new Float32Array(this.count*4),t=tt(13554126),n=[0,1.78,0],r=[0,-1.78,0],i=1.78,a=[0,1,2].map(e=>{let t=-Math.PI/2+e/3*Je;return[Math.cos(t)*i,0,Math.sin(t)*i]}),o=[[n,a[0],a[1]],[n,a[1],a[2]],[n,a[2],a[0]],[r,a[1],a[0]],[r,a[2],a[1]],[r,a[0],a[2]]];for(let n=0;n<this.count;n+=1){let r=o[n%o.length],i=$e(r[0],r[1],r[2],t(),t()),a=n*4;e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2],e[a+3]=.95}return e}createTrefoilTarget(){let e=new Float32Array(this.count*4),t=tt(2129649681),n=.85;for(let r=0;r<this.count;r+=1){let i=r/this.count*Je,a=t()*Je,o=Math.sqrt(t())*.26*n,s=r*4,c=Math.sin(i)+2*Math.sin(2*i),l=Math.cos(i)-2*Math.cos(2*i),u=-Math.sin(3*i),d=Qe(c*.62*n+Math.cos(a)*o,l*.62*n+Math.sin(a)*o,Ke);e[s]=d[0],e[s+1]=d[1],e[s+2]=u*.62*n+(t()-.5)*.3*n,e[s+3]=.9}return e}createTextTarget(e,t=[],n){let r=document.createElement(`canvas`);r.width=768,r.height=512;let i=r.getContext(`2d`,{willReadFrequently:!0});if(!i)return{positions:this.createSphereTarget(),colors:this.createEmptyColorTarget()};i.clearRect(0,0,768,512),i.fillStyle=`#fff`,i.textAlign=`left`,i.textBaseline=`alphabetic`;let a=Array.isArray(e)?e:[e],o=a.map((e,r)=>Math.max(.2,t[n?.[r]??r]??1)),s=a.length>1?We:Ue,c=(e,t=!1)=>a.map((n,r)=>{let a=t?o[r]:1,s=e*a;i.font=`850 ${s}px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;let c=i.measureText(n||`M`),l=X(i,n,this.textLetterSpacing*a);return{fontSize:s,ascent:c.actualBoundingBoxAscent||s*.78,descent:c.actualBoundingBoxDescent||s*.22,width:l}}),l=c(s),u=s*.18*this.textLineSpacing,d=()=>({width:Math.max(1,...l.map(e=>e.width)),height:l.reduce((e,t)=>e+t.ascent+t.descent,0)+u*Math.max(0,a.length-1)}),f=s;for(let e=0;e<4;e+=1){let e=d(),t=Math.min(1,720/e.width,484/e.height);if(t>=.999)break;f=Math.max(1,f*t),l=c(f),u=f*.18*this.textLineSpacing}l=c(f,!0);let p=d(),m=Math.min(1,720/p.width,484/p.height);i.setTransform(m,0,0,m,768*(1-m)/2,512*(1-m)/2);let h=(512-(l.reduce((e,t)=>e+t.ascent+t.descent,0)+u*Math.max(0,a.length-1)))/2+l[0].ascent;for(let e=0;e<a.length;e+=1){let t=l[e];i.font=`850 ${t.fontSize}px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif`,i.fillStyle=this.createLineFill(i,n?.[e]??e,768),Xe(i,a[e],384,h,this.textLetterSpacing*o[e]),h+=t.descent+u+(l[e+1]?.ascent??0)}let g=i.getImageData(0,0,768,512).data,_=[],v=768,y=0,b=512,x=0;for(let e=0;e<512;e+=2)for(let t=0;t<768;t+=2)if(g[(e*768+t)*4+3]>32){let n=(e*768+t)*4;_.push({x:t,y:e,r:g[n]/255,g:g[n+1]/255,b:g[n+2]/255}),v=Math.min(v,t),y=Math.max(y,t),b=Math.min(b,e),x=Math.max(x,e)}let S=_.length>0?(v+y)/2:384,C=_.length>0?(b+x)/2:256,w=new Float32Array(this.count*4),T=new Float32Array(this.count*4),E=tt(et(a.join(`/`))),D=this.textColorMode===`跟随形状`?0:1;for(let e=0;e<this.count;e+=1){let t=_[Math.floor(E()*_.length)]??{x:S,y:C,r:1,g:1,b:1},n=e*4;w[n]=((t.x-S)/(76*m)+(E()-.5)*.035)*this.textScale,w[n+1]=(-(t.y-C)/(76*m)+(E()-.5)*.035)*this.textScale,w[n+2]=(E()-.5)*Ge*this.textScale,w[n+3]=1.08,T[n]=t.r,T[n+1]=t.g,T[n+2]=t.b,T[n+3]=D}return{positions:w,colors:T}}createEmptyColorTarget(){return new Float32Array(this.count*4)}createLineFill(e,t,n){let r=this.textColors[t]??this.textColors[0];if(this.textColorMode===`彩虹`){let i=this.textColorEnds[t]??r,a=this.textColorThirds[t]??i,o=this.textColorFourths[t]??a,s=this.textRainbowOffset,c=e.createLinearGradient(s*n,0,(s+1)*n,0);return c.addColorStop(0,r.getStyle()),c.addColorStop(.25,i.getStyle()),c.addColorStop(.5,a.getStyle()),c.addColorStop(.75,o.getStyle()),c.addColorStop(1,r.getStyle()),c}if(this.textColorMode===`渐变`){let i=this.textGradientOffset,a=this.textGradientDirection===`纵向`?e.createLinearGradient(0,i*e.canvas.height,0,(i+1)*e.canvas.height):e.createLinearGradient(i*n,0,(i+1)*n,0);return a.addColorStop(0,r.getStyle()),a.addColorStop(1/3,(this.textColorEnds[t]??r).getStyle()),a.addColorStop(2/3,(this.textColorThirds[t]??r).getStyle()),a.addColorStop(1,(this.textColorFourths[t]??r).getStyle()),a}return r.getStyle()}};function Xe(e,t,n,r,i){let a=[...t],o=n-X(e,t,i)/2;for(let t of a)e.fillText(t,o,r),o+=e.measureText(t).width+i}function X(e,t,n){let r=[...t];return Math.max(0,r.reduce((t,n)=>t+e.measureText(n).width,0)+Math.max(0,r.length-1)*n)}function Z(e,t,n){return e+(t-e)*n}function Ze(e){return e<.5?4*e*e*e:1-(-2*e+2)**3/2}function Qe(e,t,n){let r=Math.cos(n),i=Math.sin(n);return[e*r-t*i,e*i+t*r]}function $e(e,t,n,r,i){let a=Math.sqrt(r),o=1-a,s=a*(1-i),c=a*i;return[e[0]*o+t[0]*s+n[0]*c,e[1]*o+t[1]*s+n[1]*c,e[2]*o+t[2]*s+n[2]*c]}function et(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function tt(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var nt=class extends x{static get type(){return`ChromaticDistortionNode`}sceneTexture;velocityTexture;densityTexture;intensityNode;_invSize=j(new i);constructor(e,t,n,r){super(`vec4`),this.sceneTexture=e,this.velocityTexture=t,this.densityTexture=n,this.intensityNode=r,this.updateBeforeType=y.FRAME}updateBefore(e){let t=this.velocityTexture.value,n=t?.image?.width??1,r=t?.image?.height??1;this._invSize.value.set(1/n,1/r)}setup(e){let t=this.sceneTexture,n=this.velocityTexture,r=this.densityTexture,i=t.uvNode||k(),a=n.uvNode||k(),o=r.uvNode||k(),s=this._invSize,c=this.intensityNode;return I(()=>{let e=M(s.x.mul(2),0),l=M(0,s.y.mul(2)),u=n.sample(a).rg.mul(.36).add(n.sample(a.add(e)).rg.mul(.16)).add(n.sample(a.sub(e)).rg.mul(.16)).add(n.sample(a.add(l)).rg.mul(.16)).add(n.sample(a.sub(l)).rg.mul(.16)),d=r.sample(o).b.clamp(0,1).pow(1.2),f=u.mul(.003).mul(c).mul(d),p=i.sub(u.mul(2e-4).mul(c).mul(d)),m=t.sample(p.add(M(f.x,f.y))).r,h=t.sample(p.add(M(f.x.negate(),f.y))).g,g=t.sample(p.add(M(f.x.negate(),f.y.negate()))).b;return F(m,h,g,1)})()}},rt=(e,t,n,r=1)=>w(new nt(P(e),P(t),P(n),w(r))),it=class extends x{static get type(){return`SimpleDistortionNode`}sceneTexture;fluidTexture;intensityNode;constructor(e,t,n){super(`vec4`),this.sceneTexture=e,this.fluidTexture=t,this.intensityNode=n}setup(e){let t=this.sceneTexture,n=this.fluidTexture,r=t.uvNode||k(),i=n.uvNode||k(),a=this.intensityNode;return I(()=>{let e=n.sample(i).rg,o=r.sub(e.mul(a).mul(3e-4)).clamp(0,1);return t.sample(o)})()}},at=(e,t,n=1)=>w(new it(P(e),P(t),w(n))),ot=class extends x{static get type(){return`RGBShiftDistortionNode`}sceneTexture;fluidTexture;densityTexture;intensityNode;constructor(e,t,n,r){super(`vec4`),this.sceneTexture=e,this.fluidTexture=t,this.densityTexture=n,this.intensityNode=r}setup(e){let t=this.sceneTexture,n=this.fluidTexture,r=this.densityTexture,i=t.uvNode||k(),a=n.uvNode||k(),o=this.intensityNode;return I(()=>{let e=n.sample(a).rg,s=r.sample(a).b.clamp(0,1),c=C(e.length(),1e-4),l=e.div(c),u=s.pow(1.4).mul(o).mul(.012),d=l.mul(u),f=t.sample(i.add(d)).r,p=t.sample(i).g,m=t.sample(i.sub(d)).b;return F(f,p,m,1)})()}},st=(e,t,n,r=1)=>w(new ot(P(e),P(t),P(n),w(r))),ct=class extends x{static get type(){return`WaterDistortionNode`}sceneTexture;densityTexture;intensityNode;_invSize=j(new i);constructor(e,t,n){super(`vec4`),this.sceneTexture=e,this.densityTexture=t,this.intensityNode=n,this.updateBeforeType=y.FRAME}updateBefore(e){let t=this.densityTexture.value,n=t?.image?.width??1,r=t?.image?.height??1;this._invSize.value.set(1/n,1/r)}setup(e){let t=this.sceneTexture,n=this.densityTexture,r=t.uvNode||k(),i=n.uvNode||k(),a=this._invSize,o=this.intensityNode;return I(()=>{let e=M(a.x.mul(2),0),s=M(0,a.y.mul(2)),c=n.sample(i).b.clamp(0,1),l=n.sample(i.sub(e)).b.clamp(0,1),u=n.sample(i.add(e)).b.clamp(0,1),d=n.sample(i.sub(s)).b.clamp(0,1),f=n.sample(i.add(s)).b.clamp(0,1),p=M(u.sub(l),f.sub(d)).clamp(-.12,.12),m=c.smoothstep(.012,.22),h=p.mul(o).mul(.6).mul(m),g=t.sample(r.add(h.mul(.95))).r,_=t.sample(r.add(h)).g,v=t.sample(r.add(h.mul(1.05))).b;return F(g,_,v,1)})()}},lt=(e,t,n=1)=>w(new ct(P(e),P(t),w(n))),ut=class extends x{static get type(){return`WaterCausticsDistortionNode`}sceneTexture;velocityTexture;densityTexture;intensityNode;timeNode;_invSize=j(new i);constructor(e,t,n,r,i){super(`vec4`),this.sceneTexture=e,this.velocityTexture=t,this.densityTexture=n,this.intensityNode=r,this.timeNode=i,this.updateBeforeType=y.FRAME}updateBefore(e){let t=this.densityTexture.value,n=t?.image?.width??1,r=t?.image?.height??1;this._invSize.value.set(1/n,1/r)}setup(e){let t=this.sceneTexture,n=this.velocityTexture,r=this.densityTexture,i=t.uvNode||k(),a=n.uvNode||k(),o=r.uvNode||k(),s=this._invSize,c=this.intensityNode,l=this.timeNode,u=6.28318530718,d=.005,f=(e,t)=>{let n=e.mul(u).mod(u).sub(250),r=n,i=N(1);for(let e=0;e<5;e++){let a=t.mul(1-3.5/(e+1));r=n.add(M(a.sub(r.x).cos().add(a.add(r.y).sin()),a.sub(r.y).sin().add(a.add(r.x).cos())));let o=r.x.add(a).sin().div(d),s=r.y.add(a).cos().div(d),c=M(n.x.div(o),n.y.div(s));i=i.add(N(1).div(c.length()))}return i=i.div(5),i=N(1.17).sub(i.pow(1.4)),i.abs().pow(8).clamp(0,1)};return I(()=>{let e=M(s.x.mul(2),0),u=M(0,s.y.mul(2)),d=r.sample(o).b.clamp(0,1),p=n.sample(a).rg,m=r.sample(o.sub(e)).b.clamp(0,1),h=r.sample(o.add(e)).b.clamp(0,1),g=r.sample(o.sub(u)).b.clamp(0,1),_=r.sample(o.add(u)).b.clamp(0,1),v=M(h.sub(m),_.sub(g)).clamp(-.12,.12),y=v.mul(c).mul(.6),b=t.sample(i.add(y.mul(.95))).r,x=t.sample(i.add(y)).g,S=t.sample(i.add(y.mul(1.05))).b,C=E(.015,.16,d),w=E(.0015,.04,v.length()),T=i.mul(4).add(p.mul(.0012)),D=f(T,l.mul(.5).add(23)),O=L(D,D,D).add(L(0,.35,.5)).clamp(0,1),ee=D.pow(1.25).mul(C).mul(w.mul(.6).add(.4)),k=L(b,x,S).add(O.mul(ee).mul(c).mul(.38));return F(k,1)})()}},dt=(e,t,n,r=1,i=0)=>w(new ut(P(e),P(t),P(n),w(r),w(i))),ft=(e,t)=>w(e??t),pt=class extends x{static get type(){return`DensityTintSceneOverlayNode`}sceneTexture;fluidTexture;intensityNode;tintNode;constructor(e,t,n,r){super(`vec4`),this.sceneTexture=e,this.fluidTexture=t,this.intensityNode=n,this.tintNode=r}setup(e){let t=this.sceneTexture,n=this.fluidTexture,r=t.uvNode||k(),i=n.uvNode||k(),a=this.intensityNode,o=this.tintNode;return I(()=>{let e=t.sample(r).rgb,s=n.sample(i).b.clamp(0,1);return F(e.add(o.mul(s).mul(a)),1)})()}},mt=(e,t,n={})=>w(new pt(P(e),P(t),ft(n.intensity,N(.14)),ft(n.tint,L(.1,.42,.36)))),ht=6.28318530718,Q=(e,t)=>w(e??t),gt=class extends x{static get type(){return`FluidOverlayNode`}style;sceneTexture;densityTexture;dyeTexture;velocityTexture;intensityNode;timeNode;texelNode;cursorColorNode;vibranceNode;velocityScaleNode;opacityNode;paletteNodes;paletteOffsetNode;paletteInfluenceNode;accentColorNode;secondaryColorNode;constructor(e,t,n,r,i,a){super(`vec4`),this.style=e,this.sceneTexture=t,this.densityTexture=n,this.dyeTexture=r,this.velocityTexture=i,this.intensityNode=a.intensity,this.timeNode=a.time,this.texelNode=a.texel,this.cursorColorNode=a.cursorColor,this.vibranceNode=a.vibrance,this.velocityScaleNode=a.velocityScale,this.opacityNode=a.opacity,this.paletteNodes=a.palette,this.paletteOffsetNode=a.paletteOffset,this.paletteInfluenceNode=a.paletteInfluence,this.accentColorNode=a.accentColor,this.secondaryColorNode=a.secondaryColor}setup(e){let t=this.sceneTexture,n=this.densityTexture,r=this.dyeTexture,i=this.velocityTexture,a=t.uvNode||k(),o=n.uvNode||k(),s=this.intensityNode,c=this.timeNode,l=this.texelNode,u=this.cursorColorNode,d=this.vibranceNode,f=this.velocityScaleNode,p=this.opacityNode,m=this.paletteNodes.map(e=>e),h=this.paletteOffsetNode,g=this.paletteInfluenceNode,_=this.accentColorNode,v=this.secondaryColorNode,y=e=>{let t=r.sample(e).rgb.mul(.5);return t=t.add(r.sample(e.add(l.mul(M(1,1)))).rgb.mul(.125)),t=t.add(r.sample(e.add(l.mul(M(-1,1)))).rgb.mul(.125)),t=t.add(r.sample(e.add(l.mul(M(1,-1)))).rgb.mul(.125)),t=t.add(r.sample(e.add(l.mul(M(-1,-1)))).rgb.mul(.125)),t},b=e=>{if(m.length>=2){let t=e.add(h).fract().mul(m.length-1),n=t.floor().clamp(0,m.length-2),r=t.fract(),i=A(m[0],m[1],r);for(let e=1;e<m.length-1;e+=1)i=A(i,A(m[e],m[e+1],r),n.greaterThanEqual(e));return i}let t=e.add(h).fract();return L(t.mul(ht).sin().mul(.5).add(.5),t.add(.333).mul(ht).sin().mul(.5).add(.5),t.add(.666).mul(ht).sin().mul(.5).add(.5))},x=e=>{let t=L(1,.33,.2),n=L(.08,.78,.68),r=L(1,.84,.55);return A(A(t,r,E(.15,.85,e)),n,E(.55,1,e).mul(.42))},S=e=>{let t=F(1,2/3,1/3,3),n=e.xxx.add(t.xyz).fract().mul(6).sub(t.www).abs();return e.z.mul(A(t.xxx,n.sub(t.xxx).clamp(0,1),e.y))},C=(e,t)=>{let n=ie(e,L(.299,.587,.114));return A(L(n,n,n),e,N(1).add(t)).clamp(0,1)},w=()=>{let e=M(l.x.mul(8),0),t=M(0,l.y.mul(8)),n=r.sample(o.add(e)).rgb.length();return n=n.add(r.sample(o.sub(e)).rgb.length()),n=n.add(r.sample(o.add(t)).rgb.length()),n=n.add(r.sample(o.sub(t)).rgb.length()),n.mul(.25)},T=e=>{let t=N(0),r=N(0);for(let i=1;i<8;i+=1){let a=1-i/8;t=t.add(n.sample(o.sub(e.mul(i*.04))).b.mul(a)),r=r.add(a)}return t.div(r)};return I(()=>{let e=n.sample(o).rgb,h=i.sample(o).rg.mul(f),D=e.b.clamp(0,1),O=h,ee=y(o),k=ee.length(),te=ee.div(k.add(1e-5)).clamp(0,1),j=t.sample(a).rgb,ne=O.length(),P=e=>F(A(j,e,p.clamp(0,1)),N(1));if(this.style==="default"){let e=E(.02,.55,w().mul(s).mul(4)),t=ne.mul(.02).clamp(0,1),n=C(u.mul(N(.48).add(e.mul(.52))).add(L(t.mul(.12))),d),r=k.mul(s).mul(3).clamp(0,.95);return P(A(j,n,r))}if(this.style===`volumeCursor`){let e=M(l.x.mul(1.5),0),t=M(0,l.y.mul(1.5)),n=M(r.sample(o.add(e)).rgb.length().sub(r.sample(o.sub(e)).rgb.length()),r.sample(o.add(t)).rgb.length().sub(r.sample(o.sub(t)).rgb.length())),i=n.div(n.length().add(1e-4)),a=ie(i,M(-.6,.8)).mul(.5).add(.5).clamp(.2,1),c=k.pow(.42).mul(a),f=C(u.mul(N(.3).add(c.mul(1.1))).clamp(0,1),d),p=k.mul(s).mul(2.2).clamp(0,.88);return P(A(j,f,p))}if(this.style===`trail`){let e=T(O),t=D.pow(4),n=e.mul(.7).add(t.mul(1.4)).mul(s);return P(j.add(C(u,d).mul(n)))}if(this.style===`oil`){let e=D;for(let t=1;t<6;t+=1){let r=O.mul(t*.035);e=e.add(n.sample(o.sub(r)).b.mul(1-t/7))}let t=e.mul(s).clamp(0,1),r=t.mul(.62).add(ne.mul(.015)).add(c.mul(.025)).fract(),i=C(m.length>=2?b(r):A(u,x(r),.45),d),a=t.mul(.58).add(ne.mul(.012)).clamp(0,.86),l=j.add(i.mul(a).mul(.86));return P(A(l,i,a.mul(.14)))}if(this.style===`velocity`){let e=h.mul(.04).mul(s),t=e.length().clamp(0,1),n=L(e.mul(1.5).add(.1),1);return P(j.add(n.mul(t)))}if(this.style===`colorful`){let e=N(0),t=L(0);for(let r=0;r<6;r+=1){let i=o.sub(O.mul(r*.035)),a=n.sample(i).b.mul(1-r/7);e=e.add(a);let s=i.x.mul(1.6).add(i.y.mul(.9)).add(c.mul(.05)),l=i.y.mul(1.2).sub(i.x.mul(.4)).sub(c.mul(.03)),u=S(L(s.fract(),.9,1)),d=S(L(l.fract(),.85,.95));t=t.add(A(u,d,.5).mul(a))}t=t.div(e.max(1e-4));let r=e.mul(s).mul(.55).clamp(0,1.4);return P(j.add(C(t,d).mul(r)))}if(this.style===`rainbowFish`){let e=h.mul(.04),t=e.length(),n=re(e.y,e.x).div(ht).add(.5).add(c.mul(.05)),r=o.x.mul(1.2).add(o.y.mul(.8)).add(c.mul(.04)),i=S(L(n.fract(),.92,1)),a=S(L(r.fract(),.7,.95)),l=C(A(i,a,.35),d),u=t.mul(8).clamp(0,1).pow(2.5).mul(1.6).mul(s);return P(j.add(l.mul(u)))}if(this.style===`glaze`)return P(j.add(C(_,d).mul(D).mul(s)));if(this.style===`burn`){let e=N(0);for(let t=0;t<5;t+=1){let r=O.mul((t+1)*.05);e=e.add(n.sample(o.sub(r)).b.mul(1-t/5))}e=e.mul(s);let t=_,r=A(v,t,e.clamp(0,1));r=r.add(t.mul(e.clamp(0,1).pow(2)).mul(2));let i=e.mul(.3);r=r.add(L(.1,.1,.15).mul(i));let a=c.mul(15).add(e.mul(20)).sin().mul(.2).add(.8);r=r.mul(a);let l=e.mul(.5).mul(a).add(i.mul(.2)).clamp(0,.85);return P(A(j,C(r,d),l))}if(this.style===`smoke`){let e=k.mul(s).mul(2.6).clamp(0,.78),t=u.mul(N(.22).add(e.mul(.9)));return P(A(j,t,e))}if(this.style===`artInk`){let e=k.mul(s).mul(2.2).clamp(0,1);return P(j.add(C(u,d).mul(e).mul(1.55)))}if(this.style===`rainbowInk`){let e=a.x.mul(.45).add(a.y.mul(.35)).add(k.mul(.2)).add(c.mul(.03)),t=C(A(u,b(e),g.clamp(0,1)),d),n=k.mul(s).mul(2.35).clamp(0,1);return P(j.add(t.mul(n).mul(1.35)))}if(this.style===`colorWater`){let e=k.mul(s).mul(2.1).clamp(0,.72),t=a.x.mul(.4).add(a.y.mul(.35)).add(k.mul(.2)).add(c.mul(.018)),n=m.length>=2?b(t):u;return P(A(j,C(n,d),e).add(j.mul(n).mul(e).mul(.35)))}let ae=k.mul(4).clamp(0,1),I=a.add(O.mul(ae).mul(.012)),oe=t.sample(I).rgb,se=this.style===`liquidLens`?A(te,u,.55):te,R=C(se,d).mul(k).mul(s).mul(1.4).clamp(0,1.6);return P(oe.add(oe.mul(R)))})()}},_t=(e,t,n,r,i,a={})=>w(new gt(e,P(t),P(n),P(r),P(i),{intensity:Q(a.intensity,N(1)),time:Q(a.time,N(0)),texel:Q(a.texel,M(1/512,1/512)),cursorColor:Q(a.cursorColor,L(.85,.95,1)),vibrance:Q(a.vibrance,N(0)),velocityScale:Q(a.velocityScale,N(1)),opacity:Q(a.opacity,N(1)),palette:(a.palette||[L(1,0,0),L(0,1,1)]).map(e=>Q(e,L(1,1,1))),paletteOffset:Q(a.paletteOffset,N(0)),paletteInfluence:Q(a.paletteInfluence,N(.72)),accentColor:Q(a.accentColor,L(1,.45,.22)),secondaryColor:Q(a.secondaryColor,L(.8,.15,0))})),$=e=>(t,n,r,i,a={})=>_t(e,t,n,r,i,a),vt=$(`volumeCursor`),yt=$(`trail`),bt=$(`oil`),xt=$(`velocity`),St=$(`colorful`),Ct=$(`rainbowFish`),wt=$(`glaze`),Tt=$(`burn`),Et=$(`smoke`),Dt=$(`artInk`),Ot=$(`rainbowInk`),kt=$(`colorWater`),At=$(`liquidLens`),jt=(e,t)=>w(e??t),Mt=class extends x{sceneTexture;densityTexture;dyeTexture;intensityNode;opacityNode;tintNode;static get type(){return`TransparentSceneFluidOverlayNode`}constructor(e,t,n,r,i,a){super(`vec4`),this.sceneTexture=e,this.densityTexture=t,this.dyeTexture=n,this.intensityNode=r,this.opacityNode=i,this.tintNode=a}setup(e){let t=this.sceneTexture,n=this.densityTexture,r=this.dyeTexture,i=t.uvNode||k(),a=n.uvNode||k();return I(()=>{let e=t.sample(i).rgb,o=n.sample(a).b.clamp(0,1),s=r.sample(a).rgb,c=s.length().clamp(0,1),l=o.mul(c).mul(this.opacityNode).clamp(0,1),u=s.mul(this.tintNode).mul(this.intensityNode);return F(e.add(u.mul(l)),1)})()}},Nt=(e,t,n,r={})=>w(new Mt(P(e),P(t),P(n),jt(r.intensity,N(1)),jt(r.opacity,N(.8)),jt(r.tint,L(1,1,1)))),Pt=class extends x{background;density;velocity;options;static get type(){return`FluidRevealNode`}constructor(e,t,n,r){super(`vec4`),this.background=e,this.density=t,this.velocity=n,this.options=r}setup(e){let t=this.background,n=this.density,r=this.velocity,i=w(this.options.strength??N(1)),a=w(this.options.edgeStrength??N(.016)),o=w(this.options.pixelSize??N(22)),s=this.options.mode??`reveal`,c=A;return I(()=>{let e=t.uvNode||k(),l=e.sub(r.sample(r.uvNode||k()).rg.mul(a)).clamp(0,1),u=E(N(.012),N(.28),n.sample(l).b).mul(i),d=t.sample(e);if(s===`color`)return F(c(L(d.rgb.dot(L(.299,.587,.114))),d.rgb,u),d.a);if(s===`pixelate`){let n=t.sample(e.mul(o).floor().div(o));return F(c(n.rgb,d.rgb,u),d.a)}return F(c(d.rgb.mul(.1),d.rgb,u),d.a)})()}},Ft=(e,t,n,r={})=>w(new Pt(P(e),P(t),P(n),r));export{mt as C,vt as S,Tt as _,kt as a,pe as b,Dt as c,_t as d,yt as f,dt as g,st as h,bt as i,St as l,rt as m,wt as n,At as o,Ft as p,xt as r,Et as s,Ye as t,Ot as u,Ct as v,Nt as w,at as x,lt as y};