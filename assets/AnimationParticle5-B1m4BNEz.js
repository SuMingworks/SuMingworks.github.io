import{B as e,Lr as t,Q as n,Qn as r,Ur as i,_o as a,ca as o,co as s,in as c,lr as l,sa as u,z as d}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as f,r as p}from"./VisualizationApp-DTJNNXFw.js";import{E as m,_ as h,g,v as _}from"./dist-DKq6-tu0.js";import{t as v}from"./AnimationCameraControls-DRTTfE91.js";import{t as y}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as b,i as x,n as S,r as C,t as w}from"./GUIHelper-Cf4k5fLs.js";import{m as T,r as E,s as D}from"./PerceptualColor-Btq19WJm.js";var O=class{constructor(e,t={}){this.canvas=e,this.scenePresets={default:{name:`默认星云`,galaxyCount:8e4,branches:6,galaxyRadius:750},spiral:{name:`螺旋星系`,galaxyCount:8e4,branches:8,galaxyRadius:750},dense:{name:`密集星云`,galaxyCount:15e4,branches:5,galaxyRadius:600},colorful:{name:`多彩星云`,galaxyCount:8e4,branches:6,galaxyRadius:750},minimal:{name:`极简风格`,galaxyCount:3e4,branches:6,galaxyRadius:750}};let r={preset:`default`,colorCore:`#ffdd55`,colorMid:`#00f2ff`,colorOuter:`#cc66ff`,bloomStrength:.1,bloomRadius:.1,bloomThreshold:.9,particleSize:1,rotationSpeed:.1,autoRotate:!0,galaxyCount:8e4,galaxyRadius:750,branches:6,cameraPosition:{x:-1478.37,y:50.8,z:900.55},audioEnabled:!0,autoColorMode:!0,colorChangeSpeed:.2,energySensitivity:1,bassResponse:.8,midResponse:1,highResponse:1,motionResponse:1,beatPulseStrength:.5,shockwaveStrength:1,sizzleStrength:.4,kickStrength:1,colorStormStrength:.5,particleBrightness:1};this.DEFAULTS=r,this.settings={...r},t.preset&&Object.hasOwn(this.scenePresets,t.preset)&&this.applyPresetSettings(t.preset),Object.assign(this.settings,t,{cameraPosition:{...r.cameraPosition,...t.cameraPosition}}),this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.previousCanvasMixBlendMode=this.canvas.style.mixBlendMode,this.galaxyPoints=null,this._guiPreferencesLoading=!1,this._pendingGalaxyRebuild=!1,this._perceptualPalette=null,this._colorCache={core:new n,mid:new n,outer:new n},this.refreshPerceptualPalette(),this.resetState(),this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null;try{this.init(),this._onResponseVisibilityChange=()=>{this._lastResponseTime=null},document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange),console.log(`✅ Animation11 初始化成功`)}catch(e){throw console.error(`❌ Animation11 初始化失败:`,e),this.dispose(),e}}init(){this.setupThreeJS(),this.createGalaxy(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton()}setupThreeJS(){let e=this.canvas;this.scene=new u,this.camera=new t(55,p(e).width/p(e).height,1,12e3),this.updateCameraProjection(this.camera.aspect),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,0,0),this.renderer=new m({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setSize(p(e).width,p(e).height),this.renderer.setPixelRatio(f(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.toneMapping=2,this.renderer.outputColorSpace=r,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.mixBlendMode=`screen`,this.canvas.style.zIndex=`1`,this.controls=new v(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.autoRotate=this.settings.autoRotate,this.controls.dampingFactor=.05,this.controls.target.set(0,0,0),this.controls.saveState()}getGalaxyVertexShader(){return`
            uniform float uTime;
            uniform float uSize;
            uniform float uPointSizeScale;
            uniform float uAudioEnergy;
            uniform float uBass;
            uniform float uMid;
            uniform float uHigh;
            uniform float uGalaxyRadius;
            uniform float uShockwaveStrength;
            uniform float uShockwaveRadius;
            uniform float uKickPulseStrength;
            uniform float uSizzleStrength;
            uniform float uColorStormStrength;
            uniform vec3 uColorCore;
            uniform vec3 uColorMid;
            uniform vec3 uColorOuter;
            attribute float aScale;
            attribute float aFlickerSpeed;
            varying vec3 vColor;
            varying float vOpacity;

            void main() {
                vec4 modelPosition = modelMatrix * vec4(position, 1.0);
                float distanceToCenter = length(modelPosition.xz);

                // ===== 从 uniform 计算渐变色（GPU 端，替代每帧更新顶点颜色） =====
                vec3 baseColor;
                float radius = uGalaxyRadius;
                if (distanceToCenter < radius * 0.1) {
                    baseColor = mix(uColorCore, vec3(1.0), 0.9);
                } else if (distanceToCenter < radius * 0.45) {
                    float t = (distanceToCenter - radius * 0.1) / max(radius * 0.35, 0.001);
                    baseColor = mix(uColorCore, uColorMid, t);
                } else {
                    float t = clamp((distanceToCenter - radius * 0.45) / max(radius * 0.55, 0.001), 0.0, 1.0);
                    baseColor = mix(uColorMid, uColorOuter, t);
                }

                // ===== 音频驱动的动态颜色调制 =====
                float colorMix = uAudioEnergy * 0.8;
                vec3 dynamicColor = uColorCore;
                float verySlowTime = uTime * 0.2;
                dynamicColor.r += sin(verySlowTime * 0.5 + position.x * 0.002) * uAudioEnergy * 0.3;
                dynamicColor.g += sin(verySlowTime * 0.6 + position.y * 0.002) * uAudioEnergy * 0.3;
                dynamicColor.b += sin(verySlowTime * 0.4 + position.z * 0.002) * uAudioEnergy * 0.3;
                dynamicColor = clamp(dynamicColor, 0.0, 1.0);
                vColor = mix(baseColor, dynamicColor, colorMix);

                // ===== 低频泵动：bass 驱动粒子整体膨胀/收缩（~0.3s） =====
                float bassPump = 1.0 + uBass * 0.8;
                modelPosition.xyz *= bassPump;

                // ===== 冲击波：beat 触发的单次高斯脉冲环 =====
                // 平时不做波浪运动，只在 beat 时从中心爆发一层冲击波
                // 冲击波环从中心(r=0)扩散到边缘(r=1)，粒子弹起 + 变亮 + 变大
                float nd = distanceToCenter / uGalaxyRadius;
                float env = exp(-nd * nd * 3.0);
                float distFromRing = abs(nd - uShockwaveRadius);
                float ringWidth = 0.06 + uAudioEnergy * 0.08;  // 宽度随能量变化
                float pulse = exp(-distFromRing * distFromRing / (ringWidth * ringWidth));
                float shockIntensity = pulse * uShockwaveStrength;

                // Y 弹起：冲击波经过时粒子向上跳起
                modelPosition.y += shockIntensity * 300.0 * env;

                // ===== kick脉冲：星系整体收缩（~0.5s） =====
                float kickScale = 1.0 - uKickPulseStrength * 0.12;
                modelPosition.xz *= kickScale;
                modelPosition.y *= (1.0 - uKickPulseStrength * 0.6);

                // ===== 径向微呼吸 =====
                float radialScale = 1.0 + uMid * 0.3;
                modelPosition.xz *= radialScale;

                // ===== snare闪爆：随机约30%粒子跳起+偏移（~0.3s） =====
                float sizzleSeed = fract(aScale * 73.0 + aFlickerSpeed * 51.0);
                float sizzleMask = step(0.7, sizzleSeed);
                float sizzle = sizzleMask * uSizzleStrength;
                modelPosition.y += sizzle * 80.0;
                modelPosition.x += sin(aScale * 200.0) * sizzle * 15.0;
                modelPosition.z += cos(aFlickerSpeed * 200.0) * sizzle * 15.0;

                vec4 viewPosition = viewMatrix * modelPosition;
                gl_Position = projectionMatrix * viewPosition;

                // 闪烁
                float flickerSpeed = aFlickerSpeed * (1.0 + uHigh * 1.5);
                float flicker = abs(sin(uTime * flickerSpeed + aScale * 20.0));
                gl_PointSize = uSize * aScale * (0.7 + flicker * 0.6)
                             * (1.0 + uAudioEnergy * 0.6)
                             * (1.0 + uBass * 0.3)
                             * (1.0 + shockIntensity * 0.5);
                gl_PointSize *= (1000.0 / -viewPosition.z);

                // 冲击波提亮当前调色板颜色，避免高强度时被固定白色覆盖。
                vec3 shockColor = vColor * 1.45;
                vColor = mix(vColor, shockColor, clamp(shockIntensity * 0.55, 0.0, 1.0));

                // ===== 色彩风暴：percussive触发的暖色调偏移（~0.4s） =====
                float storm = uColorStormStrength;
                vColor.r += storm * 2.0;
                vColor.g -= storm * 1.0;
                vColor.b -= storm * 0.8;

                // ===== snare闪爆：增强当前颜色的亮度 + 大小，保留原有色相 =====
                vec3 sizzleColor = vColor * 1.65;
                vColor = mix(vColor, sizzleColor, clamp(sizzle * 0.55, 0.0, 1.0));
                gl_PointSize *= (1.0 + sizzle * 0.4) * uPointSizeScale;

                vOpacity = 0.3 + flicker * 0.5 + uAudioEnergy * 0.8
                         + shockIntensity * 0.5
                         + storm * 0.3
                         + sizzle * 0.5;
            }
        `}getGalaxyFragmentShader(){return`
            uniform float uBrightness;
            varying vec3 vColor;
            varying float vOpacity;
            void main() {
                float dist = distance(gl_PointCoord, vec2(0.5));
            if (dist > 0.5) discard;

            // 锐利星点：全实心圆 + 仅边缘1px抗锯齿过渡
            float alpha = 1.0 - smoothstep(0.45, 0.5, dist);
            gl_FragColor = vec4(vColor * uBrightness * 2.5, alpha * vOpacity);
            }
        `}refreshPerceptualPalette(){this._perceptualPalette=E({core:this.settings.colorCore,mid:this.settings.colorMid,outer:this.settings.colorOuter}),this.syncLinearColorCache()}syncLinearColorCache(){[`core`,`mid`,`outer`].forEach(e=>{let t=D(this._perceptualPalette[e]);this._colorCache[e].setRGB(t[0],t[1],t[2],r)})}createGalaxy(){this.galaxyPoints&&(this.scene.remove(this.galaxyPoints),this.galaxyPoints.geometry&&this.galaxyPoints.geometry.dispose(),this.galaxyPoints.material&&this.galaxyPoints.material.dispose());let t=new e,n=new Float32Array(this.settings.galaxyCount*3),r=new Float32Array(this.settings.galaxyCount),a=new Float32Array(this.settings.galaxyCount);for(let e=0;e<this.settings.galaxyCount;e++){let t=e*3,i=Math.random()*this.settings.galaxyRadius,o=e%this.settings.branches/this.settings.branches*Math.PI*2,s=i*.01,c=Math.random()**3*(Math.random()<.5?1:-1)*.45*i,l=Math.random()**4*(Math.random()<.5?1:-1)*.2*i,u=Math.random()**3*(Math.random()<.5?1:-1)*.45*i;n[t]=Math.cos(o+s)*i+c,n[t+1]=l,n[t+2]=Math.sin(o+s)*i+u,r[e]=Math.random()*.8+.1,a[e]=Math.random()*3+1}t.setAttribute(`position`,new d(n,3)),t.setAttribute(`aScale`,new d(r,1)),t.setAttribute(`aFlickerSpeed`,new d(a,1));let s=this._colorCache,c=new o({depthWrite:!1,transparent:!0,...this.getTransparentLightBlending(),uniforms:{uTime:{value:0},uSize:{value:this.settings.particleSize},uPointSizeScale:{value:this.getPointSizeScale()},uAudioEnergy:{value:0},uBass:{value:0},uMid:{value:0},uHigh:{value:0},uGalaxyRadius:{value:this.settings.galaxyRadius},uShockwaveStrength:{value:0},uShockwaveRadius:{value:0},uKickPulseStrength:{value:0},uSizzleStrength:{value:0},uColorStormStrength:{value:0},uColorCore:{value:s.core.clone()},uColorMid:{value:s.mid.clone()},uColorOuter:{value:s.outer.clone()},uBrightness:{value:this.settings.particleBrightness}},vertexShader:this.getGalaxyVertexShader(),fragmentShader:this.getGalaxyFragmentShader()});this.galaxyPoints=new i(t,c),this.scene.add(this.galaxyPoints)}updateColors(){if(this.refreshPerceptualPalette(),!this.galaxyPoints)return;let e=this.galaxyPoints.material.uniforms,t=this._colorCache;e.uColorCore.value.copy(t.core),e.uColorMid.value.copy(t.mid),e.uColorOuter.value.copy(t.outer)}_refreshControllers(){if(!this.gui)return;let e=t=>{t.controllers.forEach(e=>e.updateDisplay()),t.folders&&Object.values(t.folders).forEach(t=>e(t))};e(this.gui)}applyPresetSettings(e){let t=this.scenePresets[e];switch(this.settings.preset=e,this.settings.galaxyCount=t.galaxyCount,this.settings.branches=t.branches,this.settings.galaxyRadius=t.galaxyRadius,this.settings.bloomStrength=this.DEFAULTS.bloomStrength,e){case`spiral`:this.settings.colorCore=`#ffaa00`,this.settings.colorMid=`#00aaff`,this.settings.colorOuter=`#aa00ff`;break;case`colorful`:this.settings.colorCore=`#ff0066`,this.settings.colorMid=`#00ffaa`,this.settings.colorOuter=`#ffaa00`;break;case`minimal`:this.settings.colorCore=`#ffffff`,this.settings.colorMid=`#aaaaaa`,this.settings.colorOuter=`#666666`,this.settings.bloomStrength=1;break;case`dense`:this.settings.colorCore=`#ffdd55`,this.settings.colorMid=`#00f2ff`,this.settings.colorOuter=`#cc66ff`;break;default:this.settings.colorCore=`#ffdd55`,this.settings.colorMid=`#00f2ff`,this.settings.colorOuter=`#cc66ff`}}loadScenePreset(e){Object.hasOwn(this.scenePresets,e)&&(this.applyPresetSettings(e),this.bloomPass&&(this.bloomPass.strength=this.getDisplayBloomStrength(this.settings.bloomStrength),this.bloomPass.radius=this.settings.bloomRadius,this.bloomPass.threshold=this.settings.bloomThreshold),this.refreshPerceptualPalette(),this.requestGalaxyRebuild(),this.gui&&this._refreshControllers())}setupPostProcessing(){let e=this.canvas,t=new h(this.scene,this.camera);this.bloomPass=new y(new s(p(e).width,p(e).height),this.getDisplayBloomStrength(this.settings.bloomStrength),this.settings.bloomRadius,this.settings.bloomThreshold);let n=this.renderer.getSize(new s),r=this.renderer.getPixelRatio();this._msaaTarget=new a(Math.floor(n.width*r),Math.floor(n.height*r),{type:c,samples:4}),this.composer=new _(this.renderer,this._msaaTarget),this.composer.setSize(n.width,n.height),this.composer.addPass(t),this.composer.addPass(this.bloomPass),Object.assign(this.bloomPass.blendMaterial,this.getTransparentLightBlending(!0)),this.outputPass=new g,this.composer.addPass(this.outputPass)}getTransparentLightBlending(e=!1){return{blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,premultipliedAlpha:e}}setupGUI(){this.createGUIContainer(),this.gui=new b({title:`5.宇宙星河`,container:this.guiContainer});let e=this.gui.addFolder(`预设场景`),t={};Object.keys(this.scenePresets).forEach(e=>{t[this.scenePresets[e].name]=e}),e.add(this.settings,`preset`,t).name(`场景预设`).onChange(e=>{this.loadScenePreset(e)}),e.open();let n=this.gui.addFolder(`视觉效果`);n.addColor(this.settings,`colorCore`).name(`核心颜色`).onChange(()=>{this.updateColors()}),n.addColor(this.settings,`colorMid`).name(`中间颜色`).onChange(()=>{this.updateColors()}),n.addColor(this.settings,`colorOuter`).name(`外部颜色`).onChange(()=>{this.updateColors()}),n.add(this.settings,`particleSize`,1,15,.5).name(`粒子大小`).onChange(e=>{this.galaxyPoints&&(this.galaxyPoints.material.uniforms.uSize.value=e)});let r=this.gui.addFolder(`泛光效果`);r.add(this.settings,`bloomStrength`,0,5,.1).name(`泛光强度`).onChange(e=>{this.bloomPass&&(this.bloomPass.strength=this.getDisplayBloomStrength(e))}),r.add(this.settings,`bloomRadius`,0,2,.1).name(`泛光范围`).onChange(e=>{this.bloomPass&&(this.bloomPass.radius=e)}),r.add(this.settings,`bloomThreshold`,0,1,.05).name(`泛光阈值`).onChange(e=>{this.bloomPass&&(this.bloomPass.threshold=e)}),n.add(this.settings,`particleBrightness`,.1,3,.05).name(`粒子亮度`).onChange(e=>{this.galaxyPoints&&(this.galaxyPoints.material.uniforms.uBrightness.value=e)}),n.open();let i=this.gui.addFolder(`音频响应控制`);i.add(this.settings,`audioEnabled`).name(`启用音频响应`),i.add(this.settings,`energySensitivity`,0,2,.05).name(`整体响应强度`),i.add(this.settings,`bassResponse`,0,2,.05).name(`低频响应`),i.add(this.settings,`midResponse`,0,2,.05).name(`中频响应`),i.add(this.settings,`highResponse`,0,2,.05).name(`高频响应`),i.add(this.settings,`motionResponse`,0,2,.05).name(`运动响应`),i.add(this.settings,`beatPulseStrength`,0,2,.05).name(`节拍脉冲`),i.add(this.settings,`shockwaveStrength`,0,2,.1).name(`冲击波强度`),i.add(this.settings,`kickStrength`,0,2,.1).name(`心跳强度`),i.add(this.settings,`sizzleStrength`,0,2,.1).name(`闪爆强度`),i.add(this.settings,`colorStormStrength`,0,2,.1).name(`色暴强度`),i.add(this.settings,`autoColorMode`).name(`自动颜色模式`),i.add(this.settings,`colorChangeSpeed`,.1,1,.05).name(`颜色变化速度`),i.open();let a=this.gui.addFolder(`动画控制`);a.add(this.settings,`rotationSpeed`,0,.2,.01).name(`旋转速度`).onChange(e=>{this.controls&&(this.controls.autoRotateSpeed=e*10)}),a.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(e=>{this.controls&&(this.controls.autoRotate=e)}),a.open(),this.gui.hide()}createGUIContainer(){this.guiContainer=C(`Animation11-gui-container`),w(`Animation11-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=x(`Animation11-settings-button`),this._onSettingsClick=()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()},this.settingsButton.addEventListener(`click`,this._onSettingsClick),document.body.appendChild(this.settingsButton)}_updateShaderUniforms(e=1){let t=this.audioFeature;if(!t||!this.settings.audioEnabled||!this.galaxyPoints)return;let n=Math.min(t.bass*this.settings.bassResponse,1),r=Math.min(t.mid*this.settings.midResponse,1),i=Math.min(t.high*this.settings.highResponse,1),a=Math.min(t.energy*this.settings.energySensitivity,1),o=t.beat*this.settings.beatPulseStrength,s=Math.min(a+o,1.2);t.beat>.3&&this._shockwaveStrength<.1&&(this._shockwaveStrength=(.5+n*.8)*this.settings.shockwaveStrength,this._shockwaveRadius=.02),this._percussive=t.percussive||0,(t.kick||0)>.3&&this._kickPulseStrength<.05&&(this._kickPulseStrength=(.5+n*.5)*this.settings.kickStrength);let c=Math.max(t.snare||0,t.hihat||0);c>.3&&this._sizzleStrength<.05&&(this._sizzleStrength=(.4+c*.6)*this.settings.sizzleStrength),(t.percussive||0)>.3&&this._colorStormStrength<.05&&(this._colorStormStrength=(.3+t.percussive*.7)*this.settings.colorStormStrength);let l=this.galaxyPoints.material;if(l.uniforms.uAudioEnergy.value=s,l.uniforms.uBass.value=n,l.uniforms.uMid.value=r,l.uniforms.uHigh.value=i,this.settings.autoColorMode&&t.energy>.01){let n=t.bass,r=t.mid,i=t.high,a=n+r+i+.001,o=(n*0+r*.33+i*.66)/a,s=1-(1-Math.min(this.settings.colorChangeSpeed*.05,.5))**e,c=this._colorCache,l=this._perceptualPalette.core,u=o-(Math.hypot(l[1],l[2])<=1e-8?o:(Math.atan2(l[2],l[1])/(Math.PI*2)%1+1)%1);u>.5&&--u,u<-.5&&(u+=1),Math.abs(u)<.002&&(u=0);let d=u*s;if([`core`,`mid`,`outer`].forEach(e=>{let t=this._perceptualPalette[e],[n,r]=T(t[1],t[2],d),i=[t[0],n,r];this._perceptualPalette[e]=i}),this.syncLinearColorCache(),this.galaxyPoints){let e=this.galaxyPoints.material.uniforms;e.uColorCore.value.copy(c.core),e.uColorMid.value.copy(c.mid),e.uColorOuter.value.copy(c.outer)}}}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}render(){let e=this.getResponseDelta();if(document.hidden)return;let t=e*60;if(this._hasSystemPhase||(this.elapsed=performance.now()),this.galaxyPoints&&(this.galaxyPoints.material.uniforms.uTime.value=this.elapsed),this.galaxyPoints){let e=.985-(this._percussive||0)*.02;this._shockwaveStrength*=e**+t,this._shockwaveRadius+=.015*t,this._kickPulseStrength*=.96**t,this._sizzleStrength*=.93**t,this._colorStormStrength*=.95**t;let n=this.galaxyPoints.material.uniforms;n.uShockwaveStrength.value=this._shockwaveStrength,n.uShockwaveRadius.value=this._shockwaveRadius,n.uKickPulseStrength.value=this._kickPulseStrength,n.uSizzleStrength.value=this._sizzleStrength,n.uColorStormStrength.value=this._colorStormStrength}let n=this.settings.audioEnabled&&this.hasAudioData&&this.audioFeature;if(n)this._updateShaderUniforms(t);else if(this.galaxyPoints){let e=this.galaxyPoints.material.uniforms;e.uAudioEnergy.value=0,e.uBass.value=0,e.uMid.value=0,e.uHigh.value=0}let r=n?1+(this.audioFeature.motion??0)*this.settings.motionResponse*2:1;this.controls.autoRotate=this.settings.autoRotate,this.controls.autoRotateSpeed=this.settings.rotationSpeed*10*r,this.controls.update(e),this.composer&&this.composer.render()}getPointSizeScale(){let{width:e,height:t}=p(this.canvas),n=Math.min(e,16/9*t)/1920;return l.clamp(n,.5,1.5)*this.renderer.getPixelRatio()}getDisplayBloomStrength(e){return e*(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1024?.5:1)}updateCameraProjection(e){this.camera.aspect=e,this.camera.zoom=l.clamp(1-(1-e)*.35,.8,1),this.camera.updateProjectionMatrix()}onWindowResize(){let e=this.canvas,t=p(e).width,n=p(e).height;this.camera&&this.renderer&&this.composer&&(this.updateCameraProjection(t/n),this.renderer.setSize(t,n),this.composer.setSize(t,n),this.galaxyPoints&&(this.galaxyPoints.material.uniforms.uPointSizeScale.value=this.getPointSizeScale()),this.bloomPass&&(this.bloomPass.strength=this.getDisplayBloomStrength(this.settings.bloomStrength)))}resetState(){this._lastResponseTime=null,this.audioFeature=null,this.hasAudioData=!1,this.elapsed=0,this._hasSystemPhase=!1,this._shockwaveStrength=0,this._shockwaveRadius=0,this._kickPulseStrength=0,this._sizzleStrength=0,this._colorStormStrength=0,this._percussive=0,this.galaxyPoints&&this.updateColors()}requestGalaxyRebuild(){this._guiPreferencesLoading?this._pendingGalaxyRebuild=!0:this.createGalaxy()}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingGalaxyRebuild=!1}endGuiPreferencesLoad(e=!0){this._guiPreferencesLoading=!1;let t=e&&this._pendingGalaxyRebuild;this._pendingGalaxyRebuild=!1,t&&this.createGalaxy()}resetGuiCamera(){if(!this.camera||!this.controls)return;let{autoRotate:e,enableDamping:t}=this.controls;this.controls.autoRotate=!1,this.controls.enableDamping=!1,this.controls.update();let n=this.DEFAULTS.cameraPosition;this.settings.cameraPosition={...n},this.camera.position.set(n.x,n.y,n.z),this.controls.target.set(0,0,0),this.controls.update(),this.controls.enableDamping=t,this.controls.autoRotate=e}updateWithAudioData(e,t){Number.isFinite(t)&&(this.elapsed=t,this._hasSystemPhase=!0),this.audioFeature=e?.isPlaying===!1?null:e?.audioFeature?.animation??null,this.hasAudioData=this.audioFeature!==null}setEffectMode(e){return Object.hasOwn(this.scenePresets,e)?(this.loadScenePreset(e),!0):!1}updateSettings(e){let t=this.settings.cameraPosition,n=Object.hasOwn(this.scenePresets,e.preset);if(n&&this.applyPresetSettings(e.preset),Object.assign(this.settings,e),e.cameraPosition){let n={x:e.cameraPosition.x??t.x,y:e.cameraPosition.y??t.y,z:e.cameraPosition.z??t.z};this.settings.cameraPosition=n,this.camera.position.set(n.x,n.y,n.z)}(n||e.colorCore!==void 0||e.colorMid!==void 0||e.colorOuter!==void 0)&&this.updateColors(),(n||e.bloomStrength!==void 0)&&(this.bloomPass.strength=this.getDisplayBloomStrength(this.settings.bloomStrength)),e.bloomRadius!==void 0&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&(this.bloomPass.threshold=e.bloomThreshold),e.particleSize!==void 0&&this.galaxyPoints&&(this.galaxyPoints.material.uniforms.uSize.value=e.particleSize),e.particleBrightness!==void 0&&this.galaxyPoints&&(this.galaxyPoints.material.uniforms.uBrightness.value=e.particleBrightness),(n||e.galaxyCount!==void 0||e.galaxyRadius!==void 0||e.branches!==void 0)&&this.requestGalaxyRebuild(),this.gui&&this._refreshControllers()}dispose(){this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,this.settingsButton&&this._onSettingsClick&&this.settingsButton.removeEventListener(`click`,this._onSettingsClick),S(this.settingsButton,this.guiContainer,this.gui),this.controls&&this.controls.dispose(),this.galaxyPoints&&(this.scene.remove(this.galaxyPoints),this.galaxyPoints.geometry&&this.galaxyPoints.geometry.dispose(),this.galaxyPoints.material&&this.galaxyPoints.material.dispose()),this.bloomPass&&this.bloomPass.dispose(),this.outputPass?.dispose(),this.composer?this.composer.dispose():this._msaaTarget?.dispose(),this._msaaTarget=null,this.scene=null,this.renderer&&this.renderer.dispose(),this.canvas.style.mixBlendMode=this.previousCanvasMixBlendMode,console.log(`✅ Animation11 资源已清理`)}getAudioDataForUI(){let e=this.audioFeature;return{bass:e?e.bass:0,mid:e?e.mid:0,high:e?e.high:0,energy:e?e.energy:0}}getPerformanceData(){return{fps:0,particleCount:this.settings.galaxyCount}}};export{O as default};