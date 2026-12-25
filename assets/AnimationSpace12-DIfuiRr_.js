import{B as e,J as t,Ka as n,Kt as r,L as i,Lr as a,Q as o,ca as s,co as c,da as l,lo as u,lr as d,nn as f,pr as p,sa as m,ua as h}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{E as g,_,g as v,v as y}from"./dist-DKq6-tu0.js";import{t as b}from"./BufferGeometryUtils-E1WovMtz.js";import{t as x}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as S,i as C,n as w,r as T}from"./GUIHelper-BEGkF_Fq.js";import{n as E,r as D}from"./VisualizationApp-CO92nW_H.js";import{c as O,h as k,n as A,s as j}from"./PerceptualColor-Ddu7JU1C.js";var M=8,N=10,P=58,F=Math.PI*2,I=e=>d.clamp(Number.isFinite(e)?e:0,0,1),L={bass:0,mid:0,high:0,brightness:null,energy:0,kick:0},R=(e,t)=>e*t/(1+Math.max(0,t-1)*e),z={key:`audioEnabled`,label:`启用音频响应`,value:!0},B={运动与镜头:[{key:`speed`,label:`基础穿梭速度`,value:3.4,min:0,max:10,step:.1},{key:`bassSpeed`,label:`低频速度增益`,value:6.4,min:0,max:12,step:.1},{key:`zoom`,label:`视野缩放`,value:1,min:.65,max:1.6,step:.05},{key:`cameraSway`,label:`镜头微动`,value:1,min:0,max:2,step:.05}],色彩:[{key:`baseHue`,label:`基础色相偏移（°）`,value:0,min:-180,max:180,step:1},{key:`hueRange`,label:`色相变化范围（°）`,value:360,min:0,max:360,step:1},{key:`colorReactivity`,label:`色相响应强度`,value:1,min:0,max:2.5,step:.05},{key:`timbreWeight`,label:`音色变化权重`,value:.8,min:0,max:1,step:.05},{key:`saturationBoost`,label:`低频饱和增强`,value:.48,min:0,max:1.5,step:.01}],金属反光:[{key:`steelBrightness`,label:`金属反光亮度`,value:1,min:0,max:2,step:.05},{key:`midReflection`,label:`中频反光`,value:1,min:0,max:2,step:.05}],灯光与光核:[{key:`lampBrightness`,label:`霓虹灯亮度`,value:1,min:0,max:2,step:.05},{key:`coreBrightness`,label:`星门光核亮度`,value:1,min:.1,max:2,step:.05},{key:`kickFlash`,label:`底鼓闪光`,value:1,min:0,max:2,step:.05},{key:`energyBrightness`,label:`能量亮度`,value:1,min:0,max:2,step:.05}],电缆流光:[{key:`cableBrightness`,label:`电缆光效亮度`,value:1,min:0,max:2,step:.05},{key:`cableSpeed`,label:`电缆流光速度`,value:3.2,min:0,max:8,step:.1},{key:`highDetail`,label:`高频电缆流光`,value:1,min:0,max:2,step:.05}],曝光与泛光:[{key:`exposure`,label:`曝光`,value:.6,min:.5,max:2,step:.01},{key:`bloomEnabled`,label:`启用泛光`,value:!0},{key:`bloomStrength`,label:`泛光强度`,value:.2,min:0,max:1.5,step:.01},{key:`bloomRadius`,label:`泛光范围`,value:.15,min:0,max:1,step:.01},{key:`bloomThreshold`,label:`泛光阈值`,value:.6,min:0,max:1,step:.01}]},V=[z,...Object.values(B).flat()],H={uSteelColor:{rgb:[1,.012,.025],saturationWeight:.8},uBevelColor:{rgb:[.14,.005,.012],saturationWeight:.8},uLampColor:{rgb:[1,.045,.16],saturationWeight:1},uSignalColor:{rgb:[1,.075,.24],saturationWeight:1},uHazeColor:{rgb:[.62,.005,.032],saturationWeight:.8},uGateColor:{rgb:[1.35,.008,.11],saturationWeight:.9},uCoreColor:{rgb:[2.4,.94,1.35],saturationWeight:.35}},U=`
  varying vec2 vUv;
  varying vec3 vPosition;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * vec4(vPosition, 1.0);
  }
`,W=`
  uniform float uTime;
  uniform float uMid;
  uniform float uKick;
  uniform float uHigh;
  uniform float uEnergy;
  uniform float uSignalPhase;
  uniform float uSteelBrightness;
  uniform float uLampBrightness;
  uniform float uCableBrightness;
  uniform float uCoreBrightness;
  uniform float uKind;
  uniform vec3 uSteelColor;
  uniform vec3 uBevelColor;
  uniform vec3 uLampColor;
  uniform vec3 uSignalColor;
  uniform vec3 uHazeColor;
  varying vec2 vUv;
  varying vec3 vPosition;
  varying vec3 vNormal;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
  }
  float box(vec2 p, vec2 size) {
    vec2 d = abs(p) - size;
    return 1.0 - smoothstep(0.0, 0.018, max(d.x,d.y));
  }
  void main() {
    float depth = -vPosition.z;
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(cameraPosition-vPosition);
    float grazing = 1.0-clamp(abs(dot(n, viewDir)),0.0,1.0);
    float farLight = exp(-max(0.0, ${P.toFixed(1)}-depth)*0.095)*uCoreBrightness;
    float wallFade = smoothstep(0.0, ${P.toFixed(1)}, depth);
    float reflectedCore = exp(-abs(depth-34.0)*0.067)*uCoreBrightness;
    vec2 uv = vUv;
    float grain = noise(uv*76.0)*0.44 + noise(uv*27.0)*0.38 + noise(uv*6.0)*0.18;
    vec3 color;

    if (uKind > 0.5) {
      // Metal ribs and insulated cables only need their curved-surface shading.
      float rim = pow(grazing,1.43);
      float tubeLight = 0.10 + farLight*0.7 + reflectedCore*0.3 + 0.12*uMid;
      color = uSteelColor * (0.035 + rim*0.33 + grain*0.055)*tubeLight*uSteelBrightness;
      if (uKind > 1.5) {
        // Emissive strips are part of the cable surface, with two opposite bands
        // around its circumference so they remain visible as the camera passes.
        float stripe = 1.0-smoothstep(0.045,0.18,abs(fract(uv.y*2.0+0.5)-0.5));
        float signal = smoothstep(0.22,0.34,sin(uv.x*19.0-uSignalPhase));
        color += uSignalColor*(0.48+0.85*uHigh)*signal*stripe*uCableBrightness;
      }
    } else {
      vec2 cell = floor(uv);
      vec2 q = fract(uv)-0.5;
      float id = hash(cell);
      float scratches = pow(noise(vec2(uv.x*145.0, uv.y*3.5)), 5.0);
      float pits = noise(uv*145.0);
      float corrosion = smoothstep(0.33,0.72,noise(uv*14.0));
      float relief = noise(uv*63.0+vec2(0.015,0.0))-noise(uv*63.0-vec2(0.015,0.0));

      // Inset fixtures stay within the plate and cast light onto the surrounding steel.
      float fixture = step(0.78, id);
      vec2 lampSize = vec2(mix(0.025,0.19,step(0.93,id)), mix(0.13,0.43,hash(cell+6.2)));
      vec2 lampCenter = (vec2(hash(cell+12.6),hash(cell+4.1))*2.0-1.0)*(vec2(0.45)-lampSize);
      vec2 lampUV = q-lampCenter;
      float lamp = box(lampUV,lampSize) * fixture;
      vec2 outside = max(abs(lampUV)-lampSize,0.0);
      float localGlow = exp(-length(outside*vec2(1.0,1.6))*4.1)*fixture*uLampBrightness;
      float sweep = 0.94+0.06*sin(uTime*2.5+id*19.0);
      // The kick envelope illuminates different bays with differing intensity.
      // A bounded energy lift preserves colored lamp edges during loud passages.
      float emission = (1.08+uEnergy*0.18+uKick*(0.35+0.65*id))*sweep;

      float edge = max(abs(q.x),abs(q.y));
      float seam = smoothstep(0.474,0.488,edge);
      float bevel = smoothstep(0.44,0.46,edge)*(1.0-seam);
      float inset = box(q,vec2(0.39,0.40));
      float plate = (0.42+id*0.65)*(0.38+grain*1.35);
      float roughHighlight = (0.19+0.81*grain)*pow(grazing,2.2) + scratches*0.55;
      float light = 0.032 + 0.79*localGlow*(1.0+uKick*0.18) + farLight*1.30
                  + reflectedCore*0.43 + uMid*0.20;
      light *= 0.82 + 0.18*sin(depth*0.24+1.1);
      float steel = (plate*0.35 + roughHighlight*0.52 + bevel*0.66 + inset*0.09)
                  * (1.0-seam*0.91);
      steel *= (0.42 + pits*0.49 + corrosion*0.34 + max(0.0,relief)*0.55);
      color = uSteelColor * steel * light * uSteelBrightness;
      color += uBevelColor*bevel*localGlow*(1.0+uMid*0.55)*uSteelBrightness;
      color += uLampColor*lamp*emission*uLampBrightness;
    }
    // Haze thickens towards the star-shaped aperture.
    color = mix(color, uHazeColor*(0.85+uEnergy*0.20)*uCoreBrightness, pow(wallFade,7.0)*0.54);
    gl_FragColor = vec4(color,1.0);
  }
`,G=class{constructor(e,t={}){this.canvas=e,this.scene=new m,this.scene.background=new o(524289),this.camera=new a(65,1,.12,80),this.geometries=new Set,this.materials=new Set,this.sections=[],this.travel=0,this.time=0,this.lastTime=null,this.audio={...L},this.signalPhase=0,this.hueShift=0,this.saturationAmount=0,this.disposed=!1,this.settings=Object.fromEntries(V.map(({key:e,value:t})=>[e,t])),this.updateSettings(t),this.seed=138573,this.uniforms={uTime:{value:0},uMid:{value:0},uKick:{value:0},uHigh:{value:0},uEnergy:{value:0},uSignalPhase:{value:0},uSteelBrightness:{value:1},uLampBrightness:{value:1},uCableBrightness:{value:1},uCoreBrightness:{value:1}},this.palette=Object.entries(H).map(([e,{rgb:t,saturationWeight:n}])=>{let r=Math.max(...t),i=r/.8,a=new o(...t),s=j(t[0]/i,t[1]/i,t[2]/i);return this.uniforms[e]={value:a},{color:a,lab:s,scale:i,peak:r,saturationWeight:n}});try{this.renderer=new g({canvas:e,antialias:!1,alpha:!1}),this.renderer.setPixelRatio(E(e,()=>Math.min(window.devicePixelRatio||1,1.5))),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=this.settings.exposure,this.composer=new y(this.renderer),this.composer.addPass(new _(this.scene,this.camera)),this.bloom=new x(new c(1,1),this.settings.bloomStrength,this.settings.bloomRadius,this.settings.bloomThreshold),this.composer.addPass(this.bloom),this.composer.addPass(new v),this.wallMaterial=this.makeSurfaceMaterial(0),this.ribMaterial=this.makeSurfaceMaterial(1),this.cableLightMaterial=this.makeSurfaceMaterial(2),this.star=Array.from({length:10},(e,t)=>{let n=Math.PI/2+t*F/10,r=t%2==0?5:2.24;return new c(Math.cos(n)*r,Math.sin(n)*r)});for(let e=0;e<N;e++){let t=this.createSection(e);this.sections.push(t),this.scene.add(t)}this.createGate(),this.applySettings(),this.onWindowResize(),this.positionSections(),this.setupGUI()}catch(e){throw this.dispose(),e}}random(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}updateSettings(e){if(!this.disposed){for(let t of V){let n=e?.[t.key];typeof t.value==`boolean`?typeof n==`boolean`&&(this.settings[t.key]=n):Number.isFinite(n)&&(this.settings[t.key]=d.clamp(n,t.min,t.max))}this.renderer&&this.applySettings();for(let e of this.gui?.controllersRecursive()??[])e.updateDisplay()}}setupGUI(){this.guiContainer=T(`AnimationSpace12-gui-container`),this.settingsButton=C(`AnimationSpace12-settings-button`),this.settingsButton.setAttribute(`aria-label`,`赤焰星门参数`),this.settingsButton.setAttribute(`aria-controls`,this.guiContainer.id),this.settingsButton.setAttribute(`aria-expanded`,`false`),document.body.append(this.guiContainer,this.settingsButton),this.gui=new S({container:this.guiContainer,title:`12.赤焰星门`,width:310}),this.gui.hide();let e=(e,{key:t,label:n,value:r,min:i,max:a,step:o})=>{let s=typeof r==`number`,c=s?e.add(this.settings,t,i,a,o):e.add(this.settings,t);c.name(n).onChange(()=>this.applySettings());let l=c.setValue.bind(c);c.setValue=e=>s&&Number.isFinite(e)?l(d.clamp(e,i,a)):!s&&typeof e==`boolean`?l(e):c};e(this.gui,z);for(let[t,n]of Object.entries(B)){let r=this.gui.addFolder(t);for(let t of n)e(r,t);t!==`运动与镜头`&&t!==`色彩`&&r.close()}this.toggleGui=()=>{let e=this.settingsButton.getAttribute(`aria-expanded`)!==`true`;this.gui.show(e),this.settingsButton.setAttribute(`aria-expanded`,String(e))},this.settingsButton.addEventListener(`click`,this.toggleGui)}applySettings(){let e=this.settings;this.uniforms.uSteelBrightness.value=e.steelBrightness,this.uniforms.uLampBrightness.value=e.lampBrightness,this.uniforms.uCableBrightness.value=e.cableBrightness,this.uniforms.uCoreBrightness.value=e.coreBrightness,this.renderer.toneMappingExposure=e.exposure,this.bloom.enabled=e.bloomEnabled&&e.bloomStrength>0,this.bloom.radius=e.bloomRadius,this.bloom.threshold=e.bloomThreshold,this.updateStageProjection(),this.applyAudioAppearance(e.audioEnabled?this.audio:L)}makeSurfaceMaterial(e){let t=new s({uniforms:{...this.uniforms,uKind:{value:e}},vertexShader:U,fragmentShader:W,side:2,toneMapped:!1});return this.materials.add(t),t}addMergedMesh(e,t,n){if(!t.length)return;let r;try{if(r=b(t),!r)throw Error(`赤焰星门：隧道几何合并失败`)}finally{for(let e of t)e.dispose()}this.geometries.add(r),e.add(new p(r,n))}createSection(a){let o=new f,s=[],l=[],d=[];for(let t=0;t<10;t++){let n=this.star[t],o=this.star[(t+1)%10],u=n.distanceTo(o),d=o.clone().sub(n).normalize(),f=new c(-d.y,d.x),p=a*11+t*3,m=t%3==0?3:2,h=new e;h.setAttribute(`position`,new r([n.x,n.y,0,o.x,o.y,0,n.x,n.y,-8,o.x,o.y,-8],3)),h.setAttribute(`uv`,new r([p,0,p+m,0,p,4,p+m,4],2)),h.setIndex([0,2,1,1,2,3]),h.computeVertexNormals(),s.push(h);let g=Math.atan2(d.y,d.x),_=(e,t,r,a,s)=>{let c=n.clone().lerp(o,e).addScaledVector(f,s*.45),u=new i(r,s,a);u.rotateZ(g),u.translate(c.x,c.y,t),l.push(u)};for(let e=0;e<4;e++){_(.5,-e*2-.045,u-.035,.085,.085);for(let t=1;t<m;t++)_(t/m,-e*2-1,.055,1.86,.045);this.random()>.43&&_(.15+this.random()*.7,-e*2-.7-this.random()*.65,.19,.5+this.random()*.45,.12)}_(.018,-4,.085,M,.12)}for(let e=0;e<4;e++){let e=Math.floor(this.random()*10),r=(e+2+Math.floor(this.random()*2))%10,i=this.star[e].clone().multiplyScalar(.83),a=this.star[r].clone().multiplyScalar(.82),o=-.75-this.random()*6,s=i.clone().lerp(a,.5).multiplyScalar(.62+this.random()*.44),c=new t([new u(this.star[e].x,this.star[e].y,o),new u(i.x*.66,i.y*.66,o-.54),new u(s.x,s.y,o-1.25),new u(a.x*.78,a.y*.78,o-.24),new u(this.star[r].x,this.star[r].y,o+.43)]),f=.014+this.random()*.019,p=new n(c,30,f,8,!1);this.random()>.45?d.push(p):l.push(p)}return this.addMergedMesh(o,s,this.wallMaterial),this.addMergedMesh(o,l,this.ribMaterial),this.addMergedMesh(o,d,this.cableLightMaterial),o}createGate(){let e=new h(this.star),t=new l(e),n=new s({uniforms:this.uniforms,vertexShader:U,fragmentShader:`
        uniform float uKick;
        uniform float uEnergy;
        uniform float uCoreBrightness;
        uniform vec3 uGateColor;
        uniform vec3 uCoreColor;
        varying vec3 vPosition;
        void main() {
          float r = length(vPosition.xy);
          float core = exp(-r*r*0.22);
          vec3 color = uGateColor*(1.0+uKick*0.46+uEnergy*0.10);
          color += uCoreColor*core*(0.90+uKick*0.20+uEnergy*0.12);
          gl_FragColor = vec4(color*uCoreBrightness,1.0);
        }
      `,side:2,toneMapped:!1});this.geometries.add(t),this.materials.add(n);let r=new p(t,n);r.position.z=-58,this.scene.add(r)}positionSections(){for(let e=0;e<N;e++){let t=((this.travel-e*M)%80+80)%80;this.sections[e].position.z=t-80+M}}updateWithAudioData(e){if(this.disposed)return;let t=e?.audioFeature?.animation,n=e?.isPlaying===!0&&e.analysis?.status===`fresh`&&!e.playback?.seeking&&t?t:null;this.audio.bass=I(n?.bass),this.audio.mid=I(n?.mid),this.audio.high=I(n?.high),this.audio.brightness=Number.isFinite(n?.brightness)?I(n.brightness):null,this.audio.energy=I(n?.energy),this.audio.kick=I(n?.kick)}updateLightPalette(e){let t=I(e.energy/.05),n=R(e.high,4),r=I(.32*e.mid+.68*n),i=e.brightness===null?null:(e.brightness/.07)**5,a=i===null?r:d.lerp(r,i/(1+i),this.settings.timbreWeight);this.hueShift=this.settings.hueRange/360*R(a,this.settings.colorReactivity)*t,this.saturationAmount=R(e.bass,this.settings.saturationBoost)*t;let o=this.settings.baseHue/360+this.hueShift;for(let{color:e,lab:t,scale:n,peak:r,saturationWeight:i}of this.palette){let[a,s]=k(t[1],t[2],o),c=1+.65*this.saturationAmount*i,l=O([t[0],a*c,s*c]),u=A([l[0]*n,l[1]*n,l[2]*n],{threshold:r,headroom:r*.16,softness:r*.18});e.setRGB(u[0],u[1],u[2])}}applyAudioAppearance(e){let t=this.settings;this.uniforms.uMid.value=e.mid*t.midReflection,this.uniforms.uHigh.value=e.high*t.highDetail,this.uniforms.uEnergy.value=e.energy*t.energyBrightness,this.uniforms.uKick.value=e.kick*t.kickFlash,this.updateLightPalette(e),this.bloom.strength=t.bloomStrength*(1+.22*this.uniforms.uKick.value)}resetGuiDefaults(){this.disposed||(this.audio={...L},this.travel=0,this.time=0,this.signalPhase=0,this.lastTime=null,this.positionSections(),this.uniforms.uTime.value=0,this.uniforms.uSignalPhase.value=0,this.camera.position.set(0,0,0),this.camera.rotation.z=0,this.applySettings())}render(){if(this.disposed)return;if(document.hidden){this.lastTime=null;return}let e=performance.now(),t=this.lastTime===null?0:(e-this.lastTime)*.001,n=t>=0&&t<.25?Math.min(t,.1):0;this.lastTime=e;let r=this.settings,i=r.audioEnabled?this.audio:L;this.time+=n,this.travel=(this.travel+n*(r.speed+r.bassSpeed*i.bass))%80,this.signalPhase=(this.signalPhase+n*(r.cableSpeed+4.2*i.high*r.highDetail))%F,this.positionSections(),this.uniforms.uTime.value=this.time,this.uniforms.uSignalPhase.value=this.signalPhase,this.applyAudioAppearance(i),this.camera.position.set(Math.sin(this.time*.36)*.055*r.cameraSway,Math.sin(this.time*.49)*.04*r.cameraSway,0),this.camera.rotation.z=Math.sin(this.time*.26)*.009*r.cameraSway,this.composer.render()}updateStageProjection(){this.camera.fov=d.radToDeg(2*Math.atan(Math.tan(d.degToRad(65)/2)/(Math.max(1,this.camera.aspect)*this.settings.zoom))),this.camera.updateProjectionMatrix()}onWindowResize(){if(this.disposed)return;let{width:e,height:t}=D(this.canvas),n=E(this.canvas,()=>Math.min(window.devicePixelRatio||1,1.5));this.renderer.getPixelRatio()!==n&&(this.renderer.setPixelRatio(n),this.composer.setPixelRatio(n)),this.camera.aspect=e/t,this.updateStageProjection(),this.renderer.setSize(e,t,!1),this.composer.setSize(e,t)}dispose(){if(!this.disposed){this.disposed=!0,this.settingsButton?.removeEventListener(`click`,this.toggleGui),w(this.settingsButton,this.guiContainer,this.gui);for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();for(let e of this.composer?.passes??[])e.dispose();this.composer?.dispose(),this.renderer?.dispose(),this.scene.clear(),this.geometries.clear(),this.materials.clear(),this.sections.length=0,this.gui=null,this.guiContainer=null,this.settingsButton=null,this.wallMaterial=null,this.ribMaterial=null,this.cableLightMaterial=null}}};export{G as default};