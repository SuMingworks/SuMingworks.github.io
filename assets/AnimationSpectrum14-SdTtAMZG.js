import{Fr as e,aa as t,ca as n,co as r,lo as i,nn as a,or as o,pr as s,sa as c,uo as l,zr as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as d,r as f}from"./VisualizationApp-DTJNNXFw.js";import{n as p,t as m}from"./AnimationInputListeners-Bz0Kk9iK.js";import{E as h,_ as g,g as _,v}from"./dist-DKq6-tu0.js";import{t as y}from"./AnimationCameraControls-DRTTfE91.js";import{t as b}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as x,i as S,n as C,r as w,t as T}from"./GUIHelper-Cf4k5fLs.js";import{i as E,m as D,n as O,r as k,s as A}from"./PerceptualColor-Btq19WJm.js";var j=`#9692da`,M=k({violet:j,pale:`#C0BAEA`,ice:`#79CADA`}),N={violet:[.305,.287,.701],pale:[.53,.49,.82],ice:[.191,.591,.701]},P=()=>Math.min(window.devicePixelRatio||1,2),F=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,I=class{constructor(){this.waves=new Float32Array(16),this.colors={},this.bodyPalette=M,this.bodyBase=N,this.reset()}setMainColor(e){if(e.toLowerCase()===j)this.bodyPalette=M,this.bodyBase=N;else{let t=E(e)-E(j);this.bodyPalette={...M},this.bodyBase={...N};for(let e of[`violet`,`pale`]){let[n,r,i]=M[e],a=[n,...D(r,i,t)];this.bodyPalette[e]=a,this.bodyBase[e]=A(a)}}this.applyBodyColors()}reset(){this.phase=0,this.hue=0,this.chroma=1,this.light=0,this.mix=0,this.previousKick=0,this.armed=!0,this.cooldown=0,this.cursor=0;for(let e=0;e<8;e++)this.waves[e*2]=10,this.waves[e*2+1]=0;for(let e in this.bodyBase)this.colors[e]=[...this.bodyBase[e]];this.accent=[...N.ice]}update(e,t,{colorResponse:n=1,colorSpeed:r=1,saturationBoost:i=.65,beatResponse:a=1}={}){t=Number.isFinite(t)?Math.min(.1,Math.max(0,t)):0;let o=F(e?.bass),s=F(e?.mid),c=F(e?.high),l=F(e?.energy),u=!!e&&n>0;u&&(this.phase+=t*(s*.8+c*1.5+l*.16)*r);let d=s*.27+c*.43,f=Math.sin(this.phase)*.22+Math.sin(this.phase*.43)*.09,p=u?(d+f)*n:0,m=1-Math.exp(-t/(e?.15:.38));this.hue+=(p-this.hue)*m,this.chroma+=((u?1+o*i:1)-this.chroma)*m,this.light+=((u?l*.065+c*.025:0)-this.light)*m,this.mix+=(+!!u-this.mix)*m,this.applyBodyColors();let h=M.ice;this.accent=O(A([.8,...D(h[1]*1.5,h[2]*1.5,this.hue+.12)])),this.cooldown=Math.max(0,this.cooldown-t);for(let n=0;n<8;n++)this.waves[n*2]=Math.min(10,this.waves[n*2]+t),e||(this.waves[n*2+1]*=Math.exp(-t/.2));let g=F(e?.kick);if(g<.06&&(this.armed=!0),g>.12&&(this.armed||g-this.previousKick>.08)&&this.cooldown===0&&a>0){for(let e=0;e<8;e++)this.waves[e*2+1]*=.55;let e=this.cursor*2;this.waves[e]=0,this.waves[e+1]=Math.min(1.25,g*1.6)*a,this.cursor=(this.cursor+1)%8,this.cooldown=.2,this.armed=!1}if(this.previousKick=g,a===0)for(let e=0;e<8;e++)this.waves[e*2+1]=0}applyBodyColors(){let e={violet:.9,pale:1,ice:1.12};for(let t in this.bodyPalette){let[n,r,i]=this.bodyPalette[t],a=D(r*this.chroma,i*this.chroma,this.hue*e[t]),o=O(A([Math.min(.9,n+this.light),...a]));this.colors[t]=this.bodyBase[t].map((e,t)=>e+(o[t]-e)*this.mix)}}},L=`
uniform vec2 uWaves[8];
uniform float uWaveSpeed;
float waveAt(float s){
 float delay=.025+.10*(.5+.5*sin(uPetal.w));
 float result=0.;
 for(int i=0;i<8;i++){
  float age=uWaves[i].x-delay;
  float front=age*uWaveSpeed;
  float distanceToFront=(s-front)/.13;
  float band=exp(-distanceToFront*distanceToFront);
  result+=step(0.,age)*band*exp(-max(age,0.)*.85)*uWaves[i].y;
 }
 return 1.1*(1.-exp(-result/1.1));
}`,R=class{constructor(e,t={}){this.canvas=e,this.initialSettings=t;try{this.init()}catch(e){throw this.dispose(),e}}init(){let p=this.renderer=new h({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`});p.setPixelRatio(d(this.canvas,P)),p.setClearColor(0,0),p.outputColorSpace=t;let C=this.scene=new c,E=new e(-6,6,6,-6,.1,60);E.position.set(0,0,20);let D=this.controls=new y(E,p.domElement);D.enableRotate=!0,D.enablePan=!0,D.enableZoom=!0,D.enableDamping=!0,D.dampingFactor=.08,D.rotateSpeed=.65,D.panSpeed=.8,D.zoomSpeed=.85,D.screenSpacePanning=!0,D.mouseButtons.LEFT=o.ROTATE,D.mouseButtons.MIDDLE=o.DOLLY,D.mouseButtons.RIGHT=o.PAN,D.update(),D.saveState(),D.minZoom=.35,D.maxZoom=4;let O={mainColor:j,speed:1,breath:1,roll:1,flutter:.65,opacity:.3,core:1,scale:1,pause:!1,bloom:!0,bloomStrength:.2,bloomRadius:.32,bloomThreshold:.7};Object.assign(O,{audioEnabled:!0,shapeResponse:1,colorResponse:1,beatResponse:1}),Object.assign(O,{openingRange:.28,widthRange:.16,growthRange:.35,foldRange:.85,depthRange:.7,edgeRange:1.2}),Object.assign(O,{colorSpeed:1,saturationBoost:.65,waveSpeed:1.05});let k=new I;Object.assign(O,this.initialSettings),typeof O.mainColor==`string`&&/^#[0-9a-f]{6}$/i.test(O.mainColor)||(O.mainColor=j),k.setMainColor(O.mainColor),this.settings=O;let A=this.composer=new v(p);A.addPass(new g(C,E));let{width:M,height:N}=f(this.canvas),F=new b(new r(M,N),O.bloomStrength,O.bloomRadius,O.bloomThreshold);A.addPass(F),A.addPass(new _);let R={uTime:{value:0},uBreath:{value:1},uRoll:{value:1},uFlutter:{value:.65},uOpacity:{value:.3},uCore:{value:1}};Object.assign(R,{uMusic:{value:0},uOpening:{value:1},uWidth:{value:1},uGrowth:{value:0},uFold:{value:0},uDepth:{value:0},uEdge:{value:0},uWaves:{value:k.waves},uWaveSpeed:{value:O.waveSpeed},uAccent:{value:new i(.2,.6,.7)},uViolet:{value:new i(.305,.287,.701)},uPale:{value:new i(.53,.49,.82)},uIce:{value:new i(.191,.591,.701)}});let z=new a;C.add(z);let B=this.petalGeometry=new u(1,1,100,48),V=`
precision highp float;
uniform float uTime,uBreath,uRoll,uFlutter,uCore;
uniform float uMusic,uOpening,uWidth,uGrowth,uFold,uDepth,uEdge;
uniform vec4 uPetal; // angle, length, width, phase
${L}
uniform float uLayer;
varying vec2 vParam;
varying vec3 vPosition;
const float PI=3.14159265359;
vec3 spine(float s){
  float phase=uPetal.w;
  float t=uTime;
  float release=sin(t*.31+phase)*uBreath*(1.-uMusic);
  float angle=uPetal.x+1.30*(1.-exp(-s*2.8));
  angle+=mix(.21*sin(t*.24+phase)*uBreath,uFold*.28*sin(phase),uMusic)*smoothstep(0.,.65,s);
  // Growth builds toward the tip, leaving the root anchored at the core.
  float growth=uGrowth*(.85+.15*sin(phase));
  float radius=.43*uCore+uPetal.y*pow(s,1.08)*(uOpening+.085*release*sin(PI*s)+waveAt(s)*.16)*(1.+growth*smoothstep(0.,1.,s));
  float z=-.8*(1.-s)+.52*sin(PI*s)+.22*sin(t*.28+phase+s*3.)*sin(PI*s)*uBreath;
  z+=uDepth*sin(PI*s)*sin(phase+1.)+waveAt(s)*.65;
  return vec3(cos(angle)*radius,sin(angle)*radius,z+uLayer);
}
void main(){
  float s=uv.x;
  float a=uv.y*2.-1.;
  float phase=uPetal.w;
  vec3 c=spine(s);
  vec3 T=normalize(spine(min(s+.003,1.))-spine(max(0.,s-.003)));
  vec3 N=normalize(vec3(-T.y,T.x,0.));
  vec3 B=normalize(cross(T,N));
  float envelope=pow(max(sin(PI*s),0.),.66);
  float width=uPetal.z*envelope*(.72+.28*s);
  width*=1.+uGrowth*.22*s;
  width*=uWidth*(1.+.09*sin(uTime*.34+phase+1.)*uBreath*(1.-uMusic));
  float fold=(.25+s)*uRoll+mix(.57*sin(uTime*.29+phase+s*1.5)*uRoll,uFold*sin(phase+s*2.4),uMusic)*smoothstep(.03,.65,s)+waveAt(s)*.35;
  // Curved cross-section, rather than a flat strip translated only in Z.
  float curvature=.82+.3*sin(uTime*.27+phase)*(1.-uMusic)+uEdge*.22;
  float crossAngle=a*curvature;
  vec3 R=N*cos(fold)+B*sin(fold);
  vec3 Q=-N*sin(fold)+B*cos(fold);
  vec3 p=c+R*(sin(crossAngle)/curvature*width);
  p+=Q*((1.-cos(crossAngle))/curvature*width);
  // Broad longitudinal folds carry light across the membrane, not just its outline.
  float pleat=sin(a*7.5+s*1.8+phase+uTime*.16)*.095;
  pleat+=sin(a*13.-s*2.1+phase)*.024;
  p+=Q*pleat*envelope*(1.-.45*pow(abs(a),4.));
  float edge=pow(abs(a),6.);
  float ripple=(sin(s*33.+phase+uTime*.42)*.018+sin(s*63.-uTime*.31+phase)*.006)*uFlutter*(1.+uEdge*2.);
  p+=Q*(edge*envelope*(.12*sin(s*8.+phase+uTime*.24)+ripple));
  p+=N*(edge*envelope*ripple*.55);
  p.y*=1.13;
  vParam=vec2(s,a);vPosition=(modelViewMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,H=`
precision highp float;
uniform float uOpacity;
uniform vec3 uViolet,uPale,uIce;
uniform vec4 uPetal;
uniform vec3 uAccent;
${L}
varying vec2 vParam;
varying vec3 vPosition;
void main(){
  float s=vParam.x,a=vParam.y;
  vec3 normal=normalize(cross(dFdx(vPosition),dFdy(vPosition)));
  if(normal.z<0.)normal=-normal;
  float diffuse=max(dot(normal,normalize(vec3(-.5,.7,1.))),0.);
  float grazing=1.-abs(normal.z);
  // Linear-light palette: blue violet silk, icy folds, restrained pearl edges.
  vec3 violet=uViolet;
  vec3 pale=uPale;
  vec3 col=mix(violet,pale,smoothstep(.25,.9,s));
  float root=1.-smoothstep(.06,.38,s);
  col=mix(col,vec3(.021,.036,.138),root*.94);
  float iceDistance=(s-.40)/.25;
  float petalPhase=sin(uPetal.w);
  float ice=exp(-iceDistance*iceDistance)*smoothstep(-.35,.9,a)*(.45+.55*petalPhase*petalPhase);
  col=mix(col,uIce,ice*.72);
  float border=smoothstep(.965,.999,abs(a));
  float rim=pow(grazing,3.0)*.24;
  col*=.62+.38*diffuse;
  col=mix(col,uPale,clamp(border*.22+rim*.45,0.,.30));
  // Optical absorption increases at grazing angles and in overlapping membranes.
  float thickness=1.+grazing*.8+root*2.3+border*.7;
  float alpha=1.-exp(-uOpacity*thickness);
  alpha*=smoothstep(0.,.035,s)*(1.-smoothstep(.988,1.,s));
  float colorWave=waveAt(s)*(.7+.3*abs(a));
  col=mix(col,uAccent*(.75+.25*diffuse),clamp(colorWave*.48,0.,.55));
  col+=uAccent*colorWave*.045;
  // Compress the RGB peak uniformly so the wave retains its hue.
  float peak=max(col.r,max(col.g,col.b));
  float safePeak=.65+.18*(1.-exp(-max(0.,peak-.65)/.18));
  col*=min(1.,safePeak/max(peak,.0001));
  gl_FragColor=vec4(col,alpha);


}`;for(let[e,t,r,i,a]of[[.15,4.65,2.3,.3,-.12],[1.5,4.85,2.6,1.7,.1],[2.87,4.1,2.15,3.1,-.04],[4.22,5,2.45,4.6,.05],[5.4,4,1.85,5.8,.16],[.72,3.05,1.45,2.5,.28],[2.24,3.3,1.55,4,.32],[3.65,3,1.4,5.5,.38],[5,3.1,1.5,.9,.42],[1.1,1.85,.85,3.3,.5],[3.2,1.95,.92,5.3,.55],[5.3,1.8,.8,1.4,.6]]){let o=new n({uniforms:{...R,uPetal:{value:new l(e,t,r,i)},uLayer:{value:a}},vertexShader:V,fragmentShader:H,transparent:!0,side:2,depthWrite:!1,depthTest:!0,forceSinglePass:!0}),c=new s(B,o);c.frustumCulled=!1,c.renderOrder=10+a,z.add(c)}let U=new s(new u(4.4,4.4),new n({uniforms:R,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    precision highp float;
    uniform float uTime,uCore,uBreath;
    varying vec2 vUv;
    void main(){
      vec2 p=(vUv-.5)*2.;p.y*=.92;
      float theta=atan(p.y,p.x);
      float contour=1.+.085*sin(theta*3.+.5)+.045*sin(theta*2.-uTime*.16)*uBreath;
      float r=length(p)/(uCore*contour);
      float core=1.-smoothstep(.26,.43,r);
      float halo=(1.-smoothstep(.38,.90,r))*.55;
      vec3 col=mix(vec3(.00152,.00212,.00402),vec3(.016,.055,.105),smoothstep(.30,.62,r));
      float alpha=max(core*.995,halo);
      gl_FragColor=vec4(col,alpha);
    
    }`}));U.position.z=-2,U.renderOrder=0,z.add(U),this.camera=E,this.bloomPass=F,this.uniforms=R,this.sculpture=z,this.audioMotion=k,this.waves=k.waves,this.guiContainer=w(`Animation72-gui-container`),document.body.appendChild(this.guiContainer),this.scrollbarStyle=T(`Animation72-gui-container`);let W=this.gui=new x({title:`14.月光薄纱`,container:this.guiContainer});W.addColor(O,`mainColor`).name(`主色`).onChange(e=>{k.setMainColor(e),this.applyAudioColors()}),W.add(O,`speed`,0,2,.01).name(`流动速度`),W.add(O,`breath`,0,1.6,.01).name(`舒展幅度`),W.add(O,`roll`,.15,1.5,.01).name(`翻卷程度`),W.add(O,`flutter`,0,1.5,.01).name(`边缘细褶`),W.add(O,`opacity`,.08,.42,.005).name(`薄膜浓度`),W.add(O,`core`,.65,1.3,.01).name(`中心大小`),W.add(O,`scale`,.7,1.25,.01).name(`整体大小`),W.add(O,`pause`).name(`暂停动画`);let G=W.addFolder(`音频响应`);G.add(O,`audioEnabled`).name(`音乐驱动`),G.add(O,`shapeResponse`,0,1.5,.01).name(`形变总幅度`),G.add(O,`openingRange`,0,.8,.01).name(`低频 → 开合范围`),G.add(O,`widthRange`,0,.8,.01).name(`低频 → 花瓣宽度`),G.add(O,`growthRange`,0,.8,.01).name(`能量 / 低频 → 生长幅度`),G.add(O,`foldRange`,0,1.8,.01).name(`中频 → 折叠角度`),G.add(O,`depthRange`,0,1.8,.01).name(`中频 → 弯曲深度`),G.add(O,`edgeRange`,0,4,.01).name(`高频 → 卷边细褶`),G.add(O,`colorResponse`,0,2,.01).name(`音频变色强度`),G.add(O,`colorSpeed`,.2,2,.01).name(`色相流动速度`),G.add(O,`saturationBoost`,0,1.5,.01).name(`低频彩度增强`),G.add(O,`waveSpeed`,.5,1.6,.01).name(`鼓点波传播速度`),G.add(O,`beatResponse`,0,2,.01).name(`鼓点形变 / 色光波`);let K=W.addFolder(`泛光效果`);K.add(O,`bloom`).name(`启用泛光效果`),K.add(O,`bloomStrength`,0,1.5,.01).name(`泛光强度`),K.add(O,`bloomRadius`,0,1,.01).name(`泛光范围`),K.add(O,`bloomThreshold`,0,1,.01).name(`泛光阈值`),W.hide(),this.settingsButton=S(`Animation72-settings-button`),this.toggleGUI=()=>{this.guiVisible=!this.guiVisible,this.guiVisible?W.show():W.hide()},this.settingsButton.addEventListener(`click`,this.toggleGUI),document.body.appendChild(this.settingsButton),this.preventContextMenu=e=>e.preventDefault(),m(this.canvas,`contextmenu`,this.preventContextMenu),this.resetState(),this.onWindowResize()}updateWithAudioData(e){this.audio=e?.isPlaying===!0?e.audioFeature?.animation:null}updateAudioAnalysis(e){let t=this.settings,n=t.audioEnabled&&this.audio&&this.audio.energy>.0015?this.audio:null,r=e=>Number.isFinite(Number(e))?Math.max(0,Math.min(1.5,Number(e))):0;for(let t in this.drive){let i=n?r(n[t]):0;this.drive[t]+=(i-this.drive[t])*(1-Math.exp(-e/(i>this.drive[t]?.065:.24)))}let i=n?r(n.kick):0;this.cooldown=Math.max(0,this.cooldown-e),this.pulse*=Math.exp(-e/.26),i>.06&&i>this.previousKick+.02&&this.cooldown===0&&(this.pulse=Math.max(this.pulse,Math.min(1,i*2.4)),this.cooldown=.18),this.previousKick=i,t.pause||(this.musicMix+=(+!!n-this.musicMix)*(1-Math.exp(-e/(n?.18:.65))),this.applyAudioShape(),this.audioMotion.update(n,e,t),this.applyAudioColors())}applyAudioShape(){let e=this.settings,t=this.uniforms,n=e=>Math.min(1,e**.65),r=n(this.drive.bass),i=n(this.drive.mid),a=n(this.drive.high),o=n(this.drive.energy),s=this.musicMix;t.uMusic.value=s,t.uOpening.value=1+s*(r-.35)*e.openingRange*e.shapeResponse,t.uWidth.value=1+s*(r-.4)*e.widthRange*e.shapeResponse,t.uGrowth.value=s*(o*.7+r*.3)*e.growthRange*e.shapeResponse,t.uFold.value=(i-.3)*e.foldRange*e.shapeResponse*2,t.uDepth.value=s*(i-.25)*e.depthRange*e.shapeResponse,t.uEdge.value=a*e.edgeRange*e.shapeResponse*s,t.uOpacity.value=e.opacity*(1+.1*o*s)}applyAudioColors(){let e=this.uniforms;e.uViolet.value.set(...this.audioMotion.colors.violet),e.uPale.value.set(...this.audioMotion.colors.pale),e.uIce.value.set(...this.audioMotion.colors.ice),e.uAccent.value.set(...this.audioMotion.accent)}render(){if(this.disposed)return;let e=performance.now()/1e3,t=this.lastTime===null?1/60:Math.max(0,Math.min(e-this.lastTime,.05));this.lastTime=e;let n=this.settings;n.pause||(this.time+=t*n.speed*(1+Math.min(1.5,this.drive.motion*5)*n.shapeResponse)),this.applySettings(),this.updateAudioAnalysis(t),this.updateBloomStrength(),this.controls.update(),this.composer.render()}applySettings(){let e=this.settings,t=this.uniforms;t.uTime.value=this.time,t.uWaveSpeed.value=e.waveSpeed,t.uBreath.value=e.breath,t.uRoll.value=e.roll,t.uFlutter.value=e.flutter,t.uCore.value=e.core,e.pause&&(t.uOpacity.value=e.opacity),this.sculpture.scale.setScalar(e.scale),this.bloomPass.enabled=e.bloom,this.bloomPass.radius=e.bloomRadius,this.bloomPass.threshold=e.bloomThreshold}updateBloomStrength(){let e=this.settings,t=e.pause?0:this.pulse*.035*e.beatResponse;this.bloomPass.strength=e.bloomStrength+Math.min(t,Math.max(0,.65-e.bloomStrength))}onWindowResize(){if(this.disposed)return;let{width:e,height:t}=f(this.canvas),n=e/t,r=Math.max(7.6,7.2/n);Object.assign(this.camera,{left:-r*n,right:r*n,top:r,bottom:-r});let i=e<600?-r*.11:0;this.camera.top+=i,this.camera.bottom+=i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(d(this.canvas,P)),this.renderer.setSize(e,t),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t)}resetState(){this.disposed||(this.audio=null,this.drive={bass:0,mid:0,high:0,motion:0,energy:0},this.musicMix=0,this.previousKick=0,this.pulse=0,this.cooldown=0,this.time=0,this.lastTime=null,this.audioMotion.reset(),this.applyAudioColors(),this.applySettings(),this.applyAudioShape(),this.updateBloomStrength(),this.resetGuiCamera())}resetGuiDefaults(){this.resetState()}resetGuiCamera(){if(this.disposed)return;let e=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.reset(),this.controls.enableDamping=e}dispose(){if(this.disposed)return;this.disposed=!0,this.preventContextMenu&&p(this.canvas,`contextmenu`,this.preventContextMenu),this.settingsButton?.removeEventListener(`click`,this.toggleGUI),C(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove(),this.controls?.dispose();let e=new Set,t=new Set;this.petalGeometry&&e.add(this.petalGeometry),this.scene?.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),this.composer?.passes.forEach(e=>e.dispose?.()),this.composer?.dispose(),this.scene?.clear(),this.renderer?.dispose()}};export{R as default};