import{B as e,Lr as t,Q as n,Qn as r,Ur as i,aa as a,ca as o,co as s,lr as c,sa as l,z as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as d,r as f}from"./VisualizationApp-DTJNNXFw.js";import{E as p,_ as m,g as h,v as g}from"./dist-DKq6-tu0.js";import{t as _}from"./AnimationCameraControls-DRTTfE91.js";import{t as v}from"./GPUComputationRenderer-CF6dX8v5.js";import{t as y}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as b,i as x,n as S,r as C,t as w}from"./GUIHelper-Cf4k5fLs.js";import{i as T,m as E,r as D,s as O}from"./PerceptualColor-Btq19WJm.js";var k=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:e?200:201,blendDstAlpha:e?201:205,premultipliedAlpha:e}),A=e=>Object.assign(e.blendMaterial,k(!0)),j=`#4488ff`,M=D({base:j,bass:`#7c3aed`,mid:`#2563eb`,high:`#22d3ee`}),N=class{constructor(e,t={}){this.canvas=e;let n={color:j,bloomStrength:.3,bloomRadius:.15,bloomThreshold:.8,toneMappingExposure:.9,autoRotateSpeed:.2,audioSensitivity:1,bassReactivity:1,midReactivity:1,highReactivity:1,kickPulse:.65,energyBrightness:.35,colorReactivity:1.25,saturationBoost:1.6,colorLerpSpeed:.3,pointSize:.5,brightness:1,particleCount:6e4,cameraPosition:{x:0,y:10,z:50},vortexStrength:.8,flowSpeed:.1,riverWidth:30,riverHeight:20,riverLength:80,autoRotate:!1};this.settings={...n,...t,cameraPosition:{...n.cameraPosition,...t.cameraPosition}},this.defaultSettings=n,this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.gpuCompute=null,this.posVar=null,this.velVar=null,this.velUniforms=null,this.posUniforms=null,this.WIDTH=Math.floor(Math.sqrt(this.settings.particleCount)),this.particles=null,this.geometry=null,this.shaderMaterial=null,this._layerColors=null,this.refreshLayerPalette(),this.a=null,this.hasAudioData=!1,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this._guiPreferencesLoading=!1,this._pendingParticleSystemRebuild=!1,this.time=0,this.lastFrameTime=performance.now()*.001,this.kickEnvelope=0,this.settingsButton=null,this.init()}init(){try{return this.setupThreeJS(),this.initGPGPU(),this.createParticleSystem(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),console.log(`✅ Animation9 初始化成功`),!0}catch(e){throw console.error(`❌ Animation9 初始化失败:`,e),e}}setupThreeJS(){let e=this.canvas;this.scene=new l,this.camera=new t(60,f(e).width/f(e).height,.1,1e3),this.updateCameraProjection(this.camera.aspect),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,0,0),this.renderer=new p({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setSize(f(e).width,f(e).height),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(d(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=this.settings.toneMappingExposure,this.renderer.outputColorSpace=a,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new _(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.05,this.controls.target.set(0,0,0),this.controls.saveState()}initGPGPU(){try{this.gpuCompute=new v(this.WIDTH,this.WIDTH,this.renderer);let e=this.gpuCompute.createTexture(),t=this.gpuCompute.createTexture(),n=e.image.data,r=t.image.data;for(let e=0;e<n.length;e+=4)n[e+0]=(Math.random()-.5)*this.settings.riverWidth,n[e+1]=(Math.random()-.5)*this.settings.riverHeight,n[e+2]=(Math.random()-.5)*this.settings.riverLength,n[e+3]=1,r[e+0]=(Math.random()-.5)*.2,r[e+1]=(Math.random()-.5)*.2,r[e+2]=(Math.random()-.5)*.2,r[e+3]=1;this.posVar=this.gpuCompute.addVariable(`texturePosition`,`
            uniform float uTime;
            uniform float uRiverLength;
            uniform float uRiverWidth;
            uniform float uRiverHeight;
            
            // 简单的伪随机数生成器
            float rand(vec2 co) {
                return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
            }
            
            void main() {
                vec2 uv = gl_FragCoord.xy / resolution.xy;
                vec3 pos = texture2D(texturePosition, uv).xyz;
                vec3 vel = texture2D(textureVelocity, uv).xyz;
                
                // 更新位置
                pos += vel * 0.1;
                
                // Z轴循环
                float halfLength = uRiverLength * 0.5;
                if (pos.z > halfLength) {
                    pos.z = -halfLength;
                    // 使用伪随机数生成器替代Math.random()，重置位置随河流尺寸
                    float randX = rand(uv + vec2(uTime, 0.0));
                    float randY = rand(uv + vec2(0.0, uTime));
                    pos.x = (randX - 0.5) * uRiverWidth;
                    pos.y = (randY - 0.5) * uRiverHeight;
                }
                
                gl_FragColor = vec4(pos, 1.0);
            }`,e),this.velVar=this.gpuCompute.addVariable(`textureVelocity`,`
            uniform float uTime;
            uniform float uVortexStrength;
            uniform float uFlowSpeed;
            uniform float uRiverWidth;
            uniform float uRiverHeight;
            uniform float uBass;
            uniform float uMid;
            uniform float uHigh;
            
            void main() {
                vec2 uv = gl_FragCoord.xy / resolution.xy;
                vec3 pos = texture2D(texturePosition, uv).xyz;
                vec3 vel = texture2D(textureVelocity, uv).xyz;
                
                // 漩涡影响半径随河流尺寸变化（约为河流对角线的一半）
                float vortexRadius = sqrt(uRiverWidth * uRiverWidth + uRiverHeight * uRiverHeight) * 0.5;
                
                // 漩涡效果 + 音频驱动（bass 增强漩涡扭转力度）
                vec2 centerOffset = pos.xy;
                float distToCenter = length(centerOffset);
                float bassBoost = 1.0 + uBass * 1.5;
                float vortexStrength = smoothstep(0.0, vortexRadius, vortexRadius - distToCenter) * uVortexStrength * bassBoost;
                
                // 河流主流动 + 漩涡效果 + 音频驱动
                vec3 force = vec3(
                    -centerOffset.y * vortexStrength + sin(pos.z * 0.1 + uTime) * 0.5 * (1.0 + uMid * 1.0),
                    centerOffset.x * vortexStrength + cos(pos.z * 0.08 + uTime * 0.7) * 0.3 * (1.0 + uHigh * 1.0),
                    uFlowSpeed + sin(pos.x * 0.05 + uTime * 0.3) * 0.2 * (1.0 + uBass * 1.2)
                );
                
                // 速度适应
                vel = mix(vel, force, 0.07);
                
                gl_FragColor = vec4(vel, 1.0);
            }`,t),this.gpuCompute.setVariableDependencies(this.posVar,[this.posVar,this.velVar]),this.gpuCompute.setVariableDependencies(this.velVar,[this.posVar,this.velVar]),this.velUniforms=this.velVar.material.uniforms,this.posUniforms=this.posVar.material.uniforms,this.velUniforms.uTime={value:0},this.velUniforms.uVortexStrength={value:this.settings.vortexStrength},this.velUniforms.uFlowSpeed={value:this.settings.flowSpeed},this.velUniforms.uRiverWidth={value:this.settings.riverWidth},this.velUniforms.uRiverHeight={value:this.settings.riverHeight},this.velUniforms.uBass={value:0},this.velUniforms.uMid={value:0},this.velUniforms.uHigh={value:0},this.posUniforms.uTime={value:0},this.posUniforms.uRiverLength={value:this.settings.riverLength},this.posUniforms.uRiverWidth={value:this.settings.riverWidth},this.posUniforms.uRiverHeight={value:this.settings.riverHeight};let i=this.gpuCompute.init();if(i!==null)throw console.error(`GPGPU Init Error:`,i),Error(`GPGPU初始化失败: ${i}`)}catch(e){throw console.error(`GPGPU设置失败:`,e),e}}createParticleSystem(){let t=this.geometry;this.particleCount=this.WIDTH*this.WIDTH,this.geometry=new e;try{let e=this.getLayerColorsFromBase();this.shaderMaterial||=new o({transparent:!0,...k(),depthWrite:!1,uniforms:{uPosTexture:{value:null},uTime:{value:0},uPointSize:{value:this.settings.pointSize},uPointSizeScale:{value:this.getPointSizeScale()},uBrightness:{value:this.settings.brightness},uAudioBrightnessGain:{value:this.isMobileDisplay()?.6:1},uBassColor:{value:e.bass},uMidColor:{value:e.mid},uHighColor:{value:e.high},uHueShift:{value:0},uColorIntensity:{value:1},uRiverLength:{value:this.settings.riverLength},uAudioIntensity:{value:0},uBassIntensity:{value:0},uMidIntensity:{value:0},uHighIntensity:{value:0},uKickPulse:{value:0}},vertexShader:`
                    uniform sampler2D uPosTexture;
                    uniform float uTime;
                    uniform float uPointSize;
                    uniform float uAudioIntensity;
                    uniform float uPointSizeScale;
                    uniform float uRiverLength;
                    uniform float uKickPulse;
                    
                    attribute vec2 customUV;
                    
                    varying float vLayer;
                    varying float vParticleSeed;
                    
                    void main() {
                        // 从纹理读取位置
                        vec4 texData = texture2D(uPosTexture, customUV);
                        vec3 pos = texData.xyz;
                        vParticleSeed = fract(sin(dot(customUV, vec2(12.9898, 78.233))) * 43758.5453);
                        vec2 radial = normalize(pos.xy + vec2(0.0001));
                        pos.xy += radial * uKickPulse * (0.35 + vParticleSeed * 0.65);
                        
                        // 音频驱动粒子震动
                        float audioWave = sin(uTime * 4.0 + pos.x * 0.05) * uAudioIntensity * 0.4;
                        pos.x += audioWave;
                        pos.y += cos(uTime * 3.0 + pos.y * 0.05) * uAudioIntensity * 0.3;
                        pos.z += sin(uTime * 2.0 + pos.x * 0.03 + pos.y * 0.03) * uAudioIntensity * 0.2;
                        
                        // 按粒子在河流中的 z 位置分层（0~1），决定它属于低/中/高音色带
                        float halfLen = uRiverLength * 0.5;
                        vLayer = clamp((pos.z + halfLen) / max(uRiverLength, 0.001), 0.0, 1.0);
                        
                        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                        float dist = length(mvPosition.xyz);
                        
                        // 点大小随距离和音频变化
                        float size = uPointSize * (300.0 / max(dist, 10.0)) * (1.0 + uAudioIntensity * 0.3);
                        
                        gl_PointSize = size * uPointSizeScale;
                        gl_Position = projectionMatrix * mvPosition;
                    }
                `,fragmentShader:`
                    uniform vec3 uBassColor;
                    uniform vec3 uMidColor;
                    uniform vec3 uHighColor;
                    uniform float uHueShift;
                    uniform float uColorIntensity;
                    uniform float uAudioIntensity;
                    uniform float uBrightness;
                    uniform float uAudioBrightnessGain;
                    uniform float uBassIntensity;
                    uniform float uMidIntensity;
                    uniform float uHighIntensity;
                    uniform float uTime;
                    
                    varying float vLayer;
                    varying float vParticleSeed;

                    vec3 hsl2rgb(vec3 hsl) {
                        vec3 rgb = clamp(abs(mod(hsl.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
                        return hsl.z + hsl.y * (rgb - 0.5) * (1.0 - abs(2.0 * hsl.z - 1.0));
                    }

                    vec3 rgb2hsl(vec3 rgb) {
                        float maxVal = max(rgb.r, max(rgb.g, rgb.b));
                        float minVal = min(rgb.r, min(rgb.g, rgb.b));
                        float h = 0.0;
                        float s = 0.0;
                        float l = (maxVal + minVal) * 0.5;
                        if (maxVal != minVal) {
                            float d = maxVal - minVal;
                            s = l > 0.5 ? d / (2.0 - maxVal - minVal) : d / (maxVal + minVal);
                            if (maxVal == rgb.r) h = (rgb.g - rgb.b) / d + (rgb.g < rgb.b ? 6.0 : 0.0);
                            else if (maxVal == rgb.g) h = (rgb.b - rgb.r) / d + 2.0;
                            else h = (rgb.r - rgb.g) / d + 4.0;
                            h /= 6.0;
                        }
                        return vec3(h, s, l);
                    }
                    
                    void main() {
                        // 圆形粒子
                        vec2 coord = gl_PointCoord - vec2(0.5);
                        float dist = length(coord);
                        
                        // 根据音频增加粒子尺寸
                        float audioEffect = 1.0 + uAudioIntensity * 0.3;
                        float maxR = 0.5 * audioEffect;
                        if (dist > maxR) discard;
                        
                        // 更锐利的发光核：中心 45% 区域全亮，边缘快速衰减（避免大范围柔化导致糊）
                        float coreDist = dist / maxR;
                        float pulse = sin(uTime * 2.0) * 0.08 + 1.0;
                        float alpha = 1.0 - smoothstep(0.45, 0.95, coreDist);
                        alpha = pow(alpha, 2.0) * 0.95 * pulse;
                        
                        // 三个频段使用重叠的连续权重，避免沿河流出现生硬色带。
                        float phase = fract(vLayer + (vParticleSeed - 0.5) * 0.16);
                        float bassWeight = 1.0 - smoothstep(0.08, 0.42, phase);
                        float highWeight = smoothstep(0.58, 0.92, phase);
                        float midWeight = max(0.0, 1.0 - bassWeight - highWeight);
                        vec3 bandEnergy = vec3(uBassIntensity, uMidIntensity, uHighIntensity);
                        vec3 weights = vec3(bassWeight, midWeight, highWeight) * (0.28 + bandEnergy * 1.35);
                        // 强频段会把自己的颜色传播到整条星河，而不只影响所在位置。
                        weights += bandEnergy * 0.18;
                        float weightSum = max(dot(weights, vec3(1.0)), 0.001);
                        vec3 finalColor = (
                            uBassColor * weights.x +
                            uMidColor * weights.y +
                            uHighColor * weights.z
                        ) / weightSum;
                        // 与 Animation7 相同：在 HSL 空间由音频连续推动色相和饱和度。
                        vec3 hsl = rgb2hsl(finalColor);
                        hsl.x = mod(hsl.x + uHueShift + 1.0, 1.0);
                        hsl.y = min(hsl.y * uColorIntensity, 1.0);
                        hsl.z = mix(hsl.z, min(hsl.z * 1.25, 0.82), clamp(uColorIntensity - 1.0, 0.0, 1.0));
                        finalColor = hsl2rgb(hsl);
                        alpha *= 0.42 + min(weightSum / 3.0, 1.0) * 0.48;

                        // 保留 HDR 高光，由 ACES 与 Bloom 统一压缩。
                        finalColor *= uBrightness * (0.82 + uAudioIntensity * 0.38 * uAudioBrightnessGain);
                        
                        gl_FragColor = vec4(finalColor, alpha);
                    }
                `});let n=new Float32Array(this.particleCount*3),r=new Float32Array(this.particleCount*2);for(let e=0;e<this.particleCount;e++)r[e*2]=e%this.WIDTH/this.WIDTH,r[e*2+1]=Math.floor(e/this.WIDTH)/this.WIDTH;this.geometry.setAttribute(`position`,new u(n,3)),this.geometry.setAttribute(`customUV`,new u(r,2)),this.particles?(this.particles.geometry=this.geometry,t?.dispose()):(this.particles=new i(this.geometry,this.shaderMaterial),this.particles.frustumCulled=!1),this.shaderMaterial.uniforms.uPosTexture.value=this.gpuCompute.getCurrentRenderTarget(this.posVar).texture}catch(e){throw console.warn(`ShaderMaterial创建失败:`,e),Error(`ShaderMaterial创建失败，无法启动可视化效果`)}this.particles.parent!==this.scene&&this.scene.add(this.particles)}refreshLayerPalette(){let e=D({base:this.settings.color}).base,t=M.base,i=T(this.settings.color)-T(j),a=(e[0]-t[0])*.55,o=Math.max(.001,Math.hypot(t[1],t[2])),s=Math.hypot(e[1],e[2]),l=c.clamp(1+(s/o-1)*.5,.7,1.3);this._layerColors={},[`bass`,`mid`,`high`].forEach(e=>{let t=M[e],[o,s]=E(t[1],t[2],i),u=[c.clamp(t[0]+a,.12,.9),o*l,s*l],d=O(u);this._layerColors[e]=new n().setRGB(d[0],d[1],d[2],r)})}getLayerColorsFromBase(){return this._layerColors}applyBaseColorToUniforms(){if(!this.shaderMaterial)return;let e=this.getLayerColorsFromBase();this.shaderMaterial.uniforms.uBassColor.value.copy(e.bass),this.shaderMaterial.uniforms.uMidColor.value.copy(e.mid),this.shaderMaterial.uniforms.uHighColor.value.copy(e.high)}updateParticleCount(){try{let e=Math.sqrt(this.settings.particleCount);this.WIDTH=Math.floor(e),this.rebuildParticleSystem()}catch(e){console.error(`更新粒子数量失败:`,e)}}requestParticleSystemRebuild(){this._guiPreferencesLoading?this._pendingParticleSystemRebuild=!0:this.updateParticleCount()}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingParticleSystemRebuild=!1}endGuiPreferencesLoad(e=!0){this._guiPreferencesLoading=!1;let t=e&&this._pendingParticleSystemRebuild;this._pendingParticleSystemRebuild=!1,t&&this.updateParticleCount()}rebuildParticleSystem(){try{this.gpuCompute&&(this.gpuCompute.dispose(),this.gpuCompute=null,this.posVar=null,this.velVar=null,this.velUniforms=null,this.posUniforms=null),this.initGPGPU(),this.createParticleSystem(),this.gui&&this.gui.controllersRecursive().forEach(e=>{e.updateDisplay()})}catch(e){console.error(`重建粒子系统失败:`,e)}}setupPostProcessing(){let e=this.canvas,t=new m(this.scene,this.camera);this.bloomPass=new y(new s(f(e).width,f(e).height),this.getDisplayBloomStrength(this.settings.bloomStrength),this.settings.bloomRadius,this.settings.bloomThreshold),this.composer=new g(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),A(this.bloomPass),this.composer.addPass(new h)}setupGUI(){this.createGUIContainer(),this.gui=new b({title:`8.浮光星海`,container:this.guiContainer});let e=this.gui.addFolder(`视觉与粒子`);e.addColor(this.settings,`color`).name(`基础色`).onChange(e=>{this.updateSettings({color:e})}),e.add(this.settings,`particleCount`,1024,1e5,1024).name(`粒子数量`).onFinishChange(()=>{this.requestParticleSystemRebuild()}),e.add(this.settings,`pointSize`,.1,5,.1).name(`粒子大小`).onChange(e=>{this.shaderMaterial&&(this.shaderMaterial.uniforms.uPointSize.value=e)}),e.add(this.settings,`brightness`,.5,5,.1).name(`粒子亮度`).onChange(e=>{this.shaderMaterial&&(this.shaderMaterial.uniforms.uBrightness.value=e)});let t=this.gui.addFolder(`泛光效果`);t.add(this.settings,`bloomStrength`,0,3,.1).name(`泛光强度`).onChange(e=>{this.bloomPass.strength=this.getDisplayBloomStrength(e)}),t.add(this.settings,`bloomRadius`,.1,1,.05).name(`泛光范围`).onChange(e=>{this.bloomPass.radius=e}),t.add(this.settings,`bloomThreshold`,.1,1,.05).name(`泛光阈值`).onChange(e=>{this.bloomPass.threshold=e}),e.add(this.settings,`toneMappingExposure`,.1,2,.05).name(`曝光强度`).onChange(e=>{this.renderer.toneMappingExposure=e}),e.open();let n=this.gui.addFolder(`河流效果`);n.add(this.settings,`vortexStrength`,0,2,.1).name(`漩涡强度`).onChange(e=>{this.velUniforms&&(this.velUniforms.uVortexStrength.value=e)}),n.add(this.settings,`flowSpeed`,0,.5,.01).name(`流动速度`).onChange(e=>{this.velUniforms&&(this.velUniforms.uFlowSpeed.value=e)}),n.add(this.settings,`riverWidth`,10,100,1).name(`河流宽度`).onFinishChange(()=>this.requestParticleSystemRebuild()),n.add(this.settings,`riverHeight`,5,50,1).name(`河流高度`).onFinishChange(()=>this.requestParticleSystemRebuild()),n.add(this.settings,`riverLength`,20,200,1).name(`河流长度`).onChange(e=>{this.posUniforms&&(this.posUniforms.uRiverLength.value=e),this.shaderMaterial&&(this.shaderMaterial.uniforms.uRiverLength.value=e)}),n.open();let r=this.gui.addFolder(`音频交互`);r.add(this.settings,`audioSensitivity`,0,3,.1).name(`总灵敏度`),r.add(this.settings,`bassReactivity`,0,2,.05).name(`低音→漩涡`),r.add(this.settings,`midReactivity`,0,2,.05).name(`中音→横向扰动`),r.add(this.settings,`highReactivity`,0,2,.05).name(`高音→纵向扰动`),r.add(this.settings,`kickPulse`,0,1.5,.01).name(`鼓点冲击`),r.add(this.settings,`energyBrightness`,0,2,.05).name(`音量→亮度`),r.add(this.settings,`colorReactivity`,0,3,.05).name(`音频变色强度`),r.add(this.settings,`saturationBoost`,0,3,.05).name(`低频饱和增强`),r.add(this.settings,`colorLerpSpeed`,.01,1,.05).name(`变色响应速度`),r.open();let i=this.gui.addFolder(`相机控制`);i.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(()=>{}),i.add(this.settings,`autoRotateSpeed`,.1,2,.1).name(`旋转速度`),this.gui.hide()}createGUIContainer(){this.guiContainer=C(`Animation9-gui-container`),w(`Animation9-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=x(`Animation9-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}updateAudioAnalysis(e=1/60){if(!this.hasAudioData||!this.a){this.kickEnvelope*=Math.exp(-e/.16),this.shaderMaterial&&(this.shaderMaterial.uniforms.uAudioIntensity.value=0,this.shaderMaterial.uniforms.uBassIntensity.value=0,this.shaderMaterial.uniforms.uMidIntensity.value=0,this.shaderMaterial.uniforms.uHighIntensity.value=0,this.shaderMaterial.uniforms.uPointSize.value=this.settings.pointSize,this.shaderMaterial.uniforms.uKickPulse.value=this.kickEnvelope*this.settings.kickPulse,this.shaderMaterial.uniforms.uHueShift.value=c.lerp(this.shaderMaterial.uniforms.uHueShift.value,0,1-Math.exp(-e/.18)),this.shaderMaterial.uniforms.uColorIntensity.value=c.lerp(this.shaderMaterial.uniforms.uColorIntensity.value,1,1-Math.exp(-e/.18))),this.velUniforms&&(this.velUniforms.uBass.value=0,this.velUniforms.uMid.value=0,this.velUniforms.uHigh.value=0),this.applyBaseColorToUniforms();return}let t=this.a,n=this.settings.audioSensitivity,r=Math.min(t.bass*n*this.settings.bassReactivity,1.5),i=Math.min(t.mid*n*this.settings.midReactivity,1.5),a=Math.min(t.high*n*this.settings.highReactivity,1.5);if(this.velUniforms&&(this.velUniforms.uBass.value=r,this.velUniforms.uMid.value=i,this.velUniforms.uHigh.value=a),this.shaderMaterial){let n=(r+i+a)/3,o=t.energy*this.settings.energyBrightness;this.shaderMaterial.uniforms.uAudioIntensity.value=Math.min(n+o,1.5),this.kickEnvelope=Math.max(t.kick,this.kickEnvelope*Math.exp(-e/.22)),this.shaderMaterial.uniforms.uKickPulse.value=this.kickEnvelope*this.settings.kickPulse,this.shaderMaterial.uniforms.uPointSize.value=this.settings.pointSize*(1+this.kickEnvelope*.12),this.updateAudioDrivenColors(r,i,a)}}updateAudioDrivenColors(e,t,n){this.shaderMaterial&&this.updateParticleLayerColors(e,t,n)}updateParticleLayerColors(e,t,n){if(!this.shaderMaterial||!this.a)return;let r=this.settings.colorReactivity,i=this.settings.colorLerpSpeed,a=Math.min(1.5,t+n),o=(Math.sin(this.time*.5)*.18*a+a*.55)*r,s=1+e*this.settings.saturationBoost;this.shaderMaterial.uniforms.uHueShift.value=c.lerp(this.shaderMaterial.uniforms.uHueShift.value,o,i),this.shaderMaterial.uniforms.uColorIntensity.value=c.lerp(this.shaderMaterial.uniforms.uColorIntensity.value,s,i),this.shaderMaterial.uniforms.uBassIntensity.value=c.lerp(this.shaderMaterial.uniforms.uBassIntensity.value,e,i),this.shaderMaterial.uniforms.uMidIntensity.value=c.lerp(this.shaderMaterial.uniforms.uMidIntensity.value,t,i),this.shaderMaterial.uniforms.uHighIntensity.value=c.lerp(this.shaderMaterial.uniforms.uHighIntensity.value,n,i)}render(){let e=performance.now()*.001,t=1/60,n=e-this.lastFrameTime;if(typeof document<`u`&&document.hidden||n<0||n>=.25)this.lastFrameTime=e;else for(;e-this.lastFrameTime+1e-9>=t;)this.lastFrameTime+=t,this.renderReferenceStep(t,this.lastFrameTime)}renderReferenceStep(e,t){try{if(this.time=t,this.gpuCompute&&this.posVar&&this.velVar&&(this.velUniforms&&(this.velUniforms.uTime.value=this.time),this.posUniforms&&(this.posUniforms.uTime.value=this.time),this.gpuCompute.compute(),this.shaderMaterial&&this.gpuCompute&&this.posVar)){let e=this.gpuCompute.getCurrentRenderTarget(this.posVar).texture;e&&(this.shaderMaterial.uniforms.uPosTexture.value=e,this.shaderMaterial.uniforms.uTime.value=this.time)}this.updateAudioAnalysis(e),this.controls&&(this.settings.autoRotate?(this.controls.autoRotate=!0,this.controls.autoRotateSpeed=this.settings.autoRotateSpeed):this.controls.autoRotate=!1,this.controls.update()),this.composer?this.composer.render():this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera)}catch(e){console.error(`渲染错误:`,e)}}isMobileDisplay(){return/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1024}getDisplayBloomStrength(e){return e*(this.isMobileDisplay()?.5:1)}getPointSizeScale(){let{width:e,height:t}=f(this.canvas),n=Math.min(e,16/9*t)/1920;return c.clamp(n,.5,1.5)*this.renderer.getPixelRatio()}updateCameraProjection(e){this.camera.aspect=e,this.camera.zoom=Math.max(.7,Math.sqrt(Math.min(1,e))),this.camera.updateProjectionMatrix()}onWindowResize(){let e=this.canvas,t=f(e).width,n=f(e).height;this.updateCameraProjection(t/n),this.renderer.setSize(t,n),this.composer.setSize(t,n),this.bloomPass.strength=this.getDisplayBloomStrength(this.settings.bloomStrength),this.shaderMaterial&&(this.shaderMaterial.uniforms.uPointSizeScale.value=this.getPointSizeScale(),this.shaderMaterial.uniforms.uAudioBrightnessGain.value=this.isMobileDisplay()?.6:1)}updateWithAudioData(e,t){if(e&&e.audioFeature&&e.audioFeature.animation&&e.isPlaying!==!1){this.hasAudioData=!0;let t=e.audioFeature.animation;this.a={bass:t.bass??0,mid:t.mid??0,high:t.high??0,kick:t.kick??0,energy:t.energy??0}}else this.hasAudioData=!1,this.a=null}resetState(){this.a=null,this.hasAudioData=!1,this.kickEnvelope=0,this.velUniforms&&(this.velUniforms.uBass.value=0,this.velUniforms.uMid.value=0,this.velUniforms.uHigh.value=0),this.shaderMaterial&&(this.shaderMaterial.uniforms.uAudioIntensity.value=0,this.shaderMaterial.uniforms.uBassIntensity.value=0,this.shaderMaterial.uniforms.uMidIntensity.value=0,this.shaderMaterial.uniforms.uHighIntensity.value=0,this.shaderMaterial.uniforms.uPointSize.value=this.settings.pointSize,this.shaderMaterial.uniforms.uKickPulse.value=0,this.shaderMaterial.uniforms.uHueShift.value=0,this.shaderMaterial.uniforms.uColorIntensity.value=1),this.applyBaseColorToUniforms()}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){let t=this.settings.cameraPosition;if(Object.assign(this.settings,e),e.cameraPosition){let n={x:e.cameraPosition.x??t.x,y:e.cameraPosition.y??t.y,z:e.cameraPosition.z??t.z};this.settings.cameraPosition=n,this.camera.position.set(n.x,n.y,n.z)}e.bloomStrength!==void 0&&this.bloomPass&&(this.bloomPass.strength=this.getDisplayBloomStrength(e.bloomStrength)),e.bloomRadius!==void 0&&this.bloomPass&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&this.bloomPass&&(this.bloomPass.threshold=e.bloomThreshold),e.color!==void 0&&(this.refreshLayerPalette(),this.applyBaseColorToUniforms()),e.pointSize!==void 0&&this.shaderMaterial&&(this.shaderMaterial.uniforms.uPointSize.value=e.pointSize),e.brightness!==void 0&&this.shaderMaterial&&(this.shaderMaterial.uniforms.uBrightness.value=e.brightness),e.vortexStrength!==void 0&&this.velUniforms&&(this.velUniforms.uVortexStrength.value=e.vortexStrength),e.flowSpeed!==void 0&&this.velUniforms&&(this.velUniforms.uFlowSpeed.value=e.flowSpeed),e.riverWidth!==void 0&&(this.velUniforms&&(this.velUniforms.uRiverWidth.value=e.riverWidth),this.posUniforms&&(this.posUniforms.uRiverWidth.value=e.riverWidth)),e.riverHeight!==void 0&&(this.velUniforms&&(this.velUniforms.uRiverHeight.value=e.riverHeight),this.posUniforms&&(this.posUniforms.uRiverHeight.value=e.riverHeight)),e.riverLength!==void 0&&(this.posUniforms&&(this.posUniforms.uRiverLength.value=e.riverLength),this.shaderMaterial&&(this.shaderMaterial.uniforms.uRiverLength.value=e.riverLength)),e.toneMappingExposure!==void 0&&(this.renderer.toneMappingExposure=e.toneMappingExposure),(e.particleCount!==void 0||e.riverWidth!==void 0||e.riverHeight!==void 0)&&this.requestParticleSystemRebuild()}resetGuiCamera(){if(!this.camera||!this.controls)return;let{autoRotate:e,enableDamping:t}=this.controls;this.controls.autoRotate=!1,this.controls.enableDamping=!1,this.controls.update();let n=this.defaultSettings.cameraPosition;this.camera.position.set(n.x,n.y,n.z),this.settings.cameraPosition={...n},this.controls.target.set(0,0,0),this.controls.update(),this.controls.autoRotate=e,this.controls.enableDamping=t}dispose(){S(this.settingsButton,this.guiContainer,this.gui),this.controls&&this.controls.dispose(),this.composer&&this.composer.dispose(),this.bloomPass&&this.bloomPass.dispose(),this.particles&&this.scene.remove(this.particles),this.geometry&&this.geometry.dispose(),this.shaderMaterial&&this.shaderMaterial.dispose(),this.gpuCompute&&this.gpuCompute.dispose(),this.renderer&&this.renderer.dispose(),console.log(`✅ Animation9 资源已清理`)}getAudioDataForUI(){return{bass:this.a?this.a.bass:0,mid:this.a?this.a.mid:0,high:this.a?this.a.high:0}}playAudio(){console.log(`音频播放由系统控制`)}pauseAudio(){console.log(`音频暂停由系统控制`)}};export{N as default};