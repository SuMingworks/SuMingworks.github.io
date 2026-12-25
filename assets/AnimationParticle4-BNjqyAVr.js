import{B as e,Lr as t,Ur as n,aa as r,ca as i,co as a,lo as o,lr as s,nn as c,sa as l,z as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as d,r as f}from"./VisualizationApp-CO92nW_H.js";import{n as p,t as m}from"./AnimationInputListeners-De6hKk6V.js";import{E as h,_ as g,g as _,v}from"./dist-DKq6-tu0.js";import{t as y}from"./AnimationCameraControls-DVq7QHF1.js";import{t as b}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as x,i as S,n as C,r as w,t as T}from"./GUIHelper-BEGkF_Fq.js";import{a as E,c as D}from"./PerceptualColor-Ddu7JU1C.js";var O=(e=!1)=>({blending:5,blendEquation:100,blendSrc:e?201:204,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:e?200:201,blendDstAlpha:e?201:205,premultipliedAlpha:e}),k=e=>Object.assign(e.blendMaterial,O(!0)),A={galaxyRadius:[220,430,1],armTightness:[.018,.072,.001],armWidth:[.16,.9,.01],coreDensity:[.12,.5,.01],diskThickness:[.35,2.2,.01],featherStrength:[0,2.2,.01],outerSpread:[.65,1.45,.01],stellarCount:[4e4,26e4,1e3],dustCount:[5e3,9e4,1e3],heroCount:[100,2500,50],stellarSize:[.4,5,.05],dustSize:[2,18,.1],dustOpacity:[0,.65,.01],heroSize:[1,10,.1],heroBrightness:[.3,2.5,.01],colorIntensity:[.35,1.8,.01],depthFade:[0,.004,1e-5],exposure:[.65,1.8,.01],bloomStrength:[0,2.5,.01],bloomRadius:[0,.7,.01],bloomThreshold:[0,1,.01],colorChangeIntensity:[0,1.5,.01],rotationSpeed:[0,.002,1e-5],shaderRotationSpeed:[0,.12,.001],flowStrength:[0,2.5,.01],armBreath:[0,2.5,.01],propagationStrength:[0,2.5,.01],sensitivity:[0,2.5,.01],smoothing:[.05,1,.01],bassFlow:[0,2.5,.01],midBreath:[0,2.5,.01],highSparkle:[0,2.5,.01],kickPulse:[0,2.5,.01],snareDust:[0,2.5,.01],downbeatBreath:[0,2.5,.01],motionIntensity:[0,2,.01],textureIntensity:[0,2,.01],variationIntensity:[0,2,.01],sparkleThreshold:[.5,.98,.01]},j=class{constructor(e,t={}){this.canvas=e,this.settings={stellarCount:19e4,dustCount:56e3,heroCount:1200,galaxyRadius:320,armTightness:.041,armWidth:.42,coreDensity:.28,diskThickness:1,featherStrength:1,outerSpread:1,rotationSpeed:34e-5,autoRotate:!0,shaderRotationSpeed:.018,stellarSize:3,dustSize:5,dustOpacity:.34,heroSize:5.7,heroBrightness:1.38,sensitivity:1,smoothing:.72,bassFlow:1,midBreath:.9,highSparkle:1.05,kickPulse:1,snareDust:.75,downbeatBreath:.9,motionIntensity:.85,textureIntensity:.55,variationIntensity:.55,flowStrength:1,armBreath:1,propagationStrength:1,depthFade:82e-5,colorIntensity:1.08,sparkleThreshold:.78,colorChangeIntensity:1.1,coreColor:`#f5f2ff`,armColor:`#586bff`,accentColor:`#a554ff`,deepColor:`#1f2e85`,exposure:1.18,bloomStrength:.15,bloomRadius:.1,bloomThreshold:.8},this.defaultSettings={...this.settings};for(let e of Object.keys(this.defaultSettings))Object.prototype.hasOwnProperty.call(t,e)&&(this.settings[e]=t[e]);this.normalizeSettings(),this.capacity={stellar:A.stellarCount[1],dust:A.dustCount[1],hero:A.heroCount[1]},this.baseStructure={galaxyRadius:320,armTightness:.041,armWidth:.42},this._rngState=1243072995,this.scene=null,this.camera=null,this.renderer=null,this.composer=null,this.bloomPass=null,this.controls=null,this.galaxyGroup=null,this.stellarPoints=null,this.dustPoints=null,this.heroPoints=null,this.stellarMaterial=null,this.dustMaterial=null,this.heroMaterial=null,this.hasAudioData=!1,this._colorHue=0,this.bass=0,this.mid=0,this.high=0,this.energyLevel=0,this.motionVal=0,this.brightnessVal=0,this.textureVal=0,this.smoothnessVal=.5,this.variationVal=0,this._kickEnvelope=0,this._snareEnvelope=0,this._hihatEnvelope=0,this._downbeatEnvelope=0,this._kickProgress=1,this._snareProgress=1,this._downbeatProgress=1,this._lastKickInput=0,this._lastSnareInput=0,this._lastDownbeatInput=!1,this._lastAudioTime=null,this._lastRenderTime=null,this._breathPhase=0,this._rotationDrive=0,this._lastKickTime=-1/0,this._lastSnareTime=-1/0,this.gui=null,this.guiContainer=null,this.guiScrollbarStyle=null,this.settingsButton=null,this.guiVisible=!1,this._guiPreferencesLoading=!1,this._pendingUniformSync=!1,this._guiSettingsBeforeLoad=null,this.mouseControls={isMouseDown:!1,autoRotate:this.settings.autoRotate},this._autoRotateTimer=null,this._mouseHandlers=null,this.init()}init(){try{return this.setupThreeJS(),this.setupPostProcessing(),this.setupMouseControls(),this._onClockVisibilityChange=()=>{this._lastAudioTime=void 0,this._lastRenderTime=void 0},typeof document<`u`&&document.addEventListener(`visibilitychange`,this._onClockVisibilityChange),this.createGUI(),console.log(`✅ Animation4  初始化成功 - Spectral Living Galaxy`),!0}catch(e){throw this.dispose(),e}}setupThreeJS(){let e=this.canvas;this.scene=new l,this.camera=new t(58,f(e).width/f(e).height,.1,2200),this.renderer=new h({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.renderer.setSize(f(e).width,f(e).height,!1),this.renderer.setPixelRatio(d(this.renderer.domElement,()=>Math.min(2,window.devicePixelRatio))),this.renderer.outputColorSpace=r,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=this.settings.exposure,this.renderer.setClearColor(0,0),this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new y(this.camera,this.renderer.domElement),this.controls.rotateSpeed=1,this.controls.zoomSpeed=.75,this.controls.panSpeed=.6,this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.controls.minDistance=0,this.controls.maxDistance=1/0,this.resetCamera(),this.setupGalaxyLayers()}setupPostProcessing(){let e=this.canvas;this.composer=new v(this.renderer),this.composer.addPass(new g(this.scene,this.camera)),this.bloomPass=new b(new a(f(e).width,f(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer.addPass(this.bloomPass),k(this.bloomPass),this.composer.addPass(new _),this.composer.renderToScreen=!0}resetDeterministicRandom(e=1243072995){this._rngState=e>>>0}rand(){let e=this._rngState>>>0;return e^=e<<13,e^=e>>>17,e^=e<<5,this._rngState=e>>>0,(this._rngState>>>0)/4294967296}randomGaussian(){let e=Math.max(1e-6,this.rand()),t=Math.max(1e-6,this.rand());return s.clamp(Math.sqrt(-2*Math.log(e))*Math.cos(Math.PI*2*t),-2.6,2.6)}generateStellarGalaxy(e){let t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),c=new Float32Array(e),l=this.baseStructure.galaxyRadius,u=this.baseStructure.armTightness,d=this.baseStructure.armWidth;this.resetDeterministicRandom(1369948382);for(let f=0;f<e;f++){let e=this.rand(),p,m,h,g,_=0,v=0;if(e<.28){let e=this.rand()**1.75;p=9+e*96;let t=f%2*Math.PI;_=this.randomGaussian()*(.42-e*.12),m=t+p*u*.72+_,h=this.randomGaussian()*s.lerp(27,7,e)*.34,g=0}else if(e<.93){p=45+this.rand()**.82*(l-45);let e=p/l,t=f%2*Math.PI,n=s.lerp(.48,1.02,e),r=this.rand();r>.56&&r<=.79?v=.16+e*.16:r>.79&&(v=-.14-e*.13);let i=Math.abs(v)>.001?.36:.52;_=this.randomGaussian()*n*i,m=t+p*u+v+_*d,p+=this.randomGaussian()*s.lerp(2.2,10.5,e),h=this.randomGaussian()*s.lerp(7.5,19,e)*.32,g=1}else p=110+Math.sqrt(this.rand())*(l*1.06-110),m=this.rand()*Math.PI*2,h=this.randomGaussian()*s.lerp(8,31,p/l)*.36,g=2;let y=g===0?.86:1,b=Math.cos(m)*p,x=Math.sin(m)*p*y;t[f*3]=b,t[f*3+1]=h,t[f*3+2]=x,n[f]=Math.sqrt(b*b+x*x),r[f]=this.rand(),i[f]=g,a[f]=.55+this.rand()**3*1.9,o[f]=_,c[f]=v}return{positions:t,radius:n,seed:r,layer:i,sizeJitter:a,armOffset:o,featherOffset:c}}generateDustGalaxy(e){let t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),c=new Float32Array(e),l=this.baseStructure.galaxyRadius,u=this.baseStructure.armTightness,d=this.baseStructure.armWidth;this.resetDeterministicRandom(2446717754);for(let f=0;f<e;f++){let e=24+this.rand()**.9*(l-10),p=e/l,m=f%2*Math.PI,h=s.lerp(.82,1.62,p),g=this.rand(),_=0;g>.58&&g<=.8?_=.18+p*.14:g>.8&&(_=-.16-p*.12);let v=Math.abs(_)>.001?.5:.72,y=this.randomGaussian()*h*v,b=m+e*u+_+y*d+Math.sin(e*.045+f*.017)*.055;e+=this.randomGaussian()*s.lerp(5,16,p);let x=Math.cos(b)*e,S=Math.sin(b)*e,C=this.randomGaussian()*s.lerp(8,26,p)*.42+Math.sin(b*2+e*.025)*2.2;t[f*3]=x,t[f*3+1]=C,t[f*3+2]=S,n[f]=Math.sqrt(x*x+S*S),r[f]=this.rand(),i[f]=s.lerp(.25,1,this.rand()**.8),a[f]=.55+this.rand()*1.55,o[f]=y,c[f]=_}return{positions:t,radius:n,seed:r,alpha:i,sizeJitter:a,armOffset:o,featherOffset:c}}generateHeroStars(e){let t=new Float32Array(e*3),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),c=this.baseStructure.galaxyRadius,l=this.baseStructure.armTightness,u=this.baseStructure.armWidth;this.resetDeterministicRandom(797689697);for(let d=0;d<e;d++){let e=18+this.rand()**.78*(c*.98),f=e/c,p=d%2*Math.PI,m=this.randomGaussian()*s.lerp(.45,1.05,f),h=this.rand()>.82?(this.rand()>.5?1:-1)*(.1+f*.12):0,g=p+e*l+h+m*u;e+=this.randomGaussian()*4.5;let _=Math.cos(g)*e,v=Math.sin(g)*e,y=this.randomGaussian()*s.lerp(3.5,13,f)*.35;t[d*3]=_,t[d*3+1]=y,t[d*3+2]=v,n[d]=Math.sqrt(_*_+v*v),r[d]=this.rand(),i[d]=.8+this.rand()**1.7*2.4,a[d]=m,o[d]=h}return{positions:t,radius:n,seed:r,sizeJitter:i,armOffset:a,featherOffset:o}}createGeometry(t){let n=new e;n.setAttribute(`position`,new u(t.positions,3));let r=(e,t)=>{t&&n.setAttribute(e,new u(t,1))};return r(`aRadius`,t.radius),r(`aSeed`,t.seed),r(`aLayer`,t.layer),r(`aAlpha`,t.alpha),r(`aSizeJitter`,t.sizeJitter),r(`aArmOffset`,t.armOffset),r(`aFeatherOffset`,t.featherOffset),n}setupGalaxyLayers(){this.disposeGalaxyLayers(),this.galaxyGroup=new c,this.scene.add(this.galaxyGroup),this.stellarMaterial=this.createStellarMaterial(),this.dustMaterial=this.createDustMaterial(),this.heroMaterial=this.createHeroMaterial(),this.stellarPoints=new n(this.createGeometry(this.generateStellarGalaxy(this.capacity.stellar)),this.stellarMaterial),this.dustPoints=new n(this.createGeometry(this.generateDustGalaxy(this.capacity.dust)),this.dustMaterial),this.heroPoints=new n(this.createGeometry(this.generateHeroStars(this.capacity.hero)),this.heroMaterial),this.stellarPoints.frustumCulled=!1,this.dustPoints.frustumCulled=!1,this.heroPoints.frustumCulled=!1,this.dustPoints.renderOrder=0,this.stellarPoints.renderOrder=1,this.heroPoints.renderOrder=2,this.galaxyGroup.add(this.dustPoints,this.stellarPoints,this.heroPoints),this.syncAllUniforms()}disposeGalaxyLayers(){let e=new Set([this.stellarMaterial,this.dustMaterial,this.heroMaterial]);for(let t of[this.stellarPoints,this.dustPoints,this.heroPoints])t&&(t.parent?.remove(t),t.geometry?.dispose(),e.add(t.material));for(let t of e)t?.dispose();this.stellarPoints=null,this.dustPoints=null,this.heroPoints=null,this.stellarMaterial=null,this.dustMaterial=null,this.heroMaterial=null,this.galaxyGroup&&=(this.galaxyGroup.parent&&this.galaxyGroup.parent.remove(this.galaxyGroup),this.galaxyGroup.clear(),null)}createCommonUniforms(){let e=this.getPerceptualPaletteUniforms();return{uDisplayLightGain:{value:1},uTime:{value:0},uRotationPhase:{value:0},uBreathPhase:{value:0},uExpansion:{value:0},uGalaxyRadius:{value:this.settings.galaxyRadius},uBaseGalaxyRadius:{value:this.baseStructure.galaxyRadius},uArmTightness:{value:this.settings.armTightness},uBaseArmTightness:{value:this.baseStructure.armTightness},uArmWidth:{value:this.settings.armWidth},uBaseArmWidth:{value:this.baseStructure.armWidth},uCoreDensity:{value:this.settings.coreDensity},uDiskThickness:{value:this.settings.diskThickness},uFeatherStrength:{value:this.settings.featherStrength},uOuterSpread:{value:this.settings.outerSpread},uBass:{value:0},uMid:{value:0},uHigh:{value:0},uEnergy:{value:0},uTextureFeat:{value:0},uSmoothnessFeat:{value:.5},uVariationFeat:{value:0},uKick:{value:0},uSnare:{value:0},uHihat:{value:0},uDownbeat:{value:0},uKickProgress:{value:1},uSnareProgress:{value:1},uDownbeatProgress:{value:1},uBassFlow:{value:this.settings.bassFlow},uMidBreath:{value:this.settings.midBreath},uHighSparkle:{value:this.settings.highSparkle},uKickPulse:{value:this.settings.kickPulse},uSnareDust:{value:this.settings.snareDust},uDownbeatBreath:{value:this.settings.downbeatBreath},uFlowStrength:{value:this.settings.flowStrength},uArmBreath:{value:this.settings.armBreath},uPropagationStrength:{value:this.settings.propagationStrength},uColorIntensity:{value:this.settings.colorIntensity},uDepthFade:{value:this.settings.depthFade},uAudioHueShift:{value:0},uCoreColor:{value:e.core},uArmColor:{value:e.arm},uAccentColor:{value:e.accent},uDeepColor:{value:e.deep}}}getPerceptualPaletteUniforms(){let e=e=>{let t=D(E(e),{maxValue:1});return new o(t[0],t[1],t[2])};return{core:e(this.settings.coreColor),arm:e(this.settings.armColor),accent:e(this.settings.accentColor),deep:e(this.settings.deepColor)}}createStellarMaterial(){let e=this.createCommonUniforms();return e.uSize={value:this.settings.stellarSize},e.uSparkleThreshold={value:this.settings.sparkleThreshold},new i({transparent:!0,depthWrite:!1,...O(),uniforms:e,vertexShader:this.getStellarVertexShader(),fragmentShader:this.getStellarFragmentShader()})}getStellarVertexShader(){return`
      uniform float uTime;
      uniform float uGalaxyRadius;
      uniform float uBaseGalaxyRadius;
      uniform float uArmTightness;
      uniform float uBaseArmTightness;
      uniform float uArmWidth;
      uniform float uBaseArmWidth;
      uniform float uCoreDensity;
      uniform float uDiskThickness;
      uniform float uFeatherStrength;
      uniform float uOuterSpread;
      uniform float uSize;
      uniform float uSparkleThreshold;
      uniform float uRotationPhase;
      uniform float uBreathPhase;
      uniform float uExpansion;

      uniform float uBass;
      uniform float uMid;
      uniform float uHigh;
      uniform float uEnergy;
      uniform float uVariationFeat;

      uniform float uKick;
      uniform float uHihat;
      uniform float uDownbeat;
      uniform float uKickProgress;
      uniform float uDownbeatProgress;

      uniform float uBassFlow;
      uniform float uMidBreath;
      uniform float uHighSparkle;
      uniform float uKickPulse;
      uniform float uDownbeatBreath;
      uniform float uFlowStrength;
      uniform float uArmBreath;
      uniform float uPropagationStrength;

      attribute float aRadius;
      attribute float aSeed;
      attribute float aLayer;
      attribute float aSizeJitter;
      attribute float aArmOffset;
      attribute float aFeatherOffset;

      varying float vRadiusNorm;
      varying float vSeed;
      varying float vLayer;
      varying float vEnergy;
      varying float vSparkle;
      varying float vDepth;
      varying float vPulse;

      mat2 rot(float a) {
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 pos = position;

        float structureScale = uGalaxyRadius / max(1.0, uBaseGalaxyRadius);
        pos.xz *= structureScale;
        pos.y *= uDiskThickness;

        float shapeAngle =
          aRadius * (uArmTightness - uBaseArmTightness) +
          aArmOffset * (uArmWidth - uBaseArmWidth) +
          aFeatherOffset * (uFeatherStrength - 1.0);
        if (aLayer < 1.5) pos.xz = rot(shapeAngle) * pos.xz;

        if (aLayer < 0.5) {
          float coreFocus = clamp((uCoreDensity - 0.12) / 0.38, 0.0, 1.0);
          pos.xz *= mix(1.30, 0.68, coreFocus);
          pos.y *= mix(1.08, 0.78, coreFocus);
        } else if (aLayer > 1.5) {
          pos.xz *= uOuterSpread;
          pos.y *= mix(0.8, 1.25, clamp(uOuterSpread - 0.65, 0.0, 1.0));
        }

        pos.xz *= 1.0 + uExpansion;
        float rNorm = clamp(length(pos.xz) / max(1.0, uGalaxyRadius), 0.0, 1.15);

        float differential =
          mix(1.15, 0.45, clamp(rNorm, 0.0, 1.0));

        float flowAngle = uRotationPhase * differential;

        // Variation 让每颗星的角速度产生轻微、连续的差异，避免整体同步旋转。
        flowAngle +=
          sin(uTime * (0.38 + aSeed * 0.34) + aSeed * 19.0) *
          uVariationFeat *
          0.045;

        pos.xz = rot(flowAngle) * pos.xz;

        vec2 radialDir =
          length(pos.xz) > 0.001
            ? normalize(pos.xz)
            : vec2(1.0, 0.0);

        vec2 tangentDir =
          vec2(-radialDir.y, radialDir.x);

        float breathPhase =
          uBreathPhase -
          rNorm * 9.0 +
          aSeed * 6.28318;

        float armMask = 1.0 - step(1.5, aLayer);

        float breathAmp =
          uMid *
          uMidBreath *
          uArmBreath *
          mix(0.7, 2.8, rNorm) *
          armMask;

        pos.xz +=
          radialDir *
          sin(breathPhase) *
          breathAmp;

        float stream =
          sin(
            uTime * 0.32 -
            rNorm * 7.0 +
            aSeed * 4.0
          ) *
          0.5 +
          0.5;

        pos.xz +=
          tangentDir *
          stream *
          uBass *
          uBassFlow *
          uFlowStrength *
          mix(0.25, 1.7, rNorm);

        float kickWave =
          exp(
            -pow(
              (rNorm - uKickProgress) / 0.07,
              2.0
            )
          ) *
          uKick *
          uKickPulse *
          uPropagationStrength;

        pos.xz +=
          radialDir *
          kickWave *
          mix(1.8, 7.5, rNorm);

        float downbeatWave =
          exp(
            -pow(
              (rNorm - uDownbeatProgress) / 0.18,
              2.0
            )
          ) *
          uDownbeat *
          uDownbeatBreath *
          uPropagationStrength;

        pos.xz +=
          radialDir *
          downbeatWave *
          4.2;

        pos.y +=
          downbeatWave *
          (aSeed - 0.5) *
          2.8;

        float sparkleSeed =
          smoothstep(uSparkleThreshold, min(0.999, uSparkleThreshold + 0.2), aSeed);

        float twinkle =
          0.5 +
          0.5 *
          sin(
            uTime * (3.5 + aSeed * 4.0) +
            aSeed * 24.0
          );

        float sparkle =
          sparkleSeed *
          (uHigh * uHighSparkle + uHihat * 0.55 + 0.12) *
          twinkle;

        vec4 mvPos =
          modelViewMatrix * vec4(pos, 1.0);

        float perspective =
          300.0 / max(1.0, -mvPos.z);

        float layerScale =
          aLayer < 0.5
            ? 1.05
            : aLayer < 1.5
              ? 1.0
              : 0.72;

        gl_PointSize =
          uSize *
          aSizeJitter *
          layerScale *
          (1.0 +
            sparkle * 0.85 +
            kickWave * 0.18) *
          perspective;

        gl_Position =
          projectionMatrix * mvPos;

        vRadiusNorm = rNorm;
        vSeed = aSeed;
        vLayer = aLayer;
        vEnergy =
          clamp(
            (
              uEnergy * 0.65 +
              uBass * 0.2 +
              uMid * 0.15
            ),
            0.0,
            1.7
          );
        vSparkle = sparkle;
        vDepth = -mvPos.z;
        vPulse =
          kickWave +
          downbeatWave * 0.65;
      }
    `}getAudioGradeShader(){return`
      vec3 audioGrade(vec3 rgb, float weight) {
        float hi = max(rgb.r, max(rgb.g, rgb.b));
        float lo = min(rgb.r, min(rgb.g, rgb.b));
        float chroma = hi - lo;
        if (chroma < 0.00001) return rgb;

        float lightness = (hi + lo) * 0.5;
        float hue;
        if (hi == rgb.r) hue = (rgb.g - rgb.b) / chroma;
        else if (hi == rgb.g) hue = 2.0 + (rgb.b - rgb.r) / chroma;
        else hue = 4.0 + (rgb.r - rgb.g) / chroma;

        float range = 1.0 - abs(2.0 * lightness - 1.0);
        float saturation = min(1.0, chroma / range);
        hue = hue / 6.0 + uAudioHueShift * weight;
        vec3 channels = clamp(abs(fract(hue + vec3(0.0, 0.666667, 0.333333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
        return vec3(lightness) + (channels - 0.5) * saturation * range;
      }
    `}getStellarFragmentShader(){return`
      uniform float uDisplayLightGain;
      uniform float uColorIntensity;
      uniform float uDepthFade;
      uniform float uSparkleThreshold;
      uniform float uAudioHueShift;
      ${this.getAudioGradeShader()}
      uniform vec3 uCoreColor;
      uniform vec3 uArmColor;
      uniform vec3 uAccentColor;
      uniform vec3 uDeepColor;

      varying float vRadiusNorm;
      varying float vSeed;
      varying float vLayer;
      varying float vEnergy;
      varying float vSparkle;
      varying float vDepth;
      varying float vPulse;

      vec3 electricIndigo(float r) {
        vec3 core = uCoreColor;
        vec3 indigo = uArmColor;
        vec3 violet = uAccentColor;
        vec3 deep = uDeepColor;
        if (r < 0.22) return mix(core, indigo, smoothstep(0.0, 0.22, r));
        if (r < 0.68) return mix(indigo, violet, smoothstep(0.22, 0.68, r));
        return mix(violet, deep, smoothstep(0.68, 1.12, r));
      }

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d2 = dot(uv, uv);
        if (d2 > 0.25) discard;

        float pointCore = exp(-22.0 * d2);
        float pointHalo = exp(-10.0 * d2) * mix(0.45, 1.0, smoothstep(0.0, 0.24, vRadiusNorm));
        vec3 col = audioGrade(electricIndigo(vRadiusNorm), 1.0);
        float pulse = clamp(vPulse, 0.0, 1.0);

        float coreWeight = 1.0 - smoothstep(0.06, 0.45, vRadiusNorm);
        float armWeight = 1.0 - step(1.5, vLayer);
        float baseBrightness = 0.52 + coreWeight * 0.32 + armWeight * 0.30 + vEnergy * 0.40 + pulse * 0.58;
        float heroLike = smoothstep(uSparkleThreshold, 1.0, vSeed);
        float sparkleBoost = vSparkle * mix(0.35, 1.15, heroLike);
        float depth = clamp(1.0 - vDepth * uDepthFade, 0.30, 1.0);
        float nucleus = 1.0 - smoothstep(0.025, 0.085, vRadiusNorm);
        float innerArmRecovery = smoothstep(0.08, 0.30, vRadiusNorm);
        float coreHighlightGain = mix(0.29, 1.0, innerArmRecovery) + nucleus * 0.31;
        float luminance = (baseBrightness + sparkleBoost) * depth;

        vec3 finalCol = col * uColorIntensity * (pointCore * 1.12 + pointHalo * 0.24) * luminance * coreHighlightGain;
        float innerCoverage = mix(0.64, 1.0, innerArmRecovery) + nucleus * 0.16;
        float alpha = (pointCore * 0.94 + pointHalo * 0.17) *
          clamp(0.50 + luminance * 0.50, 0.0, 1.0) * innerCoverage;
        gl_FragColor = vec4(finalCol * uDisplayLightGain, alpha);
      }
    `}createDustMaterial(){let e=this.createCommonUniforms();return e.uSize={value:this.settings.dustSize},e.uOpacity={value:this.settings.dustOpacity},new i({transparent:!0,depthWrite:!1,...O(),uniforms:e,vertexShader:this.getDustVertexShader(),fragmentShader:this.getDustFragmentShader()})}getDustVertexShader(){return`
      uniform float uTime;
      uniform float uGalaxyRadius;
      uniform float uBaseGalaxyRadius;
      uniform float uArmTightness;
      uniform float uBaseArmTightness;
      uniform float uArmWidth;
      uniform float uBaseArmWidth;
      uniform float uDiskThickness;
      uniform float uFeatherStrength;
      uniform float uSize;
      uniform float uRotationPhase;
      uniform float uBreathPhase;
      uniform float uExpansion;

      uniform float uMid;
      uniform float uEnergy;
      uniform float uTextureFeat;
      uniform float uSmoothnessFeat;

      uniform float uKick;
      uniform float uSnare;
      uniform float uDownbeat;
      uniform float uKickProgress;
      uniform float uSnareProgress;
      uniform float uDownbeatProgress;

      uniform float uMidBreath;
      uniform float uKickPulse;
      uniform float uSnareDust;
      uniform float uDownbeatBreath;
      uniform float uArmBreath;
      uniform float uPropagationStrength;

      attribute float aRadius;
      attribute float aSeed;
      attribute float aAlpha;
      attribute float aSizeJitter;
      attribute float aArmOffset;
      attribute float aFeatherOffset;

      varying float vRadiusNorm;
      varying float vAlpha;
      varying float vEnergy;
      varying float vDepth;
      varying float vPulse;
      varying float vTexture;

      mat2 rot(float a) {
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 pos = position;
        float structureScale = uGalaxyRadius / max(1.0, uBaseGalaxyRadius);
        pos.xz *= structureScale;
        pos.y *= uDiskThickness;
        float shapeAngle =
          aRadius * (uArmTightness - uBaseArmTightness) +
          aArmOffset * (uArmWidth - uBaseArmWidth) +
          aFeatherOffset * (uFeatherStrength - 1.0);
        pos.xz = rot(shapeAngle) * pos.xz;
        pos.xz *= 1.0 + uExpansion;
        float rNorm = clamp(length(pos.xz) / max(1.0, uGalaxyRadius), 0.0, 1.15);

        float differential =
          mix(
            1.05,
            0.42,
            clamp(
              rNorm,
              0.0,
              1.0
            )
          );

        float flowAngle = uRotationPhase * differential;

        pos.xz =
          rot(flowAngle) *
          pos.xz;

        vec2 radialDir =
          length(pos.xz) > 0.001
            ? normalize(pos.xz)
            : vec2(1.0, 0.0);

        vec2 tangentDir =
          vec2(
            -radialDir.y,
            radialDir.x
          );

        float turbulence =
          sin(
            pos.x * 0.025 +
            uTime * 0.38 +
            aSeed * 7.0
          ) *
          cos(
            pos.z * 0.021 -
            uTime * 0.29 +
            aSeed * 5.0
          );

        turbulence *=
          mix(
            1.0,
            0.42,
            clamp(
              uSmoothnessFeat,
              0.0,
              1.0
            )
          );

        float textureAmp =
          (
            0.25 +
            uTextureFeat * 0.75
          ) *
          mix(
            0.8,
            2.8,
            rNorm
          );

        pos.xz +=
          tangentDir *
          turbulence *
          textureAmp;

        float breath =
          sin(
            uBreathPhase * 0.81 -
            rNorm * 8.0 +
            aSeed * 3.0
          ) *
          uMid *
          uMidBreath *
          uArmBreath;

        pos.xz +=
          radialDir *
          breath *
          mix(
            0.9,
            3.5,
            rNorm
          );

        pos.y +=
          breath *
          (aSeed - 0.5) *
          2.2;

        float kickWave =
          exp(
            -pow(
              (
                rNorm -
                uKickProgress
              ) /
                0.085,
              2.0
            )
          ) *
          uKick *
          uKickPulse *
          uPropagationStrength;

        float snareWave =
          exp(
            -pow(
              (
                rNorm -
                uSnareProgress
              ) /
                0.12,
              2.0
            )
          ) *
          uSnare *
          uSnareDust *
          uPropagationStrength;

        float downbeatWave =
          exp(
            -pow(
              (
                rNorm -
                uDownbeatProgress
              ) /
                0.20,
              2.0
            )
          ) *
          uDownbeat *
          uDownbeatBreath *
          uPropagationStrength;

        pos.xz +=
          radialDir *
          (
            kickWave * 5.5 +
            downbeatWave * 3.7
          );

        pos.y +=
          (aSeed - 0.5) *
          (
            snareWave * 8.0 +
            downbeatWave * 3.0
          );

        vec4 mvPos =
          modelViewMatrix *
          vec4(pos, 1.0);

        float perspective =
          300.0 /
          max(1.0, -mvPos.z);

        gl_PointSize =
          uSize *
          aSizeJitter *
          (
            1.0 +
            snareWave * 0.28 +
            uTextureFeat * 0.12
          ) *
          perspective;

        gl_Position =
          projectionMatrix *
          mvPos;

        vRadiusNorm = rNorm;
        vAlpha = aAlpha;
        vEnergy =
          clamp(
            uEnergy * 0.75 +
            uMid * 0.25,
            0.0,
            1.5
          );
        vDepth = -mvPos.z;
        vPulse =
          kickWave * 0.7 +
          snareWave +
          downbeatWave * 0.55;
        vTexture = uTextureFeat;
      }
    `}getDustFragmentShader(){return`
      uniform float uDisplayLightGain;
      uniform float uOpacity;
      uniform float uColorIntensity;
      uniform float uDepthFade;
      uniform float uAudioHueShift;
      ${this.getAudioGradeShader()}
      uniform vec3 uArmColor;
      uniform vec3 uAccentColor;

      varying float vRadiusNorm;
      varying float vAlpha;
      varying float vEnergy;
      varying float vDepth;
      varying float vPulse;
      varying float vTexture;

      vec3 electricDust(float r) {
        return mix(uArmColor, uAccentColor, smoothstep(0.18, 0.88, r));
      }
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d2 = dot(uv, uv);
        if (d2 > 0.25) discard;

        float softCore = exp(-8.2 * d2);
        float softHalo = exp(-3.4 * d2);
        vec3 col = audioGrade(electricDust(vRadiusNorm), 0.72);
        float pulse = clamp(vPulse, 0.0, 1.0);

        float depth = clamp(1.0 - vDepth * uDepthFade, 0.22, 1.0);
        float brightness = 0.54 + vEnergy * 0.26 + pulse * 0.38 + vTexture * 0.10;
        vec3 finalCol = col * uColorIntensity * (softCore * 0.72 + softHalo * 0.30) * brightness * depth * mix(0.36, 1.0, smoothstep(0.04, 0.32, vRadiusNorm));
        float alpha = uOpacity * vAlpha * (softCore * 0.55 + softHalo * 0.30) * clamp(0.72 + vEnergy * 0.20 + pulse * 0.18, 0.0, 1.15);
        gl_FragColor = vec4(finalCol * uDisplayLightGain, alpha);
      }
    `}createHeroMaterial(){let e=this.createCommonUniforms();return e.uSize={value:this.settings.heroSize},e.uHeroBrightness={value:this.settings.heroBrightness},new i({transparent:!0,depthWrite:!1,...O(),uniforms:e,vertexShader:this.getHeroVertexShader(),fragmentShader:this.getHeroFragmentShader()})}getHeroVertexShader(){return`
      uniform float uTime;
      uniform float uGalaxyRadius;
      uniform float uBaseGalaxyRadius;
      uniform float uArmTightness;
      uniform float uBaseArmTightness;
      uniform float uArmWidth;
      uniform float uBaseArmWidth;
      uniform float uDiskThickness;
      uniform float uFeatherStrength;
      uniform float uSize;
      uniform float uRotationPhase;
      uniform float uExpansion;

      uniform float uHigh;
      uniform float uEnergy;

      uniform float uKick;
      uniform float uDownbeat;
      uniform float uKickProgress;
      uniform float uDownbeatProgress;

      uniform float uHighSparkle;
      uniform float uKickPulse;
      uniform float uDownbeatBreath;
      uniform float uPropagationStrength;

      attribute float aRadius;
      attribute float aSeed;
      attribute float aSizeJitter;
      attribute float aArmOffset;
      attribute float aFeatherOffset;

      varying float vSeed;
      varying float vRadiusNorm;
      varying float vTwinkle;
      varying float vPulse;
      varying float vDepth;

      mat2 rot(float a) {
        float c = cos(a);
        float s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        vec3 pos = position;
        float structureScale = uGalaxyRadius / max(1.0, uBaseGalaxyRadius);
        pos.xz *= structureScale;
        pos.y *= uDiskThickness;
        float shapeAngle =
          aRadius * (uArmTightness - uBaseArmTightness) +
          aArmOffset * (uArmWidth - uBaseArmWidth) +
          aFeatherOffset * (uFeatherStrength - 1.0);
        pos.xz = rot(shapeAngle) * pos.xz;
        pos.xz *= 1.0 + uExpansion;
        float rNorm = clamp(length(pos.xz) / max(1.0, uGalaxyRadius), 0.0, 1.15);

        float flow =
          uRotationPhase *
          mix(
            1.15,
            0.5,
            clamp(
              rNorm,
              0.0,
              1.0
            )
          );

        pos.xz =
          rot(flow) *
          pos.xz;

        vec2 radialDir =
          length(pos.xz) >
          0.001
            ? normalize(pos.xz)
            : vec2(
                1.0,
                0.0
              );

        float kickWave =
          exp(
            -pow(
              (
                rNorm -
                uKickProgress
              ) /
                0.065,
              2.0
            )
          ) *
          uKick *
          uKickPulse *
          uPropagationStrength;

        float downbeatWave =
          exp(
            -pow(
              (
                rNorm -
                uDownbeatProgress
              ) /
                0.17,
              2.0
            )
          ) *
          uDownbeat *
          uDownbeatBreath *
          uPropagationStrength;

        pos.xz +=
          radialDir *
          (
            kickWave * 6.5 +
            downbeatWave * 3.7
          );

        float twinkle =
          0.5 +
          0.5 *
          sin(
            uTime *
              (
                2.5 +
                aSeed * 6.0
              ) +
            aSeed * 28.0
          );

        float sparkle =
          twinkle *
          (
            0.28 +
            uHigh *
              uHighSparkle *
              1.15 +
            uEnergy * 0.18
          );

        vec4 mvPos =
          modelViewMatrix *
          vec4(
            pos,
            1.0
          );

        float perspective =
          300.0 /
          max(
            1.0,
            -mvPos.z
          );

        gl_PointSize =
          uSize *
          aSizeJitter *
          (
            0.72 +
            sparkle * 0.86 +
            kickWave * 0.28
          ) *
          perspective;

        gl_Position =
          projectionMatrix *
          mvPos;

          rNorm;
        vRadiusNorm = rNorm;
        vSeed =
          aSeed;
        vTwinkle =
          sparkle;
        vPulse =
          kickWave +
          downbeatWave * 0.6;
        vDepth =
          -mvPos.z;
      }
    `}getHeroFragmentShader(){return`
      uniform float uDisplayLightGain;
      uniform float uHeroBrightness;
      uniform float uColorIntensity;
      uniform float uDepthFade;
      uniform float uAudioHueShift;
      ${this.getAudioGradeShader()}
      uniform vec3 uCoreColor;
      uniform vec3 uArmColor;
      uniform vec3 uAccentColor;

      varying float vSeed;
      varying float vRadiusNorm;
      varying float vTwinkle;
      varying float vPulse;
      varying float vDepth;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-34.0 * d * d);
        float halo = exp(-13.0 * d * d);
        float rayX = exp(-95.0 * abs(uv.x)) * exp(-6.0 * abs(uv.y));
        float rayY = exp(-95.0 * abs(uv.y)) * exp(-6.0 * abs(uv.x));
        float rayMask = step(0.82, fract(vSeed * 5.17));
        float rays = (rayX + rayY) * rayMask;

        vec3 col = audioGrade(mix(uCoreColor, mix(uArmColor, uAccentColor, fract(vSeed * 3.7)), 0.32), 0.48);
        float pulse = clamp(vPulse, 0.0, 1.0);

        float depth = clamp(1.0 - vDepth * uDepthFade, 0.32, 1.0);
        float luminosity = uHeroBrightness * uColorIntensity * depth * (0.76 + vTwinkle * 0.62 + pulse * 0.46);
        vec3 finalCol = col * (core * 1.35 + halo * 0.18 + rays * 0.16) * luminosity * mix(0.42, 1.0, smoothstep(0.04, 0.30, vRadiusNorm));
        float alpha = clamp(core * 0.98 + halo * 0.13 + rays * 0.10, 0.0, 1.0);
        gl_FragColor = vec4(finalCol * uDisplayLightGain, alpha);
      }
    `}updateEnvelope(e,t,n,r,i){let a=t>e?r:i;return e+(t-e)*(1-Math.exp(-n/Math.max(a,.001)))}updateWithAudioData(e,t){if(typeof document<`u`&&document.hidden)return;if(!e||e.isPlaying!==!0||!e.audioFeature?.animation){this.hasAudioData=!1,this._colorHue=0,this._lastAudioTime=null,this._lastKickInput=0,this._lastSnareInput=0,this._lastDownbeatInput=!1;return}this.hasAudioData=!0;let n=Number.isFinite(t)?t*.001:performance.now()*.001,r=this._lastAudioTime;this._lastAudioTime=n;let i=n-r,a=r===null?1/60:0;Number.isFinite(r)&&i>0&&i<.25&&(a=Math.min(.1,i));let o=e.audioFeature.animation,c=e=>Number.isFinite(e)?Math.max(0,e):0,l=c(o.mid),u=c(o.high),d=Math.min(1,l+u),f=Math.sin(n*2.4)*d*.2;this._colorHue=l*.3+u*.46+f;let p=this.getSmoothingScale();this.bass=this.updateEnvelope(this.bass,s.clamp(o.bass||0,0,1.5),a,.045*p,.38*p),this.mid=this.updateEnvelope(this.mid,s.clamp(o.mid||0,0,1.5),a,.07*p,.3*p),this.high=this.updateEnvelope(this.high,s.clamp(o.high||0,0,1.5),a,.025*p,.13*p),this.energyLevel=this.updateEnvelope(this.energyLevel,s.clamp(o.energy||0,0,1.5),a,.06*p,.34*p),this.motionVal=this.updateEnvelope(this.motionVal,s.clamp(o.motion||0,0,1.5),a,.07*p,.32*p),this.brightnessVal=this.updateEnvelope(this.brightnessVal,s.clamp(o.brightness||0,0,1.5),a,.08*p,.36*p),this.textureVal=this.updateEnvelope(this.textureVal,s.clamp(o.texture||0,0,1.5),a,.07*p,.28*p),this.smoothnessVal=this.updateEnvelope(this.smoothnessVal,s.clamp(o.smoothness??.5,0,1),a,.12*p,.42*p),this.variationVal=this.updateEnvelope(this.variationVal,s.clamp(o.variation||0,0,1.5),a,.09*p,.34*p);let m=s.clamp(o.kick||0,0,1.5),h=s.clamp(o.snare||0,0,1.5),g=s.clamp(o.hihat||0,0,1.5),_=!!(o.isDownbeat||(o.downbeat||0)>.5);m>.08&&m-this._lastKickInput>.04&&n-this._lastKickTime>.16&&(this._lastKickTime=n,this._kickProgress=0,this._kickEnvelope=Math.max(this._kickEnvelope,m)),h>.06&&h-this._lastSnareInput>.035&&n-this._lastSnareTime>.12&&(this._lastSnareTime=n,this._snareProgress=0,this._snareEnvelope=Math.max(this._snareEnvelope,h)),_&&!this._lastDownbeatInput&&(this._downbeatProgress=0,this._downbeatEnvelope=Math.max(this._downbeatEnvelope,s.clamp(o.downbeat||m||.72,0,1.5))),this._hihatEnvelope=Math.max(this._hihatEnvelope,g),this._lastKickInput=m,this._lastSnareInput=h,this._lastDownbeatInput=_,this.writeAudioUniforms()}getMaterials(){return[this.stellarMaterial,this.dustMaterial,this.heroMaterial].filter(Boolean)}getAudioDrives(){let e=Math.max(0,this.settings.sensitivity),t=(t,n=1)=>s.clamp(t*e*n,0,1.5);return{bass:t(this.bass),mid:t(this.mid),high:t(this.high),energy:t(this.energyLevel),brightness:t(this.brightnessVal),motion:t(this.motionVal,this.settings.motionIntensity),texture:t(this.textureVal,this.settings.textureIntensity),variation:t(this.variationVal,this.settings.variationIntensity),kick:t(this._kickEnvelope),snare:t(this._snareEnvelope),hihat:t(this._hihatEnvelope),downbeat:t(this._downbeatEnvelope)}}updateBloom(e,t){if(!this.bloomPass)return;let n=this.settings.bloomStrength*(1+t.energy*.6+t.brightness*.25+t.kick*.4+t.downbeat*.3);this.bloomPass.strength=e===null||n===0?n:this.updateEnvelope(this.bloomPass.strength,n,e,.08,.3),this.bloomPass.radius=this.settings.bloomRadius,this.bloomPass.threshold=this.settings.bloomThreshold}writeAudioUniforms(){let e=this.getAudioDrives(),t={uBass:e.bass,uMid:e.mid,uHigh:e.high,uEnergy:e.energy,uTextureFeat:e.texture,uSmoothnessFeat:s.lerp(.75,this.smoothnessVal,s.clamp(this.settings.sensitivity,0,1)),uVariationFeat:e.variation,uKick:e.kick,uSnare:e.snare,uHihat:e.hihat,uDownbeat:e.downbeat,uKickProgress:this._kickProgress,uSnareProgress:this._snareProgress,uDownbeatProgress:this._downbeatProgress,uExpansion:Math.min(.06,e.energy*.03+e.bass*this.settings.bassFlow*.01),uBreathPhase:this._breathPhase,uAudioHueShift:this.hasAudioData?this._colorHue*this.settings.colorChangeIntensity:0};for(let e of this.getMaterials())for(let[n,r]of Object.entries(t))e.uniforms[n]&&(e.uniforms[n].value=r)}render(){if(typeof document<`u`&&document.hidden)return;let e=performance.now()*.001,t=this._lastRenderTime;this._lastRenderTime=e;let n=e-t,r=t===null?1/60:0;Number.isFinite(t)&&n>0&&n<.25&&(r=Math.min(.05,n)),this._shaderTime=this._shaderTime===void 0?e:this._shaderTime+r,this._kickProgress=Math.min(1,this._kickProgress+r*1.55),this._snareProgress=Math.min(1,this._snareProgress+r*1.25),this._downbeatProgress=Math.min(1,this._downbeatProgress+r*.78),this._kickEnvelope*=Math.exp(-r/.28),this._snareEnvelope*=Math.exp(-r/.22),this._hihatEnvelope*=Math.exp(-r/.085),this._downbeatEnvelope*=Math.exp(-r/.55),this.hasAudioData||this.updateIdleState(r);let i=this.getAudioDrives(),a=Math.max(0,(i.bass*this.settings.bassFlow*.85+i.motion*.25)*this.settings.flowStrength),o=a/(.5+a);this._rotationDrive=this.updateEnvelope(this._rotationDrive,o,r,.18*this.getSmoothingScale(),.55*this.getSmoothingScale()),this._breathPhase+=r*(.42+i.motion*.12),this.writeAudioUniforms(),this.updateBloom(r,i);for(let e of this.getMaterials())e.uniforms.uRotationPhase.value+=r*this.settings.shaderRotationSpeed*(e===this.dustMaterial?.78:1)*(1+this._rotationDrive*1.4),e.uniforms.uTime&&(e.uniforms.uTime.value=this._shaderTime);this.mouseControls.autoRotate&&!this.mouseControls.isMouseDown&&this.galaxyGroup&&(this.galaxyGroup.rotation.y+=this.settings.rotationSpeed*r*60*(1+this._rotationDrive*.35)),this.controls?.update();let s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1024;for(let e of this.getMaterials())e.uniforms.uDisplayLightGain.value=s?.45:1;try{if(this.composer){let e=this.bloomPass,t=e?.strength;try{e&&s&&(e.strength=t*.28),this.composer.render()}finally{e&&s&&(e.strength=t)}}else this.renderer?.render(this.scene,this.camera)}catch(e){console.error(`❌ Animation4 渲染错误:`,e)}}updateIdleState(e){for(let t of[`bass`,`mid`,`high`,`energyLevel`,`motionVal`,`brightnessVal`,`textureVal`,`variationVal`])this[t]=this.updateEnvelope(this[t],0,e,.3,.55);this.smoothnessVal=this.updateEnvelope(this.smoothnessVal,.75,e,.4,.7)}syncAllUniforms(){this.normalizeSettings();let e=this.getPerceptualPaletteUniforms(),t={uGalaxyRadius:this.settings.galaxyRadius,uArmTightness:this.settings.armTightness,uArmWidth:this.settings.armWidth,uCoreDensity:this.settings.coreDensity,uDiskThickness:this.settings.diskThickness,uFeatherStrength:this.settings.featherStrength,uOuterSpread:this.settings.outerSpread,uBassFlow:this.settings.bassFlow,uMidBreath:this.settings.midBreath,uHighSparkle:this.settings.highSparkle,uKickPulse:this.settings.kickPulse,uSnareDust:this.settings.snareDust,uDownbeatBreath:this.settings.downbeatBreath,uFlowStrength:this.settings.flowStrength,uArmBreath:this.settings.armBreath,uPropagationStrength:this.settings.propagationStrength,uColorIntensity:this.settings.colorIntensity,uDepthFade:this.settings.depthFade,uCoreColor:e.core,uArmColor:e.arm,uAccentColor:e.accent,uDeepColor:e.deep};for(let e of this.getMaterials())for(let[n,r]of Object.entries(t))e.uniforms[n]&&(e.uniforms[n].value=r);this.stellarMaterial&&(this.stellarMaterial.uniforms.uSize.value=this.settings.stellarSize,this.stellarMaterial.uniforms.uSparkleThreshold.value=this.settings.sparkleThreshold),this.dustMaterial&&(this.dustMaterial.uniforms.uSize.value=this.settings.dustSize,this.dustMaterial.uniforms.uOpacity.value=this.settings.dustOpacity),this.heroMaterial&&(this.heroMaterial.uniforms.uSize.value=this.settings.heroSize,this.heroMaterial.uniforms.uHeroBrightness.value=this.settings.heroBrightness),this.stellarPoints?.geometry.setDrawRange(0,Math.round(s.clamp(this.settings.stellarCount,1,this.capacity.stellar))),this.dustPoints?.geometry.setDrawRange(0,Math.round(s.clamp(this.settings.dustCount,1,this.capacity.dust))),this.heroPoints?.geometry.setDrawRange(0,Math.round(s.clamp(this.settings.heroCount,1,this.capacity.hero))),this.renderer&&(this.renderer.toneMappingExposure=this.settings.exposure),this.updateBloom(null,this.getAudioDrives()),this.syncAutoRotation(),this.writeAudioUniforms();for(let e of this.gui?.controllersRecursive()??[])e.updateDisplay()}normalizeSettings(){for(let[e,[t,n]]of Object.entries(A)){let r=this.settings[e];this.settings[e]=Number.isFinite(r)?s.clamp(r,t,n):this.defaultSettings[e]}for(let e of[`stellarCount`,`dustCount`,`heroCount`])this.settings[e]=Math.round(this.settings[e]);for(let e of[`coreColor`,`armColor`,`accentColor`,`deepColor`])typeof this.settings[e]==`string`&&/^#[0-9a-f]{6}$/i.test(this.settings[e])||(this.settings[e]=this.defaultSettings[e]);typeof this.settings.autoRotate!=`boolean`&&(this.settings.autoRotate=this.defaultSettings.autoRotate)}getSmoothingScale(){return s.lerp(.55,1.9,this.settings.smoothing)}syncAutoRotation(){this.mouseControls.autoRotate=this.settings.autoRotate&&!this.mouseControls.isMouseDown&&!this._autoRotateTimer}updateSettings(e){for(let t of Object.keys(this.defaultSettings))Object.prototype.hasOwnProperty.call(e,t)&&(this.settings[t]=e[t]);this.requestUniformSync()}requestUniformSync(){this._guiPreferencesLoading?this._pendingUniformSync=!0:this.syncAllUniforms()}beginGuiPreferencesLoad(){this._guiPreferencesLoading||=(this._guiSettingsBeforeLoad={...this.settings},this._pendingUniformSync=!1,!0)}endGuiPreferencesLoad(e=!0){!e&&this._guiSettingsBeforeLoad&&Object.assign(this.settings,this._guiSettingsBeforeLoad),this._guiPreferencesLoading=!1,this._guiSettingsBeforeLoad=null;let t=this._pendingUniformSync||!e;this._pendingUniformSync=!1,t&&this.syncAllUniforms()}setupMouseControls(){let e=this.renderer.domElement,t=t=>{t.button===0&&(this.mouseControls.isMouseDown=!0,this.mouseControls.autoRotate=!1,this._autoRotateTimer&&clearTimeout(this._autoRotateTimer),e.setPointerCapture?.(t.pointerId))},n=e=>{(e.type===`pointercancel`||e.button===0)&&this.mouseControls.isMouseDown&&(this.mouseControls.isMouseDown=!1,this._autoRotateTimer&&clearTimeout(this._autoRotateTimer),this._autoRotateTimer=setTimeout(()=>{this._autoRotateTimer=null,this.mouseControls.isMouseDown||(this.mouseControls.autoRotate=this.settings.autoRotate)},1800))},r=()=>{this.mouseControls.autoRotate=!1,this._autoRotateTimer&&clearTimeout(this._autoRotateTimer),this._autoRotateTimer=setTimeout(()=>{this._autoRotateTimer=null,this.mouseControls.isMouseDown||(this.mouseControls.autoRotate=this.settings.autoRotate)},1e3)},i=e=>{e.preventDefault()};this._mouseHandlers={onPointerDown:t,onPointerUp:n,onWheel:r,onContextMenu:i},m(e,`pointerdown`,t),m(window,`pointerup`,n),m(window,`pointercancel`,n),m(e,`wheel`,r,{passive:!0}),m(e,`contextmenu`,i)}onWindowResize(){let e=this.canvas;try{if(!this.camera||!this.renderer)return;let t=f(e).width,n=f(e).height;this.camera.aspect=t/n,this.camera.zoom=this.getViewportZoom(),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1),this.composer?.setSize(t,n)}catch(e){console.error(`❌ Animation4 窗口调整错误:`,e)}}resetState(){this.hasAudioData=!1,this._colorHue=0,this.bass=0,this.mid=0,this.high=0,this.energyLevel=0,this.motionVal=0,this.brightnessVal=0,this.textureVal=0,this.smoothnessVal=.5,this.variationVal=0,this._kickEnvelope=0,this._snareEnvelope=0,this._hihatEnvelope=0,this._downbeatEnvelope=0,this._kickProgress=1,this._snareProgress=1,this._downbeatProgress=1,this._lastKickInput=0,this._lastSnareInput=0,this._lastDownbeatInput=!1,this._lastAudioTime=null,this._lastKickTime=-1/0,this._lastSnareTime=-1/0,this._rotationDrive=0,this.writeAudioUniforms(),this.updateBloom(null,this.getAudioDrives())}getViewportZoom(){return Math.min(1,this.camera.aspect)**1.55}resetCamera(){let{camera:e,controls:t}=this;if(!e)return;let n=t?.enableDamping;t&&(t.enableDamping=!1,t.update()),e.position.set(-295.1226,184.9696,385.781),e.up.set(0,1,0),e.zoom=this.getViewportZoom();let r=new o(-39.8426,-79.2304,30.271);e.lookAt(r),e.updateProjectionMatrix(),t&&(t.target.copy(r),t.update(),t.enableDamping=n)}resetGuiCamera(){this.resetCamera()}createGUIContainer(){let e=document.getElementById(`Animation4-settings-button`);e||(e=S(`Animation4-settings-button`),document.body.appendChild(e)),this.settingsButton=e,e._animation4Handler&&e.removeEventListener(`click`,e._animation4Handler),e._animation4Handler=()=>this.toggleGUI(),e.addEventListener(`click`,e._animation4Handler);let t=document.getElementById(`Animation4-gui-container`);t||(t=w(`Animation4-gui-container`),document.body.appendChild(t));let n=document.getElementById(`Animation4-gui-scrollbar-style`);n||(n=T(`Animation4-gui-container`),n.id=`Animation4-gui-scrollbar-style`),this.guiContainer=t,this.guiScrollbarStyle=n}createGUI(){if(this.gui&&this.gui.destroy(),this.createGUIContainer(),!this.settingsButton||!this.guiContainer)return;this.gui=new x({container:this.guiContainer,title:`4.银河旋臂`}),this.gui.$title.style.pointerEvents=`none`,this.guiVisible?this.gui.show():this.gui.hide();let e=e=>e.onChange(()=>this.requestUniformSync()),t=(e,t)=>e.add(this.settings,t,...A[t]),n=this.gui.addFolder(`银河构图`);e(t(n,`galaxyRadius`).name(`银河尺寸`)),e(t(n,`armTightness`).name(`旋臂紧密度`)),e(t(n,`armWidth`).name(`旋臂宽度`)),e(t(n,`coreDensity`).name(`核心集中度`)),e(t(n,`diskThickness`).name(`盘面厚度`)),e(t(n,`featherStrength`).name(`羽状支流`)),e(t(n,`outerSpread`).name(`外围扩散`)),e(t(n,`stellarCount`).name(`恒星数量`)),e(t(n,`dustCount`).name(`星云数量`)),e(t(n,`heroCount`).name(`亮星数量`));let r=this.gui.addFolder(`材质与光效`);e(t(r,`stellarSize`).name(`恒星尺寸`)),e(t(r,`dustSize`).name(`星云尺寸`)),e(t(r,`dustOpacity`).name(`星云透明度`)),e(t(r,`heroSize`).name(`亮星尺寸`)),e(t(r,`heroBrightness`).name(`亮星亮度`)),e(t(r,`sparkleThreshold`).name(`闪耀星筛选阈值`)),e(t(r,`colorIntensity`).name(`整体亮度`)),e(t(r,`depthFade`).name(`空间衰减`)),e(t(r,`exposure`).name(`曝光`));let i=this.gui.addFolder(`泛光效果`);e(t(i,`bloomStrength`).name(`泛光强度`)),e(t(i,`bloomRadius`).name(`泛光范围`)),e(t(i,`bloomThreshold`).name(`泛光阈值`));let a=this.gui.addFolder(`综合色彩`);e(t(a,`colorChangeIntensity`).name(`音频变色强度`));let o=a.addFolder(`基础配色`);o.close(),e(o.addColor(this.settings,`coreColor`).name(`核心颜色`)),e(o.addColor(this.settings,`armColor`).name(`旋臂颜色`)),e(o.addColor(this.settings,`accentColor`).name(`强调颜色`)),e(o.addColor(this.settings,`deepColor`).name(`深空颜色`));let s=this.gui.addFolder(`银河运动`);e(t(s,`rotationSpeed`).name(`整体旋转`)),e(t(s,`shaderRotationSpeed`).name(`差速流速`)),e(t(s,`flowStrength`).name(`流场强度`)),e(t(s,`armBreath`).name(`旋臂呼吸`)),e(t(s,`propagationStrength`).name(`传播强度`));let c=e(s.add(this.settings,`autoRotate`).name(`自动旋转`));c.domElement.title=`控制银河整体旋转；旋臂内部的差速流动由差速流速独立控制。`;let l=this.gui.addFolder(`音频响应`);e(t(l,`sensitivity`).name(`整体敏感度`)),e(t(l,`smoothing`).name(`平滑系数`)),e(t(l,`bassFlow`).name(`Bass→流动`)),e(t(l,`midBreath`).name(`Mid→呼吸`)),e(t(l,`highSparkle`).name(`High→闪耀`)),e(t(l,`kickPulse`).name(`Kick→传播`)),e(t(l,`snareDust`).name(`Snare→星云`)),e(t(l,`downbeatBreath`).name(`Downbeat→呼吸`)),e(t(l,`motionIntensity`).name(`Motion强度`)),e(t(l,`textureIntensity`).name(`Texture强度`)),e(t(l,`variationIntensity`).name(`Variation强度`))}toggleGUI(){return this.gui?(this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide(),this.guiVisible):!1}setEffectMode(e){return console.log(`✅ Animation4 使用固定效果模式: Cinematic Living Galaxy`),e===`galaxy`||e==null}hasEffectModes(){return!1}triggerEffect(){this._kickProgress=0,this._kickEnvelope=Math.max(this._kickEnvelope,.9),this.writeAudioUniforms()}dispose(){typeof document<`u`&&this._onClockVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onClockVisibilityChange);try{this._autoRotateTimer&&=(clearTimeout(this._autoRotateTimer),null);let e=this.renderer?.domElement;if(e&&this._mouseHandlers&&(p(e,`pointerdown`,this._mouseHandlers.onPointerDown),p(window,`pointerup`,this._mouseHandlers.onPointerUp),p(window,`pointercancel`,this._mouseHandlers.onPointerUp),p(e,`wheel`,this._mouseHandlers.onWheel),p(e,`contextmenu`,this._mouseHandlers.onContextMenu)),this._mouseHandlers=null,this.settingsButton?._animation4Handler&&(this.settingsButton.removeEventListener(`click`,this.settingsButton._animation4Handler),delete this.settingsButton._animation4Handler),C(this.settingsButton,this.guiContainer,this.gui),this.guiScrollbarStyle?.remove(),this.settingsButton=null,this.guiContainer=null,this.gui=null,this.guiScrollbarStyle=null,this.controls?.dispose(),this.controls=null,this.disposeGalaxyLayers(),this.composer){for(let e of this.composer.passes)e.dispose?.();this.composer.dispose(),this.composer=null}this.renderer&&=(this.renderer.dispose(),null),this.scene=null,this.camera=null,this.bloomPass=null,console.log(`✅ Animation4 V2 资源已清理`)}catch(e){console.error(`❌ Animation4 V2 清理资源错误:`,e)}}};export{j as default};