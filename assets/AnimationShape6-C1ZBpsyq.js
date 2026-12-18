import{B as e,It as t,Kt as n,Lr as r,Q as i,Ur as a,Wr as o,aa as s,ba as c,ca as l,co as u,lo as d,lr as f,mr as p,nn as m,or as h,pr as g,sa as ee,z as _}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as te,r as ne}from"./VisualizationApp-DTJNNXFw.js";import{n as re,t as ie}from"./AnimationInputListeners-Bz0Kk9iK.js";import{E as ae,_ as oe,g as se,v as ce}from"./dist-DKq6-tu0.js";import{t as le}from"./AnimationCameraControls-DRTTfE91.js";import{t as ue}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as de,i as fe,n as v,r as pe,t as me}from"./GUIHelper-Cf4k5fLs.js";import{a as he,m as ge,s as _e}from"./PerceptualColor-Btq19WJm.js";function ve(t){let n=t.getAttribute(`position`).count/2,r=new e,i=[];for(let e=0;e<n;e++){let t=e*2;i.push(t,t,t+1,t+1)}for(let[e,n]of Object.entries(t.attributes)){let t=new Float32Array(i.length*n.itemSize);i.forEach((e,r)=>{for(let i=0;i<n.itemSize;i++)t[r*n.itemSize+i]=n.array[e*n.itemSize+i]}),r.setAttribute(e,new _(t,n.itemSize))}let a=new Float32Array(i.length*3),o=new Float32Array(i.length),s=new Float32Array(i.length),c=t.getAttribute(`position`),l=t.getAttribute(`aT`),u=[];return i.forEach((e,t)=>{let n=t%4,r=i[t-n+(n<2?2:0)];a.set([c.getX(r),c.getY(r),c.getZ(r)],t*3),o[t]=l.getX(r),s[t]=[-1,1,1,-1][n],n===0&&u.push(t,t+2,t+1,t+2,t+3,t+1)}),r.setAttribute(`aLineOther`,new _(a,3)),r.setAttribute(`aLineOtherT`,new _(o,1)),r.setAttribute(`aLineSide`,new _(s,1)),r.setIndex(u),r}var ye=`
  attribute vec3 aLineOther;
  attribute float aLineOtherT;
  attribute float aLineSide;
  uniform float uLineWidth;
  uniform vec2 uLineViewport;
  vec4 expandLine(vec4 clip, vec4 other) {
    vec2 direction = (other.xy / max(other.w, 0.0001) - clip.xy / max(clip.w, 0.0001)) * uLineViewport;
    direction /= max(length(direction), 0.0001);
    vec2 normal = vec2(-direction.y, direction.x);
    clip.xy += normal * aLineSide * uLineWidth / uLineViewport * clip.w;
    return clip;
  }
`,y=class{constructor(e){this.canvas=e,this.gui=null,this.guiContainer=null,this.settingsButton=null,this.guiVisible=!1,this.disposed=!1,this.init()}init(){let v={lineWidth:1.5,growth:1,sway:1,wave:1,color:1,audioTint:`#ff7fa8`,colorSpeed:1,saturationBoost:.5,sparkle:1,opening:1,layerLag:.12,layerSpacing:1,waveTravel:1.1,waveWidth:.045,waveTail:.18,cycle:5.6,fiberBrightness:1,innerBrightness:1.28,starSpeed:1,corePulse:1,glowOpacity:1,bloomStrength:1,bloomRadius:.3,bloomThreshold:.5,exposure:1.05,autoRotate:.22},y={...v},be=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1024?.5:1,{width:xe,height:Se}=ne(this.canvas),b=new ee;b.background=null;let x=new r(46,xe/Se,.1,100);x.position.set(.2,1,10.4);let S=new ae({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`});S.outputColorSpace=s,S.toneMapping=4,S.toneMappingExposure=y.exposure,S.setClearColor(0,0),this.canvas.style.backgroundColor=`transparent`;let C=new le(x,S.domElement);C.enableDamping=!0,C.dampingFactor=.055,C.enablePan=!0,C.screenSpacePanning=!0,C.mouseButtons.LEFT=h.ROTATE,C.mouseButtons.MIDDLE=h.DOLLY,C.mouseButtons.RIGHT=h.PAN,C.minDistance=5.5,C.target.set(0,.65,0),C.autoRotate=!0,C.autoRotateSpeed=y.autoRotate;let Ce=e=>e.preventDefault();ie(S.domElement,`contextmenu`,Ce),C.maxDistance=26;function we(e,t){x.aspect=e/t,x.zoom=Math.min(1,x.aspect/(16/9)),x.updateProjectionMatrix()}this._resetCamera=()=>{C._sphericalDelta.set(0,0,0),C._panOffset.set(0,0,0),C.target.set(0,.65,0),x.position.set(.2,1,10.4),C.update(0)};let w=new ce(S);w.addPass(new oe(b,x));let T=new ue(new u(xe,Se),y.bloomStrength,y.bloomRadius,y.bloomThreshold);w.addPass(T);let Te=new se;w.addPass(Te);let E=(e,t)=>e+Math.random()*(t-e),D=new d,O=[new i(`#ff3b78`),new i(`#ff7fa8`),new i(`#ffd7e6`),new i(`#f7f8ff`),new i(`#a9d7ff`),new i(`#9aa9ff`)];function Ee(){let e=Math.random();return e<.3?O[0].clone():e<.52?O[1].clone():e<.67?O[2].clone():e<.81?O[3].clone():e<.92?O[4].clone():O[5].clone()}let k=[],De=[],Oe=[],ke=[],Ae=[],je=[],Me=[],A=new d(0,-.45,0),j=new m;j.position.copy(A),b.add(j);let Ne=[{count:42,spread:[1.35,2.25],rise:[3.4,4.1],tip:[1.1,1.85],side:.28},{count:78,spread:[2.65,3.8],rise:[3.3,4.3],tip:[-.55,.35],side:.48},{count:60,spread:[4,5.15],rise:[2.6,3.6],tip:[-1.8,-.8],side:.64}];function Pe(e,t,n,r,i,a=new d){let o=1-i,s=o*o*o,c=3*o*o*i,l=3*o*i*i,u=i*i*i;return a.set(s*e.x+c*t.x+l*n.x+u*r.x,s*e.y+c*t.y+l*n.y+u*r.y,s*e.z+c*t.z+l*n.z+u*r.z),a}function Fe(e){let t=e<42?0:e<120?1:2,n=Ne[t],r=(e-(t===0?0:t===1?42:120))/n.count*Math.PI*2+t*.27+E(-.065,.065),i=new d(Math.cos(r),E(-.06,.12),Math.sin(r)*.78).normalize(),a=Math.cos(r*6+t*.7),o=E(...n.spread)*(1+a*.045),s=E(...n.rise)+a*.14,c=E(-n.side,n.side),l=A.clone(),u=new d(-i.z,0,i.x),f=A.clone().addScaledVector(i,E(.25,.95)).add(new d(0,E(1.15,2.15),0)).addScaledVector(u,c*.16),p=A.clone().addScaledVector(i,o*E(.56,.82)).add(new d(0,s,0)).addScaledVector(u,c),m=A.clone().addScaledVector(i,o).add(new d(0,E(...n.tip),E(-.12,.12))).addScaledVector(u,c*.65);f.z+=E(-.12,.12),p.z+=E(-.22,.22),m.z+=E(-.26,.26);let h=Ee(),g={p0:l,p1:f,p2:p,p3:m,color:h,birth:(E(0,1)+t*.16)%1,seed:Math.random()*100,layer:t};k.push(g);for(let e=0;e<52;e++){let n=e/52,r=(e+1)/52,i=Pe(l,f,p,m,n,new d),a=Pe(l,f,p,m,r,new d);De.push(i.x,i.y,i.z),De.push(a.x,a.y,a.z),Oe.push(h.r,h.g,h.b),Oe.push(h.r,h.g,h.b),ke.push(n,r),Ae.push(g.birth,g.birth),je.push(g.seed,g.seed),Me.push(t,t)}}for(let e=0;e<180;e++)Fe(e);let M=new e;M.setAttribute(`position`,new n(De,3)),M.setAttribute(`aColor`,new n(Oe,3)),M.setAttribute(`aT`,new n(ke,1)),M.setAttribute(`aBirth`,new n(Ae,1)),M.setAttribute(`aSeed`,new n(je,1)),M.setAttribute(`aLayer`,new n(Me,1)),M.translate(-A.x,-A.y,-A.z);let Ie=M;M=ve(Ie),Ie.dispose();let N={uLineWidth:{value:y.lineWidth},uLineViewport:{value:new u(xe,Se)},uTime:{value:0},uGrowthPhase:{value:0},uOpenings:{value:new d},uLayerSpacing:{value:y.layerSpacing},uSway:{value:y.sway}},Le=`
      uniform float uTime;
      uniform float uGrowthPhase;
      uniform vec3 uOpenings;
      uniform float uLayerSpacing;
      uniform float uSway;

      vec3 deformFiber(vec3 p, float t, float seed, float layer) {
        float opening = layer < 0.5 ? uOpenings.x : (layer < 1.5 ? uOpenings.y : uOpenings.z);
        float tipWeight = smoothstep(0.0, 1.0, t);
        p.xz *= 1.0 + opening * 0.28 * tipWeight
          + (uLayerSpacing - 1.0) * (layer - 1.0) * 0.22 * tipWeight;
        p.y += opening * (sin(t * 3.14159265) * 0.55 + t * 0.18);
        p.y -= (uLayerSpacing - 1.0) * (layer - 1.0) * 0.24 * tipWeight;
        p.x += sin(uTime * 0.72 + seed * 4.7 + t * 7.0) * 0.025 * t * uSway;
        p.z += cos(uTime * 0.61 + seed * 3.1 + t * 5.0) * 0.022 * t * uSway;
        return p;
      }

      vec2 fiberLife(float t, float birth, float seed) {
        float phase = fract(uGrowthPhase * (0.9 + fract(seed * 0.37) * 0.2) + birth);
        float growthEnd = 0.43 + fract(seed * 0.173) * 0.16;
        float progress = clamp(phase / growthEnd, 0.0, 1.0);
        float fade = 1.0 - smoothstep(0.73, 1.0, phase);
        float visible = smoothstep(t - 0.025, t + 0.025, progress);
        // The previous cycle is dark before phase wraps back to zero.
        float born = smoothstep(0.0, 0.035, phase);
        float distanceToHead = (t - progress) * 19.0;
        float head = exp(-distanceToHead * distanceToHead) * fade * born;
        return vec2(visible * fade * born, head);
      }
    `,P={uWaves:{value:Array.from({length:4},()=>new u(-2,0))},uWaveWidth:{value:y.waveWidth},uWaveTail:{value:y.waveTail},uWaveStrength:{value:y.wave}},F=new l({transparent:!0,depthWrite:!1,blending:2,vertexColors:!1,uniforms:{...N,...P,uBrightness:{value:y.fiberBrightness},uAudioTint:{value:new i(v.audioTint)},uColorMix:{value:0}},vertexShader:`
        attribute vec3 aColor;
        attribute float aT;
        attribute float aBirth;
        attribute float aSeed;
        attribute float aLayer;

        varying vec3 vColor;
        varying float vT;
        varying float vAge;
        varying float vHead;
        varying float vTwinkle;

        ${Le}
        ${ye}
        uniform vec2 uWaves[4];
        uniform float uWaveWidth;
        uniform float uWaveTail;
        uniform float uWaveStrength;

        void main() {
          vec2 life = fiberLife(aT, aBirth, aSeed);
          float wave = 0.0;
          for (int i = 0; i < 4; i++) {
            float front = uWaves[i].x - aLayer * 0.1 - fract(aSeed) * 0.08;
            float distanceBehind = front - aT;
            float headDistance = distanceBehind / uWaveWidth;
            float head = exp(-headDistance * headDistance);
            float tail = exp(-max(distanceBehind, 0.0) / uWaveTail)
              * smoothstep(-uWaveWidth, 0.0, distanceBehind);
            float strandGain = mix(0.35, 1.0, fract(aSeed * 0.127 + float(i) * 0.37));
            wave += (head + tail * 0.32) * uWaves[i].y * strandGain;
          }
          wave = 1.5 * (1.0 - exp(-wave * uWaveStrength * 0.65));

          float twinkle = 0.88 + 0.12 * sin(
            uTime * (2.0 + fract(aSeed) * 4.0) +
            aSeed * 8.0 +
            aT * 15.0
          );

          vColor = aColor;
          vT = aT;
          vAge = max(life.x, min(wave * 0.7, 0.95));
          vHead = life.y + wave;
          vTwinkle = twinkle;

          vec3 p = deformFiber(position, aT, aSeed, aLayer);

          gl_Position = expandLine(projectionMatrix * modelViewMatrix * vec4(p, 1.0),
            projectionMatrix * modelViewMatrix * vec4(deformFiber(aLineOther, aLineOtherT, aSeed, aLayer), 1.0));
        }
      `,fragmentShader:`
        precision highp float;

        varying vec3 vColor;
        varying float vT;
        varying float vAge;
        varying float vHead;
        varying float vTwinkle;

        uniform float uBrightness;
        uniform vec3 uAudioTint;
        uniform float uColorMix;

        void main() {
          float rootGlow = 0.62 + 0.38 * (1.0 - smoothstep(0.0, 1.0, vT));
          float rootWeight = mix(0.16, 1.0, smoothstep(0.015, 0.28, vT));
          float alpha = min(0.85, vAge * (0.19 + vHead * 0.4) * vTwinkle) * rootWeight;

          if (alpha < 0.015) discard;

          vec3 color = mix(vColor, uAudioTint * (0.7 + dot(vColor, vec3(0.2126, 0.7152, 0.0722)) * 0.6), uColorMix);
          vec3 c = color * (0.72 + vHead * 1.2 + rootGlow * 0.42);
          c *= uBrightness;
          // Compress peaks uniformly to retain hue when several waves overlap.
          float peak = max(c.r, max(c.g, c.b));
          if (peak > 1.0) c *= (1.0 + (1.0 - exp(-(peak - 1.0) / 0.65)) * 0.35) / peak;

          gl_FragColor = vec4(c, alpha);
        }
      `}),Re=new g(M,F);j.add(Re),Re.frustumCulled=!1;let I=F.clone();Object.assign(I.uniforms,N,P),I.uniforms.uLineWidth={value:y.lineWidth*.5},I.uniforms.uBrightness.value=y.innerBrightness,I.fragmentShader=`
      precision highp float;

      varying vec3 vColor;
      varying float vT;
      varying float vAge;
      varying float vHead;
      varying float vTwinkle;

      uniform float uBrightness;
      uniform vec3 uAudioTint;
      uniform float uColorMix;

      void main() {
        float rootWeight = mix(0.1, 1.0, smoothstep(0.015, 0.3, vT));
        float alpha = vAge * (0.035 + min(vHead, 1.5) * 0.22) * vTwinkle * rootWeight;
        if (alpha < 0.01) discard;

        vec3 base = mix(vColor, uAudioTint, uColorMix * 0.7);
        vec3 whiteHot = mix(base, vec3(1.0), min(0.22, 0.08 + vHead * 0.06));
        gl_FragColor = vec4(whiteHot * uBrightness, min(alpha, 1.0));
      }
    `;let ze=new g(M,I);j.add(ze),ze.frustumCulled=!1;let Be=new c(.15,24,24),Ve=new p({color:16771056,transparent:!0,opacity:.92}),He=new g(Be,Ve);j.add(He);let Ue=new c(.33,24,24),We=new p({color:16732035,transparent:!0,opacity:.18,depthWrite:!1,blending:2}),Ge=new g(Ue,We);j.add(Ge);let L=new e,Ke=new Float32Array(216),R=new Float32Array(216),qe=new Float32Array(72),Je=new Float32Array(72),Ye=new Float32Array(72),Xe=new Float32Array(72),Ze=new Float32Array(72),Qe=new Float32Array(72),$e=[];for(let e=0;e<72;e++){let t=Math.floor(Math.random()*k.length),n=k[t];$e.push({fiberIndex:t,offset:Math.random(),speed:E(.045,.12),size:E(1,2.6)}),R[e*3+0]=Math.min(1,n.color.r*1.25+.25),R[e*3+1]=Math.min(1,n.color.g*1.25+.25),R[e*3+2]=Math.min(1,n.color.b*1.25+.25),qe[e]=$e[e].size,Xe[e]=n.seed,Ze[e]=n.layer,Qe[e]=n.birth}L.setAttribute(`position`,new _(Ke,3)),L.setAttribute(`aColor`,new _(R,3)),L.setAttribute(`aSize`,new _(qe,1)),L.setAttribute(`aT`,new _(Je,1).setUsage(t)),L.setAttribute(`aLife`,new _(Ye,1).setUsage(t)),L.setAttribute(`aSeed`,new _(Xe,1)),L.setAttribute(`aLayer`,new _(Ze,1)),L.setAttribute(`aBirth`,new _(Qe,1)),L.attributes.position.setUsage(t);let z=new l({transparent:!0,depthWrite:!1,blending:2,uniforms:{...N,uPixelRatio:{value:S.getPixelRatio()},uAudioHigh:{value:0},uAudioTint:{value:new i(v.audioTint)},uColorMix:{value:0}},vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aT;
        attribute float aLife;
        attribute float aSeed;
        attribute float aLayer;
        attribute float aBirth;

        varying vec3 vColor;
        varying float vPulse;
        varying float vLife;

        ${Le}
        uniform float uPixelRatio;
        uniform float uAudioHigh;

        void main() {
          vColor = aColor;

          vec3 p = deformFiber(position, aT, aSeed, aLayer);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vLife = aLife * fiberLife(aT, aBirth, aSeed).x;

          float pulse = 0.78 + 0.22 * sin(
            uTime * 5.0 +
            position.x * 7.0 +
            position.y * 4.0
          );
          vPulse = pulse;

          gl_PointSize = aSize * 4.8 * uPixelRatio * pulse * (1.0 + uAudioHigh * 0.45);
          gl_PointSize *= 1.0 / max(0.28, -mv.z * 0.11);

          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        precision highp float;

        varying vec3 vColor;
        varying float vPulse;
        varying float vLife;

        uniform vec3 uAudioTint;
        uniform float uColorMix;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);

          // Cross/star shaped highlight.
          float crossX = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 5.2);
          float crossY = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 5.2);
          float core = 1.0 - smoothstep(0.0, 0.24, d);

          float a = max(core, max(crossX, crossY));
          a *= vPulse * vLife;

          if (a < 0.025) discard;

          vec3 base = mix(vColor, uAudioTint, uColorMix);
          vec3 c = mix(base, vec3(1.0), core * 0.18);
          gl_FragColor = vec4(c * 1.65, a);
        }
      `}),et=new a(L,z);j.add(et),et.frustumCulled=!1;let B=new Float32Array(1500);for(let e=0;e<500;e++){let t=E(3.5,11.5),n=Math.random()*Math.PI*2,r=Math.acos(E(-1,1));B[e*3+0]=Math.sin(r)*Math.cos(n)*t,B[e*3+1]=Math.cos(r)*t*.55+1.2,B[e*3+2]=Math.sin(r)*Math.sin(n)*t}let tt=new e;tt.setAttribute(`position`,new _(B,3));let nt=new o({color:14279935,size:.018,transparent:!0,opacity:.25,depthWrite:!1,blending:2}),rt=new a(tt,nt);b.add(rt);let V=0,H=null,U=he(y.audioTint),it=new i(`#ff4f83`);this.guiContainer=pe(`AnimationShape6-gui-container`),me(`AnimationShape6-gui-container`),document.body.appendChild(this.guiContainer);let W=new de({title:`6.光纤维花`,container:this.guiContainer});this.gui=W;let G=W.addFolder(`音频响应`);G.add(y,`growth`,0,2.5,.05).name(`纤维生长`),G.add(y,`opening`,0,2,.05).name(`低频开合幅度`),G.add(y,`layerLag`,0,.35,.01).name(`层间响应延迟`),G.add(y,`sway`,0,2.5,.05).name(`微风摆动`),G.addColor(y,`audioTint`).name(`音频染色`).onChange(e=>{U=he(e)}),G.add(y,`color`,0,2,.05).name(`颜色响应`),G.add(y,`colorSpeed`,0,2,.05).name(`变色响应速度`),G.add(y,`saturationBoost`,0,2,.05).name(`低频饱和增强`),G.add(y,`sparkle`,0,2.5,.05).name(`高频星光`);let K=W.addFolder(`纤维与星光`);K.add(y,`lineWidth`,.5,8,.1).name(`线条粗细（像素）`),K.add(y,`cycle`,4.5,9,.1).name(`生长周期`),K.add(y,`layerSpacing`,.3,1.7,.05).name(`花瓣层间距`),K.add(y,`fiberBrightness`,.2,2.5,.05).name(`纤维亮度`),K.add(y,`innerBrightness`,.2,2.5,.05).name(`内层亮度`),K.add(y,`starSpeed`,0,3,.05).name(`飞星速度`),K.add(y,`corePulse`,0,2.5,.05).name(`花芯呼吸`),K.add(y,`glowOpacity`,0,2,.05).name(`光晕透明度`);let q=W.addFolder(`鼓点光波`);q.add(y,`wave`,0,2.5,.05).name(`光波强度`),q.add(y,`waveTravel`,.45,2,.05).name(`传播时长（秒）`),q.add(y,`waveWidth`,.02,.12,.005).name(`光波宽度`),q.add(y,`waveTail`,.05,.4,.01).name(`尾迹长度`);let at=W.addFolder(`泛光效果`);at.add(y,`bloomStrength`,0,2.5,.05).name(`泛光强度`).onChange(e=>{T.strength=e}),at.add(y,`bloomRadius`,0,1,.01).name(`泛光范围`).onChange(e=>{T.radius=e}),at.add(y,`bloomThreshold`,0,1,.01).name(`泛光阈值`).onChange(e=>{T.threshold=e});let ot=W.addFolder(`画面`);ot.add(y,`exposure`,.5,1.8,.01).name(`曝光`).onChange(e=>{S.toneMappingExposure=e}),ot.add(y,`autoRotate`,0,1.2,.02).name(`自动旋转`).onChange(e=>{C.autoRotateSpeed=e}),W.close(),W.hide(),this.settingsButton=fe(`AnimationShape6-settings-button`),this.settingsButton.addEventListener(`click`,this.toggleGUI=()=>{this.guiVisible=!this.guiVisible,this.guiVisible?(W.open(),W.show()):W.hide()}),document.body.appendChild(this.settingsButton);let st={bass:0,mid:0,high:0,motion:0,previousKick:0,colorMix:0,wavePower:0,kickArmed:!0,sinceKick:10},J={...st},Y=[0,0,0],X=Array.from({length:4},()=>({progress:-2,power:0,age:0})),Z=0,ct=0,Q=null,lt=0,$=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-r*n));function ut(e){let t=!!(H?.audioFeature?.animation&&H.isPlaying!==!1),n=t?H?.audioFeature?.animation:null;J.bass=$(J.bass,n?.bass||0,e,t?8:3),J.mid=$(J.mid,n?.mid||0,e,t?7:3),J.high=$(J.high,n?.high||0,e,t?12:4),J.motion=$(J.motion,n?.motion||0,e,t?6:3),J.colorMix=$(J.colorMix,n?Math.min(.9,(.32+(J.mid+J.high)*.3)*y.color):0,e,t?2.5:3);let r=n?.kick||0;J.sinceKick+=e,r<.18&&(J.kickArmed=!0);let i=J.kickArmed||r>J.previousKick*1.22+.04;if(t&&i&&r>.3&&J.sinceKick>.16){let e=X[Z];e.progress=0,e.age=0,e.power=Math.min(1.3,r),Z=(Z+1)%X.length,J.wavePower=Math.min(1,r),J.kickArmed=!1,J.sinceKick=0}J.previousKick=r,J.wavePower*=Math.exp(-4*e);for(let t=0;t<X.length;t++){let n=X[t];n.power>0&&(n.progress+=e/y.waveTravel,n.age+=e,n.progress>1.2+y.waveTail*4&&(n.power=0));let r=1-f.smoothstep(n.progress,1.08,1.2+y.waveTail*4);P.uWaves.value[t].set(n.progress,n.power*Math.exp(-n.age*.65)*r)}N.uGrowthPhase.value+=e*(1+(J.mid*.65+J.motion*.25)*y.growth)/y.cycle;let a=J.bass*y.opening;for(let t=2;t>=0;t--){let n=y.layerLag>0&&t>0?Y[t-1]:a,r=t===0||y.layerLag===0?.085:y.layerLag;Y[t]=$(Y[t],n,e,1/r)}N.uOpenings.value.set(...Y),N.uLineWidth.value=y.lineWidth,I.uniforms.uLineWidth.value=y.lineWidth*.5,N.uLayerSpacing.value=y.layerSpacing,N.uSway.value=y.sway*(1+J.bass*.7),P.uWaveWidth.value=y.waveWidth,P.uWaveTail.value=y.waveTail,P.uWaveStrength.value=y.wave;let o=(n?Math.min(1.5,(n.mid??0)+(n.high??0)*1.25):0)*.55*y.color;V=$(V,o,e,t?y.colorSpeed*8:1/.18);let[s,c]=ge(U[1],U[2],V),l=1+J.bass*y.saturationBoost,u=_e([Math.min(.82,U[0]+J.bass*.03),s*l,c*l]);for(let e of[F,I,z])e.uniforms.uColorMix.value=J.colorMix,e.uniforms.uAudioTint.value.setRGB(u[0],u[1],u[2]);F.uniforms.uBrightness.value=y.fiberBrightness,I.uniforms.uBrightness.value=y.innerBrightness,Ve.opacity=Math.min(1,.92+J.wavePower*.08),We.color.copy(it).lerp(F.uniforms.uAudioTint.value,J.colorMix),z.uniforms.uAudioHigh.value=J.high*y.sparkle}function dt(e){let t=L.attributes.position.array;for(let n=0;n<72;n++){let r=$e[n],i=k[r.fiberIndex],a=(e*r.speed+r.offset)%1,o=.04+a*.94;Je[n]=o,Ye[n]=f.smoothstep(a,0,.1)*(1-f.smoothstep(a,.86,1)),Pe(i.p0,i.p1,i.p2,i.p3,o,D),t[n*3+0]=D.x-A.x,t[n*3+1]=D.y-A.y,t[n*3+2]=D.z-A.z}L.attributes.position.needsUpdate=!0,L.attributes.aT.needsUpdate=!0,L.attributes.aLife.needsUpdate=!0}function ft(e){N.uTime.value=e,dt(lt),j.rotation.y=Math.sin(e*.11)*.055,j.rotation.z=Math.sin(e*.16)*.012;let t=1+(Math.sin(e*3)*.055+J.bass*.12*y.opening+J.wavePower*.14*y.wave)*y.corePulse;He.scale.setScalar(t),Ge.scale.setScalar(1+Math.sin(e*1.8)*.11+J.bass*.22*y.opening+J.wavePower*.25*y.wave),We.opacity=Math.min(1,(.14+(Math.sin(e*2.4)*.5+.5)*.1+J.wavePower*.16*y.wave)*y.glowOpacity),rt.rotation.y=e*.0132}function pt(){let e=performance.now(),t=Q===null?0:Math.min(Math.max((e-Q)/1e3,0),.1);Q=e,ct+=t,lt+=t*y.starSpeed,ut(t),C.update(t),ft(ct);let n=T.strength;try{T.strength=n*be,w.render()}finally{T.strength=n}}this.scene=b,this.renderer=S,this.controls=C,this.composer=w,this._renderFrame=pt,this._setAudioData=e=>{H=e},this._resetAudio=()=>{H=null,Object.assign(J,st),Y.fill(0);for(let e of X)e.progress=-2,e.power=0,e.age=0;Z=0,V=0,ct=0,lt=0,Q=null,N.uGrowthPhase.value=0,ut(0),ft(0)},this._resize=()=>{let{width:e,height:t}=ne(this.canvas);we(e,t),S.setPixelRatio(te(this.canvas,()=>Math.min(devicePixelRatio,2))),S.setSize(e,t),w.setPixelRatio(S.getPixelRatio()),w.setSize(e,t),N.uLineViewport.value.set(e,t),z.uniforms.uPixelRatio.value=S.getPixelRatio()},this._disposeScene=()=>{re(S.domElement,`contextmenu`,Ce),C.dispose();let e=new Set,t=new Set;b.traverse(n=>{if(n.geometry&&e.add(n.geometry),n.material)for(let e of Array.isArray(n.material)?n.material:[n.material])t.add(e)});for(let t of e)t.dispose();for(let e of t)e.dispose();T.dispose(),Te.dispose(),w.dispose(),S.dispose()},this._resize(),this._resetAudio()}updateWithAudioData(e){this._setAudioData?.(e)}render(){this.disposed||this._renderFrame?.()}onWindowResize(){this._resize?.()}resetState(){this._resetAudio?.()}resetGuiDefaults(){this.resetState()}resetGuiCamera(){this._resetCamera?.()}dispose(){this.disposed||(this.disposed=!0,this.settingsButton.removeEventListener(`click`,this.toggleGUI),v(this.settingsButton,this.guiContainer,this.gui),this._disposeScene?.())}};export{y as default};