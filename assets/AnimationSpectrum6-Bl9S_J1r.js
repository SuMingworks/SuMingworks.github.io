import{Lr as e,Qn as t,ca as n,co as r,lo as i,pr as a,sa as o,zr as s}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as c,r as l}from"./VisualizationApp-CO92nW_H.js";import{E as u,_ as d,g as f,v as p}from"./dist-DKq6-tu0.js";import{t as m}from"./AnimationCameraControls-DVq7QHF1.js";import{t as h}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as g,i as _,n as v,r as y,t as b}from"./GUIHelper-BEGkF_Fq.js";import{r as x}from"./PerceptualColor-Ddu7JU1C.js";var S=class{constructor(e,t={}){this.canvas=e,this.colorThemes={neonRainbow:{name:`霓虹彩虹`,baseColor1:`#ff00ff`,baseColor2:`#00ffff`,accentColor:`#ffff00`,themeType:1},spectrum:{name:`七彩色谱`,baseColor1:`#ff4444`,baseColor2:`#44ff44`,accentColor:`#4444ff`,themeType:0},softRainbow:{name:`柔和彩虹`,baseColor1:`#ff88cc`,baseColor2:`#88ccff`,accentColor:`#ccff88`,themeType:2},flame:{name:`火焰光谱`,baseColor1:`#ff4400`,baseColor2:`#ff8800`,accentColor:`#ffcc00`,themeType:3},ocean:{name:`深海幽蓝`,baseColor1:`#0077b6`,baseColor2:`#00b4d8`,accentColor:`#90e0ef`,themeType:2}},this.perceptualThemePalettes={},Object.entries(this.colorThemes).forEach(([e,t])=>{this.perceptualThemePalettes[e]=x({color1:t.baseColor1,color2:t.baseColor2,color3:t.accentColor})});let n={colorTheme:`neonRainbow`,amplitude:1,detail:2,audioResponse:1.5,brightness:.5,autoRotate:!1,rotationSpeed:.5,waveSpeed:1,meshSize:30,segments:140,bloomStrength:.5,bloomRadius:.2,bloomThreshold:.6,glowIntensity:1,saturation:1,kickThreshold:.6,kickDecayRate:8,cameraPosition:{x:0,y:10,z:20}};this.settings={...n,...t,cameraPosition:{...n.cameraPosition,...t.cameraPosition}},Object.hasOwn(this.colorThemes,this.settings.colorTheme)||(this.settings.colorTheme=n.colorTheme),this.DEFAULTS=JSON.parse(JSON.stringify(n)),this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.outputPass=null,this.fluidMesh=null,this.fluidGeometry=null,this.fluidMaterial=null,this._guiPreferencesLoading=!1,this._pendingFluidMeshRebuild=!1,this.resetState(),this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.time=0,this.huePhase=0,this._lastResponseTime=null,this._onResponseVisibilityChange=()=>{this._lastResponseTime=null},this.settingsButton=null;try{this.setupThreeJS(),this.createFluidMesh(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange)}catch(e){try{this.dispose()}catch(e){console.error(`AnimationSpectrum6 初始化清理失败`,e)}throw e}}setupThreeJS(){let{width:n,height:r}=l(this.canvas);this.scene=new o,this.camera=new e(75,1,.1,1e3),this.updateCameraProjection(n,r),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,0,0),this.renderer=new u({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setSize(n,r),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(c(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.outputColorSpace=t,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new m(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.target.set(0,0,0),this.controls.autoRotate=this.settings.autoRotate,this.controls.autoRotateSpeed=this.settings.rotationSpeed,this.controls.saveState()}getThemeOklabAnchors(e){let t=this.perceptualThemePalettes[e]||this.perceptualThemePalettes.neonRainbow;return{color1:new i(...t.color1),color2:new i(...t.color2),color3:new i(...t.color3)}}createFluidMesh(){let e=new s(this.settings.meshSize,this.settings.meshSize,this.settings.segments,this.settings.segments);if(this.fluidMesh){let t=this.fluidGeometry;this.fluidGeometry=e,this.fluidMesh.geometry=e,t?.dispose();return}this.fluidGeometry=e;let t=this.colorThemes[this.settings.colorTheme]||this.colorThemes.neonRainbow,r=this.getThemeOklabAnchors(this.settings.colorTheme);this.fluidMaterial=new n({uniforms:{uTime:{value:0},uHuePhase:{value:0},uAmplitude:{value:this.settings.amplitude},uDetail:{value:this.settings.detail},uAudioResponse:{value:this.settings.audioResponse},uBrightness:{value:this.settings.brightness},uAudioLow:{value:0},uAudioMid:{value:0},uAudioHigh:{value:0},uColor1:{value:r.color1},uColor2:{value:r.color2},uColor3:{value:r.color3},uWaveSpeed:{value:this.settings.waveSpeed},uThemeType:{value:t.themeType},uAudioIntensity:{value:0},uGlowIntensity:{value:this.settings.glowIntensity},uSaturation:{value:this.settings.saturation},uBeatKick:{value:0}},vertexShader:`
                uniform float uTime;
                uniform float uAmplitude;
                uniform float uDetail;
                uniform float uAudioResponse;
                uniform float uAudioLow;
                uniform float uAudioMid;
                uniform float uAudioHigh;
                uniform float uWaveSpeed;
                uniform float uBeatKick;

                varying vec2 vUv;
                varying float vAudioIntensity;
                varying float vHeight;
                varying float vFrequencyMix;

                void main() {
                    vUv = uv;

                    vec3 pos = position;

                    // 基础波形
                    float wave1 = sin(pos.x * uDetail * 0.3 + uTime * uWaveSpeed * 1.5) * 0.3;
                    float wave2 = cos(pos.y * uDetail * 0.3 + uTime * uWaveSpeed * 1.2) * 0.3;
                    float wave3 = sin(pos.x * uDetail * 0.5 + pos.y * uDetail * 0.6 + uTime * uWaveSpeed * 1.0) * 0.2;

                    // 音频影响
                    float kickBoost = 1.0 + uBeatKick * 2.0;
                    float audioWave = (uAudioLow * sin(pos.x * 1.5 + uTime * uWaveSpeed * 2.0) +
                                     uAudioMid * cos(pos.y * 1.5 + uTime * uWaveSpeed * 1.8) +
                                     uAudioHigh * sin(pos.x * 1.0 + pos.y * 1.0 + uTime * uWaveSpeed * 1.5)) * uAudioResponse * 0.8 * kickBoost;

                    // 组合波形
                    float totalWave = (wave1 + wave2 + wave3 + audioWave);
                    pos.z = totalWave * uAmplitude;

                    vAudioIntensity = (uAudioLow + uAudioMid + uAudioHigh) / 1.5;
                    vHeight = totalWave;
                    vFrequencyMix = uAudioMid * 0.5 + uAudioHigh * 0.5; // 用于颜色变化的频率混合

                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform float uHuePhase;
                uniform float uBrightness;
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform vec3 uColor3;
                uniform float uThemeType;
                uniform float uAudioIntensity;
                uniform float uGlowIntensity;  // 新增：发光强度控制
                uniform float uSaturation;  // 色彩饱和度控制
                uniform float uBeatKick;  // 节拍脉冲

                varying vec2 vUv;
                varying float vAudioIntensity;
                varying float vHeight;
                varying float vFrequencyMix;

                vec3 oklabToLinearRgb(vec3 color) {
                    float l = color.x + 0.3963377774 * color.y + 0.2158037573 * color.z;
                    float m = color.x - 0.1055613458 * color.y - 0.0638541728 * color.z;
                    float s = color.x - 0.0894841775 * color.y - 1.2914855480 * color.z;
                    l = l * l * l;
                    m = m * m * m;
                    s = s * s * s;
                    return vec3(
                        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                       -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                       -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
                    );
                }

                // 三个 uniform 保存 OKLab 锚点；分段插值后再转为线性 RGB。
                vec3 getPaletteColor(float t, vec3 c1, vec3 c2, vec3 c3) {
                    t = fract(t);
                    vec3 mixedOklab;
                    if (t < 0.333) {
                        mixedOklab = mix(c1, c2, t * 3.0);
                    } else if (t < 0.666) {
                        mixedOklab = mix(c2, c3, (t - 0.333) * 3.0);
                    } else {
                        mixedOklab = mix(c3, c1, (t - 0.666) * 3.0);
                    }
                    return clamp(oklabToLinearRgb(mixedOklab), vec3(0.0), vec3(1.0));
                }

                // 音频响应颜色
                vec3 audioDynamicColor(float frequencyMix, float time) {
                    float hue = uHuePhase + frequencyMix * 0.5;

                    vec3 dynamicColor = getPaletteColor(hue, uColor1, uColor2, uColor3);

                    // 添加闪烁效果
                    float flicker = sin(time * 10.0 + vUv.x * 5.0) * 0.1 + 0.9;
                    dynamicColor *= flicker;

                    return dynamicColor;
                }

                void main() {
                    vec3 dynamicColor = audioDynamicColor(vFrequencyMix, uTime);

                    // 根据高度添加颜色变化
                    float heightFactor = vHeight * 0.5 + 0.5;

                    vec3 color1 = mix(dynamicColor, getPaletteColor(uTime * 0.08 + 0.7, uColor1, uColor2, uColor3), 0.5);
                    vec3 color2 = mix(dynamicColor, getPaletteColor(uTime * 0.08 + 0.3, uColor1, uColor2, uColor3), 0.5);

                    vec3 baseColor = mix(color1, color2, heightFactor);

                    // 音频强度影响整体亮度 - 移除亮度提升，保持纯饱和色
                    // 不再提升亮度，保持颜色饱和度

                    // 添加发光效果 - 大幅降低基础强度
                    float glow1 = sin(vUv.x * 6.0 + uTime * 2.0) * 0.05;  // 从0.1降低到0.05
                    float glow2 = cos(vUv.y * 6.0 + uTime * 1.8) * 0.05;  // 从0.1降低到0.05
                    float baseGlow = (glow1 + glow2) * (0.15 + vAudioIntensity * 0.3);  // 大幅降低基础强度

                    // 应用发光强度控制
                    baseGlow *= uGlowIntensity;

                    // 不同主题的发光颜色和强度 - 大幅降低强度
                    vec3 glowColor;
                    float glowStrength;

                    if (uThemeType < 0.5) {
                        // 七彩色谱：白色光晕为主
                        glowColor = vec3(1.0, 1.0, 1.0);
                        glowStrength = 0.2;  // 从0.5降低到0.2
                    } else if (uThemeType < 1.5) {
                        // 霓虹彩虹：彩色强光晕
                        glowColor = getPaletteColor(uTime * 0.2, uColor1, uColor2, uColor3);
                        glowStrength = 0.3;  // 从1.0降低到0.3
                    } else if (uThemeType < 2.5) {
                        // 柔和彩虹：柔和光晕
                        glowColor = vec3(0.9, 0.95, 1.0);
                        glowStrength = 0.1;  // 从0.3降低到0.1
                    } else {
                        // 火焰光谱：橙黄色光晕
                        glowColor = vec3(1.0, 0.8, 0.2);
                        glowStrength = 0.15;  // 从0.8降低到0.15
                    }

                    // 不同频率的音频产生不同颜色的光晕 - 大幅降低强度
                    vec3 bassGlow = vec3(1.0, 0.0, 0.0) * baseGlow * 0.2 * uAudioIntensity * glowStrength;  // 从0.5降低到0.2
                    vec3 midGlow = vec3(0.0, 1.0, 0.0) * baseGlow * 0.1 * uAudioIntensity * glowStrength;   // 从0.3降低到0.1
                    vec3 highGlow = vec3(0.0, 0.0, 1.0) * baseGlow * 0.05 * uAudioIntensity * glowStrength; // 从0.2降低到0.05

                    // 主题特定的光晕 - 大幅降低强度
                    vec3 themeGlow = glowColor * baseGlow * glowStrength * uAudioIntensity * 0.5;  // 添加0.5的衰减因子

                    // 计算最终颜色
                    vec3 finalColor = baseColor;

                    // 根据发光强度决定是否添加光晕效果
                    if (uGlowIntensity > 0.01) {
                        finalColor = finalColor + bassGlow + midGlow + highGlow + themeGlow;
                    }

                    // 亮度调节
                    finalColor *= uBrightness;

                    // 饱和度调整 - 使用 luminance 权重进行灰阶混合
                    float gray = dot(finalColor, vec3(0.299, 0.587, 0.114));
                    finalColor = mix(vec3(gray), finalColor, uSaturation);

                    // 节拍脉冲闪光
                    float beatFlash = uBeatKick * uAudioIntensity;
                    finalColor += vec3(1.0, 0.9, 0.7) * beatFlash * 0.3;

                    // 确保颜色不会过亮（放在所有调整之后，防止后续操作绕过限制）
                    finalColor = clamp(finalColor, vec3(0.0), vec3(2.0));

                    gl_FragColor = vec4(finalColor, 1.0);
                }
            `,side:2,transparent:!1}),this.fluidMesh=new a(this.fluidGeometry,this.fluidMaterial),this.fluidMesh.rotation.x=-Math.PI/2.3,this.scene.add(this.fluidMesh)}setupPostProcessing(){let e=this.canvas,t=new d(this.scene,this.camera);this.bloomPass=new h(new r(l(e).width,l(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer=new p(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),this.outputPass=new f,this.composer.addPass(this.outputPass)}setupGUI(){this.createGUIContainer(),this.gui=new g({title:`6.交叠波面`,container:this.guiContainer,closeFolders:!1});let e=this.gui.addFolder(`视觉设置`),t={};Object.keys(this.colorThemes).forEach(e=>{t[this.colorThemes[e].name]=e}),e.add(this.settings,`colorTheme`,t).name(`颜色主题`).onChange(e=>{this.applyColorTheme(e)}),e.add(this.settings,`amplitude`,.1,5,.1).name(`波形强度`).onChange(e=>{this.settings.amplitude=e,this.fluidMaterial&&(this.fluidMaterial.uniforms.uAmplitude.value=e)}),e.add(this.settings,`detail`,.5,4,.1).name(`波浪细节`).onChange(e=>{this.settings.detail=e,this.fluidMaterial&&(this.fluidMaterial.uniforms.uDetail.value=e)}),e.add(this.settings,`brightness`,.1,3,.05).name(`色彩亮度`).onChange(e=>{this.settings.brightness=e,this.fluidMaterial&&(this.fluidMaterial.uniforms.uBrightness.value=e)}),e.add(this.settings,`saturation`,0,3,.1).name(`色彩饱和度`).onChange(e=>{this.settings.saturation=e,this.fluidMaterial&&(this.fluidMaterial.uniforms.uSaturation.value=e)}),e.add(this.settings,`waveSpeed`,.1,3,.1).name(`波浪速度`).onChange(e=>{this.settings.waveSpeed=e,this.fluidMaterial&&(this.fluidMaterial.uniforms.uWaveSpeed.value=e)}),e.add(this.settings,`glowIntensity`,0,2,.1).name(`光晕强度`).onChange(e=>{this.fluidMaterial&&(this.fluidMaterial.uniforms.uGlowIntensity.value=e)}),e.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(e=>{this.settings.autoRotate=e,this.controls.autoRotate=e}),e.add(this.settings,`rotationSpeed`,.1,2,.1).name(`旋转速度`).onChange(e=>{this.settings.rotationSpeed=e,this.controls.autoRotateSpeed=e}),e.open();let n=this.gui.addFolder(`泛光效果`);n.add(this.settings,`bloomStrength`,0,3,.1).name(`泛光强度`).onChange(e=>{this.settings.bloomStrength=e,this.bloomPass&&(this.bloomPass.strength=e)}),n.add(this.settings,`bloomRadius`,0,1,.05).name(`泛光范围`).onChange(e=>{this.settings.bloomRadius=e,this.bloomPass&&(this.bloomPass.radius=e)}),n.add(this.settings,`bloomThreshold`,0,1,.05).name(`泛光阈值`).onChange(e=>{this.settings.bloomThreshold=e,this.bloomPass&&(this.bloomPass.threshold=e)}),n.open();let r=this.gui.addFolder(`音频控制`);r.add(this.settings,`audioResponse`,.1,3,.1).name(`音频响应度`).onChange(e=>{this.settings.audioResponse=e,this.fluidMaterial&&(this.fluidMaterial.uniforms.uAudioResponse.value=e)}),r.add(this.settings,`kickThreshold`,.1,1.5,.05).name(`底鼓触发阈值`).onChange(e=>{this.settings.kickThreshold=e}),r.add(this.settings,`kickDecayRate`,1,20,1).name(`脉冲衰减速度`).onChange(e=>{this.settings.kickDecayRate=e}),r.open();let i=this.gui.addFolder(`网格设置`);i.add(this.settings,`meshSize`,10,50,1).name(`网格大小`).onFinishChange(e=>{this.settings.meshSize=e,this.requestFluidMeshRebuild()}),i.add(this.settings,`segments`,50,200,1).name(`网格细分`).onFinishChange(e=>{this.settings.segments=e,this.requestFluidMeshRebuild()}),i.open(),this.gui.hide()}resetParameters(){let e={...this.DEFAULTS,cameraPosition:{...this.DEFAULTS.cameraPosition}};this.updateSettings(e),this.resetState(),this.resetGuiCamera()}applyColorTheme(e){Object.hasOwn(this.colorThemes,e)||(console.warn(`主题 ${e} 不存在，使用默认主题`),e=`neonRainbow`);let t=this.colorThemes[e];if(!this.fluidMaterial)return console.error(`fluidMaterial 未初始化，无法应用主题`),!1;if(!this.fluidMaterial.uniforms.uColor1||!this.fluidMaterial.uniforms.uColor2||!this.fluidMaterial.uniforms.uColor3)return console.error(`material uniforms 不存在`),!1;try{let n=this.getThemeOklabAnchors(e);return this.fluidMaterial.uniforms.uColor1.value.copy(n.color1),this.fluidMaterial.uniforms.uColor2.value.copy(n.color2),this.fluidMaterial.uniforms.uColor3.value.copy(n.color3),this.fluidMaterial.uniforms.uThemeType.value=t.themeType,this.settings.colorTheme=e,!0}catch(e){return console.error(`❌ 应用主题失败:`,e),!1}}requestFluidMeshRebuild(){this._guiPreferencesLoading?this._pendingFluidMeshRebuild=!0:this.createFluidMesh()}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingFluidMeshRebuild=!1}endGuiPreferencesLoad(e=!0){let t=e&&this._pendingFluidMeshRebuild;this._guiPreferencesLoading=!1,this._pendingFluidMeshRebuild=!1,t&&this.createFluidMesh()}createGUIContainer(){this.guiContainer=y(`Animation15-gui-container`),this.guiScrollbarStyle=b(`Animation15-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=_(`Animation15-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}updateAudioUniforms(){if(!this.fluidMaterial)return;let e=this.fluidMaterial.uniforms;e.uAudioLow.value=this.audioLow,e.uAudioMid.value=this.audioMid,e.uAudioHigh.value=this.audioHigh,e.uAudioIntensity.value=this.audioIntensity,e.uBeatKick.value=this._beatKickValue}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}render(){let e=this.getResponseDelta();if(document.hidden)return;this.time+=e;let t=(this.audioLow+this.audioMid+this.audioHigh)/1.5;if(this.huePhase=(this.huePhase+e*(.005+.025*t))%1,this._beatKickTarget>this._beatKickValue){let t=1-Math.exp(-e/.025);this._beatKickValue+=(this._beatKickTarget-this._beatKickValue)*t}else{let t=Math.max(0,1-this.settings.kickDecayRate/60)**(e*60);this._beatKickValue=Math.max(this._beatKickTarget,this._beatKickValue*t)}this._beatKickValue<.001&&(this._beatKickValue=0),this.fluidMaterial&&(this.fluidMaterial.uniforms.uTime.value=this.time,this.fluidMaterial.uniforms.uHuePhase.value=this.huePhase),this.updateAudioUniforms(),this.controls?.update(e),this.composer?.render(e)}updateCameraProjection(e,t){let n=e/t;this.camera.aspect=n,this.camera.zoom=Math.min(1,n/(16/9))**.65,this.camera.updateProjectionMatrix()}onWindowResize(){if(!this.composer||!this.renderer||!this.camera)return;let{width:e,height:t}=l(this.canvas);this.updateCameraProjection(e,t),this.renderer.setSize(e,t),this.composer.setSize(e,t)}updateWithAudioData(e){let t=e?.audioFeature?.animation;this.isPlaying=!!(t&&e.isPlaying!==!1),this.audioLow=this.isPlaying?t.bass:0,this.audioMid=this.isPlaying?t.mid:0,this.audioHigh=this.isPlaying?t.high:0,this.audioIntensity=this.isPlaying?t.energy:0,this._beatKickTarget=this.isPlaying&&t.kick>this.settings.kickThreshold?Math.min(1,t.kick):0}resetState(){this.audioLow=0,this.audioMid=0,this.audioHigh=0,this.audioIntensity=0,this.isPlaying=!1,this._beatKickTarget=0,this._beatKickValue=0,this.updateAudioUniforms()}resetGuiCamera(){if(!this.camera||!this.controls)return;let e=this.DEFAULTS.cameraPosition;this.controls._sphericalDelta.set(0,0,0),this.controls._panOffset.set(0,0,0),this.controls._scale=1,this.controls._performCursorZoom=!1,this.camera.position.set(e.x,e.y,e.z),this.controls.target.set(0,0,0),this.controls.update(0),this.controls.saveState()}setEffectMode(e){return console.log(`Animation15 当前效果模式：${e}`),!0}updateSettings(e){let{cameraPosition:t,colorTheme:n,...r}=e;if(Object.assign(this.settings,r),t){this.settings.cameraPosition={...this.settings.cameraPosition,...t};let{x:e,y:n,z:r}=this.settings.cameraPosition;this.camera?.position.set(e,n,r)}n!==void 0&&this.applyColorTheme(n),e.amplitude!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uAmplitude.value=e.amplitude),e.detail!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uDetail.value=e.detail),e.audioResponse!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uAudioResponse.value=e.audioResponse),e.brightness!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uBrightness.value=e.brightness),e.bloomStrength!==void 0&&this.bloomPass&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&this.bloomPass&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&this.bloomPass&&(this.bloomPass.threshold=e.bloomThreshold),e.glowIntensity!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uGlowIntensity.value=e.glowIntensity),e.saturation!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uSaturation.value=e.saturation),e.waveSpeed!==void 0&&this.fluidMaterial&&(this.fluidMaterial.uniforms.uWaveSpeed.value=e.waveSpeed),e.autoRotate!==void 0&&this.controls&&(this.controls.autoRotate=e.autoRotate),e.rotationSpeed!==void 0&&this.controls&&(this.controls.autoRotateSpeed=e.rotationSpeed),(e.meshSize!==void 0||e.segments!==void 0)&&this.requestFluidMeshRebuild(),this.gui?.controllersRecursive().forEach(e=>e.updateDisplay())}dispose(){if(this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,v(this.settingsButton,this.guiContainer,this.gui),this.guiScrollbarStyle?.remove(),this.guiScrollbarStyle=null,this.settingsButton=null,this.gui=null,this.guiContainer=null,this.fluidMesh&&this.scene&&(this.scene.remove(this.fluidMesh),this.fluidMesh=null),this.fluidGeometry&&=(this.fluidGeometry.dispose(),null),this.fluidMaterial&&=(this.fluidMaterial.dispose(),null),this.composer&&=(this.composer.dispose(),null),this.outputPass?.dispose(),this.outputPass=null,this.bloomPass&&=(this.bloomPass.dispose(),null),this.renderer&&=(this.renderer.dispose(),null),this.controls&&=(this.controls.dispose(),null),this.scene){for(;this.scene.children.length>0;)this.scene.remove(this.scene.children[0]);this.scene=null}}getAudioDataForUI(){return{bass:this.audioLow,mid:this.audioMid,high:this.audioHigh,intensity:this.audioIntensity}}playAudio(){console.log(`Animation15: 音频播放由系统控制`)}pauseAudio(){console.log(`Animation15: 音频暂停由系统控制`)}getStatus(){return{settings:this.settings,audioIntensity:this.audioIntensity,time:this.time,isPlaying:this.isPlaying,currentTheme:this.colorThemes[this.settings.colorTheme]?.name||`未知`}}};export{S as default};