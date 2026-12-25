import{Fr as e,aa as t,ca as n,co as r,lo as i,nn as a,or as o,pr as s,sa as c,uo as l,zr as u}from"./fluidParameterValidation-BPwz92uo-9OvKm0b3.js";import{n as d,r as f}from"./VisualizationApp-CO92nW_H.js";import{n as p,t as m}from"./AnimationInputListeners-De6hKk6V.js";import{E as h,_ as g,g as _,v}from"./dist-DKq6-tu0.js";import{t as y}from"./AnimationCameraControls-DVq7QHF1.js";import{t as b}from"./UnrealBloomPass-BHfkQ3Z8.js";import{a as x,i as S,n as C,r as w,t as T}from"./GUIHelper-BEGkF_Fq.js";import{c as E,h as D,i as O,n as k,r as A}from"./PerceptualColor-Ddu7JU1C.js";var j=`#9692da`,M=A({violet:j,pale:`#C0BAEA`,ice:`#79CADA`}),N={violet:[.305,.287,.701],pale:[.53,.49,.82],ice:[.191,.591,.701]},P=()=>Math.min(window.devicePixelRatio||1,2),F=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0,I=class{constructor(){this.waves=new Float32Array(16),this.colors={},this.bodyPalette=M,this.bodyBase=N,this.reset()}setMainColor(e){if(e.toLowerCase()===j)this.bodyPalette=M,this.bodyBase=N;else{let t=O(e)-O(j);this.bodyPalette={...M},this.bodyBase={...N};for(let e of[`violet`,`pale`]){let[n,r,i]=M[e],a=[n,...D(r,i,t)];this.bodyPalette[e]=a,this.bodyBase[e]=E(a)}}this.applyBodyColors()}reset(){this.phase=0,this.hue=0,this.chroma=1,this.light=0,this.mix=0,this.previousKick=0,this.armed=!0,this.cooldown=0,this.cursor=0;for(let e=0;e<8;e++)this.waves[e*2]=10,this.waves[e*2+1]=0;for(let e in this.bodyBase)this.colors[e]=[...this.bodyBase[e]];this.accent=[...N.ice]}update(e,t,{colorResponse:n=1,colorSpeed:r=1,saturationBoost:i=.65,beatResponse:a=1}={}){t=Number.isFinite(t)?Math.min(.1,Math.max(0,t)):0;let o=F(e?.bass),s=F(e?.mid),c=F(e?.high),l=F(e?.energy),u=!!e&&n>0;u&&(this.phase+=t*(s*.8+c*1.5+l*.16)*r);let d=s*.27+c*.43,f=Math.sin(this.phase)*.22+Math.sin(this.phase*.43)*.09,p=u?(d+f)*n:0,m=1-Math.exp(-t/(e?.15:.38));this.hue+=(p-this.hue)*m,this.chroma+=((u?1+o*i:1)-this.chroma)*m,this.light+=((u?l*.065+c*.025:0)-this.light)*m,this.mix+=(+!!u-this.mix)*m,this.applyBodyColors();let h=M.ice;this.accent=k(E([.8,...D(h[1]*1.5,h[2]*1.5,this.hue+.12)])),this.cooldown=Math.max(0,this.cooldown-t);for(let n=0;n<8;n++)this.waves[n*2]=Math.min(10,this.waves[n*2]+t),e||(this.waves[n*2+1]*=Math.exp(-t/.2));let g=F(e?.kick);if(g<.06&&(this.armed=!0),g>.12&&(this.armed||g-this.previousKick>.08)&&this.cooldown===0&&a>0){for(let e=0;e<8;e++)this.waves[e*2+1]*=.55;let e=this.cursor*2;this.waves[e]=0,this.waves[e+1]=Math.min(1.25,g*1.6)*a*1.05,this.cursor=(this.cursor+1)%8,this.cooldown=.2,this.armed=!1}if(this.previousKick=g,a===0)for(let e=0;e<8;e++)this.waves[e*2+1]=0}applyBodyColors(){let e={violet:.9,pale:1,ice:1.12};for(let t in this.bodyPalette){let[n,r,i]=this.bodyPalette[t],a=D(r*this.chroma,i*this.chroma,this.hue*e[t]),o=k(E([Math.min(.9,n+this.light),...a]));this.colors[t]=this.bodyBase[t].map((e,t)=>e+(o[t]-e)*this.mix)}}},L=`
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
}`,R=class{constructor(e,t={}){this.canvas=e,this.initialSettings=t;try{this.init()}catch(e){throw this.dispose(),e}}init(){let p=new h({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`});this.renderer=p,p.setPixelRatio(d(this.canvas,P)),p.setClearColor(0,0),p.outputColorSpace=t;let C=new c;this.scene=C;let E=new e(-6,6,6,-6,.1,60);E.position.set(0,0,20);let D=new y(E,p.domElement);this.controls=D,D.enableRotate=!0,D.enablePan=!0,D.enableZoom=!0,D.enableDamping=!0,D.dampingFactor=.08,D.rotateSpeed=.65,D.panSpeed=.8,D.zoomSpeed=.85,D.screenSpacePanning=!0,D.mouseButtons.LEFT=o.ROTATE,D.mouseButtons.MIDDLE=o.DOLLY,D.mouseButtons.RIGHT=o.PAN,D.update(),D.saveState(),D.minZoom=.35,D.maxZoom=4;let O={mainColor:j,speed:.72,breath:.8,roll:.72,flutter:.35,opacity:.64,core:.72,scale:1,pause:!1,bloom:!0,bloomStrength:.18,bloomRadius:.55,bloomThreshold:.72};Object.assign(O,{audioEnabled:!0,shapeResponse:.65,colorResponse:1,beatResponse:.45}),Object.assign(O,{openingRange:.22,widthRange:.1,growthRange:.35,foldRange:.38,depthRange:.4,edgeRange:.45}),Object.assign(O,{colorSpeed:1,saturationBoost:.65,waveSpeed:.8});let k=new I;Object.assign(O,this.initialSettings),typeof O.mainColor==`string`&&/^#[0-9a-f]{6}$/i.test(O.mainColor)||(O.mainColor=j),k.setMainColor(O.mainColor),this.settings=O;let A=new v(p);this.composer=A,A.addPass(new g(C,E));let{width:M,height:N}=f(this.canvas),F=new b(new r(M,N),O.bloomStrength,O.bloomRadius,O.bloomThreshold);A.addPass(F),A.addPass(new _);let R={uTime:{value:0},uBreath:{value:O.breath},uRoll:{value:O.roll},uFlutter:{value:O.flutter},uOpacity:{value:O.opacity},uCore:{value:O.core}};Object.assign(R,{uMusic:{value:0},uOpening:{value:1},uWidth:{value:1},uGrowth:{value:0},uFold:{value:0},uDepth:{value:0},uEdge:{value:0},uWaves:{value:k.waves},uWaveSpeed:{value:O.waveSpeed},uAccent:{value:new i(.2,.6,.7)},uViolet:{value:new i(.305,.287,.701)},uPale:{value:new i(.53,.49,.82)},uIce:{value:new i(.191,.591,.701)}});let z=new a;C.add(z);let B=new u(1,1,144,56);this.petalGeometry=B;let V=`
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
  float phase=uPetal.w,t=uTime;
  float env=sin(PI*s);
  float traveling=sin(s*5.4-t*.72+phase);
  float angle=uPetal.x+.68*s+.10*env*traveling*uBreath;
  float opening=1.+(uOpening-1.)*.65+.035*sin(t*.38+phase*.35)*uBreath;
  // Growth builds toward the tip, leaving the root anchored at the core.
  float growth=uGrowth*(.85+.15*sin(phase));
  float radius=.20*uCore+uPetal.y*pow(s,.94)*opening*(1.+growth*smoothstep(0.,1.,s));
  float z=-.25+env*(.55+.30*traveling*uBreath)+.36*s*s;
  z+=uDepth*env*.45+waveAt(s)*env*.48;
  return vec3(cos(angle)*radius,sin(angle)*radius,z+uLayer);
}
void main(){
  float s=uv.x,a=uv.y*2.-1.,phase=uPetal.w;
  vec3 c=spine(s);
  vec3 T=normalize(spine(min(s+.003,1.))-spine(max(0.,s-.003)));
  vec3 N=normalize(vec3(-T.y,T.x,0.));
  vec3 B=normalize(cross(T,N));
  float envelope=pow(max(sin(PI*s),0.),.78);
  float width=uPetal.z*envelope*(.66+.34*s)*uWidth*(1.+uGrowth*.22*s);
  float fold=(.12+.72*s)*uRoll;
  fold+=.23*sin(s*4.5-uTime*.65+phase)*uBreath;
  fold+=uMusic*uFold*.30*sin(phase+s*2.)+waveAt(s)*.22;
  float curvature=.68+.12*sin(s*3.-uTime*.35+phase);
  float crossAngle=a*curvature;
  vec3 R=N*cos(fold)+B*sin(fold),Q=-N*sin(fold)+B*cos(fold);
  vec3 p=c+R*(sin(crossAngle)/curvature*width);
  p+=Q*((1.-cos(crossAngle))/curvature*width);
  float pleat=sin(a*9.+s*3.-uTime*.38+phase)*.035;
  pleat+=sin(a*17.-s*2.+phase)*.009;
  p+=Q*pleat*envelope*(.4+.6*abs(a));
  float edge=pow(abs(a),5.);
  float ripple=sin(s*12.-uTime*.85+phase)*.025*uFlutter*(1.+uEdge*.3);
  p+=Q*edge*envelope*(.10*sin(s*5.-uTime*.55+phase)+ripple);
  p.y*=1.08;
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
  vec3 tangent=normalize(dFdx(vPosition)*dFdy(vParam.y)-dFdy(vPosition)*dFdx(vParam.y));
  vec3 light=normalize(vec3(-.5,.8,1.2));
  vec3 halfDir=normalize(light+vec3(0.,0.,1.));
  float diffuse=max(dot(normal,light),0.);
  float grazing=1.-abs(normal.z);
  float tangentHalf=dot(tangent,halfDir);
  float sheen=pow(max(0.,1.-tangentHalf*tangentHalf),22.);
  sheen*=pow(max(dot(normal,halfDir),0.),3.);
  vec3 col=mix(uViolet*.56,uPale,smoothstep(.1,.95,s)*.60);
  float iceDistance=(s-.58)/.32;
  float ice=exp(-iceDistance*iceDistance)*(.5+.5*sin(uPetal.w));
  col=mix(col,uIce*.75,ice*.22);
  col*=.45+.55*diffuse;
  col+=vec3(.66,.73,.92)*sheen*.48;
  col+=vec3(.25,.36,.56)*pow(grazing,3.)*.13;
  float fiber=sin(a*340.+s*9.)*.5+.5;
  col*=1.+fiber*.018;
  float colorWave=waveAt(s)*(.35+.65*pow(abs(a),2.));
  col=mix(col,uAccent*(.65+.35*diffuse),clamp(colorWave*.52,0.,.70));
  col+=uAccent*colorWave*.14;
  float edgeFade=1.-smoothstep(.94,1.,abs(a));
  float tipFade=smoothstep(0.,.05,s)*(1.-smoothstep(.965,1.,s));
  float alpha=clamp(uOpacity+grazing*.12,0.,.88)*edgeFade*tipFade;
  gl_FragColor=vec4(col,alpha);
}`;for(let[e,t,r,i,a]of[[.12,4.8,1.48,.3,-.35],[1.48,4.25,1.32,1.5,-.2],[2.73,4.65,1.52,2.8,-.05],[4.05,4.15,1.35,4.1,.1],[5.23,4.5,1.4,5.3,.25],[.94,2.4,.86,2.1,.65],[3.12,2.65,.94,4.3,.82],[5.25,2.2,.78,.6,.98]]){let o=new n({uniforms:{...R,uPetal:{value:new l(e,t,r,i)},uLayer:{value:a}},vertexShader:V,fragmentShader:H,transparent:!0,side:2,depthWrite:!1,depthTest:!0,forceSinglePass:!0}),c=new s(B,o);c.frustumCulled=!1,c.renderOrder=10+a,z.add(c)}this.camera=E,this.bloomPass=F,this.uniforms=R,this.sculpture=z,this.audioMotion=k,this.waves=k.waves,this.guiContainer=w(`Animation73-gui-container`),document.body.appendChild(this.guiContainer),this.scrollbarStyle=T(`Animation73-gui-container`);let U=this.gui=new x({title:`13.月光呼吸`,container:this.guiContainer});U.addColor(O,`mainColor`).name(`主色`).onChange(e=>{k.setMainColor(e),this.applyAudioColors()}),U.add(O,`speed`,0,2,.01).name(`流动速度`),U.add(O,`breath`,0,1.6,.01).name(`舒展幅度`),U.add(O,`roll`,.15,1.5,.01).name(`翻卷程度`),U.add(O,`flutter`,0,1.5,.01).name(`边缘细褶`),U.add(O,`opacity`,.25,.85,.005).name(`薄膜浓度`),U.add(O,`core`,.65,1.3,.01).name(`中心大小`),U.add(O,`scale`,.7,1.25,.01).name(`整体大小`),U.add(O,`pause`).name(`暂停动画`);let W=U.addFolder(`音频响应`);W.add(O,`audioEnabled`).name(`音乐驱动`),W.add(O,`shapeResponse`,0,1.5,.01).name(`形变总幅度`),W.add(O,`openingRange`,0,.8,.01).name(`低频 → 开合范围`),W.add(O,`widthRange`,0,.8,.01).name(`低频 → 花瓣宽度`),W.add(O,`growthRange`,0,.8,.01).name(`能量 / 低频 → 生长幅度`),W.add(O,`foldRange`,0,1.8,.01).name(`中频 → 折叠角度`),W.add(O,`depthRange`,0,1.8,.01).name(`中频 → 弯曲深度`),W.add(O,`edgeRange`,0,4,.01).name(`高频 → 卷边细褶`),W.add(O,`colorResponse`,0,2,.01).name(`音频变色强度`),W.add(O,`colorSpeed`,.2,2,.01).name(`色相流动速度`),W.add(O,`saturationBoost`,0,1.5,.01).name(`低频彩度增强`),W.add(O,`waveSpeed`,.5,1.6,.01).name(`鼓点波传播速度`),W.add(O,`beatResponse`,0,2,.01).name(`鼓点形变 / 色光波`);let G=U.addFolder(`泛光效果`);G.add(O,`bloom`).name(`启用泛光效果`),G.add(O,`bloomStrength`,0,1.5,.01).name(`泛光强度`),G.add(O,`bloomRadius`,0,1,.01).name(`泛光范围`),G.add(O,`bloomThreshold`,0,1,.01).name(`泛光阈值`),U.hide(),this.settingsButton=S(`Animation73-settings-button`),this.toggleGUI=()=>{this.guiVisible=!this.guiVisible,this.guiVisible?U.show():U.hide()},this.settingsButton.addEventListener(`click`,this.toggleGUI),document.body.appendChild(this.settingsButton),this.preventContextMenu=e=>e.preventDefault(),m(this.canvas,`contextmenu`,this.preventContextMenu),this.resetState(),this.onWindowResize()}updateWithAudioData(e){this.audio=e?.isPlaying===!0?e.audioFeature?.animation:null}updateAudioAnalysis(e){let t=this.settings,n=t.audioEnabled&&this.audio&&this.audio.energy>.0015?this.audio:null,r=e=>Number.isFinite(Number(e))?Math.max(0,Math.min(1.5,Number(e))):0;for(let t in this.drive){let i=n?r(n[t]):0;this.drive[t]+=(i-this.drive[t])*(1-Math.exp(-e/(i>this.drive[t]?.12:.4)))}let i=n?r(n.kick):0;this.cooldown=Math.max(0,this.cooldown-e),this.pulse*=Math.exp(-e/.26),i>.06&&i>this.previousKick+.02&&this.cooldown===0&&(this.pulse=Math.max(this.pulse,Math.min(1,i*2.4)),this.cooldown=.18),this.previousKick=i,t.pause||(this.musicMix+=(+!!n-this.musicMix)*(1-Math.exp(-e/(n?.8:1.2))),this.applyAudioShape(),this.audioMotion.update(n,e,t),this.applyAudioColors())}applyAudioShape(){let e=this.settings,t=this.uniforms,n=e=>Math.min(1,e**.65),r=n(this.drive.bass),i=n(this.drive.mid),a=n(this.drive.high),o=n(this.drive.energy),s=this.musicMix;t.uMusic.value=s,t.uOpening.value=1+s*(r-.35)*e.openingRange*e.shapeResponse,t.uWidth.value=1+s*(r-.4)*e.widthRange*e.shapeResponse,t.uGrowth.value=s*(o*.7+r*.3)*e.growthRange*e.shapeResponse,t.uFold.value=(i-.3)*e.foldRange*e.shapeResponse*2,t.uDepth.value=s*(i-.25)*e.depthRange*e.shapeResponse,t.uEdge.value=a*e.edgeRange*e.shapeResponse*s,t.uOpacity.value=e.opacity+o*.025*s}applyAudioColors(){let e=this.uniforms;e.uViolet.value.set(...this.audioMotion.colors.violet),e.uPale.value.set(...this.audioMotion.colors.pale),e.uIce.value.set(...this.audioMotion.colors.ice),e.uAccent.value.set(...this.audioMotion.accent)}render(){if(this.disposed)return;let e=performance.now()/1e3,t=this.lastTime===null?1/60:Math.max(0,Math.min(e-this.lastTime,.05));this.lastTime=e;let n=this.settings;n.pause||(this.time+=t*n.speed*(1+Math.min(.18,this.drive.motion*.35)*n.shapeResponse)),this.applySettings(),this.updateAudioAnalysis(t),this.updateBloomStrength(),this.controls.update(),this.composer.render()}applySettings(){let e=this.settings,t=this.uniforms;t.uTime.value=this.time,t.uWaveSpeed.value=e.waveSpeed,t.uBreath.value=e.breath,t.uRoll.value=e.roll,t.uFlutter.value=e.flutter,t.uCore.value=e.core,e.pause&&(t.uOpacity.value=e.opacity),this.sculpture.scale.setScalar(e.scale),this.bloomPass.enabled=e.bloom,this.bloomPass.radius=e.bloomRadius,this.bloomPass.threshold=e.bloomThreshold}updateBloomStrength(){let e=this.settings,t=e.pause?0:this.pulse*.08*e.beatResponse;this.bloomPass.strength=e.bloomStrength+Math.min(t,Math.max(0,.6-e.bloomStrength))}onWindowResize(){if(this.disposed)return;let{width:e,height:t}=f(this.canvas),n=e/t,r=Math.max(6.9,5.8/n);Object.assign(this.camera,{left:-r*n,right:r*n,top:r,bottom:-r}),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(d(this.canvas,P)),this.renderer.setSize(e,t),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t)}resetState(){this.disposed||(this.audio=null,this.drive={bass:0,mid:0,high:0,motion:0,energy:0},this.musicMix=0,this.previousKick=0,this.pulse=0,this.cooldown=0,this.time=0,this.lastTime=null,this.audioMotion.reset(),this.applyAudioColors(),this.applySettings(),this.applyAudioShape(),this.updateBloomStrength(),this.resetGuiCamera())}resetGuiDefaults(){this.resetState()}resetGuiCamera(){if(this.disposed)return;let e=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.reset(),this.controls.enableDamping=e}dispose(){if(this.disposed)return;this.disposed=!0,this.preventContextMenu&&p(this.canvas,`contextmenu`,this.preventContextMenu),this.settingsButton?.removeEventListener(`click`,this.toggleGUI),C(this.settingsButton,this.guiContainer,this.gui),this.scrollbarStyle?.remove(),this.controls?.dispose();let e=new Set,t=new Set;this.petalGeometry&&e.add(this.petalGeometry),this.scene?.traverse(n=>{n.geometry&&e.add(n.geometry),n.material&&t.add(n.material)}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),this.composer?.passes.forEach(e=>e.dispose?.()),this.composer?.dispose(),this.scene?.clear(),this.renderer?.dispose()}};export{R as default};