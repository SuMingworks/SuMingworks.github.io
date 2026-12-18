import{B as e,K as t,Lr as n,Qn as r,Ur as i,Wr as a,ca as o,co as s,lr as c,sa as l,z as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as d,n as f,r as p}from"./VisualizationApp-DTJNNXFw.js";import{E as m,_ as h,g,v as _}from"./dist-DKq6-tu0.js";import{t as v}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as y,i as b,n as x,r as S,t as C}from"./GUIHelper-Cf4k5fLs.js";var w=class{constructor(e,t={}){this.canvas=e,this.isMobileDevice=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1024,this.particleCountLimit=this.isMobileDevice?16e3:3e4,this.requestPixelRatio=()=>Math.min(window.devicePixelRatio||1,this.isMobileDevice?.85:2);let n={lyricsText:``,particleCount:this.isMobileDevice?12e3:22e3,particleSize:.5,transitionSpeed:.2,rotationEnabled:!1,textScale:1,graphicPosition:`center`,cameraPosition:{x:0,y:0,z:150},bloomStrength:.1,bloomRadius:.6,bloomThreshold:.9,particleJitter:.03,emissionStrength:1,enableBloom:!0,particleBrightness:1,colorMode:5};this.settings={...n,...t},this.positionOptions={center:{name:`居中`,offsetX:0,offsetY:0},"top-left":{name:`左上角`,offsetX:-.25,offsetY:.25},"top-right":{name:`右上角`,offsetX:.25,offsetY:.25},"bottom-left":{name:`左下角`,offsetX:-.25,offsetY:-.25},"bottom-right":{name:`右下角`,offsetX:.25,offsetY:-.25},fullscreen:{name:`全屏`,offsetX:0,offsetY:0}},this.scene=null,this.camera=null,this.renderer=null,this.particles=null,this.composer=null,this.bloomPass=null,this.previousCanvasMixBlendMode=this.canvas.style.mixBlendMode,this.lyricsCoords=[],this.animTime=0,this.transitionMultiplier=1,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.bass=0,this.mid=0,this.high=0,this.beat=null,this.hasAudioData=!1,this.isPlaying=!0,this.motion=0,this.variation=0,this.brightness=0,this.percussive=0,this.smoothness=0,this.isDownbeat=!1,this.isMusicPaused=!1,this._disposed=!1,this._lyricsPatched=!1,this._initTimeoutId=null,this._rawLyricsText=``,this._lyricsRequestId=0,this.sampleCanvas=null,this.sampleContext=null,this._guiPreferencesLoading=!1,this._guiPreferencesStart=null,this._rotationLastTime=null,this._onRotationVisibilityChange=()=>{this._rotationLastTime=null,this._bloomAccumulator=0},document.addEventListener(`visibilitychange`,this._onRotationVisibilityChange),this.initPromise=this.init(),this.initPromise.catch(e=>console.error(`AnimationTypography1 初始化失败:`,e))}async init(){return await this.setupThreeJS(),this._disposed||(this.setupSampleCanvas(),await this.createGPUParticleSystem(),this._disposed)||(await this.updateWithLyrics(this.settings.lyricsText,!0),this._disposed)?!1:(this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),this.initLyricsIntegration(),!0)}setupSampleCanvas(){this.sampleCanvas=document.createElement(`canvas`),this.sampleContext=this.sampleCanvas.getContext(`2d`,{willReadFrequently:!0}),this.sampleContext||console.warn(`无法获取Canvas 2D上下文，回退到传统方法`)}async setupThreeJS(){let e=p(this.canvas);if(this.stageWidth=e.width,this.stageHeight=e.height,!this.checkWebGLSupport())throw Error(`WebGL不支持或已禁用`);this.scene=new l,this.camera=new n(75,e.width/e.height,.1,1e3),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z);try{this.renderer=new m({canvas:this.canvas,antialias:!1,alpha:!0,powerPreference:`default`,preserveDrawingBuffer:!1})}catch(e){console.warn(`WebGL渲染器创建失败，尝试回退配置:`,e),this.renderer=new m({canvas:this.canvas,alpha:!0})}this.renderer.setSize(e.width,e.height),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(f(this.canvas,this.requestPixelRatio)),this.renderer.outputColorSpace=r,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.mixBlendMode=`screen`,this.canvas.style.zIndex=`1`}checkWebGLSupport(){try{let e=document.createElement(`canvas`),t=e.getContext(`webgl`)||e.getContext(`experimental-webgl`);if(!t)return console.error(`❌ WebGL不支持`),!1;let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),r=t.getParameter(t.MAX_TEXTURE_SIZE);return n<8&&(console.warn(`⚠️ WebGL顶点属性数量不足，调整粒子配置`),this.settings.particleCount=Math.min(this.settings.particleCount,3e3)),r<2048&&(console.warn(`⚠️ WebGL纹理尺寸限制，调整Bloom效果`),this.settings.bloomStrength=Math.min(this.settings.bloomStrength,.3)),!0}catch(e){return console.error(`❌ WebGL能力检测失败:`,e),!1}}setupPostProcessing(){let e=this.canvas;this.composer=new _(this.renderer);let t=new h(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new v(new s(p(e).width,p(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.bloomPass.enabled=this.settings.enableBloom,this.composer.addPass(this.bloomPass),Object.assign(this.bloomPass.blendMaterial,this.getTransparentLightBlending(!0)),this.composer.addPass(new g)}getTransparentLightBlending(e=!1){return{blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,premultipliedAlpha:e}}createGPUParticleMaterial(){try{let e=new o({uniforms:{time:{value:0},transitionSpeed:{value:this.settings.transitionSpeed},particleJitter:{value:this.settings.particleJitter*.5},pixelRatio:{value:this.renderer.getPixelRatio()},textMode:{value:0},pointSpacing:{value:2},emissionStrength:{value:this.settings.emissionStrength},bass:{value:0},mid:{value:0},high:{value:0},motion:{value:0},variation:{value:0},brightness:{value:0},percussive:{value:0},size:{value:this.settings.particleSize},colorMode:{value:this.settings.colorMode},uBrightness:{value:1},uSmoothness:{value:.5}},vertexShader:`
            attribute vec3 originalPosition;
            attribute vec3 targetPosition;
            attribute vec3 particleState;
            attribute float textAnchor;
            
            uniform float transitionSpeed;
            uniform float time;
            uniform float particleJitter;
            uniform float pixelRatio;
            uniform float textMode;
            uniform float pointSpacing;
            uniform float emissionStrength;
            uniform float bass;
            uniform float mid;
            uniform float high;
            uniform float motion;
            uniform float variation;
            uniform float brightness;
            uniform float percussive;
            uniform float size;
            uniform int colorMode;
            
            varying vec3 vColor;
            varying float vAlpha;
            
            void main() {
                float delay = particleState.y;
                float animTime = max(0.0, time - delay);
                float progress = min(1.0, animTime * transitionSpeed * (0.5 + particleState.x));
                
                float audioEffect = bass * 0.3 + mid * 0.2 + high * 0.1;
                float settled = smoothstep(0.6, 1.0, progress);
                float jitter = (particleJitter + motion * 0.08 + percussive * 0.05) * (1.0 + audioEffect * 2.0);
                jitter *= mix(1.0, 0.35, settled);
                jitter *= mix(1.0, mix(1.0, 0.0, textAnchor), textMode * settled);
                
                float easeProgress = progress * (2.0 - progress);
                vec3 finalPosition = mix(originalPosition, targetPosition, easeProgress);
                
                float randomOffset = sin(dot(originalPosition, vec3(12.9898, 78.233, 45.164)) * 43758.5453);
                vec3 jitterOffset = vec3(
                    sin(time * 2.0 + randomOffset * 10.0) * jitter,
                    cos(time * 1.5 + randomOffset * 8.0) * jitter,
                    0.0
                );
                
                finalPosition = finalPosition + jitterOffset;
                
                // 部分粒子汇聚后向外散发再收回
                float emitSeed = particleState.z;
                float shouldEmit = step(0.8, emitSeed);         // 约20%的粒子参与
                float emitAngle = time * 0.15 + emitSeed * 15.0;
                float emitDist = sin(time * 0.4 + emitSeed * 10.0) * (14.0 + variation * 20.0);
                // 成字后仅保留约 5% 粒子的短距离游离。
                float settledEmit = step(0.95, emitSeed) * 0.12;
                emitDist = max(0.0, emitDist) * mix(shouldEmit, settledEmit, settled);
                emitDist *= 1.0 - textAnchor * textMode * settled;
                float emissionFade = 1.0;
                float emissionTravel = 0.0;
                if (textMode > 0.5) {
                    // 内部约 30% 的粒子错峰向外飘散，轮廓仍固定在笔画上。
                    float emitting = step(0.7, emitSeed) * (1.0 - textAnchor) * settled;
                    float phase = fract(time * 0.24 + emitSeed * 17.31);
                    emissionTravel = smoothstep(0.15, 1.0, phase) * emitting;
                    emitDist = emissionTravel * (18.0 + variation * 16.0 + bass * 8.0) * emissionStrength;
                    // 周期末消失后归位，避免从远处突然跳回字面。
                    emissionFade = 1.0 - smoothstep(0.65, 1.0, phase) * emitting * min(1.0, emissionStrength);
                }
                finalPosition += vec3(
                    cos(emitAngle) * emitDist,
                    sin(emitAngle * 1.3) * emitDist * 0.8,
                    cos(emitAngle * 0.6 + emitSeed * 5.0) * emitDist * 0.3
                );
                
                float centerDist = length(targetPosition);
                float edgeFactor = smoothstep(0.0, 100.0, centerDist);
                
                // 七彩效果模式（每个模式都是七彩，但表现方式不同）
                vec3 audioColor;
                
                if (colorMode == 0) {
                    // 模式1：基础七彩 - 音频频率直接映射到彩虹色
                    float hue = (bass * 0.3 + mid * 0.4 + high * 0.3) * 6.0;
                    audioColor = vec3(
                        abs(sin(hue + time * 0.5)) * 1.0,
                        abs(sin(hue + 2.0 + time * 0.5)) * 1.0,
                        abs(sin(hue + 4.0 + time * 0.5)) * 1.0
                    );
                } else if (colorMode == 1) {
                    // 模式2：流动七彩 - 随时间流动的彩虹效果
                    float hue = (bass * 0.2 + mid * 0.3 + high * 0.5) * 6.0 + time * 2.0;
                    audioColor = vec3(
                        abs(sin(hue)) * 1.2,
                        abs(sin(hue + 2.0)) * 1.0,
                        abs(sin(hue + 4.0)) * 0.8
                    );
                } else if (colorMode == 2) {
                    // 模式3：粒子七彩 - 每个粒子有独立彩虹色
                    float particleHue = sin(dot(originalPosition, vec3(12.9898, 78.233, 45.164)) * 43758.5453) * 6.0;
                    float audioHue = (bass + mid + high) * 2.0 + time * 1.5;
                    audioColor = vec3(
                        abs(sin(particleHue + audioHue)) * 1.0,
                        abs(sin(particleHue + audioHue + 2.0)) * 1.0,
                        abs(sin(particleHue + audioHue + 4.0)) * 1.0
                    );
                } else if (colorMode == 3) {
                    // 模式4：脉冲七彩 - 音频脉冲驱动的彩虹
                    float pulse = bass * 2.0 + mid * 1.5 + high * 1.0;
                    float hue = (sin(time * 3.0) * 0.5 + 0.5) * 6.0 + pulse * 2.0;
                    audioColor = vec3(
                        abs(sin(hue)) * (1.0 + pulse * 0.5),
                        abs(sin(hue + 2.0)) * (1.0 + pulse * 0.3),
                        abs(sin(hue + 4.0)) * (1.0 + pulse * 0.2)
                    );
                } else if (colorMode == 4) {
                    // 模式5：分层七彩 - 不同频率层显示不同彩虹段
                    float bassHue = bass * 6.0;
                    float midHue = mid * 6.0 + 2.0;
                    float highHue = high * 6.0 + 4.0;
                    audioColor = vec3(
                        (abs(sin(bassHue)) + abs(sin(midHue)) * 0.5 + abs(sin(highHue)) * 0.3) * 0.8,
                        (abs(sin(bassHue + 1.0)) + abs(sin(midHue + 1.0)) * 0.7 + abs(sin(highHue + 1.0)) * 0.5) * 0.8,
                        (abs(sin(bassHue + 2.0)) + abs(sin(midHue + 2.0)) * 0.3 + abs(sin(highHue + 2.0)) * 0.7) * 0.8
                    );
                } else if (colorMode == 5) {
                    // 模式6：旋转七彩 - 旋转的彩虹色环
                    float angle = atan(targetPosition.y, targetPosition.x);
                    float radius = length(targetPosition.xy);
                    float hue = (angle / 3.14159 + 1.0) * 3.0 + time * 2.0 + (bass + mid + high) * 2.0;
                    audioColor = vec3(
                        abs(sin(hue)) * (1.0 - radius * 0.005),
                        abs(sin(hue + 2.0)) * (1.0 - radius * 0.005),
                        abs(sin(hue + 4.0)) * (1.0 - radius * 0.005)
                    );
                } else if (colorMode == 6) {
                    // 模式7：爆炸七彩 - 从中心向外扩散的彩虹
                    float dist = length(targetPosition);
                    float hue = (dist * 0.02 + time * 3.0 + (bass + mid + high) * 3.0) * 6.0;
                    audioColor = vec3(
                        abs(sin(hue)) * (1.0 - dist * 0.003),
                        abs(sin(hue + 2.0)) * (1.0 - dist * 0.003),
                        abs(sin(hue + 4.0)) * (1.0 - dist * 0.003)
                    );
                } else {
                    // 兜底：默认七彩
                    float hue = (bass * 0.3 + mid * 0.4 + high * 0.3) * 6.0;
                    audioColor = vec3(
                        abs(sin(hue + time * 0.5)),
                        abs(sin(hue + 2.0 + time * 0.5)),
                        abs(sin(hue + 4.0 + time * 0.5))
                    );
                }
                
                // 亮度增强：频谱亮度高时颜色更鲜艳
                audioColor *= (0.8 + brightness * 0.4);
                
                // 七彩效果的边缘渐变（统一处理，保持七彩特性）
                vec3 centerColor = audioColor;
                vec3 edgeColor = audioColor * 0.6; // 边缘颜色稍微暗淡，保持七彩特性
                
                vColor = mix(centerColor, edgeColor, edgeFactor);
                if (textMode > 0.5) vColor = max(vColor, vec3(0.12)) * 1.8;
                
                float distanceFade = 1.0 - smoothstep(0.0, 250.0, centerDist);
                float audioFade = 0.8 + (bass + mid + high) * 0.3;
                vAlpha = min(1.0, distanceFade * audioFade);
                vAlpha *= emissionFade;
                
                float sizeMultiplier = 1.0 + (bass * 0.5 + mid * 0.3 + high * 0.2);
                
                vec4 mvPosition = modelViewMatrix * vec4(finalPosition, 1.0);
                gl_PointSize = size * sizeMultiplier * pixelRatio * (300.0 / -mvPosition.z);
                if (textMode > 0.5) {
                    float pulse = 1.0 + audioEffect * 0.12;
                    gl_PointSize = pointSpacing * 0.95 * (size / 0.6) * pulse * pixelRatio;
                    gl_PointSize *= 1.0 + emissionTravel * min(1.0, emissionStrength) * 0.65;
                }
                gl_Position = projectionMatrix * mvPosition;
            }
        `,fragmentShader:`
            varying vec3 vColor;
            varying float vAlpha;
            
            uniform float uBrightness;
            uniform float uSmoothness;
            
            void main() {
                // 圆形粒子
                vec2 uv = gl_PointCoord - vec2(0.5);
                float dist = length(uv);
                
                if (dist > 0.5) {
                    discard;
                }
                
                // 柔和边缘（受 smoothness 控制：值越大边缘越柔和）
                float edgeStart = 0.5 - uSmoothness * 0.2;
                float alpha = vAlpha * (1.0 - smoothstep(edgeStart, 0.5, dist));
                
                // 添加中心亮点
                float highlight = 1.0 - smoothstep(0.0, 0.3, dist);
                vec3 finalColor = vColor * (1.0 + highlight * 0.5);
                
                gl_FragColor = vec4(finalColor * uBrightness, alpha);
            }
        `,transparent:!0,depthWrite:!1,...this.getTransparentLightBlending()});return e.defaultAttributeValues.textAnchor=[0],e}catch(e){throw console.error(`❌ 自定义Shader材质创建失败:`,e),e}}async createGPUParticleSystem(){this.particles&&=(this.scene.remove(this.particles),this.particles.geometry&&this.particles.geometry.dispose(),this.particles.material&&(this.particles.material.map?.dispose(),this.particles.material.dispose()),null),this.settings.particleCount=c.clamp(Math.floor(this.settings.particleCount)||1e3,1e3,this.particleCountLimit);try{let t=new e,n=new Float32Array(this.settings.particleCount*3),r=new Float32Array(this.settings.particleCount*3),a=new Float32Array(this.settings.particleCount*3),o=new Float32Array(this.settings.particleCount*3);for(let e=0;e<this.settings.particleCount;e++){let t=e*3,i=(Math.random()-.5)*500,s=(Math.random()-.5)*500,c=(Math.random()-.5)*500;n[t]=i,n[t+1]=s,n[t+2]=c,r[t]=i,r[t+1]=s,r[t+2]=c,a[t]=i,a[t+1]=s,a[t+2]=c,o[t]=.5+Math.random()*.5,o[t+1]=Math.random()*2,o[t+2]=Math.random()}t.setAttribute(`position`,new u(n,3)),t.setAttribute(`originalPosition`,new u(r,3)),t.setAttribute(`targetPosition`,new u(a,3)),t.setAttribute(`particleState`,new u(o,3));let s=this.createGPUParticleMaterial();this.particles=new i(t,s),this.scene.add(this.particles)}catch(e){console.error(`❌ GPU粒子系统创建失败:`,e),await this.createFallbackParticleSystem()}}async createFallbackParticleSystem(){console.warn(`🔄 创建简化版粒子系统...`),this.settings.particleCount=Math.min(this.settings.particleCount,2e3);let t=new e,n=new Float32Array(this.settings.particleCount*3),r=new Float32Array(this.settings.particleCount*3),o=new Float32Array(this.settings.particleCount*3),s=new Float32Array(this.settings.particleCount*3);for(let e=0;e<this.settings.particleCount;e++){let t=e*3,i=(Math.random()-.5)*200,a=(Math.random()-.5)*200,c=(Math.random()-.5)*200;n[t]=i,n[t+1]=a,n[t+2]=c,r[t]=i,r[t+1]=a,r[t+2]=c,o[t]=i,o[t+1]=a,o[t+2]=c,s[t]=.5+Math.random()*.5,s[t+1]=Math.random()*2,s[t+2]=Math.random()}t.setAttribute(`position`,new u(n,3)),t.setAttribute(`originalPosition`,new u(r,3)),t.setAttribute(`targetPosition`,new u(o,3)),t.setAttribute(`particleState`,new u(s,3));try{let e=this.createGPUParticleMaterial();console.log(`✅ 简化版粒子系统使用 ShaderMaterial`),this.particles=new i(t,e)}catch(e){console.warn(`⚠️ ShaderMaterial 回退失败，使用简单 PointsMaterial:`,e);let n=this.createParticleTexture(`circle`),r=new a({size:this.settings.particleSize,color:16777215,transparent:!0,opacity:.8,map:n,depthWrite:!1,...this.getTransparentLightBlending()});this.particles=new i(t,r)}this.scene.add(this.particles),console.log(`✅ 简化版粒子系统创建完成: ${this.settings.particleCount}个粒子`)}async sampleText(e,t=1,n=0){return n>5?this.createFallbackCoordinates():new Promise((r,i)=>{try{let a=this.sampleContext;if(!a){i(Error(`Canvas上下文不可用`));return}let o=this.settings.graphicPosition===`fullscreen`,s=e.length;if(o)this.sampleCanvas.width=Math.max(400,s*30),this.sampleCanvas.height=Math.max(200,Math.ceil(s/15)*80);else{let e=Math.min(800,Math.max(300,s*20)),t=Math.max(150,Math.ceil(s/10)*50);this.sampleCanvas.width=e,this.sampleCanvas.height=t}let c=o?80:40,l=this.calculateOptimalFontSize(e,c,t);a.font=`bold ${l}px "Microsoft YaHei", "PingFang SC", sans-serif`,a.fillStyle=`white`,a.textAlign=`center`,a.textBaseline=`middle`,a.textRendering=`optimizeLegibility`,a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.clearRect(0,0,this.sampleCanvas.width,this.sampleCanvas.height);let u=this.intelligentWordSplit(e),d=this.getTextLayout(),{width:f,height:p}=d,m=Math.min(this.sampleCanvas.width*.9,d.availableWidth/this.settings.textScale),h=l*1.5,g=n<5&&l>12,_=[],v=``,y=0;a.font=`bold ${l}px "Microsoft YaHei", "PingFang SC", sans-serif`,a.textRendering=`optimizeLegibility`,a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`;for(let o of u){let s=a.measureText(o).width;if(s>m&&(f<p?g:l>10))return this.sampleText(e,t*.85,n+1).then(r).catch(i);y+s>m&&v!==``?(_.push(v.trim()),v=o,y=s):(v+=o,y+=s)}v!==``&&_.push(v.trim());let b=Math.floor(this.sampleCanvas.height*.85/h);if(_.length>b&&(f<p?g:l>10))return this.sampleText(e,t*.9,n+1).then(r).catch(i);let x=f<p?Math.min(h,this.sampleCanvas.height*.85/_.length):h,S=_.length*x,C=(this.sampleCanvas.height-S)/2+x/2;_.forEach((e,t)=>{let n=C+t*x;a.fillText(e,this.sampleCanvas.width/2,n,m)});let w=Math.min(m,Math.max(1,..._.map(e=>a.measureText(e).width))),T=Math.max(1,S);this.textMaskBounds={width:Math.min(this.sampleCanvas.width,Math.ceil(w+l)),height:Math.min(this.sampleCanvas.height,Math.ceil(T+l))};let E=Math.min(d.availableWidth/w,d.availableHeight/T),D=o?E*Math.min(1,this.settings.textScale):Math.min(this.settings.textScale,E);this.textWorldScale=D*(f<p?.8:1);let O=this.advancedTextSampling(this.sampleCanvas);if(O.length<100&&l>12&&(f>=p||n<5))return this.sampleText(e,t*1.2,n+1).then(r).catch(i);r(O)}catch(e){i(e)}})}calculateOptimalFontSize(e,t,n){let r=e.length,i=this.calculateTextComplexity(e),a=Math.max(.5,Math.min(1.5,50/Math.sqrt(r+1))),o=Math.max(.7,Math.min(1.3,1/Math.sqrt(i+.1))),s=t*a*o*n;return s=Math.max(12,Math.min(t*1.5,s)),Math.round(s)}calculateTextComplexity(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n].charCodeAt(0);t+=r>=19968&&r<=40959?2:r>=65&&r<=90||r>=97&&r<=122||r>=48&&r<=57?1:.5}return t}advancedTextSampling(e){let{pixelsPerWorld:t,offsetX:n,offsetY:r}=this.getTextLayout(),i=this.textWorldScale??this.settings.textScale,a=Math.max(.01,t*i),o=this.sampleMask??=document.createElement(`canvas`),s=this.textMaskBounds??e;o.width=Math.max(1,Math.ceil(s.width*a)),o.height=Math.max(1,Math.ceil(s.height*a));let c=o.getContext(`2d`,{willReadFrequently:!0});c.drawImage(e,(e.width-s.width)/2,(e.height-s.height)/2,s.width,s.height,0,0,s.width*a,s.height*a);let{data:l}=c.getImageData(0,0,o.width,o.height),u=(e,t)=>e>=0&&t>=0&&e<o.width&&t<o.height&&l[(t*o.width+e)*4+3]>=128,d=e=>{let t=[];for(let c=0;c<o.height;c+=e)for(let l=0;l<o.width;l+=e){let d=Math.min(o.width-1,Math.floor(l+e/2)),f=Math.min(o.height-1,Math.floor(c+e/2)),p=-1,m=-1,h=1/0;for(let t=Math.floor(c);t<Math.min(o.height,Math.floor(c+e));t++)for(let n=Math.floor(l);n<Math.min(o.width,Math.floor(l+e));n++){let e=(n-d)**2+(t-f)**2;u(n,t)&&e<h&&(p=n,m=t,h=e)}if(p<0)continue;let g=!u(p-1,m)||!u(p+1,m)||!u(p,m-1)||!u(p,m+1);t.push({x:((p+.5)/a-s.width/2)*i+n,y:(s.height/2-(m+.5)/a)*i+r,z:0,anchor:+!!g})}return t},f=this.isMobileDevice?2.5:2,p=d(f);for(;p.length>this.settings.particleCount;)f=Math.max(f+.5,Math.ceil(f*Math.sqrt(p.length/this.settings.particleCount)*2)/2),p=d(f);return this.textPointSpacing=f,this.textSamplingInfo={spacing:f,count:p.length,pixelsPerWorld:t},p}intelligentWordSplit(e){let t=[],n=``;for(let r=0;r<e.length;r++){let i=e[r],a=/[\u4e00-\u9fff]/.test(i),o=/[\u3040-\u309F\u30A0-\u30FF]/.test(i),s=/[\uAC00-\uD7AF]/.test(i),c=/[a-zA-Z]/.test(i),l=/[0-9]/.test(i);if(a||o||s)n&&=(t.push(n),``),t.push(i);else if(c||l){let a=r>0?e[r-1]:``,o=/[a-zA-Z]/.test(a),s=/[0-9]/.test(a);c&&o||l&&s?n+=i:(n&&t.push(n),n=i)}else n&&=(t.push(n),``),t.push(i)}return n&&t.push(n),t.filter(e=>e.trim()!==``)}getTextLayout(){let{width:e,height:t}=p(this.canvas),n=Math.max(1,this.camera.position.z),r=this.camera.getViewSize(n,new s),i=this.positionOptions[this.settings.graphicPosition]??this.positionOptions.center;return{width:e,height:t,pixelsPerWorld:t/r.y,offsetX:i.offsetX*r.x,offsetY:i.offsetY*r.y,availableWidth:r.x*(.92-2*Math.abs(i.offsetX)),availableHeight:r.y*(.92-2*Math.abs(i.offsetY))}}createFallbackCoordinates(){let e=[],t=1e3,n=this.camera.getViewSize(Math.max(1,this.camera.position.z),new s),r=5*Math.min(1,n.x*.92/160);for(let n=0;n<t;n++){let i=n/t*Math.PI*2,a=16*Math.sin(i)**3,o=13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i);e.push({x:a*r,y:o*r,z:0,density:.8})}return e}createParticleTexture(e){let n=document.createElement(`canvas`),r=n.getContext(`2d`);switch(n.width=64,n.height=64,r.clearRect(0,0,64,64),e){case`circle`:r.beginPath(),r.arc(32,32,32,0,Math.PI*2),r.fillStyle=`white`,r.fill();break;case`square`:r.fillStyle=`white`,r.fillRect(0,0,64,64);break;case`triangle`:r.beginPath(),r.moveTo(32,0),r.lineTo(64,64),r.lineTo(0,64),r.closePath(),r.fillStyle=`white`,r.fill();break;case`star`:r.beginPath();for(let e=0;e<5;e++){let t=e*Math.PI*2/5,n=32+Math.cos(t)*64/2,i=32+Math.sin(t)*64/2;e===0?r.moveTo(n,i):r.lineTo(n,i);let a=(e+.5)*Math.PI*2/5,o=32+Math.cos(a)*64/4,s=32+Math.sin(a)*64/4;r.lineTo(o,s)}r.closePath(),r.fillStyle=`white`,r.fill()}let i=new t(n);return i.needsUpdate=!0,i}updateParticleTargets(e){if(!this.particles||!e||e.length===0){console.warn(`⚠️ 无法更新粒子目标: 粒子系统或坐标为空`);return}this.animTime=0;let t=this.particles.geometry,n=t.attributes.targetPosition.array,r=t.attributes.originalPosition.array,i=t.attributes.particleState.array,a=new Float32Array(this.settings.particleCount),o=!!this.settings.lyricsText,s=o?Math.min(e.length,this.settings.particleCount):this.settings.particleCount;for(let t=0;t<s;t++){let c=t*3,l=e[Math.floor(t*e.length/s)];for(let e=0;e<3;e++)r[c+e]=n[c+e];n[c]=l.x,n[c+1]=l.y,n[c+2]=l.z||0,a[t]=l.anchor||0,i[c+1]=o?i[c+2]*.35:i[c+2]*2}t.setAttribute(`textAnchor`,new u(a,1)),t.setDrawRange(0,s),t.attributes.targetPosition.needsUpdate=!0,t.attributes.originalPosition.needsUpdate=!0,t.attributes.particleState.needsUpdate=!0;let c=this.particles.material.uniforms;c||(t.attributes.position.array.set(n),t.attributes.position.needsUpdate=!0,t.computeBoundingSphere()),c?.textMode&&(c.textMode.value=+!!o,c.pointSpacing.value=this.textPointSpacing||2)}updateAnimationTargets(e=!0){let t=this.lyricsCoords;e&&this.settings.lyricsText&&this.textSamplingInfo&&this.sampleCanvas&&(t=this.advancedTextSampling(this.sampleCanvas),this.lyricsCoords=t),t&&t.length!==0||(console.warn(`⚠️ 坐标为空，使用后备坐标`),t=this.createFallbackCoordinates()),this.updateParticleTargets(t)}getRotationDelta(){let e=performance.now()*.001,t=this._rotationLastTime;return this._rotationLastTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}render(){let e=this.getRotationDelta(),t=e*60;if(document.hidden||!this.renderer||this._disposed)return;this.detectMusicPause(),this.animTime+=e,this.advanceResponseReference(e);let n=this.particles?.material;n?.uniforms&&(n.uniforms.time.value=this.animTime,n.uniforms.transitionSpeed.value=this.settings.transitionSpeed*this.transitionMultiplier,n.uniforms.particleJitter.value=this.settings.particleJitter,n.uniforms.emissionStrength.value=this.settings.emissionStrength,n.uniforms.size.value=this.settings.particleSize*(1+(this.beat?this.beat.kick*.3:0)),n.uniforms.bass.value=this.bass,n.uniforms.mid.value=this.mid,n.uniforms.high.value=this.high,n.uniforms.uBrightness.value=this.settings.particleBrightness,n.uniforms.motion.value=this.motion,n.uniforms.variation.value=this.variation,n.uniforms.brightness.value=this.brightness,n.uniforms.percussive.value=this.percussive,n.uniforms.uSmoothness.value=.3+this.smoothness*.7),n?.isPointsMaterial&&(n.size=this.settings.particleSize),this.beat&&this.applyBeatEffects(!1),this.settings.rotationEnabled&&this.particles?this.particles.rotation.y+=.002*(1+this.bass*.5)*t:this.particles&&(this.particles.rotation.y=0),this.updateAudioEffects(!1),this.settings.enableBloom&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}advanceResponseReference(e){if(!(e>0)){this._bloomAccumulator=0;return}this._bloomAccumulator=(this._bloomAccumulator||0)+e;let t=1/60,n=0;for(;this._bloomAccumulator+1e-10>=t&&n<6;)this.hasAudioData&&this._audioTarget&&(this.bass=this.bass*.7+this._audioTarget.bass*.3,this.mid=this.mid*.7+this._audioTarget.mid*.3,this.high=this.high*.7+this._audioTarget.high*.3),this.applyBeatEffects(),this.updateAudioEffects(),this._bloomAccumulator=Math.max(0,this._bloomAccumulator-t),n++}applyBeatEffects(e=!0){let t=this.beat;if(t){if(e&&t.snare>.5&&this.bloomPass){let e=this.settings.bloomStrength*(1+t.snare*.8);this.bloomPass.strength+=(e-this.bloomPass.strength)*.5}if(t.hihat>.5&&this.particles?.material.uniforms){let e=this.settings.particleJitter*(1+t.hihat*.5);this.particles.material.uniforms.particleJitter.value=e}this.isDownbeat&&this.particles?.material.uniforms&&(this.particles.material.uniforms.uBrightness.value=this.settings.particleBrightness*1.3)}}updateAudioEffects(e=!0){if(this.bloomPass){let t=(this.bass+this.mid+this.high)/3,n=this.settings.bloomStrength*(1+t*.5),r=this.bloomPass.strength;e&&(this.bloomPass.strength+=(n-r)*.1),this.bloomPass.threshold=this.settings.bloomThreshold*(1-t*.3)}}onWindowResize(){let{width:e,height:t}=p(this.canvas),n=e!==this.stageWidth||t!==this.stageHeight;if(this.stageWidth=e,this.stageHeight=t,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.requestPixelRatio&&!d(this.canvas)){let e=f(this.canvas,this.requestPixelRatio);e!==this.renderer.getPixelRatio()&&(this.renderer.setPixelRatio(e),this.composer?.setPixelRatio(e))}this.renderer.setSize(e,t);let r=this.particles?.material.uniforms?.pixelRatio;r&&(r.value=this.renderer.getPixelRatio()),this.composer&&this.composer.setSize(e,t),n&&(this.settings.lyricsText?this.updateWithLyrics(this._rawLyricsText||this.settings.lyricsText,!0,!1):(this.lyricsCoords=this.createFallbackCoordinates(),this.updateAnimationTargets()))}setupGUI(){this.createGUIContainer();let e={rebuildParticles:async()=>{await this.createGPUParticleSystem(),this.updateAnimationTargets()}};this.gui=new y({title:`1.文字幻形`,container:this.guiContainer});let t=this.gui.addFolder(`粒子设置`);t.add(this.settings,`particleCount`,1e3,this.particleCountLimit,1e3).name(`粒子数量`).onFinishChange(async()=>{await this.createGPUParticleSystem(),this.updateAnimationTargets()}),t.add(this.settings,`particleSize`,.1,3,.1).name(`粒子大小`).onChange(e=>{this.particles?.material.uniforms&&(this.particles.material.uniforms.size.value=e)}),t.add(this.settings,`transitionSpeed`,.01,2,.01).name(`过渡速度`),t.add(this.settings,`particleJitter`,0,1,.05).name(`粒子抖动`),t.add(this.settings,`emissionStrength`,0,2,.05).name(`散发强度`),t.add(e,`rebuildParticles`).name(`重建粒子系统`),t.open();let n=this.gui.addFolder(`动画设置`);n.add(this.settings,`rotationEnabled`).name(`旋转效果`),n.open();let r=this.gui.addFolder(`显示设置`);r.add(this.settings,`textScale`,.1,1.5,.1).name(`文字大小`).onChange(()=>{!this._guiPreferencesLoading&&this.settings.lyricsText&&this.updateWithLyrics(this._rawLyricsText||this.settings.lyricsText,!0)}),r.add(this.settings,`particleBrightness`,.1,3,.05).name(`粒子亮度`);let i=r.addFolder(`泛光效果`);i.add(this.settings,`enableBloom`).name(`启用泛光效果`).onChange(e=>{this.bloomPass&&(this.bloomPass.enabled=e)}),i.add(this.settings,`bloomStrength`,0,2,.1).name(`泛光强度`).onChange(e=>{this.bloomPass&&(this.bloomPass.strength=e)}),i.add(this.settings,`bloomRadius`,0,2,.1).name(`泛光范围`).onChange(e=>{this.bloomPass&&(this.bloomPass.radius=e)}),i.add(this.settings,`bloomThreshold`,0,1,.05).name(`泛光阈值`).onChange(e=>{this.bloomPass&&(this.bloomPass.threshold=e)}),r.add(this.settings,`graphicPosition`,{居中:`center`,左上角:`top-left`,右上角:`top-right`,左下角:`bottom-left`,右下角:`bottom-right`,全屏:`fullscreen`}).name(`文字位置`).onChange(()=>{!this._guiPreferencesLoading&&this.settings.lyricsText&&this.updateWithLyrics(this._rawLyricsText||this.settings.lyricsText,!0)}),r.add(this.settings,`colorMode`,{基础七彩:0,流动七彩:1,粒子七彩:2,脉冲七彩:3,分层七彩:4,旋转七彩:5,爆炸七彩:6}).name(`七彩效果模式`).onChange(e=>{this.particles?.material.uniforms&&(this.particles.material.uniforms.colorMode.value=e)}),r.open(),this.gui.hide()}createGUIContainer(){this.guiContainer=S(`Animation12-gui-container`),C(`Animation12-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=b(`Animation12-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}resetState(){this._rotationLastTime=null,this._bloomAccumulator=0,this._audioTarget=null,this.particles&&(this.particles.rotation.y=0),this.bloomPass&&(this.bloomPass.strength=this.settings.bloomStrength,this.bloomPass.threshold=this.settings.bloomThreshold),this.motion=0,this.variation=0,this.brightness=0,this.percussive=0,this.smoothness=0,this.bass=0,this.mid=0,this.high=0,this.beat=null,this.hasAudioData=!1,this.isPlaying=!0,this.isDownbeat=!1,this.isMusicPaused=!1}updateWithAudioData(e,t){if(this._disposed)return;if(!e||!e.audioFeature){this.hasAudioData=!1;return}this.hasAudioData=!0;let n=e.audioFeature.animation;this._audioTarget={bass:n.bass||0,mid:n.mid||0,high:n.high||0},n.kick!==void 0&&(this.beat={kick:n.kick,snare:n.snare,hihat:n.hihat,pulse:n.beat===void 0?0:n.beat}),this.motion=n.motion||0,this.variation=n.variation||0,this.brightness=n.brightness||0,this.percussive=n.percussive||0,this.smoothness=n.smoothness||0,this.isDownbeat=n.isDownbeat||!1,this.isPlaying=e.isPlaying===void 0||e.isPlaying}detectMusicPause(){this.hasAudioData&&(this.isPlaying?this.isMusicPaused&&(this.isMusicPaused=!1,this.settings.lyricsText&&this.settings.lyricsText.trim()!==``?this.updateWithLyrics(this.settings.lyricsText):(this.settings.lyricsText=``,this.lyricsCoords=this.createFallbackCoordinates(),this.updateAnimationTargets())):this.isMusicPaused||(this.isMusicPaused=!0,this.updateWithLyrics(``,!0)))}updateSettings(e){let{lyricsText:t,...n}=e;Object.assign(this.settings,n),n.particleCount!==void 0&&this.createGPUParticleSystem().then(()=>{this._disposed||this.updateAnimationTargets()}),n.enableBloom!==void 0&&this.bloomPass&&(this.bloomPass.enabled=n.enableBloom),e.particleSize!==void 0&&this.particles?.material.uniforms&&(this.particles.material.uniforms.size.value=e.particleSize),e.colorMode!==void 0&&this.particles?.material.uniforms&&(this.particles.material.uniforms.colorMode.value=e.colorMode),e.bloomStrength!==void 0&&this.bloomPass&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&this.bloomPass&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&this.bloomPass&&(this.bloomPass.threshold=e.bloomThreshold);let r=n.textScale!==void 0||n.graphicPosition!==void 0;if(t!==void 0||r&&this.settings.lyricsText){let e=t===void 0?this._rawLyricsText||this.settings.lyricsText:t;this.updateWithLyrics(e,r)}}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._guiPreferencesStart={particleCount:this.settings.particleCount,textScale:this.settings.textScale,graphicPosition:this.settings.graphicPosition}}async endGuiPreferencesLoad(e=!0,t=!1){let n=this._guiPreferencesStart;if(this._guiPreferencesLoading=!1,this._guiPreferencesStart=null,e&&n){if(t&&this.resetState(),n.particleCount!==this.settings.particleCount){if(await this.createGPUParticleSystem(),this._disposed)return;this.updateAnimationTargets()}this.settings.lyricsText&&(n.textScale!==this.settings.textScale||n.graphicPosition!==this.settings.graphicPosition)&&this.updateWithLyrics(this._rawLyricsText||this.settings.lyricsText,!0)}}async updateWithLyrics(e,t=!1,n=!0){if(this._disposed)return;if(!e||e.trim()===``){if(!t&&!this.settings.lyricsText&&this.lyricsCoords.length)return;++this._lyricsRequestId,this._rawLyricsText=``,this.transitionMultiplier=1,this.settings.lyricsText=``,this.lyricsCoords=this.createFallbackCoordinates(),this.updateAnimationTargets();return}let{width:r,height:i}=p(this.canvas),a=r<i?e:this.wrapLyrics(e);if(this._rawLyricsText=e,!t&&a===this.settings.lyricsText)return;let o=++this._lyricsRequestId;this.transitionMultiplier=10,this.settings.lyricsText=a;try{if(n&&(this.diffuseParticles(),await new Promise(e=>setTimeout(e,1200)),this._disposed||o!==this._lyricsRequestId))return;let e=await this.sampleText(a,this.settings.textScale,0);if(this._disposed||o!==this._lyricsRequestId)return;this.lyricsCoords=e,this.updateAnimationTargets(!1)}catch(e){if(this._disposed||o!==this._lyricsRequestId)return;console.error(`❌ 歌词采样失败:`,e),this.lyricsCoords=this.createFallbackCoordinates(),this.updateAnimationTargets(!1)}}diffuseParticles(){if(!this.particles||!this.particles.geometry)return;let e=this.particles.geometry,t=e.attributes.targetPosition.array;e.attributes.originalPosition.array.set(t),e.attributes.originalPosition.needsUpdate=!0,this.animTime=0;for(let e=0;e<this.settings.particleCount;e++){let n=e*3,r=Math.random()*Math.PI,i=Math.random()*Math.PI*2,a=50+Math.random()*200;t[n]=Math.sin(r)*Math.cos(i)*a,t[n+1]=Math.sin(r)*Math.sin(i)*a,t[n+2]=Math.cos(r)*a}e.attributes.targetPosition.needsUpdate=!0}wrapLyrics(e,t=15){if(!e)return``;let n=[],r=``,i=this.intelligentWordSplit(e);for(let e of i)r.length+e.length>t&&r!==``?(n.push(r),r=e):r+=e;return r&&n.push(r),n.join(`
`)}dispose(){if(this._bloomAccumulator=0,this._onRotationVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onRotationVisibilityChange),this._onRotationVisibilityChange=null,!this._disposed){if(this._disposed=!0,this._initTimeoutId&&=(clearTimeout(this._initTimeoutId),null),this.lyricsListener&&this.lyricsManager?.musicPlayer?.lyricsService){let e=this.lyricsManager.musicPlayer.lyricsService;e.removeEventListener&&e.removeEventListener(`lyricsUpdate`,this.lyricsListener)}this._lyricsPatched&&this.originalUpdateLyricsDisplay&&this.lyricsManager&&(this.lyricsManager.updateLyricsDisplay=this.originalUpdateLyricsDisplay),this.particles&&(this.scene.remove(this.particles),this.particles.geometry&&this.particles.geometry.dispose(),this.particles.material&&(this.particles.material.map?.dispose(),this.particles.material.dispose())),this.composer&&(this.composer.passes.forEach(e=>e.dispose()),this.composer.dispose()),this.renderer&&this.renderer.dispose(),this.canvas.style.mixBlendMode=this.previousCanvasMixBlendMode,x(this.settingsButton,this.guiContainer,this.gui),this.lyricsManager=null}}setEffectMode(e){return console.log(`AnimationTypography1 当前效果模式：${e}`),!0}setLyricsManager(e){this.lyricsManager=e}initLyricsIntegration(){this._initTimeoutId=setTimeout(()=>{if(this._initTimeoutId=null,!this._disposed){if(this.lyricsManager?.musicPlayer?.lyricsService){let e=this.lyricsManager.musicPlayer.lyricsService;this.lyricsListener=e=>{this.updateWithLyrics(e?.current?.text??``)},e.addEventListener?e.addEventListener(`lyricsUpdate`,this.lyricsListener):(this.originalUpdateLyricsDisplay=this.lyricsManager.updateLyricsDisplay,this.lyricsManager.updateLyricsDisplay=e=>{let t=this.originalUpdateLyricsDisplay.call(this.lyricsManager,e);return this.lyricsListener(e),t},this._lyricsPatched=!0)}else console.warn(`⚠️ 系统歌词管理器未初始化，歌词集成将无法工作`)}},1e3)}};export{w as default};