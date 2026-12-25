import{B as e,Fr as t,Q as n,Qn as r,Ur as i,aa as a,ca as o,co as s,lr as c,pr as l,sa as u,z as d,zr as f}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as p,n as m,r as h}from"./VisualizationApp-CO92nW_H.js";import{n as g,t as _}from"./AnimationInputListeners-De6hKk6V.js";import{E as v,_ as y,g as b,v as x}from"./dist-DKq6-tu0.js";import{t as S}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as C,i as w,n as T,r as E,t as D}from"./GUIHelper-BEGkF_Fq.js";var O=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:e?200:201,blendDstAlpha:e?201:205,premultipliedAlpha:e}),k=e=>Object.assign(e.blendMaterial,O(!0)),A=16/9,j=()=>Math.min(window.devicePixelRatio,2),M=class{constructor(e,t={}){this.canvas=e;let n=/Android|iPhone|iPad|iPod|Mobile/i.test(globalThis.navigator?.userAgent??``)||globalThis.navigator?.maxTouchPoints>1&&globalThis.window?.innerWidth<1024;this.bloomDrawGain=n?.5:1,this._guiPreferencesLoading=!1,this._pendingSurfaceParticleRebuild=!1,this._isReady=!1,this._initializationError=null;let r={speed:.85,rotSpeed:.089,tunnelLength:7,zoom:1,hue:.505,hueRange:.3,saturation:.85,lightness:.1,beatFlash:.05,audioSensitivity:1,speedResponse:.5,rotResponse:.3,particleResponse:.5,downbeatBoost:.6,colorResponse:1,bloomEnabled:!0,bloomStrength:.2,bloomRadius:.1,bloomThreshold:.9,surfaceParticles:!0,surfaceParticleCount:n?6e3:1e4,surfaceParticleSize:.05,surfaceParticleBrightness:2};this.settings={...r,...t},this.defaultSettings={...r},this.scene=null,this.camera=null,this.renderer=null,this.composer=null,this.bloomPass=null,this.mesh=null,this.material=null,this.geometry=null,this.surfaceParticles=null,this.surfaceParticleGeometry=null,this.surfaceParticleMaterial=null,this.surfaceParticleRandoms=null,this.externalAudio={bass:0,mid:0,high:0,amplitude:0},this.hasAudioData=!1,this.lastAudioDataTime=0,this.AUDIO_TIMEOUT=500,this.beat=null,this.smoothHueShift=0,this.smoothBeat=0,this.smoothSpeed=this.settings.speed,this.smoothRotSpeed=this.settings.rotSpeed,this.audioFeature=null,this.timeAccumulator=0,this.travelDistance=0,this.rotationAngle=0,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.wheelHandler=null,this.resizeHandler=null,this.lastParticleCount=this.settings.surfaceParticleCount,this.init(),this._lastResponseTime=null,this._onResponseVisibilityChange=()=>{this._lastResponseTime=null},document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange)}init(){try{return this.setupThreeJS(),this.createShaderMaterial(),this.createSurfaceParticles(),this.setupPostProcessing(),this.onWindowResize(),this.setupGUI(),this.setupSettingsButton(),this.setupControls(),this._isReady=!0,console.log(`✅ AnimationSpace5 初始化成功`),!0}catch(e){throw this._initializationError=e,this.dispose(),console.error(`❌ AnimationSpace5 初始化失败:`,e),e}}setupThreeJS(){this.scene=new u,this.camera=new t(-1,1,1,-1,.1,10),this.camera.position.z=1,this.renderer=new v({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setClearColor(0,0);let{width:e,height:n}=h(this.canvas);this.renderer.setPixelRatio(m(this.canvas,j)),this.renderer.setSize(e,n),this.renderer.outputColorSpace=r,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.2,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.resizeHandler=()=>this.onWindowResize(),p(this.canvas)||window.addEventListener(`resize`,this.resizeHandler)}createShaderMaterial(){this.geometry&&this.geometry.dispose(),this.material&&this.material.dispose(),this.mesh&&this.scene.remove(this.mesh),this.geometry=new f(2,2),this.material=new o({uniforms:{uAspect:{value:A},uReferenceAspect:{value:A},uHue:{value:this.settings.hue},uHueRange:{value:this.settings.hueRange},uSaturation:{value:this.settings.saturation},uLightness:{value:this.settings.lightness},uBeat:{value:0},uZoom:{value:this.settings.zoom},uTravel:{value:0},uRotation:{value:0},uTunnelLength:{value:this.settings.tunnelLength}},transparent:!0,vertexShader:`
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,fragmentShader:`
            uniform float uAspect;
            uniform float uReferenceAspect;
            uniform float uHue;
            uniform float uHueRange;
            uniform float uSaturation;
            uniform float uLightness;
            uniform float uBeat;
            uniform float uZoom;
            uniform float uTravel;
            uniform float uRotation;
            uniform float uTunnelLength;

            varying vec2 vUv;

            mat2 rot(float a) {
                float s = sin(a), c = cos(a);
                return mat2(c, -s, s, c);
            }

            vec3 hsv2rgb(float h, float s, float v) {
                vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
                return v * mix(vec3(1.0), rgb, s);
            }

            float map(vec3 p) {
                float tunnelLength = uTunnelLength;
                float halfLength = tunnelLength * 0.5;
                float zCycle = mod(p.z + halfLength, tunnelLength) - halfLength;
                vec3 pCyclic = vec3(p.x, p.y, zCycle);
                
                pCyclic.xy *= rot(uRotation);
                pCyclic.xz *= rot(uRotation * 0.6);

                float scale = 1.0;
                for (int i = 0; i < 8; i++) {
                    pCyclic = abs(pCyclic);
                    if (pCyclic.x < pCyclic.y) pCyclic.xy = pCyclic.yx;
                    if (pCyclic.x < pCyclic.z) pCyclic.xz = pCyclic.zx;
                    if (pCyclic.y < pCyclic.z) pCyclic.yz = pCyclic.zy;
                    
                    pCyclic = pCyclic * 2.0 - vec3(1.0, 0.9, 1.1);
                    scale *= 2.0;
                }
                
                return (length(pCyclic) - 0.3) / scale;
            }

            void main() {
                vec2 screenUv = vUv * 2.0 - 1.0;
                vec2 uv = screenUv;
                uv.x *= uAspect;
                uv *= uZoom;
                
                vec3 ro = vec3(0.0, 0.0, -6.0 + uTravel);
                vec3 rd = normalize(vec3(uv, 1.0));

                float t = 0.0;
                bool hit = false;
                float minDist = 100.0;
                
                for (int i = 0; i < 80; i++) {
                    vec3 p = ro + rd * t;
                    float d = map(p);
                    
                    if (d < 0.001) { 
                        hit = true; 
                        minDist = t;
                        break; 
                    }
                    t += d * 0.6;
                    if (t > 40.0) break;
                }

                vec3 col;
                if (hit) {
                    float depth = 1.0 / (minDist * 0.04 + 0.5);
                    
                    float hue = fract(uHue + uHueRange * depth);
                    float saturation = uSaturation;
                    float brightness = uLightness * depth * 0.8 + 0.2;
                    brightness = clamp(brightness, 0.05, 1.0);
                    
                    col = hsv2rgb(hue, saturation, brightness);
                    
                    float beatFlash = uBeat * 0.3;
                    col += beatFlash * vec3(1.0);
                    
                    float vignette = 1.0 - length(screenUv * vec2(uReferenceAspect, 1.0)) * 0.35;
                    col *= vignette;
                    col = clamp(col, 0.0, 1.0);
                    
                    col *= 1.2;
                } else {
                    col = vec3(0.003, 0.002, 0.008);
                }

                float alpha = hit ? 1.0 : 0.0;
                gl_FragColor = vec4(col, alpha);
            }
        `}),this.mesh=new l(this.geometry,this.material),this.scene.add(this.mesh)}createSurfaceParticles(){let t=this.surfaceParticleGeometry,r=this.settings.surfaceParticleCount,a=new e,c=new Float32Array(r*3),l=new Float32Array(r),u=new Float32Array(r),f=new Float32Array(r),p=new Float32Array(r*3),m=new Float32Array(r),h=new Float32Array(r*2),{tunnelLength:g,surfaceParticleSize:_}=this.settings;for(let e=0;e<r;e++){let t=Math.random(),r=Math.random();h[e*2]=t,h[e*2+1]=r;let i=t*Math.PI*2,a=.5+(Math.random()-.5)*.1,o=(r-.5)*g*1.5;c[e*3]=Math.cos(i)*a,c[e*3+1]=Math.sin(i)*a,c[e*3+2]=o,m[e]=Math.random(),l[e]=_*(.3+m[e]*.7),u[e]=Math.random()*Math.PI*2,f[e]=.5+Math.random()*2.5;let s=.55+Math.random()*.3,d=.7+Math.random()*.3,v=.6+Math.random()*.4,y=new n().setHSL(s,d,v);p[e*3]=y.r,p[e*3+1]=y.g,p[e*3+2]=y.b}a.setAttribute(`position`,new d(c,3)),a.setAttribute(`size`,new d(l,1)),a.setAttribute(`phase`,new d(u,1)),a.setAttribute(`speed`,new d(f,1)),a.setAttribute(`color`,new d(p,3)),a.setAttribute(`uvCoord`,new d(h,2)),this.surfaceParticleGeometry=a,this.surfaceParticleRandoms=m,this.lastParticleCount=r,this.surfaceParticles?(this.surfaceParticles.geometry=a,t?.dispose()):(this.surfaceParticleMaterial=new o({uniforms:{uTime:{value:0},uPixelRatio:{value:this.renderer.getPixelRatio()},uStageScale:{value:new s(1,1)},uBeat:{value:0},uTravel:{value:0},uTunnelLength:{value:this.settings.tunnelLength},uRotation:{value:0},uBrightness:{value:this.settings.surfaceParticleBrightness}},vertexShader:`
                attribute float size;
                attribute float phase;
                attribute float speed;
                attribute vec3 color;
                attribute vec2 uvCoord;
                
                uniform float uTime;
                uniform float uPixelRatio;
                uniform vec2 uStageScale;
                uniform float uBeat;
                uniform float uTravel;
                uniform float uTunnelLength;
                uniform float uRotation;
                uniform float uBrightness;
                
                varying vec3 vColor;
                varying float vAlpha;
                
                mat2 rot(float a) {
                    float s = sin(a), c = cos(a);
                    return mat2(c, -s, s, c);
                }
                
                float map(vec3 p) {
                    float tunnelLength = uTunnelLength;
                    float halfLength = tunnelLength * 0.5;
                    float zCycle = mod(p.z + halfLength, tunnelLength) - halfLength;
                    vec3 pCyclic = vec3(p.x, p.y, zCycle);
                    
                    pCyclic.xy *= rot(uRotation);
                    pCyclic.xz *= rot(uRotation * 0.6);
            
                    float scale = 1.0;
                    for (int i = 0; i < 8; i++) {
                        pCyclic = abs(pCyclic);
                        if (pCyclic.x < pCyclic.y) pCyclic.xy = pCyclic.yx;
                        if (pCyclic.x < pCyclic.z) pCyclic.xz = pCyclic.zx;
                        if (pCyclic.y < pCyclic.z) pCyclic.yz = pCyclic.zy;
                        
                        pCyclic = pCyclic * 2.0 - vec3(1.0, 0.9, 1.1);
                        scale *= 2.0;
                    }
                    
                    return (length(pCyclic) - 0.3) / scale;
                }
                
                void main() {
                    vColor = color * uBrightness;
                    
                    float angle = uvCoord.x * 6.2832;
                    float depthRatio = uvCoord.y;
                    
                    float radius = 0.5;
                    vec3 basePos = vec3(cos(angle) * radius, sin(angle) * radius, 0.0);
                    
                    float tunnelLength = uTunnelLength;
                    float halfLength = tunnelLength * 0.5;
                    float zPos = (depthRatio - 0.5) * tunnelLength * 1.5 + uTravel;
                    
                    zPos = mod(zPos + halfLength, tunnelLength) - halfLength;
                    
                    vec3 pos = basePos;
                    pos.xy *= rot(uRotation);
                    pos.x *= cos(uRotation * 0.6);
                    
                    vec3 p = pos;
                    p.z = zPos;
                    
                    for (int i = 0; i < 4; i++) {
                        float d = map(p);
                        if (d < 0.01) break;
                        p -= normalize(p) * d * 0.5;
                    }
                    
                    vec3 finalPos = p;
                    finalPos.z = zPos;
                    
                    float sparkle = sin(uTime * speed + phase) * 0.5 + 0.5;
                    sparkle = pow(sparkle, 2.0);
                    
                    float beatEffect = 1.0 + uBeat * 2.0;
                    sparkle *= beatEffect;
                    
                    vAlpha = sparkle * 0.8 + 0.1;
                    
                    float sizeVar = size * (0.6 + 0.4 * sparkle);
                    
                    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
                    gl_PointSize = sizeVar * uPixelRatio * (60.0 / max(-mvPosition.z, 0.1));
                    gl_Position = projectionMatrix * mvPosition;
                    gl_Position.xy *= uStageScale;
                }
            `,fragmentShader:`
                varying vec3 vColor;
                varying float vAlpha;
                
                void main() {
                    vec2 center = gl_PointCoord - vec2(0.5);
                    float dist = length(center);
                    if (dist > 0.5) discard;
                    
                    float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
                    alpha = pow(alpha, 1.5);
                    
                    float star = 1.0 - abs(gl_PointCoord.x - 0.5) * 2.0;
                    star = star * (1.0 - abs(gl_PointCoord.y - 0.5) * 2.0);
                    star = max(0.0, star * 0.5);
                    
                    float glow = exp(-dist * 8.0);
                    vec3 color = vColor * (1.0 + glow * 0.8 + star * 0.3);
                    
                    float finalAlpha = alpha * vAlpha;
                    if (finalAlpha < 0.01) discard;
                    gl_FragColor = vec4(color, finalAlpha);
                }
            `,transparent:!0,...O(),depthWrite:!1,depthTest:!0}),this.surfaceParticles=new i(this.surfaceParticleGeometry,this.surfaceParticleMaterial),this.surfaceParticles.frustumCulled=!1,this.surfaceParticles.visible=this.settings.surfaceParticles,this.scene.add(this.surfaceParticles))}rebuildSurfaceParticles(){if(this._guiPreferencesLoading)this._pendingSurfaceParticleRebuild=!0;else try{this.createSurfaceParticles()}catch(e){throw this.settings.surfaceParticleCount=this.lastParticleCount,this.updateAllGUIControllers(),e}}setupPostProcessing(){let e=this.canvas;this.disposePostProcessing(),this.composer=new x(this.renderer);let t=new y(this.scene,this.camera);this.composer.addPass(t),this.bloomPass=new S(new s(h(e).width,h(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.bloomPass.enabled=this.settings.bloomEnabled,this.composer.addPass(this.bloomPass),k(this.bloomPass);let n=new b;this.composer.addPass(n)}disposePostProcessing(){if(this.composer){for(let e of this.composer.passes)e.dispose();this.composer.dispose(),this.composer=null,this.bloomPass=null}}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._pendingSurfaceParticleRebuild=!1}endGuiPreferencesLoad(e=!0){let t=e&&this._pendingSurfaceParticleRebuild;this._guiPreferencesLoading=!1,this._pendingSurfaceParticleRebuild=!1,t&&this.rebuildSurfaceParticles()}setupGUI(){this.createGUIContainer();let e={resetTime:()=>{this.timeAccumulator=0,this.travelDistance=0,this.rotationAngle=0,this._lastResponseTime=null,this.updateMotionUniforms()},resetBloom:()=>{let{bloomStrength:e,bloomRadius:t,bloomThreshold:n,bloomEnabled:r}=this.defaultSettings;this.updateSettings({bloomStrength:e,bloomRadius:t,bloomThreshold:n,bloomEnabled:r})}};this.gui=new C({title:`5.幻光隧道`,container:this.guiContainer}),this.gui.hide();let t=this.gui.addFolder(`隧道`);t.add(this.settings,`speed`,.05,1,.001).name(`前进速度`).onChange(e=>this.updateSettings({speed:e})),t.add(this.settings,`rotSpeed`,.01,.2,.001).name(`旋转速度`).onChange(e=>this.updateSettings({rotSpeed:e})),t.add(this.settings,`tunnelLength`,4,16,.5).name(`隧道周期`).onChange(e=>this.updateSettings({tunnelLength:e})),t.add(this.settings,`zoom`,.3,2.5,.05).name(`视野缩放`).onChange(e=>this.updateSettings({zoom:e})),t.open();let r=this.gui.addFolder(`颜色`);r.add(this.settings,`hue`,0,1,.001).name(`色相偏移`).hide().onChange(e=>this.updateSettings({hue:e}));let i=this,o=new n;r.addColor({get baseColor(){return`#${o.setHSL(i.settings.hue,.78,.62,a).getHexString()}`},set baseColor(e){e!==this.baseColor&&(i.settings.hue=o.set(e).getHSL({},a).h)}},`baseColor`).name(`基础色`).onChange(()=>this.updateSettings({hue:this.settings.hue})),r.add(this.settings,`hueRange`,0,.5,.01).name(`色彩丰富度`).onChange(e=>this.updateSettings({hueRange:e})),r.add(this.settings,`saturation`,0,1,.01).name(`饱和度`).onChange(e=>this.updateSettings({saturation:e})),r.add(this.settings,`lightness`,.1,.9,.01).name(`明度`).onChange(e=>this.updateSettings({lightness:e})),r.open();let s=this.gui.addFolder(`泛光效果`);s.add(this.settings,`bloomEnabled`).name(`启用泛光效果`).onChange(e=>this.updateSettings({bloomEnabled:e})),s.add(this.settings,`bloomStrength`,0,1,.01).name(`泛光强度`).onChange(e=>this.updateSettings({bloomStrength:e})),s.add(this.settings,`bloomRadius`,0,1,.01).name(`泛光范围`).onChange(e=>this.updateSettings({bloomRadius:e})),s.add(this.settings,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>this.updateSettings({bloomThreshold:e})),s.add(e,`resetBloom`).name(`↺ 重置泛光效果`),s.open();let c=this.gui.addFolder(`✨ 表面亮晶晶`);c.add(this.settings,`surfaceParticles`).name(`启用粒子`).onChange(e=>this.updateSettings({surfaceParticles:e})),c.add(this.settings,`surfaceParticleCount`,100,2e4,100).name(`粒子数量`).onFinishChange(e=>this.updateSettings({surfaceParticleCount:e})),c.add(this.settings,`surfaceParticleSize`,.005,.12,.005).name(`粒子大小`).onChange(e=>this.updateSettings({surfaceParticleSize:e})),c.add(this.settings,`surfaceParticleBrightness`,.1,3,.1).name(`亮度`).onChange(e=>this.updateSettings({surfaceParticleBrightness:e})),c.open();let l=this.gui.addFolder(`音频`);l.add(this.settings,`audioSensitivity`,.1,2,.1).name(`灵敏度`),l.add(this.settings,`beatFlash`,0,.5,.01).name(`节拍闪光强度`),l.add(this.settings,`downbeatBoost`,0,1,.05).name(`强拍增强`),l.add(this.settings,`speedResponse`,0,1,.05).name(`速度响应`),l.add(this.settings,`rotResponse`,0,1,.05).name(`旋转响应`),l.add(this.settings,`particleResponse`,0,1,.05).name(`粒子响应`),l.add(this.settings,`colorResponse`,0,1,.05).name(`色彩响应`),l.open();let u=this.gui.addFolder(`操作`);u.add(e,`resetTime`).name(`↺ 重置时间`),u.open()}updateAllGUIControllers(){if(!this.gui)return;let e=t=>{t.controllers&&t.controllers.forEach(e=>e.updateDisplay()),t.folders&&Object.values(t.folders).forEach(t=>{e(t)})};e(this.gui)}createGUIContainer(){this.guiContainer=E(`AnimationSpace5-gui-container`),D(`AnimationSpace5-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=w(`AnimationSpace5-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}setupControls(){this.wheelHandler=e=>{if(e.target?.closest?.(`.lil-gui`))return;let t=Math.max(.3,Math.min(2.5,this.settings.zoom-e.deltaY*.001));this.updateSettings({zoom:t}),e.preventDefault()},_(document,`wheel`,this.wheelHandler,{passive:!1})}_update(){let e=this.getResponseDelta();if(document.hidden)return;let t=e*60,n=e=>1-(1-e)**t;this.timeAccumulator+=e;let r=this.externalAudio,i=this.audioFeature,a=this.settings.audioSensitivity,o=this.settings.colorResponse,s=n(.15),c=performance.now()-this.lastAudioDataTime>this.AUDIO_TIMEOUT,l=this.hasAudioData&&!c&&r.amplitude>.01,u,d,f,p,m,h,g,_;if(l){let e=Math.max(r.bass,.01),t=Math.max(r.mid,.01),c=Math.max(r.high,.01),l=Math.max(r.amplitude,.05),v=(i&&typeof i.beat==`number`?i.beat:this.beat?.kick||0)*this.settings.beatFlash*5;(i?.downbeat||i?.isDownbeat)&&(v*=1+this.settings.downbeatBoost),v=Math.min(v,1.5),this.smoothBeat+=(v-this.smoothBeat)*n(.3),m=this.smoothBeat;let y=e*.8*a;this.smoothHueShift+=(y-this.smoothHueShift)*s,u=(this.settings.hue+this.smoothHueShift*.8*o)%1,f=Math.min(this.settings.saturation+c*.15*o,1),d=Math.min(this.settings.hueRange+l*a*.4*o,.5),p=Math.min(this.settings.lightness+t*.4*o,.9);let b=1+((i&&i.motion||0)-.35)*this.settings.speedResponse*.6;h=this.settings.speed*Math.max(.6,Math.min(1.4,b));let x=1+(i&&i.variation||0)*this.settings.rotResponse*.5;g=this.settings.rotSpeed*Math.max(.6,Math.min(1.5,x));let S=i&&i.texture||0;_=Math.min(2,S*this.settings.particleResponse*2)}else u=this.settings.hue,f=this.settings.saturation,d=this.settings.hueRange,p=this.settings.lightness,this.smoothHueShift=0,this.smoothBeat*=.9**t,m=this.smoothBeat,h=this.settings.speed,g=this.settings.rotSpeed,_=0;this.smoothSpeed+=(h-this.smoothSpeed)*n(.12),this.smoothRotSpeed+=(g-this.smoothRotSpeed)*n(.2),this.travelDistance+=this.smoothSpeed*e,this.rotationAngle=(this.rotationAngle+this.smoothRotSpeed*e)%(10*Math.PI),this.updateMotionUniforms(),this.surfaceParticleMaterial&&(this.surfaceParticleMaterial.uniforms.uBeat.value=_),this.material&&(this.material.uniforms.uHue.value=u,this.material.uniforms.uHueRange.value=d,this.material.uniforms.uSaturation.value=f,this.material.uniforms.uLightness.value=p,this.material.uniforms.uBeat.value=m)}updateMotionUniforms(){let{tunnelLength:e}=this.settings;if(this.material&&(this.material.uniforms.uTravel.value=this.travelDistance%e,this.material.uniforms.uRotation.value=this.rotationAngle),this.surfaceParticleMaterial){let{uTime:t,uTravel:n,uRotation:r}=this.surfaceParticleMaterial.uniforms;t.value=this.timeAccumulator,n.value=this.travelDistance*.5%e,r.value=this.rotationAngle}}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}render(){if(!this._isReady||!this.material||!this.composer)return;if(document.hidden){this._lastResponseTime=null;return}this._update();let e=this.bloomPass;if(!e?.enabled||this.bloomDrawGain===1){this.composer.render();return}let t=e.strength;e.strength=t*this.bloomDrawGain;try{this.composer.render()}finally{e.strength=t}}updateStageProjection(e){let t=this.settings.zoom*Math.max(1,A/e);this.material&&(this.material.uniforms.uAspect.value=e,this.material.uniforms.uZoom.value=t),this.surfaceParticleMaterial&&this.surfaceParticleMaterial.uniforms.uStageScale.value.set(A/(e*t),1/t)}onWindowResize(){if(!this.renderer)return;let{width:e,height:t}=h(this.canvas);if(!p(this.canvas)){let e=m(this.canvas,j);e!==this.renderer.getPixelRatio()&&(this.renderer.setPixelRatio(e),this.composer?.setPixelRatio(e))}this.renderer.setSize(e,t),this.composer?.setSize(e,t),this.stageAspect=e/t,this.updateStageProjection(this.stageAspect),this.surfaceParticleMaterial&&(this.surfaceParticleMaterial.uniforms.uPixelRatio.value=this.renderer.getPixelRatio())}updateWithAudioData(e){let t=e?.audioFeature?.animation,n=e?.bass!==void 0&&e?.mid!==void 0;if(this.hasAudioData=!!(t||n),this.audioFeature=t??null,this.beat=e?.audioFeature?.beat??e?.beat??null,!this.hasAudioData)return;this.lastAudioDataTime=performance.now();let r=t??e,i=t?1:100,a=c.clamp((r.bass||0)/i,0,1),o=c.clamp((r.mid||0)/i,0,1),s=c.clamp((r.high||0)/i,0,1);this.externalAudio={bass:a,mid:o,high:s,amplitude:t?.energy??(a+o+s)/3}}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){Object.assign(this.settings,e);let t=this.settings;if(this.bloomPass&&(this.bloomPass.enabled=t.bloomEnabled,this.bloomPass.strength=t.bloomStrength,this.bloomPass.radius=t.bloomRadius,this.bloomPass.threshold=t.bloomThreshold),this.material&&(this.material.uniforms.uTunnelLength.value=t.tunnelLength),this.surfaceParticleMaterial&&(this.surfaceParticles.visible=t.surfaceParticles,this.surfaceParticleMaterial.uniforms.uTunnelLength.value=t.tunnelLength,this.surfaceParticleMaterial.uniforms.uBrightness.value=t.surfaceParticleBrightness),e.zoom!==void 0&&this.updateStageProjection(this.stageAspect??A),e.surfaceParticleSize!==void 0&&this.surfaceParticleGeometry){let e=this.surfaceParticleGeometry.attributes.size;for(let n=0;n<e.count;n++)e.array[n]=t.surfaceParticleSize*(.3+this.surfaceParticleRandoms[n]*.7);e.needsUpdate=!0}e.surfaceParticleCount!==void 0&&t.surfaceParticleCount!==this.lastParticleCount&&this.rebuildSurfaceParticles(),this.updateAllGUIControllers()}getAudioDataForUI(){return{bass:this.externalAudio.bass,mid:this.externalAudio.mid,high:this.externalAudio.high}}dispose(){if(this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,this.wheelHandler&&g(document,`wheel`,this.wheelHandler),this.resizeHandler&&window.removeEventListener(`resize`,this.resizeHandler),T(this.settingsButton,this.guiContainer,this.gui),this.surfaceParticles&&=(this.scene.remove(this.surfaceParticles),null),this.surfaceParticleGeometry&&=(this.surfaceParticleGeometry.dispose(),null),this.surfaceParticleMaterial&&=(this.surfaceParticleMaterial.dispose(),null),this.mesh&&=(this.scene.remove(this.mesh),null),this.geometry){try{this.geometry.dispose()}catch{}this.geometry=null}if(this.material){try{this.material.dispose()}catch{}this.material=null}if(this.disposePostProcessing(),this.renderer){try{this.renderer.dispose()}catch{}this.renderer=null}this.scene&&=null,this._isReady=!1,console.log(`✅ AnimationSpace5 资源已清理`)}isReady(){return this._isReady}getInitializationError(){return this._initializationError}};export{M as default};