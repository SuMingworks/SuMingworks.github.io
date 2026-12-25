import{B as e,K as t,Lr as n,Q as r,Qn as i,Ur as a,ca as o,co as s,lr as c,sa as l,z as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as d,r as f}from"./VisualizationApp-CO92nW_H.js";import{E as p,_ as m,g as h,v as g}from"./dist-DKq6-tu0.js";import{t as _}from"./AnimationCameraControls-DVq7QHF1.js";import{t as v}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as y,i as b,n as x,r as S,t as C}from"./GUIHelper-BEGkF_Fq.js";var w=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:e?200:201,blendDstAlpha:e?201:205,premultipliedAlpha:e}),T=e=>Object.assign(e.blendMaterial,w(!0)),E=1e5,D=1e3,O=class{constructor(e,t={}){this.canvas=e,this.colorThemes={rainbow:{name:`彩虹律动`,baseColor:`#ffd43b`,hueVariation:.5,saturationBoost:1.8},monochrome:{name:`单色渐变`,baseColor:`#ffffff`,hueVariation:0,saturationBoost:0}};let n={color:`#ffd43b`,colorTheme:`rainbow`,bloomStrength:.15,bloomRadius:.1,bloomThreshold:.9,audioSensitivity:1,wingWidth:3,zWidth:.4,autoRotate:!1,particleSize:2.6,particleCount:45e3,cameraPosition:{x:0,y:2,z:12},particleBrightness:1,trailRatio:.25,trailSize:2.6,trailBrightness:1,trailOpacity:1,motionIntensity:.6,brightnessIntensity:1,textureIntensity:0,smoothnessIntensity:1,variationIntensity:0};this.settings={...n,...t},this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.outputPass=null,this.particleSystem=null,this.geometry=null,this.shaderMaterial=null,this.particleCount=this.settings.particleCount,this.audioFreq=0,this.lowFreq=0,this.bass=0,this.mid=0,this.high=0,this.smoothedAudioFreq=0,this.smoothedLowFreq=0,this.motionVal=0,this.brightnessVal=0,this.textureVal=0,this.smoothnessVal=0,this.variationVal=0,this.kickTrigger=0,this.snareTrigger=0,this.hihatTrigger=0,this.downbeatTrigger=0,this.smoothedKick=0,this.smoothedSnare=0,this.smoothedHihat=0,this.smoothedDownbeat=0,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.hasAudioData=!1,this.settingsButton=null,this.init()}init(){try{return this.setupThreeJS(),this.createParticleSystem(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),console.log(`✅ AnimationShape4 初始化成功`),!0}catch(e){console.error(`❌ AnimationShape4 初始化失败:`,e);try{this.dispose()}catch(e){console.error(`AnimationShape4 初始化清理失败:`,e)}throw e}}setupThreeJS(){let{width:e,height:t}=f(this.canvas);this.scene=new l,this.camera=new n(50,e/t,.1,1e3),this.updateStageProjection(e,t),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,1,0),this.renderer=new p({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setSize(e,t),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(d(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.outputColorSpace=i,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new _(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.target.set(0,1,0),this.controls.saveState(),this.crystalTexture=this.createCrystalTexture()}createCrystalTexture(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let n=e.getContext(`2d`);n.fillStyle=`black`,n.fillRect(0,0,64,64);let r=n.createRadialGradient(32,32,0,32,32,32);return r.addColorStop(0,`rgba(255, 255, 255, 1)`),r.addColorStop(.2,`rgba(200, 230, 255, 0.8)`),r.addColorStop(.5,`rgba(50, 100, 255, 0.2)`),r.addColorStop(1,`rgba(0, 0, 0, 0)`),n.fillStyle=r,n.beginPath(),n.arc(32,32,30,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255, 255, 255, 0.5)`,n.lineWidth=1,n.beginPath(),n.moveTo(32,10),n.lineTo(32,54),n.moveTo(10,32),n.lineTo(54,32),n.stroke(),new t(e)}createParticleSystem(){if(this.particleSystem){this.setParticleCount(this.settings.particleCount);return}this.particleCount=this.clampParticleCount(this.settings.particleCount),this.geometry=new e;let t=new Float32Array(E*3),n=new Float32Array(E*3);for(let e=0;e<E;e++){let r=Math.random()>.5?1:-1,i=Math.random(),a=i**2*this.settings.wingWidth*r,o=i**.5*4+(Math.random()-.5)*.5;a*=o*.5,t[e*3]=a,t[e*3+1]=o-1,t[e*3+2]=(Math.random()-.5)*this.settings.zWidth,n[e*3]=.2+Math.random()*.5,n[e*3+1]=Math.random()*Math.PI*2,n[e*3+2]=+(Math.random()<this.settings.trailRatio)}this.geometry.setAttribute(`position`,new u(t,3)),this.geometry.setAttribute(`extra`,new u(n,3)),this.geometry.setDrawRange(0,this.particleCount),this.shaderMaterial=new o({uniforms:{uTime:{value:0},uColor:{value:new r(this.settings.color)},uTexture:{value:this.crystalTexture},uAudioFreq:{value:0},uLowFreq:{value:0},uSize:{value:this.settings.particleSize},uTrailSize:{value:this.settings.trailSize},uPointScale:{value:1},uColorIntensity:{value:1},uHueShift:{value:0},uBrightness:{value:this.settings.particleBrightness},uTrailBrightness:{value:this.settings.trailBrightness},uTrailOpacity:{value:this.settings.trailOpacity},uMotion:{value:0},uBrightnessFeat:{value:0},uTextureFeat:{value:0},uSmoothness:{value:0},uVariation:{value:0},uKick:{value:0},uSnare:{value:0},uHihat:{value:0},uDownbeat:{value:0}},vertexShader:`
                uniform float uTime;
                uniform float uAudioFreq;
                uniform float uLowFreq;
                uniform float uSize;
                uniform float uTrailSize;
                uniform float uPointScale;
                uniform float uMotion;
                uniform float uTextureFeat;
                uniform float uSmoothness;
                uniform float uVariation;
                uniform float uKick;
                uniform float uSnare;
                uniform float uHihat;
                attribute vec3 extra;
                varying float vOpacity;
                varying float vIsTrail;
                varying float vRotation;

                void main() {
                    vec3 pos = position;
                    float speed = extra.x;
                    float rnd = extra.y;
                    vIsTrail = extra.z;
                    
                    // kick 节拍脉冲 - 整体轻微膨胀
                    float kickPulse = uKick * 0.3;
                    pos *= (1.0 + kickPulse);
                    
                    // 让每个晶体随时间独立旋转
                    vRotation = rnd + uTime * (speed + 0.5);

                    if(vIsTrail > 0.5) {
                        float dropSpeed = speed * 1.5 + uLowFreq * 2.5;
                        float drop = mod(uTime * dropSpeed + rnd * 10.0, 12.0);
                        pos.y -= drop;
                        // 保留平滑度对拖尾的影响，但提高透明度下限，让翅膀下方的小粒子更清晰
                        float smoothFactor = mix(1.0, 0.55, min(uSmoothness, 1.0));
                        vOpacity = (1.0 - drop / 12.0) * (0.8 + uLowFreq) * smoothFactor;
                    } else {
                        // motion 驱动翅膀呼吸 + 微妙摆动（滑块控制呼吸幅度）
                        float motionAmp = 0.06 + uMotion * 0.3;
                        pos.y += sin(uTime + pos.x) * motionAmp;
                        pos.x *= (1.0 + uAudioFreq * 0.3);
                        // textureFeat 驱动横向微位移（滑块 0→3 时位移幅度明显）
                        pos.x += uTextureFeat * sin(uTime * 3.0 + rnd) * 1.5;
                        // snare/hihat 细微脉冲
                        pos.y += uSnare * 0.15 * sin(uTime * 5.0);
                        pos.z += uHihat * 0.08 * sin(uTime * 8.0 + rnd * 5.0);
                        // smoothness 影响透明度下限 - 越高粒子越亮越柔（滑块 0→3 时变化明显）
                        float minOpacity = clamp(0.3 + uSmoothness * 0.6, 0.3, 0.9);
                        vOpacity = minOpacity + sin(uTime * 2.0 + rnd * 10.0) * (1.0 - minOpacity) * 0.5 + uAudioFreq * 0.3;
                    }

                    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                    // variation 影响粒子大小抖动（滑块 0→3 时最大 ±72%）
                    float varScale = 1.0 + uVariation * sin(uTime * 4.0 + rnd * 20.0) * 1.5;
                    float pointSize = vIsTrail > 0.5 ? uTrailSize : uSize;
                    gl_PointSize = pointSize * varScale * uPointScale * (25.0 / max(6.0, -mvPosition.z));
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,fragmentShader:`
                uniform vec3 uColor;
                uniform sampler2D uTexture;
                uniform float uColorIntensity;
                uniform float uHueShift;
                uniform float uBrightness;
                uniform float uTrailBrightness;
                uniform float uTrailOpacity;
                uniform float uBrightnessFeat;
                uniform float uMotion;
                uniform float uVariation;
                uniform float uKick;
                uniform float uSnare;
                uniform float uHihat;
                uniform float uDownbeat;
                uniform float uTime;
                varying float vOpacity;
                varying float vIsTrail;
                varying float vRotation;

                // HSL 转 RGB 函数
                vec3 hsl2rgb(vec3 hsl) {
                    vec3 rgb = clamp(abs(mod(hsl.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
                    return hsl.z + hsl.y * (rgb - 0.5) * (1.0 - abs(2.0 * hsl.z - 1.0));
                }

                // RGB 转 HSL 函数
                vec3 rgb2hsl(vec3 rgb) {
                    float maxVal = max(rgb.r, max(rgb.g, rgb.b));
                    float minVal = min(rgb.r, min(rgb.g, rgb.b));
                    float h = 0.0, s = 0.0, l = (maxVal + minVal) * 0.5;
                    
                    if (maxVal != minVal) {
                        float d = maxVal - minVal;
                        s = l > 0.5 ? d / (2.0 - maxVal - minVal) : d / (maxVal + minVal);
                        
                        if (maxVal == rgb.r) {
                            h = (rgb.g - rgb.b) / d + (rgb.g < rgb.b ? 6.0 : 0.0);
                        } else if (maxVal == rgb.g) {
                            h = (rgb.b - rgb.r) / d + 2.0;
                        } else {
                            h = (rgb.r - rgb.g) / d + 4.0;
                        }
                        h /= 6.0;
                    }
                    return vec3(h, s, l);
                }

                void main() {
                    // UV 旋转逻辑
                    vec2 uv = gl_PointCoord - 0.5;
                    float s = sin(vRotation);
                    float c = cos(vRotation);
                    vec2 rotatedUV = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y) + 0.5;

                    vec4 tex = texture(uTexture, rotatedUV);
                    if (tex.r < 0.1) discard; // 过滤黑边

                    // 基础颜色
                    vec3 baseColor = vIsTrail > 0.5 ? uColor * 0.8 : uColor;
                    
                    // 音频驱动的颜色变化
                    vec3 hsl = rgb2hsl(baseColor);
                    hsl.x = mod(hsl.x + uHueShift, 1.0); // 色相偏移
                    hsl.y = min(hsl.y * uColorIntensity, 1.0); // 饱和度增强
                    // 限制低音对 HSL 明度的提升，减少高亮向白色偏移。
                    hsl.z = mix(hsl.z, hsl.z * 1.15, clamp(uColorIntensity - 1.0, 0.0, 1.0)); // 亮度增强
                    
                    vec3 dynamicColor = hsl2rgb(hsl);
                    
                    // brightnessFeat 增强亮度（滑块 0→3 时最大 +180%）
                    dynamicColor *= (1.0 + uBrightnessFeat * 3.0);
                    
                    // 节拍闪光效果
                    float beatFlash = max(uKick, uSnare) * 0.6 + uHihat * 0.3 + uDownbeat * 0.8;
                    dynamicColor *= (1.0 + beatFlash);
                    
                    // motion + variation 驱动脉冲闪烁
                    float featPulse = (uMotion + uVariation) * 0.3;
                    float pulse = sin(uTime * 10.0 + hsl.x * 10.0) * 0.1 + 1.0 + featPulse;
                    dynamicColor *= pulse;
                    
                    // 亮度增强处理
                    float brightness = vIsTrail > 0.5 ? uTrailBrightness : uBrightness;
                    float opacity = vIsTrail > 0.5 ? uTrailOpacity : 1.0;
                    gl_FragColor = vec4(dynamicColor * tex.rgb * 1.5 * brightness, tex.r * vOpacity * opacity);
                }
            `,transparent:!0,...w(),depthWrite:!1}),this.particleSystem=new a(this.geometry,this.shaderMaterial),this.scene.add(this.particleSystem)}clampParticleCount(e){return Math.max(D,Math.min(E,Math.round(e/1e3)*1e3))}setParticleCount(e){this.particleCount=this.clampParticleCount(e),this.settings.particleCount=this.particleCount,this.geometry?.setDrawRange(0,this.particleCount)}rebuildWings(){if(this.particleSystem){let e=this.geometry.attributes.position.array;for(let t=0;t<E;t++){let n=Math.random()>.5?1:-1,r=Math.random(),i=r**2*this.settings.wingWidth*n,a=r**.5*4+(Math.random()-.5)*.5;i*=a*.5,e[t*3]=i,e[t*3+1]=a-1,e[t*3+2]=(Math.random()-.5)*this.settings.zWidth}this.geometry.attributes.position.needsUpdate=!0}}updateTrailRatio(){let e=this.geometry?.getAttribute(`extra`);if(e){for(let t=0;t<E;t++)e.array[t*3+2]=+(Math.random()<this.settings.trailRatio);e.needsUpdate=!0}}setupPostProcessing(){let e=this.canvas,t=new m(this.scene,this.camera);this.bloomPass=new v(new s(f(e).width,f(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer=new g(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),T(this.bloomPass),this.outputPass=new h,this.composer.addPass(this.outputPass)}setupGUI(){this.createGUIContainer();let e={randomColor:()=>{let e=[`#4facfe`,`#00f2fe`,`#ff6b6b`,`#51cf66`,`#ffd43b`,`#cc5de8`],t=e[Math.floor(Math.random()*e.length)];this.settings.color=t,this.shaderMaterial.uniforms.uColor.value.set(t),this.gui&&this.gui.controllersRecursive().forEach(e=>{e.property===`color`&&e.updateDisplay()})},applyColorTheme:e=>{let t=this.colorThemes[e];t&&(this.settings.colorTheme=e,e===`monochrome`?this.shaderMaterial.uniforms.uColor.value.set(this.settings.color):(this.settings.color=t.baseColor,this.shaderMaterial.uniforms.uColor.value.set(t.baseColor)),this.gui&&this.gui.controllersRecursive().forEach(e=>{e.property===`color`&&e.updateDisplay()}))}};this.gui=new y({title:`4.晶羽流光`,container:this.guiContainer});let t=this.gui.addFolder(`视觉与晶体`),n={};Object.keys(this.colorThemes).forEach(e=>{n[this.colorThemes[e].name]=e}),t.add(this.settings,`colorTheme`,n).name(`颜色主题`).onChange(t=>{e.applyColorTheme(t)}),t.addColor(this.settings,`color`).name(`基础颜色`).onChange(e=>{this.shaderMaterial.uniforms.uColor.value.set(e)}),t.add(e,`randomColor`).name(`随机颜色`),t.open();let r=this.gui.addFolder(`翅膀粒子`);r.add(this.settings,`particleSize`,1,8,.1).name(`翅膀粒子大小`).onChange(e=>{this.shaderMaterial.uniforms.uSize.value=e}),r.add(this.settings,`particleCount`,1e3,1e5,1e3).name(`总粒子数量`).onChange(e=>{this.setParticleCount(e)}),r.add(this.settings,`wingWidth`,1,15,.1).name(`翅膀宽度`).onFinishChange(e=>{this.settings.wingWidth=e,this.rebuildWings()}),r.add(this.settings,`zWidth`,.1,2,.1).name(`Z轴宽度`).onFinishChange(e=>{this.settings.zWidth=e,this.rebuildWings()}),r.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(e=>{this.settings.autoRotate=e}),r.add(this.settings,`particleBrightness`,.1,3,.05).name(`翅膀粒子亮度`).onChange(e=>{this.shaderMaterial.uniforms.uBrightness.value=e}),r.open();let i=this.gui.addFolder(`拖尾粒子`);i.add(this.settings,`trailRatio`,0,1,.01).name(`拖尾占比`).onFinishChange(()=>this.updateTrailRatio()),i.add(this.settings,`trailSize`,1,8,.1).name(`拖尾大小`).onChange(e=>{this.shaderMaterial.uniforms.uTrailSize.value=e}),i.add(this.settings,`trailBrightness`,0,3,.05).name(`拖尾亮度`).onChange(e=>{this.shaderMaterial.uniforms.uTrailBrightness.value=e}),i.add(this.settings,`trailOpacity`,0,2,.05).name(`拖尾透明度`).onChange(e=>{this.shaderMaterial.uniforms.uTrailOpacity.value=e}),i.open();let a=this.gui.addFolder(`泛光效果`);a.add(this.settings,`bloomStrength`,0,5,.1).name(`泛光强度`).onChange(e=>{this.bloomPass.strength=e}),a.add(this.settings,`bloomRadius`,0,1,.01).name(`泛光范围`).onChange(e=>{this.bloomPass.radius=e}),a.add(this.settings,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>{this.bloomPass.threshold=e}),a.open();let o=this.gui.addFolder(`音频控制`);o.add(this.settings,`audioSensitivity`,0,3,.1).name(`驱动灵敏度`),o.add(this.settings,`motionIntensity`,0,3,.01).name(`运动强度`),o.add(this.settings,`brightnessIntensity`,0,3,.01).name(`亮度强度`),o.add(this.settings,`textureIntensity`,0,3,.01).name(`纹理强度`),o.add(this.settings,`smoothnessIntensity`,0,3,.01).name(`平滑强度`),o.add(this.settings,`variationIntensity`,0,3,.01).name(`变化强度`),o.open(),this.gui.hide()}createGUIContainer(){this.guiContainer=S(`Animation7-gui-container`),C(`Animation7-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=b(`Animation7-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}updateAudioAnalysis(){if(this.hasAudioData&&this.shaderMaterial){let e=this.settings.audioSensitivity,t=this.bass*e,n=this.mid*e,r=this.high*e;this.lowFreq=t,this.audioFreq=(n+r)*.5;let i=this.colorThemes[this.settings.colorTheme]||this.colorThemes.rainbow;this.shaderMaterial.uniforms.uColorIntensity.value=1+t*i.saturationBoost;let a=performance.now()*.001;this.shaderMaterial.uniforms.uHueShift.value=(Math.sin(a*.5)*.5+(n+r)*2)*i.hueVariation;let o=.08,s=this.settings.motionIntensity;this.smoothedAudioFreq+=(this.audioFreq-this.smoothedAudioFreq)*o,this.smoothedLowFreq+=(this.lowFreq-this.smoothedLowFreq)*o,this.shaderMaterial.uniforms.uAudioFreq.value=this.smoothedAudioFreq*s,this.shaderMaterial.uniforms.uLowFreq.value=this.smoothedLowFreq*s,this.shaderMaterial.uniforms.uMotion.value=this.motionVal*this.settings.motionIntensity*e,this.shaderMaterial.uniforms.uBrightnessFeat.value=this.brightnessVal*this.settings.brightnessIntensity*e,this.shaderMaterial.uniforms.uTextureFeat.value=this.textureVal*this.settings.textureIntensity*e,this.shaderMaterial.uniforms.uSmoothness.value=this.smoothnessVal*this.settings.smoothnessIntensity*e,this.shaderMaterial.uniforms.uVariation.value=this.variationVal*this.settings.variationIntensity*e;let c=.12;this.smoothedKick+=(this.kickTrigger-this.smoothedKick)*c,this.smoothedSnare+=(this.snareTrigger-this.smoothedSnare)*c,this.smoothedHihat+=(this.hihatTrigger-this.smoothedHihat)*c,this.smoothedDownbeat+=(this.downbeatTrigger-this.smoothedDownbeat)*c,this.shaderMaterial.uniforms.uKick.value=this.smoothedKick*s,this.shaderMaterial.uniforms.uSnare.value=this.smoothedSnare*s,this.shaderMaterial.uniforms.uHihat.value=this.smoothedHihat*s,this.shaderMaterial.uniforms.uDownbeat.value=this.smoothedDownbeat*s}else this.shaderMaterial&&(this.shaderMaterial.uniforms.uColor.value.set(this.settings.color),this.shaderMaterial.uniforms.uColorIntensity.value=1,this.shaderMaterial.uniforms.uHueShift.value=0,this.shaderMaterial.uniforms.uAudioFreq.value=0,this.shaderMaterial.uniforms.uLowFreq.value=0,this.shaderMaterial.uniforms.uBrightness.value=this.settings.particleBrightness,this.shaderMaterial.uniforms.uMotion.value=0,this.shaderMaterial.uniforms.uBrightnessFeat.value=0,this.shaderMaterial.uniforms.uTextureFeat.value=0,this.shaderMaterial.uniforms.uSmoothness.value=0,this.shaderMaterial.uniforms.uVariation.value=0,this.shaderMaterial.uniforms.uKick.value=0,this.shaderMaterial.uniforms.uSnare.value=0,this.shaderMaterial.uniforms.uHihat.value=0,this.shaderMaterial.uniforms.uDownbeat.value=0)}render(){if(this.scene&&this.camera&&this.renderer&&this.controls)try{if(this.shaderMaterial){let{width:e,height:t}=f(this.canvas),n=c.clamp(Math.min(e/1920,t/1080),.5,1.5);this.shaderMaterial.uniforms.uPointScale.value=n*this.renderer.getPixelRatio(),this.shaderMaterial.uniforms.uTime.value=performance.now()*.001}this.updateAudioAnalysis(),this.settings.autoRotate?(this.controls.autoRotate=!0,this.controls.autoRotateSpeed=.5):this.controls.autoRotate=!1,this.controls.update(),this.composer?this.composer.render():this.renderer&&this.scene&&this.camera&&this.renderer.render(this.scene,this.camera)}catch(e){console.error(`渲染错误:`,e)}}updateStageProjection(e,t){this.camera.aspect=e/t,this.camera.zoom=Math.min(1,this.camera.aspect)**1.55,this.camera.updateProjectionMatrix()}onWindowResize(){let{width:e,height:t}=f(this.canvas);this.updateStageProjection(e,t),this.renderer.setSize(e,t),this.composer.setSize(e,t)}updateWithAudioData(e){let t=e?.audioFeature?.animation;if(!t){this.hasAudioData=!1;return}let n=t.bass??0,r=t.mid??0,i=t.high??0,a=(n+r)*.75,o=i,s=r,c=1-n,l=(n+r+i)/3;this.motionVal=(t.motion??0)+a*.3,this.brightnessVal=(t.brightness??0)+o*.3,this.textureVal=(t.texture??0)+s*.3,this.smoothnessVal=(t.smoothness??0)+c*.2,this.variationVal=(t.variation??0)+l*.3,e.beat&&(this.kickTrigger=e.beat.kick||0,this.snareTrigger=e.beat.snare||0,this.hihatTrigger=e.beat.hihat||0,this.downbeatTrigger=e.beat.downbeat||0),this.bass=n,this.mid=r,this.high=i,this.hasAudioData=!0}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){if(Object.assign(this.settings,e),e.cameraPosition&&this.camera.position.set(e.cameraPosition.x||this.settings.cameraPosition.x,e.cameraPosition.y||this.settings.cameraPosition.y,e.cameraPosition.z||this.settings.cameraPosition.z),e.color!==void 0&&this.shaderMaterial.uniforms.uColor.value.set(e.color),e.bloomStrength!==void 0&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&(this.bloomPass.threshold=e.bloomThreshold),e.particleSize!==void 0&&(this.shaderMaterial.uniforms.uSize.value=e.particleSize),e.particleCount!==void 0&&this.setParticleCount(e.particleCount),e.trailRatio!==void 0&&this.updateTrailRatio(),e.trailSize!==void 0&&(this.shaderMaterial.uniforms.uTrailSize.value=e.trailSize),e.trailBrightness!==void 0&&(this.shaderMaterial.uniforms.uTrailBrightness.value=e.trailBrightness),e.trailOpacity!==void 0&&(this.shaderMaterial.uniforms.uTrailOpacity.value=e.trailOpacity),(e.wingWidth!==void 0||e.zWidth!==void 0)&&this.rebuildWings(),e.particleBrightness!==void 0&&(this.shaderMaterial.uniforms.uBrightness.value=e.particleBrightness),e.colorTheme!==void 0){let t=this.colorThemes[e.colorTheme];t&&(e.colorTheme===`monochrome`?this.shaderMaterial.uniforms.uColor.value.set(this.settings.color):(this.settings.color=t.baseColor,this.shaderMaterial.uniforms.uColor.value.set(t.baseColor)))}}resetGuiCamera(){if(!this.camera||!this.controls)return;let{width:e,height:t}=f(this.canvas);this.updateStageProjection(e,t);let n=this.settings.cameraPosition;this.camera.position.set(n.x,n.y,n.z),this.controls.target.set(0,1,0),this.controls.update()}dispose(){x(this.settingsButton,this.guiContainer,this.gui),this.particleSystem&&this.scene.remove(this.particleSystem),this.geometry&&this.geometry.dispose(),this.shaderMaterial&&this.shaderMaterial.dispose(),this.crystalTexture&&this.crystalTexture.dispose(),this.controls&&this.controls.dispose(),this.composer&&this.composer.dispose(),this.bloomPass&&this.bloomPass.dispose(),this.outputPass&&this.outputPass.dispose(),this.renderer&&this.renderer.dispose(),console.log(`✅ AnimationShape4 资源已清理`)}getAudioDataForUI(){return{bass:this.bass,mid:this.mid,high:this.high}}playAudio(){console.log(`音频播放由系统控制`)}pauseAudio(){console.log(`音频暂停由系统控制`)}};export{O as default};