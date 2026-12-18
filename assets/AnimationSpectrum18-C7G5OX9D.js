import{B as e,Ia as t,Lr as n,Q as r,Qn as i,Ur as a,ca as o,co as s,lr as c,or as l,sa as u,z as d}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as f,r as p}from"./VisualizationApp-DTJNNXFw.js";import{E as m,_ as h,g,v as _}from"./dist-DKq6-tu0.js";import{t as v}from"./AnimationCameraControls-DRTTfE91.js";import{t as y}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as b,i as x,n as S,r as C,t as w}from"./GUIHelper-Cf4k5fLs.js";var T=1e4;function E(e,t){return{x:Number.isFinite(t?.x)?t.x:e.x,y:Number.isFinite(t?.y)?t.y:e.y,z:Number.isFinite(t?.z)?t.z:e.z}}var D=class{constructor(e,t={}){this.canvas=e;let n=/Android|iPhone|iPad|iPod|Mobile/i.test(globalThis.navigator?.userAgent??``)||globalThis.navigator?.maxTouchPoints>1&&globalThis.window?.innerWidth<1024;this.deviceParticleSizeScale=n?.8:1,this.defaultParticleCount=n?25e4:5e5,this.particleCountLimit=n?5e5:1e6,this.TRAIL_COUNT=5e3,this.TRAIL_LENGTH=20;let r={particleSize:4,morphDrive:1,morphAmount:1,bloomStrength:2,bloomRadius:.15,bloomThreshold:.8,bloomBeatResponse:.1,audioBassImpact:1,audioMidImpact:1,audioHighImpact:1,autoRotate:!1,flowStrength:.12,outlineTight:.55,shapeClarity:.6,particleCount:this.defaultParticleCount,trailGlow:.8,kickImpact:.2,downbeatImpact:1,particleBrightness:1,cameraPosition:{x:0,y:16.19,z:1.08},color:`#ffd43b`,hueVariation:.5,colorResponseSpeed:8,saturationBoost:1.8};this.settings={...r,...t},this.settings.cameraPosition=E(r.cameraPosition,t.cameraPosition),this.initialCameraPosition={...this.settings.cameraPosition},this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.outputPass=null,this.stageBloomGain=1,this.stageParticleGain=1,this.particleSystem=null,this.particleMaterial=null,this.particleGeometry=null,this.trailMesh=null,this.trailMaterial3D=null,this._trailAccumulator=0,this.bass=0,this.mid=0,this.high=0,this.kickDetected=0,this.snareDetected=0,this.hihatDetected=0,this.downbeatDetected=0,this.motion=0,this.variation=0,this.energy=0,this.percussive=0,this.smoothness=0,this.hasAudioData=!1,this.morphValue=0,this.autoMin=.15,this.autoMax=.85,this.morphSlow=.5,this.prevFast=.5,this.morphTransient=0,this.prevKickDetected=0,this.colorHueShift=0,this.colorIntensity=1,this.hue=.13,this.baseHue=this.hexToBaseHue(this.settings.color),this.elapsedTime=0,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.isRebuilding=!1,this._guiPreferencesLoading=!1,this._guiPreferencesParticleCount=null,this.init(),this._lastResponseTime=null,this._responseAccumulator=0,this._onResponseVisibilityChange=()=>{this._lastResponseTime=null,this._responseAccumulator=0,this._trailAccumulator=0},document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange)}init(){try{return this.setupThreeJS(),this.createParticles(this.settings.particleCount),this.createRibbonTrail(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),console.log(`✅ AnimationSpectrum18 初始化成功`),!0}catch(e){console.error(`❌ AnimationSpectrum18 初始化失败:`,e);try{this.dispose()}catch(e){console.error(`AnimationSpectrum18 初始化清理失败:`,e)}throw e}}setupThreeJS(){let e=this.canvas;this.scene=new u,this.camera=new n(45,p(e).width/p(e).height,.1,1e3),this.camera.zoom=Math.min(1,this.camera.aspect)**1.4,this.camera.updateProjectionMatrix(),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,0,0),this.renderer=new m({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`,toneMapping:4,toneMappingExposure:1}),this.renderer.outputColorSpace=i;let{width:r,height:a}=p(e);this.updateStageBloomGain(r,a),this.renderer.setSize(r,a),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(f(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new v(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.autoRotate=this.settings.autoRotate,this.controls.target.set(0,0,0),this.controls.minDistance=1.5,this.controls.maxDistance=25,this.controls.enablePan=!0,this.controls.mouseButtons={LEFT:l.ROTATE,MIDDLE:l.DOLLY,RIGHT:l.PAN},this.controls.touches={ONE:t.ROTATE_PAN,TWO:t.DOLLY_PAN}}createParticles(t){let n=Number.isFinite(t)?Math.max(T,Math.min(this.particleCountLimit,Math.floor(t))):this.particleGeometry?.getAttribute(`position`).count??this.defaultParticleCount;if(this.particleGeometry?.getAttribute(`position`).count===n){this.settings.particleCount=n;return}let i=new e,s=new Float32Array(n*3),c=new Float32Array(n),l=new Float32Array(n),u=new Float32Array(n*3),f=new Float32Array(n*3),p=new Float32Array(n),m=new Float32Array(n);for(let e=0;e<n;e++){let t=2.8+Math.random()*.7,n=Math.random()*Math.PI*2,r=Math.acos(2*Math.random()-1),i=Math.sin(r)*Math.cos(n)*t,a=Math.sin(r)*Math.sin(n)*t*.7,o=Math.cos(r)*t;s[e*3+0]=i,s[e*3+1]=a,s[e*3+2]=o,u[e*3+0]=i,u[e*3+1]=a,u[e*3+2]=o,c[e]=Math.random(),l[e]=.15+Math.random()*.25,f[e*3+0]=(Math.random()-.5)*.02,f[e*3+1]=(Math.random()-.5)*.02,f[e*3+2]=(Math.random()-.5)*.02,p[e]=Math.random(),m[e]=Math.random()*100}if(i.setAttribute(`position`,new d(s,3)),i.setAttribute(`seed`,new d(c,1)),i.setAttribute(`size`,new d(l,1)),i.setAttribute(`basePos`,new d(u,3)),i.setAttribute(`velocity`,new d(f,3)),i.setAttribute(`lifePhase`,new d(p,1)),i.setAttribute(`flowSeed`,new d(m,1)),this.settings.particleCount=n,this.particleSystem){let e=this.particleGeometry;this.particleGeometry=i,this.particleSystem.geometry=i,e?.dispose(),this.clearTrailHistory()}else this.particleGeometry=i,this.particleMaterial=new o({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:{value:0},particleSize:{value:this.settings.particleSize},deviceParticleSizeScale:{value:this.deviceParticleSizeScale},morph:{value:0},morphAmount:{value:this.settings.morphAmount},bass:{value:0},mid:{value:0},high:{value:0},flowStrength:{value:this.settings.flowStrength},outlineTight:{value:this.settings.outlineTight},shapeClarity:{value:this.settings.shapeClarity},kickDetected:{value:0},snareDetected:{value:0},hihatDetected:{value:0},motion:{value:0},brightness:{value:this.settings.particleBrightness},uColor:{value:new r(this.settings.color)},uHueShift:{value:0},uColorIntensity:{value:1},uDownbeat:{value:0},uTime:{value:0},uVariation:{value:0}},vertexShader:`
                uniform float time;
                uniform float particleSize;
                uniform float deviceParticleSizeScale;
                uniform float morph;
                uniform float morphAmount;
                uniform float bass;
                uniform float mid;
                uniform float high;
                uniform float flowStrength;
                uniform float outlineTight;
                uniform float shapeClarity;
                uniform float kickDetected;
                uniform float snareDetected;
                uniform float hihatDetected;
                uniform float motion;

                attribute float seed;
                attribute float size;
                attribute vec3 basePos;
                attribute vec3 velocity;
                attribute float lifePhase;
                attribute float flowSeed;

                varying float vAlpha;
                varying float vEnergy;

                float hash(vec3 p) {
                    return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
                }

                float noise(vec3 p) {
                    vec3 i = floor(p);
                    vec3 f = fract(p);
                    f = f * f * (3.0 - 2.0 * f);
                    return mix(
                        mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
                            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
                        f.z
                    );
                }

                vec3 curlNoise(vec3 p) {
                    float e = 0.1;
                    float n1 = noise(p + vec3(e,0,0));
                    float n2 = noise(p - vec3(e,0,0));
                    float n3 = noise(p + vec3(0,e,0));
                    float n4 = noise(p - vec3(0,e,0));
                    float n5 = noise(p + vec3(0,0,e));
                    float n6 = noise(p - vec3(0,0,e));
                    return normalize(vec3(n2 - n1, n4 - n3, n6 - n5) + 0.001);
                }

                vec3 flowField(vec3 p, float t, float fseed) {
                    vec3 f1 = curlNoise(p * 0.4 + t * 0.06 + fseed);
                    vec3 f2 = curlNoise(p * 0.8 + t * 0.10 + fseed * 2.0);
                    vec3 f3 = curlNoise(p * 1.6 + t * 0.14 + fseed * 4.0);
                    return normalize(f1 * 0.5 + f2 * 0.3 + f3 * 0.2);
                }

                void main() {
                    vec3 p = basePos;
                    float id = seed;
                    float lf = lifePhase;

                    float life = fract(time * 0.08 + lf);
                    float lifeFade = sin(life * 3.14159);
                    lifeFade = 0.3 + lifeFade * 0.7;

                    float radius = length(p);
                    // 壳层压缩：生成时壳层为 2.8~3.5（中面 3.15），清晰度越高越贴近中面，形状轮廓越锐利
                    radius = 3.15 + (radius - 3.15) * (1.0 - shapeClarity * 0.8);
                    float theta = atan(p.z, p.x);
                    float phi = acos(clamp(p.y / (radius + 0.001), -1.0, 1.0));

                    float petalCount = 6.0;
                    float petalAngle = theta * petalCount;
                    float petalWave = abs(cos(petalAngle * 0.5));
                    float petalShape = 1.0 + 1.3 * petalWave;

                    vec3 flowerPos;
                    float newRadius = radius * petalShape;
                    flowerPos.x = newRadius * sin(phi) * cos(theta);
                    flowerPos.y = newRadius * cos(phi) * 0.8;
                    flowerPos.z = newRadius * sin(phi) * sin(theta);

                    float spiralRadius = radius * 0.6;
                    float spiralAngle = radius * 2.5;
                    vec3 spiralPos;
                    spiralPos.x = spiralRadius * cos(spiralAngle + theta * 2.0);
                    spiralPos.y = radius * 0.8 * sin(spiralAngle * 0.8);
                    spiralPos.z = spiralRadius * sin(spiralAngle + theta * 2.0);

                    float starArms = 5.0;
                    float starR = radius * (0.2 + 1.8 * abs(sin(theta * starArms)));
                    vec3 starPos;
                    starPos.x = starR * sin(phi) * cos(theta);
                    starPos.y = starR * cos(phi) * 0.5;
                    starPos.z = starR * sin(phi) * sin(theta);

                    float torusMajor = 3.0;
                    float torusMinor = 1.0 + radius * 0.1;
                    float torusTheta = theta;
                    float torusPhi = phi * 2.0 + 1.57;
                    vec3 donutPos;
                    donutPos.x = (torusMajor + torusMinor * cos(torusPhi)) * cos(torusTheta);
                    donutPos.y = torusMinor * sin(torusPhi) * 0.7;
                    donutPos.z = (torusMajor + torusMinor * cos(torusPhi)) * sin(torusTheta);

                    float waveR = radius * (0.8 + 0.5 * abs(sin(theta * 3.0 + phi * 2.0)));
                    vec3 wavePos;
                    wavePos.x = waveR * sin(phi) * cos(theta);
                    wavePos.y = waveR * cos(phi) * (0.4 + 0.3 * abs(sin(theta * 4.0)));
                    wavePos.z = waveR * sin(phi) * sin(theta);

                    float m = clamp(morph * morphAmount, 0.0, 1.0);
                    const float S = 1.0 / 6.0;
                    vec3 targetPos;
                    if (m < S) {
                        float t = m / S;
                        targetPos = mix(p, flowerPos, t);
                    } else if (m < S*2.0) {
                        float t = (m - S) / S;
                        targetPos = mix(flowerPos, spiralPos, t);
                    } else if (m < S*3.0) {
                        float t = (m - S*2.0) / S;
                        targetPos = mix(spiralPos, starPos, t);
                    } else if (m < S*4.0) {
                        float t = (m - S*3.0) / S;
                        targetPos = mix(starPos, donutPos, t);
                    } else if (m < S*5.0) {
                        float t = (m - S*4.0) / S;
                        targetPos = mix(donutPos, wavePos, t);
                    } else {
                        float t = (m - S*5.0) / S;
                        targetPos = mix(wavePos, wavePos, t);
                    }

                    vec3 flowDir = flowField(targetPos, time, flowSeed);
                    float flowMag = flowStrength * (0.3 + mid * 0.5 + hihatDetected * 0.3 + motion * 0.4);
                    vec3 flowOffset = flowDir * flowMag * lifeFade;

                    vec3 attractDir = normalize(targetPos + flowOffset + 0.001);
                    float attractStrength = 0.015 * (1.0 + bass * 0.4 + kickDetected * 0.5);
                    vec3 attractOffset = -attractDir * attractStrength;

                    vec3 vel = velocity;
                    float damping = 0.98;
                    vec3 flowVel = flowDir * flowMag * 0.5;
                    vec3 totalVel = (vel * damping + flowVel * 0.1 + attractOffset);

                    // 形状清晰度：把粒子拉回目标形状点位，抵消流场/速度扰动造成的糊感
                    vec3 disturbedPos = targetPos + totalVel * 2.0 + flowOffset * 0.5;
                    vec3 finalPos = mix(disturbedPos, targetPos, shapeClarity);

                    vec3 tangent = normalize(cross(finalPos + 0.001, vec3(0.0, 1.0, 0.0)) + 0.001);
                    float rotStr = 0.004 * (0.3 + mid * 0.4 + snareDetected * 0.2) * (1.0 - shapeClarity * 0.8);
                    finalPos += tangent * rotStr * radius;

                    float breathe = 1.0 + bass * 0.06 + 0.03 * sin(time * 0.8 + id * 100.0);
                    float kickPush = kickDetected * 1.5;
                    finalPos += normalize(finalPos + 0.001) * kickPush * 0.4;
                    finalPos *= breathe;

                    // 轮廓收敛：把粒子径向拉回形状表面，外轮廓聚集不发散
                    // （抵消 kick 膨胀、流场游走、呼吸缩放的径向分量，保留切向流动）
                    float contourR = length(targetPos + 0.001);
                    float finalR = length(finalPos + 0.001);
                    finalPos *= mix(1.0, contourR / finalR, outlineTight);

                    vec4 mvPos = modelViewMatrix * vec4(finalPos, 1.0);

                    float speed = length(totalVel) * 3.0 + 0.1;
                    vEnergy = clamp(speed + high * 0.5 + kickDetected * 0.3, 0.0, 1.0);

                    float lifeSize = 0.7 + lifeFade * 0.3;
                    float kickSize = 1.0 + kickDetected * 0.25;
                    float sizeScale = (1.0 + high * 0.3 + bass * 0.15) * lifeSize * kickSize;
                    gl_PointSize = (size * 20.0 / max(-mvPos.z, 1.0)) * particleSize * sizeScale * deviceParticleSizeScale;

                    gl_Position = projectionMatrix * mvPos;

                    float distFade = clamp(1.0 - length(finalPos) / 10.0, 0.0, 1.0);
                    vAlpha = clamp(distFade * lifeFade * (0.75 + vEnergy * 0.25), 0.0, 0.98);
                }
            `,fragmentShader:`
                uniform float bass;
                uniform float mid;
                uniform float high;
                uniform float kickDetected;
                uniform float snareDetected;
                uniform float hihatDetected;
                uniform float motion;
                uniform float brightness;
                uniform vec3 uColor;
                uniform float uHueShift;
                uniform float uColorIntensity;
                uniform float uDownbeat;
                uniform float uTime;
                uniform float uVariation;

                varying float vAlpha;
                varying float vEnergy;

                // HSL 转 RGB（Animation7 同款）
                vec3 hsl2rgb(vec3 hsl) {
                    vec3 rgb = clamp(abs(mod(hsl.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
                    return hsl.z + hsl.y * (rgb - 0.5) * (1.0 - abs(2.0 * hsl.z - 1.0));
                }

                // RGB 转 HSL（Animation7 同款）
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
                    vec2 uv = gl_PointCoord - 0.5;
                    float d = length(uv);
                    float core = 1.0 - smoothstep(0.0, 0.5, d);

                    // ---- Animation7 颜色逻辑（严格移植） ----
                    vec3 baseColor = uColor;
                    vec3 hsl = rgb2hsl(baseColor);
                    hsl.x = mod(hsl.x + uHueShift, 1.0);        // 色相偏移
                    hsl.y = min(hsl.y * uColorIntensity, 1.0);  // 饱和度增强
                    hsl.z = mix(hsl.z, min(hsl.z * 1.12, 0.72), clamp(uColorIntensity - 1.0, 0.0, 1.0)); // 亮度增强
                    vec3 dynamicColor = hsl2rgb(hsl);


                    float beatFlash = min(0.22, max(kickDetected, snareDetected) * 0.12 + hihatDetected * 0.06 + uDownbeat * 0.1);
                    dynamicColor *= (1.0 + beatFlash);          // 节拍闪光

                    float featPulse = (motion + uVariation) * 0.3;
                    float pulse = sin(uTime * 10.0 + hsl.x * 10.0) * min(0.05, motion * 0.1) + 1.0 + featPulse;
                    dynamicColor *= pulse;                       // motion + variation 驱动脉冲闪烁

                    dynamicColor *= brightness;                  // 亮度控制

                    // 软圆粒子（替代 Animation7 的纹理采样，保留原 alpha 逻辑）
                    float energy = clamp(vEnergy * 1.2 + high * 0.3 + bass * 0.2, 0.0, 1.0);
                    float alpha = core * vAlpha * (0.7 + energy * 0.3);
                    alpha = clamp(alpha, 0.0, 0.98);

                    gl_FragColor = vec4(dynamicColor * core, alpha);
                }
            `}),this.particleSystem=new a(i,this.particleMaterial),this.particleSystem.frustumCulled=!1,this.scene.add(this.particleSystem),this.trailMesh&&(this.scene.remove(this.trailMesh),this.trailMesh.geometry&&this.trailMesh.geometry.dispose(),this.trailMaterial3D&&this.trailMaterial3D.dispose(),this.createRibbonTrail())}createRibbonTrail(){let t=this.TRAIL_LENGTH-1,n=this.TRAIL_COUNT*t*2,r=new Float32Array(n*3),i=new Float32Array(n*3),s=new Float32Array(n),c=new e;c.setAttribute(`position`,new d(r,3)),c.setAttribute(`color`,new d(i,3)),c.setAttribute(`alpha`,new d(s,1));let l=new Float32Array(this.TRAIL_COUNT*this.TRAIL_LENGTH*3);this.trailMaterial3D=new o({transparent:!0,depthWrite:!1,blending:2,uniforms:{bass:{value:0},mid:{value:0},high:{value:0},kickDetected:{value:0},snareDetected:{value:0},hihatDetected:{value:0},trailGlow:{value:this.settings.trailGlow}},vertexShader:`
                uniform float trailGlow;

                attribute vec3 color;
                attribute float alpha;

                varying float vAlpha;
                varying vec3 vColor;

                void main() {
                    vec3 p = position;
                    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
                    gl_Position = projectionMatrix * mvPos;

                    vColor = color;
                    vAlpha = alpha * (0.4 + trailGlow * 0.6);
                }
            `,fragmentShader:`
                uniform float high;
                uniform float kickDetected;
                uniform float snareDetected;
                uniform float hihatDetected;

                varying float vAlpha;
                varying vec3 vColor;

                void main() {
                    vec2 uv = gl_PointCoord - 0.5;
                    float d = length(uv);
                    float glow = exp(-d * d * 20.0);

                    vec3 color = vColor;
                    color *= 1.0 + min(kickDetected * 0.12, 0.12);
                    color *= 1.0 + min(snareDetected * 0.06, 0.06);
                    color *= 1.0 + min(hihatDetected * 0.04, 0.04);

                    float finalAlpha = glow * vAlpha * (0.5 + high * 0.3 + kickDetected * 0.2);
                    gl_FragColor = vec4(color, finalAlpha);
                }
            `}),this.trailMesh=new a(c,this.trailMaterial3D),this.trailMesh.frustumCulled=!1,this.scene.add(this.trailMesh),this.trailMesh.userData.history=l,this.trailMesh.userData.validSamples=0,this.trailMesh.userData.segmentCount=t}updateRibbonTrail(e=1/60,t=this.morphValue,n){if(!this.trailMesh||!this.particleSystem)return;let i=this.trailMesh.geometry.attributes.position.array,a=this.trailMesh.geometry.attributes.color.array,o=this.trailMesh.geometry.attributes.alpha.array,s=this.trailMesh.userData.history,l=this.TRAIL_COUNT,u=this.TRAIL_LENGTH,d=this.trailMesh.userData.segmentCount,f=this.particleSystem.geometry.attributes.position.array,p=Math.min(l,Math.floor(f.length/3)),m=this.particleMaterial.uniforms.uColor.value.getHSL({}),h=Math.min(1,m.s*this.colorIntensity),g=c.lerp(m.l,Math.min(m.l*1.12,.72),Math.min(1,Math.max(0,this.colorIntensity-1))),_=new r().setHSL(this.hue,h,g).multiplyScalar(.6),v=_.r,y=_.g,b=_.b;e>0&&Number.isFinite(e)||(this._trailAccumulator=0);let x=Number.isFinite(e)?Math.min(Math.max(e,0),.1):0,S=1/60,C=this._trailAccumulator;this._trailAccumulator+=x;let w=0;for(;this._trailAccumulator+1e-10>=S&&w<6;){let e=Math.min(1,Math.max(0,(S*(w+1)-C)/x)),r=n?.[w]??(e>1-1e-8?this.morphValue:t+(this.morphValue-t)*e);this._trailAccumulator=Math.max(0,this._trailAccumulator-S),w++;for(let e=0;e<p;e++){let t=e*3,n=e*u*3;for(let e=u-1;e>0;e--){let t=n+(e-1)*3,r=n+e*3;s[r]=s[t],s[r+1]=s[t+1],s[r+2]=s[t+2]}let i=this.morphPoint(f[t],f[t+1],f[t+2],r);s[n]=i.x,s[n+1]=i.y,s[n+2]=i.z}}let T=Math.min(u,(this.trailMesh.userData.validSamples??0)+w);this.trailMesh.userData.validSamples=T;for(let e=0;e<p;e++){let t=e*u*3;for(let n=0;n<d;n++){let r=(e*d+n)*2,c=r*3,l=c+3,u=t+n*3,f=t+(n+1)*3;i[c]=s[u],i[c+1]=s[u+1],i[c+2]=s[u+2],i[l]=s[f],i[l+1]=s[f+1],i[l+2]=s[f+2];let p=n/d,m=(n+1)/d,h=1-p*.7,g=1-m*.7;a[c]=v*h,a[c+1]=y*h,a[c+2]=b*h,a[l]=v*g,a[l+1]=y*g,a[l+2]=b*g;let _=(1-p*.85)*(.3+this.high*.3),x=(1-m*.85)*(.3+this.high*.3);o[r]=n<T?this.clamp01(_):0,o[r+1]=n+1<T?this.clamp01(x):0}}this.trailMesh.geometry.attributes.position.needsUpdate=!0,this.trailMesh.geometry.attributes.color.needsUpdate=!0,this.trailMesh.geometry.attributes.alpha.needsUpdate=!0,this.trailMaterial3D&&(this.trailMaterial3D.uniforms.high.value=this.high,this.trailMaterial3D.uniforms.kickDetected.value=this.kickDetected,this.trailMaterial3D.uniforms.snareDetected.value=this.snareDetected,this.trailMaterial3D.uniforms.hihatDetected.value=this.hihatDetected)}setupPostProcessing(){let e=this.canvas,t=new h(this.scene,this.camera);this.bloomPass=new y(new s(p(e).width,p(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer=new _(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),this.outputPass=new g,this.composer.addPass(this.outputPass)}setupGUI(){this.createGUIContainer(),this.gui=new b({title:`18.流光幻影`,container:this.guiContainer});let e=this.gui.addFolder(`粒子参数`);e.add(this.settings,`particleCount`,T,this.particleCountLimit,1e4).name(`粒子数量`).onFinishChange(e=>{if(!this._guiPreferencesLoading&&!this.isRebuilding){this.isRebuilding=!0;try{this.createParticles(e)}finally{this.isRebuilding=!1}}}),e.add(this.settings,`particleSize`,.1,30,.1).name(`粒子大小`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.particleSize.value=e)}),e.add(this.settings,`particleBrightness`,.1,3,.05).name(`粒子亮度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.brightness.value=e)}),e.open();let t=this.gui.addFolder(`泛光效果`);t.add(this.settings,`bloomStrength`,0,3,.01).name(`泛光强度`).onChange(e=>{this.bloomPass&&(this.bloomPass.strength=e)}),t.add(this.settings,`bloomRadius`,0,2,.01).name(`泛光范围`).onChange(e=>{this.bloomPass&&(this.bloomPass.radius=e)}),t.add(this.settings,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>{this.bloomPass&&(this.bloomPass.threshold=e)}),t.add(this.settings,`bloomBeatResponse`,0,3,.05).name(`泛光节拍响应`),t.open();let n=this.gui.addFolder(`音频响应`),r=n.addFolder(`频段影响`);r.add(this.settings,`audioBassImpact`,0,2,.05).name(`低音影响`),r.add(this.settings,`audioMidImpact`,0,2,.05).name(`中频影响`),r.add(this.settings,`audioHighImpact`,0,2,.05).name(`高频影响`),r.add(this.settings,`kickImpact`,0,2,.05).name(`鼓点强度`),r.open();let i=n.addFolder(`形态与特征`);i.add(this.settings,`morphDrive`,0,2,.05).name(`形态驱动`),i.add(this.settings,`morphAmount`,.1,2,.05).name(`形态强度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.morphAmount.value=e)}),i.add(this.settings,`flowStrength`,0,1.5,.01).name(`流场强度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.flowStrength.value=e)}),i.add(this.settings,`outlineTight`,0,1,.01).name(`外轮廓收敛`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.outlineTight.value=e)}),i.add(this.settings,`shapeClarity`,0,1,.01).name(`形状清晰度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.shapeClarity.value=e)}),i.add(this.settings,`downbeatImpact`,0,2,.05).name(`强拍跳变`),i.open(),n.open();let a=this.gui.addFolder(`颜色`);a.add(this.settings,`colorResponseSpeed`,1,20,.5).name(`变色响应速度`),a.add(this.settings,`hueVariation`,0,1,.05).name(`色相漂移强度`),a.add(this.settings,`saturationBoost`,0,3,.1).name(`低音提艳`),a.open();let o=this.gui.addFolder(`相机控制`);o.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(e=>{this.controls.autoRotate=e}),o.open(),this.gui.hide()}createGUIContainer(){this.guiContainer=C(`AnimationSpectrum18-gui-container`),w(`AnimationSpectrum18-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=x(`AnimationSpectrum18-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}advanceResponseReference(e){if(!(e>0)||!Number.isFinite(e))return this._responseAccumulator=0,[];let t=1/60;this._responseAccumulator+=Math.min(e,.1);let n=[],r=0;for(;this._responseAccumulator+1e-10>=t&&r<6;)this._responseAccumulator=Math.max(0,this._responseAccumulator-t),r++,this.updateResponseStep(this.elapsedTime-this._responseAccumulator),n.push(this.morphValue);return n}updateResponseStep(e=this.elapsedTime){let t=e=>1-(1-e)**1;if(this.hasAudioData&&this._responseTargets){let e=t(.3);for(let t of[`bass`,`mid`,`high`,`motion`,`variation`,`energy`,`percussive`,`smoothness`])this[t]+=(this._responseTargets[t]-this[t])*e}let n=!this.hasAudioData;n&&(this.bass*=.95**1,this.mid*=.95**1,this.high*=.95**1,this.motion*=.95**1,this.variation*=.95**1,this.energy*=.95**1,this.percussive*=.95**1,this.smoothness*=.95**1,this.kickDetected=0,this.snareDetected=0,this.hihatDetected=0,this.downbeatDetected=0);let r=this.bass*this.settings.audioBassImpact,i=this.mid*this.settings.audioMidImpact,a=this.high*this.settings.audioHighImpact,o=this.settings.morphDrive,s=r+i+a,c=s>1e-4?r/s:1/3,l=s>1e-4?i/s:1/3,u=s>1e-4?a/s:1/3,d=this.clamp01(c*.2+l*.45+u*.75+(1-this.smoothness)*.15+this.percussive*.1),f=this.morphValue,p=0;if(!n){d<this.autoMin?this.autoMin=d:this.autoMin+=(d-this.autoMin)*t(.015),d>this.autoMax?this.autoMax=d:this.autoMax+=(d-this.autoMax)*t(.015);let e=Math.max(this.autoMax-this.autoMin,.125),n=this.clamp01((d-this.autoMin)/e);this.morphSlow+=(n-this.morphSlow)*t(.05),f=this.clamp01(this.morphSlow+(n-this.morphSlow)*(.3+this.variation*2)),p=Math.abs(n-this.prevFast)/1,this.prevFast=n}let m=this.morphValue*(1-o)+f*o,h=1+o*1.5+this.energy*6+p*30;this.morphValue+=(m-this.morphValue)*t(Math.min(h/60,1)),n||(this.kickDetected>.5&&(this.morphTransient=.05),this.downbeatDetected>.4&&(this.morphTransient=Math.max(this.morphTransient,.05*this.settings.downbeatImpact)));let g=!n&&(this.kickDetected>.5||this.downbeatDetected>.4),_=.88**1,v=g?this.morphTransient*.88*1:this.morphTransient*.88*(1-_)/.12;if(this.morphTransient*=g?.88:_,this.morphValue+=v,this.morphValue=this.clamp01(this.morphValue),this.bloomPass){let e=this.kickDetected*1.5*this.settings.bloomBeatResponse,n=r*1*this.settings.bloomBeatResponse,i=this.energy*.7*this.settings.bloomBeatResponse,a=this.settings.bloomStrength+e+n+i,o=Math.max(this.settings.bloomStrength*1.5,1);this.bloomPass.strength+=(Math.min(a,o)-this.bloomPass.strength)*t(.3)}let y=e,b=n?0:Math.min(1.5,this.mid+this.high*1.25),x=(b*.55+Math.sin(y*.5)*.18*b)*this.settings.hueVariation*2,S=1+(n?0:this.bass)*this.settings.saturationBoost,C=1-Math.exp(-.016666666666666666*(n?1/.18:this.settings.colorResponseSpeed));this.colorHueShift+=(x-this.colorHueShift)*C,this.colorIntensity+=(S-this.colorIntensity)*C;let w=this.colorHueShift;this.hue=(this.baseHue+w)%1,this.hue<0&&(this.hue+=1)}render(){if(!this.composer||!this.scene)return;let e=this.getResponseDelta();if(document.hidden)return;let t=this.morphValue;this.elapsedTime+=e;let n=this.advanceResponseReference(e),r=this.bass*this.settings.audioBassImpact,i=this.mid*this.settings.audioMidImpact,a=this.high*this.settings.audioHighImpact,o=this.elapsedTime,s=this.colorHueShift;this.particleMaterial&&(this.particleMaterial.uniforms.time.value=o,this.particleMaterial.uniforms.morph.value=this.morphValue,this.particleMaterial.uniforms.bass.value=r,this.particleMaterial.uniforms.mid.value=i,this.particleMaterial.uniforms.high.value=a,this.particleMaterial.uniforms.kickDetected.value=this.kickDetected,this.particleMaterial.uniforms.snareDetected.value=this.snareDetected,this.particleMaterial.uniforms.hihatDetected.value=this.hihatDetected,this.particleMaterial.uniforms.motion.value=this.motion,this.particleMaterial.uniforms.uHueShift.value=s,this.particleMaterial.uniforms.uColorIntensity.value=this.colorIntensity,this.particleMaterial.uniforms.uDownbeat.value=this.downbeatDetected,this.particleMaterial.uniforms.uVariation.value=this.variation,this.particleMaterial.uniforms.uTime.value=o),this.updateRibbonTrail(e,t,n),this.controls.update(e);let c=this.bloomPass.strength,l=this.particleMaterial?.uniforms.brightness,u=l?.value;l&&(l.value*=this.stageParticleGain),this.bloomPass.strength=c*this.stageBloomGain;try{this.composer.render()}finally{this.bloomPass.strength=c,l&&(l.value=u)}}updateStageBloomGain(e,t){let n=c.smoothstep(Math.min(e,t),420,760);this.stageBloomGain=c.lerp(.35,1,n),this.stageParticleGain=c.lerp(.5,1,n)}onWindowResize(){let e=this.canvas;if(!this.camera||!this.renderer||!this.composer)return;let t=p(e).width,n=p(e).height;this.camera.aspect=t/n,this.camera.zoom=Math.min(1,this.camera.aspect)**1.4,this.camera.updateProjectionMatrix(),this.updateStageBloomGain(t,n),this.renderer.setSize(t,n),this.composer.setSize(t,n)}updateWithAudioData(e){if(!e?.audioFeature?.animation||e.isPlaying===!1){this.hasAudioData=!1;return}this.hasAudioData=!0;let t=e.audioFeature.animation;this._responseTargets??={};for(let e of[`bass`,`mid`,`high`,`motion`,`variation`,`energy`,`percussive`,`smoothness`])this._responseTargets[e]=t[e]||0;this.kickDetected=Math.min((t.kick??0)*2*this.settings.kickImpact,2),this.snareDetected=t.snare??0,this.hihatDetected=t.hihat??0,this.downbeatDetected=t.downbeat??0}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){let{cameraPosition:t,particleCount:n,...r}=e;if(Object.assign(this.settings,r),t){let e=E(this.settings.cameraPosition,t);this.settings.cameraPosition=e,this.camera.position.set(e.x,e.y,e.z),this.controls.update(0)}if(e.bloomStrength!==void 0&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&(this.bloomPass.threshold=e.bloomThreshold),e.particleSize!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.particleSize.value=e.particleSize),e.particleBrightness!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.brightness.value=e.particleBrightness),n!==void 0&&this.createParticles(n),e.flowStrength!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.flowStrength.value=e.flowStrength),e.outlineTight!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.outlineTight.value=e.outlineTight),e.shapeClarity!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.shapeClarity.value=e.shapeClarity),e.morphAmount!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.morphAmount.value=e.morphAmount),e.trailGlow!==void 0&&this.trailMaterial3D&&(this.trailMaterial3D.uniforms.trailGlow.value=e.trailGlow),e.kickImpact!==void 0&&(this.settings.kickImpact=e.kickImpact),e.autoRotate!==void 0&&this.controls&&(this.controls.autoRotate=e.autoRotate),e.color!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.uColor.value.set(e.color),this.baseHue=this.hexToBaseHue(e.color)),this.gui){let e=t=>{t.controllers.forEach(e=>e.updateDisplay()),t.folders&&Object.values(t.folders).forEach(t=>e(t))};e(this.gui)}}beginGuiPreferencesLoad(){this._guiPreferencesLoading=!0,this._guiPreferencesParticleCount=this.settings.particleCount}endGuiPreferencesLoad(){let e=this._guiPreferencesParticleCount;this._guiPreferencesLoading=!1,this._guiPreferencesParticleCount=null,e!==null&&e!==this.settings.particleCount&&this.createParticles(this.settings.particleCount)}resetGuiCamera(){if(!this.camera||!this.controls)return;let e=this.initialCameraPosition;this.camera.position.set(e.x,e.y,e.z),this.controls.target.set(0,0,0),this.camera.lookAt(0,0,0),this.controls._sphericalDelta.set(0,0,0),this.controls._panOffset.set(0,0,0),this.controls._scale=1,this.controls._performCursorZoom=!1,this.controls.update(0)}clearTrailHistory(){if(this._trailAccumulator=0,!this.trailMesh)return;this.trailMesh.userData.validSamples=0,this.trailMesh.userData.history?.fill(0);let{position:e,alpha:t}=this.trailMesh.geometry.attributes;e.array.fill(0),e.needsUpdate=!0,t&&(t.array.fill(0),t.needsUpdate=!0)}resetState(){this._lastResponseTime=null,this._responseAccumulator=0,this.clearTrailHistory(),this.bloomPass&&(this.bloomPass.strength=this.settings.bloomStrength),this._responseTargets=null,this.bass=0,this.mid=0,this.high=0,this.kickDetected=0,this.snareDetected=0,this.hihatDetected=0,this.downbeatDetected=0,this.motion=0,this.variation=0,this.energy=0,this.percussive=0,this.smoothness=0,this.hasAudioData=!1,this.morphValue=0,this.autoMin=.15,this.autoMax=.85,this.morphSlow=.5,this.prevFast=.5,this.morphTransient=0,this.prevKickDetected=0,this.colorHueShift=0,this.colorIntensity=1,this.particleMaterial&&(this.particleMaterial.uniforms.uHueShift.value=0,this.particleMaterial.uniforms.uColorIntensity.value=1),this.hue=.13,this.baseHue=this.hexToBaseHue(this.settings.color),this.elapsedTime=0}dispose(){this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,this._responseAccumulator=0,this._trailAccumulator=0,S(this.settingsButton,this.guiContainer,this.gui),this.settingsButton=null,this.guiContainer=null,this.gui=null,this.controls&&=(this.controls.dispose(),null),this.composer&&=(this.composer.dispose(),null),this.bloomPass&&=(this.bloomPass.dispose(),null),this.outputPass&&=(this.outputPass.dispose(),null),this.particleSystem&&=(this.scene&&this.scene.remove(this.particleSystem),null),this.particleGeometry&&=(this.particleGeometry.dispose(),null),this.particleMaterial&&=(this.particleMaterial.dispose(),null),this.trailMesh&&=(this.scene&&this.scene.remove(this.trailMesh),this.trailMesh.geometry.dispose(),null),this.trailMaterial3D&&=(this.trailMaterial3D.dispose(),null),this.renderer&&=(this.renderer.dispose(),null),this.scene&&=null,this.camera=null,console.log(`✅ AnimationSpectrum18 资源已清理`)}clamp01(e){return Math.max(0,Math.min(1,e))}morphPoint(e,t,n,r){let i=Math.sqrt(e*e+t*t+n*n);i=3.15+(i-3.15)*(1-this.settings.shapeClarity*.8);let a=Math.atan2(n,e),o=Math.acos(Math.max(-1,Math.min(1,t/(i+.001)))),s=Math.abs(Math.cos(a*6*.5)),c=i*(1+1.3*s),l=c*Math.sin(o)*Math.cos(a),u=c*Math.cos(o)*.8,d=c*Math.sin(o)*Math.sin(a),f=i*.6,p=i*2.5,m=f*Math.cos(p+a*2),h=i*.8*Math.sin(p*.8),g=f*Math.sin(p+a*2),_=i*(.2+1.8*Math.abs(Math.sin(a*5))),v=_*Math.sin(o)*Math.cos(a),y=_*Math.cos(o)*.5,b=_*Math.sin(o)*Math.sin(a),x=1+i*.1,S=o*2+1.57,C=(3+x*Math.cos(S))*Math.cos(a),w=x*Math.sin(S)*.7,T=(3+x*Math.cos(S))*Math.sin(a),E=i*(.8+.5*Math.abs(Math.sin(a*3+o*2))),D=E*Math.sin(o)*Math.cos(a),O=E*Math.cos(o)*(.4+.3*Math.abs(Math.sin(a*4))),k=E*Math.sin(o)*Math.sin(a),A=Math.max(0,Math.min(1,r*this.settings.morphAmount)),j=1/6,M=(e,t,n)=>e+(t-e)*n,N=e,P=t,F=n;if(A<j){let r=A/j;N=M(e,l,r),P=M(t,u,r),F=M(n,d,r)}else if(A<j*2){let e=(A-j)/j;N=M(l,m,e),P=M(u,h,e),F=M(d,g,e)}else if(A<j*3){let e=(A-j*2)/j;N=M(m,v,e),P=M(h,y,e),F=M(g,b,e)}else if(A<j*4){let e=(A-j*3)/j;N=M(v,C,e),P=M(y,w,e),F=M(b,T,e)}else if(A<j*5){let e=(A-j*4)/j;N=M(C,D,e),P=M(w,O,e),F=M(T,k,e)}else{let e=(A-j*5)/j;N=M(D,D,e),P=M(O,O,e),F=M(k,k,e)}return{x:N,y:P,z:F}}hexToBaseHue(e){let t=new r(e),n={h:0,s:0,l:0};return t.getHSL(n),n.h}getAudioDataForUI(){return{bass:this.bass,mid:this.mid,high:this.high}}playAudio(){console.log(`音频播放由系统控制`)}pauseAudio(){console.log(`音频暂停由系统控制`)}};export{D as default};