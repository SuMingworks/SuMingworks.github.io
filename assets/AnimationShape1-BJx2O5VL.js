import{B as e,Lr as t,Qn as n,Ur as r,ca as i,co as a,ea as o,lr as s,mr as c,pr as l,sa as u,sn as d,z as f}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as p,n as m,r as h}from"./VisualizationApp-DTJNNXFw.js";import{E as g,_,g as v,v as y,y as b}from"./dist-DKq6-tu0.js";import{t as x}from"./AnimationCameraControls-DRTTfE91.js";import{t as S}from"./UnrealBloomPass-BHfkQ3Z8.js";import{t as C}from"./AfterimagePass-C_7MKxON.js";import{t as w}from"./GPUComputationRenderer-CF6dX8v5.js";import{a as T,i as E,n as D,r as O,t as k}from"./GUIHelper-Cf4k5fLs.js";var A=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,premultipliedAlpha:e}),j=e=>{e.compFsMaterial.fragmentShader=`
    uniform float damp;
    uniform sampler2D tOld;
    uniform sampler2D tNew;
    varying vec2 vUv;
    void main() {
      vec4 texelOld = texture2D(tOld, vUv);
      vec4 texelNew = texture2D(tNew, vUv);
      float oldLight = max(max(texelOld.r, texelOld.g), texelOld.b);
      vec3 history = texelOld.rgb * damp * step(0.1, oldLight);
      gl_FragColor = vec4(max(texelNew.rgb, history), texelNew.a);
    }
  `,e.compFsMaterial.needsUpdate=!0},M=class{constructor(e,t={}){this.canvas=e,this._guiPreferencesLoading=!1,this._pendingParticleRebuild=!1;let n={particleSize:.3,particleGridSize:100,particleEnergyAmplification:0,particleAudioScatter:.05,particleAudio:1,particleContainment:.004,particleRotationSpeed:0,hueSpeed:.04,hueRadiusScale:.2,hueAngleScale:.15,hueAudioShift:.8,hueBrightnessScale:.3,particleBrightness:1,diskSpeed:.05,diskPulse:.03,diskKickPulse:.1,diskVariationSpeed:.02,diskHueOffset:.1,diskSaturation:1,diskHueAudioShift:.8,coreSize:.3,corePulse:.6,coreBeatPulse:.5,shellEnergyGlow:.15,bloomStrength:1.5,bloomThreshold:.9,bloomRadius:.1,bloomEnergyAmplification:.5,bloomBeatBurst:1,chromaticAmount:.0015,chromaAudio:1,afterimageDamp:.82,exposure:1.2,exposureAudio:1,audioIntensity:1,cameraPosition:{x:8,y:-20,z:8}};this.settings={...n,...t,cameraPosition:{...n.cameraPosition,...t.cameraPosition}},this.settings.particleGridSize=this.normalizeParticleGridSize(this.settings.particleGridSize),this.defaultSettings=n,this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.previousCanvasMixBlendMode=this.canvas.style.mixBlendMode,this.gpuCompute=null,this.positionVariable=null,this.velocityVariable=null,this.particleMesh=null,this.particleMaterial=null,this.core=null,this.coreShell=null,this.disk=null,this.bloomPass=null,this.afterimagePass=null,this.chromaPass=null,this.outputPass=null,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.lastTime=performance.now()*.001,this._referenceStarted=!1,this._elapsed=0,this.resetState(),this.init()}init(){try{return this.setupThreeJS(),this.setupComposer(),this.initGPUCompute(),this.initParticles(),this.activeParticleGridSize=this.settings.particleGridSize,this.syncParticleUniforms(),this.initCoreShell(),this.initCore(),this.initDisk(),this.setupGUI(),this.setupSettingsButton(),this.resizeHandler=()=>this.onWindowResize(),p(this.canvas)||window.addEventListener(`resize`,this.resizeHandler),console.log(`✅ Animation34 彩虹奇点初始化成功`),!0}catch(e){throw console.error(`❌ Animation34 初始化失败:`,e),this.dispose(),e}}setupThreeJS(){let e=this.canvas;this.scene=new u,this.camera=new t(55,h(e).width/h(e).height,.1,500),this.camera.zoom=Math.min(1,this.camera.aspect)**1.35,this.camera.updateProjectionMatrix(),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.renderer=new g({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setSize(h(e).width,h(e).height),this.renderer.setPixelRatio(m(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.outputColorSpace=n,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=this.settings.exposure,this.renderer.setClearColor(0,0),this.canvas.style.backgroundColor=`transparent`,this.canvas.style.mixBlendMode=`screen`,this.canvas.style.zIndex=`1`,this.controls=new x(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=2,this.controls.maxDistance=1/0,this.controls.rotateSpeed=.8,this.controls.zoomSpeed=1.2,this.controls.target.set(0,0,0),this.controls.update(),this.controls.saveState()}setupComposer(){let e=this.canvas;this.composer=new y(this.renderer),this.composer.addPass(new _(this.scene,this.camera)),this.bloomPass=new S(new a(h(e).width,h(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer.addPass(this.bloomPass),Object.assign(this.bloomPass.blendMaterial,A(!0)),this.afterimagePass=new C(this.settings.afterimageDamp),j(this.afterimagePass),this.composer.addPass(this.afterimagePass),this.chromaPass=new b({uniforms:{tDiffuse:{value:null},amount:{value:this.settings.chromaticAmount}},vertexShader:`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,fragmentShader:`
                uniform sampler2D tDiffuse;
                uniform float amount;
                varying vec2 vUv;
                void main() {
                    vec2 offset = vec2(amount, 0.0);
                    float r = texture2D(tDiffuse, vUv + offset).r;
                    float g = texture2D(tDiffuse, vUv).g;
                    float b = texture2D(tDiffuse, vUv - offset).b;
                    // 保留输入 alpha：透明区透出背景，避免全屏不透明
                    float a = texture2D(tDiffuse, vUv).a;
                    gl_FragColor = vec4(r, g, b, a);
                }
            `}),this.composer.addPass(this.chromaPass),this.outputPass=new v,this.composer.addPass(this.outputPass)}initGPUCompute(){let e=this.settings.particleGridSize;this.gpuCompute=new w(e,e,this.renderer);let t=this.gpuCompute.createTexture(),n=this.gpuCompute.createTexture(),r=t.image.data;for(let e=0;e<r.length;e+=4){let t=4+Math.random()*4,n=Math.random()*Math.PI*2,i=Math.acos(Math.random()*2-1);r[e+0]=t*Math.sin(i)*Math.cos(n),r[e+1]=t*Math.sin(i)*Math.sin(n),r[e+2]=t*Math.cos(i),r[e+3]=1}let i=n.image.data;for(let e=0;e<i.length;e+=4)i[e+0]=(Math.random()-.5)*.01,i[e+1]=(Math.random()-.5)*.01,i[e+2]=(Math.random()-.5)*.01,i[e+3]=1;this.positionVariable=this.gpuCompute.addVariable(`texturePosition`,`
            uniform float dt;
            void main() {
                vec2 uv = gl_FragCoord.xy / resolution.xy;
                vec4 pos = texture2D(texturePosition, uv);
                vec4 vel = texture2D(textureVelocity, uv);
                // dt 以 60fps 为基准（1.0=一帧），帧率无关
                pos.xyz += vel.xyz * 0.8 * dt;
                gl_FragColor = pos;
            }
        `,t),this.velocityVariable=this.gpuCompute.addVariable(`textureVelocity`,`
            uniform float time;
            uniform float dt;
            uniform float uAudioEnergy;
            uniform float uBass;
            uniform float uMid;
            uniform float uBeatKick;
            uniform float uContainment;
            float hash(vec3 p) {
                p = fract(p * 0.3183099 + 0.1);
                p *= 17.0;
                return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
            }
            float noise(vec3 p) {
                vec3 i = floor(p);
                vec3 f = fract(p);
                f = f * f * (3.0 - 2.0 * f);
                float n000 = hash(i);
                float n100 = hash(i + vec3(1,0,0));
                float n010 = hash(i + vec3(0,1,0));
                float n110 = hash(i + vec3(1,1,0));
                float n001 = hash(i + vec3(0,0,1));
                float n101 = hash(i + vec3(1,0,1));
                float n011 = hash(i + vec3(0,1,1));
                float n111 = hash(i + vec3(1,1,1));
                return mix(
                    mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y),
                    mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y),
                    f.z
                );
            }
            vec3 curlNoise(vec3 p) {
                float e = 0.05;
                float dx = noise(p + vec3(e,0,0)) - noise(p - vec3(e,0,0));
                float dy = noise(p + vec3(0,e,0)) - noise(p - vec3(0,e,0));
                float dz = noise(p + vec3(0,0,e)) - noise(p - vec3(0,0,e));
                return normalize(vec3(dy - dz, dz - dx, dx - dy));
            }
            void main() {
                vec2 uv = gl_FragCoord.xy / resolution.xy;
                vec4 pos = texture2D(texturePosition, uv);
                vec4 vel = texture2D(textureVelocity, uv);
                vec3 p = pos.xyz;
                // 径向单位向量（防粒子到达原点时 normalize(0) 产生 NaN 污染整个纹理）
                float pr = length(p);
                vec3 pn = pr > 0.0001 ? p / pr : vec3(0.0, 0.0, 1.0);
                // curl noise 湍流（中频增强）
                float curlStrength = 0.0015 + uMid * 0.001;
                vec3 curl = curlNoise(p * 0.4 + vec3(0.0, 0.0, time * 0.15));
                vel.xyz += curl * curlStrength * dt;
                // 向心引力（基础，近核区保持自由湍流运动，不钉死粒子）
                vel.xyz += -pn * 0.0002 * dt;
                // 远场回拉：粒子漂出 r≈7 后拉力随距离平滑增强（低音/鼓点推不散，越远拉得越狠）
                vel.xyz += -pn * smoothstep(7.0, 12.0, pr) * uContainment * dt;
                // 音频随机散射（增强：仅轻微扩散扰动，不改变云团结构）
                float scatter = uAudioEnergy * 0.02;
                vec3 rnd = vec3(
                    hash(vec3(uv, 0.0) + time * 0.5),
                    hash(vec3(uv, 1.0) + time * 0.5),
                    hash(vec3(uv, 2.0) + time * 0.5)
                ) * 2.0 - 1.0;
                vel.xyz += rnd * scatter * dt;
                // 低音径向呼吸（增强：柔和向外呼吸，幅度与向心引力同级，靠引力回弹）
                vel.xyz += pn * uBass * 0.0005 * dt;
                // 鼓点爆发（增强：瞬态向外脉动，快速衰减，不累积外推）
                vel.xyz += pn * uBeatKick * 0.003 * dt;
                if (pr > 12.0) {
                    vel.xyz -= pn * 0.003 * dt;
                }
                // 阻尼指数化，保证不同帧率下衰减速率一致
                vel.xyz *= pow(0.995, dt);
                gl_FragColor = vel;
            }
        `,n),this.gpuCompute.setVariableDependencies(this.positionVariable,[this.positionVariable,this.velocityVariable]),this.gpuCompute.setVariableDependencies(this.velocityVariable,[this.positionVariable,this.velocityVariable]),this.velocityVariable.material.uniforms.time={value:0},this.positionVariable.material.uniforms.dt={value:1},this.velocityVariable.material.uniforms.dt={value:1},this.velocityVariable.material.uniforms.uAudioEnergy={value:0},this.velocityVariable.material.uniforms.uBass={value:0},this.velocityVariable.material.uniforms.uMid={value:0},this.velocityVariable.material.uniforms.uBeatKick={value:0},this.velocityVariable.material.uniforms.uContainment={value:this.settings.particleContainment};let a=this.gpuCompute.init();if(a)throw Error(`GPU Compute 初始化失败: ${a}`)}initParticles(){let t=this.settings.particleGridSize,n=t*t,a=new e,o=new Float32Array(n*3),s=new Float32Array(n*2),c=0,l=0;for(let e=0;e<t;e++)for(let n=0;n<t;n++)o[c++]=0,o[c++]=0,o[c++]=0,s[l++]=n/(t-1),s[l++]=e/(t-1);a.setAttribute(`position`,new f(o,3)),a.setAttribute(`uv`,new f(s,2)),this.particleMaterial=new i({transparent:!0,depthWrite:!1,...A(),uniforms:{time:{value:0},energy:{value:0},texturePosition:{value:null},uParticleSize:{value:this.settings.particleSize},uPointScale:{value:1},uEnergyAmplification:{value:this.settings.particleEnergyAmplification},uHueSpeed:{value:this.settings.hueSpeed},uHueRadiusScale:{value:this.settings.hueRadiusScale},uHueAngleScale:{value:this.settings.hueAngleScale},uHueAudioShift:{value:this.settings.hueAudioShift},uHueBrightness:{value:0},uHueBrightnessScale:{value:this.settings.hueBrightnessScale},uBrightness:{value:1}},vertexShader:`
                uniform sampler2D texturePosition;
                uniform float time;
                uniform float energy;
                uniform float uParticleSize;
                uniform float uPointScale;
                uniform float uEnergyAmplification;
                uniform float uHueSpeed;
                uniform float uHueRadiusScale;
                uniform float uHueAngleScale;
                uniform float uHueAudioShift;
                uniform float uHueBrightness;
                uniform float uHueBrightnessScale;
                varying float vDist;
                varying vec3 vColor;

                void main() {
                    vec4 pos = texture2D(texturePosition, uv);
                    vec3 p = pos.xyz;
                    vDist = length(p);

                    float hue = fract(vDist * uHueRadiusScale + atan(p.y, p.x) * uHueAngleScale + time * uHueSpeed + energy * uHueAudioShift + uHueBrightness * uHueBrightnessScale);
                    vec3 color = clamp(abs(mod(hue * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
                    vColor = color;

                    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                    gl_PointSize = (uParticleSize + min(energy * uEnergyAmplification, uParticleSize * 10.0)) * (300.0 / -mvPosition.z) * uPointScale;
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,fragmentShader:`
                uniform float uBrightness;
                varying vec3 vColor;
                void main() {
                    vec2 c = gl_PointCoord - 0.5;
                    float d = length(c);
                    float alpha = 1.0 - smoothstep(0.0, 0.5, d);
                    gl_FragColor = vec4(vColor * uBrightness, alpha);
                }
            `}),this.particleMesh=new r(a,this.particleMaterial),this.particleMesh.frustumCulled=!1,this.scene.add(this.particleMesh)}syncParticleUniforms(){this.particleMaterial&&(this.particleMaterial.uniforms.uParticleSize.value=this.settings.particleSize,this.particleMaterial.uniforms.uEnergyAmplification.value=this.settings.particleEnergyAmplification,this.particleMaterial.uniforms.uHueSpeed.value=this.settings.hueSpeed,this.particleMaterial.uniforms.uHueRadiusScale.value=this.settings.hueRadiusScale,this.particleMaterial.uniforms.uHueAngleScale.value=this.settings.hueAngleScale,this.particleMaterial.uniforms.uHueAudioShift.value=this.settings.hueAudioShift,this.particleMaterial.uniforms.uHueBrightnessScale.value=this.settings.hueBrightnessScale)}reinitParticleSystem(){if(this._guiPreferencesLoading){this._pendingParticleRebuild=!0;return}let e={gpuCompute:this.gpuCompute,positionVariable:this.positionVariable,velocityVariable:this.velocityVariable,particleMesh:this.particleMesh,particleMaterial:this.particleMaterial};this.gpuCompute=null,this.particleMesh=null,this.particleMaterial=null;try{this.initGPUCompute(),this.initParticles(),this.syncParticleUniforms()}catch(t){this.disposeParticleResources(this.particleMesh,this.particleMaterial,this.gpuCompute),Object.assign(this,e),this.settings.particleGridSize=this.activeParticleGridSize,this.syncParticleGridControls(),console.error(`彩虹奇点粒子重建失败:`,t);return}this.activeParticleGridSize=this.settings.particleGridSize,this.syncParticleGridControls(),this.disposeParticleResources(e.particleMesh,e.particleMaterial,e.gpuCompute)}disposeParticleResources(e,t,n){e&&(this.scene.remove(e),e.geometry.dispose()),t?.dispose(),n?.dispose()}normalizeParticleGridSize(e){return Number.isFinite(e)?s.clamp(Math.round(e),32,512):100}syncParticleGridControls(){this.particleCountController&&(this.particleCountController.object.particleCount=this.settings.particleGridSize**2,this.particleCountController.updateDisplay(),this.particleGridController.updateDisplay())}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingParticleRebuild=!1}endGuiPreferencesLoad(e=!0){let t=this._pendingParticleRebuild;this._guiPreferencesLoading=!1,this._pendingParticleRebuild=!1,e&&t&&this.reinitParticleSystem(),this.syncParticleGridControls()}initCoreShell(){let e=new d(1.8,4),t=new i({transparent:!0,depthWrite:!1,...A(),uniforms:{time:{value:0}},vertexShader:`
                uniform float time;
                varying vec3 vNormal;
                void main() {
                    // 法线转视图空间，保证 fresnel 按屏幕轮廓计算（旋转时不漂移）
                    vNormal = normalize(normalMatrix * normal);
                    vec3 p = position;
                    p += normal * sin(time * 2.0 + position.y * 8.0) * 0.05;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
                }
            `,fragmentShader:`
                uniform float time;
                varying vec3 vNormal;
                void main() {
                    float fresnel = pow(1.0 - abs(vNormal.z), 3.0);
                    vec3 color = mix(vec3(0.2, 0.6, 1.0), vec3(1.0, 0.2, 1.0), fresnel);
                    gl_FragColor = vec4(color, fresnel * 0.8);
                }
            `});this.coreShell=new l(e,t),this.scene.add(this.coreShell)}initCore(){this.core=new l(new d(1,8),new c({color:16777215,transparent:!0,...A(),depthWrite:!1})),this.scene.add(this.core)}initDisk(){let e=new o(2.5,6,96),t=new i({transparent:!0,side:2,...A(),uniforms:{time:{value:0},uDiskSpeed:{value:this.settings.diskSpeed},uDiskHueOffset:{value:this.settings.diskHueOffset},uDiskSaturation:{value:this.settings.diskSaturation},uDiskHueAudioShift:{value:this.settings.diskHueAudioShift},uAudioEnergy:{value:0}},vertexShader:`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,fragmentShader:`
                uniform float time;
                uniform float uDiskSpeed;
                uniform float uDiskHueOffset;
                uniform float uDiskSaturation;
                uniform float uDiskHueAudioShift;
                uniform float uAudioEnergy;
                varying vec2 vUv;
                vec3 hsv2rgb(vec3 c) {
                    vec4 K = vec4(1., 2./3., 1./3., 3.);
                    vec3 p = abs(fract(c.xxx + K.xyz) * 6. - K.www);
                    return c.z * mix(K.xxx, clamp(p - K.xxx, 0., 1.), c.y);
                }
                void main() {
                    float hue = fract(vUv.x + time * uDiskSpeed + uDiskHueOffset + uAudioEnergy * uDiskHueAudioShift);
                    vec3 color = hsv2rgb(vec3(hue, uDiskSaturation, 1.0));
                    float alpha = sin(vUv.x * 40.0 + time * 6.0) * 0.5 + 0.5;
                    gl_FragColor = vec4(color, alpha * 0.7);
                }
            `});this.disk=new l(e,t),this.disk.rotation.x=Math.PI*.35,this.scene.add(this.disk)}setupGUI(){this.guiContainer=O(`Animation34-gui-container`),document.body.appendChild(this.guiContainer),k(`Animation34-gui-container`);let e={particleCount:this.settings.particleGridSize*this.settings.particleGridSize};this.gui=new T({title:`1.彩虹奇点`,container:this.guiContainer}),this.gui.hide();let t=this.gui.addFolder(`粒子系统`);t.add(this.settings,`particleSize`,.01,20,.01).name(`粒子大小`).onChange(e=>{this.syncParticleUniforms()}),this.particleGridController=t.add(this.settings,`particleGridSize`,32,512,1).name(`粒子网格(×)`).onFinishChange(()=>{this.reinitParticleSystem()}),this.particleCountController=t.add(e,`particleCount`,1024,262144,1).name(`粒子数量`).onFinishChange(e=>{this._guiPreferencesLoading||(this.settings.particleGridSize=this.normalizeParticleGridSize(Math.sqrt(e)),this.reinitParticleSystem())}),t.add(this.settings,`particleAudio`,0,2,.01).name(`音频响应强度`),t.add(this.settings,`particleAudioScatter`,0,2,.01).name(`音频散射`),t.add(this.settings,`particleRotationSpeed`,0,.3,.001).name(`旋转速度`),t.add(this.settings,`hueSpeed`,0,.2,.001).name(`色彩流速`).onChange(e=>{this.syncParticleUniforms()}),t.add(this.settings,`hueAudioShift`,0,1,.01).name(`音频色变`).onChange(e=>{this.syncParticleUniforms()}),t.add(this.settings,`particleBrightness`,.1,3,.05).name(`粒子亮度`).onChange(e=>{this.particleMaterial.uniforms.uBrightness.value=e}),t.open();let n=this.gui.addFolder(`🌀 吸积盘`);n.add(this.settings,`diskSpeed`,0,.2,.001).name(`旋转速度`),n.add(this.settings,`diskPulse`,0,.5,.01).name(`低频脉冲`),n.add(this.settings,`diskKickPulse`,0,2,.01).name(`鼓点脉冲`),n.add(this.settings,`diskHueOffset`,0,1,.01).name(`色相偏移`),n.add(this.settings,`diskSaturation`,0,1,.01).name(`饱和度`),n.add(this.settings,`diskHueAudioShift`,0,1,.01).name(`音频色变`),n.open();let r=this.gui.addFolder(`奇点核心`);r.add(this.settings,`coreSize`,.1,5,.1).name(`核心大小`),r.add(this.settings,`corePulse`,0,2,.05).name(`低频脉动`),r.add(this.settings,`coreBeatPulse`,0,2,.01).name(`鼓点/强拍脉动`),r.open();let i=this.gui.addFolder(`泛光效果`);i.add(this.settings,`bloomStrength`,0,10,.1).name(`泛光强度`).onChange(e=>{this.bloomPass.strength=e}),i.add(this.settings,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>{this.bloomPass.threshold=e}),i.add(this.settings,`bloomRadius`,0,1,.01).name(`泛光范围`).onChange(e=>{this.bloomPass.radius=e}),i.add(this.settings,`bloomEnergyAmplification`,0,5,.1).name(`泛光音频响应`),i.add(this.settings,`bloomBeatBurst`,0,5,.1).name(`泛光鼓点爆发`),i.add(this.settings,`chromaticAmount`,0,.01,1e-4).name(`色差量`),i.add(this.settings,`chromaAudio`,0,3,.1).name(`色差音频响应`),i.add(this.settings,`afterimageDamp`,.8,1,.001).name(`残影衰减`).onChange(e=>{this.afterimagePass.uniforms.damp.value=e}),i.add(this.settings,`exposure`,.5,3,.05).name(`基础曝光`).onChange(e=>{this.renderer.toneMappingExposure=e}),i.add(this.settings,`exposureAudio`,0,2,.05).name(`曝光音频响应`),i.open();let a=this.gui.addFolder(`音频响应`);a.add(this.settings,`audioIntensity`,0,2,.05).name(`音频灵敏度`),a.open()}setupSettingsButton(){this.settingsButton=E(`Animation34-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}render(){let e=performance.now()*.001,t=1/60,n=e-this.lastTime;if(typeof document<`u`&&document.hidden||n<0||n>=.25){this.lastTime=e;return}let r=Math.floor((n+1e-9)/t);r>2&&(this.lastTime+=(r-2)*t);for(let e=0;e<Math.min(r,2);e++){this.lastTime+=t;let e=this._referenceStarted?t:.033;this._referenceStarted=!0,this.renderReferenceStep(e)}}renderReferenceStep(e){this._elapsed+=e;let t=this._elapsed,n=this.settings.audioIntensity,r=this.energy*n,i=this.bass*n,a=this.mid*n,o=this.kick*n,c=this.snare*n,l=this.high*n,u=this.motion*n,d=this.variation*n,f=this.brightness*n,p=this.downbeat*n;if(this.gpuCompute&&this.positionVariable&&this.velocityVariable){let n=e*60;this.velocityVariable.material.uniforms.time.value=t,this.positionVariable.material.uniforms.dt.value=n,this.velocityVariable.material.uniforms.dt.value=n,this.velocityVariable.material.uniforms.uAudioEnergy.value=r*this.settings.particleAudioScatter*(.6+u*.8),this.velocityVariable.material.uniforms.uBass.value=i*this.settings.particleAudio*.5,this.velocityVariable.material.uniforms.uMid.value=a*this.settings.particleAudio*.4,this.velocityVariable.material.uniforms.uBeatKick.value=o*this.settings.particleAudio*.6,this.velocityVariable.material.uniforms.uContainment.value=this.settings.particleContainment,this.gpuCompute.compute()}if(this.particleMesh&&this.gpuCompute&&(this.particleMesh.rotation.y+=e*this.settings.particleRotationSpeed,this.particleMaterial.uniforms.texturePosition.value=this.gpuCompute.getCurrentRenderTarget(this.positionVariable).texture,this.particleMaterial.uniforms.time.value=t,this.particleMaterial.uniforms.energy.value=r,this.particleMaterial.uniforms.uHueBrightness.value=f,this.particleMaterial.uniforms.uBrightness.value=this.settings.particleBrightness),this.core){let e=o*this.settings.coreBeatPulse+p*this.settings.coreBeatPulse*.6,n=this.settings.coreSize*(1+i*this.settings.corePulse+Math.sin(t*2)*.05+e);this.core.scale.setScalar(n)}if(this.coreShell){this.coreShell.material.uniforms.time.value=t;let n=1+r*this.settings.shellEnergyGlow;this.coreShell.scale.setScalar(this.settings.coreSize*n),this.coreShell.rotation.y+=e*.1,this.coreShell.rotation.x+=e*.05}if(this.disk){this.disk.material.uniforms.time.value=t,this.disk.material.uniforms.uDiskSpeed.value=this.settings.diskSpeed,this.disk.material.uniforms.uDiskHueOffset.value=this.settings.diskHueOffset,this.disk.material.uniforms.uDiskSaturation.value=this.settings.diskSaturation,this.disk.material.uniforms.uDiskHueAudioShift.value=this.settings.diskHueAudioShift,this.disk.material.uniforms.uAudioEnergy.value=r,this.disk.rotation.z+=e*(.1+d*this.settings.diskVariationSpeed);let n=1+i*this.settings.diskPulse+o*this.settings.diskKickPulse;this.disk.scale.setScalar(n)}if(this.bloomPass.strength=this.settings.bloomStrength+r*this.settings.bloomEnergyAmplification+(o+c*.5)*this.settings.bloomBeatBurst,this.renderer.toneMappingExposure=this.settings.exposure+(r*.8+o*.3)*this.settings.exposureAudio,this.chromaPass.uniforms.amount.value=this.settings.chromaticAmount+(r*.01+c*.008+l*.008)*this.settings.chromaAudio,this.controls.update(),this.particleMaterial){let{width:e,height:t}=h(this.canvas),n=Math.min(e,16/9*t),r=s.clamp(n/1920,.45,1);this.particleMaterial.uniforms.uPointScale.value=r*this.renderer.getPixelRatio()}this.composer.render()}onWindowResize(){let e=this.canvas,t=h(e).width,n=h(e).height;this.camera.aspect=t/n,this.camera.zoom=Math.min(1,this.camera.aspect)**1.35,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n),this.composer.setSize(t,n)}updateWithAudioData(e){let t=e?.audioFeature?.animation;!t||e.isPlaying===!1?this.resetState():(this.bass=t.bass||0,this.mid=t.mid||0,this.high=t.high||0,this.energy=t.energy||0,this.kick=t.kick||0,this.snare=t.snare||0,this.motion=t.motion||0,this.brightness=t.brightness||0,this.variation=t.variation||0,this.downbeat=+!!t.isDownbeat)}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){let t={...this.settings.cameraPosition,...e.cameraPosition};Object.assign(this.settings,e,{cameraPosition:t}),e.cameraPosition&&(this.camera.position.set(t.x,t.y,t.z),this.controls.update()),e.bloomStrength!==void 0&&(this.bloomPass.strength=e.bloomStrength),e.bloomThreshold!==void 0&&(this.bloomPass.threshold=e.bloomThreshold),e.bloomRadius!==void 0&&(this.bloomPass.radius=e.bloomRadius),e.afterimageDamp!==void 0&&(this.afterimagePass.uniforms.damp.value=e.afterimageDamp),this.syncParticleUniforms(),e.particleGridSize!==void 0&&(this.settings.particleGridSize=this.normalizeParticleGridSize(e.particleGridSize),this.reinitParticleSystem())}resetState(){this.bass=0,this.mid=0,this.high=0,this.energy=0,this.kick=0,this.snare=0,this.motion=0,this.brightness=0,this.variation=0,this.downbeat=0}resetGuiCamera(){if(!this.camera||!this.controls)return;let e=this.defaultSettings.cameraPosition;this.settings.cameraPosition={...e},this.camera.position.set(e.x,e.y,e.z),this.controls.target.set(0,0,0),this.controls.update()}dispose(){D(this.settingsButton,this.guiContainer,this.gui),this.settingsButton=null,this.resizeHandler&&=(window.removeEventListener(`resize`,this.resizeHandler),null),this.disposeParticleResources(this.particleMesh,this.particleMaterial,this.gpuCompute),this.particleMesh=null,this.particleMaterial=null,this.gpuCompute=null,this.positionVariable=null,this.velocityVariable=null,this.coreShell&&=(this.scene.remove(this.coreShell),this.coreShell.geometry.dispose(),this.coreShell.material.dispose(),null),this.disk&&=(this.scene.remove(this.disk),this.disk.geometry.dispose(),this.disk.material.dispose(),null),this.core&&=(this.scene.remove(this.core),this.core.geometry.dispose(),this.core.material.dispose(),null),this.composer&&this.composer.dispose(),this.outputPass?.dispose(),this.outputPass=null,this.chromaPass&&=(this.chromaPass.dispose(),null),this.afterimagePass&&=(this.afterimagePass.dispose(),null),this.bloomPass&&=(this.bloomPass.dispose(),null),this.controls&&=(this.controls.dispose(),null),this.renderer&&this.renderer.dispose(),this.canvas.style.mixBlendMode=this.previousCanvasMixBlendMode,console.log(`✅ Animation34 彩虹奇点资源已清理`)}getAudioDataForUI(){return{bass:this.bass,mid:this.mid,high:this.high}}playAudio(){console.log(`音频播放由系统控制`)}pauseAudio(){console.log(`音频暂停由系统控制`)}};export{M as default};