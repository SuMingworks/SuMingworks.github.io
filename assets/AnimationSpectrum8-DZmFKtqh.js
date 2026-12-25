import{Bt as e,Gi as t,Jt as n,L as r,Lr as i,Q as a,Qn as o,Qr as s,ca as c,co as l,f as u,fr as d,gn as f,jt as p,lo as m,lr as h,mr as g,sa as _}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{i as v,n as y,r as b}from"./VisualizationApp-CO92nW_H.js";import{t as x}from"./AnimationInputListeners-De6hKk6V.js";import{E as S,_ as C,g as w,v as T}from"./dist-DKq6-tu0.js";import{t as E}from"./AnimationCameraControls-DVq7QHF1.js";import{t as D}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as O,i as k,n as A,r as j,t as M}from"./GUIHelper-BEGkF_Fq.js";import{r as N}from"./PerceptualColor-Ddu7JU1C.js";var P=()=>({blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201,premultipliedAlpha:!0}),F=e=>e-Math.floor(e),I=(e,t,n)=>{let r=h.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)};function L(e,t){let n=(e+t)*.366025403784439,r=Math.floor(e+n),i=Math.floor(t+n),a=(r+i)*.211324865405187,o=e-r+a,s=t-i+a,c=+(o>s),l=1-c,u=e=>e-Math.floor(e/289)*289,d=e=>u((e*34+1)*e),f=0;for(let[e,t,n,a]of[[o,s,0,0],[o-c+.211324865405187,s-l+.211324865405187,c,l],[o-.577350269189626,s-.577350269189626,1,1]]){let o=2*F(d(d(u(i)+a)+u(r)+n)*.024390243902439)-1,s=Math.abs(o)-.5,c=o-Math.floor(o+.5),l=Math.max(.5-e*e-t*t,0);f+=l**4*(1.79284291400159-.85373472095314*(c*c+s*s))*(c*e+s*t)}return 130*f}var R=`
  uniform float uTime;
  uniform float uPresence;
  uniform float uBrilliance;
  uniform float uAir;
  uniform float uWarmth;
  uniform float uBrightness;
  uniform float uSharpness;
  uniform vec3 uBaseColor1;
  uniform vec3 uBaseColor2;
  uniform vec3 uFogColor;
  uniform vec3 uCoolCore;
  uniform vec3 uCoolEdge;
  uniform vec3 uWarmCore;
  uniform vec3 uWarmEdge;
  uniform vec3 uRippleColor;
  uniform float uGlowIntensity;
  uniform float uRainbow;
  uniform float uRippleColorIntensity;
  uniform float uRippleWhiteIntensity;

  vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }

  vec3 oklabToLinearRgb(vec3 color) {
    float l = color.x + 0.3963377774 * color.y + 0.2158037573 * color.z;
    float m = color.x - 0.1055613458 * color.y - 0.0638541728 * color.z;
    float s = color.x - 0.0894841775 * color.y - 1.2914855480 * color.z;
    l = l * l * l;
    m = m * m * m;
    s = s * s * s;
    return clamp(vec3(
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
     -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
     -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ), vec3(0.0), vec3(1.0));
  }

  varying vec2 vUv;
  varying float vElevation;
  varying float vDistance;
  varying vec2 vRippleAnim;
  varying vec3 vNormal;
  varying float vRelativeY;
  varying vec2 vInstancePos;
  varying float vInstanceRandom;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  void main() {
    bool isTop = vNormal.y > 0.5;
    float distFromTop = 1.0 - vRelativeY;
    float rnd = vInstanceRandom;
    float centerDist = length(vInstancePos);
    float normElevation = clamp(vElevation / 8.0, 0.0, 1.0);

    vec3 cBase2 = oklabToLinearRgb(uBaseColor2);
    vec3 coolCore = oklabToLinearRgb(uCoolCore);

    float warmBlend = smoothstep(0.0, 1.0, uWarmth * 1.5 + (0.5 - centerDist/80.0));
    vec3 zoneCoreLab = mix(uCoolCore, uWarmCore, warmBlend);
    vec3 zoneEdgeLab = mix(uCoolEdge, uWarmEdge, warmBlend);
    vec3 targetGlow;
    if (uRainbow > 0.5) {
      float hue = fract(0.72 - normElevation * 0.23 + centerDist * 0.004
        + sin(centerDist * 0.16 - uTime * 0.6) * 0.035 + (rnd - 0.5) * 0.035);
      targetGlow = hsv2rgb(vec3(hue, 0.85, 1.0));
    } else {
      targetGlow = oklabToLinearRgb(mix(zoneCoreLab, zoneEdgeLab, fract(rnd * 11.0)));
    }
    float distFade = 1.0 - smoothstep(40.0, 75.0, centerDist);
    vec3 brightCool = mix(coolCore, vec3(1.0), 0.24);
    targetGlow = mix(targetGlow, brightCool, uBrightness * 0.6);
    targetGlow = mix(targetGlow, vec3(1.0, 0.72, 0.3), vRippleAnim.x * 0.65);
    vec3 currentGlow = targetGlow * uGlowIntensity * distFade;
    currentGlow = mix(currentGlow, uRippleColor, vRippleAnim.x);
    currentGlow = mix(currentGlow, vec3(1.0), vRippleAnim.y);

    vec3 bodyColor = oklabToLinearRgb(mix(uBaseColor1, uBaseColor2, vRelativeY * distFade));
    float colorBlend = (0.08 + rnd * 0.18) * distFade;
    bodyColor = mix(bodyColor, targetGlow, colorBlend);
    vec3 finalColor;

    if (isTop) {
      float topIntensity = 0.6 + smoothstep(0.0, 0.4, normElevation) * 0.4;
      float twinkleDistFalloff = (1.0 - smoothstep(30.0, 60.0, centerDist));
      float twinkleMultiplier = mix(twinkleDistFalloff, 1.0, smoothstep(0.01, 0.1, normElevation));
      bool isSparkleTarget = fract(rnd * 31.0) > 0.95;
      if (isSparkleTarget && normElevation < 0.1) {
        topIntensity += uAir * 2.0 * twinkleMultiplier;
      }
      float topColorBlend = 0.12 + rnd * 0.28;
      vec3 topBase = mix(cBase2, targetGlow, topColorBlend);
      finalColor = mix(topBase, currentGlow, topIntensity);
      float edgeX = (1.0 - smoothstep(0.01, 0.05, vUv.x)) + smoothstep(0.95, 0.99, vUv.x);
      float edgeY = (1.0 - smoothstep(0.01, 0.05, vUv.y)) + smoothstep(0.95, 0.99, vUv.y);
      float edge = min(edgeX + edgeY, 1.0);
      finalColor += currentGlow * edge * 0.8 * (topIntensity + 0.3);
      float flashChance = smoothstep(0.3, 1.0, uPresence);
      if (fract(rnd * 53.0) > 0.98 - flashChance * 0.1) {
        float flashSync = sin(uTime * 40.0 + rnd * 100.0) * 0.5 + 0.5;
        finalColor += mix(vec3(1.0), vec3(0.5, 1.0, 1.0), rnd) * flashSync * uPresence * (1.0 + uSharpness * 2.0) * twinkleMultiplier;
      }
      if (edge > 0.5 && fract(rnd * 89.0 + uTime * 2.0) > 0.98) {
        finalColor += vec3(1.0) * uBrilliance * 3.0 * twinkleMultiplier;
      }
    } else {
      float verticalFalloff = mix(1.0, 3.0, uSharpness);
      float sideGlow = (1.0 - smoothstep(0.0, 0.5 / verticalFalloff, distFromTop)) * (0.5 + normElevation * 0.5);
      if (normElevation < 0.02) sideGlow = 0.15;
      finalColor = mix(bodyColor * 0.55, currentGlow, clamp(sideGlow * 1.2, 0.0, 1.0));
      float rimGlow = (1.0 - smoothstep(0.0, 0.03, distFromTop)) * (0.4 + normElevation * 0.6);
      finalColor += currentGlow * rimGlow;
    }

    finalColor += uRippleColor * vRippleAnim.x * uRippleColorIntensity;
    finalColor += vec3(1.0) * vRippleAnim.y * uRippleWhiteIntensity;

    float aerialFog = smoothstep(30.0, 65.0, vDistance);
    vec3 atmosphericColor = oklabToLinearRgb(mix(uBaseColor1, uBaseColor2, 0.4));
    finalColor = mix(finalColor, atmosphericColor, aerialFog * 0.35);

    float alphaFade = 1.0 - smoothstep(55.0, 78.0, vDistance);
    float alphaBlend = 1.0 - alphaFade;
    vec3 backdropColor = uFogColor;
    finalColor = mix(finalColor, backdropColor, alphaBlend * 0.45);

    gl_FragColor = vec4(finalColor, alphaFade);
  }
`,z=`
  uniform float uTime;

  uniform float uSubBass;
  uniform float uBass;
  uniform float uLowMid;
  uniform float uMid;
  uniform float uHighMid;

  uniform float uSmoothness;
  uniform float uDensity;
  uniform float uEnergy;
  uniform float uAmplitude;

  struct Ripple {
    vec2 pos;
    float time;
    float strength;
    float isActive;
    float rippleType;
    float speed;      // 生成时采样（音频调制），之后保持稳定
    float width;
    float fade;
    float elevation;
  };
  uniform Ripple uRipples[10];

  varying vec2 vUv;
  varying float vElevation;
  varying float vDistance;
  varying vec2 vRippleAnim;
  varying vec3 vNormal;
  varying float vRelativeY;
  varying vec2 vInstancePos;
  varying float vInstanceRandom;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0; vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox; m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  void main() {
    vUv = uv;
    vNormal = normal;

    vec4 instancePos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec2 pos2D = instancePos.xz;
    vInstancePos = pos2D;

    float centerDist = length(pos2D);
    vDistance = centerDist;

    float rnd = random(pos2D);
    vInstanceRandom = rnd;

    vec2 movingPos = pos2D * 0.05 + vec2(uTime * 0.1, uTime * 0.05);
    float baseNoise = (snoise(movingPos) + 1.0) * 0.5;
    float wave = sin(pos2D.x * 0.15 + pos2D.y * 0.1 - uTime * 0.6) * 0.5 + 0.5;

    float globalFalloff = (1.0 - smoothstep(30.0, 60.0, centerDist));
    float idleElevation = mix(baseNoise, wave, uSmoothness * 0.5 + 0.2) * 0.8 * globalFalloff;

    float subRegion = (1.0 - smoothstep(0.0, 25.0, centerDist));
    float subLift = uSubBass * subRegion * 5.0;

    float bassNoise = snoise(pos2D * 0.1 - vec2(0.0, uTime * 0.2));
    float bassRegion = (1.0 - smoothstep(5.0, 35.0, centerDist + bassNoise * 5.0));
    float bassLift = uBass * bassRegion * (smoothstep(0.0, 1.0, rnd + uDensity * 0.5)) * 4.0;

    float lowMidNoise = snoise(pos2D * 0.05 + vec2(uTime * 0.1, 0.0));
    float lowMidLift = uLowMid * (lowMidNoise * 0.5 + 0.5) * 2.5;

    float riverFlow = sin(pos2D.x * 0.2 + pos2D.y * 0.2 + snoise(pos2D * 0.1) * 2.0 - uTime * 2.0);
    float midLift = uMid * max(0.0, riverFlow) * 3.0;

    float highMidRegion = smoothstep(10.0, 45.0, centerDist);
    float highMidLift = 0.0;
    if (fract(rnd * 13.3) > 0.8) {
      highMidLift = uHighMid * highMidRegion * fract(rnd * 7.7) * 2.5;
    }

    float audioElevation = subLift + bassLift + lowMidLift + midLift + highMidLift;

    if (rnd > 0.99) {
      audioElevation += uEnergy * 5.0;
    }

    audioElevation *= globalFalloff;
    audioElevation = max(0.0, audioElevation - 0.2);
    audioElevation *= uAmplitude;

    float elevation = idleElevation + audioElevation;

    // 涟漪
    float rippleElevation = 0.0;
    float rippleIntensityNormal = 0.0;
    float rippleIntensityWhite = 0.0;

    for(int i = 0; i < 10; i++) {
      if(uRipples[i].isActive > 0.0) {
        float dist = length(pos2D - uRipples[i].pos);
        float timeSince = uTime - uRipples[i].time;

        // 每个涟漪使用生成时采样的属性（稳定不抖动）；白色/普通涟漪几何完全一致
        float curSpeed = uRipples[i].speed;
        float curWidth = uRipples[i].width;
        float curFadeDist = uRipples[i].fade;
        float elevationScale = uRipples[i].elevation;

        float waveRadius = timeSince * curSpeed;
        float d = dist - waveRadius;
        float rippleWave = exp(-d*d / curWidth);
        float behind = max(0.0, -d);
        float wake = (1.0 - smoothstep(-0.2, 0.0, d)) *
          sin(behind * 2.2) * exp(-behind / 4.0) * 0.22;
        float tailDistance = d + 2.0;
        float tail = exp(-tailDistance * tailDistance / (curWidth * 4.0)) * 0.32;
        float ignition = exp(-dist * dist / 5.0) * exp(-timeSince * 12.0);
        float fade = exp(-waveRadius / curFadeDist);
        float rPulse = rippleWave * fade * uRipples[i].strength;

        rippleElevation += (rippleWave + tail + wake + ignition) * fade *
          uRipples[i].strength * elevationScale;
        if (uRipples[i].rippleType > 0.5) {
          rippleIntensityWhite += rPulse;
        } else {
          rippleIntensityNormal += rPulse;
        }
      }
    }

    elevation = max(0.0, elevation + rippleElevation);
    vRippleAnim = vec2(clamp(rippleIntensityNormal, 0.0, 1.0), clamp(rippleIntensityWhite, 0.0, 1.0));
    vElevation = elevation;

    float yPos = position.y + 0.5;
    vRelativeY = yPos;

    float totalHeight = 1.0 + elevation;
    vec3 pos = position;
    pos.y = -0.5 + yPos * totalHeight;

    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,B=`
  uniform float uTime;
  uniform float uPulse;

  varying vec2 vUv;
  varying float vElevation;
  varying float vDistance;
  varying vec2 vRippleAnim;
  varying vec3 vNormal;
  varying float vRelativeY;
  varying vec2 vInstancePos;

  void main() {
    vUv = uv;
    vNormal = normal;
    vec4 instancePos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec2 pos2D = instancePos.xz;
    vInstancePos = pos2D;
    vDistance = length(pos2D);
    vRippleAnim = vec2(uPulse * 0.8, uPulse * 0.3);
    vElevation = uPulse * 20.0;
    vRelativeY = position.y + 0.5;
    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,V=`
  uniform float uTime;
  uniform float uPresence;
  uniform float uBrilliance;
  uniform float uAir;
  uniform float uWarmth;
  uniform float uBrightness;
  uniform float uSharpness;
  uniform vec3 uBaseColor1;
  uniform vec3 uBaseColor2;
  uniform vec3 uFogColor;
  uniform vec3 uCoolCore;
  uniform vec3 uCoolEdge;
  uniform vec3 uWarmCore;
  uniform vec3 uWarmEdge;
  uniform vec3 uRippleColor;
  uniform float uGlowIntensity;
  uniform float uRainbow;
  uniform float uRippleColorIntensity;
  uniform float uRippleWhiteIntensity;

  vec3 hsv2rgb_flt(vec3 c) {
    vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
  }

  vec3 oklabToLinearRgb(vec3 color) {
    float l = color.x + 0.3963377774 * color.y + 0.2158037573 * color.z;
    float m = color.x - 0.1055613458 * color.y - 0.0638541728 * color.z;
    float s = color.x - 0.0894841775 * color.y - 1.2914855480 * color.z;
    l = l * l * l;
    m = m * m * m;
    s = s * s * s;
    return clamp(vec3(
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
     -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
     -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    ), vec3(0.0), vec3(1.0));
  }

  varying vec2 vUv;
  varying float vElevation;
  varying float vDistance;
  varying vec2 vRippleAnim;
  varying vec3 vNormal;
  varying float vRelativeY;
  varying vec2 vInstancePos;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  void main() {
    float rnd = random(vInstancePos);
    float centerDist = length(vInstancePos);
    float normElevation = clamp(vElevation / 8.0, 0.0, 1.0);

    vec3 cBase2 = oklabToLinearRgb(uBaseColor2);
    vec3 coolCore = oklabToLinearRgb(uCoolCore);

    float warmBlend = smoothstep(0.0, 1.0, uWarmth * 1.5 + (0.5 - centerDist/80.0));
    vec3 zoneCoreLab = mix(uCoolCore, uWarmCore, warmBlend);
    vec3 zoneEdgeLab = mix(uCoolEdge, uWarmEdge, warmBlend);
    vec3 targetGlow;
    if (uRainbow > 0.5) {
      float hue = fract(rnd * 0.618 + uTime * 0.015 + uPresence * 0.4 + uBrilliance * 0.15);
      targetGlow = hsv2rgb_flt(vec3(hue, 1.0, 1.0));
    } else {
      targetGlow = oklabToLinearRgb(mix(zoneCoreLab, zoneEdgeLab, fract(rnd * 11.0)));
    }
    float distFade = 1.0 - smoothstep(40.0, 75.0, centerDist);
    vec3 brightCool = mix(coolCore, vec3(1.0), 0.24);
    targetGlow = mix(targetGlow, brightCool, uBrightness * 0.6);
    vec3 currentGlow = mix(cBase2, targetGlow, normElevation) * uGlowIntensity * distFade;
    currentGlow = mix(currentGlow, uRippleColor, vRippleAnim.x);
    currentGlow = mix(currentGlow, vec3(1.0), vRippleAnim.y);

    float topIntensity = smoothstep(0.0, 0.4, normElevation);
    float twinkleDistFalloff = (1.0 - smoothstep(30.0, 60.0, centerDist));
    float twinkleMultiplier = mix(twinkleDistFalloff, 1.0, smoothstep(0.01, 0.1, normElevation));

    vec3 variedBase = mix(cBase2, targetGlow, 0.3 + rnd * 0.5);
    vec3 finalColor = mix(variedBase, currentGlow, topIntensity);

    float edgeX = (1.0 - smoothstep(0.01, 0.05, vUv.x)) + smoothstep(0.95, 0.99, vUv.x);
    float edgeY = (1.0 - smoothstep(0.01, 0.05, vUv.y)) + smoothstep(0.95, 0.99, vUv.y);
    float edge = min(edgeX + edgeY, 1.0);
    finalColor += currentGlow * edge * 0.8 * (topIntensity + 0.3);

    float flashChance = smoothstep(0.3, 1.0, uPresence);
    if (fract(rnd * 53.0) > 0.98 - flashChance * 0.1) {
      float flashSync = sin(uTime * 40.0 + rnd * 100.0) * 0.5 + 0.5;
      finalColor += mix(vec3(1.0), vec3(0.5, 1.0, 1.0), rnd) * flashSync * uPresence * (1.0 + uSharpness * 2.0) * twinkleMultiplier;
    }
    if (edge > 0.5 && fract(rnd * 89.0 + uTime * 2.0) > 0.98) {
      finalColor += vec3(1.0) * uBrilliance * 3.0 * twinkleMultiplier;
    }

    finalColor += uRippleColor * vRippleAnim.x * uRippleColorIntensity;
    finalColor += vec3(1.0) * vRippleAnim.y * uRippleWhiteIntensity;

    float aerialFog = smoothstep(30.0, 65.0, vDistance);
    vec3 atmosphericColor = oklabToLinearRgb(mix(uBaseColor1, uBaseColor2, 0.4));
    finalColor = mix(finalColor, atmosphericColor, aerialFog * 0.35);

    float alphaFade = 1.0 - smoothstep(55.0, 78.0, vDistance);
    float alphaBlend = 1.0 - alphaFade;
    vec3 backdropColor = uFogColor;
    finalColor = mix(finalColor, backdropColor, alphaBlend * 0.45);

    gl_FragColor = vec4(finalColor, alphaFade);
  }
`,H=13207340,U=[56.89,30.87,-.76],W=[2.77,-3.48,-.5],G={极光:{uBaseColor1:327701,uBaseColor2:983608,uCoolCore:19711,uCoolEdge:10040319,uWarmCore:16724736,uWarmEdge:16750848,uRippleColor:3401471},霓虹:{uBaseColor1:1703962,uBaseColor2:3342387,uCoolCore:16711935,uCoolEdge:65535,uWarmCore:16776960,uWarmEdge:16711816,uRippleColor:65484},熔岩:{uBaseColor1:655360,uBaseColor2:1705216,uCoolCore:16729088,uCoolEdge:16737792,uWarmCore:16768256,uWarmEdge:16720384,uRippleColor:16746496},深海:{uBaseColor1:2580,uBaseColor2:6707,uCoolCore:52479,uCoolEdge:26367,uWarmCore:65450,uWarmEdge:17578,uRippleColor:6750207},赛博:{uBaseColor1:524296,uBaseColor2:1376277,uCoolCore:16711808,uCoolEdge:8388863,uWarmCore:65416,uWarmEdge:16755200,uRippleColor:65535},七彩:{uBaseColor1:8,uBaseColor2:524309,uCoolCore:16777215,uCoolEdge:16777215,uWarmCore:16777215,uWarmEdge:16777215,uRippleColor:3401471}},K=class{static get audioProfile(){return{bands:[{name:`sub`,startBin:0,endBin:2},{name:`bass`,startBin:2,endBin:6},{name:`lowMid`,startBin:7,endBin:18},{name:`mid`,startBin:18,endBin:92},{name:`highMid`,startBin:92,endBin:185}],smoothing:.7}}constructor(e,t={}){this.canvas=e;let n={bloomStrength:.2,bloomRadius:.25,bloomThreshold:.7,amplitude:1.5,glowIntensity:.5,autoRotate:!1,rotateSpeed:.6,colorPreset:`七彩`,rippleColor:H,rippleSpeedResponse:1,rippleWidthResponse:1,rippleFadeResponse:1,rippleElevationResponse:1.5,rippleColorIntensity:3,rippleWhiteIntensity:1.2,meteorFrequency:.7,terrainBrightness:.3,beatSensitivity:1,bandResponse:1,blockPulseResponse:.05,meteorThreshold:.5,flashResponse:1,brightnessResponse:1,terrainDensity:.5};this.settings={...n,...t},this.defaultSettings={...n},this.scene=null,this.camera=null,this.renderer=null,this.controls=null,this.composer=null,this.bloomPass=null,this.terrainMesh=null,this.terrainMat=null,this.blockMesh=null,this.blockMat=null,this.floatingBlocks=[],this.meteors=[],this.meteorMesh=null,this.meteorMat=null,this.meteorIndex=0,this.lastMeteorSpawnTime=-1/0,this.particles=[],this.particleMesh=null,this.particleMat=null,this.particleIndex=0,this.ripples=[],this.rippleIdx=0,this.theme={uBaseColor1:new a(327701),uBaseColor2:new a(983608),uFogColor:new a(0),uCoolCore:new a(19711),uCoolEdge:new a(10040319),uWarmCore:new a(16724736),uWarmEdge:new a(16750848),uRippleColor:new a(H)},this.perceptualTheme=null,Object.hasOwn(G,this.settings.colorPreset)||(this.settings.colorPreset=n.colorPreset),this.refreshPerceptualTheme(G[this.settings.colorPreset]),this.audioFeature=null,this.customBands=null,this.smoothedAudio={subBass:0,bass:0,lowMid:0,mid:0,highMid:0,presence:0,brilliance:0,air:0},this.floatingBlockPulse=0,this.isAudioPlaying=!1,this.hasAudioData=!1,this._kickRippleCooldown=0,this._prevKick=0,this._impactFlash=0,this._prevHihat=0,this._isReady=!1,this._elapsed=0,this.gui=null,this.guiContainer=null,this.guiVisible=!1,this.settingsButton=null,this.resizeHandler=null,this.init(),this._lastResponseTime=null,this._referenceAccumulator=0,this._onResponseVisibilityChange=()=>{this._lastResponseTime=null,this._referenceAccumulator=0},document.addEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._isReady=!0}init(){try{return this.setupThreeJS(),this.createTerrain(),this.createFloatingBlocks(),this.createMeteors(),this.createParticles(),this.setupPostProcessing(),this.setupGUI(),this.setupSettingsButton(),this.setupInteraction(),this.resizeHandler=()=>this.onWindowResize(),v(this.canvas)||window.addEventListener(`resize`,this.resizeHandler),this.applyColorPreset(this.settings.colorPreset),this.update(0),console.log(`✅ Animation52 初始化成功`),!0}catch(e){throw this.dispose(),console.error(`❌ Animation52 初始化失败:`,e),e}}setupThreeJS(){let e=this.canvas;this.scene=new _,this.camera=new i(45,1,.1,200),this.updateStageProjection(),this.camera.position.set(...U),this.renderer=new S({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setSize(b(e).width,b(e).height),this.renderer.setPixelRatio(y(this.renderer.domElement,()=>Math.min(window.devicePixelRatio,2))),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=o,this.canvas.style.backgroundColor=`transparent`,this.canvas.style.zIndex=`1`,this.controls=new E(this.camera,this.canvas),this.controls.target.set(...W),this.controls.enablePan=!0,this.controls.autoRotate=this.settings.autoRotate,this.controls.autoRotateSpeed=this.settings.rotateSpeed,this.controls.update(),this.controls.minDistance=5,this.controls.maxDistance=1/0,this.controls.maxPolarAngle=Math.PI/2-.1;let t=new n(0,30,95);this.scene.fog=t,this.scene.add(new u(16777215,.5));let r=new p(16777215,1);r.position.set(10,20,10),this.scene.add(r)}createTerrain(){let e=1.5,t=.55,n=42*e/2;this.ripples=Array.from({length:10},()=>({pos:new l,time:-100,strength:0,isActive:0,rippleType:0,speed:9,width:3,fade:8,elevation:4}));let i=new r(t,1,t);this.terrainMat=new c({uniforms:{uTime:{value:0},uSubBass:{value:0},uBass:{value:0},uLowMid:{value:0},uMid:{value:0},uHighMid:{value:0},uPresence:{value:0},uBrilliance:{value:0},uAir:{value:0},uWarmth:{value:0},uBrightness:{value:0},uSharpness:{value:0},uSmoothness:{value:0},uDensity:{value:0},uEnergy:{value:0},uAmplitude:{value:1},uRipples:{value:this.ripples},uBaseColor1:{value:this.perceptualTheme.uBaseColor1.clone()},uBaseColor2:{value:this.perceptualTheme.uBaseColor2.clone()},uFogColor:{value:this.theme.uFogColor.clone()},uCoolCore:{value:this.perceptualTheme.uCoolCore.clone()},uCoolEdge:{value:this.perceptualTheme.uCoolEdge.clone()},uWarmCore:{value:this.perceptualTheme.uWarmCore.clone()},uWarmEdge:{value:this.perceptualTheme.uWarmEdge.clone()},uRippleColor:{value:this.theme.uRippleColor.clone()},uGlowIntensity:{value:1},uRainbow:{value:0},uRippleColorIntensity:{value:3},uRippleWhiteIntensity:{value:1.2}},vertexShader:z,fragmentShader:R,transparent:!0}),this.terrainMesh=new f(i,this.terrainMat,1764),this.terrainMesh.frustumCulled=!1;let a=new d,o=0;for(let t=0;t<42;t++)for(let r=0;r<42;r++){let i=t*e-n,s=r*e-n;a.makeTranslation(i,.5,s),this.terrainMesh.setMatrixAt(o,a),o++}this.terrainMesh.instanceMatrix.needsUpdate=!0,this.scene.add(this.terrainMesh)}createFloatingBlocks(){this.floatingBlocks=Array.from({length:120},(e,t)=>{let n=t/120*Math.PI*2*5+Math.sin(t*12.9898)*.7,r=14+t*37%62,i=6+t*17%19;return{x:Math.cos(n)*r,z:Math.sin(n)*r,y:i,baseScale:.75+t*11%9*.05,phase:t*.73,rotationSpeed:.18+t*7%10*.035}});let e=new r(1,1,1);this.blockMat=new c({uniforms:{uTime:{value:0},uPulse:{value:0},uPresence:{value:0},uBrilliance:{value:0},uAir:{value:0},uWarmth:{value:0},uBrightness:{value:0},uSharpness:{value:0},uBaseColor1:{value:this.perceptualTheme.uBaseColor1.clone()},uBaseColor2:{value:this.perceptualTheme.uBaseColor2.clone()},uFogColor:{value:this.theme.uFogColor.clone()},uCoolCore:{value:this.perceptualTheme.uCoolCore.clone()},uCoolEdge:{value:this.perceptualTheme.uCoolEdge.clone()},uWarmCore:{value:this.perceptualTheme.uWarmCore.clone()},uWarmEdge:{value:this.perceptualTheme.uWarmEdge.clone()},uRippleColor:{value:this.theme.uRippleColor.clone()},uGlowIntensity:{value:1},uRainbow:{value:0},uRippleColorIntensity:{value:3},uRippleWhiteIntensity:{value:1.2}},vertexShader:B,fragmentShader:V,transparent:!0}),this.blockMesh=new f(e,this.blockMat,120),this.blockMesh.frustumCulled=!1,this.scene.add(this.blockMesh)}createMeteors(){this.meteors=Array.from({length:20},()=>({active:!1,x:0,y:-1e3,z:0,speed:0,strength:0})),this.meteorIndex=0,this.lastMeteorSpawnTime=-1/0;let e=new r(.4,1.2,.4);this.meteorMat=new g({color:16777215,toneMapped:!1}),this.meteorMesh=new f(e,this.meteorMat,20),this.meteorMesh.frustumCulled=!1,this.scene.add(this.meteorMesh)}createParticles(){this.particles=Array.from({length:200},()=>({active:!1,x:0,y:-1e3,z:0,vx:0,vy:0,vz:0,life:0,maxLife:1,scale:1})),this.particleIndex=0;let e=new r(.8,.8,.8);this.particleMat=new g({color:16777215,toneMapped:!1,transparent:!0,opacity:.6}),this.particleMesh=new f(e,this.particleMat,200),this.particleMesh.frustumCulled=!1,this.scene.add(this.particleMesh)}setupPostProcessing(){let e=this.canvas,t=new C(this.scene,this.camera);this.bloomPass=new D(new l(b(e).width,b(e).height),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer=new T(this.renderer),this.composer.addPass(t),this.composer.addPass(this.bloomPass),Object.assign(this.bloomPass.blendMaterial,P()),this.composer.addPass(new w)}setRainbow(e){this.terrainMat&&(this.terrainMat.uniforms.uRainbow.value=e),this.blockMat&&(this.blockMat.uniforms.uRainbow.value=e)}refreshPerceptualTheme(e){let t=e=>`#${e.toString(16).padStart(6,`0`)}`,n=N({uBaseColor1:t(e.uBaseColor1),uBaseColor2:t(e.uBaseColor2),uCoolCore:t(e.uCoolCore),uCoolEdge:t(e.uCoolEdge),uWarmCore:t(e.uWarmCore),uWarmEdge:t(e.uWarmEdge)});this.perceptualTheme={},Object.entries(n).forEach(([e,t])=>{this.perceptualTheme[e]=new m(...t)})}applyColorPreset(e){let t=G[e];if(!t)return;let n=e===`七彩`;this.setRainbow(+!!n),this.refreshPerceptualTheme(t),this.theme.uBaseColor1.setHex(t.uBaseColor1),this.theme.uBaseColor2.setHex(t.uBaseColor2),this.theme.uCoolCore.setHex(t.uCoolCore),this.theme.uCoolEdge.setHex(t.uCoolEdge),this.theme.uWarmCore.setHex(t.uWarmCore),this.theme.uWarmEdge.setHex(t.uWarmEdge),this.settings.rippleColor=H,this.theme.uRippleColor.setHex(H)}setupGUI(){this.guiContainer=j(`Animation52-gui-container`),M(`Animation52-gui-container`),document.body.appendChild(this.guiContainer),this.gui=new O({title:`8.网格波场`,container:this.guiContainer});let e=this.gui.addFolder(`泛光效果`);e.add(this.settings,`bloomStrength`,0,1,.01).name(`泛光强度`).onChange(e=>{this.bloomPass.strength=e}),e.add(this.settings,`bloomRadius`,0,1,.01).name(`泛光范围`).onChange(e=>{this.bloomPass.radius=e}),e.add(this.settings,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>{this.bloomPass.threshold=e}),e.open();let t=this.gui.addFolder(`地形`);t.add(this.settings,`amplitude`,0,3,.01).name(`起伏振幅`),t.add(this.settings,`glowIntensity`,0,3,.01).name(`辉光强度`),t.add(this.settings,`terrainBrightness`,0,2,.05).name(`亮度`),t.open();let n=this.gui.addFolder(`音频响应`);n.add(this.settings,`bandResponse`,0,2,.05).name(`地形频段响应`),n.add(this.settings,`blockPulseResponse`,0,2,.05).name(`方块脉冲强度`),n.add(this.settings,`meteorThreshold`,0,1,.01).name(`打击触发阈值`),n.add(this.settings,`flashResponse`,0,2,.05).name(`闪光响应`),n.add(this.settings,`brightnessResponse`,0,2,.05).name(`亮度响应`),n.add(this.settings,`terrainDensity`,0,1,.05).name(`地形密度`),n.open();let r=this.gui.addFolder(`涟漪`);r.addColor(this.settings,`rippleColor`).name(`涟漪颜色`).onChange(e=>{this.theme.uRippleColor.setHex(e)}),r.add(this.settings,`rippleSpeedResponse`,0,2,.05).name(`扩散响应(音频)`),r.add(this.settings,`rippleWidthResponse`,0,2,.05).name(`宽度响应(音频)`),r.add(this.settings,`rippleFadeResponse`,0,2,.05).name(`衰减响应(音频)`),r.add(this.settings,`rippleElevationResponse`,0,2,.05).name(`隆起响应(音频)`),r.add(this.settings,`rippleColorIntensity`,0,10,.05).name(`彩色强度`),r.add(this.settings,`rippleWhiteIntensity`,0,10,.05).name(`白色强度`),r.add(this.settings,`meteorFrequency`,.1,10,.1).name(`坠落频率(每秒)`),r.open();let i=this.gui.addFolder(`相机`);i.add(this.settings,`autoRotate`).name(`自动旋转`).onChange(e=>{this.controls.autoRotate=e}),i.add(this.settings,`rotateSpeed`,.1,3,.1).name(`旋转速度`).onChange(e=>{this.controls.autoRotateSpeed=e}),i.open();let a=this.gui.addFolder(`颜色预设`);a.add(this.settings,`colorPreset`,Object.keys(G)).name(`切换预设`).onChange(e=>{this.applyColorPreset(e)}),a.open(),this.gui.add(this.settings,`beatSensitivity`,0,2.5,.1).name(`节拍灵敏度`),this.gui.hide()}setupSettingsButton(){this.settingsButton=k(`Animation52-settings-button`),this.settingsButton.addEventListener(`click`,()=>{this.guiVisible=!this.guiVisible,this.guiVisible?this.gui.show():this.gui.hide()}),document.body.appendChild(this.settingsButton)}setupInteraction(){let e=new t,n=new l;this.interactionEvents?.abort(),this.interactionEvents=new AbortController;let r=this.interactionEvents.signal,i=null;x(this.canvas,`pointercancel`,()=>{i=null},{signal:r});let a={x:0,y:0};x(this.renderer.domElement,`pointerdown`,e=>{e.button===0&&(i=performance.now(),a.x=e.clientX,a.y=e.clientY)},{signal:r}),x(this.renderer.domElement,`pointerup`,t=>{if(t.button!==0||i===null)return;let r=i;i=null;let o=t.clientX-a.x,s=t.clientY-a.y;if(Math.sqrt(o*o+s*s)>4)return;let c=performance.now()-r,l=Math.min(.2+c/1e3*2.8,3),u=this.canvas.getBoundingClientRect();if(!u.width||!u.height)return;n.x=(t.clientX-u.left)/u.width*2-1,n.y=-((t.clientY-u.top)/u.height)*2+1,e.setFromCamera(n,this.camera);let d=e.intersectObject(this.terrainMesh);if(d.length>0){let e=d[0].point;this.addRipple(e.x,e.z,l)}},{signal:r})}addRipple(e,t,n,r=!1){if(!r){let e=1.4-((this.audioFeature||{}).energy||0)*1,t=0;for(let n of this.ripples)if(n.isActive>0&&n.rippleType<.5&&(t++,t>=2||(this._elapsed-n.time)*n.speed<e*n.fade))return}let i=this.ripples[this.rippleIdx];i.pos.set(e,t),i.time=this._elapsed,i.strength=n,i.isActive=1,i.rippleType=+!!r;let a=this.audioFeature||{},o=this.settings,s=!this.hasAudioData;i.speed=Math.max(1,(s?12:4)+(a.motion||0)*10*o.rippleSpeedResponse),i.width=Math.max(.5,(s?4:1.2)+(a.kick||0)*2.5*o.rippleWidthResponse),i.fade=Math.max(2,(s?9:3)+(a.bass||0)*8*o.rippleFadeResponse),i.elevation=Math.max(.3,(s?6:1.5)+(a.mid||0)*3.5*o.rippleElevationResponse),this.rippleIdx=(this.rippleIdx+1)%10}spawnParticle(e,t,n,r,i=!1){let a=this.particles[this.particleIndex];a.active=!0,a.x=e+(Math.random()-.5)*1.5,a.y=t+(Math.random()-.5)*1.5,a.z=n+(Math.random()-.5)*1.5;let o=Math.random()*Math.PI*2,s=i?.8+Math.random()*1.8:.15;a.vx=Math.cos(o)*s,a.vy=i?1.2+Math.random()*2+r:.15,a.vz=Math.sin(o)*s,a.gravity=i?4.5:.2,a.burst=i,a.life=0,a.maxLife=.5+Math.random()*.5,a.scale=Math.random()*.6+.2,this.particleIndex=(this.particleIndex+1)%200}addMeteor(e){let t=this._elapsed;if(t-this.lastMeteorSpawnTime<1/Math.max(.1,this.settings.meteorFrequency))return;this.lastMeteorSpawnTime=t;let n=this.meteors[this.meteorIndex],r=Math.random()*Math.PI*2,i=Math.random()*25;n.active=!0,n.x=Math.cos(r)*i,n.z=Math.sin(r)*i,n.y=30+Math.random()*10,n.driftX=Math.cos(r+.8)*.18,n.driftZ=Math.sin(r+.8)*.18,n.trailBudget=0,n.speed=.3+Math.random()*.1+e*.04,n.strength=e,this.meteorIndex=(this.meteorIndex+1)%20}terrainHeightAt(e,t){if(e=Math.round((e+31.5)/1.5)*1.5-31.5,t=Math.round((t+31.5)/1.5)*1.5-31.5,e<-31.5||e>30||t<-31.5||t>30)return 0;let n=this._elapsed,r=this.smoothedAudio,i=Math.hypot(e,t),a=F(Math.sin(e*12.9898+t*78.233)*43758.5453123),o=I(60,30,i),s=(L(e*.05+n*.1,t*.05+n*.05)+1)*.5,c=Math.sin(e*.15+t*.1-n*.6)*.5+.5,l=h.lerp(s,c,(this.audioFeature?.smoothness||0)*.5+.2)*.8*o,u=r.subBass*I(25,0,i)*5;u+=r.bass*I(35,5,i+L(e*.1,t*.1-n*.2)*5)*I(0,1,a+this.settings.terrainDensity*.5)*4,u+=r.lowMid*(L(e*.05+n*.1,t*.05)*.5+.5)*2.5,u+=r.mid*Math.max(0,Math.sin(e*.2+t*.2+L(e*.1,t*.1)*2-n*2))*3,F(a*13.3)>.8&&(u+=r.highMid*I(10,45,i)*F(a*7.7)*2.5),a>.99&&(u+=Math.min(1,Math.max(0,this.audioFeature?.energy||0))*5);let d=l+Math.max(0,u*o-.2)*this.settings.amplitude;for(let r of this.ripples){if(!r.isActive)continue;let i=n-r.time,a=i*r.speed,o=Math.hypot(e-r.pos.x,t-r.pos.y),s=o-a,c=Math.max(0,-s),l=(1-I(-.2,0,s))*Math.sin(c*2.2)*Math.exp(-c/4)*.22,u=Math.exp(-((s+2)**2)/(r.width*4))*.32,f=Math.exp(-o*o/5)*Math.exp(-i*12);d+=(Math.exp(-s*s/r.width)+u+l+f)*Math.exp(-a/r.fade)*r.strength*r.elevation}return 1+Math.max(0,d)}updateWithAudioData(e,t){this.isAudioPlaying=e?.isPlaying===!0,this.audioFeature=this.isAudioPlaying&&e?.audioFeature?.animation||null,this.customBands=this.isAudioPlaying&&e?.audioFeature?.customBands||null,this.hasAudioData=this.isAudioPlaying&&!!(this.audioFeature||this.customBands)}updateAudioData(){}setEffectMode(e){return console.log(`当前效果模式：${e}`),!0}updateSettings(e){Object.assign(this.settings,e),e.bloomStrength!==void 0&&(this.bloomPass.strength=e.bloomStrength),e.bloomRadius!==void 0&&(this.bloomPass.radius=e.bloomRadius),e.bloomThreshold!==void 0&&(this.bloomPass.threshold=e.bloomThreshold),e.amplitude!==void 0&&this.terrainMat&&(this.terrainMat.uniforms.uAmplitude.value=e.amplitude),e.colorPreset!==void 0&&this.applyColorPreset(e.colorPreset),e.rippleColor!==void 0&&(this.settings.rippleColor=e.rippleColor,this.theme.uRippleColor.setHex(e.rippleColor)),e.autoRotate!==void 0&&this.controls&&(this.controls.autoRotate=e.autoRotate),e.rotateSpeed!==void 0&&this.controls&&(this.controls.autoRotateSpeed=e.rotateSpeed)}update(t=.05){this._elapsed+=t;for(let e of this.ripples)e.isActive>0&&(this._elapsed-e.time)*e.speed>e.fade*3.5&&(e.isActive=0);let n=this.audioFeature,r=this.customBands;this._kickRippleCooldown=Math.max(0,this._kickRippleCooldown-t);let i=n?.kick||0,o=this.settings.beatSensitivity>0?.5/this.settings.beatSensitivity:1/0;if(i>o&&(this._prevKick<=o||i-this._prevKick>.15)&&this._kickRippleCooldown<=0){let e=Math.random()*Math.PI*2,t=3+Math.random()*15;this.addRipple(Math.cos(e)*t,Math.sin(e)*t,Math.min(i*1.5,3)),this._kickRippleCooldown=.15}this._prevKick=i,this._impactFlash*=Math.exp(-t*7);let c=h.lerp(2.2,60,50/100),l=Math.max(0,Math.min(1,1-Math.exp(-c*t))),u=n?.energy||0,f=n?.brightness||0,p=this.settings.bandResponse,g=Math.max(0,Math.min(1.2,(r?.sub||0)*p)),_=Math.max(0,Math.min(1.15,(r?.bass||0)*p)),v=Math.max(0,Math.min(1,(r?.lowMid||0)*p)),y=Math.max(0,Math.min(1,(r?.mid||0)*p)),b=Math.max(0,Math.min(1,(r?.highMid||0)*p));this.smoothedAudio.subBass=h.lerp(this.smoothedAudio.subBass,g,l),this.smoothedAudio.bass=h.lerp(this.smoothedAudio.bass,_,l),this.smoothedAudio.lowMid=h.lerp(this.smoothedAudio.lowMid,v,l),this.smoothedAudio.mid=h.lerp(this.smoothedAudio.mid,y,l),this.smoothedAudio.highMid=h.lerp(this.smoothedAudio.highMid,b,l),this.smoothedAudio.presence=h.lerp(this.smoothedAudio.presence,Math.max(0,Math.min(1,u*this.settings.flashResponse)),l),this.smoothedAudio.brilliance=h.lerp(this.smoothedAudio.brilliance,Math.max(0,Math.min(1,f*this.settings.brightnessResponse)),l),this.smoothedAudio.air=h.lerp(this.smoothedAudio.air,Math.max(0,Math.min(1,f*this.settings.brightnessResponse)),l);let x=this.smoothedAudio.subBass+this.smoothedAudio.bass+this.smoothedAudio.lowMid+this.smoothedAudio.mid,S=x+(this.smoothedAudio.highMid+this.smoothedAudio.brilliance+this.smoothedAudio.air),C=S>.001?x/S:.5,w=n?.hihat||0,T=w-this._prevHihat;this._prevHihat=w,T>.1&&w>this.settings.meteorThreshold&&this.addMeteor(Math.min(w*2,3));let E=this.terrainMat.uniforms,D=this.theme;E.uTime.value=this._elapsed,E.uSubBass.value=this.smoothedAudio.subBass,E.uBass.value=this.smoothedAudio.bass,E.uLowMid.value=this.smoothedAudio.lowMid,E.uMid.value=this.smoothedAudio.mid,E.uHighMid.value=this.smoothedAudio.highMid,E.uPresence.value=this.smoothedAudio.presence,E.uBrilliance.value=this.smoothedAudio.brilliance,E.uAir.value=this.smoothedAudio.air,E.uWarmth.value=Math.max(0,Math.min(1,C)),E.uBrightness.value=Math.max(0,Math.min(1.5,(Math.max(0,Math.min(1,f))+.02)*this.settings.terrainBrightness)),E.uSharpness.value=n?.texture||0,E.uSmoothness.value=n?.smoothness||0,E.uDensity.value=this.settings.terrainDensity,E.uEnergy.value=Math.max(0,Math.min(1,u)),E.uAmplitude.value=this.settings.amplitude,E.uBaseColor1.value.copy(this.perceptualTheme.uBaseColor1),E.uBaseColor2.value.copy(this.perceptualTheme.uBaseColor2),E.uFogColor.value.copy(D.uFogColor),E.uCoolCore.value.copy(this.perceptualTheme.uCoolCore),E.uCoolEdge.value.copy(this.perceptualTheme.uCoolEdge),E.uWarmCore.value.copy(this.perceptualTheme.uWarmCore),E.uWarmEdge.value.copy(this.perceptualTheme.uWarmEdge),E.uRippleColor.value.copy(D.uRippleColor),E.uGlowIntensity.value=this.settings.glowIntensity,E.uRipples.value=this.ripples,E.uRippleColorIntensity.value=this.settings.rippleColorIntensity,E.uRippleWhiteIntensity.value=this.settings.rippleWhiteIntensity,this.scene.fog&&this.scene.fog.color.copy(D.uFogColor);let O=Math.max(0,Math.min(1,(n?.beat||0)*this.settings.blockPulseResponse)),k=h.lerp(3,36,50/100),A=Math.max(0,Math.min(1,1-Math.exp(-k*t)));this.floatingBlockPulse=h.lerp(this.floatingBlockPulse,O,A);let j=this.floatingBlockPulse,M=Math.max(0,Math.min(1,j*1.35)),N=h.lerp(.3,2.5,M),P=this.blockMat.uniforms;P.uTime.value=this._elapsed,P.uPulse.value=M,P.uBaseColor1.value.copy(this.perceptualTheme.uBaseColor1),P.uBaseColor2.value.copy(this.perceptualTheme.uBaseColor2),P.uFogColor.value.copy(D.uFogColor),P.uCoolCore.value.copy(this.perceptualTheme.uCoolCore),P.uCoolEdge.value.copy(this.perceptualTheme.uCoolEdge),P.uWarmCore.value.copy(this.perceptualTheme.uWarmCore),P.uWarmEdge.value.copy(this.perceptualTheme.uWarmEdge),P.uRippleColor.value.copy(D.uRippleColor),P.uGlowIntensity.value=this.settings.glowIntensity,P.uRippleColorIntensity.value=this.settings.rippleColorIntensity,P.uRippleWhiteIntensity.value=this.settings.rippleWhiteIntensity,P.uWarmth.value=Math.max(0,Math.min(1,C)),P.uBrightness.value=Math.max(0,Math.min(1.5,(Math.max(0,Math.min(1,f))+.02)*this.settings.terrainBrightness)),P.uSharpness.value=n?.texture||0,P.uPresence.value=this.smoothedAudio.presence,P.uBrilliance.value=this.smoothedAudio.brilliance,P.uAir.value=this.smoothedAudio.air;let F=new m,I=new s,L=new m,R=new e,z=new d;for(let e=0;e<this.floatingBlocks.length;e++){let t=this.floatingBlocks[e],n=Math.sin(this._elapsed*(.55+t.rotationSpeed)+t.phase)*.45;F.set(t.x,t.y+n+j*.5*1.4,t.z),R.set(this._elapsed*t.rotationSpeed+t.phase,this._elapsed*t.rotationSpeed*.7+t.phase,this._elapsed*t.rotationSpeed*.45),I.setFromEuler(R);let r=t.baseScale*N;L.set(r,r,r),z.compose(F,I,L),this.blockMesh.setMatrixAt(e,z)}this.blockMesh.instanceMatrix.needsUpdate=!0;let B=new a().copy(D.uWarmCore).lerp(new a(16777215),.7);this.meteorMat.color.copy(B);for(let e=0;e<20;e++){let r=this.meteors[e];if(!r.active)F.set(0,-1e3,0),L.set(0,0,0),z.compose(F,I,L),this.meteorMesh.setMatrixAt(e,z);else{let i=.45+Math.min(1,n?.high||0)*1.4,a=r.speed*i*60*t;r.y-=a,r.x+=r.driftX*a,r.z+=r.driftZ*a;let o=this.terrainHeightAt(r.x,r.z);if(r.y-.9<=o){r.active=!1,this.addRipple(r.x,r.z,Math.min(r.strength*1,1.2),!0),this._impactFlash=Math.min(1,this._impactFlash+r.strength*.35);for(let e=0;e<24;e++)this.spawnParticle(r.x,o+.3,r.z,r.speed*1.5,!0)}for(F.set(r.x,Math.max(0,r.y),r.z),I.setFromUnitVectors(new m(0,1,0),new m(-r.driftX,1,-r.driftZ).normalize()),L.setScalar(r.active?1.5:0),z.compose(F,I,L),this.meteorMesh.setMatrixAt(e,z),r.trailBudget+=t*42;r.active&&r.trailBudget>=1;)--r.trailBudget,this.spawnParticle(r.x,r.y,r.z,r.speed*.2)}}this.meteorMesh.instanceMatrix.needsUpdate=!0,this.particleMat.color.copy(B);for(let e=0;e<200;e++){let n=this.particles[e];if(!n.active)F.set(0,-1e3,0),L.set(0,0,0),z.compose(F,I,L),this.particleMesh.setMatrixAt(e,z);else{if(n.life+=t,n.life>=n.maxLife)n.active=!1,L.set(0,0,0);else{n.x+=n.vx*t*10,n.vy-=n.gravity*t,n.y+=n.vy*t*10,n.z+=n.vz*t*10;let r=n.scale*(1-n.life/n.maxLife);F.set(n.x,n.y,n.z),L.set(r*(n.burst?1:.45),r*(n.burst?1:3.5),r*(n.burst?1:.45)),this.particleMesh.setColorAt(e,B.clone().multiplyScalar((1-n.life/n.maxLife)**2))}z.compose(F,I,L),this.particleMesh.setMatrixAt(e,z)}}this.particleMesh.instanceMatrix.needsUpdate=!0,this.particleMesh.instanceColor&&(this.particleMesh.instanceColor.needsUpdate=!0),this.bloomPass.strength=this.settings.bloomStrength*(1+this._impactFlash*.65)}getResponseDelta(){let e=performance.now()*.001,t=this._lastResponseTime;return this._lastResponseTime=document.hidden?null:e,document.hidden||t==null||e<t||e-t>=.25?(this._referenceAccumulator=0,0):Math.min(e-t,.1)}render(){if(!this._isReady||!this.composer)return;let e=this.getResponseDelta();if(document.hidden)return;this._referenceAccumulator+=e;let t=0;for(;this._referenceAccumulator+1e-9>=1/60&&t<6;){if(!this.hasAudioData){for(let e in this.smoothedAudio)this.smoothedAudio[e]*=.95;this.audioFeature=null,this.customBands=null}this.update(.05),this._referenceAccumulator=Math.max(0,this._referenceAccumulator-1/60),t++}this.controls.update(e),this.composer.render()}updateStageProjection(){let{width:e,height:t}=b(this.canvas);this.camera.aspect=e/t,this.camera.zoom=Math.min(1,this.camera.aspect)**1.95,this.camera.updateProjectionMatrix()}onWindowResize(){let{width:e,height:t}=b(this.canvas);this.updateStageProjection(),this.renderer.setSize(e,t),this.composer.setSize(e,t)}resetGuiCamera(){if(!this.camera||!this.controls)return;let e=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.camera.position.set(...U),this.controls.target.set(...W),this.controls.update(),this.controls.enableDamping=e}dispose(){if(!this._disposed){this._disposed=!0,this._isReady=!1,this._onResponseVisibilityChange&&document.removeEventListener(`visibilitychange`,this._onResponseVisibilityChange),this._onResponseVisibilityChange=null,this.interactionEvents?.abort(),this.resizeHandler&&window.removeEventListener(`resize`,this.resizeHandler),A(this.settingsButton,this.guiContainer,this.gui),this.settingsButton=null,this.guiContainer=null,this.gui=null,this.controls?.dispose(),this.controls=null;for(let e of this.composer?.passes||[])e.dispose?.();this.composer?.dispose(),this.composer=null,this.terrainMesh&&(this.scene.remove(this.terrainMesh),this.terrainMesh.dispose(),this.terrainMesh.geometry.dispose(),this.terrainMat.dispose()),this.blockMesh&&(this.scene.remove(this.blockMesh),this.blockMesh.dispose(),this.blockMesh.geometry.dispose(),this.blockMat.dispose()),this.meteorMesh&&(this.scene.remove(this.meteorMesh),this.meteorMesh.dispose(),this.meteorMesh.geometry.dispose(),this.meteorMat.dispose()),this.particleMesh&&(this.scene.remove(this.particleMesh),this.particleMesh.dispose(),this.particleMesh.geometry.dispose(),this.particleMat.dispose()),this.renderer&&this.renderer.dispose(),console.log(`✅ Animation52 资源已清理`)}}getAudioDataForUI(){let e=this.customBands||{},t=this.audioFeature||{};return{bass:(e.sub||0)+(e.bass||0),mid:e.mid||0,high:t.high||0}}playAudio(){console.log(`音频播放由系统控制`)}pauseAudio(){console.log(`音频暂停由系统控制`)}};export{K as default};