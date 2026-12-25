import{B as e,Ia as t,Lr as n,Q as r,Qn as i,Ur as a,ca as o,co as s,lr as c,or as l,sa as u,z as d}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as f,r as p}from"./VisualizationApp-CO92nW_H.js";import{E as m,_ as h,g,v as _}from"./dist-DKq6-tu0.js";import{t as v}from"./AnimationCameraControls-DVq7QHF1.js";import{t as y}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as b,i as x,n as S,r as C,t as w}from"./GUIHelper-BEGkF_Fq.js";var T=class{constructor(e,t={}){this.canvas=e,this.TRAIL_COUNT=5e3,this.TRAIL_LENGTH=20;let n={particleSize:3,morphDrive:1,morphAmount:1,bloomStrength:.1,bloomRadius:.15,bloomThreshold:.8,bloomBeatResponse:.1,audioBassImpact:1,audioMidImpact:1,audioHighImpact:1,autoRotate:!1,flowStrength:.08,particleCount:15e4,trailGlow:.8,kickImpact:.2,downbeatImpact:1,particleBrightness:1,cameraPosition:{x:0,y:25,z:20},color:`#ffd43b`,hueVariation:.5,saturationBoost:1.8};this.settings={...n,...t,cameraPosition:{...n.cameraPosition,...t.cameraPosition}},this.defaultSettings=n,this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.previousCanvasMixBlendMode=this.canvas.style.mixBlendMode,this.particleSystem=null,this.particleMaterial=null,this.particleGeometry=null,this.trailMesh=null,this.trailMaterial3D=null,this._trailAccumulator=0,this.bass=0,this.mid=0,this.high=0,this.kickDetected=0,this.snareDetected=0,this.hihatDetected=0,this.downbeatDetected=0,this.motion=0,this.variation=0,this.energy=0,this.percussive=0,this.smoothness=0,this.hasAudioData=!1,this.morphValue=0,this.autoMin=.15,this.autoMax=.85,this.morphSlow=.5,this.prevFast=.5,this.morphTransient=0,this.hue=.13,this.baseHue=this.hexToBaseHue(this.settings.color),this.elapsedTime=0,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.isRebuilding=!1,this.init(),this._lastResponseTime=null,this._responseAccumulator=0,this._onResponseVisibilityChange=()=>{this._lastResponseTime=null,this._responseAccumulator=0,this._trailAccumulator=0},document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange)}init(){try{return this.setupThreeJS(),this.createParticles(this.settings.particleCount),this.createRibbonTrail(),this.setupPostProcessing(),this.onWindowResize(),this.setupGUI(),this.setupSettingsButton(),console.log(`✅ Animation10 初始化成功`),!0}catch(e){throw console.error(`❌ Animation10 初始化失败:`,e),e}}setupThreeJS(){let e=this.canvas;this.scene=new u,this.camera=new n(45,p(e).width/p(e).height,.1,1e3),this.camera.position.set(this.settings.cameraPosition.x,this.settings.cameraPosition.y,this.settings.cameraPosition.z),this.camera.lookAt(0,0,0),this.renderer=new m({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.outputColorSpace=i,this.renderer.setSize(p(e).width,p(e).height),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(f(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.canvas.style.backgroundColor=`transparent`,this.canvas.style.mixBlendMode=`screen`,this.canvas.style.zIndex=`1`,this.controls=new v(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.autoRotate=this.settings.autoRotate,this.controls.target.set(0,0,0),this.controls.minDistance=1.5,this.controls.maxDistance=Math.max(25,this.camera.position.length()),this.controls.enablePan=!0,this.controls.mouseButtons={LEFT:l.ROTATE,MIDDLE:l.DOLLY,RIGHT:l.PAN},this.controls.touches={ONE:t.ROTATE_PAN,TWO:t.DOLLY_PAN}}createParticles(t){let n=this.particleGeometry,i=Math.floor(t),s=new e;this.particleGeometry=s;let c=new Float32Array(i*3),l=new Float32Array(i),u=new Float32Array(i),f=new Float32Array(i*3),p=new Float32Array(i*3),m=new Float32Array(i),h=new Float32Array(i),g=Math.max(1,Math.floor(i/16));for(let e=0;e<i;e++){let t=e%16,n=(Math.floor(e/16)+.5)/g,r,i;t<8?(r=t/8*Math.PI*2,i=n*Math.PI):(i=(t-8+.5)/8*Math.PI,r=n*Math.PI*2);let a=3+Math.random()*.05,o=Math.sin(i)*Math.cos(r)*a,s=Math.cos(i)*a,d=Math.sin(i)*Math.sin(r)*a;c[e*3+0]=o,c[e*3+1]=s,c[e*3+2]=d,f[e*3+0]=o,f[e*3+1]=s,f[e*3+2]=d,l[e]=Math.random(),u[e]=.15+Math.random()*.25,p[e*3+0]=(Math.random()-.5)*.004,p[e*3+1]=(Math.random()-.5)*.004,p[e*3+2]=(Math.random()-.5)*.004,m[e]=Math.random(),h[e]=Math.random()*100}s.setAttribute(`position`,new d(c,3)),s.setAttribute(`seed`,new d(l,1)),s.setAttribute(`size`,new d(u,1)),s.setAttribute(`basePos`,new d(f,3)),s.setAttribute(`velocity`,new d(p,3)),s.setAttribute(`lifePhase`,new d(m,1)),s.setAttribute(`flowSeed`,new d(h,1)),this.particleSystem?(this.particleGeometry=s,this.particleSystem.geometry=s,n?.dispose()):(this.particleMaterial=new o({transparent:!0,depthWrite:!1,...this.getTransparentLightBlending(),uniforms:{time:{value:0},particleSize:{value:this.settings.particleSize},pointSizeScale:{value:this.getPointSizeScale(.5)},morph:{value:0},morphAmount:{value:this.settings.morphAmount},bass:{value:0},mid:{value:0},high:{value:0},flowStrength:{value:this.settings.flowStrength},kickDetected:{value:0},snareDetected:{value:0},hihatDetected:{value:0},motion:{value:0},brightness:{value:this.settings.particleBrightness},uColor:{value:new r(this.settings.color)},uHueShift:{value:0},uColorIntensity:{value:1},uDownbeat:{value:0},uTime:{value:0},uVariation:{value:0}},vertexShader:`
                uniform float time;
                uniform float particleSize;
                uniform float pointSizeScale;
                uniform float morph;
                uniform float morphAmount;
                uniform float bass;
                uniform float mid;
                uniform float high;
                uniform float flowStrength;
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
                    float theta = atan(p.z, p.x);
                    float phi = acos(clamp(p.y / (radius + 0.001), -1.0, 1.0));

                    float petalCount = 6.0;
                    float petalAngle = theta * petalCount;
                    float petalWave = abs(cos(petalAngle * 0.5));
                    float petalShape = 1.0 + 2.0 * petalWave;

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
                    // 增强向心回拉：被流场/速度带离曲线的粒子快速归位，线条保持锐利不发散
                    float attractStrength = 0.06 * (1.0 + bass * 0.4 + kickDetected * 0.5);
                    vec3 attractOffset = -attractDir * attractStrength;

                    vec3 vel = velocity;
                    float damping = 0.98;
                    vec3 flowVel = flowDir * flowMag * 0.5;
                    vec3 totalVel = (vel * damping + flowVel * 0.1 + attractOffset);

                    vec3 finalPos = targetPos + totalVel * 2.0 + flowOffset * 0.5;

                    vec3 tangent = normalize(cross(finalPos + 0.001, vec3(0.0, 1.0, 0.0)) + 0.001);
                    float rotStr = 0.004 * (0.3 + mid * 0.4 + snareDetected * 0.2);
                    finalPos += tangent * rotStr * radius;

                    float breathe = 1.0 + bass * 0.06 + 0.03 * sin(time * 0.8 + id * 100.0);
                    float kickPush = kickDetected * 1.5;
                    finalPos += normalize(finalPos + 0.001) * kickPush * 0.4;
                    finalPos *= breathe;

                    vec4 mvPos = modelViewMatrix * vec4(finalPos, 1.0);

                    float speed = length(totalVel) * 3.0 + 0.1;
                    vEnergy = clamp(speed + high * 0.5 + kickDetected * 0.3, 0.0, 1.0);

                    float lifeSize = 0.7 + lifeFade * 0.3;
                    float kickSize = 1.0 + kickDetected * 0.25;
                    float sizeScale = (1.0 + high * 0.3 + bass * 0.15) * lifeSize * kickSize;
                    gl_PointSize = (size * 20.0 / max(-mvPos.z, 1.0)) * particleSize * sizeScale * pointSizeScale;

                    gl_Position = projectionMatrix * mvPos;

                    float distFade = clamp(1.0 - length(finalPos) / 10.0, 0.0, 1.0);
                    vAlpha = clamp(distFade * lifeFade * (0.75 + vEnergy * 0.25), 0.0, 0.98);
                }
            `,fragmentShader:`
                uniform float bass;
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
                    hsl.z = mix(hsl.z, hsl.z * 1.5, clamp(uColorIntensity - 1.0, 0.0, 1.0)); // 亮度增强
                    vec3 dynamicColor = hsl2rgb(hsl);


                    float beatFlash = max(kickDetected, snareDetected) * 0.6 + hihatDetected * 0.3 + uDownbeat * 0.8;
                    dynamicColor *= (1.0 + beatFlash);          // 节拍闪光

                    float featPulse = (motion + uVariation) * 0.3;
                    float pulse = sin(uTime * 10.0 + hsl.x * 10.0) * 0.1 + 1.0 + featPulse;
                    dynamicColor *= pulse;                       // motion + variation 驱动脉冲闪烁

                    dynamicColor *= brightness;                  // 亮度控制

                    // 软圆粒子（替代 Animation7 的纹理采样，保留原 alpha 逻辑）
                    float energy = clamp(vEnergy * 1.2 + high * 0.3 + bass * 0.2, 0.0, 1.0);
                    float alpha = core * vAlpha * (0.7 + energy * 0.3);
                    alpha = clamp(alpha, 0.0, 0.98);

                    gl_FragColor = vec4(dynamicColor * core * 1.5, alpha);
                }
            `}),this.particleSystem=new a(s,this.particleMaterial),this.scene.add(this.particleSystem))}createRibbonTrail(){let t=this.TRAIL_LENGTH-1,n=this.TRAIL_COUNT*t*2,r=new Float32Array(n*3),i=new Float32Array(n*3),s=new Float32Array(n),c=new e;c.setAttribute(`position`,new d(r,3)),c.setAttribute(`color`,new d(i,3)),c.setAttribute(`alpha`,new d(s,1));let l=new Float32Array(this.TRAIL_COUNT*this.TRAIL_LENGTH*3);this.trailMaterial3D=new o({transparent:!0,depthWrite:!1,...this.getTransparentLightBlending(),uniforms:{bass:{value:0},mid:{value:0},high:{value:0},kickDetected:{value:0},snareDetected:{value:0},hihatDetected:{value:0},trailGlow:{value:this.settings.trailGlow},pointSizeScale:{value:this.getPointSizeScale(.75)}},vertexShader:`
                uniform float trailGlow;
                uniform float pointSizeScale;

                attribute vec3 color;
                attribute float alpha;

                varying float vAlpha;
                varying vec3 vColor;

                void main() {
                    vec3 p = position;
                    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
                    gl_Position = projectionMatrix * mvPos;

                    // 按距离缩放的点尺寸（无 gl_PointSize 时点固定 1px，glow 效果不可见）
                    gl_PointSize = 2.0 * (30.0 / max(-mvPos.z, 1.0)) * pointSizeScale;

                    vColor = color;
                    vAlpha = alpha * (0.4 + trailGlow * 0.6);
                }
            `,fragmentShader:`
                uniform float bass;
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
                    color += vec3(0.2, 0.1, 0.4) * kickDetected * 0.5;
                    color += vec3(0.1, 0.3, 0.5) * snareDetected * 0.3;
                    color += vec3(0.3, 0.2, 0.6) * hihatDetected * 0.4;

                    float finalAlpha = glow * vAlpha * (0.5 + high * 0.3 + kickDetected * 0.2);
                    gl_FragColor = vec4(color, finalAlpha);
                }
            `}),this.trailMesh=new a(c,this.trailMaterial3D),this.scene.add(this.trailMesh),this.trailMesh.userData.history=l,this.trailMesh.userData.segmentCount=t}updateRibbonTrail(e=1/60,t=this.morphValue,n){if(!this.trailMesh||!this.particleSystem)return;let r=this.trailMesh.geometry.attributes.position.array,i=this.trailMesh.geometry.attributes.color.array,a=this.trailMesh.geometry.attributes.alpha.array,o=this.trailMesh.userData.history,s=this.TRAIL_COUNT,c=this.TRAIL_LENGTH,l=this.trailMesh.userData.segmentCount,u=this.particleSystem.geometry.attributes.position.array,d=Math.min(s,Math.floor(u.length/3)),f=this.hsv2rgb(this.hue,.85,.45),p=f.r*(.6+this.bass*.4),m=f.g*(.6+this.mid*.4),h=f.b*(.6+this.high*.4);e>0&&Number.isFinite(e)||(this._trailAccumulator=0);let g=Number.isFinite(e)?Math.min(Math.max(e,0),.1):0,_=1/60,v=this._trailAccumulator;this._trailAccumulator+=g;let y=0;for(;this._trailAccumulator+1e-10>=_&&y<6;){let e=Math.min(1,Math.max(0,(_*(y+1)-v)/g)),r=n?.[y]??(e>1-1e-8?this.morphValue:t+(this.morphValue-t)*e);this._trailAccumulator=Math.max(0,this._trailAccumulator-_),y++;for(let e=0;e<d;e++){let t=e*3,n=e*c*3;for(let e=c-1;e>0;e--){let t=n+(e-1)*3,r=n+e*3;o[r]=o[t],o[r+1]=o[t+1],o[r+2]=o[t+2]}let i=this.morphPoint(u[t],u[t+1],u[t+2],r);o[n]=i.x,o[n+1]=i.y,o[n+2]=i.z}}for(let e=0;e<d;e++){let t=e*c*3;for(let n=0;n<l;n++){let s=(e*l+n)*2,c=s*3,u=c+3,d=t+n*3,f=t+(n+1)*3;r[c]=o[d],r[c+1]=o[d+1],r[c+2]=o[d+2],r[u]=o[f],r[u+1]=o[f+1],r[u+2]=o[f+2];let g=n/l,_=(n+1)/l,v=1-g*.7,y=1-_*.7;i[c]=(p+g*.3)*v,i[c+1]=(m+g*.2)*v,i[c+2]=(h+g*.4)*v,i[u]=(p+_*.3)*y,i[u+1]=(m+_*.2)*y,i[u+2]=(h+_*.4)*y;let b=(1-g*.85)*(.3+this.high*.3),x=(1-_*.85)*(.3+this.high*.3);a[s]=this.clamp01(b),a[s+1]=this.clamp01(x)}}this.trailMesh.geometry.attributes.position.needsUpdate=!0,this.trailMesh.geometry.attributes.color.needsUpdate=!0,this.trailMesh.geometry.attributes.alpha.needsUpdate=!0,this.trailMaterial3D&&(this.trailMaterial3D.uniforms.bass.value=this.bass,this.trailMaterial3D.uniforms.mid.value=this.mid,this.trailMaterial3D.uniforms.high.value=this.high,this.trailMaterial3D.uniforms.kickDetected.value=this.kickDetected,this.trailMaterial3D.uniforms.snareDetected.value=this.snareDetected,this.trailMaterial3D.uniforms.hihatDetected.value=this.hihatDetected)}setupPostProcessing(){let e=this.canvas,t=new h(this.scene,this.camera);this.bloomPass=new y(new s(p(e).width,p(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer=new _(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),Object.assign(this.bloomPass.blendMaterial,this.getTransparentLightBlending(!0)),this.outputPass=new g,this.composer.addPass(this.outputPass)}getTransparentLightBlending(e=!1){return{blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,premultipliedAlpha:e}}setupGUI(){this.createGUIContainer(),this.gui=new b({title:`14.星尘河流`,container:this.guiContainer});let e=this.gui.addFolder(`粒子参数`);e.add(this.settings,`particleCount`,1e4,5e5,1e4).name(`粒子数量`).onFinishChange(e=>{if(!this.isRebuilding){this.isRebuilding=!0;try{this.createParticles(e)}finally{this.isRebuilding=!1}}}),e.add(this.settings,`particleSize`,.1,30,.1).name(`粒子大小`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.particleSize.value=e)}),e.add(this.settings,`particleBrightness`,.1,3,.05).name(`粒子亮度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.brightness.value=e)}),e.open();let t=this.gui.addFolder(`泛光效果`);t.add(this.settings,`bloomStrength`,0,3,.01).name(`泛光强度`).onChange(e=>{this.bloomPass&&(this.bloomPass.strength=e)}),t.add(this.settings,`bloomRadius`,0,2,.01).name(`泛光范围`).onChange(e=>{this.bloomPass&&(this.bloomPass.radius=e)}),t.add(this.settings,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>{this.bloomPass&&(this.bloomPass.threshold=e)}),t.add(this.settings,`bloomBeatResponse`,0,3,.05).name(`泛光节拍响应`),t.open();let n=this.gui.addFolder(`音频响应`),r=n.addFolder(`频段影响`);r.add(this.settings,`audioBassImpact`,0,2,.05).name(`低音影响`),r.add(this.settings,`audioMidImpact`,0,2,.05).name(`中频影响`),r.add(this.settings,`audioHighImpact`,0,2,.05).name(`高频影响`),r.add(this.settings,`kickImpact`,0,2,.05).name(`鼓点强度`),r.open();let i=n.addFolder(`形态与特征`);i.add(this.settings,`morphDrive`,0,2,.05).name(`形态驱动`),i.add(this.settings,`morphAmount`,.1,2,.05).name(`形态强度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.morphAmount.value=e)}),i.add(this.settings,`flowStrength`,0,1.5,.01).name(`流场强度`).onChange(e=>{this.particleMaterial&&(this.particleMaterial.uniforms.flowStrength.value=e)}),i.add(this.settings,`downbeatImpact`,0,2,.05).name(`强拍跳变`),i.open(),n.open();let a=this.gui.addFolder(`颜色`);a.add(this.settings,`hueVariation`,0,1,.05).name(`色相漂移强度`),a.add(this.settings,`saturationBoost`,0,3,.1).name(`低音提艳`),a.open();let o=this.gui.addFolder(`相机控制`);o.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(e=>{this.controls.autoRotate=e}),o.open(),this.gui.hide()}createGUIContainer(){this.guiContainer=C(`Animation10-gui-container`),w(`Animation10-gui-container`),document.body.appendChild(this.guiContainer)}setupSettingsButton(){this.settingsButton=x(`Animation10-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?0:Math.min(e-t,.1)}advanceResponseReference(e){if(!(e>0)||!Number.isFinite(e))return this._responseAccumulator=0,[];let t=1/60;this._responseAccumulator+=Math.min(e,.1);let n=[],r=0;for(;this._responseAccumulator+1e-10>=t&&r<6;)this._responseAccumulator=Math.max(0,this._responseAccumulator-t),r++,this.updateResponseStep(),n.push(this.morphValue);return n}updateResponseStep(){let e=e=>1-(1-e)**1;if(this.hasAudioData&&this._responseTargets){let t=e(.3);for(let e of[`bass`,`mid`,`high`,`motion`,`variation`,`energy`,`percussive`,`smoothness`])this[e]+=(this._responseTargets[e]-this[e])*t}let t=!this.hasAudioData;t&&(this.bass*=.95**1,this.mid*=.95**1,this.high*=.95**1,this.motion*=.95**1,this.variation*=.95**1,this.energy*=.95**1,this.percussive*=.95**1,this.smoothness*=.95**1,this.kickDetected=0,this.snareDetected=0,this.hihatDetected=0,this.downbeatDetected=0);let n=this.bass*this.settings.audioBassImpact,r=this.mid*this.settings.audioMidImpact,i=this.high*this.settings.audioHighImpact,a=this.settings.morphDrive,o=n+r+i,s=o>1e-4?n/o:1/3,c=o>1e-4?r/o:1/3,l=o>1e-4?i/o:1/3,u=this.clamp01(s*.2+c*.45+l*.75+(1-this.smoothness)*.15+this.percussive*.1),d=this.morphValue,f=0;if(!t){u<this.autoMin?this.autoMin=u:this.autoMin+=(u-this.autoMin)*e(.015),u>this.autoMax?this.autoMax=u:this.autoMax+=(u-this.autoMax)*e(.015);let t=Math.max(this.autoMax-this.autoMin,.125),n=this.clamp01((u-this.autoMin)/t);this.morphSlow+=(n-this.morphSlow)*e(.05),d=this.clamp01(this.morphSlow+(n-this.morphSlow)*(.3+this.variation*2)),f=Math.abs(n-this.prevFast)/1,this.prevFast=n}let p=this.morphValue*(1-a)+d*a,m=1+a*1.5+this.energy*6+f*30;this.morphValue+=(p-this.morphValue)*e(Math.min(m/60,1)),t||(this.kickDetected>.5&&(this.morphTransient=.05),this.downbeatDetected>.4&&(this.morphTransient=Math.max(this.morphTransient,.05*this.settings.downbeatImpact)));let h=!t&&(this.kickDetected>.5||this.downbeatDetected>.4),g=.88**1,_=h?this.morphTransient*.88*1:this.morphTransient*.88*(1-g)/.12;if(this.morphTransient*=h?.88:g,this.morphValue+=_,this.morphValue=this.clamp01(this.morphValue),this.bloomPass){let t=this.kickDetected*1.5*this.settings.bloomBeatResponse,r=n*1*this.settings.bloomBeatResponse,i=this.energy*.7*this.settings.bloomBeatResponse,a=this.isMobileDisplay?.65:1,o=this.settings.bloomStrength+(t+r+i)*a,s=Math.max(this.settings.bloomStrength*1.5,1);this.bloomPass.strength+=(Math.min(o,s)-this.bloomPass.strength)*e(.3)}}render(){if(!this.scene||!this.camera||!this.renderer||!this.controls||!this.composer)return;let e=this.getResponseDelta();if(document.hidden)return;let t=this.morphValue;this.elapsedTime+=e;let n=this.advanceResponseReference(e);this.hasAudioData;let r=this.bass*this.settings.audioBassImpact,i=this.mid*this.settings.audioMidImpact,a=this.high*this.settings.audioHighImpact,o=this.elapsedTime,s=(Math.sin(o*.5)*.5+(this.mid+this.high)*2)*this.settings.hueVariation;this.hue=(this.baseHue+s)%1,this.hue<0&&(this.hue+=1),this.particleMaterial&&(this.particleMaterial.uniforms.time.value=o,this.particleMaterial.uniforms.morph.value=this.morphValue,this.particleMaterial.uniforms.bass.value=r,this.particleMaterial.uniforms.mid.value=i,this.particleMaterial.uniforms.high.value=a,this.particleMaterial.uniforms.kickDetected.value=this.kickDetected,this.particleMaterial.uniforms.snareDetected.value=this.snareDetected,this.particleMaterial.uniforms.hihatDetected.value=this.hihatDetected,this.particleMaterial.uniforms.motion.value=this.motion,this.particleMaterial.uniforms.uHueShift.value=s,this.particleMaterial.uniforms.uColorIntensity.value=1+this.bass*this.settings.saturationBoost,this.particleMaterial.uniforms.uDownbeat.value=this.downbeatDetected,this.particleMaterial.uniforms.uVariation.value=this.variation,this.particleMaterial.uniforms.uTime.value=o),this.updateRibbonTrail(e,t,n),this.controls.update(e),this.composer.render()}getPointSizeScale(e){let{width:t,height:n}=p(this.canvas),r=Math.min(t,16/9*n)/1920;return c.clamp(r,e,1.5)*this.renderer.getPixelRatio()}onWindowResize(){let e=this.canvas,t=p(e).width,n=p(e).height;this.isMobileDisplay=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1024;let r=t/n;this.camera.aspect=r,this.camera.zoom=this.isMobileDisplay?c.clamp(1-(1-r)*.28,.85,1):1,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n),this.composer.setSize(t,n),this.particleMaterial.uniforms.pointSizeScale.value=this.getPointSizeScale(.5),this.trailMaterial3D.uniforms.pointSizeScale.value=this.getPointSizeScale(.75)}updateWithAudioData(e,t){let n=e?.audioFeature?.animation;if(!n||e.isPlaying===!1)this.hasAudioData=!1;else{this.hasAudioData=!0,this._responseTargets??={};for(let e of[`bass`,`mid`,`high`,`motion`,`variation`,`energy`,`percussive`,`smoothness`])this._responseTargets[e]=n[e]||0;this.kickDetected=Math.min((n.kick??0)*2*this.settings.kickImpact,2),this.snareDetected=n.snare??0,this.hihatDetected=n.hihat??0,this.downbeatDetected=n.downbeat??0}}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){let t=this.settings.cameraPosition;if(Object.assign(this.settings,e),e.cameraPosition){let n={x:e.cameraPosition.x??t.x,y:e.cameraPosition.y??t.y,z:e.cameraPosition.z??t.z};this.settings.cameraPosition=n,this.camera.position.set(n.x,n.y,n.z),this.controls.maxDistance=Math.max(25,this.camera.position.length())}e.bloomStrength!==void 0&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&(this.bloomPass.threshold=e.bloomThreshold),e.particleSize!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.particleSize.value=e.particleSize),e.particleBrightness!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.brightness.value=e.particleBrightness),e.particleCount!==void 0&&this.createParticles(e.particleCount),e.flowStrength!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.flowStrength.value=e.flowStrength),e.morphAmount!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.morphAmount.value=e.morphAmount),e.trailGlow!==void 0&&this.trailMaterial3D&&(this.trailMaterial3D.uniforms.trailGlow.value=e.trailGlow),e.autoRotate!==void 0&&(this.controls.autoRotate=e.autoRotate),e.color!==void 0&&this.particleMaterial&&(this.particleMaterial.uniforms.uColor.value.set(e.color),this.baseHue=this.hexToBaseHue(e.color))}resetGuiCamera(){if(!this.camera||!this.controls)return;let{autoRotate:e,enableDamping:t}=this.controls;this.controls.autoRotate=!1,this.controls.enableDamping=!1,this.controls.update();let n=this.defaultSettings.cameraPosition;this.settings.cameraPosition={...n},this.camera.position.set(n.x,n.y,n.z),this.controls.maxDistance=Math.max(25,this.camera.position.length()),this.controls.target.set(0,0,0),this.controls.update(),this.controls.enableDamping=t,this.controls.autoRotate=e}resetState(){this._lastResponseTime=null,this._responseAccumulator=0,this._responseTargets=null,this._trailAccumulator=0,this.trailMesh?.userData.history?.fill(0),this.trailMesh&&(this.trailMesh.geometry.attributes.position.array.fill(0),this.trailMesh.geometry.attributes.position.needsUpdate=!0),this.bass=0,this.mid=0,this.high=0,this.kickDetected=0,this.snareDetected=0,this.hihatDetected=0,this.downbeatDetected=0,this.motion=0,this.variation=0,this.energy=0,this.percussive=0,this.smoothness=0,this.hasAudioData=!1,this.morphValue=0,this.autoMin=.15,this.autoMax=.85,this.morphSlow=.5,this.prevFast=.5,this.morphTransient=0,this.hue=.13,this.baseHue=this.hexToBaseHue(this.settings.color),this.elapsedTime=0,this.bloomPass&&(this.bloomPass.strength=this.settings.bloomStrength)}dispose(){this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,this._responseAccumulator=0,this._trailAccumulator=0,S(this.settingsButton,this.guiContainer,this.gui),this.controls?.dispose(),this.outputPass?.dispose(),this.composer&&this.composer.dispose(),this.bloomPass&&this.bloomPass.dispose(),this.particleSystem&&this.scene.remove(this.particleSystem),this.particleGeometry&&this.particleGeometry.dispose(),this.particleMaterial&&this.particleMaterial.dispose(),this.trailMesh&&(this.scene.remove(this.trailMesh),this.trailMesh.geometry.dispose()),this.trailMaterial3D&&this.trailMaterial3D.dispose(),this.renderer&&this.renderer.dispose(),this.canvas&&(this.canvas.style.mixBlendMode=this.previousCanvasMixBlendMode),console.log(`✅ Animation10 资源已清理`)}clamp01(e){return Math.max(0,Math.min(1,e))}morphPoint(e,t,n,r){let i=Math.sqrt(e*e+t*t+n*n),a=Math.atan2(n,e),o=Math.acos(Math.max(-1,Math.min(1,t/(i+.001)))),s=i*(1+2*Math.abs(Math.cos(a*6*.5))),c=s*Math.sin(o)*Math.cos(a),l=s*Math.cos(o)*.8,u=s*Math.sin(o)*Math.sin(a),d=i*.6,f=i*2.5,p=d*Math.cos(f+a*2),m=i*.8*Math.sin(f*.8),h=d*Math.sin(f+a*2),g=i*(.2+1.8*Math.abs(Math.sin(a*5))),_=g*Math.sin(o)*Math.cos(a),v=g*Math.cos(o)*.5,y=g*Math.sin(o)*Math.sin(a),b=1+i*.1,x=o*2+1.57,S=(3+b*Math.cos(x))*Math.cos(a),C=b*Math.sin(x)*.7,w=(3+b*Math.cos(x))*Math.sin(a),T=i*(.8+.5*Math.abs(Math.sin(a*3+o*2))),E=T*Math.sin(o)*Math.cos(a),D=T*Math.cos(o)*(.4+.3*Math.abs(Math.sin(a*4))),O=T*Math.sin(o)*Math.sin(a),k=Math.max(0,Math.min(1,r*this.settings.morphAmount)),A=1/6,j=(e,t,n)=>e+(t-e)*n,M=e,N=t,P=n;if(k<A){let r=k/A;M=j(e,c,r),N=j(t,l,r),P=j(n,u,r)}else if(k<A*2){let e=(k-A)/A;M=j(c,p,e),N=j(l,m,e),P=j(u,h,e)}else if(k<A*3){let e=(k-A*2)/A;M=j(p,_,e),N=j(m,v,e),P=j(h,y,e)}else if(k<A*4){let e=(k-A*3)/A;M=j(_,S,e),N=j(v,C,e),P=j(y,w,e)}else if(k<A*5){let e=(k-A*4)/A;M=j(S,E,e),N=j(C,D,e),P=j(w,O,e)}else{let e=(k-A*5)/A;M=j(E,E,e),N=j(D,D,e),P=j(O,O,e)}return{x:M,y:N,z:P}}hexToBaseHue(e){let t=new r(e),n={h:0,s:0,l:0};return t.getHSL(n),n.h}hsv2rgb(e,t,n){e=(e%1+1)%1;let r=Math.floor(e*6),i=e*6-r,a=n*(1-t),o=n*(1-i*t),s=n*(1-(1-i)*t);switch(r%6){case 0:return{r:n,g:s,b:a};case 1:return{r:o,g:n,b:a};case 2:return{r:a,g:n,b:s};case 3:return{r:a,g:o,b:n};case 4:return{r:s,g:a,b:n};default:return{r:n,g:a,b:o}}}getAudioDataForUI(){return{bass:this.bass,mid:this.mid,high:this.high}}playAudio(){console.log(`音频播放由系统控制`)}pauseAudio(){console.log(`音频暂停由系统控制`)}};export{T as default};