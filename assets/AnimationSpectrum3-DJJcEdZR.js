import{B as e,It as t,L as n,Lr as r,Mr as i,Q as a,Qn as o,Ur as s,ca as c,co as l,gn as u,mr as d,sa as f,z as p}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as m,n as h,r as g}from"./VisualizationApp-DTJNNXFw.js";import{E as _,_ as v,g as y,v as b}from"./dist-DKq6-tu0.js";import{t as x}from"./AnimationCameraControls-DRTTfE91.js";import{t as S}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as C,i as w,n as T,r as E,t as D}from"./GUIHelper-Cf4k5fLs.js";var O=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:e?200:201,blendDstAlpha:e?201:205,premultipliedAlpha:e}),k=e=>Object.assign(e.blendMaterial,O(!0)),A=class{constructor(e,t={}){this.canvas=e;let n=typeof navigator<`u`&&(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&typeof window<`u`&&window.innerWidth<1024);this._guiPreferencesLoading=!1,this._pendingGuiRebuilds=null;let r={bloom强度:.1,bloom半径:.1,bloom阈值:.8,bloom音频增幅:.1,echo残影消退:.25,echo叠加透明度:.45,跳动幅度:.1,跳动音频敏感度:.1,流动音频敏感度:.5,扩张音频敏感度:.12,抖动音频敏感度:.5,大小音频敏感度:.8,鼓点爆发强度:.5,柱数量:128,柱宽度:.2,柱高度系数:2,柱最小高度:.2,柱颜色速度:.02,鼓点闪光衰减:.92,粒子透明度:.3,颜色饱和度:1.5,颜色冷暖敏感度:.6,粒子分布半径:1,粒子数量:5e3,中心区域亮度:0,粒子大小:n?2:3,cameraPosition:{x:0,y:0,z:12},beatSensitivity:.1};this.settings={...r,...t,cameraPosition:{...r.cameraPosition,...t.cameraPosition}},this.defaultSettings=r,this.scene=null,this.barScene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.particles=null,this.particleMat=null,this.barMesh=null,this.barGeo=null,this.barMat=null,this.barDummy=new i,this.barColor=new a,this.echoCanvas=null,this.echoCtx=null,this.echoTempCanvas=null,this.echoTempCtx=null,this.audioFeature={bass:0,mid:0,high:0,energy:0,motion:0},this.brightness=0,this.kick=0,this.hasAudioData=!1,this._beatDecay=0,this._isReady=!1,this.fftData=new Float32Array(512),this.beatFlash=0,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.time=0,this.settingsButton=null;try{this.init()}catch(e){throw this.dispose(),e}this._lastResponseTime=null,this._onResponseVisibilityChange=()=>{this._lastResponseTime=null},document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._isReady=!0}init(){try{return this.setupThreeJS(),this.setupEchoCanvas(),this.createParticles(this.settings.粒子数量),this.createBars(this.settings.柱数量),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),this.resizeHandler=()=>this.onWindowResize(),m(this.canvas)||window.addEventListener(`resize`,this.resizeHandler),console.log(`✅ AnimationSpectrum3 初始化成功`),!0}catch(e){throw console.error(`❌ AnimationSpectrum3 初始化失败:`,e),e}}setupThreeJS(){let e=this.canvas;this.scene=new f,this.barScene=new f,this.camera=new r(60,g(e).width/g(e).height,.1,1e3),this.camera.zoom=Math.min(1,this.camera.aspect)**.65,this.camera.updateProjectionMatrix(),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,0,0),this.renderer=new _({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setSize(g(e).width,g(e).height),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(h(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.outputColorSpace=o,this.canvas.style.position=`fixed`,this.canvas.style.left=`0`,this.canvas.style.top=`0`,this.canvas.style.zIndex=`0`,this.canvas.style.pointerEvents=`auto`,this.canvas.style.opacity=`0`,this.canvas.style.width=g(e).width+`px`,this.canvas.style.height=g(e).height+`px`,this.controls=new x(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minDistance=3,this.controls.maxDistance=1/0,this.controls.saveState(),this.controls.update()}setupEchoCanvas(){let e=this.canvas;this.echoCanvas=document.createElement(`canvas`),this.echoCanvas.id=`AnimationSpectrum3-echo-canvas`,this.echoCtx=this.echoCanvas.getContext(`2d`),this.echoCanvas.width=g(e).width,this.echoCanvas.height=g(e).height,this.echoCanvas.style.position=`fixed`,this.echoCanvas.style.left=`0`,this.echoCanvas.style.top=`0`,this.echoCanvas.style.width=`100%`,this.echoCanvas.style.height=`100%`,this.echoCanvas.style.zIndex=`1`,this.echoCanvas.style.pointerEvents=`none`,this.echoCanvas.style.background=`transparent`,document.body.appendChild(this.echoCanvas),this.visibleCanvas=this.echoCanvas,this.echoTempCanvas=document.createElement(`canvas`),this.echoTempCtx=this.echoTempCanvas.getContext(`2d`),this.echoTempCanvas.width=this.echoCanvas.width,this.echoTempCanvas.height=this.echoCanvas.height}createBars(e){if(this._guiPreferencesLoading){this._pendingGuiRebuilds.bars=e;return}let r=this.fftData.length;if(e=Math.max(16,Math.min(r,Math.round(Number(e)||128))),this.settings.柱数量=e,this.barMesh){if(this.barGeo.parameters.width!==this.settings.柱宽度){let e=this.barGeo;this.barGeo=new n(this.settings.柱宽度,1,this.settings.柱宽度),this.barMesh.geometry=this.barGeo,e.dispose()}this.barMesh.count=e}else this.barGeo=new n(this.settings.柱宽度,1,this.settings.柱宽度),this.barMat=new d,this.barMesh=new u(this.barGeo,this.barMat,r),this.barMesh.instanceMatrix.setUsage(t),this.barMesh.count=e,this.barMesh.frustumCulled=!1,this.barScene.add(this.barMesh);for(let t=0;t<e;t++){let n=t/e*Math.PI*2,r=3.5;this.barDummy.position.set(Math.cos(n)*r,this.settings.柱最小高度*.5,Math.sin(n)*r),this.barDummy.rotation.y=-n,this.barDummy.scale.set(this.settings.柱宽度,this.settings.柱最小高度,this.settings.柱宽度),this.barDummy.updateMatrix(),this.barMesh.setMatrixAt(t,this.barDummy.matrix),this.barMesh.setColorAt(t,new a().setHSL(t/e,1,.6))}this.barMesh.instanceColor.needsUpdate=!0,this.barMesh.instanceMatrix.needsUpdate=!0}createParticleGeometry(t){let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t);for(let e=0;e<t;e++){let t=5+Math.random()*8,o=Math.random()*Math.PI*2,s=(Math.random()-.5)*2;n[e*3]=Math.cos(o)*t,n[e*3+1]=s,n[e*3+2]=Math.sin(o)*t;let c=Math.random(),l=new a().setHSL(c,1,.65);r[e*3]=l.r,r[e*3+1]=l.g,r[e*3+2]=l.b,i[e]=1+Math.random()*2}let o=new e;return o.setAttribute(`position`,new p(n,3)),o.setAttribute(`color`,new p(r,3)),o.setAttribute(`size`,new p(i,1)),o}createParticles(e){this.particles?this.recreateParticles(e):(this.particleMat||=new c({transparent:!0,depthWrite:!1,...O(),uniforms:{uTime:{value:0},uBass:{value:0},uMid:{value:0},uHigh:{value:0},uEnergy:{value:0},uMotion:{value:0},uBrightness:{value:0},uBeat:{value:0},uColorReaction:{value:this.settings.颜色冷暖敏感度},uOpacity:{value:this.settings.粒子透明度},uColorIntensity:{value:this.settings.颜色饱和度},uRadiusScale:{value:this.settings.粒子分布半径},uCenterBrightness:{value:this.settings.中心区域亮度},uSizeScale:{value:this.settings.粒子大小},uBounceAmplitude:{value:this.settings.跳动幅度},uMidBounce:{value:this.settings.跳动音频敏感度},uFlowSensitivity:{value:this.settings.流动音频敏感度},uExpandSensitivity:{value:this.settings.扩张音频敏感度},uJitterSensitivity:{value:this.settings.抖动音频敏感度},uSizeSensitivity:{value:this.settings.大小音频敏感度},uBurstSensitivity:{value:this.settings.鼓点爆发强度}},vertexShader:`
                    attribute float size;
                    attribute vec3 color;

                    varying vec3 vColor;
                    varying float vRadius;

                    uniform float uTime;
                    uniform float uBass;
                    uniform float uMid;
                    uniform float uHigh;
                    uniform float uEnergy;
                    uniform float uMotion;
                    uniform float uBeat;
                    uniform float uRadiusScale;
                    uniform float uSizeScale;
                    uniform float uBounceAmplitude;
                    uniform float uMidBounce;
                    uniform float uFlowSensitivity;
                    uniform float uExpandSensitivity;
                    uniform float uJitterSensitivity;
                    uniform float uSizeSensitivity;
                    uniform float uBurstSensitivity;

                    // 简化 Flow Noise
                    float hash(float n){
                        return fract(sin(n)*43758.5453123);
                    }

                    float noise(vec3 x){
                        vec3 p = floor(x);
                        vec3 f = fract(x);
                        f = f*f*(3.0-2.0*f);
                        float n = p.x + p.y*57.0 + p.z*113.0;
                        return mix(
                            mix(
                                mix(hash(n+0.0), hash(n+1.0), f.x),
                                mix(hash(n+57.0), hash(n+58.0), f.x),
                                f.y
                            ),
                            mix(
                                mix(hash(n+113.0), hash(n+114.0), f.x),
                                mix(hash(n+170.0), hash(n+171.0), f.x),
                                f.y
                            ),
                            f.z
                        );
                    }

                    vec3 flowField(vec3 p, float t){
                        float n1 = noise(p*0.35 + vec3(t*0.05));
                        float n2 = noise(p*0.35 + vec3(10.0+t*0.05));
                        float n3 = noise(p*0.35 + vec3(20.0+t*0.05));
                        return vec3(
                            sin(n1*6.2831),
                            cos(n2*6.2831),
                            sin(n3*6.2831)
                        );
                    }

                    void main(){
                        vColor = color;
                        vec3 p = position;

                        // 环形基础结构（粒子分布半径：缩放实际分布位置）
                        p.x *= uRadiusScale;
                        p.z *= uRadiusScale;

                        float angle = atan(p.z,p.x);
                        float radius = length(p.xz);
                        vRadius = radius;

                        // 中频能量 → 上下跳动（幅度 + 频率）
                        float bounceFreq = 1.2 + uMid * 2.0;
                        float bouncePhase = radius * 0.8 + angle;
                        p.y += sin(uTime * bounceFreq + bouncePhase) * (uBounceAmplitude + uMid * uMidBounce);

                        // 运动感 → 流场流动强度
                        vec3 flow = flowField(p, uTime);
                        p += flow * (0.4 + uMotion * uFlowSensitivity);

                        // 高频能量 → 细碎抖动
                        p.y += sin(uTime*6.0 + radius*3.0) * uHigh * uJitterSensitivity;

                        // 低频能量 → 整体扩张
                        p *= (1.0 + uBass * uExpandSensitivity);

                        // 底鼓 → 径向爆发
                        p += normalize(p) * uBeat * uBurstSensitivity;

                        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

                        gl_PointSize =
                            size * uSizeScale *
                            (1.0 + uEnergy * uSizeSensitivity) *
                            (25.0 / max(-mvPosition.z, 1.0));

                        gl_Position = projectionMatrix * mvPosition;
                    }
                `,fragmentShader:`
                    varying vec3 vColor;
                    varying float vRadius;

                    uniform float uOpacity;
                    uniform float uColorIntensity;
                    uniform float uCenterBrightness;
                    uniform float uColorReaction;
                    uniform float uBrightness;
                    uniform float uBeat;

                    void main(){
                        vec2 uv = gl_PointCoord - 0.5;
                        float d = length(uv);
                        if(d > 0.5) discard;

                        float alpha = 1.0 - smoothstep(0.05, 0.3, d);

                        // 频谱亮度 → 冷暖色温：亮度低(低频为主)→暖色偏红，亮度高(高频为主)→冷色偏蓝
                        vec3 tint = vec3(
                            1.0 + (1.0 - uBrightness) * uColorReaction * 0.6,
                            1.0,
                            1.0 + uBrightness * uColorReaction * 0.6
                        );
                        // 底鼓 → 全通道提亮（配合径向爆发）
                        tint *= (1.0 + uBeat * 1.2 * uColorReaction);

                        // 中心区域亮度
                        float centerGlow = uCenterBrightness / (1.0 + vRadius * vRadius * 0.05);
                        vec3 finalColor = vColor * tint * (1.0 + centerGlow) * uColorIntensity;

                        gl_FragColor = vec4(finalColor, alpha * uOpacity);
                    }
                `}),this.particles=new s(this.createParticleGeometry(e),this.particleMat),this.scene.add(this.particles))}recreateParticles(e){if(this._guiPreferencesLoading)this._pendingGuiRebuilds.particles=e;else if(this.settings.粒子数量=e,this.particles){let t=this.particles.geometry;this.particles.geometry=this.createParticleGeometry(e),t.dispose()}else this.particles=new s(this.createParticleGeometry(e),this.particleMat),this.scene.add(this.particles)}setupPostProcessing(){let e=this.canvas,t=new v(this.scene,this.camera);this.bloomPass=new S(new l(g(e).width,g(e).height),this.settings.bloom强度,this.settings.bloom半径,this.settings.bloom阈值),this.composer=new b(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),k(this.bloomPass),this.composer.addPass(new y)}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingGuiRebuilds={bars:null,particles:null}}endGuiPreferencesLoad(){let e=this._pendingGuiRebuilds;this._guiPreferencesLoading=!1,this._pendingGuiRebuilds=null,e&&(e.bars!==null&&this.createBars(e.bars),e.particles!==null&&this.recreateParticles(e.particles))}setupGUI(){this.createGUIContainer(),this.gui=new C({title:`3.环形频谱`,container:this.guiContainer});let e=this.gui.addFolder(`泛光效果`);e.add(this.settings,`bloom强度`,0,3,.01).onChange(e=>{this.bloomPass.strength=e}),e.add(this.settings,`bloom半径`,0,1,.01).onChange(e=>{this.bloomPass.radius=e}),e.add(this.settings,`bloom阈值`,0,1,.01).onChange(e=>{this.bloomPass.threshold=e}),e.add(this.settings,`bloom音频增幅`,0,3,.01).name(`音量增幅(energy)`);let t=this.gui.addFolder(`Echo 回响`);t.add(this.settings,`echo残影消退`,0,.3,.001),t.add(this.settings,`echo叠加透明度`,0,1,.01);let n=this.gui.addFolder(`粒子`);n.add(this.settings,`跳动幅度`,0,3,.01).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uBounceAmplitude.value=e)}),n.add(this.settings,`跳动音频敏感度`,0,2,.01).name(`跳动敏感度(mid)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uMidBounce.value=e)}),n.add(this.settings,`流动音频敏感度`,0,2,.01).name(`流动敏感度(motion)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uFlowSensitivity.value=e)}),n.add(this.settings,`扩张音频敏感度`,0,.3,.01).name(`扩张敏感度(bass)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uExpandSensitivity.value=e)}),n.add(this.settings,`抖动音频敏感度`,0,1,.01).name(`抖动敏感度(high)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uJitterSensitivity.value=e)}),n.add(this.settings,`大小音频敏感度`,0,2,.01).name(`大小敏感度(energy)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uSizeSensitivity.value=e)}),n.add(this.settings,`鼓点爆发强度`,0,4,.01).name(`鼓点爆发(kick)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uBurstSensitivity.value=e)}),n.add(this.settings,`粒子透明度`,0,1,.01).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uOpacity.value=e)}),n.add(this.settings,`颜色饱和度`,0,5,.01).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uColorIntensity.value=e)}),n.add(this.settings,`颜色冷暖敏感度`,0,2,.01).name(`冷暖敏感度(brightness)`).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uColorReaction.value=e)}),n.add(this.settings,`粒子分布半径`,.2,3,.01).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uRadiusScale.value=e)}),n.add(this.settings,`粒子数量`,1e3,5e4,1e3).onFinishChange(e=>{this.recreateParticles(e)}),n.add(this.settings,`中心区域亮度`,0,5,.01).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uCenterBrightness.value=e)}),n.add(this.settings,`粒子大小`,.1,30,.1).onChange(e=>{this.particleMat&&(this.particleMat.uniforms.uSizeScale.value=e)});let r=this.gui.addFolder(`频谱柱`);r.add(this.settings,`柱数量`,16,512,8).onFinishChange(e=>{this.createBars(e)}),r.add(this.settings,`柱宽度`,.02,.8,.01).onFinishChange(()=>{this.createBars(this.settings.柱数量)}),r.add(this.settings,`柱高度系数`,1,15,.1),r.add(this.settings,`柱最小高度`,0,1,.01),r.add(this.settings,`柱颜色速度`,0,.1,.001);let i=this.gui.addFolder(`鼓点`);i.add(this.settings,`beatSensitivity`,0,1,.01).name(`kick触发阈值`),i.add(this.settings,`鼓点闪光衰减`,.8,.99,.001),this.gui.hide()}createGUIContainer(){this.guiContainer=E(`AnimationSpectrum3-gui-container`,`90vh`),D(`AnimationSpectrum3-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=w(`AnimationSpectrum3-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}update(e=1,t=1/60){let n=this.time,r=this.audioFeature;this.beatFlash*=this.settings.鼓点闪光衰减**+e,this.controls.update(t);let i=this.barMesh.count;for(let e=0;e<i;e++){let t=this.fftData[e]/255,r=e/i*Math.PI*2,a=3.5,o=this.settings.柱最小高度+t*this.settings.柱高度系数;this.barColor.setHSL((e/i+n*this.settings.柱颜色速度)%1,1,.5+t*.3),this.barMesh.setColorAt(e,this.barColor),this.barDummy.position.set(Math.cos(r)*a,o*.5,Math.sin(r)*a),this.barDummy.rotation.y=-r,this.barDummy.scale.set(this.settings.柱宽度,o,this.settings.柱宽度),this.barDummy.updateMatrix(),this.barMesh.setMatrixAt(e,this.barDummy.matrix)}if(this.barMesh.instanceColor.needsUpdate=!0,this.barMesh.instanceMatrix.needsUpdate=!0,this.particleMat){let e=this.particleMat.uniforms;e.uTime.value=n,e.uBass.value=r.bass,e.uMid.value=r.mid,e.uHigh.value=r.high,e.uEnergy.value=r.energy,e.uMotion.value=r.motion,e.uBrightness.value=this.brightness,e.uBeat.value=this.beatFlash}let a=r.energy;this.bloomPass.strength=this.settings.bloom强度+a*this.settings.bloom音频增幅,this.bloomPass.radius=this.settings.bloom半径+a*.35,this.echoTempCtx.clearRect(0,0,this.echoTempCanvas.width,this.echoTempCanvas.height),this.echoTempCtx.drawImage(this.echoCanvas,0,0),this.echoCtx.clearRect(0,0,this.echoCanvas.width,this.echoCanvas.height),this.renderer.clear(),this.composer.render(),this.renderer.autoClear=!1,this.renderer.clear(!1,!0,!1),this.renderer.render(this.barScene,this.camera),this.renderer.autoClear=!0,this.echoCtx.drawImage(this.renderer.domElement,0,0,this.renderer.domElement.width,this.renderer.domElement.height,0,0,this.echoCanvas.width,this.echoCanvas.height);let o=this.settings.echo叠加透明度*(1-this.settings.echo残影消退*1.5);this.echoCtx.globalAlpha=Math.max(0,o)**+e,this.echoCtx.drawImage(this.echoTempCanvas,0,0),this.echoCtx.globalAlpha=1}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}render(){if(!this._isReady||!this.composer)return;let e=this.getResponseDelta();if(document.hidden)return;let t=e*60;if(this.time+=e,this.hasAudioData){let e=1-.7**t;if(this.brightness+=((this._brightnessTarget||0)-this.brightness)*e,this._fftTarget)for(let t=0;t<this.fftData.length;t++)this.fftData[t]+=(this._fftTarget[t]-this.fftData[t])*e}else{let e=.95**t;for(let t of Object.keys(this.audioFeature))this.audioFeature[t]*=e;this.brightness*=e,this.kick*=e;for(let t=0;t<this.fftData.length;t++)this.fftData[t]*=e}this.hasAudioData&&this.kick>this.settings.beatSensitivity&&(this._beatDecay=Math.max(this._beatDecay,this.kick)),this._beatDecay*=.88**t,this._beatDecay<.01&&(this._beatDecay=0),this.beatFlash=Math.max(this.beatFlash,this._beatDecay),this.update(t,e)}onWindowResize(){let e=this.canvas,t=g(e).width,n=g(e).height;this.camera.aspect=t/n,this.camera.zoom=Math.min(1,this.camera.aspect)**.65,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n),this.composer.setSize(t,n),this.canvas.style.width=t+`px`,this.canvas.style.height=n+`px`,this.echoCanvas&&(this.echoCanvas.width=t,this.echoCanvas.height=n),this.echoTempCanvas&&(this.echoTempCanvas.width=t,this.echoTempCanvas.height=n)}updateWithAudioData(e){if(!e||!e.audioFeature?.animation||!e.isPlaying){this.hasAudioData=!1,this._fftTarget?.fill(0),this._brightnessTarget=0;return}this.hasAudioData=!0;let t=e.audioFeature.animation;this.audioFeature.bass=t.bass||0,this.audioFeature.mid=t.mid||0,this.audioFeature.high=t.high||0,this.audioFeature.energy=t.energy||0,this.audioFeature.motion=t.motion||0,this._brightnessTarget=t.brightness||0,this.kick=t.kick||0,this._fftTarget??=new Float32Array(512),this._fftTarget.fill(0);let n=e.frequencyData,r=this.barMesh?.count||this.settings.柱数量,i=Math.min(n?.length||0,256);for(let e=0;e<r&&i;e++){let t=r<=256?e:Math.floor(e*256/r);this._fftTarget[e]=t<i?n[t]:0}}clearAudioState(){this.hasAudioData=!1;for(let e of Object.keys(this.audioFeature))this.audioFeature[e]=0;this.brightness=this.kick=this.beatFlash=this._beatDecay=0,this.fftData.fill(0),this._fftTarget?.fill(0),this._brightnessTarget=0}resetState(){this.clearAudioState(),this.time=0,this._lastResponseTime=null;for(let e of[this.echoCtx,this.echoTempCtx])e&&(e.globalAlpha=1,e.clearRect(0,0,e.canvas.width,e.canvas.height));if(this.particleMat)for(let e of[`uTime`,`uBass`,`uMid`,`uHigh`,`uEnergy`,`uMotion`,`uBrightness`,`uBeat`])this.particleMat.uniforms[e].value=0}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){let t={...this.settings.cameraPosition,...e.cameraPosition};Object.assign(this.settings,e),this.settings.cameraPosition=t,e.cameraPosition&&this.camera.position.set(t.x,t.y,t.z),e.bloom强度!==void 0&&(this.bloomPass.strength=e.bloom强度),e.bloom半径!==void 0&&(this.bloomPass.radius=e.bloom半径),e.bloom阈值!==void 0&&(this.bloomPass.threshold=e.bloom阈值),e.粒子透明度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uOpacity.value=e.粒子透明度),e.颜色饱和度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uColorIntensity.value=e.颜色饱和度),e.颜色冷暖敏感度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uColorReaction.value=e.颜色冷暖敏感度),e.粒子分布半径!==void 0&&this.particleMat&&(this.particleMat.uniforms.uRadiusScale.value=e.粒子分布半径),e.中心区域亮度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uCenterBrightness.value=e.中心区域亮度),e.粒子大小!==void 0&&this.particleMat&&(this.particleMat.uniforms.uSizeScale.value=e.粒子大小),e.跳动幅度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uBounceAmplitude.value=e.跳动幅度),e.跳动音频敏感度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uMidBounce.value=e.跳动音频敏感度),e.流动音频敏感度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uFlowSensitivity.value=e.流动音频敏感度),e.扩张音频敏感度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uExpandSensitivity.value=e.扩张音频敏感度),e.抖动音频敏感度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uJitterSensitivity.value=e.抖动音频敏感度),e.大小音频敏感度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uSizeSensitivity.value=e.大小音频敏感度),e.鼓点爆发强度!==void 0&&this.particleMat&&(this.particleMat.uniforms.uBurstSensitivity.value=e.鼓点爆发强度),(e.柱数量!==void 0||e.柱宽度!==void 0)&&this.createBars(this.settings.柱数量),e.粒子数量!==void 0&&this.recreateParticles(e.粒子数量)}resetGuiCamera(){if(!this.camera||!this.controls)return;let e=this.defaultSettings.cameraPosition;this.camera.position.set(e.x,e.y,e.z),this.controls.target.set(0,0,0);let t=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.camera.position.set(e.x,e.y,e.z),this.controls.target.set(0,0,0),this.camera.zoom=Math.min(1,this.camera.aspect)**.65,this.camera.updateProjectionMatrix(),this.controls.update(),this.controls.enableDamping=t}dispose(){if(!this._disposed){this._disposed=!0,this._isReady=!1,this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,this.resizeHandler&&window.removeEventListener(`resize`,this.resizeHandler),T(this.settingsButton,this.guiContainer,this.gui),this.settingsButton=null,this.guiContainer=null,this.controls&&=(this.controls.dispose(),null),this.echoCanvas&&this.echoCanvas.parentNode&&(this.echoCanvas.parentNode.removeChild(this.echoCanvas),this.echoCanvas=null),this.particles&&(this.scene.remove(this.particles),this.particles.geometry.dispose()),this.particleMat&&this.particleMat.dispose(),this.barMesh&&(this.barScene.remove(this.barMesh),this.barMesh.dispose(),this.barGeo.dispose(),this.barMat.dispose());for(let e of this.composer?.passes||[])e.dispose?.();this.composer?.dispose(),this.composer=null,this.echoCtx=this.echoTempCtx=null,this.echoTempCanvas=this.visibleCanvas=null,this.renderer&&this.renderer.dispose(),console.log(`✅ AnimationSpectrum3 资源已清理`)}}getAudioDataForUI(){return{bass:this.audioFeature.bass,mid:this.audioFeature.mid,high:this.audioFeature.high}}};export{A as default};